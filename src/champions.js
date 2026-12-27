// 60 Pro-Meta League of Legends Champions with Role Flex, Damage Profile, Macro Ratings, Synergies, and Counters.
// Ratings are 1-10 coaching heuristics for deterministic comp evaluation (early, engage, scaling, poke, frontline).

export const ROLES = ["Top", "Jungle", "Mid", "Bot", "Support"];

export const CHAMPIONS = [
  // TOP (12 primary + flexes)
  { id: "ksante", name: "K'Sante", roles: ["Top"], damage: "AD", tier: "S", early: 6, engage: 8, scaling: 8, poke: 2, frontline: 10, tags: ["tank", "anti-dive", "side"], synergies: ["azir", "jinx", "orianna"], counters: ["rumble", "gwen", "camille"] },
  { id: "rumble", name: "Rumble", roles: ["Top", "Mid"], damage: "AP", tier: "S", early: 9, engage: 7, scaling: 7, poke: 7, frontline: 4, tags: ["ap-top", "objective", "flex"], synergies: ["jarvaniv", "maokai", "vi", "rell"], counters: ["ksante", "gnar", "renekton"] },
  { id: "renekton", name: "Renekton", roles: ["Top"], damage: "AD", tier: "A", early: 9, engage: 7, scaling: 5, poke: 2, frontline: 7, tags: ["skirmish", "dive", "lane-bully"], synergies: ["nidalee", "taliyah", "sejuani", "elise"], counters: ["jax", "camille", "ambessa"] },
  { id: "jax", name: "Jax", roles: ["Top"], damage: "Mixed", tier: "S", early: 6, engage: 7, scaling: 10, poke: 1, frontline: 7, tags: ["split", "carry", "flank"], synergies: ["orianna", "lulu", "galio"], counters: ["camille", "irelia", "kaisa"] },
  { id: "gnar", name: "Gnar", roles: ["Top"], damage: "AD", tier: "A", early: 7, engage: 9, scaling: 8, poke: 5, frontline: 7, tags: ["teamfight", "side", "blind"], synergies: ["orianna", "missfortune", "neeko"], counters: ["ornn", "sion", "ksante"] },
  { id: "ambessa", name: "Ambessa", roles: ["Top", "Mid"], damage: "AD", tier: "S", early: 7, engage: 8, scaling: 9, poke: 3, frontline: 6, tags: ["dive", "flex", "carry"], synergies: ["galio", "orianna", "sejuani"], counters: ["jhin", "varus", "jayce"] },
  { id: "aurora", name: "Aurora", roles: ["Top", "Mid"], damage: "AP", tier: "S", early: 8, engage: 8, scaling: 8, poke: 7, frontline: 3, tags: ["flex", "teamfight", "ap-top"], synergies: ["jarvaniv", "vi", "rell", "wukong"], counters: ["ksante", "ornn", "udyr"] },
  { id: "gwen", name: "Gwen", roles: ["Top"], damage: "AP", tier: "A", early: 5, engage: 4, scaling: 10, poke: 2, frontline: 5, tags: ["tank-shred", "split", "ap-top"], synergies: ["sejuani", "maokai", "nautilus"], counters: ["ksante", "ornn", "sion", "skarn"] },
  { id: "ornn", name: "Ornn", roles: ["Top"], damage: "Mixed", tier: "A", early: 5, engage: 10, scaling: 9, poke: 3, frontline: 10, tags: ["tank", "engage", "scaling"], synergies: ["jinx", "aphelios", "azir", "kaisa"], counters: ["jayce", "ezreal", "corki"] },
  { id: "jayce", name: "Jayce", roles: ["Top", "Mid"], damage: "AD", tier: "A", early: 9, engage: 3, scaling: 6, poke: 10, frontline: 2, tags: ["poke", "flex", "lane-bully"], synergies: ["nidalee", "maokai", "varus", "karma"], counters: ["gnar", "rumble", "gwen"] },
  { id: "camille", name: "Camille", roles: ["Top"], damage: "AD", tier: "A", early: 6, engage: 8, scaling: 9, poke: 2, frontline: 6, tags: ["pick", "split", "dive"], synergies: ["galio", "taliyah", "ahri"], counters: ["jinx", "varus", "zeri"] },
  { id: "sion", name: "Sion", roles: ["Top"], damage: "AD", tier: "B", early: 5, engage: 8, scaling: 8, poke: 3, frontline: 10, tags: ["tank", "weakside", "engage"], synergies: ["jinx", "azir", "corki"], counters: ["jayce", "ezreal", "caitlyn"] },

  // JUNGLE (12 primary + flexes)
  { id: "vi", name: "Vi", roles: ["Jungle"], damage: "AD", tier: "S", early: 7, engage: 10, scaling: 6, poke: 1, frontline: 7, tags: ["lockdown", "dive", "pick"], synergies: ["ahri", "orianna", "taliyah", "kaisa", "aurora"], counters: ["zeri", "jinx", "smolder", "azir"] },
  { id: "sejuani", name: "Sejuani", roles: ["Jungle"], damage: "AP", tier: "S", early: 6, engage: 9, scaling: 7, poke: 2, frontline: 10, tags: ["tank", "engage", "melee-synergy"], synergies: ["yone", "renekton", "jax", "sylas", "ambessa"], counters: ["nidalee", "kindred", "graves"] },
  { id: "maokai", name: "Maokai", roles: ["Jungle", "Support"], damage: "AP", tier: "S", early: 6, engage: 9, scaling: 8, poke: 6, frontline: 9, tags: ["objective", "vision", "flex", "tank"], synergies: ["jayce", "varus", "rumble", "corki"], counters: ["lee", "nidalee", "viego"] },
  { id: "skarner", name: "Skarner", roles: ["Jungle", "Top"], damage: "AD", tier: "S", early: 7, engage: 10, scaling: 8, poke: 3, frontline: 10, tags: ["tank", "pick", "flex", "engage"], synergies: ["orianna", "viktor", "jinx", "varus"], counters: ["jhin", "missfortune", "orianna"] },
  { id: "wukong", name: "Wukong", roles: ["Jungle"], damage: "AD", tier: "S", early: 7, engage: 9, scaling: 7, poke: 1, frontline: 7, tags: ["teamfight", "skirmish", "dive"], synergies: ["orianna", "ahri", "aurora", "rumble"], counters: ["viego", "xin", "nidalee"] },
  { id: "xin", name: "Xin Zhao", roles: ["Jungle"], damage: "AD", tier: "A", early: 9, engage: 8, scaling: 5, poke: 2, frontline: 7, tags: ["skirmish", "early-tempo", "dive"], synergies: ["ahri", "orianna", "taliyah", "renata"], counters: ["nidalee", "zyra", "lillia"] },
  { id: "viego", name: "Viego", roles: ["Jungle"], damage: "AD", tier: "A", early: 7, engage: 6, scaling: 8, poke: 2, frontline: 5, tags: ["reset", "carry", "skirmish"], synergies: ["nautilus", "rell", "lissandra", "galio"], counters: ["sejuani", "maokai", "ivern"] },
  { id: "nidalee", name: "Nidalee", roles: ["Jungle"], damage: "AP", tier: "A", early: 10, engage: 2, scaling: 5, poke: 9, frontline: 1, tags: ["ap-jungle", "tempo", "poke"], synergies: ["renekton", "jayce", "taliyah", "caitlyn"], counters: ["sejuani", "maokai", "amumu"] },
  { id: "zyra", name: "Zyra", roles: ["Jungle", "Support"], damage: "AP", tier: "A", early: 8, engage: 5, scaling: 7, poke: 9, frontline: 1, tags: ["ap-jungle", "fast-clear", "zone"], synergies: ["jhin", "varus", "caitlyn", "ashe"], counters: ["ornn", "braum", "alistar"] },
  { id: "nocturne", name: "Nocturne", roles: ["Jungle"], damage: "AD", tier: "A", early: 7, engage: 9, scaling: 6, poke: 2, frontline: 5, tags: ["global", "pick", "dive"], synergies: ["orianna", "galio", "neeko", "kaisa"], counters: ["jhin", "varus", "caitlyn", "xerath"] },
  { id: "lee", name: "Lee Sin", roles: ["Jungle"], damage: "AD", tier: "A", early: 9, engage: 8, scaling: 5, poke: 2, frontline: 5, tags: ["early-tempo", "playmaker", "skirmish"], synergies: ["syndra", "ahri", "leblanc", "caitlyn"], counters: ["lillia", "zyra", "brand"] },
  { id: "ivern", name: "Ivern", roles: ["Jungle"], damage: "Utility", tier: "B", early: 6, engage: 4, scaling: 9, poke: 4, frontline: 4, tags: ["enchanter", "protect", "utility"], synergies: ["tristana", "corki", "jinx", "kaisa"], counters: ["sejuani", "maokai", "skarner"] },

  // MID (12 primary + flexes)
  { id: "azir", name: "Azir", roles: ["Mid"], damage: "AP", tier: "S", early: 6, engage: 8, scaling: 10, poke: 8, frontline: 2, tags: ["control", "scaling", "playmaker"], synergies: ["ksante", "ornn", "sejuani", "rell"], counters: ["ori", "taliyah", "corki"] },
  { id: "orianna", name: "Orianna", roles: ["Mid"], damage: "AP", tier: "S", early: 7, engage: 8, scaling: 9, poke: 8, frontline: 2, tags: ["control", "ball-delivery", "teamfight"], synergies: ["vi", "wukong", "nocturne", "jarvaniv", "ambessa", "rell"], counters: ["azir", "ryze", "ahri"] },
  { id: "taliyah", name: "Taliyah", roles: ["Mid", "Jungle"], damage: "AP", tier: "S", early: 7, engage: 7, scaling: 8, poke: 7, frontline: 2, tags: ["anti-dash", "roam", "flex"], synergies: ["vi", "renekton", "nidalee", "camille"], counters: ["ahri", "kalista", "kaisa", "yone", "sylas", "ambessa"] },
  { id: "ahri", name: "Ahri", roles: ["Mid"], damage: "AP", tier: "S", early: 7, engage: 8, scaling: 7, poke: 6, frontline: 2, tags: ["pick", "skirmish", "safe-blind"], synergies: ["vi", "wukong", "xin", "lee"], counters: ["syndra", "viktor", "xerath"] },
  { id: "yone", name: "Yone", roles: ["Mid", "Top"], damage: "Mixed", tier: "S", early: 6, engage: 9, scaling: 10, poke: 2, frontline: 5, tags: ["flex", "carry", "side", "teamfight"], synergies: ["sejuani", "maokai", "rell", "ivern"], counters: ["orianna", "syndra", "smolder"] },
  { id: "corki", name: "Corki", roles: ["Mid", "Bot"], damage: "AD", tier: "S", early: 8, engage: 3, scaling: 8, poke: 9, frontline: 2, tags: ["flex", "poke", "prio"], synergies: ["maokai", "sejuani", "braum", "nautilus"], counters: ["azir", "orianna", "smolder"] },
  { id: "sylas", name: "Sylas", roles: ["Mid", "Top"], damage: "AP", tier: "A", early: 7, engage: 8, scaling: 8, poke: 3, frontline: 6, tags: ["skirmish", "ult-counter", "flex"], synergies: ["sejuani", "vi", "rell"], counters: ["maokai", "alistar", "gnar", "ornn", "neeko"] },
  { id: "galio", name: "Galio", roles: ["Mid", "Support"], damage: "AP", tier: "A", early: 6, engage: 9, scaling: 7, poke: 4, frontline: 9, tags: ["anti-ap", "global", "dive-follow", "flex"], synergies: ["camille", "ambessa", "vi", "nocturne", "jax"], counters: ["rumble", "aurora", "ahri", "leblanc"] },
  { id: "viktor", name: "Viktor", roles: ["Mid"], damage: "AP", tier: "A", early: 6, engage: 4, scaling: 10, poke: 8, frontline: 2, tags: ["control", "scaling", "zone"], synergies: ["skarner", "ornn", "rell", "braum"], counters: ["azir", "ryze", "taliyah"] },
  { id: "syndra", name: "Syndra", roles: ["Mid"], damage: "AP", tier: "A", early: 8, engage: 6, scaling: 9, poke: 8, frontline: 1, tags: ["burst", "pick", "lane-bully"], synergies: ["lee", "vi", "nautilus"], counters: ["azir", "orianna", "hwei"] },
  { id: "neeko", name: "Neeko", roles: ["Mid", "Support"], damage: "AP", tier: "A", early: 9, engage: 10, scaling: 6, poke: 7, frontline: 3, tags: ["flex", "engage", "lane-prio"], synergies: ["nocturne", "kalista", "gnar", "rumble"], counters: ["orianna", "syndra", "jhin"] },
  { id: "smolder", name: "Smolder", roles: ["Mid", "Bot"], damage: "Mixed", tier: "A", early: 4, engage: 2, scaling: 10, poke: 8, frontline: 1, tags: ["hyper-scale", "flex", "waveclear"], synergies: ["ornn", "skarner", "braum", "ivern"], counters: ["ksante", "ornn", "sion"] },

  // BOT (12 primary)
  { id: "varus", name: "Varus", roles: ["Bot"], damage: "Mixed", tier: "S", early: 9, engage: 8, scaling: 7, poke: 9, frontline: 1, tags: ["lane-prio", "poke", "pick"], synergies: ["karma", "ashe", "maokai", "nautilus", "renata"], counters: ["kaisa", "zeri", "ezreal"] },
  { id: "kalista", name: "Kalista", roles: ["Bot"], damage: "AD", tier: "S", early: 10, engage: 8, scaling: 5, poke: 3, frontline: 2, tags: ["lane-bully", "objective", "early-tempo"], synergies: ["renata", "neeko", "nautilus", "rell", "alistar"], counters: ["ezreal", "jinx", "smolder", "zeri"] },
  { id: "kaisa", name: "Kai'Sa", roles: ["Bot"], damage: "Mixed", tier: "S", early: 6, engage: 7, scaling: 9, poke: 5, frontline: 2, tags: ["dive-follow", "carry", "mixed-dmg"], synergies: ["nautilus", "rell", "vi", "nocturne", "leona"], counters: ["jhin", "caitlyn", "ezreal"] },
  { id: "ezreal", name: "Ezreal", roles: ["Bot"], damage: "Mixed", tier: "S", early: 8, engage: 2, scaling: 8, poke: 10, frontline: 1, tags: ["safe-blind", "poke", "skirmish"], synergies: ["karma", "leona", "braum", "jayce"], counters: ["jhin", "ashe", "missfortune"] },
  { id: "jinx", name: "Jinx", roles: ["Bot"], damage: "AD", tier: "A", early: 5, engage: 3, scaling: 10, poke: 6, frontline: 1, tags: ["hypercarry", "reset", "siege"], synergies: ["lulu", "thresh", "braum", "ornn", "ksante", "tahm"], counters: ["ezreal", "kalista", "jhin"] },
  { id: "ashe", name: "Ashe", roles: ["Bot", "Support"], damage: "AD", tier: "A", early: 9, engage: 9, scaling: 7, poke: 7, frontline: 1, tags: ["utility-adc", "vision", "engage", "flex"], synergies: ["braum", "zyra", "varus", "milio"], counters: ["kaisa", "zeri", "lucian"] },
  { id: "jhin", name: "Jhin", roles: ["Bot"], damage: "AD", tier: "A", early: 8, engage: 7, scaling: 7, poke: 7, frontline: 1, tags: ["pick", "utility-adc", "follow-up"], synergies: ["nautilus", "zyra", "bard", "leona"], counters: ["caitlyn", "missfortune", "varus"] },
  { id: "caitlyn", name: "Caitlyn", roles: ["Bot"], damage: "AD", tier: "A", early: 10, engage: 2, scaling: 8, poke: 9, frontline: 1, tags: ["siege", "lane-bully", "plates"], synergies: ["lux", "karma", "zyra", "nidalee", "elise"], counters: ["kaisa", "lucian", "vayne"] },
  { id: "zeri", name: "Zeri", roles: ["Bot"], damage: "AD", tier: "A", early: 5, engage: 4, scaling: 10, poke: 4, frontline: 1, tags: ["hypercarry", "teamfight", "mobility"], synergies: ["lulu", "yuumi", "rell", "rakan"], counters: ["ezreal", "jhin", "varus"] },
  { id: "missfortune", name: "Miss Fortune", roles: ["Bot"], damage: "AD", tier: "A", early: 8, engage: 5, scaling: 7, poke: 7, frontline: 1, tags: ["wombo", "lane-prio", "teamfight"], synergies: ["rell", "leona", "amumu", "gnar", "jarvaniv"], counters: ["kalista", "ezreal", "jhin"] },
  { id: "xayah", name: "Xayah", roles: ["Bot"], damage: "AD", tier: "A", early: 6, engage: 3, scaling: 9, poke: 4, frontline: 2, tags: ["anti-dive", "carry", "self-peel"], synergies: ["rakan", "nautilus", "braum"], counters: ["vi", "nocturne", "ambessa", "kaisa", "camille"] },
  { id: "lucian", name: "Lucian", roles: ["Bot", "Mid"], damage: "AD", tier: "A", early: 9, engage: 5, scaling: 7, poke: 5, frontline: 1, tags: ["early-tempo", "skirmish", "flex"], synergies: ["nami", "milio", "braum"], counters: ["ezreal", "zeri", "jinx"] },

  // SUPPORT (12 primary)
  { id: "rell", name: "Rell", roles: ["Support"], damage: "Utility", tier: "S", early: 6, engage: 10, scaling: 8, poke: 1, frontline: 9, tags: ["engage", "wombo", "tank"], synergies: ["missfortune", "orianna", "rumble", "kaisa", "aurora", "kalista"], counters: ["leona", "nautilus", "tahm"] },
  { id: "nautilus", name: "Nautilus", roles: ["Support"], damage: "Utility", tier: "S", early: 8, engage: 10, scaling: 6, poke: 1, frontline: 8, tags: ["pick", "lockdown", "tank"], synergies: ["kaisa", "jhin", "kalista", "varus", "viego"], counters: ["ezreal", "jinx", "lulu", "nami"] },
  { id: "rakan", name: "Rakan", roles: ["Support"], damage: "Utility", tier: "S", early: 6, engage: 10, scaling: 8, poke: 2, frontline: 6, tags: ["engage", "mobility", "peel"], synergies: ["xayah", "zeri", "kaisa", "orianna"], counters: ["jhin", "varus", "caitlyn"] },
  { id: "alistar", name: "Alistar", roles: ["Support"], damage: "Utility", tier: "S", early: 6, engage: 9, scaling: 8, poke: 1, frontline: 10, tags: ["tank", "anti-dive", "dive"], synergies: ["kalista", "kaisa", "azir", "orianna"], counters: ["leona", "nautilus", "rell", "vi"] },
  { id: "renata", name: "Renata Glasc", roles: ["Support"], damage: "Utility", tier: "S", early: 8, engage: 6, scaling: 9, poke: 5, frontline: 2, tags: ["anti-dive", "bailout", "zone"], synergies: ["kalista", "varus", "xin", "jinx"], counters: ["vi", "wukong", "ambessa", "viego", "nocturne"] },
  { id: "braum", name: "Braum", roles: ["Support"], damage: "Utility", tier: "A", early: 6, engage: 6, scaling: 8, poke: 3, frontline: 9, tags: ["anti-dive", "projectile-block", "tank"], synergies: ["lucian", "ashe", "jinx", "ezreal", "corki"], counters: ["ornn", "missfortune", "nautilus", "leona"] },
  { id: "leona", name: "Leona", roles: ["Support"], damage: "Utility", tier: "A", early: 7, engage: 10, scaling: 7, poke: 1, frontline: 9, tags: ["engage", "lockdown", "tank"], synergies: ["kaisa", "missfortune", "jhin", "ezreal"], counters: ["lulu", "nami", "zyra", "karma"] },
  { id: "poppy", name: "Poppy", roles: ["Support", "Jungle", "Top"], damage: "AD", tier: "S", early: 8, engage: 8, scaling: 7, poke: 2, frontline: 9, tags: ["anti-dash", "flex", "tank", "disengage"], synergies: ["jhin", "varus", "caitlyn"], counters: ["rakan", "rell", "vi", "ambessa", "kalista", "lee", "tristana"] },
  { id: "lulu", name: "Lulu", roles: ["Support"], damage: "Utility", tier: "A", early: 7, engage: 3, scaling: 10, poke: 6, frontline: 1, tags: ["enchanter", "peel", "hypercarry"], synergies: ["jinx", "zeri", "jax", "kaisa"], counters: ["vi", "wukong", "camille", "ambessa"] },
  { id: "karma", name: "Karma", roles: ["Support", "Mid"], damage: "AP", tier: "A", early: 10, engage: 3, scaling: 6, poke: 9, frontline: 1, tags: ["lane-prio", "poke", "flex", "speed"], synergies: ["ezreal", "varus", "caitlyn", "jayce"], counters: ["alistar", "braum", "tahm"] },
  { id: "bard", name: "Bard", roles: ["Support"], damage: "Utility", tier: "A", early: 7, engage: 8, scaling: 8, poke: 5, frontline: 4, tags: ["roam", "playmaker", "pick"], synergies: ["jhin", "ezreal", "caitlyn"], counters: ["orianna", "viktor", "jinx"] },
  { id: "nami", name: "Nami", roles: ["Support"], damage: "Utility", tier: "A", early: 9, engage: 6, scaling: 7, poke: 6, frontline: 1, tags: ["enchanter", "lane-prio", "disengage"], synergies: ["lucian", "jhin", "varus"], counters: ["braum", "tahm", "alistar"] },
];

export const CHAMPION_BY_ID = Object.fromEntries(CHAMPIONS.map((c) => [c.id, c]));

export function findChampionByName(rawName) {
  const norm = String(rawName || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const champ of CHAMPIONS) {
    const cNorm = champ.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (cNorm === norm || champ.id === norm) {
      return champ;
    }
  }
  return null;
}
