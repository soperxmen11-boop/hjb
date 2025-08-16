
// ui/fx.js — visual effects for Color/Mascot games
(function(){
  function $(s, r=document){ return r.querySelector(s); }
  function $all(s, r=document){ return Array.from(r.querySelectorAll(s)); }
  function rand(a,b){ return Math.random()*(b-a)+a; }
  function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }

  const COLORS = ['#fff','#ff6ec7','#ffd166','#06d6a0','#118ab2','#ef476f','#8dff6e','#7b61ff','#00f5d4'];

  function burst(where){
    const host = typeof where==='string' ? $(where) : (where || document.body);
    if(!host) return;
    const box = document.createElement('div'); box.className = 'kp-burst';
    for(let i=0;i<18;i++){
      const p = document.createElement('div'); p.className = 'p';
      p.style.background = pick(COLORS);
      p.style.setProperty('--dx', `${rand(-160,160)}px`);
      p.style.setProperty('--dy', `${rand(-120,120)}px`);
      box.appendChild(p);
    }
    host.appendChild(box);
    setTimeout(()=> box.remove(), 900);
  }
  function shake(where){
    const host = typeof where==='string' ? $(where) : (where || document.body);
    if(!host) return;
    host.classList.add('kp-wrong');
    setTimeout(()=> host.classList.remove('kp-wrong'), 420);
  }
  function scoreBump(sel){
    const el = typeof sel==='string' ? $(sel) : sel;
    if(!el) return;
    el.classList.add('kp-score-bump');
    setTimeout(()=> el.classList.remove('kp-score-bump'), 360);
  }

  // Public API
  window.KPFx = { burst, shake, scoreBump };

  // Optional auto-hook: any button with data-correct="1|0"
  document.addEventListener('click', (e)=>{
    const b = e.target.closest('[data-correct]');
    if(!b) return;
    if (b.getAttribute('data-correct')==='1'){
      if (window.KPSfx) KPSfx.correct();
      burst('#gameArea') || burst();
    } else {
      if (window.KPSfx) KPSfx.wrong();
      shake('#gameArea') || shake();
    }
  });
})();
