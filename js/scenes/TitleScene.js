import { FONT, INK } from "../styles.js";
import { makeButton } from "../ui.js";
import { paintHouse, addCandle } from "../house.js";
import { progress } from "../progress.js";

export class TitleScene extends Phaser.Scene {
  constructor() {
    super("Title");
  }

  create() {
    progress.reset();
    paintHouse(this, 960, 540, "menu");

    for (let x = 0; x < 960; x += 48) {
      this.add.image(x + 24, 516, "floor").setScale(3).setDepth(2);
    }

    this.add.image(180, 420, "window").setOrigin(0.5, 1).setScale(3).setDepth(1).setAlpha(0.55);
    this.add.image(780, 420, "window").setOrigin(0.5, 1).setScale(3).setDepth(1).setAlpha(0.55);
    this.add.image(320, 492, "crate").setOrigin(0.5, 1).setScale(3).setDepth(3);
    this.add.image(620, 492, "chair").setOrigin(0.5, 1).setScale(3).setDepth(3);
    addCandle(this, 250, 492);
    addCandle(this, 710, 492);

    this.add
      .sprite(480, 492, "hero", 0)
      .setOrigin(0.5, 1)
      .setScale(3.2)
      .setDepth(5)
      .play("hero-idle");

    this.add
      .text(480, 72, "A CASA DO DESESPERO", {
        fontFamily: FONT.ui,
        fontSize: "46px",
        color: INK.text,
      })
      .setOrigin(0.5)
      .setDepth(10);

    this.add
      .text(480, 126, "inspirado em A Doença para a Morte, de Søren Kierkegaard", {
        fontFamily: FONT.ui,
        fontSize: "16px",
        color: INK.muted,
      })
      .setOrigin(0.5)
      .setDepth(10);

    this.add
      .text(
        480,
        188,
        "Uma casa antiga. Três andares. Um jogo sobre a consciência do desespero.",
        {
          fontFamily: FONT.ui,
          fontSize: "18px",
          color: INK.muted,
          align: "center",
          lineSpacing: 6,
        },
      )
      .setOrigin(0.5)
      .setDepth(10);

    makeButton(this, 480, 300, "Iniciar a subida", () => {
      this.cameras.main.fadeOut(500, 8, 6, 7);
      this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
        this.scene.start("Basement");
      });
    });

    this.add
      .text(480, 372, "A  D  mover    Espaço  pular    E  interagir", {
        fontFamily: FONT.pixel,
        fontSize: "12px",
        color: "#b08958",
      })
      .setOrigin(0.5)
      .setDepth(10);

    this.cameras.main.fadeIn(500, 8, 6, 7);
    this.game.canvas.focus();
  }
}
