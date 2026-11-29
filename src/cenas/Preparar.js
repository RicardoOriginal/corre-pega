import * as Phaser from 'phaser';
import { criarTexturas } from '../texturas.js';

// Primeira cena: prepara os desenhos e vai para a tela inicial.
export class Preparar extends Phaser.Scene {
  constructor() {
    super('Preparar');
  }

  create() {
    criarTexturas(this);
    this.scene.start('Inicio');
  }
}
