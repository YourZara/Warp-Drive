/* Flight deck interactions — intentionally separate from the simulation. */
const bookmarkKey='warp-drive-bookmarks-v1';
const bookmarks=new Set();
try{
  const stored=JSON.parse(localStorage.getItem(bookmarkKey)||'[]');
  if(Array.isArray(stored)) for(const id of stored) if(allDestinations().some(d=>d.id===id)) bookmarks.add(id);
}catch(_){}
function searchDestinations(destinations, query, filter, saved, visited){
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return destinations.filter(d=>{
    if(filter==='system'&&d.siteKind || filter==='site'&&!d.siteKind ||
       filter==='saved'&&!saved.has(d.id) || filter==='unvisited'&&visited.has(d.id)) return false;
    const hay=[d.name,d.tagline,d.siteKind,...d.planets.map(p=>p.name+' '+p.type)].join(' ').toLowerCase();
    return words.every(word=>hay.includes(word));
  }).sort((a,b)=>a.ly-b.ly);
}
function setMobilePanel(id){
  document.querySelectorAll('.flight-panel').forEach(el=>el.classList.toggle('active-panel',el.id===id));
  document.querySelectorAll('[data-panel]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.panel===id)));
}
function photoMode(on){
  document.body.classList.toggle('photo-mode',on);
  G.photoMode=on;
  $('btnPhotoMode').setAttribute('aria-pressed',String(on));
  if(on) setMobilePanel(null);
}
function applyBookmarkButton(){
  const button=$('btnBookmark');
  const saved=bookmarks.has(galSelectedId);
  button.setAttribute('aria-pressed',String(saved));
  button.textContent=saved?'★ Bookmarked — remove':'☆ Bookmark destination';
}
function renderDestinationResults(){
  const box=$('galResults'), query=$('galSearch').value, filter=$('galFilter').value;
  box.replaceChildren();
  box.hidden=!query.trim()&&filter==='all';
  if(box.hidden) return;
  const matches=searchDestinations(allDestinations(),query,filter,bookmarks,G.visited);
  if(!matches.length){
    const empty=document.createElement('p'); empty.className='logEmpty';empty.textContent='No matching destinations.';box.append(empty);return;
  }
  for(const d of matches.slice(0,60)){
    const button=document.createElement('button');button.className='gal-result';button.dataset.destination=d.id;
    const name=document.createElement('span'); name.textContent=(bookmarks.has(d.id)?'★ ':'')+d.name;
    const distance=document.createElement('small');distance.textContent=d.ly===0?'Home':fmtLy(d.ly);
    button.append(name,distance);
    button.addEventListener('click',()=>{
      selectGalaxySystem(d.id); drawGalaxy(performance.now());
      $('galRight').scrollIntoView({block:'nearest',behavior:'instant'});
    });
    box.append(button);
  }
  if(matches.length>60){
    const note=document.createElement('p');note.className='logEmpty';note.textContent=matches.length+' matches • refine your search';box.append(note);
  }
}
function bindFlightDeck(){
  document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{
    const active=b.getAttribute('aria-pressed')==='true';
    setMobilePanel(active?null:b.dataset.panel);
  }));
  $('btnPhotoMode').onclick=()=>photoMode(true);
  $('btnReturnPhoto').onclick=()=>photoMode(false);
  $('btnPhotoShot').onclick=()=>{render(performance.now());$('btnShot').click();};
  $('btnAutoFlight').onclick=()=>toggleAutopilot(G.selected?.kind==='planet'?G.selected:null);
  const brake=$('btnBrakeFlight');
  const releaseBrake=()=>{touchState.brake=false;brake.classList.remove('held');};
  brake.addEventListener('pointerdown',e=>{
    e.preventDefault();brake.setPointerCapture(e.pointerId);touchState.brake=true;brake.classList.add('held');
    autopilotOff();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(event=>brake.addEventListener(event,releaseBrake));
  addEventListener('blur',releaseBrake);
  $('galSearch').addEventListener('input',renderDestinationResults);
  $('galFilter').addEventListener('change',renderDestinationResults);
  $('btnBookmark').onclick=()=>{
    if(bookmarks.has(galSelectedId)) bookmarks.delete(galSelectedId);
    else bookmarks.add(galSelectedId);
    try{localStorage.setItem(bookmarkKey,JSON.stringify([...bookmarks]));}catch(_){}
    applyBookmarkButton();renderDestinationResults();
  };
  addEventListener('keydown',e=>{
    if(e.repeat||isEditableTarget(e.target)) return;
    if(e.code==='KeyP'&&!document.querySelector('.modal.open')) photoMode(!G.photoMode);
    if(e.code==='Escape'||e.code==='KeyM'||e.code==='KeyB'||e.code==='KeyH'){
      if(G.photoMode) photoMode(false);
      if(e.code==='Escape') setMobilePanel(null);
    }
  });
  let lastModal=null, returnFocus=null;
  const modalObserver=new MutationObserver(()=>{
    const modal=document.querySelector('.modal.open');
    if(modal===lastModal) return;
    if(modal){
      if(!lastModal) returnFocus=document.activeElement;
      setMobilePanel(null); clearFlightInputs();
      // Move focus into new dialog without scrolling the document.
      const control=modal.querySelector('button,input,select');
      if(control) control.focus({preventScroll:true});
      if(modal.id==='galaxyModal') renderDestinationResults();
    } else if(returnFocus?.isConnected){returnFocus.focus({preventScroll:true});returnFocus=null;}
    lastModal=modal;
  });
  document.querySelectorAll('.modal').forEach(el=>modalObserver.observe(el,{attributes:true,attributeFilter:['class']}));
  document.addEventListener('keydown',e=>{
    const modal=document.querySelector('.modal.open');
    if(e.key!=='Tab'||!modal) return;
    const controls=[...modal.querySelectorAll('button:not(:disabled),input:not([type=hidden]),select,[tabindex="0"]')].filter(x=>x.getClientRects().length);
    if(!controls.length)return;
    const first=controls[0],last=controls[controls.length-1];
    if(e.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){e.preventDefault();last.focus();}
    if(!e.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){e.preventDefault();first.focus();}
  });
  const mq=matchMedia('(max-width:850px), (pointer:coarse)');
  mq.addEventListener?.('change',()=>setMobilePanel(null));
  applyBookmarkButton();
}
bindFlightDeck();
