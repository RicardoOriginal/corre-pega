// Coisas do tema de Natal que aparecem em mais de uma tela.

import { CONFIG } from './config.js';

/** Cor da camada de cima do chão: neve no Natal, grama no resto do ano. */
export function corDoTopoDoChao() {
  return CONFIG.natal.ativo ? CONFIG.cores.neve : CONFIG.cores.grama;
}

/**
 * Faz flocos de neve caírem do céu.
 * @param {Phaser.Scene} cena
 */
export function criarNeveCaindo(cena) {
  const { ativo, neveCaindo, flocosPorSegundo } = CONFIG.natal;
  if (!ativo || !neveCaindo) return;

  cena.add
    .particles(0, -10, 'floco', {
      x: { min: -100, max: CONFIG.largura },
      lifespan: 9000,
      speedY: { min: 40, max: 90 },
      speedX: { min: 0, max: 40 },
      scale: { min: 0.4, max: 1.1 },
      alpha: { min: 0.6, max: 1 },
      frequency: 1000 / flocosPorSegundo,
      advance: 9000, // já começa com neve na tela toda
    })
    .setDepth(8);
}
