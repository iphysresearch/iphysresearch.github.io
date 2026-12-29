/* v1.8 inference provenance card. Loaded lazily by the v2 component shell. */
(function(root){
  'use strict';
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function mount(host,payload){
    if(!host||!root.GWLabInference18) return null;
    const report=root.GWLabInference18.audit(payload||{});
    const card=host.ownerDocument.createElement('section');
    card.className='gw-inference18-card';
    card.dataset.level=report.level;
    card.dataset.status=report.status;
    card.innerHTML='<strong>'+esc(report.label)+'</strong><span class="gw-inference18-status">'+esc(report.status)+'</span><p>'+esc(report.disclaimer)+'</p>';
    host.replaceChildren(card);
    return {report,element:card};
  }
  root.GWLabInferencePanel18={version:'1.8.0',mount};
  if(typeof module==='object'&&module.exports)module.exports=root.GWLabInferencePanel18;
})(typeof globalThis!=='undefined'?globalThis:this);
