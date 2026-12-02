import { BootScene } from "./scenes/BootScene.js";
import { TitleScene } from "./scenes/TitleScene.js";
import { BasementScene } from "./scenes/BasementScene.js";
import { StairsScene } from "./scenes/StairsScene.js";
import { AtticScene } from "./scenes/AtticScene.js";
import { EndingScene } from "./scenes/EndingScene.js";

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 960,
  height: 540,
  backgroundColor: "#0e0c0b",
  pixelArt: true,
  roundPixels: true,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1400 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, TitleScene, BasementScene, StairsScene, AtticScene, EndingScene],
};

window.__casaGame = new Phaser.Game(config);
