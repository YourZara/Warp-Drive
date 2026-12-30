/* ============================================================
   input.js — keyboard flight, orbital camera (drag to orbit
   around the focus, wheel to zoom), click-to-select, touch.
   Flight model: you fly where the camera looks.
     W/S forward/back · A/D strafe · E/Q up/down · SHIFT warp
   ============================================================ */
const keys={};
const mouse={sx:innerWidth/2, sy:innerHeight/2, down:false, dragging:false, moved:0, lastX:0, lastY:0};
let touchWarp=false;
const touchState = { joyX:0, joyY:0, up:false, down:false, brake:false, warp:false, active:false };

function isMobileDevice(){
  const coarse=!!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  const ua=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'');
  const compact=window.innerWidth<=850;
  return coarse || (compact && (ua || (navigator.maxTouchPoints||0)>0));
}
let resetMobileInputs=()=>{}, releaseVerticalControls=()=>{}, resetScenePointer=()=>{};
function warpIsHeld(){
  if(isBraking()) return false;
  return !!(keys['ShiftLeft']||keys['ShiftRight']||touchWarp||touchState.warp);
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
  if(e.code==='Space' && e.target?.tagName==='BUTTON') return;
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
  if(e.code==='BracketLeft')changeWarpPreset(-1);
  if(e.code==='BracketRight')changeWarpPreset(1);
  if(e.code==='Escape'){
    if(G.mode==='travel'||G.manualWarp){ abortTravel(); }
    else { autopilotOff(); document.getElementById('galaxyModal')?.classList.remove('open'); document.getElementById('shipModal')?.classList.remove('open'); document.getElementById('settingsModal')?.classList.remove('open'); document.getElementById('helpModal')?.classList.remove('open'); document.getElementById('logbookModal')?.classList.remove('open'); }
  }
  if(e.code==='KeyH') toggleHelp();
});
addEventListener('keyup', e=>{ keys[e.code]=false; });
function clearFlightInputs(){
  for(const k in keys) keys[k]=false;
  touchWarp=false;
  resetMobileInputs();resetScenePointer();
  Object.assign(touchState,{joyX:0,joyY:0,up:false,down:false,brake:false,warp:false});
  document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'));
  const knob=document.getElementById('joyKnob');if(knob) knob.style.transform='translate(-50%,-50%)';
}
addEventListener('blur',clearFlightInputs);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearFlightInputs();});

function initPointer(canvas){
  // touch pinch-zoom state
  const touches=new Map(),captured=new Set();
  let pinchDist=null;
  const capture=id=>{try{canvas.setPointerCapture(id);captured.add(id);}catch(_){}};
  resetScenePointer=()=>{
    const owned=[...captured];captured.clear();touches.clear();pinchDist=null;
    mouse.down=false;mouse.dragging=false;mouse.moved=0;
    for(const id of owned){if(canvas.hasPointerCapture?.(id))try{canvas.releasePointerCapture(id);}catch(_){}}
  };

  canvas.addEventListener('pointerdown', e=>{
    if(e.pointerType==='touch'){
      if(touches.size>=2)return;
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    }
    if(touches.size===2){
      capture(e.pointerId);
      const pts=[...touches.values()];
      pinchDist=Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y);
      mouse.down=false; mouse.dragging=true; return;
    }
    mouse.down=true; mouse.dragging=false; mouse.moved=0;
    mouse.lastX=e.clientX; mouse.lastY=e.clientY; mouse.sx=e.clientX; mouse.sy=e.clientY;
    capture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e=>{
    if(e.pointerType==='touch' && touches.has(e.pointerId)) touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size===2){
      const pts=[...touches.values()];
      const d=Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y);
      if(pinchDist!=null){
        const ratio = pinchDist / Math.max(10,d);
        G.cam.dist=clamp(G.cam.dist*ratio, 0.0005, 500000);
      }
      pinchDist=d;
      return;
    }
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
    if(e.pointerType==='touch'&&!touches.has(e.pointerId))return;
    if(!captured.has(e.pointerId)&&!touches.has(e.pointerId)&&!mouse.down&&!mouse.dragging)return;
    captured.delete(e.pointerId);
    if(e.pointerType==='touch') touches.delete(e.pointerId);
    if(touches.size<2) pinchDist=null;
    if(touches.size===1){mouse.dragging=true;return;} // ignore lift during/after pinch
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
  const cancel=e=>{if(!captured.has(e.pointerId)&&!touches.has(e.pointerId))return;captured.delete(e.pointerId);touches.delete(e.pointerId);pinchDist=null;mouse.down=false;mouse.dragging=false;};
  canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
  canvas.addEventListener('contextmenu', e=>e.preventDefault());
}

/* on-screen warp hold button (mouse + touch) */
function initWarpButton(btn){
  if(!btn) return;
  const on=e=>{ e.preventDefault(); try{btn.setPointerCapture(e.pointerId);}catch(_){} touchWarp=true; btn.classList.add('held'); };
  const off=()=>{ touchWarp=false; btn.classList.remove('held'); };
  btn.addEventListener('pointerdown', on);
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>btn.addEventListener(ev, off));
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
  // mobile joystick / buttons (additive, no effect on desktop unless touched)
  if(touchState.active){
    f += clamp(-touchState.joyY, -1, 1);
    r += clamp(touchState.joyX, -1, 1);
    if(touchState.up) u += 1;
    if(touchState.down) u -= 1;
  }
  if(Math.abs(f)<0.001 && Math.abs(r)<0.001 && Math.abs(u)<0.001) return null;
  const v={
    x:cam.fwd.x*f + cam.right.x*r + cam.up.x*u,
    y:cam.fwd.y*f + cam.right.y*r + cam.up.y*u,
    z:cam.fwd.z*f + cam.right.z*r + cam.up.z*u,
  };
  return V3.scale(V3.norm(v),Math.min(1,Math.hypot(f,r,u)));
}
function isBraking(){ return !!(keys['Space'] || touchState.brake); }

function setMobileTools(open){
  const tools=$('mobileTools'), toggle=$('mcToolsToggle');
  tools.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  if(!open){
    releaseVerticalControls();
    touchState.up=touchState.down=false;
    for(const id of ['mcUp','mcDown'])$(id).classList.remove('held');
  }
}
function initMobileControls(){
  // Bind once even if a keyboard/mouse device later switches to touch.
  const resets=[];
  const warn=$('mobileWarn');
  let wasMobile=false;
  const updateMode=()=>{
    const mobile=isMobileDevice();
    document.body.classList.toggle('is-mobile',mobile);
    touchState.active=mobile;
    if(!mobile){clearFlightInputs();setMobileTools(false);}
    if(mobile&&!wasMobile){
      try{if(warn&&!localStorage.getItem('warp-drive-mobile-intro'))warn.classList.add('show');}
      catch(_){if(warn)warn.classList.add('show');}
    }
    wasMobile=mobile;
  };

  const bindHold = (id, prop) => {
    const el=$(id);if(!el)return;
    let pointer=null;
    const reset=()=>{
      const old=pointer;pointer=null;touchState[prop]=false;el.classList.remove('held');
      if(old!==null&&el.hasPointerCapture?.(old))try{el.releasePointerCapture(old);}catch(_){}
    };
    resets.push(reset);
    el.addEventListener('pointerdown', e=>{
      if(!touchState.active||pointer!==null)return;
      e.preventDefault();pointer=e.pointerId;
      try{el.setPointerCapture(pointer);}catch(_){}
      touchState[prop]=true;el.classList.add('held');
      if(prop==='brake')autopilotOff();
    });
    ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>el.addEventListener(ev,e=>{
      if(pointer!==e.pointerId)return;
      if(e.cancelable)e.preventDefault();reset();
    }));
    return reset;
  };
  const upReset=bindHold('mcUp','up'),downReset=bindHold('mcDown','down');
  releaseVerticalControls=()=>{upReset?.();downReset?.();};
  bindHold('mcBrake','brake');bindHold('mcWarp','warp');

  const tap=(id,fn)=>{const el=$(id);if(el)el.addEventListener('click',e=>{e.preventDefault();fn();});};
  tap('mcAuto',()=>{toggleAutopilot(G.selected?.kind==='planet'?G.selected:null);setMobileTools(false);});
  tap('mcCam',()=>{cycleFocus();setMobileTools(false);});
  tap('mcToolsToggle',()=>setMobileTools($('mobileTools').hidden));
  tap('mcToolsClose',()=>setMobileTools(false));

  // Pointer ownership and an analog deadzone prevent accidental full thrust.
  const zone=$('joyZone'),knob=$('joyKnob');
  if(zone&&knob){
    let joyId=null,cx=0,cy=0,radius=36;
    const place=(dx,dy)=>{
      const d=Math.hypot(dx,dy),cl=d>radius?radius/d:1;
      const x=dx*cl,y=dy*cl,amount=clamp(d/radius,0,1);
      knob.style.transform=`translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
      const thrust=clamp((amount-.12)/.88,0,1);
      touchState.joyX=d>0?dx/d*thrust:0;touchState.joyY=d>0?dy/d*thrust:0;
    };
    const reset=()=>{
      const old=joyId;joyId=null;touchState.joyX=touchState.joyY=0;
      knob.style.transform='translate(-50%,-50%)';
      if(old!==null&&zone.hasPointerCapture?.(old))try{zone.releasePointerCapture(old);}catch(_){}
    };
    resets.push(reset);
    zone.addEventListener('pointerdown',e=>{
      if(!touchState.active||joyId!==null)return;
      e.preventDefault();joyId=e.pointerId;
      const r=zone.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;radius=Math.max(12,Math.min(r.width,r.height)*.28);
      place(e.clientX-cx,e.clientY-cy);
      try{zone.setPointerCapture(e.pointerId);}catch(_){}
      if(G.autopilot&&(Math.abs(touchState.joyX)+Math.abs(touchState.joyY)>.05))autopilotOff();
    });
    zone.addEventListener('pointermove',e=>{if(e.pointerId===joyId)place(e.clientX-cx,e.clientY-cy);});
    ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>zone.addEventListener(ev,e=>{if(e.pointerId===joyId)reset();}));
  }
  resetMobileInputs=()=>resets.forEach(fn=>fn());
  matchMedia('(pointer: coarse)').addEventListener?.('change',updateMode);
  addEventListener('resize',updateMode);
  addEventListener('orientationchange',()=>{clearFlightInputs();setMobileTools(false);});
  updateMode();
}
