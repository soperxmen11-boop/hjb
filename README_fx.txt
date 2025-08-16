
Kids Pro — In-Game FX
---------------------
Added files:
- ui/fx.css   : visual effects (shake + stars burst + score bump)
- ui/sfx.js   : WebAudio SFX (correct/wrong/click)
- ui/fx.js    : API + auto-hook (buttons with data-correct="1|0")

How to trigger from your game.js (very simple):
// when the child answers correctly:
KPSfx.correct();              // play happy blip
KPFx.burst('#gameArea');      // stars/hearts burst in the main panel
KPFx.scoreBump('#score');     // bump the score label

// when wrong:
KPSfx.wrong();
KPFx.shake('#gameArea');

Optional auto-hook (no code needed):
- If your Match/Not Match buttons have attributes data-correct="1" or "0",
  the FX will trigger automatically.
