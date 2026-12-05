window.BUILD_DATA = {
  meta: {
    title: "S16 Lazy Mages",
    subtitle: "Shadow & Cold Necromancer",
    author: "Bigdaddyden76",
    season: "Season 16",
    updated: "Dec 4, 2026",
    overviewNote: "Lazy Mages — do nothing and drink beer! Mobalytics S16 supersedes the older S15 YouTube video wherever gear or stats differ.",
    sources: {
      mobalytics: {
        label: "Mobalytics S16 Guide",
        url: "https://mobalytics.gg/diablo-4/builds/bigdaddyden76-lazy-mages"
      },
      youtube: {
        label: "S15 Video (Reference)",
        url: "https://www.youtube.com/watch?v=UkWmbHvzhEE"
      }
    }
  },

  sourcesCatalog: {
    "The Hand of Naz": {
      primary: "Echo of Varshan",
      alt: "Belial (Varshan pool) · Horadric Cube (5× Malignant Hearts)",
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
    "Pact of Bone": {
      primary: "Harbinger of Hatred",
      alt: "Horadric Cube (Abhorrent Hearts / White Ring Transmute)",
      kind: "boss",
      verifiedBy: "Mobalytics"
    },
    "Signet of Pelghain": {
      primary: "The Beast in the Ice",
      alt: "Horadric Cube (Distilled Fear pool / White Ring Transmute)",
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
      alt: "Also drops on random Legendaries · Pair w/ Exploiter's Aspect",
      kind: "codex",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of the Great Feast": {
      primary: "Drop / Obol Gamble Only",
      alt: "No Codex dungeon — Infernal Hordes, drops, or gamble Purveyor",
      kind: "drop",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of Frozen Memories": {
      primary: "Drop / Obol Gamble Only",
      alt: "No Codex dungeon — salvage Legendaries or gamble Purveyor",
      kind: "drop",
      verifiedBy: "D4 Codex DB"
    },
    "Aspect of Biting Cold": {
      primary: "Codex: Forgotten Depths (Dry Steppes)",
      alt: "Also drops on random Legendaries",
      kind: "codex",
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
    "Azurewrath": {
      primary: "Lair Bosses / Horadric Cube",
      alt: "Universal Unique Charm pool or Primordial Dust + Resin craft",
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
      id: "shadow-basic",
      name: "Shadow Mages Basic",
      shortName: "Shadow Basic",
      element: "shadow",
      tier: "Basic",
      isDefault: true,
      summary: "Default S16 Shadow Mage setup using Bloodless Scream, Pact of Bone, and full Rathma's Waking Touch charms.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "The Hand of Naz",
          rarity: "mythic",
          sourceKey: "The Hand of Naz",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage", kind: "stat" },
            { rank: 4, label: "Ranks to Skeleton Mage", kind: "stat" },
            { rank: 5, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 6, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" }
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
            { rank: 6, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 7, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" },
            { rank: 8, label: "Lucky Hit Chance", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "unique",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 7, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 8, label: "Ranks to Skeleton Mage", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Ring 2",
          name: "Pact of Bone",
          rarity: "unique",
          sourceKey: "Pact of Bone",
          priorities: [
            { rank: 1, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 2, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Lucky Hit: Up to 15% Restore Primary Resource (Worldly Stability)", kind: "temper" },
            { rank: 5, label: "Intelligence", kind: "stat" },
            { rank: 6, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 7, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" }
          ]
        },
        {
          priority: 5,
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
          priority: 6,
          slot: "Boots",
          name: "Aspect of the Void",
          rarity: "aspect",
          sourceKey: "Aspect of the Void",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Armor", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Movement Speed", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Movement Speed (Natural Motion)", kind: "temper" }
          ]
        },
        {
          priority: 7,
          slot: "Chest Armor",
          name: "Aspect of Hardened Bones",
          rarity: "aspect",
          sourceKey: "Aspect of Hardened Bones",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Essence Regeneration", kind: "stat" },
            { rank: 4, label: "Armor", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 8, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 9, label: "Maximum Life (Worldly Endurance)", kind: "temper" }
          ]
        },
        {
          priority: 8,
          slot: "Ring 1",
          name: "Aspect of Gloom",
          rarity: "aspect",
          sourceKey: "Aspect of Gloom",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 8, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" }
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
          name: "Fer of the Waking Touch",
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
          name: "Mlor of the Waking Touch",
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
          name: "Linta of the Waking Touch",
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
          name: "Berú of the Waking Touch",
          rarity: "set",
          sourceKey: "Waking Touch Set",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 6,
          slot: "Horadric Seal",
          name: "Legendary Horadric Seal",
          rarity: "legendary",
          sourceKey: "Legendary Horadric Seal",
          priorities: [
            { rank: 1, label: "All Stats", kind: "stat" }
          ]
        },
        {
          priority: 7,
          slot: "Unique Charm",
          name: "Will of Rathma",
          rarity: "unique",
          sourceKey: "Will of Rathma",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Impairment Reduction", kind: "stat" }
          ]
        }
      ]
    },

    {
      id: "shadow-dual",
      name: "Shadow Mages Dual Sets Endgame",
      shortName: "Shadow Dual Sets",
      element: "shadow",
      tier: "Dual Sets Endgame",
      isDefault: false,
      summary: "Endgame upgrade swapping Ring 2 to Aspect of the Great Feast while running both Waking Touch & Black Shroud sets plus Hellfire Torch and Seal of the Diamond Mind.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "The Hand of Naz",
          rarity: "mythic",
          sourceKey: "The Hand of Naz",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Shadow Damage", kind: "stat" },
            { rank: 4, label: "Ranks to Skeleton Mage", kind: "stat" },
            { rank: 5, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 6, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" }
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
            { rank: 6, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 7, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" },
            { rank: 8, label: "Lucky Hit Chance", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "unique",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 7, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 8, label: "Ranks to Skeleton Mage", kind: "stat" }
          ]
        },
        {
          priority: 4,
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
          priority: 5,
          slot: "Boots",
          name: "Aspect of the Void",
          rarity: "aspect",
          sourceKey: "Aspect of the Void",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Armor", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Movement Speed", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Movement Speed (Natural Motion)", kind: "temper" }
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
            { rank: 3, label: "Essence Regeneration", kind: "stat" },
            { rank: 4, label: "Armor", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 8, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 9, label: "Maximum Life (Worldly Endurance)", kind: "temper" }
          ]
        },
        {
          priority: 7,
          slot: "Ring 1",
          name: "Aspect of Gloom",
          rarity: "aspect",
          sourceKey: "Aspect of Gloom",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Shadow Damage", kind: "stat" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 8, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" }
          ]
        },
        {
          priority: 8,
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
        },
        {
          priority: 9,
          slot: "Ring 2",
          name: "Aspect of the Great Feast",
          rarity: "aspect",
          sourceKey: "Aspect of the Great Feast",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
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
          name: "Fer of the Waking Touch",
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
          name: "Linta of the Waking Touch",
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
          name: "Phoba of the Black Shroud",
          rarity: "set",
          sourceKey: "Black Shroud Set",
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
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Mythic Seal",
          name: "Seal of the Diamond Mind",
          rarity: "mythic",
          sourceKey: "Seal of the Diamond Mind",
          priorities: [
            { rank: 1, label: "All Stats", kind: "stat" }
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
          slot: "Unique Charm",
          name: "Pact of Bone",
          rarity: "unique",
          sourceKey: "Pact of Bone",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Impairment Reduction", kind: "stat" }
          ]
        }
      ]
    },

    {
      id: "cold-basic",
      name: "Cold Mages Basic",
      shortName: "Cold Basic",
      element: "cold",
      tier: "Basic",
      isDefault: false,
      summary: "Cold Mage setup swapping Shadow multipliers for Sapphires, Aspect of Frozen Memories, Signet of Pelghain, Aspect of Biting Cold, and Azurewrath charm.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "The Hand of Naz",
          rarity: "mythic",
          sourceKey: "The Hand of Naz",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Ranks to Skeleton Mage", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 6, label: "Cold Damage", kind: "stat" }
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
            { rank: 4, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 5, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 6, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 7, label: "Lucky Hit Chance", kind: "stat" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "unique",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Shadow Damage", kind: "stat" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 7, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 8, label: "Ranks to Skeleton Mage", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Ring 1",
          name: "Aspect of Frozen Memories",
          rarity: "aspect",
          sourceKey: "Aspect of Frozen Memories",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Cold Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Ring 2",
          name: "Signet of Pelghain",
          rarity: "unique",
          sourceKey: "Signet of Pelghain",
          priorities: [
            { rank: 1, label: "All Damage Multiplier", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Intelligence", kind: "stat" },
            { rank: 5, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "Lucky Hit: Up to 15% Restore Primary Resource (Worldly Stability)", kind: "temper" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 6,
          slot: "Boots",
          name: "Aspect of Biting Cold",
          rarity: "aspect",
          sourceKey: "Aspect of Biting Cold",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Movement Speed", kind: "stat" },
            { rank: 4, label: "Movement Speed (Natural Motion)", kind: "temper" },
            { rank: 5, label: "Essence Regeneration", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 7,
          slot: "Chest Armor",
          name: "Aspect of Hardened Bones",
          rarity: "aspect",
          sourceKey: "Aspect of Hardened Bones",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Essence Regeneration", kind: "stat" },
            { rank: 4, label: "Armor", kind: "stat" },
            { rank: 5, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 6, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 7, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 8, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" },
            { rank: 9, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 8,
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
            { rank: 6, label: "Sapphire (x32% Cold Damage Multiplier)", kind: "gem" },
            { rank: 7, label: "Sapphire (x32% Cold Damage Multiplier)", kind: "gem" },
            { rank: 8, label: "Critical Strike Chance (Worldly Destruction)", kind: "temper" }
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
            { rank: 2, label: "Cold Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Exploiter's Aspect", kind: "aspect" },
            { rank: 6, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" },
            { rank: 7, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 8, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 9, label: "Cold Damage", kind: "stat" }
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
            { rank: 1, label: "All Stats", kind: "stat" }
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
          name: "Azurewrath",
          rarity: "unique",
          sourceKey: "Azurewrath",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        }
      ]
    },

    {
      id: "cold-dual",
      name: "Cold Mages Dual Set End-Game",
      shortName: "Cold Dual Sets",
      element: "cold",
      tier: "Dual Sets Endgame",
      isDefault: false,
      summary: "Endgame Cold Mage setup putting Aspect of the Great Feast on Ring 2 and moving Signet of Pelghain into the dual-set Talisman with Hellfire Torch & Diamond Mind.",
      gear: [
        {
          priority: 1,
          slot: "Gloves",
          name: "The Hand of Naz",
          rarity: "mythic",
          sourceKey: "The Hand of Naz",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Ranks to Skeleton Mage", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 6, label: "Cold Damage", kind: "stat" }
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
            { rank: 4, label: "Nagu — Maintain ≥1 Summon for 5s (Offering)", kind: "rune" },
            { rank: 5, label: "Que — Invoke Earthen Bulwark for 3s (Barrier)", kind: "rune" },
            { rank: 6, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 7, label: "Lucky Hit Chance", kind: "stat" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 3,
          slot: "Pants",
          name: "Blood Moon Breeches",
          rarity: "unique",
          sourceKey: "Blood Moon Breeches",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Maximum Life", kind: "stat" },
            { rank: 4, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 5, label: "Topaz (+150 Intelligence)", kind: "gem" },
            { rank: 6, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 7, label: "Ranks to Skeleton Mage", kind: "stat" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 4,
          slot: "Ring 1",
          name: "Aspect of Frozen Memories",
          rarity: "aspect",
          sourceKey: "Aspect of Frozen Memories",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Cold Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 5,
          slot: "Boots",
          name: "Aspect of Biting Cold",
          rarity: "aspect",
          sourceKey: "Aspect of Biting Cold",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Maximum Life", kind: "stat" },
            { rank: 3, label: "Movement Speed", kind: "stat" },
            { rank: 4, label: "Movement Speed (Natural Motion)", kind: "temper" },
            { rank: 5, label: "Essence Regeneration", kind: "stat" },
            { rank: 6, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 7, label: "Cold Damage", kind: "stat" }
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
            { rank: 3, label: "Essence Regeneration", kind: "stat" },
            { rank: 4, label: "Armor", kind: "stat" },
            { rank: 5, label: "Rathma's Waking Touch: Minion Damage", kind: "set" },
            { rank: 6, label: "Maximum Life (Worldly Endurance)", kind: "temper" },
            { rank: 7, label: "Neo — Avoid health damage in combat (2s)", kind: "rune" },
            { rank: 8, label: "Ceh — Summon Spirit Wolf Companion (8s)", kind: "rune" },
            { rank: 9, label: "Cold Damage", kind: "stat" }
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
            { rank: 6, label: "Sapphire (x32% Cold Damage Multiplier)", kind: "gem" },
            { rank: 7, label: "Sapphire (x32% Cold Damage Multiplier)", kind: "gem" },
            { rank: 8, label: "Critical Strike Chance (Worldly Destruction)", kind: "temper" }
          ]
        },
        {
          priority: 8,
          slot: "Amulet",
          name: "Aspect of Reanimation",
          rarity: "aspect",
          sourceKey: "Aspect of Reanimation",
          priorities: [
            { rank: 1, label: "Intelligence", kind: "stat" },
            { rank: 2, label: "Cold Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Shadow Damage Multiplier", kind: "stat" },
            { rank: 5, label: "Exploiter's Aspect", kind: "aspect" },
            { rank: 6, label: "+1 Set Count to Peace of the Black Shroud", kind: "set" },
            { rank: 7, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 8, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 9, label: "Cold Damage", kind: "stat" }
          ]
        },
        {
          priority: 9,
          slot: "Ring 2",
          name: "Aspect of the Great Feast",
          rarity: "aspect",
          sourceKey: "Aspect of the Great Feast",
          priorities: [
            { rank: 1, label: "Critical Strike Chance", kind: "stat" },
            { rank: 2, label: "Critical Strike Damage Multiplier", kind: "stat" },
            { rank: 3, label: "Cold Damage Multiplier", kind: "stat" },
            { rank: 4, label: "Vulnerable Damage Multiplier", kind: "stat" },
            { rank: 5, label: "+1 Set Count to Rathma's Waking Touch", kind: "set" },
            { rank: 6, label: "Diamond (+625 Resistance to All Elements)", kind: "gem" },
            { rank: 7, label: "Critical Strike Damage (Worldly Finesse)", kind: "temper" },
            { rank: 8, label: "Cold Damage", kind: "stat" }
          ]
        }
      ],
      talisman: [
        {
          priority: 1,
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
          priority: 2,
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
          priority: 3,
          slot: "Mythic Seal",
          name: "Seal of the Diamond Mind",
          rarity: "mythic",
          sourceKey: "Seal of the Diamond Mind",
          priorities: [
            { rank: 1, label: "All Stats", kind: "stat" }
          ]
        },
        {
          priority: 4,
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
          priority: 5,
          slot: "Set Charm",
          name: "Phoba of the Black Shroud",
          rarity: "set",
          sourceKey: "Black Shroud Set",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 6,
          slot: "Set Charm",
          name: "Berú of the Black Shroud",
          rarity: "set",
          sourceKey: "Black Shroud Set",
          priorities: [
            { rank: 1, label: "Ranks to Darkness Skills", kind: "stat" },
            { rank: 2, label: "Lucky Hit: Chance to Freeze", kind: "stat" }
          ]
        },
        {
          priority: 7,
          slot: "Unique Charm",
          name: "Signet of Pelghain",
          rarity: "unique",
          sourceKey: "Signet of Pelghain",
          priorities: [
            { rank: 1, label: "Lucky Hit: Chance to Freeze", kind: "stat" },
            { rank: 2, label: "Ranks to Darkness Skills", kind: "stat" }
          ]
        }
      ]
    }
  ],

  paragon: {
    totals: {
      points: 352,
      str: 141,
      int: 834,
      dex: 366,
      will: 319
    },
    overviewImage: "assets/paragon-overview.png",
    attachNote: "Physical grid order: Starter → Cult Leader → Wither → Bloodbath → Scent of Death. (Mobalytics' Leveling Path sidebar numbers Scent of Death #4 and Bloodbath #5.)",
    boards: [
      {
        id: "starter",
        mobalyticsOrder: 1,
        attachOrder: 1,
        name: "Starter Board",
        rotation: "None (0×)",
        glyph: "Abyssal",
        legendaryNode: "—",
        entryGate: "South Start",
        exitGate: "North → Cult Leader",
        stats: { str: 25, int: 105, dex: 59, will: 64 },
        image: "assets/paragon-1-starter.png",
        pathNotes: [
          "Path straight up the center from the South start gate to Resilience (left) and Prime (right).",
          "Socket Abyssal and grab Int/Dex/Will nodes in radius including Knowledge & Grasp.",
          "Exit directly out the North gate into Cult Leader's South gate."
        ],
        nodes: [
          { num: 1, name: "Resilience", type: "rare" },
          { num: 2, name: "Knowledge", type: "rare" },
          { num: 3, name: "Grasp", type: "rare" },
          { num: 4, name: "Prime", type: "rare" },
          { num: 5, name: "Abyssal", type: "glyph" }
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
        exitGate: "East → Wither",
        stats: { str: 15, int: 110, dex: 59, will: 64 },
        image: "assets/paragon-2-cult-leader.png",
        pathNotes: [
          "Enter from South gate; grab Skeleton Mage nodes before Warrior nodes (100% minion attack speed caps Cult Leader scaling).",
          "Branch up-left through Custody, Overlord & Puppeteer to Cult Leader (Legendary).",
          "Socket Deadraiser in the lower-right diamond, fill Int/Dex/Will nodes (Erudite, Infused Caster/Warrior), and exit East into Wither."
        ],
        nodes: [
          { num: 6, name: "Custody", type: "rare" },
          { num: 7, name: "Overlord", type: "rare" },
          { num: 8, name: "Puppeteer", type: "rare" },
          { num: 9, name: "Infused Caster", type: "rare" },
          { num: 10, name: "Cult Leader", type: "legendary" },
          { num: 11, name: "Erudite", type: "rare" },
          { num: 12, name: "Infused Warrior", type: "rare" },
          { num: 13, name: "Deadraiser", type: "glyph" }
        ]
      },
      {
        id: "wither",
        mobalyticsOrder: 3,
        attachOrder: 3,
        name: "Wither",
        rotation: "1× Rotate",
        glyph: "Mage",
        legendaryNode: "Wither",
        entryGate: "West (from Cult Leader)",
        exitGate: "South → Bloodbath",
        stats: { str: 20, int: 110, dex: 49, will: 69 },
        image: "assets/paragon-3-wither.png",
        pathNotes: [
          "Enter from West gate and climb up-right into the Mage glyph socket.",
          "Fill Int/Will nodes in Mage radius (Gnawing Darkness, Malediction, Gloom, Dragging Shadows).",
          "Branch down-left to Wither (Legendary) & Restorative, then exit South into Bloodbath's North gate."
        ],
        nodes: [
          { num: 14, name: "Restorative", type: "rare" },
          { num: 15, name: "Wither", type: "legendary" },
          { num: 16, name: "Dragging Shadows", type: "rare" },
          { num: 17, name: "Gloom", type: "rare" },
          { num: 18, name: "Gnawing Darkness", type: "rare" },
          { num: 19, name: "Malediction", type: "rare" },
          { num: 20, name: "Mage", type: "glyph" }
        ]
      },
      {
        id: "bloodbath",
        mobalyticsOrder: 5,
        attachOrder: 4,
        name: "Bloodbath",
        rotation: "2× Rotate",
        glyph: "Essence",
        legendaryNode: "Bloodbath",
        entryGate: "North (from Wither)",
        exitGate: "South → Scent of Death",
        stats: { str: 10, int: 110, dex: 74, will: 54 },
        image: "assets/paragon-5-bloodbath.png",
        pathNotes: [
          "Physically attaches 4th (South of Wither), though Mobalytics numbers its nodes #29–#36.",
          "Branch into the Essence glyph socket (upper-right) and max out every Dexterity node in radius for Crit Strike Damage.",
          "Loop through Bloodbath (Legendary) & defensive Rare clusters, then exit South into Scent of Death."
        ],
        nodes: [
          { num: 29, name: "Thick Hide", type: "rare" },
          { num: 30, name: "Remedy", type: "rare" },
          { num: 31, name: "Essence", type: "glyph" },
          { num: 32, name: "Hardened", type: "rare" },
          { num: 33, name: "Powerhouse", type: "rare" },
          { num: 34, name: "Guarded Advance", type: "rare" },
          { num: 35, name: "Suffused Resilience", type: "rare" },
          { num: 36, name: "Bloodbath", type: "legendary" }
        ]
      },
      {
        id: "scent-of-death",
        mobalyticsOrder: 4,
        attachOrder: 5,
        name: "Scent of Death",
        rotation: "2× Rotate",
        glyph: "Darkness",
        legendaryNode: "Scent of Death",
        entryGate: "North (from Bloodbath)",
        exitGate: "End of Chain",
        stats: { str: 15, int: 110, dex: 54, will: 69 },
        image: "assets/paragon-4-scent-of-death.png",
        pathNotes: [
          "Physically attaches 5th (South of Bloodbath); Mobalytics numbers its nodes #21–#28.",
          "Note: Scent of Death's South gate points down at the bottom of the 2×3 layout; you enter from Bloodbath at the North gate.",
          "Grab Scent of Death (Legendary) + Suffused Resilience, sweep the middle Rare cluster, and finish in Darkness glyph."
        ],
        nodes: [
          { num: 21, name: "Suffused Resilience", type: "rare" },
          { num: 22, name: "Scent of Death", type: "legendary" },
          { num: 23, name: "Shrouded", type: "rare" },
          { num: 24, name: "Restorative", type: "rare" },
          { num: 25, name: "Deathbringer", type: "rare" },
          { num: 26, name: "Deathmarked", type: "rare" },
          { num: 27, name: "Seethe", type: "rare" },
          { num: 28, name: "Darkness", type: "glyph" }
        ]
      }
    ]
  },

  quickRef: {
    skills: [
      { slot: "Primary 1", name: "Sever", rank: 1 },
      { slot: "Primary 2", name: "Skeleton Warrior", rank: 15 },
      { slot: "Secondary 1", name: "Skeleton Mage", rank: 15 },
      { slot: "Secondary 2", name: "Blight", rank: 1 },
      { slot: "Secondary 3", name: "Golem", rank: 10 },
      { slot: "Secondary 4", name: "Army of the Dead", rank: 15 }
    ],
    primeEvilPowers: [
      { name: "Ice of Excidium", note: "Equipped on all 4 S16 variants" },
      { name: "Baal's Splinter of Destruction", note: "Equipped on all 4 S16 variants" }
    ],
    creatorTips: [
      "Dual Sets Endgame variants pair 2× Waking Touch charms + 2× Black Shroud charms with Hellfire Torch (+1 Black Shroud) and Seal of the Diamond Mind.",
      "On Cult Leader, prioritize Skeleton Mage nodes first; hitting 100% minion attack speed caps Cult Leader scaling.",
      "On Bloodbath, allocate every Dexterity node inside the Essence glyph radius.",
      "Cold variants swap Weapon gems to Sapphire (x32% Cold Damage Multiplier ×2), Ring 1 to Frozen Memories, Boots to Biting Cold, and move Nagu+Que to Helm / Neo+Ceh to Chest."
    ],
    s15VideoNotes: {
      title: "S15 YouTube Video Differences (Reference Only)",
      summary: "The Oct 17, 2026 YouTube video covers an older Season 15 Singularity setup using Insight (2H Scythe), Banished Lord's Talisman, Stealth chest, and Blood Mad Idol. Mobalytics S16 replaces those with Bloodless Scream, Aspect of Reanimation, Hardened Bones, and updated Talisman sets, while keeping the same 5 Paragon boards.",
      bookOfTheDead: "Video notes: Shadow Reapers (Warriors), Barrier upgrade (Mages for pushing), Sacrificed Golem (Crit Strike Damage).",
      mercenaries: "Video notes: Aldkin (Haunt / Exhaustion / Field of Languish 20% DR / Condemn) + Raheir reinforcement (Bastion on Golem button for 90% DR barrier)."
    }
  }
};
