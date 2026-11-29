// =====================================================================
//  CONFIGURAÇÕES DO JOGO
//  Este é o melhor arquivo para começar a mexer!
//  Mude os números, salve o arquivo e veja o que acontece no jogo.
//  Dica: peça para a IA "deixar o pulo mais alto" ou "trocar a cor do
//  personagem" e veja quais linhas ela muda aqui.
// =====================================================================

export const CONFIG = {
  // Tamanho da tela do jogo (em pixels). O jogo se ajusta ao celular sozinho.
  largura: 800,
  altura: 450,

  // ---------- Velocidade ----------
  velocidadeInicial: 300, // quão rápido o mundo anda no começo
  aumentoPorSegundo: 6, // quanto a velocidade aumenta a cada segundo
  velocidadeMaxima: 700, // limite de velocidade

  // ---------- Pulo ----------
  forcaDoPulo: 650, // maior = pula mais alto
  gravidade: 1600, // maior = cai mais rápido
  pulosNoAr: 2, // 1 = pulo simples, 2 = pulo duplo, 3 = pulo triplo...

  // ---------- Moedas e obstáculos ----------
  pontosPorMoeda: 1,
  // Tempo (em segundos) entre um obstáculo e outro
  tempoEntreObstaculos: { minimo: 1.2, maximo: 2.2 },
  // Chance (de 0 a 1) de aparecer um arco de moedas em cima do obstáculo
  chanceDeArcoDeMoedas: 0.6,

  // ---------- Policial ----------
  policial: {
    aparece: true, // false = tira o policial do jogo
    distancia: 95, // quantos pixels ele fica atrás do jogador
    frases: ['PARE!', 'Volta aqui!', 'Pega ladrão!', 'Devolve as moedas!'],
    segundosEntreFrases: 4,
  },

  // ---------- Cores (formato 0xRRGGBB) ----------
  cores: {
    ceu: 0x87ceeb,
    jogador: 0xff5252, // roupa do personagem
    policial: 0x1a3a8f, // uniforme do policial
    pele: 0xffd7a8,
    grama: 0x4caf50,
    terra: 0x8d5524,
    moeda: 0xffd700,
    cacto: 0x2e7d32,
    pedra: 0x9e9e9e,
  },

  // ---------- Textos ----------
  titulo: 'Corre & Pega!',
};
