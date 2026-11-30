import * as Phaser from 'phaser';
import { CONFIG } from '../config.js';
import { lerRecorde } from '../recorde.js';
import { Som } from '../som.js';
import { criarNeveCaindo } from '../natal.js';
import { criarBotaoDeSom } from '../botaoDeSom.js';
import { criarCenarioDeNatal } from '../cenario.js';

export class Inicio extends Phaser.Scene {
  constructor() {
    super('Inicio');
  }

  create() {
    const { largura, altura } = CONFIG;
    const meio = largura / 2;

    this.cenario = criarCenarioDeNatal(this);
    this.add.tileSprite(meio, altura - 30, largura, 60, 'chao');
    const noite = CONFIG.natal.ativo && CONFIG.natal.cenario;
    this.add.image(150, 90, 'nuvem').setAlpha(noite ? 0.35 : 1);
    this.add.image(620, 60, 'nuvem').setScale(1.3).setAlpha(noite ? 0.35 : 1);

    const titulo = this.add
      .text(meio, 95, CONFIG.titulo, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '64px',
        color: '#ffeb3b',
        stroke: '#5d4037',
        strokeThickness: 10,
        align: 'center',
        wordWrap: { width: largura - 150 }, // deixa espaço para o botão de som
      })
      .setOrigin(0.5);
    // Título comprido: a letra vai diminuindo até caber no espaço de cima da tela
    for (let tamanho = 64; tamanho > 20; tamanho -= 4) {
      titulo.setFontSize(tamanho).setStroke('#5d4037', Math.round(tamanho / 6.4));
      if (titulo.height <= 100) break;
    }
    titulo.setY(28 + titulo.height / 2);

    if (CONFIG.natal.ativo) {
      this.add
        .text(meio, 148, `★ ${CONFIG.natal.subtitulo} ★`, {
          fontFamily: 'Arial Black, Arial, sans-serif',
          fontSize: '26px',
          color: '#d50000',
          stroke: '#ffffff',
          strokeThickness: 6,
        })
        .setOrigin(0.5);
      // Arvorezinhas enfeitando a tela inicial
      [90, 210, 590, 710].forEach((x) => this.add.image(x, altura - 60, 'arvore').setOrigin(0.5, 1).setScale(1.4));
    }
    criarNeveCaindo(this);

    const jogador = this.add.image(meio, altura - 85, 'jogador-correndo-1').setScale(1.5);
    this.tweens.add({ targets: jogador, y: jogador.y - 20, yoyo: true, repeat: -1, duration: 400, ease: 'Sine.easeOut' });

    this.add
      .text(meio, 205, 'Toque na tela (ou aperte ESPAÇO) para pular.\nPegue as moedas e desvie dos obstáculos!', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '20px',
        color: '#ffffff',
        align: 'center',
        stroke: '#000000',
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    const comecar = this.add
      .text(meio, 270, '▶ TOQUE PARA COMEÇAR', {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '28px',
        color: '#ffffff',
        backgroundColor: '#ff5252',
        padding: { x: 16, y: 8 },
      })
      .setOrigin(0.5);
    this.tweens.add({ targets: comecar, scale: 1.08, yoyo: true, repeat: -1, duration: 500 });

    const recorde = lerRecorde();
    if (recorde > 0) {
      this.add
        .text(largura - 16, 16, `Recorde: ${recorde} moedas`, { fontFamily: 'Arial, sans-serif', fontSize: '22px', color: '#ffffff', stroke: '#000000', strokeThickness: 4 })
        .setOrigin(1, 0);
    }

    criarBotaoDeSom(this);

    const iniciar = () => {
      Som.ativar();
      this.scene.start('Jogo');
    };
    this.input.once('pointerdown', iniciar);
    this.input.keyboard?.once('keydown-SPACE', iniciar);
  }

  update(_tempo, delta) {
    // Na tela inicial o cenário passa devagarinho
    this.cenario.atualizar((60 * delta) / 1000);
  }
}
