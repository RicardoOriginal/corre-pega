import * as Phaser from 'phaser';
import { CONFIG } from '../config.js';
import { lerRecorde } from '../recorde.js';
import { Som } from '../som.js';

export class Inicio extends Phaser.Scene {
  constructor() {
    super('Inicio');
  }

  create() {
    const { largura, altura } = CONFIG;
    const meio = largura / 2;

    this.add.tileSprite(meio, altura - 30, largura, 60, 'chao');
    this.add.image(150, 90, 'nuvem');
    this.add.image(620, 60, 'nuvem').setScale(1.3);

    this.add
      .text(meio, 95, CONFIG.titulo, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '64px',
        color: '#ffeb3b',
        stroke: '#5d4037',
        strokeThickness: 10,
      })
      .setOrigin(0.5);

    const jogador = this.add.image(meio, altura - 85, 'jogador-correndo-1').setScale(1.5);
    this.tweens.add({ targets: jogador, y: jogador.y - 20, yoyo: true, repeat: -1, duration: 400, ease: 'Sine.easeOut' });

    this.add
      .text(meio, 185, 'Toque na tela (ou aperte ESPAÇO) para pular.\nPegue as moedas e desvie dos obstáculos!', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '20px',
        color: '#ffffff',
        align: 'center',
        stroke: '#000000',
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    const comecar = this.add
      .text(meio, 255, '▶ TOQUE PARA COMEÇAR', {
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

    const iniciar = () => {
      Som.ativar();
      this.scene.start('Jogo');
    };
    this.input.once('pointerdown', iniciar);
    this.input.keyboard?.once('keydown-SPACE', iniciar);
  }
}
