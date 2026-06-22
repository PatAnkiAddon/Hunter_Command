"use strict";

function bossIdleFrames(folder, fileBase, count = 16) {
  return Array.from({ length: count }, (_, index) => {
    const frame = String(index).padStart(3, "0");
    return `assets/bosses/${folder}/idle/${fileBase}_${frame}.png`;
  });
}

const chiefGoblinFrames = bossIdleFrames("chief-goblin", "Front - Idle", 16);

window.WEEKLY_BOSS_CATALOG = [
  {
    id: "chief-goblin",
    name: "Chief Goblin",
    title: "Gate Captain",
    maxHp: 500,
    rewardLabel: "Loot Chest · +180 XP · +140 coins",
    preview: chiefGoblinFrames[0],
    frames: chiefGoblinFrames,
  },
];
