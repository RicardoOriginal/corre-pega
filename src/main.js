import * as Phaser from 'phaser';
import { CONFIG } from './config.js';
import { Preparar } from './cenas/Preparar.js';
import { Inicio } from './cenas/Inicio.js';
import { Jogo } from './cenas/Jogo.js';
import { FimDeJogo } from './cenas/FimDeJogo.js';

const jogo = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'jogo',
  width: CONFIG.largura,
  height: CONFIG.altura,
  backgroundColor: CONFIG.cores.ceu,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: CONFIG.gravidade },
      debug: false, // mude para true para ver as "caixas de colisão"
    },
  },
  // Ordem das cenas: a primeira da lista começa sozinha
  scene: [Preparar, Inicio, Jogo, FimDeJogo],
});

// Só no modo de desenvolvimento: permite inspecionar o jogo pelo console do navegador (F12)
if (import.meta.env.DEV) window.jogo = jogo;
