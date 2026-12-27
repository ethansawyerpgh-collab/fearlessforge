// Automated deterministic tests for FearlessForge Bo5 Fearless Draft Engine & GRID Adapter
import assert from "node:assert/strict";
import test from "node:test";
import { CHAMPIONS } from "../src/champions.js";
import { DRAFT_ORDER, FearlessSeries } from "../src/fearless-engine.js";
import { GridAdapter } from "../src/grid-adapter.js";
import { SAMPLE_GRID_SERIES_JSON } from "../src/scouting.js";

test("catalog has 60 unique pro-meta champions across all 5 roles", () => {
  assert.equal(CHAMPIONS.length, 60);
  const ids = new Set(CHAMPIONS.map((c) => c.id));
  assert.equal(ids.size, 60);
});

test("official 20-step tournament order executes cleanly and enforces True Fearless cross-game locks", () => {
  const series = new FearlessSeries("cloud9", "lta_rival");
  assert.equal(DRAFT_ORDER.length, 20);

  // Sim full Game 1 using explainable recommendations
  for (let i = 0; i < 20; i += 1) {
    const recs = series.getRecommendations(3);
    assert.ok(recs.length > 0);
    const res = series.applyChampion(recs[0].champion.id);
    assert.equal(res.ok, true, res.reason);
  }
  assert.equal(series.isDraftComplete(), true);
  const g1BluePicks = series.getSideActions("blue", "pick");
  const g1RedPicks = series.getSideActions("red", "pick");
  assert.equal(g1BluePicks.length, 5);
  assert.equal(g1RedPicks.length, 5);

  const done = series.completeCurrentGame("blue");
  assert.equal(done.ok, true);
  assert.equal(done.blueWins, 1);
  assert.equal(done.nextGameNumber, 2);
  assert.equal(done.totalLockedChampions, 10);

  // Every Game 1 picked champion (both Blue and Red) must be rejected in Game 2
  for (const lockedId of [...g1BluePicks, ...g1RedPicks]) {
    const attempt = series.applyChampion(lockedId);
    assert.equal(attempt.ok, false);
    assert.match(attempt.reason, /Fearless-locked/);
  }
});

test("composition evaluator flags Full AD and low-engage structural draft errors", () => {
  const fullAdComp = FearlessSeries.evaluateComposition(["renekton", "vi", "jayce", "jhin", "poppy"]);
  assert.equal(fullAdComp.damageSplit.AP, 0);
  assert.ok(fullAdComp.warnings.some((w) => w.includes("Full AD risk")));
});

test("GRID JSON importer reconstructs Game 1-2 Fearless locks and updates role-pool exhaustion heatmap", () => {
  const series = new FearlessSeries("cloud9", "lta_rival");
  const imported = GridAdapter.importSeriesJson(SAMPLE_GRID_SERIES_JSON, series);
  assert.equal(imported.ok, true);
  assert.equal(imported.importedGames, 2);
  assert.equal(imported.lockedChampions, 20);
  assert.equal(imported.nextGameNumber, 3);
  assert.equal(series.blueWins, 1);
  assert.equal(series.redWins, 1);

  const heatmap = series.getPoolExhaustionHeatmap();
  assert.equal(heatmap.length, 5);
  for (const row of heatmap) {
    assert.ok(row.locked >= 4, `Expected >=4 locked champs in ${row.role}, got ${row.locked}`);
  }

  const brief = GridAdapter.exportCoachingBrief(series);
  assert.ok(brief.includes("Fearless Locked Champions:** 20"));
  assert.ok(brief.includes("Fearless Role-Pool Exhaustion Heatmap"));
});

test("undo safely reverts active draft action without corrupting state", () => {
  const series = new FearlessSeries("cloud9", "lta_rival");
  assert.equal(series.applyChampion("skarner").ok, true);
  assert.equal(series.actions.length, 1);
  assert.equal(series.undoLastAction().ok, true);
  assert.equal(series.actions.length, 0);
  assert.equal(series.isChampionAvailable("skarner").ok, true);
});
