const SOURCE = {
    PHB: {id: "PHB", title: "Player’s Handbook"},
    DMG: {id: "DMG", title: "Dungeon Master Guide"},
    DMGR1: {id: "DMGR1", title: "Campaign Sourcebook and Catacomb Guide"},
    AEG: {id: "AEG", title: "Arms and Equipment Guide"},
    FIGHTERS_HANDBOOK: {id: "Complete Fighters Handbook", title:"The Complete Fighter’s Handbook"},
    PRIESTS_HANDBOOK: {id: "Complete Priests Handbook", title: "The Complete Priest’s Handbook"},
    WIZARDS_HANDBOOK: {id: "Complete Wizards Handbook", title:"The Complete Wizard’s Handbook"},
    PSIONICS_HANDBOOK: {id: "Complete Psionics Handbook", title:"The Complete Psionics Handbook"},
    PALADINS_HANDBOOK: {id: "Complete Paladins Handbook", title:"The Complete Paladin’s Handbook"},
    DRUIDS_HANDBOOK: {id: "Complete Druids Handbook", title:"The Complete Druid’s Handbook"},
    NECROMANCERS_HANDBOOK: {id: "Complete Book of Necromancers", title:"The Complete Book of Necromancers"},
    THE_WILL_AND_THE_WAY: {id: "The Will and the Way", title:"The Will and the Way"},
    COMBAT_AND_TACTICS: {id: "Combat and Tactics", title:"PLAYER’S OPTION: Combat & Tactics"},
    SPELLS_AND_MAGIC: {id: "Spells and Magic", title:"PLAYER’S OPTION: Spells & Magic"},
    SAGE_ADVICE: {id: "Sage Advice", title: "Dragon Magazine: Sage Advice"},
    HIGH_LEVEL_CAMPAIGNS: {id: "DMGR High-Level Campaigns", title: "Dungeon Master Option: High-Level Campaign"},
    WIZARD_SPELL_COMPENDIUM: {id: 'WSC', title: "Wizard’s Spell Compendium"},
    PRIEST_SPELL_COMPENDIUM: {id: 'PSC', title: "Priest’s Spell Compendium"},
    SHARED_SPELLS: {id: 'Shared spell'}
}

const SAGE_ADVICE = {
    ISSUE_158: {id: "Sage Advice #158", title: "Dragon Magazine #158: Sage Advice"}, // June 1990
    ISSUE_224: {id: "Sage Advice #224", title: "Dragon Magazine #224: Sage Advice"}, // December 1990
}

const GAME_SYSTEM = {
    FIRST_EDITION: {id: '1E'},
    SECOND_EDITION: {id: '2E'},
}

const ATTRIBUTE = {
    SPELL: {id: 'Spell'},
    PSIONICS: {id: 'Psionics', title: 'Psionics (incomplete)'},
    CLASS: {id: 'Class'},
    RACE: {id: 'Race', title: 'Race (incomplete)'},
    WEAPON: {id: 'Weapon', title:'Weapon (incomplete)'},
    DUAL_CLASS_IN_GROUP: {id: 'Dual-class within group', title: 'Dual-class in the same group'},

    ELVEN_RESISTANCE: {id: "Elven resistance", title: "Elven resistance to Sleep and Charm"},
    GNOME_BASTARD_SWORD: {id: "Gnome Bastard sword", title: "Gnomes with Bastard sword"},
    RANGED_IN_MELEE: {id: "Ranged in melee", title: "Ranged weapons in melee combat"},
    TWO_WEAPONS_STRENGTH: {id: "Two weapons Strength", title: 'Two weapons and Strength bonus'},
    RECEIVE_CHARGE: {id: "Receive charge", title: "Receive charge and double damage"},
    BOWS_AND_STRENGTH: {id: "Bows and Strength", title: "Bows and Strength bonus"},
    WIZARD_ELVEN_CHAIN: {id: 'Wizard in Elven chain mail'},
    WIZARD_ARMOR: {id: 'Wizard in metal armor'},
    PALADIN_HOLY_SWORD: {id:'Paladin with Holy sword'},
    INTELLIGENCE_VS_ILLUSIONS: {id: "Int vs illusion", title: "High Intelligence illusion immunity"},
    D30: {id: "d30", title: "What comes after a d20?"},
    SCROLL: {id: "Scroll", title: "Scroll rules and limitations"},
    MAGIC_ITEM_SIZE: {id: "Magic item size", title: "Who fit magic items?"}, //add note from DMG that boots fit their wearer
    PANTHEON: {id: "Pantheon", title: "Pantheon of the Month"},
    MONSTER_ABILITY_SCORES: {id: "Monster Ability Scores"},
    NAT1_SAVING_THROW: {id: "Nat1 save", title: "Nat 1 Saving Throw always fails"},

    DISPEL_MAGIC: {id: 'Dispel Magic'},
    TURN_UNDEAD: {id: 'Turn Undead'},
    INVISIBILITY: {id: 'Invisibility'},
    IDENTIFY: {id: 'Identify', title: 'Identifying magic items'},
    CHARM: {id: 'Charm'},
    BLINDNESS: {id: 'Blindness', title: 'Blindness/Darkness'},
    DEAFNESS: {id: 'Deafness'},
    SILENCE: {id: 'Silence'},
    STONESKIN: {id: "Stoneskin"},
    DOT: {id: "Continuing Damage"},
    MAGICAL_AGING: {id: "Magical aging"},
    TOUCH_SPELLS: {id: "Touch spells", title: "Touch attack"},
    SPELL_ATTACK_ROLL: {id: "Spells with Attack Rolls"},

    MORNING_STAR: {id: "Morningstar", title: "What is a morning star?"},
    PRONOUNCE_DROW: {id: 'Pronounce drow', title: 'How to pronouncing "drow"'},
    PRONOUNCE_FLIND: {id: 'Pronounce flind', title: 'How to pronouncing "flind"'},
    APRIL_FOOLS: {id: 'April Fools'},
};

const CURRENCY = {
    CP: {id: 'cp', name: 'Copper pieces'},
    SP: {id: 'sp', name: 'Silver pieces'},
    EP: {id: 'ep', name: 'Electrum pieces'},
    GP: {id: 'gp', name: 'Gold pieces'},
    PP: {id: 'pp', name: 'Platinum pieces'},
};

const SIZE = {
    T: {id: 'T', name: 'Tiny'},
    S: {id: 'S', name: 'Small'},
    M: {id: 'M', name: 'Medium'},
    L: {id: 'L', name: 'Large'},
    H: {id: 'H', name: 'Huge'},
    G: {id: 'G', name: 'Gargantuan'},
};

const WEAPON_TYPE = {
    B: {id: 'B', name: 'Bludgeoning'},
    P: {id: 'P', name: 'Piercing'},
    S: {id: 'S', name: 'Slashing'},
};

const HANDEDNESS = {
    ONE_HANDED: {id: '1H', name: 'One-handed'},
    TWO_HANDED: {id: '2H', name: 'Two-handed'},
    BY_SIZE: {id: "By size", name: 'By size'},
    LANCE: {id: 'Lance', name: 'Lance'},
}

const ATTACK_MODE = {
    ONE_HANDED: {id: '1H', name: 'One-handed'},
    TWO_HANDED: {id: '2H', name: 'Two-handed'},
    TWO_HANDED_SPECIALIZATION: {id: '2H-spec', name: 'Two-Hander Style Specialization'},
    MOUNTED_CHARGE: {id: 'mounted-charge', name: 'Used from back of charging mount'},
    RECEIVE_CHARGE: {id: 'receive-charge', name: 'Set to receive a charge'},
    RECEIVE_CHARGE_L: {id: 'receive-charge-large', name: 'Set to receive a charge vs. L'},
    SPIKE_THRUST: {id: 'spike-thrust', name: 'Spike thrust'},
    METAL_GAUNTLET_PUNCH: {id: 'iron-gauntlet', name: 'Metal gauntlet punch'},
}

const STRENGTH_BONUS = {
    FULL: "Full",
    LIMITED: "Limited",
    BOW: "Bow",
    NONE: "None",
}

module.exports = {
    SOURCE,
    SAGE_ADVICE,
    GAME_SYSTEM,
    ATTRIBUTE,
    CURRENCY,
    SIZE,
    WEAPON_TYPE,
    HANDEDNESS,
    ATTACK_MODE,
    STRENGTH_BONUS,
};