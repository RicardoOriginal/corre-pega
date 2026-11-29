// Desenha os personagens e objetos usando formas simples (círculos e retângulos).
// Assim o jogo não precisa de nenhuma imagem para funcionar.
// Quer trocar por desenhos de verdade? Veja o README, seção "Usar imagens próprias".

import { CONFIG } from './config.js';

/** @param {Phaser.Scene} cena */
export function criarTexturas(cena) {
  const c = CONFIG.cores;
  const g = cena.add.graphics();

  // ---------- Jogador (3 desenhos: correndo 1, correndo 2 e pulando) ----------
  const desenharJogador = (chave, pernas) => {
    g.clear();
    // pernas
    g.fillStyle(0x37474f);
    pernas.forEach(([x, altura]) => g.fillRoundedRect(x, 36, 7, altura, 3));
    // corpo
    g.fillStyle(c.jogador);
    g.fillRoundedRect(8, 18, 24, 22, 6);
    // cabeça
    g.fillStyle(c.pele);
    g.fillCircle(20, 12, 11);
    // boné
    g.fillStyle(c.jogador);
    g.fillRect(9, 1, 22, 6);
    g.fillRect(20, 4, 15, 3);
    // olho
    g.fillStyle(0x000000);
    g.fillCircle(25, 12, 2);
    g.generateTexture(chave, 40, 50);
  };
  desenharJogador('jogador-correndo-1', [[11, 14], [23, 10]]);
  desenharJogador('jogador-correndo-2', [[11, 10], [23, 14]]);
  desenharJogador('jogador-pulando', [[9, 10], [25, 10]]);

  // ---------- Moeda ----------
  g.clear();
  g.fillStyle(0xb8860b);
  g.fillCircle(12, 12, 12);
  g.fillStyle(c.moeda);
  g.fillCircle(12, 12, 10);
  g.fillStyle(0xfff59d);
  g.fillRect(10, 5, 4, 14);
  g.generateTexture('moeda', 24, 24);

  // ---------- Cacto ----------
  g.clear();
  g.fillStyle(c.cacto);
  g.fillRoundedRect(11, 0, 12, 50, 6);
  g.fillRoundedRect(0, 14, 8, 18, 4);
  g.fillRect(4, 26, 10, 6);
  g.fillRoundedRect(26, 8, 8, 18, 4);
  g.fillRect(20, 20, 10, 6);
  g.generateTexture('cacto', 34, 50);

  // ---------- Pedra ----------
  g.clear();
  g.fillStyle(c.pedra);
  g.fillEllipse(22, 18, 44, 30);
  g.fillStyle(0xbdbdbd);
  g.fillEllipse(16, 12, 14, 8);
  g.generateTexture('pedra', 44, 32);

  // ---------- Chão (um pedaço que se repete) ----------
  g.clear();
  g.fillStyle(c.terra);
  g.fillRect(0, 0, 64, 60);
  g.fillStyle(0x6d4c41);
  g.fillCircle(12, 30, 3);
  g.fillCircle(44, 44, 4);
  g.fillCircle(30, 22, 2);
  g.fillStyle(c.grama);
  g.fillRect(0, 0, 64, 12);
  g.generateTexture('chao', 64, 60);

  // ---------- Nuvem ----------
  g.clear();
  g.fillStyle(0xffffff);
  g.fillCircle(20, 25, 15);
  g.fillCircle(40, 18, 18);
  g.fillCircle(60, 25, 15);
  g.fillRect(20, 25, 40, 15);
  g.generateTexture('nuvem', 80, 42);

  g.destroy();
}
