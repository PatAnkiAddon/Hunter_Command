"use strict";

const STORAGE_KEY = "hunter-command-v1-save";
let TODAY = localDate();
const soundBus = { enabled: false, play() {} };

const hunterStages = [
  { stage: 1, title: "Medical Student", range: "Level 1-5", min: 1, max: 5 },
  { stage: 2, title: "Disciplined Student", range: "Level 6-10", min: 6, max: 10 },
  { stage: 3, title: "Trainee Hunter", range: "Level 11-15", min: 11, max: 15 },
  { stage: 4, title: "E Rank Hunter", range: "Level 16-20", min: 16, max: 20 },
  { stage: 5, title: "D Rank Hunter", range: "Level 21-25", min: 21, max: 25 },
  { stage: 6, title: "C Rank Hunter", range: "Level 26-30", min: 26, max: 30 },
  { stage: 7, title: "B Rank Hunter", range: "Level 31-35", min: 31, max: 35 },
  { stage: 8, title: "A Rank Hunter", range: "Level 36-40", min: 36, max: 40 },
  { stage: 9, title: "S Rank Hunter", range: "Level 41-50", min: 41, max: 50 },
  { stage: 10, title: "Elite Hunter", range: "Level 51-60", min: 51, max: 60 },
  { stage: 11, title: "National Rank Hunter", range: "Level 61-70", min: 61, max: 70 },
  { stage: 12, title: "Shadow Commander", range: "Level 71-80", min: 71, max: 80 },
  { stage: 13, title: "Monarch Candidate", range: "Level 81-90", min: 81, max: 90 },
  { stage: 14, title: "Shadow Monarch", range: "Level 91-99", min: 91, max: 99 },
  { stage: 15, title: "Ascended Monarch", range: "Level 100+", min: 100, max: Infinity },
];

const petEvolutionAssets = [
  { id: "wolf-pup", name: "Wolf Pup", stage: 1, level: "1-10", description: "A small shadow companion with untapped potential.", requirements: { level: 1 }, bonuses: { xp: 0.02, coins: 0, eggDrop: 0 } },
  { id: "dire-wolf", name: "Dire Wolf", stage: 2, level: "11-20", description: "Grown stronger through battles and loyalty.", requirements: { level: 10, quests: 25 }, bonuses: { xp: 0.05, coins: 0, eggDrop: 0 } },
  { id: "shadow-wolf", name: "Shadow Wolf", stage: 3, level: "21-35", description: "Infused with shadow energy, its speed and power increase.", requirements: { level: 25, bosses: 1 }, bonuses: { xp: 0.05, coins: 0.05, eggDrop: 0 } },
  { id: "nightmare-wolf", name: "Nightmare Wolf", stage: 4, level: "36-60", description: "A fearsome beast that strikes terror into its enemies.", requirements: { level: 50, streak: 50 }, bonuses: { xp: 0.1, coins: 0.1, eggDrop: 0 } },
  { id: "monarch-wolf", name: "Monarch Wolf", stage: 5, level: "61+", description: "A loyal companion blessed by shadow power.", requirements: { level: 75, bosses: 3 }, bonuses: { xp: 0.15, coins: 0.15, eggDrop: 0.08 } },
];

const petSkillCatalog = [
  { id: "shadow-dash", name: "Shadow Dash", description: "Future speed skill for short bursts of momentum.", unlockStage: 1 },
  { id: "howl", name: "Howl", description: "Future morale skill for streak-focused bonuses.", unlockStage: 2 },
  { id: "shadow-bite", name: "Shadow Bite", description: "Future boss damage skill.", unlockStage: 3 },
  { id: "dark-pact", name: "Dark Pact", description: "Future risk/reward skill.", unlockStage: 3 },
  { id: "shadow-armor", name: "Shadow Armor", description: "Future protection skill.", unlockStage: 4 },
  { id: "monarchs-aid", name: "Monarch's Aid", description: "Future ultimate support skill.", unlockStage: 5 },
];

const petAccessoryCatalog = [
  { id: "shadow-collar", name: "Shadow Collar", slot: "Collar", description: "A collar that stabilizes shadow energy.", unlockStage: 1 },
  { id: "mana-crystal", name: "Mana Crystal", slot: "Charm", description: "A crystal charm that stores mana.", unlockStage: 2 },
  { id: "shadow-wings", name: "Shadow Wings", slot: "Back", description: "A winged accessory for evolved forms.", unlockStage: 3 },
  { id: "dark-crown", name: "Dark Crown", slot: "Crown", description: "A crown fit for a nightmare beast.", unlockStage: 4 },
  { id: "monarchs-bond", name: "Monarch's Bond", slot: "Bond", description: "A mark of loyalty to the Shadow Monarch.", unlockStage: 5 },
];

const petAuraCatalog = [
  { id: "blue-aura", name: "Blue Aura", unlockStage: 1 },
  { id: "purple-aura", name: "Purple Aura", unlockStage: 2 },
  { id: "red-aura", name: "Red Aura", unlockStage: 3 },
  { id: "gold-aura", name: "Gold Aura", unlockStage: 4 },
  { id: "shadow-aura", name: "Shadow Aura", unlockStage: 5 },
];

const petEggTypes = ["Common", "Rare", "Epic", "Legendary", "Mythic"];

const incubationHours = {
  Common: 4,
  Rare: 12,
  Epic: 24,
  Legendary: 48,
  Mythic: 72,
};

const eggRarityRanges = {
  Common: [1, 40],
  Rare: [41, 65],
  Epic: [66, 80],
  Legendary: [81, 90],
  Mythic: [91, 100],
};

const eggHatchProgressByRarity = {
  Common: 25,
  Rare: 18,
  Epic: 12,
  Legendary: 8,
  Mythic: 5,
};

const eggFamilyThemes = [
  "Wolf",
  "Drake",
  "Griffin",
  "Serpent",
  "Golem",
  "Phoenix",
  "Wyvern",
  "Wraith",
  "Lion",
  "Dragon",
];

const petPowerPrefix = {
  Common: ["", "Dire", "Shadow"],
  Rare: ["Arcane", "Crystal", "Astral"],
  Epic: ["Elder", "Runic", "Abyssal"],
  Legendary: ["Royal", "Ancient", "Celestial"],
  Mythic: ["Monarch", "Primordial", "Void"],
};

const defaultDailyQuests = [
  { id: "anki", name: "Anki", type: "number", unit: "reviews", target: 1, xp: 25, coins: 12, damage: 18 },
  { id: "uworld", name: "UWorld", type: "number", unit: "questions", target: 1, xp: 35, coins: 18, damage: 24 },
  { id: "exercise", name: "Exercise", type: "minutes", unit: "minutes", target: 1, xp: 30, coins: 15, damage: 20 },
];

const difficultyRewards = {
  Easy: { xp: 20, coins: 10, damage: 12, lootChance: 0 },
  Normal: { xp: 45, coins: 22, damage: 24, lootChance: 0 },
  Hard: { xp: 85, coins: 45, damage: 46, lootChance: 0.18 },
  Boss: { xp: 160, coins: 90, damage: 85, lootChance: 0.34 },
};

const removedFantasyItemPattern = /aura|background|nameplate|ticket|loot-chest|chest/i;

const defaultRewards = [
  { id: "break-15", name: "15 minute break", cost: 40, category: "Small" },
  { id: "youtube", name: "Watch one YouTube video", cost: 50, category: "Small" },
  { id: "snack", name: "Snack reward", cost: 65, category: "Small" },
  { id: "nap-20", name: "20 minute nap", cost: 70, category: "Small" },
  { id: "games-1h", name: "1 hour of video games", cost: 180, category: "Medium" },
  { id: "anime", name: "Watch one anime episode", cost: 150, category: "Medium" },
  { id: "coffee", name: "Order a coffee", cost: 170, category: "Medium" },
  { id: "movie", name: "Movie night", cost: 260, category: "Medium" },
  { id: "small-buy", name: "Buy something small", cost: 420, category: "Large" },
  { id: "long-games", name: "Longer gaming session", cost: 450, category: "Large" },
  { id: "date-night", name: "Date night activity", cost: 650, category: "Large" },
  { id: "rest-evening", name: "Full rest evening", cost: 520, category: "Large" },
];

const titleCatalog = [
  "Rookie Hunter",
  "Knowledge Seeker",
  "Disciple of Anki",
  "UWorld Conqueror",
  "Iron Body",
  "Future Physician",
  "Shadow Monarch",
];

const achievementCatalog = [
  { id: "first-workout", name: "First Workout", test: (s) => s.stats.totalWorkouts >= 1, title: "Iron Body" },
  { id: "workouts-30", name: "30 Workouts", test: (s) => s.stats.totalWorkouts >= 30 },
  { id: "workouts-100", name: "100 Workouts", test: (s) => s.stats.totalWorkouts >= 100 },
  { id: "uworld-100", name: "100 UWorld Questions", test: (s) => s.stats.totalUWorld >= 100, title: "UWorld Conqueror" },
  { id: "uworld-1000", name: "1,000 UWorld Questions", test: (s) => s.stats.totalUWorld >= 1000 },
  { id: "anki-1000", name: "1,000 Anki Reviews", test: (s) => s.stats.totalAnki >= 1000, title: "Disciple of Anki" },
  { id: "anki-10000", name: "10,000 Anki Reviews", test: (s) => s.stats.totalAnki >= 10000 },
  { id: "streak-7", name: "7 Day Streak", test: (s) => s.streak >= 7 },
  { id: "streak-30", name: "30 Day Streak", test: (s) => s.streak >= 30 },
  { id: "streak-100", name: "100 Day Streak", test: (s) => s.streak >= 100, title: "Shadow Monarch" },
  { id: "first-boss", name: "First Boss Defeated", test: (s) => s.stats.bossesDefeated >= 1 },
];

const milestoneRewards = {
  5: { coins: 150, label: "150 coins" },
  20: { coins: 200, label: "200 coins" },
  30: { title: "Future Physician", label: "Future Physician title" },
  50: { coins: 300, label: "300 coins" },
};

const heroCatalog = window.HERO_CHARACTER_CATALOG || [];
const starterCharacterId = heroCatalog[0]?.id || "seer";
const bossCatalog = window.WEEKLY_BOSS_CATALOG || [];

const defaultState = {
  version: 2,
  hunterName: "Shadow Hunter",
  level: 1,
  xp: 0,
  coins: 0,
  gems: 0,
  streak: 0,
  lastActiveDate: null,
  lastResetDate: TODAY,
  daily: {},
  customQuests: [],
  inventory: [],
  purchases: {},
  rewardShop: [],
  rewardHistory: [],
  eggs: [],
  pets: [],
  equippedPet: null,
  characters: { owned: [starterCharacterId], equipped: starterCharacterId },
  unlockedHunterLevels: [1],
  hunterAppearance: { currentLevel: 1, previousLevel: null, lastLevelUpAt: null },
  petSystem: {
    currentPetId: "shadow-wolf-line",
    stage: 1,
    petLevel: 1,
    aura: "blue-aura",
    accessories: {},
    collectedAccessories: ["shadow-collar"],
    unlockedSkills: ["shadow-dash"],
    discoveredStages: ["wolf-pup"],
    discoveredEggs: [],
    unlockedAuras: ["blue-aura"],
  },
  customization: {},
  achievements: {},
  titles: ["Rookie Hunter"],
  currentTitle: "Rookie Hunter",
  boss: freshBoss(),
  stats: {
    totalAnki: 0,
    totalUWorld: 0,
    totalWorkouts: 0,
    totalXpEarned: 0,
    totalCoinsEarned: 0,
    longestStreak: 0,
    totalQuestsCompleted: 0,
    bossesDefeated: 0,
    eggsFound: 0,
    petsUnlocked: 0,
    highestAnkiDay: 0,
    highestUWorldDay: 0,
  },
  journal: [],
  dailyChest: { date: TODAY, unlocked: false, claimed: false },
  settings: { compactMode: false, reducedAnimations: false },
};

let state = loadState();
let currentScreen = "dashboard";
let lastLevelUp = false;
let lastLevelRewards = [];
let lastRank = null;
let characterAnimationTimer = null;

function freshDaily() {
  return Object.fromEntries(defaultDailyQuests.map((quest) => [quest.id, { progress: 0, complete: false, rewardedDate: null }]));
}

function loadState() {
  const parsed = safeParse(localStorage.getItem(STORAGE_KEY) || "");
  const migrated = migrateState(parsed || {});

  applyDailyReset(migrated);
  if (migrated.boss.lastResetWeek !== weekKey()) {
    migrated.boss = freshBoss();
  }

  normalizeStreak(migrated);
  checkAchievements(migrated, false);
  return migrated;
}

function migrateState(saved) {
  const merged = {
    ...defaultState,
    ...saved,
    version: 2,
    settings: { ...defaultState.settings, ...(saved.settings || {}) },
    daily: { ...freshDaily(), ...(saved.daily || {}) },
    customQuests: (saved.customQuests || []).map(normalizeCustomQuest),
    inventory: (saved.inventory || []).filter((item) => !removedFantasyItemPattern.test(`${item.name || ""} ${item.id || ""}`) && !/egg|frame/i.test(`${item.name || ""} ${item.id || ""}`)),
    purchases: {},
    rewardShop: saved.rewardShop?.length ? saved.rewardShop : defaultRewards.map((reward) => ({ ...reward })),
    rewardHistory: saved.rewardHistory || [],
    eggs: [],
    pets: [],
    characters: normalizeCharacters(saved.characters),
    customization: {},
    unlockedHunterLevels: unique([1, ...(saved.unlockedHunterLevels || []), saved.level || 1]).filter((level) => level >= 1 && level <= 100),
    hunterAppearance: { ...defaultState.hunterAppearance, ...(saved.hunterAppearance || {}), currentLevel: saved.level || defaultState.level },
    petSystem: normalizePetSystem(saved.petSystem, saved.pets || []),
    achievements: saved.achievements || {},
    titles: unique([...(saved.titles || []), "Rookie Hunter"]),
    boss: normalizeBoss(saved.boss),
    stats: { ...defaultState.stats, ...(saved.stats || {}) },
    journal: saved.journal || [],
    dailyChest: { ...defaultState.dailyChest, ...(saved.dailyChest || {}) },
  };
  merged.petSystem.discoveredEggs = [];
  if (!merged.currentTitle) merged.currentTitle = merged.titles[0] || "Rookie Hunter";
  return merged;
}

function normalizeCharacters(savedCharacters = {}) {
  const catalogIds = heroCatalog.map((character) => character.id);
  const owned = unique([starterCharacterId, ...(savedCharacters.owned || [])]).filter((idValue) => catalogIds.includes(idValue));
  const equipped = owned.includes(savedCharacters.equipped) ? savedCharacters.equipped : owned[0] || starterCharacterId;
  return { owned, equipped };
}

function normalizePetSystem(savedPetSystem = {}, savedPets = []) {
  const discovered = unique([...(savedPetSystem.discoveredStages || []), "wolf-pup", ...savedPets.map((pet) => petSlug(pet.name))]);
  return {
    ...defaultState.petSystem,
    ...savedPetSystem,
    accessories: { ...(savedPetSystem.accessories || {}) },
    collectedAccessories: unique([...(savedPetSystem.collectedAccessories || []), "shadow-collar"]),
    unlockedSkills: unique([...(savedPetSystem.unlockedSkills || []), "shadow-dash"]),
    discoveredStages: discovered,
    discoveredEggs: unique([...(savedPetSystem.discoveredEggs || [])]),
    unlockedAuras: unique([...(savedPetSystem.unlockedAuras || []), "blue-aura"]),
  };
}

function petSlug(name) {
  return String(name || "wolf-pup").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "wolf-pup";
}

function normalizeEgg(egg) {
  const spriteIndex = normalizeEggSpriteIndex(egg.spriteIndex || (Number(egg.id) >= 1 && Number(egg.id) <= 100 ? Number(egg.id) : null), egg.rarity || "Common");
  const rarity = rarityForEggNumber(spriteIndex);
  const startedAt = egg.startedAt || egg.foundAt || new Date().toISOString();
  const readyAt = egg.readyAt || new Date(Date.parse(startedAt) + (incubationHours[rarity] || incubationHours.Common) * 3600000).toISOString();
  return {
    uid: egg.uid || (Number(egg.id) >= 1 && Number(egg.id) <= 100 ? id() : egg.id) || id(),
    id: spriteIndex,
    rarity,
    hatchProgress: Math.max(0, Math.min(100, Number(egg.hatchProgress ?? egg.progress ?? 0))),
    spriteIndex,
    possiblePets: normalizePossiblePets(egg.possiblePets, spriteIndex, rarity),
    foundDate: egg.foundDate || TODAY,
    startedAt,
    readyAt,
  };
}

function applyDailyReset(targetState, live = false) {
  const resetState = targetState || state;
  const realToday = localDate();
  if (resetState.lastResetDate === realToday) return false;
  TODAY = realToday;
  resetState.daily = freshDaily();
  resetState.customQuests = resetState.customQuests.map((quest) => quest.repeat === "daily" ? { ...quest, completedDate: null } : quest);
  resetState.dailyChest = { date: TODAY, unlocked: false, claimed: false };
  resetState.lastResetDate = TODAY;
  normalizeStreak(resetState);
  if (live) {
    logJournal("Daily quests reset for a new day.");
    saveState();
  }
  return true;
}

function normalizeCustomQuest(quest) {
  const rewards = difficultyRewards[quest.difficulty] || difficultyRewards.Easy;
  return {
    id: quest.id || id(),
    name: quest.name || "Custom Quest",
    category: quest.category || "General",
    difficulty: quest.difficulty || "Easy",
    repeat: quest.repeat || "once",
    xp: Number(quest.xp ?? rewards.xp),
    coins: Number(quest.coins ?? rewards.coins),
    completed: Boolean(quest.completed),
    completedDate: quest.completedDate || null,
    rewardedDates: quest.rewardedDates || [],
  };
}

function freshBoss() {
  const boss = activeWeeklyBoss();
  return {
    bossId: boss.id,
    name: boss.name,
    title: boss.title || "Weekly Gate Boss",
    maxHp: boss.maxHp || 500,
    hp: boss.maxHp || 500,
    defeated: false,
    lastResetWeek: weekKey(),
  };
}

function activeWeeklyBoss() {
  if (!bossCatalog.length) return { id: "default-boss", name: "Weekly Gatekeeper", title: "Gate Boss", maxHp: 500, frames: [] };
  const week = weekKey();
  const number = Number(week.split("W")[1]) || 0;
  return bossCatalog[number % bossCatalog.length] || bossCatalog[0];
}

function bossById(bossId) {
  return bossCatalog.find((boss) => boss.id === bossId) || activeWeeklyBoss();
}

function normalizeBoss(savedBoss = {}) {
  const fresh = freshBoss();
  if (!savedBoss || savedBoss.lastResetWeek !== weekKey()) return fresh;
  const boss = bossById(savedBoss.bossId || fresh.bossId);
  return {
    ...fresh,
    ...savedBoss,
    bossId: boss.id,
    name: boss.name,
    title: boss.title || fresh.title,
    maxHp: boss.maxHp || fresh.maxHp,
    hp: Math.min(Number(savedBoss.hp ?? fresh.hp), boss.maxHp || fresh.maxHp),
  };
}

function localDate(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function weekKey() {
  const date = new Date();
  const first = new Date(date.getFullYear(), 0, 1);
  const week = Math.ceil((((date - first) / 86400000) + first.getDay() + 1) / 7);
  return `${date.getFullYear()}-W${week}`;
}

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function id() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateAndSave(message) {
  const previousRank = lastRank || rankName();
  updatePetProgression(state, true);
  checkHiddenHeroUnlocks(state, true);
  checkAchievements();
  const nextRank = rankName();
  if (previousRank !== nextRank) {
    pushRewardPopup("Rank Up", nextRank, "rank");
    logJournal(`Rank advanced to ${nextRank}.`);
  }
  lastRank = nextRank;
  saveState();
  if (message) showToast(message);
  render();
}

function updateStreak(targetState = state) {
  const yesterday = localDate(-1);
  if (targetState.lastActiveDate === TODAY) return;
  targetState.streak = targetState.lastActiveDate === yesterday ? targetState.streak + 1 : 1;
  targetState.lastActiveDate = TODAY;
  targetState.stats.longestStreak = Math.max(targetState.stats.longestStreak, targetState.streak);
}

function normalizeStreak(targetState = state) {
  const yesterday = localDate(-1);
  if (!targetState.lastActiveDate) return;
  if (targetState.lastActiveDate !== TODAY && targetState.lastActiveDate !== yesterday) {
    const ticket = targetState.inventory.find((item) => item.id === "streak-ticket");
    if (ticket && ticket.qty > 0) {
      ticket.qty -= 1;
      targetState.lastActiveDate = yesterday;
      targetState.journal.unshift({ id: id(), date: TODAY, type: "auto", text: "Recovery Ticket protected yesterday's streak." });
    } else {
      targetState.streak = 0;
    }
  }
}

function xpForLevel(level) {
  return 100 + (level - 1) * 55;
}

function award({ xp = 0, coins = 0, gems = 0 }, reason = "Rewards earned") {
  xp = Math.round(xp);
  coins = Math.round(coins);
  state.xp += xp;
  state.coins += coins;
  state.gems += gems;
  state.stats.totalXpEarned += xp;
  state.stats.totalCoinsEarned += coins;
  lastLevelUp = false;
  lastLevelRewards = [];

  while (state.xp >= xpForLevel(state.level)) {
    state.xp -= xpForLevel(state.level);
    state.level += 1;
    state.coins += 50;
    state.stats.totalCoinsEarned += 50;
    if (state.level % 5 === 0) state.gems += 1;
    applyMilestoneReward(state.level);
    lastLevelUp = true;
  }

  logJournal(`${reason}: +${xp} XP, +${coins} coins${gems ? `, +${gems} gems` : ""}.`);
}

function applyMilestoneReward(level) {
  const reward = milestoneRewards[level];
  if (!reward) return;
  if (reward.coins) {
    state.coins += reward.coins;
    state.stats.totalCoinsEarned += reward.coins;
  }
  if (reward.item && !reward.egg) addInventoryItem(reward.item);
  if (reward.egg) grantEgg(reward.egg);
  if (reward.title) unlockTitle(reward.title);
  lastLevelRewards.push(reward.label);
  logJournal(`Milestone reward at Level ${level}: ${reward.label}.`);
}

function dailyCompleteCount() {
  return defaultDailyQuests.filter((quest) => state.daily[quest.id]?.complete).length;
}

function hunterData() {
  return {
    level: state.level,
    currentXP: state.xp,
    nextLevelXP: xpForLevel(state.level),
  };
}

function hunterLevelClamp(level) {
  return Math.max(1, Math.min(100, Number(level) || 1));
}

function hunterTierClass(level) {
  if (level >= 100) return "hunter-tier-monarch-full";
  if (level >= 75) return "hunter-tier-monarch";
  if (level >= 50) return "hunter-tier-energy";
  if (level >= 25) return "hunter-tier-aura";
  return "hunter-tier-beginner";
}

function characterById(characterId) {
  return heroCatalog.find((character) => character.id === characterId) || heroCatalog[0] || null;
}

function currentCharacter() {
  return characterById(state.characters?.equipped);
}

function characterOwned(characterId) {
  return (state.characters?.owned || []).includes(characterId);
}

function rotatingStoreCharacters() {
  const storePool = heroCatalog.filter((character) => character.acquisition === "store");
  if (storePool.length <= 2) return storePool;
  const weights = { Common: 5, Rare: 3, Epic: 2, Legendary: 1, Mythic: 1 };
  const weighted = storePool.flatMap((character) => Array.from({ length: weights[character.rarity] || 1 }, () => character));
  const dayNumber = Math.floor(Date.parse(`${TODAY}T00:00:00`) / 86400000) || 0;
  const picks = [];
  let cursor = dayNumber % weighted.length;
  while (picks.length < 2 && picks.length < storePool.length) {
    const character = weighted[cursor % weighted.length];
    if (!picks.some((pick) => pick.id === character.id)) picks.push(character);
    cursor += 3;
  }
  return picks;
}

function characterMarkup(character, className = "") {
  if (!character) return `<div class="character-empty">No Hero</div>`;
  const frames = character.frames?.length ? character.frames : [character.preview];
  return `
    <div class="character-sprite-frame ${className}">
      <img
        class="character-sprite-img"
        src="${escapeAttr(character.preview || frames[0])}"
        alt="${escapeAttr(character.name)}"
        data-character-anim
        data-frames="${escapeAttr(JSON.stringify(frames))}"
      />
    </div>
  `;
}

function bossMarkup(boss) {
  if (!boss?.preview) return "";
  const frames = boss.frames?.length ? boss.frames : [boss.preview];
  return `
    <div class="weekly-boss-visual">
      <img
        class="weekly-boss-img"
        src="${escapeAttr(boss.preview)}"
        alt="${escapeAttr(boss.name)}"
        data-character-anim
        data-frames="${escapeAttr(JSON.stringify(frames))}"
      />
    </div>
  `;
}

function hiddenHeroUnlocked(character, targetState = state) {
  const tests = String(character.unlockTest || "").split(",").map((item) => item.trim()).filter(Boolean);
  return tests.every((test) => {
    const [key, rawValue] = test.split(":");
    const value = Number(rawValue || 0);
    if (key === "bossesDefeated") return targetState.stats.bossesDefeated >= value;
    if (key === "streak") return targetState.streak >= value;
    if (key === "questsCompleted") return targetState.stats.totalQuestsCompleted >= value;
    if (key === "level") return targetState.level >= value;
    if (key === "uworld") return targetState.stats.totalUWorld >= value;
    if (key === "anki") return targetState.stats.totalAnki >= value;
    return false;
  });
}

function checkHiddenHeroUnlocks(targetState = state, announce = true) {
  heroCatalog.filter((character) => character.acquisition === "hidden").forEach((character) => {
    if (targetState.characters.owned.includes(character.id)) return;
    if (!hiddenHeroUnlocked(character, targetState)) return;
    targetState.characters.owned = unique([...targetState.characters.owned, character.id]);
    targetState.characters.equipped = character.id;
    logJournal(`Hidden contract complete: ${character.name} joined your roster.`);
    if (announce) pushHeroUnlockPopup(character, "Hidden Contract Complete");
  });
}

function rarityForEggNumber(eggNumber) {
  const number = Math.max(1, Math.min(100, Number(eggNumber) || 1));
  return Object.entries(eggRarityRanges).find(([, [min, max]]) => number >= min && number <= max)?.[0] || "Common";
}

function normalizeEggSpriteIndex(value, rarity = "Common") {
  const number = Number(value);
  if (number >= 1 && number <= 100) return Math.floor(number);
  const [min] = eggRarityRanges[rarity] || eggRarityRanges.Common;
  return min;
}

function randomEggNumberForRarity(rarity = "Common") {
  const [min, max] = eggRarityRanges[rarity] || eggRarityRanges.Common;
  return min + Math.floor(Math.random() * (max - min + 1));
}

function eggThemeForIndex(spriteIndex) {
  return eggFamilyThemes[(Math.max(1, Number(spriteIndex) || 1) - 1) % eggFamilyThemes.length];
}

function petFamilyId(name, spriteIndex, variant) {
  return `${String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${spriteIndex}-${String(variant).toLowerCase()}`;
}

function buildPetFamiliesForEgg(spriteIndex, rarity) {
  const base = eggThemeForIndex(spriteIndex);
  const prefixes = petPowerPrefix[rarity] || petPowerPrefix.Common;
  const normalName = `${prefixes[0] ? `${prefixes[0]} ` : ""}${base}`.trim();
  const rareName = `${prefixes[1]} ${base}`;
  const ultraName = `${prefixes[2]} ${base}`;
  return [
    {
      id: petFamilyId(normalName, spriteIndex, "Normal"),
      name: normalName,
      rarityVariant: "Normal",
      stages: { stage1: `${normalName} Hatchling`, stage2: normalName, stage3: `Alpha ${normalName}` },
    },
    {
      id: petFamilyId(rareName, spriteIndex, "Rare"),
      name: rareName,
      rarityVariant: "Rare",
      stages: { stage1: `${rareName} Pup`, stage2: rareName, stage3: `Alpha ${rareName}` },
    },
    {
      id: petFamilyId(ultraName, spriteIndex, "UltraRare"),
      name: ultraName,
      rarityVariant: "UltraRare",
      stages: { stage1: `${ultraName} Whelp`, stage2: ultraName, stage3: rarity === "Mythic" ? `Monarch ${ultraName}` : `Ancient ${ultraName}` },
    },
  ];
}

function normalizePossiblePets(possiblePets, spriteIndex, rarity) {
  if (Array.isArray(possiblePets) && possiblePets.length === 3) return possiblePets;
  return buildPetFamiliesForEgg(spriteIndex, rarity);
}

function rollPetFamily(possiblePets) {
  const roll = Math.random();
  if (roll < 0.7) return possiblePets[0];
  if (roll < 0.95) return possiblePets[1];
  return possiblePets[2];
}

function eggSpriteForIndex(spriteIndex) {
  const sprites = window.eggSprites || window.EGG_SPRITE_MAP?.eggSprites || [];
  return sprites[Math.max(1, Math.min(100, Number(spriteIndex) || 1)) - 1] || null;
}

function eggSpriteMarkup(spriteIndex, className = "") {
  const map = window.EGG_SPRITE_MAP;
  const sprite = eggSpriteForIndex(spriteIndex);
  if (!map || !sprite) return eggVisual(rarityForEggNumber(spriteIndex));
  const scale = 1.35;
  const style = [
    `width:${sprite.w * scale}px`,
    `height:${sprite.h * scale}px`,
    `background-image:url('${map.sheet.src}')`,
    `background-size:${map.sheet.width * scale}px ${map.sheet.height * scale}px`,
    `background-position:-${sprite.x * scale}px -${sprite.y * scale}px`,
  ].join(";");
  return `<span class="egg-sprite ${className}" style="${style}" aria-label="Egg ${Math.max(1, Math.min(100, Number(spriteIndex) || 1))}"></span>`;
}

function progressEggsFromQuest(count = 1) {
  let readyCount = 0;
  state.eggs = state.eggs.map((egg) => {
    const gain = (eggHatchProgressByRarity[egg.rarity] || eggHatchProgressByRarity.Common) * count;
    const before = Number(egg.hatchProgress || 0);
    const hatchProgress = Math.min(100, before + gain);
    if (before < 100 && hatchProgress >= 100) readyCount += 1;
    return { ...egg, hatchProgress };
  });
  if (readyCount) pushRewardPopup("Egg Ready", `${readyCount} egg${readyCount === 1 ? "" : "s"} ready to hatch.`, "egg");
}

function render() {
  applyDailyReset(state, true);
  const app = document.querySelector("#app");
  document.body.classList.toggle("reduced-motion", state.settings.reducedAnimations);
  app.innerHTML = screens[currentScreen] ? screens[currentScreen]() : screens.dashboard();
  bindEvents();
  startCharacterAnimations();
  if (lastLevelUp) {
    const hero = document.querySelector("[data-level-panel]");
    if (hero) hero.classList.add("level-pop");
    showLevelUp();
    lastLevelUp = false;
  }
}

function header(title, eyebrow = "Command Menu") {
  const back = currentScreen === "dashboard" ? "" : `<button class="back-btn" data-screen="dashboard" aria-label="Back">←</button>`;
  return `
    <div class="topbar">
      ${back}
      <div class="title-block">
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
      </div>
    </div>
  `;
}

const screens = {
  dashboard() {
    const hunter = hunterData();
    const needed = hunter.nextLevelXP;
    const pct = Math.min(100, Math.round((hunter.currentXP / needed) * 100));
    const stage = hunterStageForLevel(state.level);
    const character = currentCharacter();
    return `
      <main class="screen">
        ${header("Status", "Hunter Command")}
        <section class="panel dashboard-hero hunter-license" data-level-panel>
          <button class="daily-chip" data-screen="daily" aria-label="Open Daily Quests">
            <strong>Daily Quests</strong>
            <span>${dailyCompleteCount()}/3 Complete</span>
          </button>
          <div class="license-grid" aria-hidden="true"></div>
          <div class="hunter-name">
            <div class="eyebrow">Hunter</div>
            <h2>${escapeHtml(state.hunterName)}</h2>
            <p class="muted equipped-title">${escapeHtml(state.currentTitle)}</p>
          </div>
          <div class="rank-row">
            <span class="rank-badge">${rankName()}</span>
            <span class="tag">${escapeHtml(character?.name || "No Hero")} Equipped</span>
          </div>
          <div class="hunter-portrait ${hunterTierClass(state.level)}" data-hunter-portrait>
            <div class="hunter-aura-ring" aria-hidden="true"></div>
            <div class="hunter-particle-burst" aria-hidden="true"></div>
            ${characterMarkup(character, lastLevelUp ? "character-sprite-new" : "")}
            <div class="hunter-level-callout" aria-hidden="true">LEVEL UP</div>
          </div>
          ${xpBlock(pct, needed)}
          <div class="stats-grid">
            ${stat("Level", state.level)}
            ${stat("Coins", state.coins)}
            ${stat("Gems", state.gems)}
            ${stat("Streak", `${state.streak}d`)}
            ${stat("Rank", rankName())}
            ${stat("Stage", stage.stage)}
          </div>
        </section>
        <nav class="menu-grid" aria-label="Main menu">
          ${menuButton("daily", iconSvg("quest"), "Daily Quests")}
          ${menuButton("custom", iconSvg("blade"), "Custom Quests")}
          ${menuButton("rewards", iconSvg("coin"), "Real-Life Reward Shop")}
          ${menuButton("heroStore", iconSvg("spark"), "Hero Store")}
          ${menuButton("inventory", iconSvg("bag"), "Characters")}
          ${menuButton("boss", iconSvg("boss"), "Weekly Boss")}
          ${menuButton("achievements", iconSvg("badge"), "Achievements / Titles")}
          ${menuButton("stats", iconSvg("record"), "Stats / Hall of Records")}
          ${menuButton("journal", iconSvg("book"), "Hunter Journal")}
          ${menuButton("settings", iconSvg("gear"), "Settings")}
        </nav>
      </main>
    `;
  },

  daily() {
    const chestButton = state.dailyChest.unlocked
      ? `<button class="primary-btn chest-btn" data-claim-chest ${state.dailyChest.claimed ? "disabled" : ""}>${state.dailyChest.claimed ? "Daily Chest Claimed" : "Open Daily Loot Chest"}</button>`
      : `<p class="muted">Complete all three daily quests to unlock today's loot chest.</p>`;
    return `
      <main class="screen">
        ${header("Daily Quests", "Reset: once per day")}
        <section class="panel stack">
          <button class="secondary-btn" data-emergency>Emergency Mode Day</button>
          ${chestButton}
        </section>
        <div class="stack" style="margin-top: 10px;">
          ${defaultDailyQuests.map(renderDailyQuest).join("")}
        </div>
      </main>
    `;
  },

  custom() {
    return `
      <main class="screen">
        ${header("Custom Quests", "Personal contracts")}
        <section class="panel">
          <form class="stack" data-add-custom>
            <div class="field"><label for="quest-name">Quest name</label><input id="quest-name" name="name" required maxlength="50" placeholder="Study block, clean room, practice..." /></div>
            <div class="two-col">
              <div class="field"><label for="quest-category">Category</label><input id="quest-category" name="category" maxlength="32" placeholder="Study" /></div>
              <div class="field"><label for="quest-difficulty">Difficulty</label><select id="quest-difficulty" name="difficulty">${Object.keys(difficultyRewards).map((name) => `<option>${name}</option>`).join("")}</select></div>
            </div>
            <div class="two-col">
              <div class="field"><label for="quest-xp">XP reward</label><input id="quest-xp" name="xp" type="number" min="0" value="20" /></div>
              <div class="field"><label for="quest-coins">Coin reward</label><input id="quest-coins" name="coins" type="number" min="0" value="10" /></div>
            </div>
            <div class="field"><label for="quest-repeat">Repeat</label><select id="quest-repeat" name="repeat"><option value="once">One-time</option><option value="daily">Daily</option></select></div>
            <button class="primary-btn" type="submit">Create Quest</button>
          </form>
        </section>
        <div class="stack" style="margin-top: 10px;">
          ${state.customQuests.length ? state.customQuests.map(renderCustomQuest).join("") : `<div class="panel empty">No custom quests yet.</div>`}
        </div>
      </main>
    `;
  },

  rewards() {
    const groups = ["Small", "Medium", "Large"].map((category) => `
      <section class="stack">
        <h2 class="section-title">${category}</h2>
        ${state.rewardShop.filter((reward) => reward.category === category).map(renderRewardItem).join("") || `<div class="panel empty">No ${category.toLowerCase()} rewards.</div>`}
      </section>
    `).join("");
    return `
      <main class="screen">
        ${header("Reward Shop", "Real-life rewards")}
        <section class="panel stack">
          <div class="row-between"><strong>Balance</strong><span class="price">${state.coins} coins</span></div>
          <form class="stack" data-add-reward>
            <div class="field"><label for="reward-name">Reward name</label><input id="reward-name" name="name" required placeholder="Custom reward" /></div>
            <div class="two-col">
              <div class="field"><label for="reward-cost">Cost</label><input id="reward-cost" name="cost" type="number" min="1" value="100" /></div>
              <div class="field"><label for="reward-category">Category</label><select id="reward-category" name="category"><option>Small</option><option>Medium</option><option>Large</option></select></div>
            </div>
            <button class="primary-btn" type="submit">Add Reward</button>
          </form>
        </section>
        <div class="stack" style="margin-top: 10px;">${groups}</div>
        <section class="stack" style="margin-top: 12px;">
          <h2 class="section-title">Purchase History</h2>
          ${state.rewardHistory.length ? state.rewardHistory.slice(0, 12).map(renderRewardHistory).join("") : `<div class="panel empty">No rewards purchased yet.</div>`}
        </section>
      </main>
    `;
  },

  store() {
    return screens.dashboard();
  },

  heroStore() {
    const storeCharacters = rotatingStoreCharacters();
    const summonDisabled = heroCatalog.filter((character) => character.acquisition === "summon").every((character) => characterOwned(character.id));
    const hiddenCount = heroCatalog.filter((character) => character.acquisition === "hidden" && !characterOwned(character.id)).length;
    return `
      <main class="screen">
        ${header("Hero Store", "Character Unlocks")}
        <section class="panel stack">
          <div class="row-between">
            <div>
              <strong>Hero Summon</strong>
              <p class="muted">Cost: 1 gem or 300 coins</p>
            </div>
            <button class="primary-btn compact-action" data-summon-character ${summonDisabled ? "disabled" : ""}>${summonDisabled ? "Pool Empty" : "Summon"}</button>
          </div>
        </section>
        <section class="panel stack mystery-panel" style="margin-top: 10px;">
          <div class="row-between"><strong>Hidden Contracts</strong><span class="tag">${hiddenCount} sealed</span></div>
          <p class="muted">Some heroes do not appear in the store. Complete hidden tasks to reveal them.</p>
        </section>
        <div class="character-grid" style="margin-top: 10px;">
          ${storeCharacters.map((character) => renderCharacterCard(character, { store: true })).join("")}
        </div>
      </main>
    `;
  },

  inventory() {
    return `
      <main class="screen">
        ${header("Characters", "Owned Heroes")}
        <div class="character-grid">
          ${heroCatalog.filter((character) => characterOwned(character.id)).map((character) => renderCharacterCard(character)).join("") || `<div class="panel empty">No characters owned yet.</div>`}
        </div>
      </main>
    `;
  },

  customize() {
    return screens.dashboard();
  },

  boss() {
    const pct = Math.max(0, Math.round((state.boss.hp / state.boss.maxHp) * 100));
    const boss = bossById(state.boss.bossId);
    return `
      <main class="screen">
        ${header("Weekly Boss", "Quest damage only")}
        <section class="panel stack boss-card ${state.boss.defeated ? "boss-defeated" : ""}">
          <div class="boss-aura" aria-hidden="true"></div>
          ${bossMarkup(boss)}
          <div class="row-between"><div><h2>${escapeHtml(state.boss.name)}</h2><p class="muted">${state.boss.defeated ? "Defeated this week" : "Complete quests to deal damage."}</p></div><span class="tag">${state.boss.hp}/${state.boss.maxHp} HP</span></div>
          <div class="xp-bar hp-bar"><div class="xp-fill hp-fill" style="width: ${pct}%"></div></div>
          <p class="muted">Daily and custom quest completions damage the boss. Defeating it can award XP, coins, titles, and loot.</p>
        </section>
      </main>
    `;
  },

  achievements() {
    return `
      <main class="screen">
        ${header("Achievements", "Titles")}
        <section class="panel stack">
          <div class="row-between"><strong>Unlocked Titles</strong><span class="tag">${state.titles.length}</span></div>
          <p class="muted">${state.titles.map(escapeHtml).join(" · ")}</p>
        </section>
        <div class="stack" style="margin-top: 10px;">${achievementCatalog.map(renderAchievement).join("")}</div>
      </main>
    `;
  },

  stats() {
    const rows = [
      ["Total Anki reviews", state.stats.totalAnki],
      ["Total UWorld questions", state.stats.totalUWorld],
      ["Total workouts", state.stats.totalWorkouts],
      ["Total XP earned", state.stats.totalXpEarned],
      ["Total coins earned", state.stats.totalCoinsEarned],
      ["Longest streak", `${state.stats.longestStreak}d`],
      ["Current streak", `${state.streak}d`],
      ["Total quests completed", state.stats.totalQuestsCompleted],
      ["Bosses defeated", state.stats.bossesDefeated],
      ["Highest Anki day", state.stats.highestAnkiDay],
      ["Highest UWorld day", state.stats.highestUWorldDay],
    ];
    return `
      <main class="screen">
        ${header("Hall of Records", "Stats")}
        <section class="panel stats-list">${rows.map(([label, value]) => `<div class="row-between"><span>${label}</span><strong>${value}</strong></div>`).join("")}</section>
      </main>
    `;
  },

  journal() {
    const todayEntry = state.journal.find((entry) => entry.date === TODAY && entry.type === "reflection");
    return `
      <main class="screen">
        ${header("Hunter Journal", "Daily log")}
        <section class="panel stack">
          <div class="field"><label for="reflection">What went well today?</label><textarea id="reflection" class="textarea" data-reflection placeholder="Short reflection...">${escapeHtml(todayEntry?.text || "")}</textarea></div>
          <button class="primary-btn" data-save-reflection>Save Reflection</button>
        </section>
        <div class="stack" style="margin-top: 10px;">${state.journal.length ? state.journal.slice(0, 30).map(renderJournal).join("") : `<div class="panel empty">Journal entries will appear here.</div>`}</div>
      </main>
    `;
  },

  settings() {
    return `
      <main class="screen">
        ${header("Settings", "Save data")}
        <section class="panel stack">
          <div class="field"><label for="hunter-name-input">Hunter name</label><input id="hunter-name-input" value="${escapeAttr(state.hunterName)}" maxlength="32" data-hunter-name /></div>
          <label class="check-row"><input type="checkbox" data-compact ${state.settings.compactMode ? "checked" : ""} /><span>Compact mode</span></label>
          <label class="check-row"><input type="checkbox" data-reduced-motion ${state.settings.reducedAnimations ? "checked" : ""} /><span>Reduced animations</span></label>
        </section>
        <section class="panel stack" style="margin-top: 10px;">
          <button class="secondary-btn" data-export>Export Save Data</button>
          <div class="field"><label for="import-data">Import save data</label><textarea id="import-data" class="textarea" data-import-text placeholder="Paste exported save data here"></textarea></div>
          <button class="primary-btn" data-import>Import Save Data</button>
          <button class="danger-btn" data-reset>Reset Data</button>
        </section>
      </main>
    `;
  },
};

function xpBlock(pct, needed) {
  return `<div class="xp-wrap"><div class="xp-meta"><span>XP to next level</span><span>${state.xp}/${needed}</span></div><div class="xp-bar"><div class="xp-fill" style="width: ${pct}%"></div></div></div>`;
}

function stat(label, value) {
  return `<div class="stat"><span class="stat-label">${label}</span><span class="stat-value">${escapeHtml(value)}</span></div>`;
}

function menuButton(screen, icon, label) {
  return `<button class="menu-btn" data-screen="${screen}"><span>${icon}</span>${label}</button>`;
}

function renderPetAssetCard(asset) {
  return `<article class="asset-card unlocked current"><div class="asset-symbol pet-symbol rarity-${petRarityForStage(asset.stage).toLowerCase()}">${petVisual(petRarityForStage(asset.stage))}</div><div><strong>${escapeHtml(asset.name)}</strong><span>Unlocked Stage ${asset.stage}</span></div></article>`;
}

function renderDailyQuest(quest) {
  const entry = state.daily[quest.id];
  const complete = entry.complete;
  return `
    <section class="panel quest">
      <div class="quest-head"><div><div class="quest-title">${quest.name}</div><div class="muted">${quest.unit} completed</div></div><span class="tag">${complete ? "Complete" : "Open"}</span></div>
      <div class="field"><label>${quest.name} progress</label><input min="0" inputmode="numeric" type="number" value="${entry.progress}" data-daily-progress="${quest.id}" /></div>
      <div class="quest-progress"><span style="width: ${complete ? 100 : Math.min(100, Math.round((entry.progress / Math.max(quest.target, 1)) * 100))}%"></span></div>
      <div class="row-between"><span class="reward">+${quest.xp} XP · +${quest.coins} coins · ${quest.damage} damage</span><button class="primary-btn" data-complete-daily="${quest.id}" ${complete ? "disabled" : ""}>Complete</button></div>
    </section>
  `;
}

function renderCustomQuest(quest) {
  const doneToday = quest.completedDate === TODAY;
  const completed = quest.repeat === "daily" ? doneToday : quest.completed;
  return `
    <section class="panel quest">
      <div class="quest-head"><div><div class="quest-title">${escapeHtml(quest.name)}</div><div class="muted">${escapeHtml(quest.category)} · ${quest.repeat === "daily" ? "Daily" : "One-time"}</div></div><span class="tag">${quest.difficulty}</span></div>
      <label class="check-row"><input type="checkbox" data-complete-custom="${quest.id}" ${completed ? "checked" : ""} /><span>${completed ? "Completed" : "Mark complete"}</span></label>
      <div class="row-between"><span class="reward">+${quest.xp} XP · +${quest.coins} coins</span><div class="button-row"><button class="secondary-btn" data-edit-custom="${quest.id}">Edit</button><button class="secondary-btn" data-delete-custom="${quest.id}">Delete</button></div></div>
    </section>
  `;
}

function renderRewardItem(reward) {
  return `
    <section class="panel store-item reward-card reward-${reward.category.toLowerCase()}">
      <div class="row-between"><div><strong>${escapeHtml(reward.name)}</strong><div class="muted">${reward.category} reward</div></div><span class="cost-badge">${reward.cost} coins</span></div>
      <div class="button-row"><button class="primary-btn" data-buy-reward="${reward.id}">Purchase</button><button class="secondary-btn" data-edit-reward="${reward.id}">Edit</button><button class="secondary-btn" data-delete-reward="${reward.id}">Delete</button></div>
    </section>
  `;
}

function renderRewardHistory(entry) {
  return `<section class="panel inventory-item logbook-entry"><div class="row-between"><div><strong>${escapeHtml(entry.name)}</strong><div class="muted">${entry.date} · ${entry.cost} coins</div></div><button class="secondary-btn" data-claim-reward="${entry.id}" ${entry.claimed ? "disabled" : ""}>${entry.claimed ? "Used" : "Mark Used"}</button></div></section>`;
}

function renderStoreItem(item) {
  return "";
}

function renderCharacterCard(character, options = {}) {
  const owned = characterOwned(character.id);
  const equipped = state.characters?.equipped === character.id;
  const cost = character.gemCost ? `${character.gemCost} gems` : character.coinCost ? `${character.coinCost} coins` : "Starter";
  const action = options.store
    ? owned
      ? `<button class="secondary-btn" data-equip-character="${character.id}" ${equipped ? "disabled" : ""}>${equipped ? "Equipped" : "Equip"}</button>`
      : `<button class="primary-btn" data-buy-character="${character.id}">Unlock · ${cost}</button>`
    : `<button class="primary-btn" data-equip-character="${character.id}" ${equipped ? "disabled" : ""}>${equipped ? "Equipped" : "Equip"}</button>`;
  return `
    <section class="panel character-card rarity-${String(character.rarity || "Common").toLowerCase()} ${equipped ? "equipped" : ""}">
      <div class="character-preview">${characterMarkup(character)}</div>
      <div class="character-copy">
        <strong>${escapeHtml(character.name)}</strong>
        <span>${escapeHtml(character.title || character.rarity || "Hero")}</span>
      </div>
      <div class="row-between">
        <span class="tag">${escapeHtml(character.rarity || "Common")}</span>
        <span class="tag">${owned ? "Owned" : cost}</span>
      </div>
      ${action}
    </section>
  `;
}

function renderInventoryItem(item) {
  const rarity = itemRarity(item);
  const action = inventoryAction(item);
  return `<section class="panel inventory-item item-card rarity-${rarity.toLowerCase()}"><div class="item-shell"><div class="item-icon">${itemVisual(item.name, rarity)}</div><div><strong>${escapeHtml(item.name)}</strong><div class="muted">${rarity} · ${itemDescription(item)}</div></div></div><div class="row-between"><span class="tag">${rarity}</span><span class="tag">x${item.qty}</span></div>${action ? `<button class="primary-btn" data-use-item="${item.id}">${action}</button>` : `<p class="muted">Used automatically when needed.</p>`}</section>`;
}

function renderEgg() { return ""; }

function renderPet() { return ""; }

function renderPetRequirements(next) {
  const req = next.requirements;
  const rows = [
    req.level ? ["Level", state.level, req.level] : null,
    req.quests ? ["Quests completed", state.stats.totalQuestsCompleted, req.quests] : null,
    req.bosses ? ["Bosses defeated", state.stats.bossesDefeated, req.bosses] : null,
    req.streak ? ["Current streak", state.streak, req.streak] : null,
  ].filter(Boolean);
  return rows.map(([label, current, needed]) => {
    const pct = Math.min(100, Math.round((current / needed) * 100));
    return `<div class="requirement-row"><div class="row-between"><span>${label}</span><strong>${current}/${needed}</strong></div><div class="quest-progress"><span style="width: ${pct}%"></span></div></div>`;
  }).join("");
}

function renderPetAuraOption(aura) {
  return "";
}

function renderPetAuraCollectionCard(aura) {
  return "";
}

function renderAccessoryOption(accessory) {
  return "";
}

function renderAccessoryCollectionCard(accessory) {
  return "";
}

function renderPetSkillCard(skill) {
  const unlocked = state.petSystem.unlockedSkills.includes(skill.id);
  return `<article class="asset-card ${unlocked ? "unlocked" : "locked"}"><div class="asset-symbol">${skillIcon(skill.id)}</div><div><strong>${escapeHtml(skill.name)}</strong><span>${unlocked ? skill.description : `Unlocks at stage ${skill.unlockStage}`}</span></div></article>`;
}

function renderEggTypeCard(rarity) {
  const found = state.petSystem.discoveredEggs.includes(rarity);
  const [first] = eggRarityRanges[rarity] || eggRarityRanges.Common;
  return `<article class="asset-card rarity-${rarity.toLowerCase()} ${found ? "unlocked" : "locked"}"><div class="asset-symbol egg-symbol">${eggSpriteMarkup(first)}</div><div><strong>${rarity} Egg</strong><span>${found ? "Found" : "Undiscovered"}</span></div></article>`;
}

function renderAchievement(achievement) {
  const unlocked = Boolean(state.achievements[achievement.id]);
  const progress = achievementProgress(achievement.id);
  return `<section class="panel inventory-item achievement-card ${unlocked ? "unlocked" : "locked"}"><div class="row-between"><div><strong>${achievement.name}</strong><div class="muted">${unlocked ? `Unlocked ${state.achievements[achievement.id]}` : "Locked"}</div></div><span class="tag">${unlocked ? "Done" : `${progress}%`}</span></div><div class="quest-progress"><span style="width: ${unlocked ? 100 : progress}%"></span></div></section>`;
}

function renderJournal(entry) {
  return `<section class="panel inventory-item"><div><strong>${escapeHtml(entry.date)}</strong><p class="muted">${escapeHtml(entry.text)}</p></div></section>`;
}

function bindEvents() {
  document.querySelectorAll("[data-screen]").forEach((button) => button.addEventListener("click", () => { currentScreen = button.dataset.screen; render(); }));
  document.querySelectorAll("[data-daily-progress]").forEach((input) => input.addEventListener("input", () => { state.daily[input.dataset.dailyProgress].progress = Math.max(0, Number(input.value || 0)); saveState(); }));
  document.querySelectorAll("[data-complete-daily]").forEach((button) => button.addEventListener("click", () => completeDaily(button.dataset.completeDaily)));
  document.querySelector("[data-emergency]")?.addEventListener("click", emergencyMode);
  document.querySelector("[data-claim-chest]")?.addEventListener("click", claimDailyChest);
  document.querySelector("[data-add-custom]")?.addEventListener("submit", addCustomQuest);
  document.querySelectorAll("[data-complete-custom]").forEach((input) => input.addEventListener("change", () => completeCustomQuest(input.dataset.completeCustom, input.checked)));
  document.querySelectorAll("[data-edit-custom]").forEach((button) => button.addEventListener("click", () => editCustomQuest(button.dataset.editCustom)));
  document.querySelectorAll("[data-delete-custom]").forEach((button) => button.addEventListener("click", () => deleteCustomQuest(button.dataset.deleteCustom)));
  document.querySelector("[data-add-reward]")?.addEventListener("submit", addReward);
  document.querySelectorAll("[data-buy-reward]").forEach((button) => button.addEventListener("click", () => buyReward(button.dataset.buyReward)));
  document.querySelectorAll("[data-edit-reward]").forEach((button) => button.addEventListener("click", () => editReward(button.dataset.editReward)));
  document.querySelectorAll("[data-delete-reward]").forEach((button) => button.addEventListener("click", () => deleteReward(button.dataset.deleteReward)));
  document.querySelectorAll("[data-claim-reward]").forEach((button) => button.addEventListener("click", () => claimReward(button.dataset.claimReward)));
  document.querySelectorAll("[data-use-item]").forEach((button) => button.addEventListener("click", () => useInventoryItem(button.dataset.useItem)));
  document.querySelectorAll("[data-buy-character]").forEach((button) => button.addEventListener("click", () => buyCharacter(button.dataset.buyCharacter)));
  document.querySelectorAll("[data-equip-character]").forEach((button) => button.addEventListener("click", () => equipCharacter(button.dataset.equipCharacter)));
  document.querySelector("[data-summon-character]")?.addEventListener("click", summonCharacter);
  document.querySelector("[data-title-select]")?.addEventListener("change", (event) => {
    state.currentTitle = event.target.value;
    pushRewardPopup("Title Equipped", state.currentTitle, "title");
    updateAndSave("Title equipped.");
  });
  document.querySelector("[data-save-reflection]")?.addEventListener("click", saveReflection);
  document.querySelector("[data-hunter-name]")?.addEventListener("input", (event) => { state.hunterName = event.target.value.trim() || "Shadow Hunter"; saveState(); });
  document.querySelector("[data-compact]")?.addEventListener("change", (event) => { state.settings.compactMode = event.target.checked; updateAndSave("Settings saved."); });
  document.querySelector("[data-reduced-motion]")?.addEventListener("change", (event) => { state.settings.reducedAnimations = event.target.checked; updateAndSave("Settings saved."); });
  document.querySelector("[data-export]")?.addEventListener("click", exportSave);
  document.querySelector("[data-import]")?.addEventListener("click", importSave);
  document.querySelector("[data-reset]")?.addEventListener("click", resetData);
}

function completeDaily(idValue) {
  const quest = defaultDailyQuests.find((item) => item.id === idValue);
  const entry = state.daily[idValue];
  if (!quest || entry.complete || entry.rewardedDate === TODAY) return updateAndSave("Reward already claimed today.");

  entry.complete = true;
  entry.progress = Math.max(entry.progress, quest.target);
  entry.rewardedDate = TODAY;
  trackDailyStats(idValue, entry.progress);
  state.stats.totalQuestsCompleted += 1;
  award({ xp: quest.xp, coins: quest.coins }, `${quest.name} complete`);
  damageBoss(quest.damage, quest.name);
  pushRewardPopup("Quest Complete", `${quest.name}: +${quest.xp} XP, +${quest.coins} coins`, "quest");
  pushFloatingText(`+${quest.xp} XP`, "xp");
  pushFloatingText(`+${quest.coins} coins`, "coin");
  pushFloatingText(`-${quest.damage} boss HP`, "damage");
  if (dailyCompleteCount() === defaultDailyQuests.length) {
    updateStreak();
    state.dailyChest.unlocked = true;
    state.dailyChest.date = TODAY;
    pushRewardPopup("Daily Chest Unlocked", "All daily quests complete.", "chest");
  }
  updateAndSave(`${quest.name} complete. Rewards claimed.`);
}

function trackDailyStats(questId, progress) {
  if (questId === "anki") {
    state.stats.totalAnki += progress;
    state.stats.highestAnkiDay = Math.max(state.stats.highestAnkiDay, progress);
  }
  if (questId === "uworld") {
    state.stats.totalUWorld += progress;
    state.stats.highestUWorldDay = Math.max(state.stats.highestUWorldDay, progress);
  }
  if (questId === "exercise") state.stats.totalWorkouts += 1;
}

function emergencyMode() {
  if (!confirm("Complete a minimum viable day with reduced rewards?")) return;
  if (dailyCompleteCount() === defaultDailyQuests.length) return updateAndSave("Daily quests are already complete.");
  state.daily.anki.progress = Math.max(state.daily.anki.progress, 50);
  state.daily.uworld.progress = Math.max(state.daily.uworld.progress, 10);
  state.daily.exercise.progress = Math.max(state.daily.exercise.progress, 10);
  defaultDailyQuests.forEach((quest) => {
    if (!state.daily[quest.id].complete) {
      state.daily[quest.id].complete = true;
      state.daily[quest.id].rewardedDate = TODAY;
      state.stats.totalQuestsCompleted += 1;
    }
  });
  trackDailyStats("anki", 50);
  trackDailyStats("uworld", 10);
  trackDailyStats("exercise", 10);
  updateStreak();
  state.dailyChest.unlocked = true;
  state.dailyChest.date = TODAY;
  award({ xp: 20, coins: 5 }, "Emergency Mode");
  logJournal("Emergency Mode set: 50 Anki, 10 UWorld, 10-minute walk.");
  pushRewardPopup("Emergency Mode Complete", "+20 XP, +5 coins, streak protected", "quest");
  updateAndSave("Emergency Mode complete. Streak protected with reduced rewards.");
}

function claimDailyChest() {
  if (!state.dailyChest.unlocked || state.dailyChest.claimed) return updateAndSave("Daily chest is not available.");
  state.dailyChest.claimed = true;
  const coins = 25 + Math.floor(Math.random() * 36);
  const xp = 15 + Math.floor(Math.random() * 26);
  award({ xp, coins }, "Daily loot chest");
  const reveals = [`+${xp} XP`, `+${coins} coins`];
  if (Math.random() < 0.12) {
    addInventoryItem({ id: "streak-ticket", name: "Recovery Ticket", icon: "Ticket", qty: 1 });
    reveals.push("Recovery Ticket");
  }
  pushRewardPopup("Chest Opened", reveals.join(" · "), "chest");
  updateAndSave("Daily chest opened.");
}

function addCustomQuest(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const difficulty = String(data.get("difficulty") || "Easy");
  const rewards = difficultyRewards[difficulty] || difficultyRewards.Easy;
  const quest = normalizeCustomQuest({
    id: id(),
    name: String(data.get("name") || "").trim(),
    category: String(data.get("category") || "General").trim(),
    difficulty,
    repeat: String(data.get("repeat") || "once"),
    xp: Number(data.get("xp") || rewards.xp),
    coins: Number(data.get("coins") || rewards.coins),
  });
  if (!quest.name) return;
  state.customQuests.unshift(quest);
  updateAndSave("Quest created.");
}

function completeCustomQuest(questId, checked) {
  const quest = state.customQuests.find((item) => item.id === questId);
  if (!quest) return;
  if (!checked) {
    updateAndSave("Completion unchecked. Rewards stay locked.");
    return;
  }

  const alreadyRewarded = quest.repeat === "daily" ? quest.rewardedDates.includes(TODAY) : quest.rewardedDates.length > 0;
  if (alreadyRewarded) {
    quest.completed = quest.repeat === "once" ? true : quest.completed;
    quest.completedDate = TODAY;
    return updateAndSave("Reward already claimed.");
  }

  quest.completed = quest.repeat === "once" ? true : quest.completed;
  quest.completedDate = TODAY;
  quest.rewardedDates.push(TODAY);
  state.stats.totalQuestsCompleted += 1;
  award({ xp: quest.xp, coins: quest.coins }, `${quest.name} complete`);
  maybeDifficultyLoot(quest.difficulty);
  damageBoss((difficultyRewards[quest.difficulty] || difficultyRewards.Easy).damage, quest.name);
  pushRewardPopup("Quest Complete", `${quest.name}: +${quest.xp} XP, +${quest.coins} coins`, "quest");
  pushFloatingText(`+${quest.xp} XP`, "xp");
  pushFloatingText(`+${quest.coins} coins`, "coin");
  updateAndSave(`${quest.name} complete. Rewards claimed.`);
}

function editCustomQuest(questId) {
  const quest = state.customQuests.find((item) => item.id === questId);
  if (!quest) return;
  const name = prompt("Quest name", quest.name);
  if (!name) return;
  const xp = Number(prompt("XP reward", quest.xp) || quest.xp);
  const coins = Number(prompt("Coin reward", quest.coins) || quest.coins);
  quest.name = name.trim();
  quest.xp = Math.max(0, xp);
  quest.coins = Math.max(0, coins);
  updateAndSave("Quest updated.");
}

function deleteCustomQuest(questId) {
  if (!confirm("Delete this custom quest?")) return;
  state.customQuests = state.customQuests.filter((quest) => quest.id !== questId);
  updateAndSave("Quest deleted.");
}

function addReward(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.rewardShop.unshift({
    id: id(),
    name: String(data.get("name") || "").trim(),
    cost: Math.max(1, Number(data.get("cost") || 1)),
    category: String(data.get("category") || "Small"),
  });
  updateAndSave("Reward added.");
}

function buyReward(rewardId) {
  const reward = state.rewardShop.find((item) => item.id === rewardId);
  if (!reward) return;
  if (!confirm(`Spend ${reward.cost} coins on "${reward.name}"?`)) return;
  if (state.coins < reward.cost) return updateAndSave("Not enough coins.");
  state.coins -= reward.cost;
  state.rewardHistory.unshift({ id: id(), rewardId, name: reward.name, cost: reward.cost, category: reward.category, date: TODAY, claimed: false });
  logJournal(`Purchased real-life reward: ${reward.name} for ${reward.cost} coins.`);
  pushRewardPopup("Reward Purchased", reward.name, "coin");
  updateAndSave("Reward purchased.");
}

function editReward(rewardId) {
  const reward = state.rewardShop.find((item) => item.id === rewardId);
  if (!reward) return;
  const name = prompt("Reward name", reward.name);
  if (!name) return;
  const cost = Number(prompt("Coin cost", reward.cost) || reward.cost);
  reward.name = name.trim();
  reward.cost = Math.max(1, cost);
  updateAndSave("Reward updated.");
}

function deleteReward(rewardId) {
  if (!confirm("Delete this reward? Purchase history will remain.")) return;
  state.rewardShop = state.rewardShop.filter((reward) => reward.id !== rewardId);
  updateAndSave("Reward deleted.");
}

function claimReward(historyId) {
  const entry = state.rewardHistory.find((item) => item.id === historyId);
  if (!entry) return;
  entry.claimed = true;
  logJournal(`Used real-life reward: ${entry.name}.`);
  updateAndSave("Reward marked used.");
}

function grantEgg(rarity) {
  const now = new Date();
  const hours = incubationHours[rarity] || incubationHours.Common;
  const spriteIndex = randomEggNumberForRarity(rarity);
  const eggRarity = rarityForEggNumber(spriteIndex);
  state.eggs.push({
    uid: id(),
    id: spriteIndex,
    rarity: eggRarity,
    hatchProgress: 0,
    spriteIndex,
    possiblePets: buildPetFamiliesForEgg(spriteIndex, eggRarity),
    foundDate: TODAY,
    startedAt: now.toISOString(),
    readyAt: new Date(now.getTime() + hours * 3600000).toISOString(),
  });
  state.stats.eggsFound += 1;
  state.petSystem.discoveredEggs = unique([...state.petSystem.discoveredEggs, eggRarity]);
  logJournal(`${eggRarity} Egg #${spriteIndex} found. Complete quests to hatch it.`);
  pushRewardPopup("Egg Found", `${eggRarity} Egg #${spriteIndex}`, eggRarity);
}

function hatchEgg(eggUid) {
  const egg = state.eggs.find((item) => item.uid === eggUid || item.id === Number(eggUid));
  if (!egg) return;
  if (!eggReady(egg)) return updateAndSave(`Egg needs ${100 - Math.floor(Number(egg.hatchProgress || 0))}% more hatch progress.`);
  state.eggs = state.eggs.filter((item) => item.uid !== egg.uid);
  const family = rollPetFamily(egg.possiblePets);
  const pet = createPet(egg.rarity, family, egg);
  state.pets.push(pet);
  unlockPetStage(pet.stage, state, true);
  state.stats.petsUnlocked += 1;
  logJournal(`${pet.name} hatched from ${egg.rarity} Egg #${egg.id}.`);
  pushRewardPopup("Pet Hatched", `${pet.name} · ${family.rarityVariant}`, pet.rarity);
  updateAndSave(`${pet.name} joined you.`);
}

function createPet(rarity, family = null, egg = null) {
  if (family) {
    const variantStage = { Normal: 1, Rare: 2, UltraRare: 3 };
    const stage = variantStage[family.rarityVariant] || 1;
    return {
      id: id(),
      name: family.stages.stage1,
      familyId: family.id,
      familyName: family.name,
      rarity,
      rarityVariant: family.rarityVariant,
      stage,
      stages: family.stages,
      eggId: egg?.id || null,
      icon: petIcon(rarity),
      unlockedDate: TODAY,
    };
  }
  const stageByRarity = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };
  const config = petEvolutionAssets[(stageByRarity[rarity] || 1) - 1];
  return { id: id(), name: config.name, rarity, stage: config.stage, icon: petIcon(rarity), unlockedDate: TODAY };
}

function petIcon(rarity) {
  return { Common: "Pet", Rare: "Rare", Epic: "Epic", Legendary: "Legend", Mythic: "Mythic" }[rarity] || "Pet";
}

function maybeDifficultyLoot(difficulty) {
  const chance = (difficultyRewards[difficulty] || difficultyRewards.Easy).lootChance;
  if (chance && Math.random() < chance) {
    addInventoryItem({ id: "loot-chest", name: "Loot Chest", icon: "Chest", qty: 1 });
  }
}

function damageBoss(amount, source) {
  if (state.boss.defeated) return;
  state.boss.hp = Math.max(0, state.boss.hp - amount);
  logJournal(`${source} dealt ${amount} boss damage.`);
  if (currentScreen === "boss") pushFloatingText(`-${amount} HP`, "damage");
  if (state.boss.hp === 0) {
    state.boss.defeated = true;
    state.stats.bossesDefeated += 1;
    award({ xp: 180, coins: 140, gems: 1 }, "Weekly boss defeated");
    unlockTitle("Shadow Monarch");
    addInventoryItem({ id: "loot-chest", name: "Loot Chest", icon: "Chest", qty: 1 });
    pushRewardPopup("Boss Defeated", "Loot Chest · +180 XP · +140 coins", "boss");
    document.body.classList.add("major-event");
    setTimeout(() => document.body.classList.remove("major-event"), 420);
  }
}

function addInventoryItem(item) {
  const existing = state.inventory.find((entry) => entry.id === item.id);
  if (existing) existing.qty += item.qty || 1;
  else state.inventory.push({ id: item.id, name: item.name, icon: item.icon, qty: item.qty || 1, rarity: item.rarity });
}

function findInventory(itemId) {
  return state.inventory.find((item) => item.id === itemId);
}

function checkAchievements(targetState = state, announce = true) {
  achievementCatalog.forEach((achievement) => {
    if (!targetState.achievements[achievement.id] && achievement.test(targetState)) {
      targetState.achievements[achievement.id] = TODAY;
      if (achievement.title) unlockTitle(achievement.title, targetState);
      if (announce) {
        logJournal(`Achievement unlocked: ${achievement.name}.`);
        pushRewardPopup("Achievement Unlocked", achievement.name, "achievement");
      }
    }
  });
}

function unlockTitle(title, targetState = state) {
  if (!targetState.titles.includes(title)) {
    targetState.titles.push(title);
    if (targetState === state) pushRewardPopup("New Title", title, "title");
  }
}

function saveReflection() {
  const text = document.querySelector("[data-reflection]")?.value.trim();
  if (!text) return updateAndSave("Reflection is empty.");
  state.journal = state.journal.filter((entry) => !(entry.date === TODAY && entry.type === "reflection"));
  state.journal.unshift({ id: id(), date: TODAY, type: "reflection", text });
  updateAndSave("Reflection saved.");
}

function logJournal(text) {
  state.journal.unshift({ id: id(), date: TODAY, type: "auto", text });
  state.journal = state.journal.slice(0, 120);
}

function exportSave() {
  const text = JSON.stringify(state, null, 2);
  navigator.clipboard?.writeText(text);
  const box = document.querySelector("[data-import-text]");
  if (box) box.value = text;
  showToast("Save data exported and copied when possible.");
}

function importSave() {
  const box = document.querySelector("[data-import-text]");
  const imported = safeParse(box?.value || "");
  if (!imported) return showToast("Import failed. Check the pasted data.");
  state = migrateState(imported);
  applyDailyReset(state);
  saveState();
  currentScreen = "dashboard";
  updateAndSave("Save data imported.");
}

function resetData() {
  if (!confirm("Reset all hunter progress? This cannot be undone.")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = migrateState({});
  saveState();
  currentScreen = "dashboard";
  updateAndSave("Data reset.");
}

function rankName() {
  const completed = state.stats.totalQuestsCompleted;
  const bosses = state.stats.bossesDefeated;
  if (state.level >= 60 && completed >= 500 && state.streak >= 100 && bosses >= 10) return "Monarch";
  if (state.level >= 50 && completed >= 350 && state.streak >= 60 && bosses >= 6) return "National Rank";
  if (state.level >= 35 && completed >= 200 && state.streak >= 30 && bosses >= 3) return "S Rank";
  if (state.level >= 25 && completed >= 120 && state.streak >= 14 && bosses >= 1) return "A Rank";
  if (state.level >= 16 && completed >= 70 && state.streak >= 7) return "B Rank";
  if (state.level >= 9 && completed >= 35) return "C Rank";
  if (state.level >= 4 && completed >= 12) return "D Rank";
  return "E Rank";
}

function hunterStageForLevel(level) {
  return hunterStages.find((stage) => level >= stage.min && level <= stage.max) || hunterStages[hunterStages.length - 1];
}

function rankKey() {
  const rank = rankName();
  if (rank.startsWith("E")) return "e";
  if (rank.startsWith("D")) return "d";
  if (rank.startsWith("C")) return "c";
  if (rank.startsWith("B")) return "b";
  if (rank.startsWith("A")) return "a";
  if (rank.startsWith("S")) return "s";
  if (rank.startsWith("National")) return "national";
  return "monarch";
}

function equippedPetName() {
  return currentPetConfig().name;
}

function visiblePetStages() {
  return petEvolutionAssets.filter((pet) => state.petSystem.discoveredStages.includes(pet.id));
}

function currentPetConfig(targetState = state) {
  return petEvolutionAssets.find((pet) => pet.stage === targetState.petSystem.stage) || petEvolutionAssets[0];
}

function nextPetConfig(targetState = state) {
  return petEvolutionAssets.find((pet) => pet.stage === targetState.petSystem.stage + 1) || null;
}

function updatePetProgression(targetState = state, announce = false) {
  let evolved = false;
  petEvolutionAssets.forEach((pet) => {
    if (pet.stage <= targetState.petSystem.stage + 1 && petRequirementsMet(pet, targetState)) {
      if (pet.stage > targetState.petSystem.stage) evolved = true;
      targetState.petSystem.stage = Math.max(targetState.petSystem.stage, pet.stage);
      unlockPetStage(pet.stage, targetState, announce && evolved);
    }
  });
  targetState.petSystem.petLevel = Math.max(targetState.petSystem.petLevel, targetState.petSystem.stage * 10);
}

function petRequirementsMet(pet, targetState = state) {
  const req = pet.requirements;
  if (req.level && targetState.level < req.level) return false;
  if (req.quests && targetState.stats.totalQuestsCompleted < req.quests) return false;
  if (req.bosses && targetState.stats.bossesDefeated < req.bosses) return false;
  if (req.streak && targetState.streak < req.streak) return false;
  return true;
}

function unlockPetStage(stage, targetState = state, announce = false) {
  const pet = petEvolutionAssets.find((entry) => entry.stage === stage);
  if (!pet) return;
  const wasNew = !targetState.petSystem.discoveredStages.includes(pet.id);
  targetState.petSystem.discoveredStages = unique([...targetState.petSystem.discoveredStages, pet.id]);
  petAccessoryCatalog.filter((item) => item.unlockStage <= stage).forEach((item) => {
    targetState.petSystem.collectedAccessories = unique([...targetState.petSystem.collectedAccessories, item.id]);
  });
  petSkillCatalog.filter((item) => item.unlockStage <= stage).forEach((item) => {
    targetState.petSystem.unlockedSkills = unique([...targetState.petSystem.unlockedSkills, item.id]);
  });
  petAuraCatalog.filter((item) => item.unlockStage <= stage).forEach((item) => {
    targetState.petSystem.unlockedAuras = unique([...targetState.petSystem.unlockedAuras, item.id]);
  });
  if (announce && wasNew) {
    logJournal(`Pet evolved: ${pet.name}.`);
    pushRewardPopup("Pet Evolved", pet.name, "pet");
  }
}

function auraName() { return ""; }

function petRarityForStage(stage) {
  return ["Common", "Rare", "Epic", "Legendary", "Mythic"][Math.max(0, Math.min(4, stage - 1))];
}

function cosmeticOptions() { return ""; }

function itemCount() {
  return state.inventory.reduce((sum, item) => sum + item.qty, 0);
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function startCharacterAnimations() {
  clearInterval(characterAnimationTimer);
  const nodes = [...document.querySelectorAll("[data-character-anim]")];
  if (!nodes.length || state.settings.reducedAnimations) return;
  const animated = nodes.map((node) => {
    const frames = safeParse(node.dataset.frames || "[]") || [];
    return { node, frames, index: 0 };
  }).filter((entry) => entry.frames.length > 1);
  if (!animated.length) return;
  characterAnimationTimer = setInterval(() => {
    animated.forEach((entry) => {
      entry.index = (entry.index + 1) % entry.frames.length;
      entry.node.src = entry.frames[entry.index];
    });
  }, 140);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function pushRewardPopup(title, detail, type = "reward") {
  soundBus.play(type);
  const layer = document.querySelector("#reward-layer");
  if (!layer || state.settings.reducedAnimations) return;
  const card = document.createElement("div");
  card.className = `reward-pop reward-pop-${String(type).toLowerCase()}`;
  card.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span><i></i><i></i><i></i>`;
  layer.appendChild(card);
  setTimeout(() => card.remove(), 1900);
}

function pushHeroUnlockPopup(character, title = "Hero Unlocked") {
  soundBus.play("hero");
  const layer = document.querySelector("#reward-layer");
  if (!layer || state.settings.reducedAnimations) return pushRewardPopup(title, character.name, character.rarity || "hero");
  const card = document.createElement("div");
  card.className = `reward-pop hero-reveal-pop rarity-${String(character.rarity || "Common").toLowerCase()}`;
  card.innerHTML = `
    <strong>${escapeHtml(title)}</strong>
    <div class="hero-reveal-art">${characterMarkup(character)}</div>
    <span>${escapeHtml(character.name)} · ${escapeHtml(character.title || character.rarity || "Hero")}</span>
    <i></i><i></i><i></i>
  `;
  layer.appendChild(card);
  startCharacterAnimations();
  setTimeout(() => card.remove(), 2600);
}

function pushFloatingText(text, type = "xp") {
  const layer = document.querySelector("#reward-layer");
  if (!layer || state.settings.reducedAnimations) return;
  const node = document.createElement("div");
  node.className = `float-text float-${type}`;
  node.textContent = text;
  node.style.left = `${28 + Math.random() * 44}%`;
  node.style.top = `${34 + Math.random() * 24}%`;
  layer.appendChild(node);
  setTimeout(() => node.remove(), 1300);
}

function showLevelUp() {
  const stage = hunterStageForLevel(state.level);
  const popup = document.createElement("div");
  popup.className = "level-overlay";
  popup.innerHTML = `<div class="level-card"><div class="eyebrow">System Notice</div><h2>Level Up</h2><p>You are now Level ${state.level}. Stage ${stage.stage}: ${escapeHtml(stage.title)}. +50 coins${lastLevelRewards.length ? ` · ${lastLevelRewards.join(", ")}` : ""}</p></div>`;
  document.body.appendChild(popup);
  pushRewardPopup("Level Up", `Level ${state.level}`, "level");
  showToast(`Level up! Level ${state.level}.`);
  setTimeout(() => popup.remove(), 1500);
}

function itemRarity(item) {
  if (item.rarity) return item.rarity;
  const name = `${item.name || ""} ${item.id || ""}`.toLowerCase();
  if (name.includes("mythic") || name.includes("monarch")) return "Mythic";
  if (name.includes("legend")) return "Legendary";
  if (name.includes("epic") || name.includes("shadow")) return "Epic";
  if (name.includes("rare") || name.includes("purple")) return "Rare";
  return "Common";
}

function itemDescription(item) {
  const name = `${item.name || ""}`.toLowerCase();
  if (name.includes("ticket")) return "Protects a missed streak day.";
  if (name.includes("chest")) return "Contains hidden rewards.";
  return "Collectible hunter item.";
}

function inventoryAction(item) {
  const name = `${item.name || ""}`.toLowerCase();
  if (name.includes("chest")) return "Open Chest";
  return null;
}

function useInventoryItem(itemId) {
  const item = findInventory(itemId);
  if (!item || item.qty <= 0) return updateAndSave("Item is not available.");
  const name = `${item.name || ""}`.toLowerCase();
  if (name.includes("chest")) {
    item.qty -= 1;
    cleanupInventory();
    const coins = 45 + Math.floor(Math.random() * 56);
    const xp = 25 + Math.floor(Math.random() * 46);
    award({ xp, coins }, "Loot Chest");
    pushRewardPopup("Loot Chest Opened", `+${xp} XP · +${coins} coins`, "chest");
    return updateAndSave("Loot chest opened.");
  }
  updateAndSave("This item is passive.");
}

function buyCharacter(characterId) {
  const character = characterById(characterId);
  if (!character) return updateAndSave("Hero is not available.");
  if (character.acquisition !== "store") return updateAndSave("This hero cannot be bought directly.");
  if (characterOwned(character.id)) return equipCharacter(character.id);
  const coinCost = Number(character.coinCost || 0);
  const gemCost = Number(character.gemCost || 0);
  if (state.coins < coinCost || state.gems < gemCost) return updateAndSave("Not enough coins or gems.");
  state.coins -= coinCost;
  state.gems -= gemCost;
  state.characters.owned = unique([...(state.characters.owned || []), character.id]);
  state.characters.equipped = character.id;
  logJournal(`${character.name} unlocked and equipped.`);
  pushRewardPopup("Hero Unlocked", character.name, character.rarity || "hero");
  updateAndSave(`${character.name} equipped.`);
}

function equipCharacter(characterId) {
  const character = characterById(characterId);
  if (!character || !characterOwned(character.id)) return updateAndSave("Unlock this hero first.");
  state.characters.equipped = character.id;
  pushRewardPopup("Hero Equipped", character.name, character.rarity || "hero");
  updateAndSave(`${character.name} equipped.`);
}

function summonCharacter() {
  const pool = heroCatalog.filter((character) => character.acquisition === "summon" && !characterOwned(character.id));
  if (!pool.length) return updateAndSave("No new heroes are available to summon yet.");
  if (state.gems >= 1) state.gems -= 1;
  else if (state.coins >= 300) state.coins -= 300;
  else return updateAndSave("Need 1 gem or 300 coins to summon.");
  const character = pool[Math.floor(Math.random() * pool.length)];
  state.characters.owned = unique([...(state.characters.owned || []), character.id]);
  state.characters.equipped = character.id;
  logJournal(`Hero summon unlocked ${character.name}.`);
  pushRewardPopup("Hero Summoned", character.name, character.rarity || "hero");
  updateAndSave(`${character.name} joined your roster.`);
}

function cleanupInventory() {
  state.inventory = state.inventory.filter((item) => item.qty > 0);
}

function eggReady(egg) {
  return Number(egg.hatchProgress || 0) >= 100;
}

function timeRemaining(readyAt) {
  const ms = Math.max(0, Date.parse(readyAt || "") - Date.now());
  if (ms <= 0) return "ready";
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.ceil((ms % 3600000) / 60000);
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
}

function cosmeticSlug(value) {
  return String(value || "none").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "none";
}

function cosmeticClass(type, value) {
  const slug = cosmeticSlug(value);
  return slug === "none" || slug === "default" ? "" : `${type}-${slug}`;
}

function itemVisual(name, rarity = "Common") {
  const lower = String(name).toLowerCase();
  if (lower.includes("egg")) {
    const [first] = eggRarityRanges[rarity] || eggRarityRanges.Common;
    return eggSpriteMarkup(first);
  }
  if (lower.includes("ticket")) return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 15h28v7a4 4 0 0 0 0 4v7H10v-7a4 4 0 0 0 0-4v-7Z"/><path d="M22 16v16"/></svg>`;
  if (lower.includes("chest")) return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 21h30v18H9z"/><path d="M12 14h24l3 7H9z"/><path d="M22 21h4v18h-4z"/></svg>`;
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 39 14v20L24 43 9 34V14L24 5Z"/><path d="M24 14 32 20v10l-8 5-8-5V20l8-6Z"/></svg>`;
}

function eggVisual(rarity = "Common") {
  return `<svg class="egg-svg" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5c9 0 16 14 16 25 0 9-7 15-16 15S8 39 8 30C8 19 15 5 24 5Z"/><path d="M15 28l5-4 5 5 5-5 5 4"/></svg>`;
}

function petVisual(rarity = "Common") {
  const eye = rarity === "Mythic" || rarity === "Legendary" ? "#ffd166" : "#46b7ff";
  return `<svg class="pet-svg" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 23 8 12l11 5a18 18 0 0 1 10 0l11-5-4 11c3 4 4 11 1 16-3 5-9 7-13 7s-10-2-13-7c-3-5-2-12 1-16Z"/><circle cx="18" cy="29" r="2.5" fill="${eye}"/><circle cx="30" cy="29" r="2.5" fill="${eye}"/><path d="M21 36h6"/></svg>`;
}

function skillIcon(skillId) {
  const paths = {
    "shadow-dash": "M9 31c9-16 20-19 30-14-8 1-12 6-15 15l9-3c-6 7-13 10-24 2Z",
    howl: "M14 31c5-14 15-19 25-17-5 5-6 12-3 20-8-2-14-2-22-3Z",
    "shadow-bite": "M10 17l10 8 4-12 4 12 10-8-7 20H17L10 17Z",
    "dark-pact": "M24 7l14 14-14 20L10 21 24 7Z M18 21h12 M24 15v18",
    "shadow-armor": "M24 6l15 7v11c0 10-6 17-15 20-9-3-15-10-15-20V13l15-7Z",
    "monarchs-aid": "M24 6l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1 5-12Z",
  };
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${paths[skillId] || paths["shadow-dash"]}"/></svg>`;
}

function accessoryIcon(accessoryId) {
  const paths = {
    "shadow-collar": "M10 24c3 9 25 9 28 0-4 13-24 13-28 0Z M16 22h16",
    "mana-crystal": "M24 5l10 13-10 25-10-25L24 5Z M18 18h12",
    "shadow-wings": "M23 23C17 13 10 10 5 11c3 9 9 16 18 20M25 23c6-10 13-13 18-12-3 9-9 16-18 20",
    "dark-crown": "M9 34l4-20 8 11 3-16 3 16 8-11 4 20H9Z",
    "monarchs-bond": "M10 25c5-12 23-12 28 0-2 10-26 10-28 0Z M24 16l5 8-5 8-5-8 5-8Z",
  };
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${paths[accessoryId] || paths["shadow-collar"]}"/></svg>`;
}

function iconSvg(kind) {
  const paths = {
    quest: "M12 8h24v32H12z M18 17h12 M18 25h12 M18 33h7",
    blade: "M32 5 18 27l-6 9 9-6L43 16z M14 34l-5 5",
    coin: "M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32z M24 15v18 M18 20h9a5 5 0 0 1 0 10h-9",
    chest: "M8 20h32v20H8z M11 13h26l3 7H8z M22 20h4v20h-4z",
    bag: "M14 18h20l3 24H11z M18 18a6 6 0 0 1 12 0",
    spark: "M24 5l4 14 14 5-14 5-4 14-5-14-14-5 14-5z",
    pet: "M12 22 9 12l10 5h10l10-5-3 10c4 7 0 18-12 18S8 29 12 22z",
    boss: "M12 16 8 8l12 5h8l12-5-4 8c4 6 3 21-12 25C9 37 8 22 12 16z",
    badge: "M24 5 38 12v12c0 10-6 17-14 20-8-3-14-10-14-20V12z",
    record: "M10 38h28 M15 32V20 M24 32V10 M33 32V16",
    book: "M10 10h14a8 8 0 0 1 8 8v22H18a8 8 0 0 0-8 4z M32 10h6v30h-6",
    gear: "M24 15a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M24 5v7 M24 36v7 M5 24h7 M36 24h7",
    evolve: "M10 34c12 0 20-8 28-20 M28 14h10v10 M38 34c-12 0-20-8-28-20 M20 14H10v10",
    paw: "M16 22c3 0 5 3 5 6s-2 5-5 5-5-2-5-5 2-6 5-6z M32 22c3 0 5 3 5 6s-2 5-5 5-5-2-5-5 2-6 5-6z M24 27c6 0 11 6 11 11 0 4-4 5-11 5s-11-1-11-5c0-5 5-11 11-11z M20 11c3 0 4 3 4 6s-2 5-4 5-4-2-4-5 1-6 4-6z M28 11c3 0 4 3 4 6s-2 5-4 5-4-2-4-5 1-6 4-6z",
  };
  return `<svg class="menu-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="${paths[kind] || paths.spark}"/></svg>`;
}

function achievementProgress(achievementId) {
  const map = {
    "first-workout": Math.min(100, state.stats.totalWorkouts * 100),
    "workouts-30": Math.min(100, Math.round((state.stats.totalWorkouts / 30) * 100)),
    "workouts-100": Math.min(100, Math.round((state.stats.totalWorkouts / 100) * 100)),
    "uworld-100": Math.min(100, Math.round((state.stats.totalUWorld / 100) * 100)),
    "uworld-1000": Math.min(100, Math.round((state.stats.totalUWorld / 1000) * 100)),
    "anki-1000": Math.min(100, Math.round((state.stats.totalAnki / 1000) * 100)),
    "anki-10000": Math.min(100, Math.round((state.stats.totalAnki / 10000) * 100)),
    "streak-7": Math.min(100, Math.round((state.streak / 7) * 100)),
    "streak-30": Math.min(100, Math.round((state.streak / 30) * 100)),
    "streak-100": Math.min(100, Math.round((state.streak / 100) * 100)),
    "first-boss": Math.min(100, state.stats.bossesDefeated * 100),
  };
  return map[achievementId] || 0;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

setInterval(() => {
  const dateChanged = localDate() !== TODAY;
  if (dateChanged && applyDailyReset(state, true)) {
    pushRewardPopup("Daily Reset", "Daily quests refreshed.", "quest");
    render();
    return;
  }
  if (currentScreen === "pets" && state.eggs.length) render();
}, 60000);

saveState();
render();
