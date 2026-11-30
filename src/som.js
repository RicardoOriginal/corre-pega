// Sons feitos com código (sem arquivos de áudio).
// Cada som é uma "notinha" com frequência (grave/agudo) e duração.

let contexto = null;

// Som ligado ou desligado. Fica guardado no aparelho para a próxima vez.
const CHAVE_MUDO = 'corre-pega-mudo';
let mudo = localStorage.getItem(CHAVE_MUDO) === 'sim';

function pegarContexto() {
  if (!contexto) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    contexto = new AudioCtx();
  }
  if (contexto.state === 'suspended') contexto.resume();
  return contexto;
}

/**
 * Toca uma nota.
 * @param {number} frequencia nota inicial em Hz (maior = mais agudo)
 * @param {number} duracao em segundos
 * @param {OscillatorType} tipo 'sine' | 'square' | 'sawtooth' | 'triangle'
 * @param {number} volume de 0 a 1
 * @param {number} [frequenciaFinal] se informada, a nota "escorrega" até ela
 */
function tocar(frequencia, duracao, tipo = 'square', volume = 0.08, frequenciaFinal, quando, destino) {
  // Efeitos não tocam com o som desligado (a música é controlada pelo volume dela)
  if (mudo && !destino) return;
  const ctx = pegarContexto();
  if (!ctx) return;

  const agora = quando ?? ctx.currentTime;
  const oscilador = ctx.createOscillator();
  const ganho = ctx.createGain();

  oscilador.type = tipo;
  oscilador.frequency.setValueAtTime(frequencia, agora);
  if (frequenciaFinal) {
    oscilador.frequency.exponentialRampToValueAtTime(frequenciaFinal, agora + duracao);
  }

  ganho.gain.setValueAtTime(volume, agora);
  ganho.gain.exponentialRampToValueAtTime(0.0001, agora + duracao);

  oscilador.connect(ganho).connect(destino ?? ctx.destination);
  oscilador.start(agora);
  oscilador.stop(agora + duracao);
}

// =====================================================================
//  MÚSICA DE NATAL: "Jingle Bells" (música antiga, livre para usar)
//  Cada nota é [nome, duração em tempos]. 1 tempo = uma batida da música.
//  Quer inventar outra música? Troque as notas da lista!
// =====================================================================
const NOTAS = {
  C3: 130.81, D3: 146.83, F3: 174.61, G3: 196.0,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};

const MELODIA = [
  // "Jingle bells, jingle bells, jingle all the way"
  ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  // "Oh what fun it is to ride in a one horse open sleigh, hey!"
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  // "Jingle bells, jingle bells, jingle all the way"
  ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  // "Oh what fun it is to ride in a one horse open sleigh"
  ['F5', 1], ['F5', 1], ['F5', 1], ['F5', 1], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
];

// Nota grave de cada compasso (4 tempos), tocada nos tempos 1 e 3
const BAIXO = ['C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'D3', 'G3', 'C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'G3', 'C3'];

const SEGUNDOS_POR_TEMPO = 0.28; // menor = música mais rápida

let musica = null; // { volume, proxima } enquanto estiver tocando

function agendarMusica(inicio) {
  const ctx = pegarContexto();
  if (!ctx || !musica) return;

  let t = inicio;
  for (const [nota, tempos] of MELODIA) {
    const duracao = tempos * SEGUNDOS_POR_TEMPO;
    tocar(NOTAS[nota], Math.max(duracao * 0.9, 0.12), 'triangle', 0.12, undefined, t, musica.volume);
    t += duracao;
  }
  BAIXO.forEach((nota, compasso) => {
    const comeco = inicio + compasso * 4 * SEGUNDOS_POR_TEMPO;
    tocar(NOTAS[nota], SEGUNDOS_POR_TEMPO * 1.6, 'sine', 0.18, undefined, comeco, musica.volume);
    tocar(NOTAS[nota], SEGUNDOS_POR_TEMPO * 1.6, 'sine', 0.18, undefined, comeco + 2 * SEGUNDOS_POR_TEMPO, musica.volume);
  });

  // Quando estiver acabando, agenda a próxima vez (a música fica em repetição)
  const fim = t;
  musica.proxima = setTimeout(() => agendarMusica(fim), (fim - ctx.currentTime - 0.5) * 1000);
}

// Se a pessoa sair do jogo (trocar de aba ou de app), o som pausa
document.addEventListener('visibilitychange', () => {
  if (!contexto) return;
  if (document.hidden) contexto.suspend();
  else contexto.resume();
});

export const Som = {
  // Chame uma vez depois de um toque na tela (exigência dos navegadores)
  ativar() {
    pegarContexto();
  },
  moeda() {
    tocar(988, 0.08, 'square', 0.06);
    setTimeout(() => tocar(1319, 0.15, 'square', 0.06), 70);
  },
  pulo() {
    tocar(350, 0.15, 'square', 0.05, 700);
  },
  /** Começa a música de Natal em repetição. @param {number} volume de 0 a 1 */
  tocarMusica(volume = 0.5) {
    const ctx = pegarContexto();
    if (!ctx) return;
    this.pararMusica();
    const ganho = ctx.createGain();
    ganho.gain.value = mudo ? 0 : volume;
    ganho.connect(ctx.destination);
    musica = { volume: ganho, volumeNormal: volume, proxima: 0 };
    agendarMusica(ctx.currentTime + 0.1);
  },
  /** true = som desligado */
  estaMudo() {
    return mudo;
  },
  /** Liga/desliga todos os sons. Devolve true se ficou desligado. */
  alternarMudo() {
    mudo = !mudo;
    localStorage.setItem(CHAVE_MUDO, mudo ? 'sim' : 'nao');
    if (musica) {
      const ctx = pegarContexto();
      musica.volume.gain.setTargetAtTime(mudo ? 0 : musica.volumeNormal, ctx.currentTime, 0.05);
    }
    return mudo;
  },
  pararMusica() {
    if (!musica) return;
    clearTimeout(musica.proxima);
    const ctx = pegarContexto();
    const ganho = musica.volume;
    // abaixa o volume rapidinho e depois desliga
    ganho.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    setTimeout(() => ganho.disconnect(), 400);
    musica = null;
  },
  // Musiquinha mágica do cristal: notas subindo bem rapidinho (Dó, Mi, Sol, Dó, Mi, Sol, Dó)
  cristal() {
    const notas = [1047, 1319, 1568, 2093, 2637, 3136, 4186];
    notas.forEach((nota, i) => {
      setTimeout(() => {
        tocar(nota, 0.25, 'sine', 0.07);
        tocar(nota * 2, 0.12, 'triangle', 0.02); // eco agudinho, som de "brilho"
      }, i * 55);
    });
  },
  apito() {
    tocar(2400, 0.12, 'sine', 0.06);
    setTimeout(() => tocar(2400, 0.3, 'sine', 0.06), 160);
  },
  batida() {
    tocar(220, 0.5, 'sawtooth', 0.1, 40);
  },
};
