import * as Phaser from 'phaser';
import { CONFIG } from '../config.js';
import { lerRecorde } from '../recorde.js';
import { Som } from '../som.js';
import { corDoTopoDoChao, criarNeveCaindo } from '../natal.js';
import { criarBotaoDeSom } from '../botaoDeSom.js';
import { criarCenarioDeNatal } from '../cenario.js';

const ALTURA_DO_CHAO = 60;

export class Jogo extends Phaser.Scene {
  constructor() {
    super('Jogo');
  }

  create() {
    const { largura, altura } = CONFIG;
    this.topoDoChao = altura - ALTURA_DO_CHAO; // altura do chão reto (sem morro)

    // Estado da partida
    this.velocidade = CONFIG.velocidadeInicial;
    this.moedas = 0;
    this.distanciaPercorrida = 0; // quantos pixels o mundo já andou
    this.distanciaAteProximoObstaculo = largura * 0.8;
    this.acabou = false;

    // ---------- Morros ----------
    // Cada morro tem: onde começa (no mundo), largura e altura
    this.morros = [];
    this.proximoMorroEm = largura + 200; // o primeiro morro aparece logo depois do início

    // ---------- Cenário ----------
    this.cenario = criarCenarioDeNatal(this);
    this.nuvens = [
      this.add.image(120, 80, 'nuvem'),
      this.add.image(450, 50, 'nuvem').setScale(1.3),
      this.add.image(720, 110, 'nuvem').setScale(0.8),
    ];
    // De noite, as nuvens ficam mais apagadinhas
    if (CONFIG.natal.ativo && CONFIG.natal.cenario) this.nuvens.forEach((n) => n.setAlpha(0.35));
    this.terreno = this.add.graphics().setDepth(1);

    // ---------- Jogadora ----------
    this.jogador = this.criarCorredor(140, 'jogador-correndo-1');
    // Caixa de colisão (a parte que bate nos obstáculos)
    if (CONFIG.veiculos) this.jogador.body.setSize(50, 40).setOffset(5, 6);
    else this.jogador.body.setSize(26, 46).setOffset(7, 4);
    this.pulosRestantes = CONFIG.pulosNoAr;

    // ---------- Policial (corre atrás da jogadora) ----------
    if (CONFIG.policial.aparece) this.criarPolicial();

    // ---------- Grupos de moedas e obstáculos ----------
    this.grupoMoedas = this.physics.add.group({ allowGravity: false, immovable: true });
    this.grupoObstaculos = this.physics.add.group({ allowGravity: false, immovable: true });
    this.grupoCristais = this.physics.add.group({ allowGravity: false, immovable: true });

    this.physics.add.overlap(this.jogador, this.grupoMoedas, (_jogador, moeda) => this.pegarMoeda(moeda));
    this.physics.add.overlap(this.jogador, this.grupoCristais, (_jogador, cristal) => this.pegarCristal(cristal));
    this.physics.add.overlap(this.jogador, this.grupoObstaculos, () => this.bater());

    // ---------- Placar ----------
    const estiloPlacar = { fontFamily: 'Arial Black, Arial, sans-serif', fontSize: '28px', color: '#ffffff', stroke: '#000000', strokeThickness: 6 };
    this.add.image(32, 32, 'moeda').setScale(1.3).setDepth(10);
    this.textoMoedas = this.add.text(56, 14, '0', estiloPlacar).setDepth(10);
    this.add
      .text(largura - 16, 16, `Recorde: ${lerRecorde()}`, { ...estiloPlacar, fontSize: '20px' })
      .setOrigin(1, 0)
      .setDepth(10);

    // ---------- Botão de som (tirar ou deixar o som) ----------
    criarBotaoDeSom(this);

    // ---------- Controles ----------
    this.input.on('pointerdown', () => this.pular());
    this.input.keyboard?.on('keydown-SPACE', () => this.pular());
    this.input.keyboard?.on('keydown-UP', () => this.pular());

    // Animação de correr: troca o desenho a cada 120 ms
    this.passo = 0;
    this.time.addEvent({ delay: 120, loop: true, callback: () => (this.passo = 1 - this.passo) });

    this.desenharTerreno();

    // Tema de Natal: neve caindo e musiquinha
    criarNeveCaindo(this);
    if (CONFIG.natal.ativo && CONFIG.natal.musica) Som.tocarMusica(CONFIG.natal.volumeDaMusica);
    // Se a cena for fechada de qualquer jeito, a música para
    this.events.once('shutdown', () => Som.pararMusica());
  }

  update(tempo, delta) {
    if (this.acabou) return;
    const segundos = Math.min(delta, 50) / 1000;

    // O mundo fica cada vez mais rápido
    this.velocidade = Math.min(CONFIG.velocidadeMaxima, this.velocidade + CONFIG.aumentoPorSegundo * segundos);
    const andou = this.velocidade * segundos;
    this.distanciaPercorrida += andou;

    // Fundo de Natal (montanhas, floresta e casinhas andam mais devagar que o chão)
    this.cenario.atualizar(andou);

    // Morros novos e chão
    this.criarMorrosQueFaltam();
    this.desenharTerreno();

    // Nuvens andam devagar (parecem estar longe)
    for (const nuvem of this.nuvens) {
      nuvem.x -= andou * 0.2;
      if (nuvem.x < -60) nuvem.x = CONFIG.largura + 60;
    }

    // Moedas e obstáculos andam para a esquerda junto com o chão
    for (const grupo of [this.grupoMoedas, this.grupoObstaculos, this.grupoCristais]) {
      grupo.getChildren().forEach((obj) => {
        const sprite = /** @type {Phaser.Physics.Arcade.Sprite} */ (obj);
        sprite.x -= andou;
        if (sprite.x < -80) sprite.destroy();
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
      // E às vezes um cristal mágico lá no alto, no meio do caminho.
      // Só quando o espaço até o próximo obstáculo é grande, para dar tempo de cair do pulo duplo.
      const espacoGrande = this.distanciaAteProximoObstaculo >= this.velocidade * 1.8;
      if (espacoGrande && Math.random() < CONFIG.cristal.chance) this.criarCristal(CONFIG.largura + 60 + this.distanciaAteProximoObstaculo / 2);
    }

    // Jogadora: gravidade, chão e desenho certo
    this.moverNoChao(this.jogador, segundos);
    if (this.jogador.noChao) {
      this.pulosRestantes = CONFIG.pulosNoAr;
      this.jogador.setTexture(this.passo ? 'jogador-correndo-2' : 'jogador-correndo-1');
    } else {
      this.jogador.setTexture('jogador-pulando');
    }

    if (this.policial) this.atualizarPolicial(tempo, segundos);
  }

  // =====================================================================
  //  CHÃO COM MORROS
  // =====================================================================

  /** Altura (em pixels) do morro num ponto do mundo. 0 = chão reto. */
  alturaDoMorro(xNoMundo) {
    let altura = 0;
    for (const morro of this.morros) {
      const t = (xNoMundo - morro.inicio) / morro.largura; // de 0 a 1 dentro do morro
      if (t > 0 && t < 1) altura += (morro.altura * (1 - Math.cos(t * Math.PI * 2))) / 2;
    }
    return altura;
  }

  /** Posição Y do chão num ponto da tela (quanto menor, mais alto). */
  chaoEm(xNaTela) {
    return this.topoDoChao - this.alturaDoMorro(this.distanciaPercorrida + xNaTela);
  }

  criarMorrosQueFaltam() {
    const m = CONFIG.morros;
    if (!m.aparecem) return;
    const fimDaTela = this.distanciaPercorrida + CONFIG.largura + 200;
    while (this.proximoMorroEm < fimDaTela) {
      const largura = Phaser.Math.Between(m.larguraMinima, m.larguraMaxima);
      this.morros.push({ inicio: this.proximoMorroEm, largura, altura: Phaser.Math.Between(m.alturaMinima, m.alturaMaxima) });
      this.proximoMorroEm += largura + Phaser.Math.Between(m.espacoMinimo, m.espacoMaximo);
    }
    // Esquece morros que já ficaram para trás
    this.morros = this.morros.filter((morro) => morro.inicio + morro.largura > this.distanciaPercorrida - 100);
  }

  desenharTerreno() {
    const { largura, altura } = CONFIG;
    const c = CONFIG.cores;
    const g = this.terreno;
    g.clear();

    // Pontos do topo do chão, de 10 em 10 pixels
    const topo = [];
    for (let x = -10; x <= largura + 10; x += 10) topo.push({ x, y: this.chaoEm(x) });

    // Terra
    g.fillStyle(c.terra);
    g.fillPoints([...topo, { x: largura + 10, y: altura }, { x: -10, y: altura }], true);

    // Pedrinhas na terra (presas ao mundo, andam junto com o chão)
    g.fillStyle(0x6d4c41);
    const inicio = Math.floor(this.distanciaPercorrida / 64) * 64;
    for (let wx = inicio; wx < this.distanciaPercorrida + largura + 64; wx += 64) {
      const x = wx - this.distanciaPercorrida;
      const y = this.chaoEm(x);
      g.fillCircle(x + 12, y + 28, 3);
      g.fillCircle(x + 44, y + 44, 4);
    }

    // Grama (ou neve, no Natal) por cima
    g.lineStyle(12, corDoTopoDoChao());
    g.strokePoints(topo.map((p) => ({ x: p.x, y: p.y + 6 })));
  }

  // =====================================================================
  //  PERSONAGENS
  // =====================================================================

  /** Cria um personagem que corre em cima do chão (a gravidade é feita aqui no código). */
  criarCorredor(x, textura) {
    const sprite = this.physics.add.sprite(x, 0, textura).setDepth(2);
    sprite.body.setAllowGravity(false);
    sprite.y = this.chaoEm(x) - sprite.height / 2;
    sprite.velocidadeY = 0;
    sprite.noChao = true;
    return sprite;
  }

  /** Gravidade + "grudar" no chão, subindo e descendo os morros. */
  moverNoChao(sprite, segundos) {
    sprite.velocidadeY += CONFIG.gravidade * segundos;
    sprite.y += sprite.velocidadeY * segundos;

    const pe = sprite.y + sprite.height / 2;
    const chao = this.chaoEm(sprite.x);
    // Se estava no chão e o chão desceu um pouquinho (descendo o morro), continua grudado
    const grudar = sprite.noChao && sprite.velocidadeY >= 0 && pe > chao - 14;

    if (pe >= chao || grudar) {
      sprite.y = chao - sprite.height / 2;
      sprite.velocidadeY = 0;
      sprite.noChao = true;
    } else {
      sprite.noChao = false;
    }
  }

  pular() {
    if (this.acabou || this.pulosRestantes <= 0) return;
    this.pulosRestantes--;
    this.jogador.velocidadeY = -CONFIG.forcaDoPulo;
    this.jogador.noChao = false;
    Som.pulo();
  }

  criarPolicial() {
    this.policial = this.criarCorredor(this.jogador.x - CONFIG.policial.distancia, 'policial-correndo-1');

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

  atualizarPolicial(tempo, segundos) {
    const p = this.policial;

    // Vai um pouquinho para frente e para trás, como se estivesse quase alcançando
    p.x = this.jogador.x - CONFIG.policial.distancia + Math.sin(tempo / 600) * 12;

    // Pula sozinho quando um obstáculo está chegando perto dele
    if (p.noChao) {
      const obstaculoPerto = this.grupoObstaculos.getChildren().some((o) => {
        const distancia = /** @type {Phaser.GameObjects.Sprite} */ (o).x - p.x;
        // conta a partir da frente dele (a moto é mais comprida que o policial a pé)
        return distancia > 0 && distancia < this.velocidade * 0.35 + p.width / 2 - 20;
      });
      if (obstaculoPerto) {
        p.velocidadeY = -CONFIG.forcaDoPulo;
        p.noChao = false;
      }
    }

    this.moverNoChao(p, segundos);
    p.setTexture(p.noChao ? (this.passo ? 'policial-correndo-1' : 'policial-correndo-2') : 'policial-pulando');
    this.balao.setPosition(p.x - 10, p.y - 30);
  }

  policialFala(frase, duracao) {
    this.balao.setText(frase).setVisible(true);
    this.time.delayedCall(duracao, () => {
      if (!this.acabou) this.balao.setVisible(false);
    });
  }

  // =====================================================================
  //  MOEDAS E OBSTÁCULOS
  // =====================================================================

  criarObstaculo() {
    const x = CONFIG.largura + 60;
    const tipo = Phaser.Utils.Array.GetRandom(CONFIG.obstaculos);
    const obstaculo = this.grupoObstaculos.create(x, this.chaoEm(x) + 4, tipo);
    obstaculo.setOrigin(0.5, 1).setDepth(2);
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
    const chao = this.chaoEm(xCentro);
    const quantidade = 5;
    for (let i = 0; i < quantidade; i++) {
      const t = i / (quantidade - 1); // de 0 a 1
      const x = xCentro - metadeDoPulo * 0.8 + metadeDoPulo * 1.6 * t;
      const y = chao - 40 - alturaDoPulo * 0.8 * Math.sin(Math.PI * t);
      this.criarMoeda(x, y);
    }
  }

  criarFileiraDeMoedas(xInicio) {
    for (let i = 0; i < 4; i++) {
      const x = xInicio + i * 36;
      this.criarMoeda(x, this.chaoEm(x) - 25);
    }
  }

  criarMoeda(x, y) {
    const moeda = this.grupoMoedas.create(x, y, 'moeda').setDepth(2);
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

  criarCristal(x) {
    const cristal = this.grupoCristais.create(x, this.chaoEm(x) - CONFIG.cristal.altura, 'cristal').setDepth(2);
    // Flutua para cima e para baixo e pisca, para chamar atenção
    this.tweens.add({ targets: cristal, y: cristal.y - 8, yoyo: true, repeat: -1, duration: 600, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: cristal, alpha: 0.7, yoyo: true, repeat: -1, duration: 300 });
  }

  pegarCristal(cristal) {
    if (!cristal.active) return;
    cristal.disableBody(true, false);
    this.moedas += CONFIG.cristal.pontos;
    this.textoMoedas.setText(String(this.moedas));
    Som.cristal();
    this.tweens.killTweensOf(cristal);

    // Explosão de brilhinhos
    const brilhos = this.add.particles(cristal.x, cristal.y, 'brilho', {
      speed: { min: 80, max: 220 },
      lifespan: 600,
      scale: { start: 1.4, end: 0 },
      tint: [0xffffff, 0xe040fb, 0xffd700, 0x80d8ff],
      emitting: false,
    }).setDepth(9);
    brilhos.explode(16);
    this.time.delayedCall(800, () => brilhos.destroy());

    // "+5" subindo
    const texto = this.add
      .text(cristal.x, cristal.y - 10, `+${CONFIG.cristal.pontos}`, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '26px',
        color: '#e040fb',
        stroke: '#ffffff',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(9);
    this.tweens.add({ targets: texto, y: texto.y - 50, alpha: 0, duration: 900, onComplete: () => texto.destroy() });
    this.tweens.add({ targets: cristal, scale: 2, alpha: 0, duration: 300, onComplete: () => cristal.destroy() });
  }

  bater() {
    if (this.acabou) return;
    this.acabou = true;
    Som.pararMusica();
    Som.batida();
    this.physics.pause();
    this.jogador.setTint(0xff0000);
    this.cameras.main.shake(250, 0.01);

    let espera = 700;
    if (this.policial) {
      // O policial alcança a jogadora
      espera = 1500;
      // Para colado atrás da jogadora (de carrinho e moto precisa de mais espaço)
      const xFinal = this.jogador.x - (this.jogador.width + this.policial.width) / 2 + 6;
      this.policial.setTexture('policial-correndo-1');
      this.tweens.add({
        targets: this.policial,
        x: xFinal,
        y: this.chaoEm(xFinal) - this.policial.height / 2,
        duration: 500,
        ease: 'Quad.easeIn',
        onUpdate: () => this.balao.setPosition(this.policial.x - 10, this.policial.y - 30),
        onComplete: () => {
          Som.apito();
          this.policialFala('PEGUEI Alissa!', espera);
        },
      });
    }

    this.time.delayedCall(espera, () => {
      this.scene.pause();
      this.scene.launch('FimDeJogo', { moedas: this.moedas });
    });
  }
}
