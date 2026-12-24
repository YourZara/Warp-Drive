/* ============================================================
   input.js — keyboard flight, orbital camera (drag to orbit
   around the focus, wheel to zoom), click-to-select, touch.
   Flight model: you fly where the camera looks.
     W/S forward/back · A/D strafe · E/Q up/down · SHIFT warp
   ============================================================ */
const keys={};
const mouse={sx:innerWidth/2, sy:innerHeight/2, down:false, dragging:false, moved:0, lastX:0, lastY:0};
let touchWarp=false;

function warpIsHeld(){
  return !!(keys['ShiftLeft']||keys['ShiftRight']||touchWarp);
}
function isEditableTarget(t){
  if(!t) return false;
  const tag=t.tagName;
  return tag==='INPUT' || tag==='TEXTAREA' || tag==='SELECT' || !!t.isContentEditable;
}

addEventListener('keydown', e=>{
  // While typing in a field, let the browser handle keys (spaces, letters, arrows)
  // instead of flying the ship or firing shortcuts.
  if(isEditableTarget(e.target)){
    if(e.code==='Escape' && typeof e.target.blur==='function'){ e.target.blur(); }
    else return;
  }
  if(e.code==='Escape' || e.code==='KeyM' || e.code==='KeyB' || e.code==='KeyH'){} else {
    const modalOpen=['galaxyModal','settingsModal','helpModal','logbookModal','shipModal']
      .some(id=>document.getElementById(id)?.classList.contains('open'));
    if(modalOpen) return;
  }
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  if(e.repeat){ keys[e.code]=true; return; }
  keys[e.code]=true;
  if(e.code==='KeyC') setFocusMode(G.cam.focus==='ship'?'body':'ship');
  if(e.code==='KeyV') cycleFocus();
  if(e.code==='KeyO') setFocusMode('overview');
  if(e.code==='KeyF') toggleAutopilot(G.selected && G.selected.kind==='planet'?G.selected:null);
  if(e.code==='KeyM') toggleGalaxy();
  if(e.code==='KeyB' && typeof toggleLogbook==='function') toggleLogbook();
  if(e.code==='KeyL') cycleShip();
  if(e.code==='Escape'){
    if(G.mode==='travel'){ abortTravel(); }
    else { autopilotOff(); document.getElementById('galaxyModal')?.classList.remove('open'); document.getElementById('shipModal')?.classList.remove('open'); document.getElementById('settingsModal')?.classList.remove('open'); document.getElementById('helpModal')?.classList.remove('open'); document.getElementById('logbookModal')?.classList.remove('open'); }
  }
  if(e.code==='KeyH') toggleHelp();
});
addEventListener('keyup', e=>{ keys[e.code]=false; });
addEventListener('blur', ()=>{ for(const k in keys) keys[k]=false; touchWarp=false; });

function initPointer(canvas){
  canvas.addEventListener('pointerdown', e=>{
    mouse.down=true; mouse.dragging=false; mouse.moved=0;
    mouse.lastX=e.clientX; mouse.lastY=e.clientY; mouse.sx=e.clientX; mouse.sy=e.clientY;
    try{ canvas.setPointerCapture(e.pointerId); }catch(err){}
  });
  canvas.addEventListener('pointermove', e=>{
    mouse.sx=e.clientX; mouse.sy=e.clientY;
    if(!mouse.down) return;
    const dx=e.clientX-mouse.lastX, dy=e.clientY-mouse.lastY;
    mouse.moved+=Math.abs(dx)+Math.abs(dy);
    if(mouse.moved>4){
      mouse.dragging=true;
      // orbit the camera around the current focus
      G.cam.yaw   -= dx*0.0052;
      G.cam.pitch  = clamp(G.cam.pitch + dy*0.0052, -1.38, 1.38);
    }
    mouse.lastX=e.clientX; mouse.lastY=e.clientY;
  });
  canvas.addEventListener('pointerup', e=>{
    mouse.down=false;
    if(!mouse.dragging && G.mode==='system'){
      // click-select nearest body to cursor (screen space)
      let best=null, bestD=Infinity;
      for(const rec of G.screenBodies){
        const d=Math.hypot(rec.x-e.clientX, rec.y-e.clientY);
        const thresh=Math.max(rec.r+4, 15);
        if(d<thresh && d<bestD){ best=rec.body; bestD=d; }
      }
      if(best){
        selectBody(best);
        AudioEngine.pluck(740);
      }
    }
    mouse.dragging=false;
  });
  canvas.addEventListener('wheel', e=>{
    e.preventDefault();
    G.cam.dist=clamp(G.cam.dist*Math.exp(e.deltaY*0.0011), 0.0005, 500000); // AU
  }, {passive:false});
  canvas.addEventListener('contextmenu', e=>e.preventDefault());
}

/* on-screen warp hold button (mouse + touch) */
function initWarpButton(btn){
  if(!btn) return;
  const on=e=>{ e.preventDefault(); touchWarp=true; btn.classList.add('held'); };
  const off=()=>{ touchWarp=false; btn.classList.remove('held'); };
  btn.addEventListener('pointerdown', on);
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev, off));
}

/* read current thrust input in camera space -> world vector (or null) */
function readThrustVector(){
  const cam=G.cam;
  let f=0, r=0, u=0;
  if(keys['KeyW']||keys['ArrowUp']) f+=1;
  if(keys['KeyS']||keys['ArrowDown']) f-=1;
  if(keys['KeyD']||keys['ArrowRight']) r+=1;
  if(keys['KeyA']||keys['ArrowLeft']) r-=1;
  if(keys['KeyE']) u+=1;
  if(keys['KeyQ']) u-=1;
  if(f===0&&r===0&&u===0) return null;
  const v={
    x:cam.fwd.x*f + cam.right.x*r + cam.up.x*u,
    y:cam.fwd.y*f + cam.right.y*r + cam.up.y*u,
    z:cam.fwd.z*f + cam.right.z*r + cam.up.z*u,
  };
  return V3.norm(v);
}
function isBraking(){ return !!keys['Space']; }
