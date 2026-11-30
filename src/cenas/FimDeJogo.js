import * as Phaser from 'phaser';
import { CONFIG } from '../config.js';
import { lerRecorde, salvarRecorde } from '../recorde.js';
import { criarBotaoDeSom } from '../botaoDeSom.js';

export class FimDeJogo extends Phaser.Scene {
  constructor() {
    super('FimDeJogo');
  }

  /** @param {{ moedas: number }} dados */
  create(dados) {
    const { largura, altura } = CONFIG;
    const meio = largura / 2;
    const moedas = dados.moedas ?? 0;
    const novoRecorde = salvarRecorde(moedas);

    this.add.rectangle(meio, altura / 2, largura, altura, 0x000000, 0.6);

    this.add
      .text(meio, 100, 'Fim de jogo!', { fontFamily: 'Arial Black, Arial, sans-serif', fontSize: '56px', color: '#ffffff', stroke: '#000000', strokeThickness: 8 })
      .setOrigin(0.5);

    this.add
      .text(meio, 190, `Você pegou ${moedas} ${moedas === 1 ? 'moeda' : 'moedas'}`, { fontFamily: 'Arial, sans-serif', fontSize: '36px', color: '#ffd700' })
      .setOrigin(0.5);

    this.add
      .text(meio, 245, novoRecorde ? '🏆 NOVO RECORDE! 🏆' : `Recorde: ${lerRecorde()} moedas`, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '26px',
        color: novoRecorde ? '#76ff03' : '#ffffff',
      })
      .setOrigin(0.5);

    const denovo = this.add
      .text(meio, 330, '↻ deseja jogar novamente', {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '28px',
        color: '#ffffff',
        backgroundColor: '#ff5252',
        padding: { x: 16, y: 8 },
      })
      .setOrigin(0.5);
    this.tweens.add({ targets: denovo, scale: 1.08, yoyo: true, repeat: -1, duration: 500 });

    criarBotaoDeSom(this);

    // Espera um pouquinho para o toque que causou a batida não reiniciar sem querer
    this.time.delayedCall(500, () => {
      const reiniciar = () => this.scene.start('Jogo');
      this.input.once('pointerdown', reiniciar);
      this.input.keyboard?.once('keydown-SPACE', reiniciar);
    });
  }
}
