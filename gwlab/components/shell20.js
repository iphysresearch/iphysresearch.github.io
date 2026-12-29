(function (root) {
  'use strict';
  const template = document.getElementById('gw20-frame');
  const frame = template.content.firstElementChild;
  const loader = document.getElementById('loading');
  const cfg = root.GWLabV20Config;
  root.GWLabInference20.setConfig({mode:'static',endpoint:''});
  const route = () => root.location.hash || '#teach';
  const target = cfg.legacyPath;
  const status = loader.querySelector('span');
  function delayed(){
    status.textContent='场景仍在载入。请检查网络和浏览器的 WebGL 支持。';
  }
  const timer=setTimeout(delayed,30000);
  frame.addEventListener('load', () => {
    clearTimeout(timer);
    try {
      if (frame.contentWindow.location.href === 'about:blank') return;
      if (!frame.contentWindow.gwLab) { delayed(); return; }
      const sync=()=>{
        if (frame.contentWindow.location.hash!==route()) frame.contentWindow.location.replace(new URL(target+route(),location.href).href);
      };
      root.addEventListener('hashchange',sync);
      sync();
      // A shared link can open one named experiment. Handle only controls of
      // its initial route, after the real iframe has initialized its stores.
      const query=new URL(root.location.href).searchParams,view=query.get('view');
      const doc=frame.contentDocument, el=k=>doc.getElementById('gw-'+k);
      const input=(elm,v,type)=>{
        if(!elm || elm.value===v)return;
        elm.value=v;
        elm.dispatchEvent(new frame.contentWindow.Event(type,{bubbles:true}));
      };
      if(route()==='#inference'&&view==='dwd')doc.querySelector('[data-mode9=space]')?.click();
      if(route()==='#space'&&view==='mosa')input(el('r-path'),'30000','input');
      if(route()==='#gw150914'&&view==='merger'){
        const pos=query.get('frame'),field=query.get('field'),nr=query.get('nr');
        if(/^[0-9]{1,3}$/.test(pos)&&Number(pos)<=916)input(el('mindex'),pos,'input');
        if(['ricci','enn','wave','rays','volume','radiation'].includes(field))input(el('nrfield'),field,'change');
        if(['0180','0305','0306'].includes(nr))input(el('nrcase'),nr,'change');
      }
    } catch (err) {
      // file:// frames have opaque origins. Initial route is in src.
      if (location.protocol!=='file:') { delayed(); return; }
    }
    frame.dataset.ready='true';
    loader.hidden=true;
  });
  // Set the initial scene before attaching the frame. During history traversal
  // an empty live iframe can start restoring its own URL and fetch twice.
  frame.src=target+route();
  template.replaceWith(frame);
  if(location.protocol!=='file:')fetch('./RELEASE.json',{cache:'no-store'})
    .then(r=>r.ok?r.json():null).then(value=>{root.GWLabV20Release=value}).catch(()=>{});
})(globalThis);
