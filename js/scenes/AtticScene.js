import { RoomScene } from "../room.js";
import { paintHouse, addCandle } from "../house.js";

export class AtticScene extends RoomScene {
  constructor() {
    super("Attic");
  }

  create() {
    this.initRoom({ width: 1200, height: 540, variant: "sotao" });
    paintHouse(this, this.worldWidth, this.worldHeight, "sotao");

    const ground = this.addPlatform(0, 492, 25, "floor");
    this.addPlatform(520, 360, 4, "tread");

    addCandle(this, 200, ground.top);
    addCandle(this, 900, ground.top);

    this.add
      .image(280, ground.top, "bookdesk")
      .setOrigin(0.5, 1)
      .setScale(3)
      .setDepth(4);

    this.addInteractable({
      x: 420,
      y: ground.top,
      texture: "sofa",
      label: "refletir no sofá",
      onInteract: () => {
        this.dialogue.say(
          [
            {
              speaker: "Sofá",
              text: "Aqui é o sótão, você não está mais desesperado. Quem decide ficar nesse lugar consegue relacionar consigo mesmo e quer ser si mesmo, o que para Kierkegaard é a fórmula para a fé.",
            },
            {
              speaker: "Casa",
              text: "Você percorreu os três andares da casa. Saiu de um estado de desespero inconsciente, para um desespero consciente e chegou no andar mais alto da casa. Durante esse percurso você pode compreender conceitos da filosofia Kierkegaardiana. Obrigado pela sua visita!",
            },
          ],
          () => this.fadeTo("Title"),
        );
      },
    });

    this.add
      .image(540, ground.top, "coffee")
      .setOrigin(0.5, 1)
      .setScale(3)
      .setDepth(4);

    this.add
      .image(740, ground.top, "lamp")
      .setOrigin(0.5, 1)
      .setScale(3)
      .setDepth(4);

    this.spawn(100, ground.top);
    this.showBanner("SÓTÃO", "Sótão");
    this.setObjective("Objetivo: reflita no sofá.");
  }

  update() {
    this.updateRoom();
  }
}
