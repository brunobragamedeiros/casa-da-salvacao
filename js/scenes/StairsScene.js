import { RoomScene } from "../room.js";
import { paintHouse, addCandle } from "../house.js";
import { progress } from "../progress.js";

export class StairsScene extends RoomScene {
  constructor() {
    super("Stairs");
  }

  create() {
    this.initRoom({ width: 1680, height: 540, variant: "escada" });
    this.usePit = true;
    paintHouse(this, this.worldWidth, this.worldHeight, "escada");

    const floorY = 492;
    const left = this.addPlatform(0, floorY, 10, "floor");
    this.addPlatform(560, 420, 3, "tread");
    this.addPlatform(760, 350, 3, "tread");
    this.addPlatform(960, 280, 3, "tread");
    this.addPlatform(1160, 220, 4, "tread");
    const top = this.addPlatform(1400, floorY - 40, 6, "floor");

    addCandle(this, 120, left.top);
    addCandle(this, 1480, top.top);
    this.add.image(220, left.top, "window").setOrigin(0.5, 1).setScale(2.6).setDepth(1).setAlpha(0.7);

    this.gate = {
      open: progress.gateOpened,
      x: 1520,
      ledge: top,
    };

    this.gateSprite = this.add
      .image(this.gate.x, top.top, "fence")
      .setOrigin(0.5, 1)
      .setScale(3.2)
      .setDepth(6)
      .setVisible(!this.gate.open);

    this.addInteractable({
      x: 300,
      y: left.top,
      texture: "mirror",
      label: "examinar espelho",
      onInteract: () => {
        progress.maskExamined = true;
        this.dialogue.say(
          [
            {
              speaker: "Espelho",
              text: "Quem está nesse andar está consciente de seu desespero em diferentes níveis. Para Kierkegaard, «quanto mais consciência, tanto mais intenso é o desespero». A Doença para a Morte, p. 76 (edição Vozes, 2022).",
            },
            {
              speaker: "Você",
              text: "Como mudar isso?",
            },
          ],
          () => this.refreshObjective(),
        );
      },
    });

    this.addInteractable({
      x: 480,
      y: 300,
      point: { x: 480, y: left.top },
      texture: "lightbulb",
      label: "examinar lâmpada",
      onInteract: () => {
        progress.plaqueRead = true;
        this.dialogue.say(
          [
            {
              speaker: "Lâmpada",
              text: "Para Kierkegaard, o contrário de estar desesperado é ter fé.",
            },
          ],
          () => this.askRiddle(),
        );
      },
    });

    this.addInteractable({
      x: 1600,
      y: top.top,
      texture: "door",
      label: "entrar no sótão",
      onInteract: () => {
        if (!progress.gateOpened) {
          this.bump(this.gate.message);
          return;
        }
        this.fadeTo("Attic");
      },
    });

    this.onAfterMove = () => this.guardGate(this.gate);

    this.spawn(100, left.top);
    this.showBanner("ESCADARIA", "Desespero Consciente");
    this.refreshObjective();
  }

  askRiddle() {
    this.dialogue.say([
      {
        speaker: "Decisão da escada",
        text: "Segundo Kierkegaard, quem está mais desesperado?",
        choices: [
          {
            label: "Aquele que tem consciência do desespero sofre mais intensamente.",
            onChoose: () =>
              this.dialogue.say(
                [{ speaker: "Decisão da escada", text: "Resposta correta." }],
                () => this.openGate(true),
              ),
          },
          {
            label: "Aquele inconsciente está mais desesperado que os demais.",
            onChoose: () => {
              this.dialogue.say([
                {
                  speaker: "Decisão da escada",
                  text: "Resposta incorreta.",
                },
              ]);
            },
          },
        ],
      },
    ]);
  }

  openGate(correct) {
    if (!correct) return;
    if (!progress.maskExamined) return;
    progress.gateOpened = true;
    this.gate.open = true;
    this.gateSprite.setVisible(false);
    this.dialogue.say(
      [
        {
          speaker: "Portão",
          text: "Você quer deixar o desespero para trás, então suba as escadas.",
        },
      ],
      () => this.refreshObjective(),
    );
  }

  refreshObjective() {
    if (progress.gateOpened) {
      this.setObjective("Objetivo: atravesse o portão e entre no sótão.");
    } else {
      this.setObjective("");
    }
  }

  update() {
    this.updateRoom();
  }
}
