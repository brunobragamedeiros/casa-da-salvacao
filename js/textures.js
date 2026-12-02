function canvas(width, height, draw) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  const context = element.getContext("2d");
  context.imageSmoothingEnabled = false;
  draw(context);
  return element;
}

function rect(context, x, y, width, height, color) {
  context.fillStyle = color;
  context.fillRect(x, y, width, height);
}

function addImage(scene, key, width, height, draw) {
  scene.textures.addCanvas(key, canvas(width, height, draw));
  scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
}

const HERO_W = 32;
const HERO_H = 40;

/** Pixel hero inspired by Courbet's Le Désespéré: wild hair, wide eyes, hands on head. */
function drawHero(context, frame) {
  const bob = frame === 1 ? 1 : frame === 2 || frame === 4 ? -1 : frame === 5 ? -2 : 0;
  const skin = "#e8c29a";
  const blush = "#d4886a";
  const hair = "#1a100c";
  const hairMid = "#2c1c14";
  const shirt = "#f2ebe0";
  const shirtShade = "#cfc3b0";
  const pants = "#1b1a24";
  const pantsLight = "#2c2a38";
  const shoe = "#0e0c0a";
  const eyeWhite = "#f7f4ee";
  const pupil = "#14100e";

  // Wild hair mass (Courbet silhouette)
  rect(context, 8, 1 + bob, 16, 5, hair);
  rect(context, 6, 3 + bob, 20, 5, hair);
  rect(context, 5, 5 + bob, 22, 4, hairMid);
  rect(context, 7, 2 + bob, 3, 3, hairMid);
  rect(context, 22, 2 + bob, 3, 3, hairMid);

  // Face
  rect(context, 9, 6 + bob, 14, 11, skin);
  rect(context, 10, 7 + bob, 12, 2, blush);
  rect(context, 10, 14 + bob, 12, 2, blush);

  // Wide desperate eyes
  rect(context, 11, 9 + bob, 4, 4, eyeWhite);
  rect(context, 17, 9 + bob, 4, 4, eyeWhite);
  rect(context, 13, 10 + bob, 2, 2, pupil);
  rect(context, 19, 10 + bob, 2, 2, pupil);
  if (frame === 1) {
    rect(context, 12, 9 + bob, 1, 1, pupil);
    rect(context, 18, 9 + bob, 1, 1, pupil);
  }

  // Brows raised high
  rect(context, 11, 8 + bob, 4, 1, hair);
  rect(context, 17, 8 + bob, 4, 1, hair);

  // Mustache + goatee
  rect(context, 13, 13 + bob, 6, 1, hair);
  rect(context, 12, 14 + bob, 2, 1, hair);
  rect(context, 18, 14 + bob, 2, 1, hair);
  rect(context, 14, 15 + bob, 4, 2, hair);

  // Open mouth
  rect(context, 14, 14 + bob, 4, 1, "#6a3030");
  rect(context, 15, 14 + bob, 2, 1, "#f0d8c8");

  // Hands clutching hair (signature pose)
  const handY = 4 + bob;
  rect(context, 3, handY + 2, 4, 5, skin);
  rect(context, 25, handY + 1, 4, 5, skin);
  rect(context, 2, handY, 3, 3, skin);
  rect(context, 27, handY, 3, 3, skin);
  rect(context, 4, handY - 1, 2, 2, hair);
  rect(context, 26, handY - 1, 2, 2, hair);
  // Fingers into hair
  rect(context, 6, handY, 2, 2, skin);
  rect(context, 24, handY, 2, 2, skin);

  // Forearms down to shoulders
  rect(context, 4, handY + 5, 3, 5, skin);
  rect(context, 25, handY + 5, 3, 5, skin);
  rect(context, 5, handY + 8, 3, 3, shirtShade);
  rect(context, 24, handY + 8, 3, 3, shirtShade);

  // White romantic shirt
  rect(context, 9, 17 + bob, 14, 9, shirt);
  rect(context, 10, 17 + bob, 3, 9, shirtShade);
  rect(context, 14, 18 + bob, 4, 5, "#fffaf2");
  rect(context, 11, 17 + bob, 10, 2, shirt);

  // Legs / shoes by frame
  if (frame === 5) {
    rect(context, 10, 26, 5, 6, pants);
    rect(context, 17, 26, 5, 6, pants);
    rect(context, 9, 31, 6, 3, shoe);
    rect(context, 17, 31, 6, 3, shoe);
    return;
  }

  if (frame === 2) {
    rect(context, 9, 26 + bob, 5, 10, pants);
    rect(context, 10, 26 + bob, 1, 10, pantsLight);
    rect(context, 18, 28 + bob, 5, 8, pants);
    rect(context, 8, 35 + bob, 6, 3, shoe);
    rect(context, 18, 35 + bob, 6, 3, shoe);
    return;
  }

  if (frame === 4) {
    rect(context, 9, 28 + bob, 5, 8, pants);
    rect(context, 18, 26 + bob, 5, 10, pants);
    rect(context, 19, 26 + bob, 1, 10, pantsLight);
    rect(context, 9, 35 + bob, 6, 3, shoe);
    rect(context, 17, 35 + bob, 6, 3, shoe);
    return;
  }

  rect(context, 10, 26 + bob, 5, 10, pants);
  rect(context, 11, 26 + bob, 1, 10, pantsLight);
  rect(context, 17, 26 + bob, 5, 10, pants);
  rect(context, 9, 35 + bob, 6, 3, shoe);
  rect(context, 17, 35 + bob, 6, 3, shoe);
}

function makeHero(scene) {
  const sheet = canvas(HERO_W * 6, HERO_H, (context) => {
    for (let frame = 0; frame < 6; frame += 1) {
      context.save();
      context.translate(frame * HERO_W, 0);
      drawHero(context, frame);
      context.restore();
    }
  });

  if (scene.textures.exists("hero")) {
    scene.textures.remove("hero");
  }

  scene.textures.addSpriteSheet("hero", sheet, {
    frameWidth: HERO_W,
    frameHeight: HERO_H,
  });
  scene.textures.get("hero").setFilter(Phaser.Textures.FilterMode.NEAREST);

  if (scene.anims.exists("hero-idle")) {
    scene.anims.remove("hero-idle");
    scene.anims.remove("hero-walk");
    scene.anims.remove("hero-jump");
  }

  scene.anims.create({
    key: "hero-idle",
    frames: scene.anims.generateFrameNumbers("hero", { start: 0, end: 1 }),
    frameRate: 2,
    repeat: -1,
  });
  scene.anims.create({
    key: "hero-walk",
    frames: scene.anims.generateFrameNumbers("hero", { frames: [2, 3, 4, 3] }),
    frameRate: 8,
    repeat: -1,
  });
  scene.anims.create({
    key: "hero-jump",
    frames: [{ key: "hero", frame: 5 }],
    frameRate: 1,
  });
}

function drawFloor(context, damp) {
  rect(context, 0, 0, 16, 16, damp ? "#3e382c" : "#6a4932");
  rect(context, 0, 0, 16, 2, damp ? "#2a261c" : "#4a3122");
  rect(context, 0, 8, 16, 1, "#2c2118");
  rect(context, 0, 14, 16, 2, "#24160f");
  rect(context, 3, 4, 1, 1, "#d7b56a");
  rect(context, 12, 11, 1, 1, "#d7b56a");
  if (damp) rect(context, 8, 5, 5, 3, "#2f4638");
}

export function makeTextures(scene) {
  addImage(scene, "white", 8, 8, (context) => {
    rect(context, 0, 0, 8, 8, "#ffffff");
  });

  makeHero(scene);

  addImage(scene, "floor", 16, 16, (context) => drawFloor(context, false));
  addImage(scene, "floor-damp", 16, 16, (context) => drawFloor(context, true));
  addImage(scene, "tread", 16, 16, (context) => {
    drawFloor(context, false);
    rect(context, 0, 0, 16, 2, "#e2b56a");
  });

  addImage(scene, "crate", 16, 16, (context) => {
    rect(context, 0, 0, 16, 16, "#7a5436");
    rect(context, 0, 0, 16, 2, "#3a2618");
    rect(context, 0, 14, 16, 2, "#3a2618");
    rect(context, 0, 0, 2, 16, "#3a2618");
    rect(context, 14, 0, 2, 16, "#3a2618");
    rect(context, 2, 2, 12, 1, "#c48a58");
    rect(context, 7, 3, 2, 10, "#4a301c");
  });

  addImage(scene, "door", 18, 34, (context) => {
    rect(context, 0, 0, 18, 34, "#3a2618");
    rect(context, 2, 2, 14, 30, "#6a4630");
    rect(context, 4, 4, 10, 12, "#24160f");
    rect(context, 5, 5, 8, 10, "#1c2838");
    rect(context, 12, 18, 2, 2, "#e2b56a");
    rect(context, 3, 28, 12, 2, "#2a1a10");
  });

  addImage(scene, "note", 14, 12, (context) => {
    rect(context, 0, 1, 13, 11, "#e6d7b8");
    rect(context, 2, 0, 12, 11, "#f3ead7");
    rect(context, 3, 3, 8, 1, "#8a7048");
    rect(context, 3, 5, 6, 1, "#8a7048");
    rect(context, 3, 7, 7, 1, "#8a7048");
  });

  addImage(scene, "clock", 16, 16, (context) => {
    rect(context, 4, 0, 8, 2, "#c4a46a");
    rect(context, 2, 2, 12, 12, "#c4a46a");
    rect(context, 4, 4, 8, 8, "#f3ead7");
    rect(context, 7, 7, 2, 2, "#2a241c");
    rect(context, 6, 14, 4, 2, "#6a4630");
  });

  addImage(scene, "mirror", 16, 22, (context) => {
    rect(context, 1, 0, 14, 20, "#c4a46a");
    rect(context, 3, 2, 10, 16, "#8aa0b0");
    rect(context, 4, 4, 8, 12, "#d5dde4");
    rect(context, 5, 6, 6, 8, "#b7c4c8");
    rect(context, 4, 18, 8, 4, "#6a4630");
  });

  addImage(scene, "mask", 16, 18, (context) => {
    rect(context, 3, 1, 10, 14, "#f0e2c8");
    rect(context, 2, 4, 12, 8, "#f0e2c8");
    rect(context, 5, 6, 2, 2, "#1a120e");
    rect(context, 9, 6, 2, 2, "#1a120e");
    rect(context, 7, 9, 2, 2, "#a05048");
    rect(context, 5, 12, 6, 1, "#1a120e");
    rect(context, 4, 15, 8, 2, "#6a4630");
  });

  addImage(scene, "plaque", 18, 12, (context) => {
    rect(context, 0, 1, 18, 10, "#4a3424");
    rect(context, 1, 2, 16, 8, "#6a4630");
    rect(context, 3, 4, 12, 1, "#e2b56a");
    rect(context, 3, 6, 9, 1, "#e2b56a");
    rect(context, 0, 0, 2, 2, "#2a1c12");
    rect(context, 16, 0, 2, 2, "#2a1c12");
  });

  addImage(scene, "lightbulb", 12, 16, (context) => {
    rect(context, 4, 0, 4, 1, "#fff4d0");
    rect(context, 2, 1, 8, 1, "#f0d090");
    rect(context, 1, 2, 10, 6, "#f0d090");
    rect(context, 2, 8, 8, 1, "#f0d090");
    rect(context, 3, 9, 6, 1, "#e6dcc0");
    rect(context, 3, 2, 2, 3, "#fff4d0");
    rect(context, 4, 10, 4, 1, "#b0a890");
    rect(context, 4, 11, 4, 1, "#8a8478");
    rect(context, 4, 12, 4, 1, "#b0a890");
    rect(context, 4, 13, 4, 1, "#8a8478");
    rect(context, 5, 14, 2, 2, "#6a6458");
  });

  addImage(scene, "book", 16, 12, (context) => {
    rect(context, 1, 1, 14, 10, "#6a3030");
    rect(context, 2, 2, 12, 8, "#8a3c38");
    rect(context, 3, 2, 1, 8, "#e2b56a");
    rect(context, 6, 4, 6, 1, "#f3ead7");
    rect(context, 6, 6, 5, 1, "#f3ead7");
  });

  addImage(scene, "bookdesk", 22, 16, (context) => {
    rect(context, 6, 0, 8, 2, "#8a7048");
    rect(context, 5, 2, 10, 2, "#2a3f5a");
    rect(context, 4, 4, 12, 1, "#e6d7b8");
    rect(context, 3, 5, 14, 3, "#6a3030");
    rect(context, 0, 8, 22, 2, "#6a4630");
    rect(context, 1, 10, 2, 6, "#4a3424");
    rect(context, 19, 10, 2, 6, "#4a3424");
  });

  addImage(scene, "sofa", 28, 14, (context) => {
    rect(context, 2, 0, 24, 6, "#7a3e44");
    rect(context, 0, 4, 4, 10, "#6a3238");
    rect(context, 24, 4, 4, 10, "#6a3238");
    rect(context, 4, 6, 20, 5, "#8a4c52");
    rect(context, 4, 11, 20, 2, "#5a2a30");
    rect(context, 3, 13, 2, 1, "#2a1c12");
    rect(context, 23, 13, 2, 1, "#2a1c12");
  });

  addImage(scene, "coffee", 14, 12, (context) => {
    rect(context, 5, 0, 1, 1, "#d7e2ea");
    rect(context, 4, 3, 6, 5, "#f3ead7");
    rect(context, 4, 3, 6, 1, "#4a2a18");
    rect(context, 10, 4, 2, 2, "#f3ead7");
    rect(context, 2, 8, 10, 1, "#e6dcc0");
    rect(context, 0, 9, 14, 2, "#6a4630");
    rect(context, 2, 11, 2, 1, "#3a2618");
    rect(context, 10, 11, 2, 1, "#3a2618");
  });

  addImage(scene, "lamp", 14, 28, (context) => {
    rect(context, 3, 0, 8, 1, "#e2b56a");
    rect(context, 2, 1, 10, 4, "#e2b56a");
    rect(context, 5, 5, 4, 1, "#fff4d0");
    rect(context, 6, 6, 2, 19, "#4a3424");
    rect(context, 3, 25, 8, 2, "#3a2618");
    rect(context, 4, 24, 6, 1, "#4a3424");
  });

  addImage(scene, "chair", 16, 20, (context) => {
    rect(context, 2, 0, 12, 3, "#6a4630");
    rect(context, 3, 3, 2, 10, "#4a3424");
    rect(context, 11, 3, 2, 10, "#4a3424");
    rect(context, 2, 8, 12, 3, "#7a5436");
    rect(context, 3, 11, 2, 8, "#3a2618");
    rect(context, 11, 11, 2, 8, "#3a2618");
  });

  addImage(scene, "window", 20, 36, (context) => {
    rect(context, 0, 0, 20, 36, "#2a2118");
    rect(context, 2, 2, 16, 22, "#9bb4c8");
    rect(context, 10, 2, 2, 22, "#2a2118");
    rect(context, 2, 12, 16, 2, "#2a2118");
    rect(context, 12, 4, 4, 4, "#f4f0e4");
    rect(context, 2, 26, 16, 8, "#1c2430");
  });

  addImage(scene, "window-dark", 18, 22, (context) => {
    rect(context, 0, 0, 18, 22, "#1a140f");
    rect(context, 2, 2, 14, 14, "#141c28");
    rect(context, 8, 2, 2, 14, "#100c0a");
    rect(context, 2, 8, 14, 2, "#100c0a");
    rect(context, 11, 4, 2, 2, "#d7e2ea");
    rect(context, 3, 17, 12, 3, "#3a2a1c");
  });

  addImage(scene, "candle", 8, 14, (context) => {
    rect(context, 3, 0, 2, 3, "#f0d090");
    rect(context, 4, 0, 1, 2, "#fff4d0");
    rect(context, 2, 3, 4, 9, "#e6dcc0");
    rect(context, 1, 12, 6, 2, "#6a4630");
  });

  addImage(scene, "fence", 12, 28, (context) => {
    rect(context, 1, 0, 3, 28, "#4a3424");
    rect(context, 8, 0, 3, 28, "#4a3424");
    rect(context, 0, 6, 12, 3, "#6a4630");
    rect(context, 0, 16, 12, 3, "#6a4630");
  });

  addImage(scene, "trapdoor", 20, 10, (context) => {
    rect(context, 0, 2, 20, 8, "#3a2618");
    rect(context, 1, 3, 18, 6, "#6a4630");
    rect(context, 9, 3, 2, 6, "#2a1c12");
    rect(context, 14, 5, 2, 2, "#e2b56a");
  });

  addImage(scene, "tv", 22, 20, (context) => {
    rect(context, 1, 0, 20, 15, "#1a1612");
    rect(context, 3, 2, 16, 11, "#243848");
    rect(context, 5, 4, 4, 3, "#6a90a8");
    rect(context, 11, 5, 5, 2, "#8ab0c4");
    rect(context, 4, 9, 12, 2, "#3a5568");
    rect(context, 8, 15, 6, 2, "#3a2a1c");
    rect(context, 4, 17, 14, 3, "#4a3424");
    rect(context, 16, 12, 2, 1, "#e2b56a");
  });

  addImage(scene, "phone", 10, 18, (context) => {
    rect(context, 1, 0, 8, 18, "#1a1c22");
    rect(context, 2, 1, 6, 14, "#3a6a88");
    rect(context, 3, 3, 2, 2, "#e2b56a");
    rect(context, 6, 3, 1, 1, "#f3ead7");
    rect(context, 3, 6, 4, 1, "#8ab0c4");
    rect(context, 3, 8, 4, 1, "#8ab0c4");
    rect(context, 3, 10, 3, 1, "#8ab0c4");
    rect(context, 4, 16, 2, 1, "#6a7080");
  });

}
