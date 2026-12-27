// Official 20-step Pro Tournament Fearless Draft Bo5 Engine
// Tracks cross-game champion lockouts, flex ambiguity, composition balance, role-pool exhaustion, and explainable pick/ban recommendations.

import { CHAMPIONS, CHAMPION_BY_ID, ROLES } from "./champions.js";
import { SCOUTING_PROFILES } from "./scouting.js";

export const DRAFT_ORDER = [
  // Phase 1 Bans (6)
  { step: 1, side: "blue", type: "ban", phase: "Ban Phase 1", slot: "BB1" },
  { step: 2, side: "red", type: "ban", phase: "Ban Phase 1", slot: "RB1" },
  { step: 3, side: "blue", type: "ban", phase: "Ban Phase 1", slot: "BB2" },
  { step: 4, side: "red", type: "ban", phase: "Ban Phase 1", slot: "RB2" },
  { step: 5, side: "blue", type: "ban", phase: "Ban Phase 1", slot: "BB3" },
  { step: 6, side: "red", type: "ban", phase: "Ban Phase 1", slot: "RB3" },
  // Phase 1 Picks (6)
  { step: 7, side: "blue", type: "pick", phase: "Pick Phase 1", slot: "B1" },
  { step: 8, side: "red", type: "pick", phase: "Pick Phase 1", slot: "R1" },
  { step: 9, side: "red", type: "pick", phase: "Pick Phase 1", slot: "R2" },
  { step: 10, side: "blue", type: "pick", phase: "Pick Phase 1", slot: "B2" },
  { step: 11, side: "blue", type: "pick", phase: "Pick Phase 1", slot: "B3" },
  { step: 12, side: "red", type: "pick", phase: "Pick Phase 1", slot: "R3" },
  // Phase 2 Bans (4)
  { step: 13, side: "red", type: "ban", phase: "Ban Phase 2", slot: "RB4" },
  { step: 14, side: "blue", type: "ban", phase: "Ban Phase 2", slot: "BB4" },
  { step: 15, side: "red", type: "ban", phase: "Ban Phase 2", slot: "RB5" },
  { step: 16, side: "blue", type: "ban", phase: "Ban Phase 2", slot: "BB5" },
  // Phase 2 Picks (4)
  { step: 17, side: "red", type: "pick", phase: "Pick Phase 2", slot: "R4" },
  { step: 18, side: "blue", type: "pick", phase: "Pick Phase 2", slot: "B4" },
  { step: 19, side: "blue", type: "pick", phase: "Pick Phase 2", slot: "B5" },
  { step: 20, side: "red", type: "pick", phase: "Pick Phase 2", slot: "R5" },
];

export class FearlessSeries {
  constructor(blueProfileId = "cloud9", redProfileId = "lta_rival") {
    this.blueProfile = SCOUTING_PROFILES[blueProfileId] || SCOUTING_PROFILES.cloud9;
    this.redProfile = SCOUTING_PROFILES[redProfileId] || SCOUTING_PROFILES.lta_rival;
    this.fearlessMode = true; // True Fearless: BOTH teams' picked champions lock out for remaining games
    this.completedGames = [];
    this.blueWins = 0;
    this.redWins = 0;
    this.currentGameNumber = 1;
    this.resetCurrentDraft();
  }

  resetCurrentDraft() {
    this.actions = []; // [{ step, side, type, slot, championId }]
  }

  setTeams(blueProfileId, redProfileId) {
    this.blueProfile = SCOUTING_PROFILES[blueProfileId] || this.blueProfile;
    this.redProfile = SCOUTING_PROFILES[redProfileId] || this.redProfile;
  }

  /**
   * Map of championId -> { gameNumber, side } for every champion locked by previous Bo5 games.
   */
  getFearlessLocks() {
    const locks = new Map();
    if (!this.fearlessMode) {
      return locks;
    }
    for (const game of this.completedGames) {
      for (const id of game.bluePicks) {
        locks.set(id, { gameNumber: game.gameNumber, side: "blue" });
      }
      for (const id of game.redPicks) {
        locks.set(id, { gameNumber: game.gameNumber, side: "red" });
      }
    }
    return locks;
  }

  getCurrentGameUsedIds() {
    return new Set(this.actions.map((a) => a.championId));
  }

  getNextStep() {
    if (this.actions.length >= DRAFT_ORDER.length) {
      return null;
    }
    return DRAFT_ORDER[this.actions.length];
  }

  isDraftComplete() {
    return this.actions.length === DRAFT_ORDER.length;
  }

  isChampionAvailable(championId) {
    if (!CHAMPION_BY_ID[championId]) {
      return { ok: false, reason: `Unknown champion "${championId}".` };
    }
    const locks = this.getFearlessLocks();
    if (locks.has(championId)) {
      const lock = locks.get(championId);
      return {
        ok: false,
        reason: `${CHAMPION_BY_ID[championId].name} is Fearless-locked (picked in Game ${lock.gameNumber}).`,
      };
    }
    if (this.getCurrentGameUsedIds().has(championId)) {
      return {
        ok: false,
        reason: `${CHAMPION_BY_ID[championId].name} is already picked or banned in Game ${this.currentGameNumber}.`,
      };
    }
    return { ok: true };
  }

  applyChampion(championId) {
    const step = this.getNextStep();
    if (!step) {
      return { ok: false, reason: `Game ${this.currentGameNumber} draft is complete. Record the game winner to advance.` };
    }
    const check = this.isChampionAvailable(championId);
    if (!check.ok) {
      return check;
    }
    const entry = { ...step, championId };
    this.actions.push(entry);
    return { ok: true, entry };
  }

  undoLastAction() {
    if (this.actions.length === 0) {
      return { ok: false, reason: "No draft actions to undo in the current game." };
    }
    const removed = this.actions.pop();
    return { ok: true, removed };
  }

  getSideActions(side, type) {
    return this.actions
      .filter((a) => a.side === side && a.type === type)
      .map((a) => a.championId);
  }

  /**
   * Complete current game, update Bo5 score, and permanently Fearless-lock all 10 picked champions.
   */
  completeCurrentGame(winnerSide) {
    if (!this.isDraftComplete()) {
      return { ok: false, reason: `Complete all 20 draft steps before locking Game ${this.currentGameNumber}.` };
    }
    if (winnerSide !== "blue" && winnerSide !== "red") {
      return { ok: false, reason: 'Winner side must be "blue" or "red".' };
    }
    const bluePicks = this.getSideActions("blue", "pick");
    const redPicks = this.getSideActions("red", "pick");
    const blueBans = this.getSideActions("blue", "ban");
    const redBans = this.getSideActions("red", "ban");

    this.completedGames.push({
      gameNumber: this.currentGameNumber,
      winnerSide,
      blueBans,
      redBans,
      bluePicks,
      redPicks,
    });
    if (winnerSide === "blue") {
      this.blueWins += 1;
    } else {
      this.redWins += 1;
    }

    const seriesOver = this.blueWins >= 3 || this.redWins >= 3 || this.currentGameNumber >= 5;
    if (!seriesOver) {
      this.currentGameNumber += 1;
      this.resetCurrentDraft();
    }
    return {
      ok: true,
      seriesOver,
      blueWins: this.blueWins,
      redWins: this.redWins,
      nextGameNumber: this.currentGameNumber,
      totalLockedChampions: this.getFearlessLocks().size,
    };
  }

  /**
   * Infer best non-overlapping role assignment for a team's picked champions, plus unresolved flex count.
   */
  static assignRoles(pickIds) {
    const champs = pickIds.map((id) => CHAMPION_BY_ID[id]).filter(Boolean);
    const assigned = {};
    const unassigned = [];
    // First pass: single-role champions
    for (const c of champs) {
      if (c.roles.length === 1 && !assigned[c.roles[0]]) {
        assigned[c.roles[0]] = c.id;
      } else {
        unassigned.push(c);
      }
    }
    // Second pass: flex champions into open preferred roles
    for (const c of unassigned) {
      const openRole = c.roles.find((r) => !assigned[r]) || ROLES.find((r) => !assigned[r]);
      if (openRole) {
        assigned[openRole] = c.id;
      }
    }
    const openRoles = ROLES.filter((r) => !assigned[r]);
    const flexChamps = champs.filter((c) => c.roles.length > 1).length;
    return { assigned, openRoles, flexChamps };
  }

  /**
   * Evaluate a team's composition across 5 pro coaching axes (0-100 scale) + flag structural warnings.
   */
  static evaluateComposition(pickIds) {
    const champs = pickIds.map((id) => CHAMPION_BY_ID[id]).filter(Boolean);
    const count = champs.length;
    if (count === 0) {
      return {
        count: 0,
        axes: { early: 0, engage: 0, scaling: 0, poke: 0, frontline: 0 },
        damageSplit: { AD: 0, AP: 0, Mixed: 0, Utility: 0 },
        synergyPairs: [],
        warnings: ["No champions picked yet."],
        roleInfo: FearlessSeries.assignRoles([]),
        identity: "Unformed",
      };
    }

    const avg = (key) => Math.round((champs.reduce((s, c) => s + c[key], 0) / count) * 10);
    const axes = {
      early: avg("early"),
      engage: avg("engage"),
      scaling: avg("scaling"),
      poke: avg("poke"),
      frontline: avg("frontline"),
    };

    const damageSplit = { AD: 0, AP: 0, Mixed: 0, Utility: 0 };
    for (const c of champs) {
      damageSplit[c.damage] = (damageSplit[c.damage] || 0) + 1;
    }

    const synergyPairs = [];
    for (let i = 0; i < champs.length; i += 1) {
      for (let j = i + 1; j < champs.length; j += 1) {
        const a = champs[i];
        const b = champs[j];
        if (a.synergies.includes(b.id) || b.synergies.includes(a.id)) {
          synergyPairs.push(`${a.name} + ${b.name}`);
        }
      }
    }

    const warnings = [];
    if (count >= 4 && damageSplit.AP === 0 && damageSplit.Mixed === 0) {
      warnings.push("Full AD risk: zero AP or mixed damage — enemy frontline stacks armor efficiently.");
    }
    if (count >= 4 && damageSplit.AD === 0 && damageSplit.Mixed === 0) {
      warnings.push("Heavy AP risk: zero AD DPS threatens Baron/objective burn and MR stacking.");
    }
    if (count >= 4 && axes.engage < 55) {
      warnings.push("Low primary engage (<55/100): team must rely on vision traps or enemy over-extension.");
    }
    if (count >= 4 && axes.frontline < 40) {
      warnings.push("Squishy frontline (<40/100): high risk into hard-dive compositions.");
    }

    let identity = "Balanced Standard";
    if (axes.early >= 75 && axes.engage >= 70) {
      identity = "Early-Tempo Dive & Snowball";
    } else if (axes.poke >= 68) {
      identity = "Poke / Siege & Objective Zone";
    } else if (axes.scaling >= 82) {
      identity = "Late-Game Front-to-Back Scaling";
    } else if (axes.engage >= 78) {
      identity = "Hard-Engage Wombo Teamfight";
    }

    return {
      count,
      axes,
      damageSplit,
      synergyPairs,
      warnings,
      roleInfo: FearlessSeries.assignRoles(pickIds),
      identity,
    };
  }

  /**
   * Role-Pool Exhaustion Heatmap across the Bo5 series (tracks remaining S/A-tier champions per role).
   */
  getPoolExhaustionHeatmap() {
    const locks = this.getFearlessLocks();
    const used = this.getCurrentGameUsedIds();
    return ROLES.map((role) => {
      const roleChamps = CHAMPIONS.filter((c) => c.roles.includes(role));
      const total = roleChamps.length;
      const locked = roleChamps.filter((c) => locks.has(c.id)).length;
      const usedNow = roleChamps.filter((c) => !locks.has(c.id) && used.has(c.id)).length;
      const openChamps = roleChamps.filter((c) => !locks.has(c.id) && !used.has(c.id));
      const openSTier = openChamps.filter((c) => c.tier === "S").length;
      const openATier = openChamps.filter((c) => c.tier === "A").length;
      const exhaustionPct = Math.round(((locked + usedNow) / total) * 100);
      let alert = "Healthy";
      if (openSTier <= 1 || exhaustionPct >= 55) {
        alert = "CRITICAL PINCH";
      } else if (openSTier <= 2 || exhaustionPct >= 35) {
        alert = "Thinning";
      }
      return {
        role,
        total,
        locked,
        usedNow,
        available: openChamps.length,
        openSTier,
        openATier,
        exhaustionPct,
        alert,
      };
    });
  }

  /**
   * Explainable algorithmic recommendation engine for the active pick or ban step.
   */
  getRecommendations(limit = 5) {
    const step = this.getNextStep();
    if (!step) {
      return [];
    }
    const locks = this.getFearlessLocks();
    const used = this.getCurrentGameUsedIds();
    const open = CHAMPIONS.filter((c) => !locks.has(c.id) && !used.has(c.id));

    const allySide = step.side;
    const enemySide = allySide === "blue" ? "red" : "blue";
    const allyProfile = allySide === "blue" ? this.blueProfile : this.redProfile;
    const enemyProfile = enemySide === "blue" ? this.blueProfile : this.redProfile;
    const allyPicks = this.getSideActions(allySide, "pick");
    const enemyPicks = this.getSideActions(enemySide, "pick");
    const allyComp = FearlessSeries.evaluateComposition(allyPicks);
    const enemyComp = FearlessSeries.evaluateComposition(enemyPicks);

    const scored = open.map((champ) => {
      let score = champ.tier === "S" ? 30 : champ.tier === "A" ? 20 : 12;
      const reasons = [];

      if (step.type === "ban") {
        // Prioritize enemy team's priority pool in their OPEN roles + high flex value + counter to our picks
        const fillsEnemyOpenRole = champ.roles.some((r) => enemyComp.roleInfo.openRoles.includes(r));
        if (fillsEnemyOpenRole) {
          score += 18;
          reasons.push(`Targets enemy open role (${champ.roles.filter((r) => enemyComp.roleInfo.openRoles.includes(r)).join("/")})`);
        } else {
          score -= 22;
        }

        const inEnemyPool = Object.values(enemyProfile.priorityPool).some((list) => list.includes(champ.id));
        if (inEnemyPool) {
          score += 20;
          reasons.push(`${enemyProfile.shortName} high-priority pool`);
        }
        if (allyProfile.comfortBans.includes(champ.id) && step.step <= 6) {
          score += 12;
          reasons.push(`Standard ${allyProfile.shortName} Phase-1 ban`);
        }
        if (champ.roles.length > 1 && step.step <= 6) {
          score += 9;
          reasons.push(`Denies ${champ.roles.join("/")} flex`);
        }
        const countersOurPicks = allyPicks.filter((pid) => champ.counters.includes(pid));
        if (countersOurPicks.length > 0) {
          score += countersOurPicks.length * 16;
          reasons.push(`Protects ${countersOurPicks.map((id) => CHAMPION_BY_ID[id].name).join(", ")}`);
        }
        const enemySyn = enemyPicks.filter((eid) => champ.synergies.includes(eid) || CHAMPION_BY_ID[eid]?.synergies.includes(champ.id));
        if (enemySyn.length > 0) {
          score += enemySyn.length * 14;
          reasons.push(`Breaks enemy combo with ${enemySyn.map((id) => CHAMPION_BY_ID[id].name).join(", ")}`);
        }
      } else {
        // PICK recommendation
        const matchingOpenRoles = champ.roles.filter((r) => allyComp.roleInfo.openRoles.includes(r));
        if (matchingOpenRoles.length > 0) {
          score += 24;
          reasons.push(`Fills open ${matchingOpenRoles.join("/")}`);
        } else {
          score -= 45;
        }

        const inAllyPool = matchingOpenRoles.some((r) => (allyProfile.priorityPool[r] || []).includes(champ.id));
        if (inAllyPool) {
          score += 16;
          reasons.push(`${allyProfile.shortName} signature pool`);
        }

        // Flex advantage in Phase 1
        if (champ.roles.length > 1 && step.step <= 12) {
          score += 11;
          reasons.push(`Hides draft (${champ.roles.join("/")} flex)`);
        }

        // Synergy with already picked allies
        const syns = allyPicks.filter((aid) => champ.synergies.includes(aid) || CHAMPION_BY_ID[aid]?.synergies.includes(champ.id));
        if (syns.length > 0) {
          score += syns.length * 14;
          reasons.push(`Synergizes with ${syns.map((id) => CHAMPION_BY_ID[id].name).join(", ")}`);
        }

        // Counter into already picked enemies
        const ctrs = enemyPicks.filter((eid) => champ.counters.includes(eid));
        if (ctrs.length > 0) {
          score += ctrs.length * 15;
          reasons.push(`Counters ${ctrs.map((id) => CHAMPION_BY_ID[id].name).join(", ")}`);
        }

        // Comp hole filling (AP balance / engage / frontline)
        if (allyPicks.length >= 2 && allyComp.damageSplit.AP === 0 && (champ.damage === "AP" || champ.damage === "Mixed")) {
          score += 13;
          reasons.push("Fixes AP damage balance");
        }
        if (allyPicks.length >= 2 && allyComp.axes.engage < 60 && champ.engage >= 8) {
          score += 12;
          reasons.push("Adds primary engage");
        }
        if (allyPicks.length >= 2 && allyComp.axes.frontline < 45 && champ.frontline >= 8) {
          score += 10;
          reasons.push("Stabilizes frontline");
        }
      }

      return {
        champion: champ,
        score: Math.round(score),
        reasons: reasons.slice(0, 3),
      };
    });

    scored.sort((a, b) => b.score - a.score || a.champion.name.localeCompare(b.champion.name));
    return scored.slice(0, limit);
  }
}
