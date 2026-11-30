// Desenha os personagens e objetos usando formas simples (círculos e retângulos).
// Assim o jogo não precisa de nenhuma imagem para funcionar.
// Quer trocar por desenhos de verdade? Veja o README, seção "Usar imagens próprias".

import { CONFIG } from './config.js';
import { corDoTopoDoChao } from './natal.js';

/** @param {Phaser.Scene} cena */
export function criarTexturas(cena) {
  const c = CONFIG.cores;
  const g = cena.add.graphics();

  // ---------- Peças que se repetem (cabeças e rodas) ----------
  // "ox" e "oy" empurram o desenho para o lado e para baixo (para caber dentro do carrinho/moto)

  /** Cabeça da menina: cabelo liso, rosto, laço, olho e bochecha */
  const desenharCabecaDaMenina = (ox, oy, balanco) => {
    // cabelo comprido e liso caindo nas costas (a ponta balança)
    g.fillStyle(c.cabelo);
    g.fillRect(9 + ox, 6 + oy, 12, 20);
    // ponta do cabelo com corte reto, inclinada para trás
    g.fillPoints(
      [
        { x: 9 + ox, y: 24 + oy },
        { x: 21 + ox, y: 24 + oy },
        { x: 16 - balanco + ox, y: 33 + oy },
        { x: 9 - balanco + ox, y: 33 + oy },
      ],
      true,
    );
    // brilho do cabelo liso
    g.fillStyle(0xffffff, 0.18);
    g.fillRect(12 + ox, 8 + oy, 2, 18);
    // topo da cabeça (fica atrás do rosto)
    g.fillStyle(c.cabelo);
    g.fillCircle(19 + ox, 11 + oy, 11);
    // rosto
    g.fillStyle(c.pele);
    g.fillCircle(22 + ox, 13 + oy, 8);
    // franjinha
    g.fillStyle(c.cabelo);
    g.fillEllipse(23 + ox, 5 + oy, 14, 6);
    // lacinho
    g.fillStyle(c.laco);
    g.fillTriangle(8 + ox, 0 + oy, 8 + ox, 10 + oy, 14 + ox, 5 + oy);
    g.fillTriangle(20 + ox, 0 + oy, 20 + ox, 10 + oy, 14 + ox, 5 + oy);
    g.fillCircle(14 + ox, 5 + oy, 2);
    // olho com cílios
    g.fillStyle(0x000000);
    g.fillCircle(25 + ox, 12 + oy, 2);
    g.fillRect(26 + ox, 8 + oy, 1, 2);
    g.fillRect(28 + ox, 9 + oy, 1, 2);
    // bochecha rosada
    g.fillStyle(0xff8a80);
    g.fillCircle(25 + ox, 17 + oy, 2);
  };

  /** Cabeça do policial: rosto, bigode, olho e gorro de Papai Noel */
  const desenharCabecaDoPolicial = (ox, oy) => {
    g.fillStyle(c.pele);
    g.fillCircle(20 + ox, 15 + oy, 10);
    // bigode
    g.fillStyle(0x4e342e);
    g.fillRect(21 + ox, 19 + oy, 9, 3);
    // olho
    g.fillStyle(0x000000);
    g.fillCircle(25 + ox, 13 + oy, 2);
    // gorro de Papai Noel (caído para trás, com pompom)
    g.fillStyle(c.policial);
    g.fillTriangle(9 + ox, 7 + oy, 31 + ox, 7 + oy, 4 + ox, 1 + oy);
    g.fillStyle(c.enfeite);
    g.fillRoundedRect(8 + ox, 5 + oy, 24, 5, 2);
    g.fillCircle(4 + ox, 3 + oy, 3);
    // estrelinha de polícia no gorro
    g.fillStyle(0xffd700);
    g.fillRect(24 + ox, 6 + oy, 3, 3);
  };

  /** Roda com raios. "giro" muda a posição dos raios (assim parece que a roda está girando). */
  const desenharRoda = (x, y, raio, giro) => {
    g.fillStyle(0x212121);
    g.fillCircle(x, y, raio);
    g.fillStyle(0xbdbdbd);
    g.fillCircle(x, y, raio * 0.5);
    g.lineStyle(1.5, 0x616161);
    for (const a of [giro, giro + Math.PI / 2]) {
      const dx = Math.cos(a) * raio * 0.75;
      const dy = Math.sin(a) * raio * 0.75;
      g.lineBetween(x - dx, y - dy, x + dx, y + dy);
    }
  };

  // ---------- Jogadora: uma menina (3 desenhos: correndo 1, correndo 2 e pulando) ----------
  // "pernas" = posição e tamanho de cada perna; "balanco" = quanto a ponta do cabelo vai para trás
  const desenharJogador = (chave, pernas, balanco) => {
    g.clear();
    // pernas e botinhas de Natal (com pelinho branco em cima)
    pernas.forEach(([x, altura]) => {
      g.fillStyle(c.pele);
      g.fillRect(x, 38, 5, altura);
      g.fillStyle(c.sapato);
      g.fillRoundedRect(x - 1, 34 + altura, 7, 5, 1);
      g.fillRoundedRect(x - 1, 36 + altura, 9, 3, 1);
      g.fillStyle(c.enfeite);
      g.fillRect(x - 1, 33 + altura, 7, 2);
    });
    // vestido: parte de cima + saia rodada
    g.fillStyle(c.jogador);
    g.fillRoundedRect(12, 20, 16, 12, 4);
    g.fillTriangle(4, 41, 36, 41, 20, 24);
    // enfeites de Natal: gola e barrado brancos, cinto preto com fivela dourada
    g.fillStyle(c.enfeite);
    g.fillRoundedRect(12, 19, 16, 4, 2);
    g.fillRoundedRect(3, 37, 34, 4, 2);
    g.fillStyle(0x212121);
    g.fillRect(12, 28, 16, 3);
    g.fillStyle(0xffd700);
    g.fillRect(20, 27, 4, 5);
    // botões brancos
    g.fillStyle(c.enfeite);
    g.fillCircle(25, 34, 1.5);
    desenharCabecaDaMenina(0, 0, balanco);
    g.generateTexture(chave, 40, 50);
  };

  // ---------- Menina no carrinho (3 desenhos: andando 1, andando 2 e pulando) ----------
  // "giro" = posição dos raios da roda; "pulinho" = o carrinho balança 1 pixel na estrada
  const desenharMeninaNoCarrinho = (chave, giro, pulinho, balanco) => {
    g.clear();
    const p = pulinho;
    // menina sentada (só aparece da cintura para cima)
    g.fillStyle(c.jogador);
    g.fillRoundedRect(14, 19 + p, 16, 10, 4);
    g.fillStyle(c.enfeite);
    g.fillRoundedRect(14, 18 + p, 16, 3, 1);
    desenharCabecaDaMenina(4, 1 + p, balanco);
    // braço segurando o volante
    g.lineStyle(4, c.jogador);
    g.lineBetween(26, 24 + p, 35, 23 + p);
    g.fillStyle(c.pele);
    g.fillCircle(36, 23 + p, 2);
    // volante
    g.fillStyle(0x212121);
    g.fillEllipse(38, 23 + p, 3, 8);
    // para-brisa
    g.fillStyle(0xb3e5fc, 0.8);
    g.fillPoints([{ x: 40, y: 26 + p }, { x: 44, y: 13 + p }, { x: 47, y: 14 + p }, { x: 45, y: 26 + p }], true);
    // lataria do carrinho
    g.fillStyle(c.carrinho);
    g.fillRoundedRect(2, 25 + p, 56, 15, 6);
    g.fillStyle(0xffffff, 0.35);
    g.fillRoundedRect(6, 27 + p, 46, 3, 1); // brilho da lataria
    // porta
    g.lineStyle(1, 0x000000, 0.3);
    g.strokeRoundedRect(16, 28 + p, 20, 10, 3);
    // guirlanda de Natal na porta
    g.fillStyle(0x2e7d32);
    g.fillCircle(26, 33 + p, 4);
    g.fillStyle(c.carrinho);
    g.fillCircle(26, 33 + p, 1.8);
    g.fillStyle(0xff1744);
    g.fillTriangle(26, 36 + p, 23, 34 + p, 23, 38 + p);
    g.fillTriangle(26, 36 + p, 29, 34 + p, 29, 38 + p);
    // farol, lanterna e para-choques
    g.fillStyle(0xfff176);
    g.fillCircle(56, 29 + p, 2.5);
    g.fillStyle(0xff1744);
    g.fillRect(2, 28 + p, 3, 4);
    g.fillStyle(0x9e9e9e);
    g.fillRoundedRect(54, 35 + p, 6, 3, 1);
    g.fillRoundedRect(0, 35 + p, 6, 3, 1);
    // rodas
    desenharRoda(15, 40, 7, giro);
    desenharRoda(45, 40, 7, giro);
    g.generateTexture(chave, 60, 48);
  };

  if (CONFIG.veiculos) {
    desenharMeninaNoCarrinho('jogador-correndo-1', 0, 0, 3);
    desenharMeninaNoCarrinho('jogador-correndo-2', Math.PI / 4, 1, 5);
    desenharMeninaNoCarrinho('jogador-pulando', Math.PI / 8, 0, 8);
  } else {
    desenharJogador('jogador-correndo-1', [[12, 9], [23, 6]], 2);
    desenharJogador('jogador-correndo-2', [[12, 6], [23, 9]], 4);
    desenharJogador('jogador-pulando', [[10, 5], [25, 5]], 7);
  }

  // ---------- Policial de Natal (3 desenhos: correndo 1, correndo 2 e pulando) ----------
  const desenharPolicial = (chave, pernas, bracoX) => {
    g.clear();
    // calça e botas pretas
    g.fillStyle(0x212121);
    pernas.forEach(([x, altura]) => g.fillRoundedRect(x, 38, 7, altura, 3));
    // braço (balança enquanto corre) com punho branco
    g.fillStyle(c.policial);
    g.fillRoundedRect(bracoX, 24, 6, 14, 3);
    g.fillStyle(c.enfeite);
    g.fillRect(bracoX, 35, 6, 3);
    // casaco de Natal com barrado branco
    g.fillStyle(c.policial);
    g.fillRoundedRect(8, 20, 24, 22, 6);
    g.fillStyle(c.enfeite);
    g.fillRoundedRect(7, 38, 26, 4, 2);
    g.fillRect(19, 20, 3, 18); // faixa branca no meio
    // cinto com fivela dourada
    g.fillStyle(0x212121);
    g.fillRect(8, 32, 24, 3);
    g.fillStyle(0xffd700);
    g.fillRect(18, 31, 5, 5);
    // distintivo de policial
    g.fillStyle(0xffd700);
    g.fillCircle(27, 26, 3);
    desenharCabecaDoPolicial(0, 0);
    g.generateTexture(chave, 40, 52);
  };

  // ---------- Policial de moto (3 desenhos: andando 1, andando 2 e pulando) ----------
  // "sirene" = cor da luz da sirene (troca entre vermelho e azul, piscando)
  const desenharPolicialDeMoto = (chave, giro, sirene) => {
    g.clear();
    // escapamento
    g.fillStyle(0x9e9e9e);
    g.fillRoundedRect(3, 37, 22, 4, 2);
    // sirene em cima de um cabinho, atrás do banco
    g.fillStyle(0x424242);
    g.fillRect(7, 19, 2, 13);
    g.fillStyle(sirene);
    g.fillCircle(8, 17, 4);
    g.fillStyle(0xffffff, 0.7);
    g.fillCircle(7, 16, 1.3);
    // para-lama de trás e banco
    g.fillStyle(c.moto);
    g.fillRoundedRect(3, 30, 20, 5, 2);
    g.fillStyle(0x212121);
    g.fillRoundedRect(14, 33, 22, 5, 2);
    // policial sentado: casaco de Natal com faixa branca, cinto e distintivo
    g.fillStyle(c.policial);
    g.fillRoundedRect(18, 20, 22, 16, 6);
    g.fillStyle(c.enfeite);
    g.fillRect(28, 20, 3, 14);
    g.fillStyle(0x212121);
    g.fillRect(18, 30, 22, 3);
    g.fillStyle(0xffd700);
    g.fillRect(27, 29, 5, 5);
    g.fillCircle(36, 25, 2.5);
    // perna (coxa para a frente e bota no pedal)
    g.fillStyle(0x212121);
    g.fillRoundedRect(26, 33, 16, 6, 3);
    g.fillRoundedRect(37, 33, 6, 11, 3);
    desenharCabecaDoPolicial(10, 2);
    // braço no guidão
    g.lineStyle(5, c.policial);
    g.lineBetween(33, 25, 45, 21);
    g.fillStyle(c.enfeite);
    g.fillCircle(45, 21, 2.5);
    // tanque e corpo da moto
    g.fillStyle(c.moto);
    g.fillPoints([{ x: 22, y: 38 }, { x: 44, y: 31 }, { x: 50, y: 35 }, { x: 46, y: 41 }, { x: 24, y: 42 }], true);
    g.fillStyle(0xffffff);
    g.fillRect(28, 37, 14, 2); // faixa branca de polícia
    // carenagem da frente e para-brisa
    g.fillStyle(c.moto);
    g.fillPoints([{ x: 44, y: 27 }, { x: 54, y: 22 }, { x: 59, y: 30 }, { x: 52, y: 38 }, { x: 46, y: 35 }], true);
    g.fillStyle(0xb3e5fc, 0.8);
    g.fillPoints([{ x: 48, y: 24 }, { x: 52, y: 12 }, { x: 56, y: 14 }, { x: 54, y: 23 }], true);
    // estrelinha de polícia na frente
    g.fillStyle(0xffd700);
    g.fillCircle(52, 30, 2.5);
    // farol
    g.fillStyle(0xfff176);
    g.fillCircle(59, 31, 2.5);
    // garfo da roda da frente
    g.lineStyle(3, 0x9e9e9e);
    g.lineBetween(53, 34, 52, 43);
    // rodas
    desenharRoda(13, 43, 8, giro);
    desenharRoda(52, 43, 8, giro);
    g.generateTexture(chave, 62, 52);
  };

  if (CONFIG.veiculos) {
    desenharPolicialDeMoto('policial-correndo-1', 0, 0xff1744);
    desenharPolicialDeMoto('policial-correndo-2', Math.PI / 4, 0x2979ff);
    desenharPolicialDeMoto('policial-pulando', Math.PI / 8, 0xff1744);
  } else {
    desenharPolicial('policial-correndo-1', [[11, 14], [23, 10]], 5);
    desenharPolicial('policial-correndo-2', [[11, 10], [23, 14]], 29);
    desenharPolicial('policial-pulando', [[9, 10], [25, 10]], 30);
  }

  // ---------- Moeda ----------
  g.clear();
  g.fillStyle(0xb8860b);
  g.fillCircle(12, 12, 12);
  g.fillStyle(c.moeda);
  g.fillCircle(12, 12, 10);
  g.fillStyle(0xfff59d);
  g.fillRect(10, 5, 4, 14);
  g.generateTexture('moeda', 24, 24);

  const natal = CONFIG.natal.ativo;
  const coresDasLuzes = [0xff1744, 0xffd700, 0x2979ff, 0x00e676];

  // ---------- Cacto (no Natal: gorro, pisca-pisca e neve) ----------
  g.clear();
  const topoCacto = natal ? 10 : 0; // espaço para o gorro
  g.fillStyle(c.cacto);
  g.fillRoundedRect(11, topoCacto, 12, 50, 6);
  g.fillRoundedRect(0, topoCacto + 14, 8, 18, 4);
  g.fillRect(4, topoCacto + 26, 10, 6);
  g.fillRoundedRect(26, topoCacto + 8, 8, 18, 4);
  g.fillRect(20, topoCacto + 20, 10, 6);
  if (natal) {
    // fio do pisca-pisca enrolado no cacto
    g.lineStyle(1, 0x1b5e20);
    g.lineBetween(11, 18, 23, 24);
    g.lineBetween(23, 24, 11, 32);
    g.lineBetween(11, 32, 23, 40);
    g.lineBetween(23, 40, 11, 48);
    // luzinhas coloridas
    [[11, 18], [17, 21], [23, 24], [17, 28], [11, 32], [17, 36], [23, 40], [17, 44], [11, 48], [2, 28], [30, 22]].forEach(([x, y], i) => {
      g.fillStyle(coresDasLuzes[i % coresDasLuzes.length]);
      g.fillCircle(x, y, 2);
    });
    // neve em cima dos braços
    g.fillStyle(c.neve);
    g.fillEllipse(4, 24, 9, 4);
    g.fillEllipse(30, 18, 9, 4);
    // gorro de Papai Noel
    g.fillStyle(0xd32f2f);
    g.fillTriangle(10, 13, 25, 13, 30, 1);
    g.fillStyle(0xffffff);
    g.fillRoundedRect(9, 11, 16, 4, 2);
    g.fillCircle(30, 2, 2.5);
  }
  g.generateTexture('cacto', 34, topoCacto + 50);

  // ---------- Arvorezinha de Natal (bem pequena) ----------
  g.clear();
  // tronco
  g.fillStyle(0x6d4c41);
  g.fillRect(12, 32, 6, 8);
  // folhas (3 triângulos, um em cima do outro)
  g.fillStyle(c.arvore);
  g.fillTriangle(1, 34, 29, 34, 15, 16);
  g.fillTriangle(4, 25, 26, 25, 15, 9);
  g.fillTriangle(7, 16, 23, 16, 15, 4);
  // bolinhas de Natal
  g.fillStyle(0xff1744);
  g.fillCircle(10, 30, 2);
  g.fillStyle(0x2979ff);
  g.fillCircle(20, 22, 2);
  g.fillStyle(0xffd700);
  g.fillCircle(13, 15, 2);
  g.fillStyle(0xffffff);
  g.fillCircle(21, 31, 2);
  // estrela no topo
  g.fillStyle(0xffd700);
  g.fillTriangle(15, 0, 12, 6, 18, 6);
  g.fillTriangle(15, 7, 12, 2, 18, 2);
  g.generateTexture('arvore', 30, 40);

  // ---------- Pedra ----------
  g.clear();
  g.fillStyle(c.pedra);
  g.fillEllipse(22, 18, 44, 30);
  g.fillStyle(0xbdbdbd);
  g.fillEllipse(16, 12, 14, 8);
  if (natal) {
    // neve em cima da pedra
    g.fillStyle(c.neve);
    g.fillEllipse(22, 7, 32, 10);
    g.fillCircle(10, 9, 3);
    g.fillCircle(33, 9, 3);
    // fita vermelha em volta, com laço
    g.fillStyle(0xd32f2f);
    g.fillRect(19, 6, 5, 26);
    g.fillTriangle(21, 18, 12, 13, 12, 23);
    g.fillTriangle(21, 18, 30, 13, 30, 23);
    g.fillStyle(0xb71c1c);
    g.fillCircle(21, 18, 2.5);
    // azevinho: folhinhas verdes e frutinhas vermelhas
    g.fillStyle(0x2e7d32);
    g.fillEllipse(31, 4, 9, 4);
    g.fillEllipse(37, 6, 9, 4);
    g.fillStyle(0xff1744);
    g.fillCircle(33, 7, 1.8);
    g.fillCircle(36, 8, 1.8);
  }
  g.generateTexture('pedra', 44, 32);

  // ---------- Pedra de gelo (cristal azulzinho e brilhante) ----------
  g.clear();
  // formato do bloco de gelo, com pontas
  const contornoGelo = [
    { x: 2, y: 34 }, { x: 0, y: 18 }, { x: 8, y: 6 }, { x: 16, y: 10 },
    { x: 22, y: 0 }, { x: 32, y: 8 }, { x: 38, y: 20 }, { x: 36, y: 34 },
  ];
  g.fillStyle(c.gelo);
  g.fillPoints(contornoGelo, true);
  // faces mais escuras (dá a ideia de cristal)
  g.fillStyle(0x4fc3f7, 0.55);
  g.fillPoints([{ x: 22, y: 0 }, { x: 32, y: 8 }, { x: 38, y: 20 }, { x: 36, y: 34 }, { x: 24, y: 34 }, { x: 26, y: 16 }], true);
  g.fillStyle(0x81d4fa, 0.6);
  g.fillPoints([{ x: 0, y: 18 }, { x: 8, y: 6 }, { x: 12, y: 20 }, { x: 2, y: 34 }], true);
  // contorno
  g.lineStyle(1.5, 0x0288d1);
  g.strokePoints(contornoGelo, true);
  // brilhos
  g.fillStyle(0xffffff, 0.9);
  g.fillTriangle(10, 10, 13, 12, 8, 22);
  g.fillTriangle(22, 4, 25, 6, 21, 14);
  g.fillCircle(30, 26, 1.5);
  g.fillCircle(14, 28, 1);
  g.generateTexture('gelo', 40, 36);

  // ---------- Cristal mágico (pedra preciosa para pegar) ----------
  g.clear();
  // formato de diamante: parte de cima larga e ponta embaixo
  const contornoCristal = [{ x: 6, y: 1 }, { x: 18, y: 1 }, { x: 24, y: 9 }, { x: 12, y: 29 }, { x: 0, y: 9 }];
  g.fillStyle(c.cristal);
  g.fillPoints(contornoCristal, true);
  // facetas (lados claros e escuros, como uma joia)
  g.fillStyle(0xffffff, 0.45);
  g.fillPoints([{ x: 6, y: 1 }, { x: 12, y: 9 }, { x: 0, y: 9 }], true);
  g.fillPoints([{ x: 12, y: 9 }, { x: 18, y: 1 }, { x: 24, y: 9 }], true);
  g.fillStyle(0x000000, 0.2);
  g.fillPoints([{ x: 12, y: 9 }, { x: 24, y: 9 }, { x: 12, y: 29 }], true);
  g.lineStyle(1.5, 0x8e24aa);
  g.strokePoints(contornoCristal, true);
  g.lineBetween(0, 9, 24, 9);
  // brilho
  g.fillStyle(0xffffff);
  g.fillTriangle(5, 11, 8, 11, 10, 18);
  g.generateTexture('cristal', 25, 30);

  // ---------- Brilhinho (estrela que sai do cristal) ----------
  g.clear();
  g.fillStyle(0xffffff);
  g.fillTriangle(5, 0, 3.5, 5, 6.5, 5);
  g.fillTriangle(5, 10, 3.5, 5, 6.5, 5);
  g.fillTriangle(0, 5, 5, 3.5, 5, 6.5);
  g.fillTriangle(10, 5, 5, 3.5, 5, 6.5);
  g.generateTexture('brilho', 10, 10);

  // ---------- Botão de som (alto-falante ligado e desligado) ----------
  const desenharAltoFalante = (chave, ligado) => {
    g.clear();
    // fundo redondo
    g.fillStyle(0x000000, 0.4);
    g.fillCircle(22, 22, 21);
    g.lineStyle(2, 0xffffff, 0.9);
    g.strokeCircle(22, 22, 20);
    // alto-falante
    g.fillStyle(0xffffff);
    g.fillRect(9, 17, 7, 10);
    g.fillTriangle(14, 22, 23, 11, 23, 33);
    g.fillRect(15, 17, 8, 10);
    if (ligado) {
      // ondas de som
      g.lineStyle(2.5, 0xffffff);
      g.beginPath();
      g.arc(24, 22, 6, -0.9, 0.9);
      g.strokePath();
      g.beginPath();
      g.arc(24, 22, 11, -0.9, 0.9);
      g.strokePath();
    } else {
      // X vermelho
      g.lineStyle(3, 0xff5252);
      g.lineBetween(27, 16, 37, 28);
      g.lineBetween(37, 16, 27, 28);
    }
    g.generateTexture(chave, 44, 44);
  };
  desenharAltoFalante('som-ligado', true);
  desenharAltoFalante('som-desligado', false);

  // =====================================================================
  //  CENÁRIO DE NATAL (fundo): céu de noite, montanhas, floresta, casinhas,
  //  boneco de neve e o trenó do Papai Noel
  // =====================================================================

  // ---------- Céu de noite com estrelas e lua (desenhado com degradê) ----------
  if (!cena.textures.exists('ceu-noite')) {
    const ceu = cena.textures.createCanvas('ceu-noite', CONFIG.largura, CONFIG.altura);
    const ctx = ceu.getContext();
    const degrade = ctx.createLinearGradient(0, 0, 0, CONFIG.altura);
    degrade.addColorStop(0, '#0b1d3a'); // azul bem escuro lá em cima
    degrade.addColorStop(0.6, '#24467a');
    degrade.addColorStop(1, '#5b7fb5'); // mais clarinho perto do chão
    ctx.fillStyle = degrade;
    ctx.fillRect(0, 0, CONFIG.largura, CONFIG.altura);
    // estrelas
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.random() * 0.6})`;
      const tamanho = Math.random() < 0.15 ? 2 : 1;
      ctx.fillRect(Math.random() * CONFIG.largura, Math.random() * CONFIG.altura * 0.6, tamanho, tamanho);
    }
    // lua com brilho em volta
    const brilho = ctx.createRadialGradient(660, 80, 20, 660, 80, 70);
    brilho.addColorStop(0, 'rgba(255,248,220,0.5)');
    brilho.addColorStop(1, 'rgba(255,248,220,0)');
    ctx.fillStyle = brilho;
    ctx.fillRect(560, 0, 200, 170);
    ctx.fillStyle = '#fff8dc';
    ctx.beginPath();
    ctx.arc(660, 80, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(200,190,160,0.5)';
    [[650, 72, 5], [670, 90, 4], [668, 70, 3]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ceu.refresh();
  }

  // ---------- Montanhas com neve no topo (pedaço que se repete) ----------
  g.clear();
  const picos = [[0, 110], [60, 50], [130, 100], [200, 30], [280, 95], [350, 45], [430, 100], [512, 110]];
  g.fillStyle(0x3d5a80);
  g.fillPoints([...picos.map(([x, y]) => ({ x, y })), { x: 512, y: 160 }, { x: 0, y: 160 }], true);
  g.fillStyle(0xe8f1ff);
  for (const [x, y] of [[60, 50], [200, 30], [350, 45]]) {
    g.fillPoints([{ x, y }, { x: x + 14, y: y + 18 }, { x: x + 4, y: y + 14 }, { x: x - 4, y: y + 20 }, { x: x - 14, y: y + 18 }], true);
  }
  g.generateTexture('montanhas', 512, 160);

  // ---------- Floresta de pinheiros com neve (pedaço que se repete) ----------
  g.clear();
  const pinheiros = [[22, 70], [58, 90], [95, 60], [138, 85], [180, 65], [220, 95], [262, 72], [298, 80]];
  for (const [x, alturaPinheiro] of pinheiros) {
    const base = 100;
    const topo = base - alturaPinheiro;
    const largura = alturaPinheiro * 0.42;
    g.fillStyle(0x3e2723);
    g.fillRect(x - 2, base - 8, 4, 8);
    // 3 andares de galhos, cada um com neve em cima
    for (let andar = 0; andar < 3; andar++) {
      const y0 = topo + (andar * alturaPinheiro) / 4;
      const y1 = y0 + alturaPinheiro / 2.2;
      const meia = (largura * (andar + 1.5)) / 3.5;
      g.fillStyle(0x1e4d3a);
      g.fillTriangle(x - meia, y1, x + meia, y1, x, y0);
      g.fillStyle(0xf4f9ff);
      g.fillTriangle(x - meia * 0.45, y0 + (y1 - y0) * 0.45, x + meia * 0.45, y0 + (y1 - y0) * 0.45, x, y0);
    }
  }
  g.fillStyle(0xf4f9ff);
  g.fillRect(0, 96, 320, 8);
  g.generateTexture('floresta', 320, 104);

  // ---------- Casinhas de Natal (3 cores) ----------
  const desenharCasa = (chave, corParede) => {
    g.clear();
    // chaminé com neve
    g.fillStyle(0x8d6e63);
    g.fillRect(54, 10, 10, 22);
    g.fillStyle(0xffffff);
    g.fillRoundedRect(52, 7, 14, 5, 2);
    // parede
    g.fillStyle(corParede);
    g.fillRect(10, 40, 60, 40);
    // telhado coberto de neve
    g.fillStyle(0x4e342e);
    g.fillTriangle(2, 44, 78, 44, 40, 12);
    g.fillStyle(0xffffff);
    g.fillTriangle(7, 40, 73, 40, 40, 9);
    // pisca-pisca na beirada do telhado
    for (let i = 0; i < 9; i++) {
      g.fillStyle(coresDasLuzes[i % coresDasLuzes.length]);
      g.fillCircle(8 + i * 8, 46, 2);
    }
    // janelas acesas
    g.fillStyle(0xffe082);
    g.fillRect(16, 52, 14, 12);
    g.fillRect(50, 52, 14, 12);
    g.lineStyle(1.5, 0x5d4037);
    g.strokeRect(16, 52, 14, 12);
    g.strokeRect(50, 52, 14, 12);
    g.lineBetween(23, 52, 23, 64);
    g.lineBetween(16, 58, 30, 58);
    g.lineBetween(57, 52, 57, 64);
    g.lineBetween(50, 58, 64, 58);
    // porta com guirlanda
    g.fillStyle(0x5d4037);
    g.fillRect(34, 60, 12, 20);
    g.fillStyle(0x2e7d32);
    g.fillCircle(40, 66, 4);
    g.fillStyle(0x5d4037);
    g.fillCircle(40, 66, 1.8);
    g.fillStyle(0xff1744);
    g.fillCircle(40, 69, 1.5);
    g.generateTexture(chave, 80, 80);
  };
  desenharCasa('casa-1', 0xc62828);
  desenharCasa('casa-2', 0x6d4c41);
  desenharCasa('casa-3', 0x1565c0);

  // ---------- Boneco de neve ----------
  g.clear();
  g.fillStyle(0xffffff);
  g.fillCircle(20, 44, 12);
  g.fillCircle(20, 26, 9);
  g.lineStyle(1, 0xb0bec5);
  g.strokeCircle(20, 44, 12);
  g.strokeCircle(20, 26, 9);
  // cachecol vermelho
  g.fillStyle(0xff1744);
  g.fillRect(12, 33, 16, 4);
  g.fillRect(22, 33, 4, 10);
  // chapéu
  g.fillStyle(0x212121);
  g.fillRect(12, 16, 16, 3);
  g.fillRect(15, 6, 10, 11);
  // olhos, nariz de cenoura e botões
  g.fillCircle(17, 24, 1.3);
  g.fillCircle(23, 24, 1.3);
  g.fillStyle(0xff9800);
  g.fillTriangle(20, 27, 20, 29, 27, 28);
  g.fillStyle(0x212121);
  g.fillCircle(20, 42, 1.3);
  g.fillCircle(20, 48, 1.3);
  // braços de galho
  g.lineStyle(1.5, 0x5d4037);
  g.lineBetween(9, 40, 1, 32);
  g.lineBetween(31, 40, 39, 32);
  g.generateTexture('boneco-de-neve', 40, 56);

  // ---------- Trenó do Papai Noel com renas (voando para a esquerda) ----------
  g.clear();
  const desenharRena = (x, narizVermelho) => {
    g.fillStyle(0x8d6e63);
    g.fillEllipse(x + 14, 26, 24, 11); // corpo
    g.lineStyle(2, 0x6d4c41);
    g.lineBetween(x + 6, 30, x + 2, 38); // pernas
    g.lineBetween(x + 10, 30, x + 9, 38);
    g.lineBetween(x + 19, 30, x + 21, 38);
    g.lineBetween(x + 23, 30, x + 27, 37);
    g.fillStyle(0x8d6e63);
    g.fillRect(x + 1, 16, 5, 10); // pescoço
    g.fillEllipse(x + 2, 15, 10, 7); // cabeça
    g.lineStyle(1.5, 0x5d4037);
    g.lineBetween(x + 4, 12, x + 7, 4); // chifres
    g.lineBetween(x + 6, 7, x + 10, 6);
    g.lineBetween(x + 1, 12, x, 5);
    g.fillStyle(narizVermelho ? 0xff1744 : 0x3e2723);
    g.fillCircle(x - 3, 16, narizVermelho ? 2.5 : 1.5);
  };
  desenharRena(6, true); // a da frente é o Rudolph, com nariz vermelho
  desenharRena(40, false);
  // rédeas douradas
  g.lineStyle(1, 0xffd700);
  g.lineBetween(20, 24, 40, 24);
  g.lineBetween(54, 24, 82, 28);
  // saco de presentes
  g.fillStyle(0x2e7d32);
  g.fillEllipse(126, 22, 22, 20);
  g.fillStyle(0xffd700);
  g.fillRect(121, 12, 4, 4);
  // Papai Noel
  g.fillStyle(0xd32f2f);
  g.fillRoundedRect(98, 16, 16, 16, 5);
  g.fillStyle(0xffd7a8);
  g.fillCircle(104, 13, 5);
  g.fillStyle(0xffffff);
  g.fillEllipse(102, 18, 9, 7); // barba
  g.fillStyle(0xd32f2f);
  g.fillTriangle(99, 10, 110, 10, 113, 3); // gorro
  g.fillStyle(0xffffff);
  g.fillRect(98, 9, 13, 3);
  g.fillCircle(113, 3, 2);
  // trenó
  g.fillStyle(0xc62828);
  g.fillPoints([{ x: 84, y: 26 }, { x: 140, y: 26 }, { x: 138, y: 38 }, { x: 92, y: 38 }], true);
  g.fillStyle(0xffd700);
  g.fillRect(88, 28, 50, 2);
  g.lineStyle(2, 0xffd700);
  g.lineBetween(88, 43, 140, 43); // esqui
  g.lineBetween(88, 43, 84, 38);
  g.lineBetween(100, 38, 100, 43);
  g.lineBetween(130, 38, 130, 43);
  g.generateTexture('treno', 144, 46);

  // ---------- Floco de neve ----------
  g.clear();
  g.fillStyle(0xffffff);
  g.fillCircle(3, 3, 3);
  g.generateTexture('floco', 6, 6);

  // ---------- Chão (um pedaço que se repete) ----------
  g.clear();
  g.fillStyle(c.terra);
  g.fillRect(0, 0, 64, 60);
  g.fillStyle(0x6d4c41);
  g.fillCircle(12, 30, 3);
  g.fillCircle(44, 44, 4);
  g.fillCircle(30, 22, 2);
  g.fillStyle(corDoTopoDoChao());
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
