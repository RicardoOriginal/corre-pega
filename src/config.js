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
  pulosNoAr: 2, // 1 = pulo simples, 3
  // 2 = pulo duplo, 3 = pulo triplo...

  // ---------- Moedas e obstáculos ----------
  pontosPorMoeda: 1,
  // Obstáculos que podem aparecer no caminho (repita um nome para ele aparecer mais vezes)
  obstaculos: ['arvore', 'arvore', 'cacto', 'gelo', 'gelo', 'gelo'],
  // Tempo (em segundos) entre um obstáculo e outro
  tempoEntreObstaculos: { minimo: 1.2, maximo: 2.2 },
  // Chance (de 0 a 1) de aparecer um arco de moedas em cima do obstáculo
  chanceDeArcoDeMoedas: 0.6,

  // ---------- Cristal mágico ----------
  // Fica flutuando lá no alto: precisa de PULO DUPLO para pegar!
  cristal: {
    pontos: 5, // quanto vale cada cristal
    chance: 0.35, // chance (de 0 a 1) de aparecer um cristal entre dois obstáculos
    altura: 210, // quantos pixels acima do chão ele flutua (abaixo de 180 dá para pegar com pulo simples)
  },

  // ---------- Morros ----------
  morros: {
    aparecem: true, // false = chão sempre reto
    alturaMinima: 40, // altura dos morros em pixels
    alturaMaxima: 90,
    larguraMinima: 500, // morros mais largos ficam menos inclinados
    larguraMaxima: 900,
    espacoMinimo: 200, // chão reto entre um morro e outro
    espacoMaximo: 800,
  },

  // ---------- Veículos ----------
  veiculos: true, // true = menina de carrinho e policial de moto | false = os dois correndo a pé

  // ---------- Policial ----------
  policial: {
    aparece: true, // false = tira o policial do jogo
    distancia: 95, // quantos pixels ele fica atrás do jogador
    frases: ['PARE Alissa!', 'espere por mim!', 'Pega ladrão!', 'Devolve as moedas!'],
    segundosEntreFrases: 4,
  },

  // ---------- Tema de Natal ----------
  natal: {
    ativo: true, // false = volta ao tema normal (grama verde, sem neve e sem enfeites)
    neveCaindo: true, // flocos de neve caindo do céu
    flocosPorSegundo: 12, // mais = nevasca!
    musica: true, // música de Natal ("Jingle Bells") tocando durante a corrida
    volumeDaMusica: 0.5, // de 0 (mudo) a 1 (bem alto)
    subtitulo: 'Edição de Natal',
    cenario: true, // noite de Natal com montanhas, floresta, casinhas e boneco de neve (false = céu azul de dia)
    segundosEntreTrenos: 14, // de quanto em quanto tempo o trenó do Papai Noel passa no céu
  },

  // ---------- Cores (formato 0xRRGGBB) ----------
  cores: {
    ceu: 0x87ceeb,
    jogador: 0xd32f2f, // vestido de Natal vermelho (antes era rosa: 0xec407a)
    enfeite: 0xffffff, // barrado branco "de pelúcia" do vestido de Natal
    cabelo: 0x111111, // cabelo preto (0x6d3b1f = castanho, 0xf9d71c = loiro)
    laco: 0xff1744, // lacinho do cabelo (vermelho)
    sapato: 0x111111, // botinhas da menina (pretas)
    policial: 0xb71c1c, // roupa de Natal do policial (antes era azul: 0x1a3a8f)
    carrinho: 0x43a047, // carrinho da menina (verde de Natal)
    moto: 0xff1744, // moto do policial (vermelha; antes era azul: 0x1565c0)
    pele: 0xffd7a8,
    grama: 0x4caf50,
    neve: 0xf4f9ff, // neve em cima do chão (tema de Natal)
    terra: 0x8d5524,
    moeda: 0xffd700,
    cacto: 0x2e7d32,
    arvore: 0x1b5e20, // arvorezinhas de Natal
    pedra: 0x9e9e9e,
    gelo: 0xb3e5fc, // pedra de gelo
    cristal: 0xe040fb, // cristal mágico (roxo/rosa)
  },

  // ---------- Textos ----------
  // Dica: o texto fica sempre entre aspas simples, tudo na mesma linha. Ex.: titulo: 'Meu jogo!',
  titulo: 'ALISSA: pare de me roubar! MINHA MOEDA',
};
