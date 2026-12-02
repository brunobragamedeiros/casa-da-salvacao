import { makeTextures } from "../textures.js";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("Boot");
  }

  create() {
    makeTextures(this);
    this.scene.start("Title");
  }
}
