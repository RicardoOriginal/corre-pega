// Sons feitos com código (sem arquivos de áudio).
// Cada som é uma "notinha" com frequência (grave/agudo) e duração.

let contexto = null;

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
function tocar(frequencia, duracao, tipo = 'square', volume = 0.08, frequenciaFinal) {
  const ctx = pegarContexto();
  if (!ctx) return;

  const agora = ctx.currentTime;
  const oscilador = ctx.createOscillator();
  const ganho = ctx.createGain();

  oscilador.type = tipo;
  oscilador.frequency.setValueAtTime(frequencia, agora);
  if (frequenciaFinal) {
    oscilador.frequency.exponentialRampToValueAtTime(frequenciaFinal, agora + duracao);
  }

  ganho.gain.setValueAtTime(volume, agora);
  ganho.gain.exponentialRampToValueAtTime(0.0001, agora + duracao);

  oscilador.connect(ganho).connect(ctx.destination);
  oscilador.start(agora);
  oscilador.stop(agora + duracao);
}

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
  apito() {
    tocar(2400, 0.12, 'sine', 0.06);
    setTimeout(() => tocar(2400, 0.3, 'sine', 0.06), 160);
  },
  batida() {
    tocar(220, 0.5, 'sawtooth', 0.1, 40);
  },
};
