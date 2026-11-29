const app=document.getElementById('app'),D=Store.d;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S={v:'home',di:0,si:0,mode:'scr',ci:0,built:[],pool:[],fb:'',sec:0,tm:null};
const L=()=>LEVELS[D.level-1];
const norm=t=>t.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);
function check(ans,models){const w=norm(ans);let best={s:0,m:models[0]};if(!w.length)return best;
 models.forEach(m=>{const mw=norm(m),hit=mw.filter(x=>w.includes(x)).length,s=Math.round(100*hit/Math.max(mw.length,w.length));if(s>best.s)best={s,m}});return best}
function tip(s,a){const n=norm(a).length;if(!n)return'Say or type something first.';if(n<4)return'Try a full sentence of 5+ words.';
 if(s>=85)return'Excellent! Now say it faster and more naturally.';if(s>=50)return'Good! Compare with the model and notice missing words.';return'Listen to the model, repeat it slowly, then try again.'}
function result(ans,models,key){const r=check(ans,models);D.done[key]=Math.max(D.done[key]||0,r.s);Store.add(r.s>=50?10:3);
 return`<div class="fb"><b class="${r.s>=70?'good':''}">Match: ${r.s}%</b><br>${tip(r.s,ans)}<br><span class="mu">Model:</span> “${esc(r.m)}” <button data-a="say" data-t="${esc(r.m)}">🔊</button></div>`}
function home(){const l=L();
 return`<div class="card stats"><div><b>🔥${D.streak}</b><span class="mu">day streak</span></div><div><b>⭐${D.xp}</b><span class="mu">XP</span></div><div><b>✅${Object.keys(D.done).length}</b><span class="mu">completed</span></div></div>
 <div class="row">${LEVELS.map((x,i)=>`<button class="${D.level==i+1?'on':''}" data-a="lvl" data-i="${i+1}">${x.n}</button>`).join('')}</div>
 <h2>${l.n}: ${l.t}</h2>
 ${l.dlg.map((d,i)=>`<div class="card row"><span style="flex:1">💬 ${esc(d.t)} ${D.done['d'+D.level+i]!=null?'<span class="good">✓</span>':''}</span><button class="p" data-a="dlg" data-i="${i}">Start</button></div>`).join('')}
 <div class="card"><b>Fluency Drills</b><div class="row"><button class="p" data-a="drill" data-m="scr">🧩 Sentence Builder</button><button class="p" data-a="drill" data-m="say">🎤 Say It Aloud</button></div></div>
 <div class="card"><button data-a="notes">📝 My Practice Notes</button><button data-a="reset">Reset progress</button></div>`}
function inputBox(){return`<textarea id="ans" placeholder="Speak with 🎤 or type your answer here..."></textarea><div class="row"><button data-a="mic">🎤 Speak</button><button class="p" data-a="chk">Check ✔</button><button data-a="timer">⏱ 30s timer</button></div><div id="fb">${S.fb}</div>`}
function dlg(){const d=L().dlg[S.di],st=d.steps[S.si],last=S.si==d.steps.length-1;
 return`<div class="bar"><i style="width:${S.si/d.steps.length*100}%"></i></div><h2>${esc(d.t)} (${S.si+1}/${d.steps.length})</h2>
 <div class="card"><div class="ai">🧑 ${esc(st.ai)}</div><button data-a="say" data-t="${esc(st.ai)}">🔊 Play</button><button data-a="say" data-t="${esc(st.ai)}" data-r=".6">🐢 Slow</button></div>
 <div class="card"><b>How can I reply?</b>${['Simple','Natural','Confident'].map((n,i)=>`<div class="opt"><b>${n}:</b> ${esc(st.o[i])}<br><button data-a="say" data-t="${esc(st.o[i])}">🔊</button><button data-a="use" data-t="${esc(st.o[i])}">Use</button></div>`).join('')}</div>
 <div class="card"><b>Your turn — speak in full sentences</b>${inputBox()}</div>
 <button class="p" data-a="next">${last?'Finish ✓':'Next →'}</button>`}
function drill(){const l=L(),arr=l[S.mode],s=arr[S.ci%arr.length],nav=`<button class="p" data-a="skip">Next sentence →</button>`;
 if(S.mode=='say')return`<h2>🎤 Say It Aloud</h2><div class="card"><div class="ai">“${esc(s)}”</div><button data-a="say" data-t="${esc(s)}">🔊 Play</button><button data-a="say" data-t="${esc(s)}" data-r=".6">🐢 Slow</button></div><div class="card">${inputBox()}</div>${nav}`;
 return`<h2>🧩 Sentence Builder</h2><div class="card"><p class="mu">Tap the words in the right order.</p><div class="tile">${S.built.map(w=>`<button data-a="unw" data-w="${esc(w)}">${esc(w)}</button>`).join('')||'<span class="mu">…</span>'}</div><div class="row">${S.pool.map(w=>`<button data-a="pick" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><button class="p" data-a="chkb">Check ✔</button><button data-a="say" data-t="${esc(s)}">🔊 Hear answer</button><div id="fb">${S.fb}</div></div>${nav}`}
function setupScr(){const s=L().scr[S.ci%L().scr.length];S.built=[];S.pool=s.split(' ').sort(()=>Math.random()-.5);S.fb=''}
function notes(){return`<h2>📝 My Practice Notes</h2><div class="card"><textarea id="nt" style="min-height:200px" placeholder="New words, mistakes, goals...">${esc(D.notes)}</textarea></div>`}
function render(){app.innerHTML=S.v=='home'?home():S.v=='dlg'?dlg():S.v=='drill'?drill():notes()}
function go(v){clearInterval(S.tm);S.fb='';S.v=v;render();scrollTo(0,0)}
const val=()=>(document.getElementById('ans')||{}).value||'';
app.addEventListener('input',e=>{if(e.target.id=='nt'){D.notes=e.target.value;Store.save()}});
document.getElementById('home').onclick=()=>go('home');
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,fb=document.getElementById('fb');
 if(a=='lvl'){D.level=+b.dataset.i;Store.save();render()}
 else if(a=='dlg'){S.di=+b.dataset.i;S.si=0;go('dlg')}
 else if(a=='drill'){S.mode=b.dataset.m;S.ci=0;if(S.mode=='scr')setupScr();go('drill')}
 else if(a=='notes')go('notes');
 else if(a=='reset'){if(confirm('Reset all progress?')){localStorage.removeItem('speakeasy_v1');location.reload()}}
 else if(a=='say')Speech.speak(b.dataset.t,+b.dataset.r||1);
 else if(a=='use')document.getElementById('ans').value=b.dataset.t;
 else if(a=='mic'){fb.textContent='🎧 Listening…';Speech.listen(t=>{document.getElementById('ans').value=t;fb.textContent='Heard it! Press Check.'},m=>fb.textContent=m)}
 else if(a=='timer'){clearInterval(S.tm);let n=30;b.textContent='⏱ 30s';S.tm=setInterval(()=>{n--;b.textContent=n>0?'⏱ '+n+'s':'⏱ Time! Keep going 💪';if(n<=0)clearInterval(S.tm)},1000)}
 else if(a=='chk'){const m=S.v=='dlg'?L().dlg[S.di].steps[S.si].o:[L().say[S.ci%L().say.length]],key=S.v=='dlg'?'d'+D.level+S.di:'s'+D.level+S.ci%L().say.length;
  S.fb=result(val(),m,key);fb.innerHTML=S.fb}
 else if(a=='next'){const d=L().dlg[S.di];S.fb='';clearInterval(S.tm);if(S.si<d.steps.length-1){S.si++;render()}else{Store.add(20);D.done['d'+D.level+S.di]=D.done['d'+D.level+S.di]||50;Store.save();go('home')}}
 else if(a=='skip'){S.ci++;S.fb='';if(S.mode=='scr')setupScr();render()}
 else if(a=='pick'){S.built.push(b.dataset.w);S.pool.splice(S.pool.indexOf(b.dataset.w),1);render()}
 else if(a=='unw'){S.pool.push(b.dataset.w);S.built.splice(S.built.indexOf(b.dataset.w),1);render()}
 else if(a=='chkb'){const t=L().scr[S.ci%L().scr.length],ok=S.built.join(' ')==t;if(ok)Store.add(10);
  S.fb=`<div class="fb"><b class="${ok?'good':''}">${ok?'✅ Correct! Now say it aloud.':'Not yet — try again.'}</b></div>`;if(ok)Speech.speak(t);fb.innerHTML=S.fb}
});
render();
