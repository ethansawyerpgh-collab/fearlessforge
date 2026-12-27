// FearlessForge Interactive Browser Controller
import { CHAMPIONS, CHAMPION_BY_ID } from "./champions.js";
import { DRAFT_ORDER, FearlessSeries } from "./fearless-engine.js";
import { GridAdapter } from "./grid-adapter.js";
import { SAMPLE_GRID_SERIES_JSON, SCOUTING_PROFILES } from "./scouting.js";

class FearlessApp {
  constructor() {
    this.series = new FearlessSeries("cloud9", "lta_rival");
    this.roleFilter = "ALL";
    this.searchQuery = "";
    this.populateTeamSelects();
    this.bindEvents();
    this.render();
  }

  byId(id) {
    return document.getElementById(id);
  }

  showStatus(msg) {
    const el = this.byId("status-banner");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
    } else {
      el.hidden = false;
      el.textContent = msg;
    }
  }

  populateTeamSelects() {
    const profiles = Object.values(SCOUTING_PROFILES);
    for (const [selectId, def] of [["blue-team-select", "cloud9"], ["red-team-select", "lta_rival"]]) {
      const sel = this.byId(selectId);
      if (!sel) continue;
      sel.textContent = "";
      for (const p of profiles) {
        const opt = new Option(`${p.name} (${p.region})`, p.id);
        opt.selected = p.id === def;
        sel.append(opt);
      }
    }
  }

  bindEvents() {
    this.byId("blue-team-select")?.addEventListener("change", (e) => {
      this.series.setTeams(e.target.value, this.series.redProfile.id);
      this.render();
    });
    this.byId("red-team-select")?.addEventListener("change", (e) => {
      this.series.setTeams(this.series.blueProfile.id, e.target.value);
      this.render();
    });

    this.byId("role-filters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-role]");
      if (!btn) return;
      this.roleFilter = btn.dataset.role;
      for (const el of this.byId("role-filters").querySelectorAll("button")) {
        el.classList.toggle("is-active", el === btn);
      }
      this.renderChampionGrid();
    });

    this.byId("champ-search")?.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderChampionGrid();
    });

    this.byId("btn-undo")?.addEventListener("click", () => {
      const res = this.series.undoLastAction();
      this.showStatus(res.ok ? "" : res.reason);
      this.render();
    });

    this.byId("btn-auto-step")?.addEventListener("click", () => {
      const recs = this.series.getRecommendations(1);
      if (recs.length === 0) return;
      const res = this.series.applyChampion(recs[0].champion.id);
      this.showStatus(res.ok ? "" : res.reason);
      this.render();
    });

    this.byId("btn-auto-game")?.addEventListener("click", () => {
      while (!this.series.isDraftComplete()) {
        const recs = this.series.getRecommendations(1);
        if (!recs.length) break;
        const res = this.series.applyChampion(recs[0].champion.id);
        if (!res.ok) break;
      }
      this.showStatus("");
      this.render();
    });

    this.byId("btn-blue-win")?.addEventListener("click", () => {
      const res = this.series.completeCurrentGame("blue");
      this.showStatus(res.ok ? `Game locked! ${res.totalLockedChampions} champions now permanently Fearless-locked.` : res.reason);
      this.render();
    });

    this.byId("btn-red-win")?.addEventListener("click", () => {
      const res = this.series.completeCurrentGame("red");
      this.showStatus(res.ok ? `Game locked! ${res.totalLockedChampions} champions now permanently Fearless-locked.` : res.reason);
      this.render();
    });

    this.byId("btn-reset-series")?.addEventListener("click", () => {
      this.series = new FearlessSeries(this.series.blueProfile.id, this.series.redProfile.id);
      this.showStatus("Bo5 series reset to Game 1.");
      this.render();
    });

    this.byId("btn-load-grid-sample")?.addEventListener("click", () => {
      const text = JSON.stringify(SAMPLE_GRID_SERIES_JSON, null, 2);
      this.byId("grid-json-input").value = text;
      const res = GridAdapter.importSeriesJson(text, this.series);
      this.showStatus(res.ok
        ? `Loaded GRID sample (${res.tournament}): ${res.importedGames} completed games imported, ${res.lockedChampions} champions Fearless-locked -> Ready for Game ${res.nextGameNumber}!`
        : res.reason);
      this.render();
    });

    this.byId("btn-import-grid")?.addEventListener("click", () => {
      const raw = this.byId("grid-json-input")?.value || "";
      const res = GridAdapter.importSeriesJson(raw, this.series);
      this.showStatus(res.ok
        ? `Imported ${res.importedGames} games (${res.lockedChampions} Fearless locks active) -> Game ${res.nextGameNumber}.`
        : res.reason);
      this.render();
    });

    this.byId("btn-export-brief")?.addEventListener("click", () => {
      this.byId("brief-output").value = GridAdapter.exportCoachingBrief(this.series);
      this.showStatus("Coaching prep brief generated in Markdown.");
    });
  }

  chooseChampion(championId) {
    const res = this.series.applyChampion(championId);
    this.showStatus(res.ok ? "" : res.reason);
    this.render();
  }

  render() {
    this.renderHeaderAndTurn();
    this.renderSide("blue");
    this.renderSide("red");
    this.renderRecommendations();
    this.renderChampionGrid();
    this.renderHeatmap();
    this.renderRadarAndWarnings();
    this.renderHistoryAndScouting();
  }

  renderHeaderAndTurn() {
    this.byId("blue-score").textContent = String(this.series.blueWins);
    this.byId("red-score").textContent = String(this.series.redWins);
    this.byId("game-badge").textContent = `GAME ${this.series.currentGameNumber} / Bo5`;
    this.byId("blue-name-head").textContent = this.series.blueProfile.name;
    this.byId("red-name-head").textContent = this.series.redProfile.name;

    const locks = this.series.getFearlessLocks();
    this.byId("lock-summary").textContent = `Fearless Locks: ${locks.size} champions permanently locked across Games 1–${Math.max(1, this.series.completedGames.length)}`;

    const pill = this.byId("turn-pill");
    const step = this.series.getNextStep();
    const completeBar = this.byId("complete-game-bar");

    if (!step) {
      pill.textContent = `GAME ${this.series.currentGameNumber} COMPLETE (20/20)`;
      pill.className = "turn-pill is-done";
      completeBar.hidden = this.series.blueWins >= 3 || this.series.redWins >= 3;
      this.byId("complete-game-num").textContent = String(this.series.currentGameNumber);
    } else {
      pill.textContent = `STEP ${step.step}/20 · ${step.side.toUpperCase()} ${step.type.toUpperCase()} (${step.slot})`;
      pill.className = `turn-pill ${step.side === "blue" ? "is-blue" : "is-red"}`;
      completeBar.hidden = true;
    }
  }

  renderSide(side) {
    const next = this.series.getNextStep();
    const bans = this.series.getSideActions(side, "ban");
    const picks = this.series.getSideActions(side, "pick");
    const banSlots = DRAFT_ORDER.filter((d) => d.side === side && d.type === "ban");
    const pickSlots = DRAFT_ORDER.filter((d) => d.side === side && d.type === "pick");

    const banHost = this.byId(`${side}-bans`);
    banHost.textContent = "";
    banSlots.forEach((slotDef, idx) => {
      const champId = bans[idx];
      const div = document.createElement("div");
      const active = next && next.step === slotDef.step;
      div.className = `ban-slot${champId ? " is-filled" : ""}${active ? " is-active" : ""}`;
      div.textContent = champId ? CHAMPION_BY_ID[champId].name : slotDef.slot;
      banHost.append(div);
    });

    const pickHost = this.byId(`${side}-picks`);
    pickHost.textContent = "";
    pickSlots.forEach((slotDef, idx) => {
      const champId = picks[idx];
      const champ = champId ? CHAMPION_BY_ID[champId] : null;
      const active = next && next.step === slotDef.step;
      const row = document.createElement("div");
      row.className = `pick-slot${active ? " is-active" : ""}`;
      const left = document.createElement("div");
      const title = document.createElement("div");
      title.className = "champ-title";
      title.textContent = champ ? champ.name : (active ? `Selecting ${slotDef.slot}...` : `Open ${slotDef.slot}`);
      const sub = document.createElement("div");
      sub.className = "champ-sub";
      sub.textContent = champ ? `${champ.roles.join("/")} · ${champ.damage} · Tier ${champ.tier}` : slotDef.phase;
      left.append(title, sub);
      const code = document.createElement("span");
      code.className = "slot-code";
      code.textContent = slotDef.slot;
      row.append(left, code);
      pickHost.append(row);
    });

    const comp = FearlessSeries.evaluateComposition(picks);
    this.byId(`${side}-identity`).textContent = comp.identity;
    const meta = this.byId(`${side}-comp-meta`);
    meta.textContent = "";
    const p1 = document.createElement("div");
    p1.textContent = `Damage: ${comp.damageSplit.AD} AD / ${comp.damageSplit.AP} AP / ${comp.damageSplit.Mixed} Mix / ${comp.damageSplit.Utility} Util`;
    const p2 = document.createElement("div");
    p2.textContent = `Open Roles: ${comp.roleInfo.openRoles.join(", ") || "Complete"} · Flexes: ${comp.roleInfo.flexChamps}`;
    const p3 = document.createElement("div");
    p3.textContent = `Synergies: ${comp.synergyPairs.slice(0, 3).join(", ") || "None yet"}`;
    meta.append(p1, p2, p3);
  }

  renderRecommendations() {
    const host = this.byId("rec-list");
    host.textContent = "";
    const step = this.series.getNextStep();
    if (!step) {
      this.byId("rec-context").textContent = "Draft locked — record game winner above to advance Bo5.";
      return;
    }
    this.byId("rec-context").textContent = `Top 5 for ${step.side.toUpperCase()} ${step.type.toUpperCase()} (${step.slot}) — click to execute`;
    const recs = this.series.getRecommendations(5);
    for (const r of recs) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rec-item";
      btn.addEventListener("click", () => this.chooseChampion(r.champion.id));

      const top = document.createElement("div");
      top.className = "rec-top";
      const name = document.createElement("span");
      name.className = "rec-name";
      name.textContent = r.champion.name;
      const score = document.createElement("span");
      score.className = "rec-score";
      score.textContent = `${r.score} pts`;
      top.append(name, score);

      const ul = document.createElement("ul");
      ul.className = "rec-reasons";
      for (const reason of r.reasons) {
        const li = document.createElement("li");
        li.textContent = reason;
        ul.append(li);
      }
      btn.append(top, ul);
      host.append(btn);
    }
  }

  renderChampionGrid() {
    const host = this.byId("champ-grid");
    host.textContent = "";
    const locks = this.series.getFearlessLocks();
    const used = this.series.getCurrentGameUsedIds();
    const complete = this.series.isDraftComplete();

    const filtered = CHAMPIONS.filter((c) => {
      if (this.roleFilter !== "ALL" && !c.roles.includes(this.roleFilter)) {
        return false;
      }
      if (this.searchQuery) {
        const hay = `${c.name} ${c.roles.join(" ")} ${c.tags.join(" ")} ${c.damage}`.toLowerCase();
        if (!hay.includes(this.searchQuery)) {
          return false;
        }
      }
      return true;
    });

    for (const c of filtered) {
      const lock = locks.get(c.id);
      const usedNow = used.has(c.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `champ-tile${lock ? " is-fearless-locked" : ""}${usedNow ? " is-used-now" : ""}`;
      btn.disabled = Boolean(lock || usedNow || complete);
      btn.addEventListener("click", () => this.chooseChampion(c.id));

      const nm = document.createElement("span");
      nm.className = "tile-name";
      nm.textContent = c.name;
      const mt = document.createElement("span");
      mt.className = "tile-meta";
      mt.textContent = `${c.roles.join("/")} · ${c.damage}`;
      btn.append(nm, mt);

      const badge = document.createElement("span");
      if (lock) {
        badge.className = "tile-badge badge-lock";
        badge.textContent = `LOCKED G${lock.gameNumber}`;
      } else if (usedNow) {
        badge.className = "tile-badge badge-used";
        badge.textContent = `IN G${this.series.currentGameNumber}`;
      } else {
        badge.className = "tile-badge badge-s";
        badge.textContent = `TIER ${c.tier}`;
      }
      btn.append(badge);
      host.append(btn);
    }
  }

  renderHeatmap() {
    const host = this.byId("heatmap-table");
    host.textContent = "";
    const rows = this.series.getPoolExhaustionHeatmap();
    const table = document.createElement("table");
    table.className = "heat-table";
    table.innerHTML = "<thead><tr><th>Role</th><th>Locked</th><th>Open</th><th>S-Tier</th><th>Status</th></tr></thead>";
    const tbody = document.createElement("tbody");
    for (const r of rows) {
      const tr = document.createElement("tr");
      const cls = r.alert === "CRITICAL PINCH" ? "alert-crit" : r.alert === "Thinning" ? "alert-warn" : "alert-ok";
      tr.innerHTML = `<td><strong>${r.role}</strong></td><td>${r.locked}</td><td>${r.available}/${r.total}</td><td>${r.openSTier}</td><td><span class="alert-chip ${cls}">${r.alert}</span></td>`;
      tbody.append(tr);
    }
    table.append(tbody);
    host.append(table);
  }

  renderRadarAndWarnings() {
    const blueComp = FearlessSeries.evaluateComposition(this.series.getSideActions("blue", "pick"));
    const redComp = FearlessSeries.evaluateComposition(this.series.getSideActions("red", "pick"));
    const host = this.byId("radar-host");
    host.textContent = "";

    const axes = [
      { key: "early", label: "Early" },
      { key: "engage", label: "Engage" },
      { key: "scaling", label: "Scaling" },
      { key: "poke", label: "Poke" },
      { key: "frontline", label: "Frontline" },
    ];
    const cx = 140;
    const cy = 122;
    const maxR = 84;
    const pt = (index, val) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / axes.length;
      const r = (Math.max(0, Math.min(100, val)) / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 280 244");
    svg.setAttribute("class", "radar-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Blue vs Red 5-axis composition comparison radar");

    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.append(el);
    };

    for (const ring of [25, 50, 75, 100]) {
      const ringPts = axes.map((_, i) => pt(i, ring).map((n) => n.toFixed(1)).join(",")).join(" ");
      add("polygon", { points: ringPts, fill: "none", stroke: "#263552", "stroke-width": 1 });
    }
    axes.forEach((a, i) => {
      const [x, y] = pt(i, 100);
      add("line", { x1: cx, y1: cy, x2: x.toFixed(1), y2: y.toFixed(1), stroke: "#263552", "stroke-width": 1 });
      const [lx, ly] = pt(i, 118);
      add("text", { x: lx.toFixed(1), y: ly.toFixed(1), fill: "#cbd5e1", "font-size": 11, "text-anchor": "middle", "dominant-baseline": "middle" }, a.label);
    });

    const bluePts = axes.map((a, i) => pt(i, blueComp.axes[a.key]).map((n) => n.toFixed(1)).join(",")).join(" ");
    const redPts = axes.map((a, i) => pt(i, redComp.axes[a.key]).map((n) => n.toFixed(1)).join(",")).join(" ");
    add("polygon", { points: bluePts, fill: "rgba(0,163,224,0.28)", stroke: "#00a3e0", "stroke-width": 2 });
    add("polygon", { points: redPts, fill: "rgba(239,68,68,0.24)", stroke: "#ef4444", "stroke-width": 2 });
    host.append(svg);

    const warnHost = this.byId("warnings-box");
    warnHost.textContent = "";
    for (const w of blueComp.warnings) {
      if (w === "No champions picked yet.") continue;
      const p = document.createElement("p");
      p.textContent = `Blue Warning: ${w}`;
      warnHost.append(p);
    }
    for (const w of redComp.warnings) {
      if (w === "No champions picked yet.") continue;
      const p = document.createElement("p");
      p.textContent = `Red Warning: ${w}`;
      warnHost.append(p);
    }
  }

  renderHistoryAndScouting() {
    const scout = this.byId("scouting-notes");
    scout.textContent = "";
    const b = this.series.blueProfile;
    const r = this.series.redProfile;
    scout.innerHTML = `<div><strong>${b.shortName} (${Math.round(b.blueSideWinRate * 100)}% Blue WR):</strong> ${b.notes}</div><div style="margin-top:6px;"><strong>${r.shortName} (${Math.round(r.redSideWinRate * 100)}% Red WR):</strong> ${r.notes}</div>`;

    const log = this.byId("history-log");
    log.textContent = "";
    if (this.series.completedGames.length === 0) {
      const empty = document.createElement("div");
      empty.className = "history-item";
      empty.textContent = "No completed Bo5 games yet. Complete Game 1 or click 'Load GRID Game 1–2 Sample' to test deep Fearless pool pressure.";
      log.append(empty);
      return;
    }
    for (const g of this.series.completedGames) {
      const div = document.createElement("div");
      div.className = "history-item";
      const blueNames = g.bluePicks.map((id) => CHAMPION_BY_ID[id]?.name).join(", ");
      const redNames = g.redPicks.map((id) => CHAMPION_BY_ID[id]?.name).join(", ");
      div.innerHTML = `<strong>Game ${g.gameNumber} (${g.winnerSide.toUpperCase()} WIN) — 10 Locked:</strong><div>Blue: ${blueNames}</div><div>Red: ${redNames}</div>`;
      log.append(div);
    }
  }
}

new FearlessApp();
