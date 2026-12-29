(function (root) {
  'use strict';
  const cfg = root.GWLabV20Config || {};
  const byId = id => document.getElementById(id);
  async function boot() {
    const status = byId('gw20-status'), frame = byId('gw20-legacy');
    const set = text => { if (status) status.textContent = text; };
    try {
      const manifest = await fetch('./RELEASE.json', { cache: 'no-store' }).then(r => { if (!r.ok) throw Error('RELEASE.json HTTP ' + r.status); return r.json(); });
      root.GWLabV20Release = manifest;
      set('v2.0 · manifest ' + manifest.version + ' · ' + manifest.total_bytes + ' bytes');
    } catch (err) { set('发布清单不可用 · ' + err.message); }
    // api_switch20 is present in the shell. The scientific v1.8 audit module
    // is loaded on demand when the controlled path is selected.
    const inference = root.GWLabInference20 || root.GWLabInference18;
    if (!inference) throw new Error('inference boundary unavailable');
    const select = byId('gw20-api-mode'), endpoint = byId('gw20-api-endpoint'), apiText = byId('gw20-api-status');
    function apply() {
      const state = inference.setConfig({ mode: select.value, endpoint: endpoint.value.trim() });
      if (state.mode === 'controlled-api' && root.GWLabLazy20) root.GWLabLazy20.load('inference18').catch(err => { apiText.textContent = 'v1.8 science component load failed · ' + err.message; });
      apiText.textContent = state.mode === 'controlled-api' ? (state.strictAvailable ? '受控 API 已配置 · 严格 Bayesian 可用' : '受控 API 待配置') : '静态前端 · 仅教学近似和摘要';
    }
    select.onchange = apply; endpoint.onchange = apply; apply();
    if (frame) { frame.src = cfg.legacyPath || './legacy/gwlab-v1.7.html'; frame.loading = 'lazy'; frame.onload = () => { frame.dataset.ready = 'true'; }; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true }); else boot();
})(globalThis);
