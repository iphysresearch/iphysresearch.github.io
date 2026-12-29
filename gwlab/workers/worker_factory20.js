/* v2.0 Worker factory used by the controlled component loader. */
(function (root) {
  'use strict';
  function create(url, options = {}) {
    if (typeof Worker === 'undefined') throw new Error('Worker unavailable in this browser');
    return new Worker(new URL(url, root.location.href), { type: options.type || 'classic', name: options.name || 'gwlab-v2-worker' });
  }
  root.GWLabWorkerFactory20 = { create };
})(typeof globalThis !== 'undefined' ? globalThis : this);
