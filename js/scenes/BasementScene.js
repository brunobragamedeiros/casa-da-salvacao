import { RoomScene } from "../room.js";
import { paintHouse, addCandle } from "../house.js";
import { progress } from "../progress.js";

export class BasementScene extends RoomScene {
  constructor() {
    super("Basement");
  }

  create() {
    this.initRoom({ width: 1400, height: 540, variant: "porao" });
    paintHouse(this, this.worldWidth, this.worldHeight, "porao");

    const ground = this.addPlatform(0, 492, 30, "floor-damp");
    this.addPlatform(420, 360, 4, "crate");
    this.addPlatform(780, 300, 3, "crate");

    addCandle(this, 160, ground.top);
    addCandle(this, 980, ground.top);
    this.add.image(1100, ground.top, "window-dark").setOrigin(0.5, 1).setScale(3).setDepth(1);
    this.add.image(250, ground.top, "chair").setOrigin(0.5, 1).setScale(3).setDepth(3);

    this.addInteractable({
      x: 210,
      y: ground.top,
      texture: "tv",
      label: "ligar a televisão",
      onInteract: () => this.offerTelevision(),
    });

    this.addInteractable({
      x: 360,
      y: ground.top,
      texture: "crate",
      label: "examinar caixotes",
      onInteract: () => {
        this.dialogue.say([
          {
            speaker: "Caixotes",
            text: "No porão há pouca luz, pouco conhecimento. Para Kierkegaard ainda que o desesperado ignore estar desesperado, isso não altera em nada o fato dele se encontrar em desespero, longe da fé.",
          },
        ]);
      },
    });

    this.addInteractable({
      x: 580,
      y: ground.top,
      texture: "note",
      label: "ler bilhete",
      onInteract: () => {
        progress.noteRead = true;
        this.dialogue.say(
          [
            {
              speaker: "Bilhete",
              text: "«Esta forma de desespero (a ignorância dele) é a mais comum no mundo. A Doença para a Morte, p. 80 (edição Vozes, 2022).»",
            },
            {
              speaker: "Você",
              text: "O que acontece quando começamos a termos mais consciência do nosso desespero?",
            },
          ],
          () => this.refreshObjective(),
        );
      },
    });

    this.addInteractable({
      x: 860,
      y: ground.top,
      texture: "clock",
      label: "ouvir o relógio",
      onInteract: () => {
        progress.clockHeard = true;
        this.dialogue.say(
          [
            {
              speaker: "Relógio",
              text: "O relógio marca o tempo. O tempo corre. Kierkegaard escreveu que o ser humano é uma síntese e a síntese exige relação.",
            },
          ],
          () => this.refreshObjective(),
        );
      },
    });

    this.addInteractable({
      x: 1180,
      y: ground.top,
      texture: "phone",
      label: "pegar o celular",
      onInteract: () => this.offerPhone(),
    });

    this.addInteractable({
      x: 1320,
      y: ground.top,
      texture: "trapdoor",
      label: "subir à escadaria",
      onInteract: () => this.fadeTo("Stairs"),
    });

    this.spawn(120, ground.top);
    this.showBanner("PORÃO", "Desespero Inconsciente");
    this.refreshObjective();

    this.time.delayedCall(900, () => {
      if (!this.dialogue.isOpen && !this.leaving) {
        this.dialogue.say([
          {
            speaker: "Casa",
            text: "Você está no porão da casa, junto da televisão e do celular. Fácil ficar entretido. A, D para andar. Espaço para pular. E para examinar. Subir é uma escolha; ficar também.",
          },
        ]);
      }
    });
  }

  offerTelevision() {
    this.dialogue.say([
      {
        speaker: "Televisão",
        text: "Você pode passar horas aqui. Nesse espaço você parece se divertir, focado no sensível. Para Kierkegaard, aqui está o desespero inconsciente: imaginar-se feliz, longe da verdadeira relação consigo.",
        choices: [
          {
            label: "Ficar assistindo — e não subir.",
            onChoose: () => {
              this.fadeTo("Ending", { ending: "tv" });
            },
          },
          {
            label: "Desligar e seguir explorando.",
            onChoose: () => {
              this.dialogue.say([
                {
                  speaker: "Você",
                  text: "TV desligada. Silêncio no porão. A angústia sobe um pouco. Ficar ou seguir?",
                },
              ]);
            },
          },
        ],
      },
    ]);
  }

  offerPhone() {
    this.dialogue.say([
      {
        speaker: "Celular",
        text: "Você encontrou seu celular. Curtidas, vídeos, conteúdo sem fim. Tudo parece ser importante ainda que não o seja.",
        choices: [
          {
            label: "Ficar nas redes — e não subir.",
            onChoose: () => {
              this.fadeTo("Ending", { ending: "phone" });
            },
          },
          {
            label: "Guardar o celular e seguir em frente.",
            onChoose: () => {
              progress.phoneResisted = true;
              this.dialogue.say(
                [
                  {
                    speaker: "Você",
                    text: "A tela apaga. A escada está perto. Ainda dá tempo de subir.",
                  },
                ],
                () => this.refreshObjective(),
              );
            },
          },
        ],
      },
    ]);
  }

  refreshObjective() {
    const done =
      (progress.noteRead ? 1 : 0) +
      (progress.clockHeard ? 1 : 0) +
      (progress.phoneResisted ? 1 : 0);
    if (done >= 3) {
      this.setObjective("Objetivo: abra o alçapão à direita e suba.");
    } else {
      this.setObjective(`Objetivo: explore o porão (${done}/3 sinais).`);
    }
  }

  update() {
    this.updateRoom();
  }
}
