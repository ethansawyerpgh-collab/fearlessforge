// GRID Esports Series JSON Importer & Pro Coaching Dossier Exporter

import { CHAMPION_BY_ID, findChampionByName } from "./champions.js";
import { FearlessSeries } from "./fearless-engine.js";

export class GridAdapter {
  /**
   * Parse a GRID-compatible series JSON payload and load completed games into a FearlessSeries instance.
   */
  static importSeriesJson(rawJson, series) {
    let data;
    try {
      data = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
    } catch (err) {
      return { ok: false, reason: `Invalid JSON: ${err.message}` };
    }
    if (!data || !Array.isArray(data.games) || data.games.length === 0) {
      return { ok: false, reason: 'GRID payload must contain a non-empty "games" array.' };
    }

    series.completedGames = [];
    series.blueWins = 0;
    series.redWins = 0;
    series.currentGameNumber = 1;
    series.resetCurrentDraft();

    const warnings = [];
    for (let idx = 0; idx < data.games.length && idx < 4; idx += 1) {
      const g = data.games[idx];
      const mapList = (arr) => (Array.isArray(arr) ? arr : [])
        .map((n) => {
          const found = findChampionByName(n);
          if (!found) {
            warnings.push(`Game ${idx + 1}: "${n}" not in local 60-champ pro pool (skipped).`);
            return null;
          }
          return found.id;
        })
        .filter(Boolean);

      const bluePicks = mapList(g.bluePicks);
      const redPicks = mapList(g.redPicks);
      const blueBans = mapList(g.blueBans);
      const redBans = mapList(g.redBans);
      const winnerSide = g.winnerSide === "red" ? "red" : "blue";

      series.completedGames.push({
        gameNumber: g.sequenceNumber || idx + 1,
        winnerSide,
        blueBans,
        redBans,
        bluePicks,
        redPicks,
      });
      if (winnerSide === "blue") {
        series.blueWins += 1;
      } else {
        series.redWins += 1;
      }
    }

    series.currentGameNumber = Math.min(5, series.completedGames.length + 1);
    return {
      ok: true,
      importedGames: series.completedGames.length,
      lockedChampions: series.getFearlessLocks().size,
      nextGameNumber: series.currentGameNumber,
      tournament: data.tournament || "Imported GRID Series",
      warnings,
    };
  }

  /**
   * Export a crisp pro coaching prep brief (Markdown) for the current Bo5 Fearless state.
   */
  static exportCoachingBrief(series) {
    const blueComp = FearlessSeries.evaluateComposition(series.getSideActions("blue", "pick"));
    const redComp = FearlessSeries.evaluateComposition(series.getSideActions("red", "pick"));
    const heatmap = series.getPoolExhaustionHeatmap();
    const locks = series.getFearlessLocks();

    const lines = [
      `# FearlessForge Bo5 Scouting & Draft Brief`,
      `- **Matchup:** ${series.blueProfile.name} (Blue, ${series.blueWins}) vs ${series.redProfile.name} (Red, ${series.redWins})`,
      `- **Active Game:** Game ${series.currentGameNumber} | **Fearless Locked Champions:** ${locks.size}`,
      ``,
      `## Current Game ${series.currentGameNumber} Draft`,
      `- **Blue Bans:** ${series.getSideActions("blue", "ban").map((id) => CHAMPION_BY_ID[id]?.name).join(", ") || "None"}`,
      `- **Red Bans:** ${series.getSideActions("red", "ban").map((id) => CHAMPION_BY_ID[id]?.name).join(", ") || "None"}`,
      `- **Blue Picks (${blueComp.identity}):** ${series.getSideActions("blue", "pick").map((id) => CHAMPION_BY_ID[id]?.name).join(", ") || "None"}`,
      `- **Red Picks (${redComp.identity}):** ${series.getSideActions("red", "pick").map((id) => CHAMPION_BY_ID[id]?.name).join(", ") || "None"}`,
      ``,
      `## Fearless Role-Pool Exhaustion Heatmap`,
      `| Role | Locked | Available | Open S-Tier | Status |`,
      `|---|---:|---:|---:|---|`,
      ...heatmap.map((row) => `| ${row.role} | ${row.locked} | ${row.available} | ${row.openSTier} | ${row.alert} |`),
      ``,
      `## Composition Warnings`,
      `- **Blue:** ${blueComp.warnings.length ? blueComp.warnings.join(" | ") : "Clean structure"}`,
      `- **Red:** ${redComp.warnings.length ? redComp.warnings.join(" | ") : "Clean structure"}`,
    ];
    return lines.join("\n");
  }
}
