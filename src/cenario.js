// Cenário de Natal no fundo da tela: céu de noite, montanhas, floresta,
// casinhas iluminadas, bonecos de neve e o trenó do Papai Noel passando.
//
// Cada camada anda numa velocidade diferente (as mais longe andam mais devagar).
// Esse truque se chama "paralaxe" e dá a sensação de profundidade.

import * as Phaser from 'phaser';
import { CONFIG } from './config.js';

// Quanto cada camada anda em relação ao chão (1 = mesma velocidade do chão)
const VELOCIDADE_MONTANHAS = 0.08;
const VELOCIDADE_FLORESTA = 0.25;
const VELOCIDADE_CASINHAS = 0.45;

const ENFEITES = ['casa-1', 'casa-2', 'casa-3', 'boneco-de-neve'];

/**
 * Monta o cenário. Devolve um objeto com atualizar(andou), que deve ser
 * chamado a cada quadro com quantos pixels o chão andou.
 * @param {Phaser.Scene} cena
 */
export function criarCenarioDeNatal(cena) {
  const { largura, altura } = CONFIG;
  if (!CONFIG.natal.ativo || !CONFIG.natal.cenario) return { atualizar() {} };

  // Linha onde as coisas do fundo "encostam" (um pouco abaixo do chão, para ficarem atrás dele)
  const horizonte = altura - 52;

  cena.add.image(0, 0, 'ceu-noite').setOrigin(0).setDepth(-10);
  const montanhas = cena.add.tileSprite(largura / 2, horizonte, largura, 160, 'montanhas').setOrigin(0.5, 1).setDepth(-9);
  const floresta = cena.add.tileSprite(largura / 2, horizonte + 6, largura, 104, 'floresta').setOrigin(0.5, 1).setDepth(-8);

  // Casinhas e bonecos de neve: quando somem na esquerda, voltam pela direita
  const enfeites = [];
  let proximoX = 120;
  for (let i = 0; i < 4; i++) {
    enfeites.push(cena.add.image(proximoX, horizonte + 4, Phaser.Utils.Array.GetRandom(ENFEITES)).setOrigin(0.5, 1).setDepth(-7));
    proximoX += Phaser.Math.Between(260, 420);
  }

  // Trenó do Papai Noel passando no céu de vez em quando
  const passarTreno = () => {
    const y = Phaser.Math.Between(50, 140);
    const treno = cena.add.image(largura + 100, y, 'treno').setDepth(-6);
    cena.tweens.add({ targets: treno, x: -160, duration: 7000, onComplete: () => treno.destroy() });
    cena.tweens.add({ targets: treno, y: y + 14, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.easeInOut' });
  };
  cena.time.delayedCall(2500, passarTreno);
  cena.time.addEvent({ delay: CONFIG.natal.segundosEntreTrenos * 1000, loop: true, callback: passarTreno });

  return {
    /** @param {number} andou pixels que o chão andou neste quadro */
    atualizar(andou) {
      montanhas.tilePositionX += andou * VELOCIDADE_MONTANHAS;
      floresta.tilePositionX += andou * VELOCIDADE_FLORESTA;
      for (const enfeite of enfeites) {
        enfeite.x -= andou * VELOCIDADE_CASINHAS;
        if (enfeite.x < -60) {
          // volta pela direita, depois do último, com outro desenho
          const ultimoX = Math.max(...enfeites.map((e) => e.x));
          enfeite.x = Math.max(largura + 60, ultimoX + Phaser.Math.Between(260, 420));
          enfeite.setTexture(Phaser.Utils.Array.GetRandom(ENFEITES));
        }
      }
    },
  };
}
