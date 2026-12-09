window.BUILD_DATA = {
  meta: {
    title: "Lazy Shadow Reapers",
    subtitle: "S16 · Bigdaddyden76",
    author: "Bigdaddyden76",
    season: "Season 16",
    updated: "Dec 5, 2026",
    overviewNote: "Full lazy zerg summoner build — melee Skeletal Warriors! Updated Dec 5, 2026 (Peace of the Black Shroud 2pc added on Ring & Amulet for Basic).",
    sources: {
      mobalytics: {
        label: "Mobalytics S16 Guide",
        url: "https://mobalytics.gg/diablo-4/profile/cool-storm-jlptif/builds/s13lazy-shadow-reapers-ancestral-mythic"
      },
      youtube: {
        label: "YouTube Build Video",
        url: "https://www.youtube.com/watch?v=2cHKc31jPFE"
      }
    }
  },

  sourcesCatalog: {
    "Deathgrip": {
      primary: "Grigoire, The Galvanic Saint",
      alt: "Hall of the Penitent (Dry Steppes) · Horadric Cube (5× Living Steel)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "Pact of Bone": {
      primary: "Harbinger of Hatred",
      alt: "Horadric Cube (Abhorrent Hearts / White Ring Transmute)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "The Undercrown": {
      primary: "Duriel, King of Maggots",
      alt: "Belial (Duriel pool) · Horadric Cube (5× Shard of Agony)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "Blood Moon Breeches": {
      primary: "Astaroth (Escalating NMD)",
      alt: "Belial (Astaroth pool) · Horadric Cube (5× Ash of the Charred Duke)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "Bloodless Scream": {
      primary: "Astaroth (Escalating NMD)",
      alt: "Belial (Astaroth pool) · Horadric Cube (5× Ash of the Charred Duke)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "Aspect of the Void": {
      primary: "Drop / Obol Gamble Only",
      alt: "No Codex dungeon — salvage Legendaries or gamble Purveyor",
      kind: "drop",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of Hardened Bones": {
      primary: "Drop / Obol Gamble Only",
      alt: "No Codex dungeon — salvage Legendaries or gamble Purveyor",
      kind: "drop",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of Gloom": {
      primary: "Codex: Hive (Scosglen)",
      alt: "Also drops on random Legendaries",
      kind: "codex",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of Reanimation": {
      primary: "Codex: Aldurwood (Scosglen)",
      alt: "Also drops on random Legendaries",
      kind: "codex",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of the Great Feast": {
      primary: "Drop / Obol Gamble Only",
      alt: "No Codex dungeon — Infernal Hordes, drops, or gamble Purveyor",
      kind: "drop",
      verifiedBy: "D4 Codex DB"
    },
    "Waking Touch Set": {
      primary: "Endgame Talisman Drops",
      alt: "Lair/World Bosses, Pit, Helltides, Undercity, Infernal Hordes",
      kind: "drop",
      verifiedBy: "D4 Talisman DB"
    },
    "Black Shroud Set": {
      primary: "Endgame Talisman Drops",
      alt: "Lair/World Bosses, Pit, Helltides, Undercity, Infernal Hordes",
      kind: "drop",
      verifiedBy: "D4 Talisman DB"
    },
    "Will of Rathma": {
      primary: "Urivar / Horadric Cube",
      alt: "Judicator's Masks transmute or Obol gamble (Amulets)",
      kind: "boss",
      verifiedBy: "D4 Drop DB"
    },
    "Hellfire Torch": {
      primary: "Uber Tristram (Prime Evil Council)",
      alt: "3 Prime Evil Splinters → Wirt's Lucky Coin (Torment 10+)",
      kind: "boss",
      verifiedBy: "D4 Talisman DB"
    },
    "Seal of the Diamond Mind": {
      primary: "Echo of Baal / Mephisto (Torment 10+)",
      alt: "Mythic Seal endgame boss pool / War Plan Mythic caches",
      kind: "boss",
      verifiedBy: "D4 Talisman DB"
    },
    "Legendary Horadric Seal": {
      primary: "Endgame Talisman Drops",
      alt: "General endgame caches, Pit, Lair Bosses & Helltides",
      kind: "drop",
      verifiedBy: "D4 Talisman DB"
    }
  },

  variants: [
    {
      id: "reapers-basic",
      name: "Rathma Shadow Reapers Basic",
      shortName: "Shadow Reapers Basic",
      element: "shadow",
      tier: "Basic",
      isDefault: true,
      paragonTotals: { points: 356, str: 151, int: 764, dex: 428, will: 301 },
      summary: "Default S16 Shadow Reapers setup using Deathgrip, Pact of Bone ring, Bloodless Scream 2H, and 2pc Peace of the Black Shroud on Ring 1 + Amulet.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "Deathgrip",
          rarity: "mythic",
          sourceKey: "Deathgrip",
          priorities: [
            { rank: 1, label: "Shadow Damage", kind: "stat" },
            { rank: 2, label: "Ranks to Skeleton Warrior", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 4, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 6, label: "Critical Strike Chance", kind: "stat" }
          ]
        },
        {
          priority: 2,
          slot: "Ring 2",
          name: "Pact of Bone",
          rarity: "mythic",
          sourceKey: "Pact of Bone",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 6, label: "Lucky Hit: Up to 15% Restore Primary Resource (Worldly Stability)", kind: "temper" },
            { rank: 7, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" }
          ]
        },
        {
          priority: 3,
          slot: "Helm",
          name: "The Undercrown",
          rarity: "mythic",
          sourceKey: "The Undercrown",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Ranks to Minion Skills", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 6, label: "Lucky Hit Chance", kind: "stat" },
            { rank: 7, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 8, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" }
          ]
        },
        {
          priority: 4,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "mythic",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 7, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 8, label: "Armor", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Boots",
          name: "Aspect of the Void",
          rarity: "aspect",
          sourceKey: "Aspect of the Void",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Ranks to Skeletal Warrior Mastery", kind: "stat" },
            { rank: 4, label: "Movement Speed", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Movement Speed (Natural Motion)", kind: "temper" },
            { rank: 7, label: "Rathma's Waking Touch: Minion Damage", kind: "set" }
          ]
        },
        {
          priority: 6,
          slot: "Chest Armor",
          name: "Aspect of Hardened Bones",
          rarity: "aspect",
          sourceKey: "Aspect of Hardened Bones",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Armor", kind: "stat" },
            { rank: 4, label: "Essence Regeneration", kind: "stat" },
            { rank: 5, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 6, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 7, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 8, label: "Maximum Life (Worldly Endurance)", kind: "temper" }
          ]
        },
        {
          priority: 7,
          slot: "Weapon (2H)",
          name: "Bloodless Scream",
          rarity: "mythic",
          sourceKey: "Bloodless Scream",
          priorities: [
            { rank: 1, label: "Weapon Damage", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Gem Strength in this Item", kind: "stat" },
            { rank: 6, label: "Amethyst (x32% Shadow Damage Multiplier)", kind: "gem" },
            { rank: 7, label: "Amethyst (x32% Shadow Damage Multiplier)", kind: "gem" },
            { rank: 8, label: "Critical Strike Chance (Worldly Destruction)", kind: "temper" }
          ]
        },
        {
          priority: 8,
          slot: "Ring 1",
          name: "Aspect of Gloom",
          rarity: "aspect",
          sourceKey: "Aspect of Gloom",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Chance", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 8, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" }
          ]
        },
        {
          priority: 9,
          slot: "Amulet",
          name: "Aspect of Reanimation",
          rarity: "aspect",
          sourceKey: "Aspect of Reanimation",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Exploiter's Aspect", kind: "aspect" },
            { rank: 7, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" },
            { rank: 8, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 9, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" }
          ]
        }
      ],
      talisman: [
        {
          priority: 1,
          slot: "Horadric Seal",
          name: "Legendary Horadric Seal",
          rarity: "legendary",
          sourceKey: "Legendary Horadric Seal",
          priorities: [
            { rank: 1, label: "Damage", kind: "stat" }
          ]
        },
        {
          priority: 2,
          slot: "Set Charm",
          name: "Phoba of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Set Charm",
          name: "Fer of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Set Charm",
          name: "Mlor of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Set Charm",
          name: "Linta of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 6,
          slot: "Set Charm",
          name: "Berú of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 7,
          slot: "Unique Charm",
          name: "Will of Rathma",
          rarity: "unique",
          sourceKey: "Will of Rathma",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        }
      ]
    },

    {
      id: "reapers-dual",
      name: "Rathma Shadow Reapers Dual Sets EndGame",
      shortName: "Dual Sets EndGame",
      element: "crimson",
      tier: "Dual Sets Endgame",
      isDefault: false,
      paragonTotals: { points: 361, str: 151, int: 774, dex: 433, will: 311 },
      summary: "Endgame Dual-Set setup putting Aspect of the Great Feast on Amulet, Reanimation on Ring 2, and running Hellfire Torch + Seal of the Diamond Mind + Pact of Bone charm.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "Deathgrip",
          rarity: "mythic",
          sourceKey: "Deathgrip",
          priorities: [
            { rank: 1, label: "Shadow Damage", kind: "stat" },
            { rank: 2, label: "Ranks to Skeleton Warrior", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 4, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 6, label: "Critical Strike Chance", kind: "stat" }
          ]
        },
        {
          priority: 2,
          slot: "Helm",
          name: "The Undercrown",
          rarity: "mythic",
          sourceKey: "The Undercrown",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Ranks to Minion Skills", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 6, label: "Lucky Hit Chance", kind: "stat" },
            { rank: 7, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 8, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" }
          ]
        },
        {
          priority: 3,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "mythic",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 7, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 8, label: "Essence Regeneration", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Boots",
          name: "Aspect of the Void",
          rarity: "aspect",
          sourceKey: "Aspect of the Void",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Ranks to Skeletal Warrior Mastery", kind: "stat" },
            { rank: 4, label: "Movement Speed", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Movement Speed (Natural Motion)", kind: "temper" },
            { rank: 7, label: "Rathma's Waking Touch: Minion Damage", kind: "set" }
          ]
        },
        {
          priority: 5,
          slot: "Chest Armor",
          name: "Aspect of Hardened Bones",
          rarity: "aspect",
          sourceKey: "Aspect of Hardened Bones",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Armor", kind: "stat" },
            { rank: 4, label: "Essence Regeneration", kind: "stat" },
            { rank: 5, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 6, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 7, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 8, label: "Maximum Life (Worldly Endurance)", kind: "temper" }
          ]
        },
        {
          priority: 6,
          slot: "Weapon (2H)",
          name: "Bloodless Scream",
          rarity: "mythic",
          sourceKey: "Bloodless Scream",
          priorities: [
            { rank: 1, label: "Weapon Damage", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Gem Strength in this Item", kind: "stat" },
            { rank: 6, label: "Amethyst (x32% Shadow Damage Multiplier)", kind: "gem" },
            { rank: 7, label: "Amethyst (x32% Shadow Damage Multiplier)", kind: "gem" },
            { rank: 8, label: "Critical Strike Chance (Worldly Destruction)", kind: "temper" }
          ]
        },
        {
          priority: 7,
          slot: "Amulet",
          name: "Aspect of the Great Feast",
          rarity: "aspect",
          sourceKey: "Aspect of the Great Feast",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Exploiter's Aspect", kind: "aspect" },
            { rank: 7, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" },
            { rank: 8, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 9, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" }
          ]
        },
        {
          priority: 8,
          slot: "Ring 1",
          name: "Aspect of Gloom",
          rarity: "aspect",
          sourceKey: "Aspect of Gloom",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Chance", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 7, label: "Lucky Hit: Up to 15% Restore Primary Resource (Worldly Stability)", kind: "temper" },
            { rank: 8, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" }
          ]
        },
        {
          priority: 9,
          slot: "Ring 2",
          name: "Aspect of Reanimation",
          rarity: "aspect",
          sourceKey: "Aspect of Reanimation",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 7, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 8, label: "Lucky Hit: Up to 15% Restore Primary Resource (Worldly Stability)", kind: "temper" }
          ]
        }
      ],
      talisman: [
        {
          priority: 1,
          slot: "Set Charm",
          name: "Phoba of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 2,
          slot: "Set Charm",
          name: "Mlor of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Unique Charm",
          name: "Pact of Bone",
          rarity: "unique",
          sourceKey: "Pact of Bone",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Set Charm",
          name: "Berú of the Black Shroud",
          rarity: "set",
          sourceKey: "Black Shroud Set",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Set Charm",
          name: "Linta of the Black Shroud",
          rarity: "set",
          sourceKey: "Black Shroud Set",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 6,
          slot: "Mythic Charm",
          name: "Hellfire Torch",
          rarity: "mythic",
          sourceKey: "Hellfire Torch",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" }
          ]
        },
        {
          priority: 7,
          slot: "Mythic Seal",
          name: "Seal of the Diamond Mind",
          rarity: "mythic",
          sourceKey: "Seal of the Diamond Mind",
          priorities: [
            { rank: 1, label: "Damage", kind: "stat" },
            { rank: 2, label: "Ranks to Skeleton Warrior", kind: "stat" },
            { rank: 3, label: "Ranks to Skeleton Mage", kind: "stat" }
          ]
        }
      ]
    }
  ],

  paragon: {
    overviewImage: "assets/reapers-paragon-overview.png",
    attachNote: "Physical grid order: Starter → Cult Leader → Bloodbath → Wither → Scent of Death. (Mobalytics' Leveling Path sidebar numbers Wither #3, Scent of Death #4, and Bloodbath #5. Basic spends 356 pts; Dual Sets EndGame spends 361 pts across the same 5 boards.)",
    boards: [
      {
        id: "starter",
        mobalyticsOrder: 1,
        attachOrder: 1,
        name: "Starter Board",
        rotation: "None (0×)",
        glyph: "Essence",
        legendaryNode: "—",
        entryGate: "South Start",
        exitGate: "North → Cult Leader",
        stats: { str: 25, int: 105, dex: 59, will: 64 },
        image: "assets/reapers-paragon-1-starter.png",
        pathNotes: [
          "Start at the South gate and path up through Prime, Grasp, Knowledge, and Resilience.",
          "Socket Essence in the glyph slot and max Dexterity/Int nodes inside the radius.",
          "Exit straight out the North gate into Cult Leader's South gate."
        ],
        nodes: [
          { num: 1, name: "Prime", type: "rare" },
          { num: 2, name: "Grasp", type: "rare" },
          { num: 3, name: "Knowledge", type: "rare" },
          { num: 4, name: "Resilience", type: "rare" },
          { num: 5, name: "Essence", type: "glyph" }
        ]
      },
      {
        id: "cult-leader",
        mobalyticsOrder: 2,
        attachOrder: 2,
        name: "Cult Leader",
        rotation: "1× Rotate",
        glyph: "Deadraiser",
        legendaryNode: "Cult Leader",
        entryGate: "South (from Starter)",
        exitGate: "East → Bloodbath",
        stats: { str: 15, int: 110, dex: 59, will: 64 },
        image: "assets/reapers-paragon-2-cult-leader.png",
        pathNotes: [
          "Enter from South gate (from Starter Board) and branch through Custody, Overlord, Puppeteer, and Infused Warrior/Caster.",
          "Take Cult Leader (Legendary) and Erudite at the upper-left, then fill Deadraiser glyph in the lower-right diamond.",
          "Exit via the East gate directly into Bloodbath's West gate."
        ],
        nodes: [
          { num: 6, name: "Custody", type: "rare" },
          { num: 7, name: "Overlord", type: "rare" },
          { num: 8, name: "Puppeteer", type: "rare" },
          { num: 9, name: "Infused Warrior", type: "rare" },
          { num: 10, name: "Infused Caster", type: "rare" },
          { num: 11, name: "Cult Leader", type: "legendary" },
          { num: 12, name: "Erudite", type: "rare" },
          { num: 13, name: "Deadraiser", type: "glyph" }
        ]
      },
      {
        id: "bloodbath",
        mobalyticsOrder: 5,
        attachOrder: 3,
        name: "Bloodbath",
        rotation: "1× Rotate",
        glyph: "Warrior",
        legendaryNode: "Bloodbath",
        entryGate: "West (from Cult Leader)",
        exitGate: "North → Wither",
        stats: { str: 10, int: 110, dex: 74, will: 54 },
        image: "assets/reapers-paragon-5-bloodbath.png",
        pathNotes: [
          "Physically attaches 3rd (East of Cult Leader), though Mobalytics numbers its Leveling Path nodes #30–#37.",
          "Socket Warrior in the upper-left diamond and grab Thick Hide, Bloodbath (Legendary), and Suffused Resilience.",
          "Sweep Remedy, Hardened, Powerhouse & Guarded Advance, then exit North into Wither's South gate."
        ],
        nodes: [
          { num: 30, name: "Thick Hide", type: "rare" },
          { num: 31, name: "Bloodbath", type: "legendary" },
          { num: 32, name: "Suffused Resilience", type: "rare" },
          { num: 33, name: "Warrior", type: "glyph" },
          { num: 34, name: "Remedy", type: "rare" },
          { num: 35, name: "Hardened", type: "rare" },
          { num: 36, name: "Powerhouse", type: "rare" },
          { num: 37, name: "Guarded Advance", type: "rare" }
        ]
      },
      {
        id: "wither",
        mobalyticsOrder: 3,
        attachOrder: 4,
        name: "Wither",
        rotation: "None (0×)",
        glyph: "Abyssal",
        legendaryNode: "Wither",
        entryGate: "South (from Bloodbath)",
        exitGate: "North → Scent of Death",
        stats: { str: 20, int: 110, dex: 49, will: 69 },
        image: "assets/reapers-paragon-3-wither.png",
        pathNotes: [
          "Physically attaches 4th (North of Bloodbath), while Mobalytics numbers its nodes #14–#21.",
          "Enter from South gate, grab Restorative, Wither (Legendary), and Shadow Rare clusters (Dragging/Lingering Shadows, Gnawing Darkness, Malediction, Gloom).",
          "Socket Abyssal in the upper-left diamond and exit North into Scent of Death's South gate."
        ],
        nodes: [
          { num: 14, name: "Restorative", type: "rare" },
          { num: 15, name: "Wither", type: "legendary" },
          { num: 16, name: "Dragging Shadows", type: "rare" },
          { num: 17, name: "Lingering Shadows", type: "rare" },
          { num: 18, name: "Gnawing Darkness", type: "rare" },
          { num: 19, name: "Malediction", type: "rare" },
          { num: 20, name: "Gloom", type: "rare" },
          { num: 21, name: "Abyssal", type: "glyph" }
        ]
      },
      {
        id: "scent-of-death",
        mobalyticsOrder: 4,
        attachOrder: 5,
        name: "Scent of Death",
        rotation: "None (0×)",
        glyph: "Darkness",
        legendaryNode: "Scent of Death",
        entryGate: "South (from Wither)",
        exitGate: "End of Chain",
        stats: { str: 15, int: 110, dex: 54, will: 69 },
        image: "assets/reapers-paragon-4-scent-of-death.png",
        pathNotes: [
          "Physically attaches 5th at the top of the 2×4 grid (North of Wither); Mobalytics numbers its nodes #22–#29.",
          "Enter from South gate, take Shrouded, Scent of Death (Legendary), Suffused Resilience, Deathbringer, Restorative, Seethe & Deathmarked.",
          "Finish by socketing Darkness in the upper diamond."
        ],
        nodes: [
          { num: 22, name: "Shrouded", type: "rare" },
          { num: 23, name: "Scent of Death", type: "legendary" },
          { num: 24, name: "Suffused Resilience", type: "rare" },
          { num: 25, name: "Deathbringer", type: "rare" },
          { num: 26, name: "Restorative", type: "rare" },
          { num: 27, name: "Seethe", type: "rare" },
          { num: 28, name: "Deathmarked", type: "rare" },
          { num: 29, name: "Darkness", type: "glyph" }
        ]
      }
    ]
  },

  quickRef: {
    skills: [
      { slot: "Primary 1", name: "Blight", rank: 1 },
      { slot: "Primary 2", name: "Skeleton Warrior", rank: 15 },
      { slot: "Secondary 1", name: "Skeleton Mage", rank: 15 },
      { slot: "Secondary 2", name: "Sever", rank: 1 },
      { slot: "Secondary 3", name: "Golem", rank: 10 },
      { slot: "Secondary 4", name: "Army of the Dead", rank: 15 }
    ],
    bookOfTheDead: [
      { type: "Skeletal Warriors", choice: "Reapers", detail: "+50%[x] damage and 15% chance to Stun for 1s." },
      { type: "Skeletal Mages", choice: "Shadow", detail: "Bolts grant you & Mages a 2.0% Max Life Barrier for 4s (up to 60%)." },
      { type: "Skeletal Golem", choice: "Iron (Sacrifice)", detail: "+15%[x] Critical Strike Damage (Golem deals 50%[x] less damage)." }
    ],
    mercenaries: [
      { role: "Hired Mercenary", name: "Aldkin", detail: "Haunt · Terrify · Field of Languish · Paranoia" },
      { role: "Reinforcement", name: "Raheir", detail: "Bastion — triggered on Golem" }
    ],
    setBonuses: [
      {
        name: "Rathma's Waking Touch",
        tiers: [
          "(2) +60%[x] Summoning damage · Minion direct hits cut Army of the Dead CD by 0.25s",
          "(3) 35% of damage taken is redirected to your Minions",
          "(5) +200%[x] Summoning damage · During Army of the Dead, Minions grow larger, gain +100%[x] Life & +25%[+] Attack Speed"
        ]
      },
      {
        name: "Peace of the Black Shroud",
        tiers: [
          "(2) Darkness Skills deal 90% of their damage as extra Corrupting/Frostbite DoT over 10s",
          "(3) Gain 30% Damage Reduction for 5s whenever you deal DoT",
          "(5) +200%[x] Shadow & Cold damage · Over-corrupted enemies are permanently Vulnerable, Weakened, Slowed 85%, take +50%[x] damage & Feared every 5s"
        ]
      }
    ],
    changelog: [
      "Dec 5, 2026: Changed Horadric Set bonuses to Peace of the Black Shroud on Ring 1 & Amulet for the 2pc DPS bonus on Basic.",
      "Nov 29, 2026: Added New Basic Reaper Build for Season 16."
    ]
  }
};
