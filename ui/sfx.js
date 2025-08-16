
// ui/sfx.js — tiny SFX (correct/wrong/click) using WebAudio
(function(){
  let ctx, gain, enabled = true;
  function ensure(){
    if (!ctx){
      ctx = new (window.AudioContext||window.webkitAudioContext)();
      gain = ctx.createGain(); gain.gain.value = 0.35; gain.connect(ctx.destination);
    }
  }
  function blip(freqA, freqB, t=0.14){
    ensure();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freqA;
    g.gain.setValueAtTime(.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.6, ctx.currentTime+.02);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime+t);
    o.connect(g); g.connect(gain);
    o.start();
    o.frequency.exponentialRampToValueAtTime(freqB, ctx.currentTime + t*.9);
    o.stop(ctx.currentTime + t);
  }
  function correct(){ blip(880, 1320, .18); }
  function wrong(){ blip(220, 110, .22); }
  function click(){ blip(900, 600, .08); }
  window.KPSfx = { correct, wrong, click };
})();
