import * as Phaser from 'phaser';
import { CONFIG } from '../config.js';
import { lerRecorde } from '../recorde.js';
import { Som } from '../som.js';

const ALTURA_DO_CHAO = 60;

export class Jogo extends Phaser.Scene {
  constructor() {
    super('Jogo');
  }

  create() {
    const { largura, altura } = CONFIG;
    this.topoDoChao = altura - ALTURA_DO_CHAO;

    // Estado da partida
    this.velocidade = CONFIG.velocidadeInicial;
    this.moedas = 0;
    this.pulosRestantes = CONFIG.pulosNoAr;
    this.distanciaAteProximoObstaculo = largura * 0.8;
    this.acabou = false;

    // ---------- Cenário ----------
    this.nuvens = [
      this.add.image(120, 80, 'nuvem'),
      this.add.image(450, 50, 'nuvem').setScale(1.3),
      this.add.image(720, 110, 'nuvem').setScale(0.8),
    ];

    this.chaoVisual = this.add.tileSprite(largura / 2, this.topoDoChao + ALTURA_DO_CHAO / 2, largura, ALTURA_DO_CHAO, 'chao');

    // Chão "invisível" que segura o jogador (física)
    this.chao = this.add.rectangle(largura / 2, this.topoDoChao + ALTURA_DO_CHAO / 2, largura, ALTURA_DO_CHAO);
    this.physics.add.existing(this.chao, true);

    // ---------- Jogador ----------
    this.jogador = this.physics.add.sprite(140, this.topoDoChao - 25, 'jogador-correndo-1');
    this.jogador.body.setSize(26, 46).setOffset(7, 4);
    this.physics.add.collider(this.jogador, this.chao);

    // ---------- Policial (corre atrás do jogador) ----------
    if (CONFIG.policial.aparece) this.criarPolicial();

    // ---------- Grupos de moedas e obstáculos ----------
    this.grupoMoedas = this.physics.add.group({ allowGravity: false, immovable: true });
    this.grupoObstaculos = this.physics.add.group({ allowGravity: false, immovable: true });

    this.physics.add.overlap(this.jogador, this.grupoMoedas, (_jogador, moeda) => this.pegarMoeda(moeda));
    this.physics.add.overlap(this.jogador, this.grupoObstaculos, () => this.bater());

    // ---------- Placar ----------
    const estiloPlacar = { fontFamily: 'Arial Black, Arial, sans-serif', fontSize: '28px', color: '#ffffff', stroke: '#000000', strokeThickness: 6 };
    this.add.image(32, 32, 'moeda').setScale(1.3).setDepth(10);
    this.textoMoedas = this.add.text(56, 14, '0', estiloPlacar).setDepth(10);
    this.add
      .text(largura - 16, 16, `Recorde: ${lerRecorde()}`, { ...estiloPlacar, fontSize: '20px' })
      .setOrigin(1, 0)
      .setDepth(10);

    // ---------- Controles ----------
    this.input.on('pointerdown', () => this.pular());
    this.input.keyboard?.on('keydown-SPACE', () => this.pular());
    this.input.keyboard?.on('keydown-UP', () => this.pular());

    // Animação de correr: troca o desenho a cada 120 ms
    this.passo = 0;
    this.time.addEvent({ delay: 120, loop: true, callback: () => (this.passo = 1 - this.passo) });
  }

  update(tempo, delta) {
    if (this.acabou) return;
    const segundos = delta / 1000;

    // O mundo fica cada vez mais rápido
    this.velocidade = Math.min(CONFIG.velocidadeMaxima, this.velocidade + CONFIG.aumentoPorSegundo * segundos);
    const andou = this.velocidade * segundos;

    // Chão e nuvens se movendo
    this.chaoVisual.tilePositionX += andou;
    for (const nuvem of this.nuvens) {
      nuvem.x -= andou * 0.2;
      if (nuvem.x < -60) nuvem.x = CONFIG.largura + 60;
    }

    // Tudo que está no mundo anda para a esquerda na mesma velocidade
    for (const grupo of [this.grupoMoedas, this.grupoObstaculos]) {
      grupo.getChildren().forEach((obj) => {
        /** @type {Phaser.Physics.Arcade.Sprite} */ (obj).setVelocityX(-this.velocidade);
        if (/** @type {Phaser.Physics.Arcade.Sprite} */ (obj).x < -80) obj.destroy();
      });
    }

    // Hora de criar um novo obstáculo?
    this.distanciaAteProximoObstaculo -= andou;
    if (this.distanciaAteProximoObstaculo <= 0) {
      this.criarObstaculo();
      const { minimo, maximo } = CONFIG.tempoEntreObstaculos;
      this.distanciaAteProximoObstaculo = this.velocidade * Phaser.Math.FloatBetween(minimo, maximo);
      // Entre um obstáculo e outro, às vezes aparece uma fileira de moedas no chão
      if (Math.random() < 0.5) this.criarFileiraDeMoedas(CONFIG.largura + 80 + this.distanciaAteProximoObstaculo / 2);
    }

    // Recarrega os pulos quando encosta no chão e escolhe o desenho certo
    const noChao = this.jogador.body.blocked.down || this.jogador.body.touching.down;
    if (noChao) {
      this.pulosRestantes = CONFIG.pulosNoAr;
      this.jogador.setTexture(this.passo ? 'jogador-correndo-2' : 'jogador-correndo-1');
    } else {
      this.jogador.setTexture('jogador-pulando');
    }

    if (this.policial) this.atualizarPolicial(tempo);
  }

  criarPolicial() {
    const xBase = this.jogador.x - CONFIG.policial.distancia;
    this.policial = this.physics.add.sprite(xBase, this.topoDoChao - 26, 'policial-correndo-1');
    this.policial.body.setSize(26, 48).setOffset(7, 4);
    this.physics.add.collider(this.policial, this.chao);

    // Balão de fala em cima do policial
    this.balao = this.add
      .text(0, 0, '', {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '16px',
        color: '#000000',
        backgroundColor: '#ffffff',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.2, 1)
      .setDepth(5)
      .setVisible(false);

    this.time.addEvent({
      delay: CONFIG.policial.segundosEntreFrases * 1000,
      loop: true,
      callback: () => !this.acabou && this.policialFala(Phaser.Utils.Array.GetRandom(CONFIG.policial.frases), 1200),
    });
  }

  atualizarPolicial(tempo) {
    const p = this.policial;

    // Vai um pouquinho para frente e para trás, como se estivesse quase alcançando
    p.x = this.jogador.x - CONFIG.policial.distancia + Math.sin(tempo / 600) * 12;

    // Pula sozinho quando um obstáculo está chegando perto dele
    const noChao = p.body.blocked.down || p.body.touching.down;
    if (noChao) {
      const obstaculoPerto = this.grupoObstaculos.getChildren().some((o) => {
        const distancia = /** @type {Phaser.GameObjects.Sprite} */ (o).x - p.x;
        return distancia > 0 && distancia < this.velocidade * 0.35;
      });
      if (obstaculoPerto) p.setVelocityY(-CONFIG.forcaDoPulo);
    }

    p.setTexture(noChao ? (this.passo ? 'policial-correndo-1' : 'policial-correndo-2') : 'policial-pulando');
    this.balao.setPosition(p.x - 10, p.y - 30);
  }

  policialFala(frase, duracao) {
    this.balao.setText(frase).setVisible(true);
    this.time.delayedCall(duracao, () => {
      if (!this.acabou) this.balao.setVisible(false);
    });
  }

  pular() {
    if (this.acabou || this.pulosRestantes <= 0) return;
    this.pulosRestantes--;
    this.jogador.setVelocityY(-CONFIG.forcaDoPulo);
    Som.pulo();
  }

  criarObstaculo() {
    const x = CONFIG.largura + 60;
    const tipo = Phaser.Utils.Array.GetRandom(['cacto', 'pedra']);
    const obstaculo = this.grupoObstaculos.create(x, this.topoDoChao, tipo);
    obstaculo.setOrigin(0.5, 1);
    // Caixa de colisão um pouco menor que o desenho, para ser mais justo
    obstaculo.body.setSize(obstaculo.width * 0.7, obstaculo.height * 0.85);
    obstaculo.body.setOffset(obstaculo.width * 0.15, obstaculo.height * 0.15);

    if (Math.random() < CONFIG.chanceDeArcoDeMoedas) this.criarArcoDeMoedas(x);
  }

  /** Arco de moedas acompanhando o caminho do pulo por cima do obstáculo */
  criarArcoDeMoedas(xCentro) {
    const tempoNoAr = (2 * CONFIG.forcaDoPulo) / CONFIG.gravidade;
    const metadeDoPulo = (this.velocidade * tempoNoAr) / 2;
    const alturaDoPulo = (CONFIG.forcaDoPulo * CONFIG.forcaDoPulo) / (2 * CONFIG.gravidade);
    const quantidade = 5;
    for (let i = 0; i < quantidade; i++) {
      const t = i / (quantidade - 1); // de 0 a 1
      const x = xCentro - metadeDoPulo * 0.8 + metadeDoPulo * 1.6 * t;
      const y = this.topoDoChao - 40 - alturaDoPulo * 0.8 * Math.sin(Math.PI * t);
      this.criarMoeda(x, y);
    }
  }

  criarFileiraDeMoedas(xInicio) {
    for (let i = 0; i < 4; i++) this.criarMoeda(xInicio + i * 36, this.topoDoChao - 25);
  }

  criarMoeda(x, y) {
    const moeda = this.grupoMoedas.create(x, y, 'moeda');
    moeda.body.setCircle(12);
    // Efeito de "girar"
    this.tweens.add({ targets: moeda, scaleX: 0.3, yoyo: true, repeat: -1, duration: 350 });
  }

  pegarMoeda(moeda) {
    if (!moeda.active) return;
    moeda.disableBody(true, false);
    this.moedas += CONFIG.pontosPorMoeda;
    this.textoMoedas.setText(String(this.moedas));
    Som.moeda();
    this.tweens.killTweensOf(moeda);
    this.tweens.add({ targets: moeda, y: moeda.y - 40, alpha: 0, scale: 1.5, duration: 250, onComplete: () => moeda.destroy() });
  }

  bater() {
    if (this.acabou) return;
    this.acabou = true;
    Som.batida();
    this.physics.pause();
    this.jogador.setTint(0xff0000);
    this.cameras.main.shake(250, 0.01);

    let espera = 700;
    if (this.policial) {
      // O policial alcança o jogador
      espera = 1500;
      this.policial.setTexture('policial-correndo-1');
      this.tweens.add({
        targets: this.policial,
        x: this.jogador.x - 30,
        y: this.topoDoChao - 26,
        duration: 500,
        ease: 'Quad.easeIn',
        onUpdate: () => this.balao.setPosition(this.policial.x - 10, this.policial.y - 30),
        onComplete: () => {
          Som.apito();
          this.policialFala('PEGUEI!', espera);
        },
      });
    }

    this.time.delayedCall(espera, () => {
      this.scene.pause();
      this.scene.launch('FimDeJogo', { moedas: this.moedas });
    });
  }
}
