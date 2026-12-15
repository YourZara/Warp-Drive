/* audio.js — optional procedural sound: warp hum + discovery plucks */
const AudioEngine = {
  ctx:null, osc:null, gain:null, filt:null, on:false,
  ensure(){
    if(this.ctx) return;
    try{
      const ac=new (window.AudioContext||window.webkitAudioContext)();
      const osc=ac.createOscillator(); osc.type='sawtooth'; osc.frequency.value=42;
      const filt=ac.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=220;
      const gain=ac.createGain(); gain.gain.value=0;
      osc.connect(filt); filt.connect(gain); gain.connect(ac.destination);
      osc.start();
      this.ctx=ac; this.osc=osc; this.gain=gain; this.filt=filt;
    }catch(e){/* audio unavailable */}
  },
  toggle(){
    this.on=!this.on;
    if(this.on){ this.ensure(); if(this.ctx) this.ctx.resume(); }
    if(!this.on && this.gain) this.gain.gain.value=0;
    return this.on;
  },
  update(warp, warping){
    if(!this.ctx || !this.on) return;
    try{
      const w01=warp<=1?0:Math.min(1,Math.log(warp)/Math.log(9.9));
      const wLog=warp<=1?0:Math.log10(warp); // 0..4 across WF1..10000
      this.gain.gain.value = warping ? 0.012+w01*0.05 : 0.004;
      this.osc.frequency.value = 38+w01*170+wLog*26; // log-scaled: WF10000 stays a deep hum, not ultrasound
      this.filt.frequency.value = 180+w01*750;
    }catch(e){}
  },
  pluck(freq){
    if(!this.on || !this.ctx) return;
    try{
      const t=this.ctx.currentTime, o=this.ctx.createOscillator(), g=this.ctx.createGain();
      o.type='sine'; o.frequency.value=freq;
      g.gain.setValueAtTime(0.0001,t);
      g.gain.exponentialRampToValueAtTime(0.1,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+0.85);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(t); o.stop(t+0.95);
    }catch(e){}
  }
};
