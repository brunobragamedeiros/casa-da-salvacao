import { FONT, INK } from "../styles.js";
import { makeButton } from "../ui.js";
import { paintHouse, addCandle } from "../house.js";

const ENDINGS = {
  attic: {
    place: "SÓTÃO",
    title: "A reflexão que resta",
    house: "sotao",
    lines: [
      "Você subiu do porão ao sótão.",
      "Isso não significa que o desespero acabou.",
      "",
      "Para Kierkegaard, o desespero é a doença do eu:",
      "não querer ser si mesmo, ou querer sê-lo",
      "sem a relação que o fundamenta.",
      "",
      "Chegar à consciência é oportunidade —",
      "não um atalho para a saúde espiritual.",
      "",
      "A pergunta permanece:",
      "o que significa tornar-se um eu",
      "perante o Poder que estabeleceu o eu?",
    ],
  },
  tv: {
    place: "PORÃO",
    title: "Ficar na televisão",
    house: "porao",
    lines: [
      "Você decidiu ficar no porão. Nessa analogia, isso significa",
      "que você está inconsciente do seu desespero e prefere",
      "ficar apegado às coisas sensíveis ao invés de",
      "reconhecer-se como espírito e procurar ter uma melhor",
      "relação consigo mesmo.",
    ],
  },
  phone: {
    place: "PORÃO",
    title: "Ficar nas redes",
    house: "porao",
    lines: [
      "Você decidiu ficar no porão. Nessa analogia, isso significa",
      "que você está inconsciente do seu desespero e prefere",
      "ficar apegado às coisas sensíveis ao invés de",
      "reconhecer-se como espírito e procurar ter uma melhor",
      "relação consigo mesmo.",
    ],
  },
};

export class EndingScene extends Phaser.Scene {
  constructor() {
    super("Ending");
  }

  init(data) {
    const key = data?.ending;
    this.endingKey = ENDINGS[key] ? key : "attic";
  }

  create() {
    const ending = ENDINGS[this.endingKey];
    paintHouse(this, 960, 540, ending.house);

    for (let x = 0; x < 960; x += 48) {
      const floor = ending.house === "porao" ? "floor-damp" : "floor";
      this.add.image(x + 24, 516, floor).setScale(3).setDepth(2);
    }

    if (this.endingKey === "tv") {
      this.add.image(180, 492, "tv").setOrigin(0.5, 1).setScale(3.5).setDepth(3);
      this.add.image(280, 492, "chair").setOrigin(0.5, 1).setScale(3).setDepth(3);
      this.add
        .sprite(265, 492, "hero", 0)
        .setOrigin(0.5, 1)
        .setScale(3)
        .setDepth(5)
        .play("hero-idle");
      this.add.image(720, 420, "window-dark").setOrigin(0.5, 1).setScale(3).setDepth(1);
    } else if (this.endingKey === "phone") {
      this.add.image(220, 492, "phone").setOrigin(0.5, 1).setScale(4).setDepth(3);
      this.add.image(300, 492, "chair").setOrigin(0.5, 1).setScale(3).setDepth(3);
      this.add
        .sprite(285, 492, "hero", 0)
        .setOrigin(0.5, 1)
        .setScale(3)
        .setDepth(5)
        .play("hero-idle");
      this.add.image(720, 420, "window-dark").setOrigin(0.5, 1).setScale(3).setDepth(1);
    } else {
      this.add.image(480, 420, "window").setOrigin(0.5, 1).setScale(3).setDepth(1);
      addCandle(this, 200, 492);
      addCandle(this, 760, 492);
    }

    this.add
      .text(480, 48, ending.place, {
        fontFamily: FONT.pixel,
        fontSize: "13px",
        color: "#e2b56a",
      })
      .setOrigin(0.5);

    this.add
      .text(480, 84, ending.title, {
        fontFamily: FONT.ui,
        fontSize: "34px",
        color: INK.text,
      })
      .setOrigin(0.5);

    this.add
      .text(480, 270, ending.lines.join("\n"), {
        fontFamily: FONT.ui,
        fontSize: "17px",
        color: INK.muted,
        align: "center",
        lineSpacing: 5,
      })
      .setOrigin(0.5);

    makeButton(this, 480, 470, "Voltar ao início", () => {
      this.cameras.main.fadeOut(500, 8, 6, 7);
      this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
        this.scene.start("Title");
      });
    });

    this.cameras.main.fadeIn(500, 8, 6, 7);
    this.game.canvas.focus();
  }
}
