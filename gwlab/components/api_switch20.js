/* v2.0 inference transport boundary.
 * Strict Bayesian likelihoods, private template banks and unpublished data are
 * API-only. The static mode reports the boundary and never labels a summary as
 * a strict posterior.
 */
(function (root) {
  'use strict';
  const MODES = Object.freeze(['static', 'controlled-api']);
  const LEVELS = Object.freeze({
    teachingApproximation: 'teaching approximation',
    pooledSummary: 'equal-weight pooled summary',
    sampleGridConsensus: 'sample-grid consensus',
    strictBayesian: 'strict Bayesian posterior'
  });
  let config = { mode: 'static', endpoint: '', timeoutMs: 30000, apiVersion: 'gwlab-inference/v1' };
  const finite = Number.isFinite;
  function setConfig(patch = {}) {
    const next = { ...config, ...patch };
    if (!MODES.includes(next.mode)) throw new Error('unsupported inference mode');
    config = next;
    return state();
  }
  function state() { return { ...config, levels: LEVELS, strictAvailable: config.mode === 'controlled-api' && /^https?:/i.test(config.endpoint) }; }
  async function infer(request, options = {}) {
    if (config.mode !== 'controlled-api') return {
      ok: false, mode: 'static', level: options.level || 'sampleGridConsensus',
      approximation: 'static front-end boundary',
      message: '严格联合似然、私有模板库和未发表数据只在受控 API 运行'
    };
    if (!/^https?:/i.test(config.endpoint)) throw new Error('controlled inference API endpoint is not configured');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), options.timeoutMs || config.timeoutMs);
    try {
      const response = await fetch(config.endpoint.replace(/\/$/, '') + '/infer', {
        method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json', 'x-gwlab-api-version': config.apiVersion },
        body: JSON.stringify({ schema: 'gwlab.inference.request.v1', ...request }), signal: controller.signal
      });
      if (!response.ok) throw new Error('controlled inference API HTTP ' + response.status);
      const result = await response.json();
      const validV20 = result && result.schema === 'gwlab.inference.response.v1' && result.level === 'strictBayesian';
      const validV18 = result && result.contract === 'gwlab.controlled-inference.v1' && result.access === 'controlled' && result.level === 'strict_bayesian';
      if (!validV20 && !validV18) throw new Error('controlled API did not return a strict Bayesian response contract');
      if (validV18 && root.GWLabInference18?.audit) { const audit = root.GWLabInference18.audit(result); if (!audit.passed) throw new Error('controlled inference audit failed'); result.audit = audit; }
      return result;
    } finally { clearTimeout(timer); }
  }
  function classify(level, meta = {}) {
    const allowed = Object.prototype.hasOwnProperty.call(LEVELS, level);
    if (!allowed) throw new Error('unknown inference evidence level');
    return { level, label: LEVELS[level], provenance: meta.provenance || 'local', strict: level === 'strictBayesian', approximation: level === 'strictBayesian' ? null : (meta.approximation || LEVELS[level]) };
  }
  root.GWLabInference20 = { MODES, LEVELS, setConfig, state, infer, classify };
})(typeof globalThis !== 'undefined' ? globalThis : this);
