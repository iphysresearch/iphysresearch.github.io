/* v2.0 browser component and Worker lazy loader. */
(function (root) {
  'use strict';
  const registry = new Map();
  const loaded = new Map();
  const workers = new Map();
  const base = () => root.GWLabV20Config?.assetBase || './';
  const resolve = value => new URL(value, new URL(base(), root.location?.href || 'http://localhost/')).href;
  function register(name, descriptor) {
    if (!name || !descriptor || typeof descriptor !== 'object') throw new TypeError('component descriptor required');
    registry.set(String(name), { ...descriptor, name: String(name) });
    return registry.get(String(name));
  }
  function descriptor(name) {
    const d = registry.get(String(name));
    if (!d) throw new Error('unknown v2 component: ' + name);
    return d;
  }
  async function load(name) {
    const d = descriptor(name);
    if (loaded.has(name)) return loaded.get(name);
    let promise;
    if (d.module) promise = import(resolve(d.module));
    else if (d.script) promise = new Promise((ok, fail) => {
      const s = document.createElement('script'); s.src = resolve(d.script); s.async = true;
      s.onload = () => ok(root[d.global] || true); s.onerror = () => fail(new Error('component load failed: ' + name));
      document.head.appendChild(s);
    });
    else throw new Error('component has no module or script: ' + name);
    loaded.set(name, promise);
    try { return await promise; } catch (err) { loaded.delete(name); throw err; }
  }
  function worker(name, options = {}) {
    const d = descriptor(name);
    if (!d.worker) throw new Error('component is not a Worker: ' + name);
    const key = options.key || name;
    if (workers.has(key)) return workers.get(key);
    const w = new Worker(resolve(d.worker), { type: d.workerType || 'classic', name: key });
    workers.set(key, w);
    return w;
  }
  function releaseWorker(key) { const w = workers.get(key); if (w) { w.terminate(); workers.delete(key); return true; } return false; }
  function status() { return { registered: [...registry.keys()], loaded: [...loaded.keys()], workers: [...workers.keys()] }; }
  root.GWLabLazy20 = { register, descriptor, load, worker, releaseWorker, status, resolve };
})(typeof globalThis !== 'undefined' ? globalThis : this);
