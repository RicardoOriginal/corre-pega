// Botão de alto-falante no canto da tela: toca para tirar ou deixar o som.
// No computador, a tecla M faz a mesma coisa.

import { CONFIG } from './config.js';
import { Som } from './som.js';

/** @param {Phaser.Scene} cena */
export function criarBotaoDeSom(cena) {
  const botao = cena.add
    .image(CONFIG.largura - 34, 72, Som.estaMudo() ? 'som-desligado' : 'som-ligado')
    .setDepth(20)
    .setInteractive({ useHandCursor: true });

  const alternar = () => {
    const ficouMudo = Som.alternarMudo();
    botao.setTexture(ficouMudo ? 'som-desligado' : 'som-ligado');
    // pulinho no botão para mostrar que funcionou
    cena.tweens.add({ targets: botao, scale: 1.25, yoyo: true, duration: 90 });
  };

  botao.on('pointerdown', (_ponteiro, _x, _y, evento) => {
    // Impede que o toque no botão também faça a menina pular (ou comece o jogo)
    evento.stopPropagation();
    alternar();
  });
  cena.input.keyboard?.on('keydown-M', alternar);

  return botao;
}
