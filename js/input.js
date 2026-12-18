/* ============================================================
   input.js — keyboard flight, orbital camera (drag to orbit
   around the focus, wheel to zoom), click-to-select, touch.
   Flight model: you fly where the camera looks.
     W/S forward/back · A/D strafe · E/Q up/down · SHIFT warp
   ============================================================ */
const keys={};
const mouse={sx:innerWidth/2, sy:innerHeight/2, down:false, dragging:false, moved:0, lastX:0, lastY:0};
let touchWarp=false;
/* analogue touch flight: joystick (fwd/right, -1..1) + climb/dive + brake pad */
const touchFly={fwd:0, right:0, up:0};
let touchBrake=false;

/* tiny haptic helper — silently ignored on browsers without vibration */
function haptic(p){
  try{
    if(!navigator.vibrate) return;
    // avoid console warnings before the player's first interaction
    if(navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    navigator.vibrate(p);
  }catch(e){}
}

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
function clearFlightInput(){
  for(const k in keys) keys[k]=false;
  touchWarp=false; touchBrake=false;
  touchFly.fwd=touchFly.right=touchFly.up=0;
  const knob=document.getElementById('stickKnob');
  if(knob) knob.style.transform='translate(-50%,-50%)';
  const base=document.getElementById('stickBase');
  if(base) base.classList.remove('active');
}
addEventListener('blur', clearFlightInput);

function initPointer(canvas){
  /* Multi-pointer: one finger = orbit, two fingers = pinch-zoom. */
  const active=new Map();
  let pinchStart=0, pinchDist0=0;
  const twoFingerDist=()=>{
    const p=[...active.values()];
    return (p.length<2)?0:Math.hypot(p[0].x-p[1].x, p[0].y-p[1].y);
  };
  const selectAt=(e)=>{
    if(G.mode!=='system') return;
    // tap/click-select nearest body to cursor (screen space)
    let best=null, bestD=Infinity;
    const touch=isTouchUI();
    for(const rec of G.screenBodies){
      const d=Math.hypot(rec.x-e.clientX, rec.y-e.clientY);
      const thresh=Math.max(rec.r+4, touch?28:15);
      if(d<thresh && d<bestD){ best=rec.body; bestD=d; }
    }
    if(best){
      selectBody(best);
      AudioEngine.pluck(740);
      haptic(8);
    }
  };

  canvas.addEventListener('pointerdown', e=>{
    active.set(e.pointerId,{x:e.clientX,y:e.clientY});
    try{ canvas.setPointerCapture(e.pointerId); }catch(err){}
    if(active.size>=2){
      // second finger down: cancel any orbit and start pinching
      pinchStart=twoFingerDist();
      pinchDist0=G.cam.dist;
      mouse.down=false; mouse.dragging=true;
      return;
    }
    mouse.down=true; mouse.dragging=false; mouse.moved=0;
    mouse.lastX=e.clientX; mouse.lastY=e.clientY; mouse.sx=e.clientX; mouse.sy=e.clientY;
  });
  canvas.addEventListener('pointermove', e=>{
    if(active.has(e.pointerId)) active.set(e.pointerId,{x:e.clientX,y:e.clientY});
    mouse.sx=e.clientX; mouse.sy=e.clientY;
    if(active.size>=2){
      const d=twoFingerDist();
      if(pinchStart>6 && d>6) G.cam.dist=clamp(pinchDist0*pinchStart/d, 42, 6500);
      mouse.dragging=true;
      return;
    }
    if(!mouse.down) return;
    const dx=e.clientX-mouse.lastX, dy=e.clientY-mouse.lastY;
    mouse.moved+=Math.abs(dx)+Math.abs(dy);
    const deadzone=isTouchUI()?9:4;
    if(mouse.moved>deadzone){
      mouse.dragging=true;
      // orbit the camera around the current focus
      G.cam.yaw   -= dx*0.0052;
      G.cam.pitch  = clamp(G.cam.pitch + dy*0.0052, -1.38, 1.38);
    }
    mouse.lastX=e.clientX; mouse.lastY=e.clientY;
  });
  const releasePointer=e=>{
    const wasTracked=active.delete(e.pointerId);
    if(!wasTracked) return;
    if(active.size<2) pinchStart=0;
    if(active.size===1){
      // keep orbiting with the remaining finger after a pinch
      const p=[...active.values()][0];
      mouse.down=true; mouse.lastX=p.x; mouse.lastY=p.y;
      mouse.dragging=true;
      return;
    }
    if(active.size===0){
      mouse.down=false;
      if(e.type==='pointerup' && !mouse.dragging) selectAt(e);
      mouse.dragging=false;
    }
  };
  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);
  canvas.addEventListener('wheel', e=>{
    e.preventDefault();
    G.cam.dist=clamp(G.cam.dist*Math.exp(e.deltaY*0.0011), 42, 6500);
  }, {passive:false});
  canvas.addEventListener('contextmenu', e=>e.preventDefault());
}

/* on-screen warp hold button (mouse + touch) */
function initWarpButton(btn){
  if(!btn) return;
  const on=e=>{ e.preventDefault(); touchWarp=true; btn.classList.add('held'); haptic(12); };
  const off=()=>{ touchWarp=false; btn.classList.remove('held'); };
  btn.addEventListener('pointerdown', on);
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev, off));
}

/* Virtual joystick: drag inside the base to fly & strafe (analogue). */
function initTouchStick(base, knob){
  if(!base || !knob) return;
  let pointerId=null;
  const reset=()=>{
    touchFly.fwd=0; touchFly.right=0;
    knob.style.transform='translate(-50%,-50%)';
    base.classList.remove('active');
    pointerId=null;
  };
  const move=e=>{
    const r=base.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height/2;
    const maxR=Math.max(26,r.width*0.28);
    let dx=e.clientX-cx, dy=e.clientY-cy;
    const len=Math.hypot(dx,dy);
    if(len>maxR){ dx=dx/len*maxR; dy=dy/len*maxR; }
    knob.style.transform=`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    let nx=dx/maxR, ny=-dy/maxR;                 // screen up = forward
    const nl=Math.hypot(nx,ny), dead=0.14;
    if(nl<dead){ touchFly.fwd=0; touchFly.right=0; return; }
    const scaled=Math.min(1,(nl-dead)/(1-dead))/nl;
    touchFly.right=clamp(nx*scaled,-1,1);
    touchFly.fwd=clamp(ny*scaled,-1,1);
  };
  base.addEventListener('pointerdown', e=>{
    e.preventDefault();
    pointerId=e.pointerId;
    try{ base.setPointerCapture(pointerId); }catch(err){}
    base.classList.add('active');
    haptic(6);
    move(e);
  });
  base.addEventListener('pointermove', e=>{
    if(pointerId!==e.pointerId) return;
    e.preventDefault();
    move(e);
  });
  const off=e=>{ if(pointerId!==e.pointerId) return; reset(); };
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>base.addEventListener(ev, off));
  addEventListener('blur', reset);
}

/* Hold-to-act buttons (climb, dive, brake). */
function initTouchHold(btn, onDown, onUp){
  if(!btn) return;
  const on=e=>{
    e.preventDefault();
    btn.classList.add('held');
    try{ btn.setPointerCapture(e.pointerId); }catch(err){}
    if(onDown) onDown();
  };
  const off=()=>{ btn.classList.remove('held'); if(onUp) onUp(); };
  btn.addEventListener('pointerdown', on);
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>btn.addEventListener(ev, off));
}
function initTouchFlight(upBtn, downBtn, brakeBtn){
  initTouchHold(upBtn, ()=>{ touchFly.up=1; }, ()=>{ touchFly.up=0; });
  initTouchHold(downBtn, ()=>{ touchFly.up=-1; }, ()=>{ touchFly.up=0; });
  initTouchHold(brakeBtn, ()=>{ touchBrake=true; haptic(10); }, ()=>{ touchBrake=false; });
}

/* read current thrust input in camera space -> world vector (or null) */
function readThrustVector(){
  const cam=G.cam;
  let f=touchFly.fwd, r=touchFly.right, u=touchFly.up;
  if(keys['KeyW']||keys['ArrowUp']) f+=1;
  if(keys['KeyS']||keys['ArrowDown']) f-=1;
  if(keys['KeyD']||keys['ArrowRight']) r+=1;
  if(keys['KeyA']||keys['ArrowLeft']) r-=1;
  if(keys['KeyE']) u+=1;
  if(keys['KeyQ']) u-=1;
  if(Math.abs(f)<0.001&&Math.abs(r)<0.001&&Math.abs(u)<0.001) return null;
  const v={
    x:cam.fwd.x*f + cam.right.x*r + cam.up.x*u,
    y:cam.fwd.y*f + cam.right.y*r + cam.up.y*u,
    z:cam.fwd.z*f + cam.right.z*r + cam.up.z*u,
  };
  return V3.norm(v);
}
function isBraking(){ return !!(keys['Space']||touchBrake); }
