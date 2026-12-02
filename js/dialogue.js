import { FONT, INK } from "./styles.js";

export class Dialogue {
  constructor(scene) {
    this.scene = scene;
    this.isOpen = false;
    this.hasChoices = false;
    this.queue = [];
    this.current = null;
    this.onDone = null;
    this.choiceUi = [];

    this.dim = scene.add
      .rectangle(480, 270, 960, 540, 0x070605, 0.28)
      .setScrollFactor(0)
      .setDepth(300)
      .setVisible(false);

    this.graphics = scene.add.graphics().setScrollFactor(0).setDepth(301);
    this.speaker = scene.add
      .text(0, 0, "", {
        fontFamily: FONT.pixel,
        fontSize: "13px",
        color: "#e2b56a",
      })
      .setScrollFactor(0)
      .setDepth(303)
      .setVisible(false);

    this.body = scene.add
      .text(0, 0, "", {
        fontFamily: FONT.ui,
        fontSize: "18px",
        color: INK.text,
        wordWrap: { width: 820 },
        lineSpacing: 4,
      })
      .setScrollFactor(0)
      .setDepth(303)
      .setVisible(false);

    this.hint = scene.add
      .text(0, 0, "E  continuar", {
        fontFamily: FONT.pixel,
        fontSize: "11px",
        color: "#b08958",
      })
      .setOrigin(1, 1)
      .setScrollFactor(0)
      .setDepth(303)
      .setVisible(false);
  }

  say(lines, onDone) {
    this.onDone = onDone || null;
    this.queue = lines.slice();
    this.isOpen = true;
    this.scene.player?.setVelocity(0, 0);
    this.advance();
  }

  advance() {
    if (!this.isOpen || this.hasChoices) return;
    if (this.queue.length) {
      this.show(this.queue.shift());
      return;
    }
    this.close(true);
  }

  choose(index) {
    if (!this.hasChoices || !this.current?.choices?.[index]) return;
    const choice = this.current.choices[index];
    this.hasChoices = false;
    this.clearChoices();
    this.close(false);
    choice.onChoose();
  }

  show(line) {
    this.current = line;
    this.clearChoices();
    this.speaker.setText(line.speaker || "");
    this.body.setText(line.text);

    const left = 64;
    let top = 300;
    this.speaker.setPosition(left, top);
    this.body.setPosition(left, top + 24);
    let bottom = this.body.y + this.body.height + 28;

    if (line.choices?.length) {
      this.hasChoices = true;
      this.hint.setVisible(false);
      let y = bottom + 4;
      line.choices.forEach((choice, index) => {
        y += this.addChoice(choice, index, y) + 8;
      });
      bottom = y + 8;
    } else {
      this.hasChoices = false;
      bottom = Math.max(bottom, this.body.y + this.body.height + 36);
    }

    const maxBottom = 524;
    const shift = Math.max(0, bottom - maxBottom);
    if (shift) {
      top -= shift;
      bottom -= shift;
      this.speaker.y -= shift;
      this.body.y -= shift;
      this.choiceUi.forEach((item) => {
        item.y -= shift;
        item.text.y -= shift;
        item.zone.y -= shift;
      });
    }

    this.drawPanel(top - 16, bottom);
    this.hint.setPosition(890, bottom - 10);
    this.hint.setVisible(!this.hasChoices);
    this.dim.setVisible(true);
    this.speaker.setVisible(true);
    this.body.setVisible(true);
  }

  addChoice(choice, index, y) {
    const text = this.scene.add
      .text(78, y, `${index + 1}    ${choice.label}`, {
        fontFamily: FONT.ui,
        fontSize: "16px",
        color: INK.text,
        wordWrap: { width: 800 },
      })
      .setScrollFactor(0)
      .setDepth(304);

    const height = Math.max(36, text.height + 14);
    text.setY(y + 8);
    const zone = this.scene.add
      .zone(480, y + height / 2, 840, height)
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0)
      .setDepth(305)
      .setInteractive({ useHandCursor: true });

    const row = { text, zone, y, height };
    zone.on("pointerover", () => text.setColor("#e2b56a"));
    zone.on("pointerout", () => text.setColor(INK.text));
    zone.on("pointerdown", () => this.choose(index));
    this.choiceUi.push(row);
    this.drawChoice(row);
    return height;
  }

  drawChoice(row) {
    this.graphics.fillStyle(0x2a241c, 1);
    this.graphics.lineStyle(1, INK.gold, 1);
    this.graphics.fillRoundedRect(48, row.y, 864, row.height, 3);
    this.graphics.strokeRoundedRect(48, row.y, 864, row.height, 3);
  }

  drawPanel(top, bottom) {
    const height = Math.max(80, bottom - top);
    this.graphics.clear();
    this.graphics.fillStyle(INK.panel, 0.96);
    this.graphics.lineStyle(2, INK.gold, 1);
    this.graphics.fillRoundedRect(36, top, 888, height, 6);
    this.graphics.strokeRoundedRect(36, top, 888, height, 6);
    this.choiceUi.forEach((row) => this.drawChoice(row));
  }

  clearChoices() {
    this.choiceUi.forEach((item) => {
      item.text.destroy();
      item.zone.destroy();
    });
    this.choiceUi = [];
  }

  close(callDone) {
    const done = this.onDone;
    this.isOpen = false;
    this.hasChoices = false;
    this.current = null;
    this.queue = [];
    this.onDone = null;
    this.clearChoices();
    this.graphics.clear();
    this.dim.setVisible(false);
    this.speaker.setVisible(false);
    this.body.setVisible(false);
    this.hint.setVisible(false);
    if (callDone && done) done();
  }
}
