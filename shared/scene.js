// Draws one picture that has two sides and returns a function that turns it: set(false) shows the first side, set(true) the second.
// The design terms and the AI signs both use it. A picture is a sheet 100 wide and 56.25 high, measured in cqw, so it fits any card.
// A scene has html and css. js(kit) runs once and play({...kit,on}) runs at every turn. The last argument names the two sides.
function mountScene(host,scene,[off,on]){
  const root=host.attachShadow({mode:'open'}),still=matchMedia('(prefers-reduced-motion:reduce)').matches
  const mark=d=>`<svg viewBox="0 0 10 10" aria-hidden="true"><path d="${d}"/></svg>`
  root.innerHTML=`<style>
:host{display:block;position:relative;aspect-ratio:16/9;container-type:inline-size;overflow:hidden}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
button,input{font:inherit;color:inherit;letter-spacing:inherit;border:0;background:none;border-radius:0}button{cursor:pointer}
:focus-visible{outline:.7cqw solid #e5452c;outline-offset:.6cqw}
.s{--out:cubic-bezier(.2,.8,.2,1);--spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);
position:absolute;inset:0;overflow:hidden;color:#12264c;font:650 4cqw/1.15 Geist,system-ui,sans-serif;letter-spacing:-.03em;-webkit-user-select:none;user-select:none}
.art{position:absolute;inset:0;width:100%;height:100%}
.no,.yes{transition:opacity .25s}.yes,.on .no{opacity:0}.on .yes{opacity:1}
.hand{position:absolute;left:0;top:0;width:15cqw;z-index:8;pointer-events:none}.hand path{fill:#fff;stroke:#12264c;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
.tag{position:absolute;left:3cqw;top:3cqw;z-index:9;display:grid;pointer-events:none}.tag b{grid-area:1/1;justify-self:start;display:flex;align-items:center;gap:1.1cqw;height:6.4cqw;padding:0 2.5cqw 0 2cqw;border-radius:9cqw;background:#c8321a;color:#fff;box-shadow:0 0 0 .4cqw #fff;font:680 3.5cqw/1 Geist,system-ui,sans-serif;letter-spacing:-.03em}.tag .yes{background:#0d7a52}.tag svg{width:2.7cqw;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:1ms!important;transition-delay:0s!important;animation-duration:1ms!important}}
${scene.css}</style><div class="s">${scene.html}<span class="tag"><b class="no">${mark('m2 2 6 6M8 2 2 8')}${off}</b><b class="yes">${mark('M1.4 5.6 4 8.2l4.8-6.4')}${on}</b></span></div>`
  const s=root.querySelector('.s');let timers=[],runs=[],ticket=0
  const kit={s,still,$:q=>s.querySelector(q),$$:q=>[...s.querySelectorAll(q)],
    later:(ms,f)=>timers.push(setTimeout(f,still?0:ms)),
    go(el,frames,ms,more){const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both',...more});runs.push(a);if(still)a.finish();return a},
    // Calls f with the time since the last frame until it says it is done.
    loop(f){const mine=++ticket;let last;const step=now=>{if(mine!==ticket||!host.isConnected)return;const ms=last===undefined?16:Math.min(40,now-last);last=now;if(f(ms))requestAnimationFrame(step)};if(still){for(let n=0;n<400&&f(16);n++);}else requestAnimationFrame(step)},
    // Calls f with 0 to 1 over ms.
    frames(delay,ms,f){if(still)return f(1);kit.later(delay,()=>{let t=0;kit.loop(d=>{t+=d;f(Math.min(1,t/ms));return t<ms})})},
    // Stops the show so a person can take over. Movement already on its way may finish.
    halt(soft){timers.forEach(clearTimeout);timers=[];if(soft)return;ticket++;runs.forEach(a=>a.cancel());runs=[]}
  }
  scene.js?.(kit)
  return on=>{kit.halt();s.classList.toggle('on',on);scene.play?.({...kit,on})}
}
