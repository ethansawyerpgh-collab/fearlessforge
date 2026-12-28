// 90-Second Guided Judge Demo Presenter (`demo-tour.js`) — FearlessForge ($25k+ Cloud9 x JetBrains)
(function initDemoTour() {
  const STEPS = [
    {
      title: 'Step 1/4 · Import Live GRID Bo5 Series (20 Fearless Locks)',
      cue: 'Say: "Loading a real Game 1-2 GRID series instantly locks all 20 played champions across roles under 2026 True Fearless rules."',
      run: () => { document.getElementById('btn-load-grid-sample')?.click(); },
    },
    {
      title: 'Step 2/4 · Explainable Coach Pick/Ban Engine',
      cue: 'Say: "Watch FearlessForge score comfort, synergy, counter-edge, and role-pool exhaustion to recommend the exact optimal Game 3 step."',
      run: () => { document.getElementById('btn-auto-step')?.click(); },
    },
    {
      title: 'Step 3/4 · Advance Live Draft Step',
      cue: 'Say: "Every pick updates the 5-axis team comp radar (Engage, Poke, Scaling, Frontline, AP/AD Balance) in real time."',
      run: () => { document.getElementById('btn-auto-step')?.click(); },
    },
    {
      title: 'Step 4/4 · Simulate Full Game 3 Draft & Lock Next Map',
      cue: 'Say: "Simulate the remaining draft to see all 30 Fearless locks heading into Game 4 — zero black-box guessing for Cloud9 coaches."',
      run: () => { document.getElementById('btn-auto-game')?.click(); },
    },
  ];

  function mount() {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;font-family:inherit;max-width:340px;';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = '▶ 90s Demo Tour';
    toggle.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45);';
    const card = document.createElement('div');
    card.hidden = true;
    card.style.cssText = 'margin-bottom:8px;background:#0b1220;border:1px solid #38bdf8;border-radius:10px;padding:12px 14px;color:#e2e8f0;box-shadow:0 14px 36px rgba(0,0,0,.6);font-size:12.5px;';

    let idx = 0;
    const render = () => {
      const s = STEPS[idx];
      card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="color:#38bdf8">${s.title}</strong><button type="button" id="dt-close" style="background:none;border:0;color:#94a3b8;cursor:pointer;font-size:15px;">&times;</button></div><p style="margin:0 0 10px;color:#cbd5e1;line-height:1.45;">${s.cue}</p><div style="display:flex;gap:6px;justify-content:flex-end;"><button type="button" id="dt-prev" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:5px 10px;cursor:pointer;font-size:11.5px;">Back</button><button type="button" id="dt-next" style="background:#38bdf8;color:#06121f;border:0;border-radius:6px;padding:5px 12px;font-weight:700;cursor:pointer;font-size:11.5px;">${idx === STEPS.length - 1 ? 'Restart' : 'Next Step →'}</button></div>`;
      card.querySelector('#dt-close').onclick = () => { card.hidden = true; };
      card.querySelector('#dt-prev').onclick = () => { idx = (idx - 1 + STEPS.length) % STEPS.length; render(); STEPS[idx].run(); };
      card.querySelector('#dt-next').onclick = () => { idx = (idx + 1) % STEPS.length; render(); STEPS[idx].run(); };
    };
    toggle.onclick = () => { card.hidden = !card.hidden; if (!card.hidden) { render(); STEPS[idx].run(); } };
    wrap.append(card, toggle);
    document.body.append(wrap);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
