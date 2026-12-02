import { FONT, INK } from "./styles.js";

export function makeButton(scene, x, y, label, onClick) {
  const text = scene.add
    .text(x, y, label, {
      fontFamily: FONT.ui,
      fontSize: "22px",
      color: "#1a120c",
    })
    .setOrigin(0.5)
    .setDepth(5);

  const width = Math.max(240, text.width + 56);
  const height = 52;
  const graphics = scene.add.graphics().setDepth(4);
  const draw = (fill) => {
    graphics.clear();
    graphics.fillStyle(fill, 1);
    graphics.fillRoundedRect(x - width / 2, y - height / 2, width, height, 4);
  };

  draw(INK.goldBright);

  const zone = scene.add
    .zone(x, y, width, height)
    .setOrigin(0.5)
    .setDepth(6)
    .setInteractive({ useHandCursor: true });

  zone.on("pointerover", () => draw(0xf3d7a2));
  zone.on("pointerout", () => draw(INK.goldBright));
  zone.on("pointerdown", () => {
    scene.game.canvas.focus();
    onClick();
  });

  return zone;
}
