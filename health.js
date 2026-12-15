/* v39 — 휴롬 제철건강 유튜브를 퍼가기(embed)로 넣음: 메뉴 「제철건강」 · 첫 화면 · 숏강의 사이 · 부모님께 보내기 (2026-12-15 준보 「퍼가기로 다 넣어라」) */
(function(){
const HV=window.HV||[];if(!HV.length)return;
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=document.createElement('style');st.textContent=`
.hvrow{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,1fr);gap:16px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}
.hvg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
.hv{scroll-snap-align:start;background:#fff;border-radius:16px;overflow:hidden;box-shadow:var(--sh);cursor:pointer;text-align:left;border:0;padding:0;display:flex;flex-direction:column}
.hv .im{position:relative;aspect-ratio:16/9;background:#eee}.hv .im img{width:100%;height:100%;object-fit:cover}
.hv .im i{position:absolute;inset:0;margin:auto;width:54px;height:38px;border-radius:12px;background:#ff0000d9;display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:18px}
.hv b{display:block;padding:12px 14px 4px;font-size:16px;line-height:1.4}.hv span{display:block;padding:0 14px 14px;font-size:13px;color:#6b7280;line-height:1.45}
.hvm{position:fixed;inset:0;background:#000c;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px}
.hvm .bx{width:min(960px,100%);background:#fff;border-radius:18px;overflow:hidden}.hvm iframe{width:100%;aspect-ratio:16/9;border:0;display:block;background:#000}
.hvm .ft{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:14px 16px}.hvm .ft b{flex:1 1 260px;font-size:16px;line-height:1.4}
.hvtab{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}.hvtab button{border:2px solid #e5e7eb;background:#fff;border-radius:99px;padding:8px 16px;font-size:15px}.hvtab button[aria-pressed=true]{border-color:var(--g,#3a7d1e);color:var(--g,#3a7d1e);font-weight:700}`;
document.head.appendChild(st);
const card=v=>`<button class="hv" data-hv="${v.id}"><div class="im"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><i>▶</i></div><b>${e(v.t)}</b><span>${e(v.s)}</span></button>`;
const sec=(L,sub,more)=>`<section class="sec rv hvsec"><div class="sh"><h2>제철건강 영상</h2><span class="sub">${sub}</span>${more?'<a href="#health">모두 보기 →</a>':''}</div><div class="hvrow">${L.map(card).join('')}</div></section>`;
const url=id=>'https://www.youtube.com/watch?v='+id;
async function send(v){const u=url(v.id),t=v.t+' — 휴롬 제철건강';
 try{if(navigator.share){await navigator.share({title:t,text:t,url:u});return}}catch(x){if(x&&x.name=='AbortError')return}
 try{await navigator.clipboard.writeText(t+'\n'+u);(window.toast||alert)('링크를 복사했어요. 카톡에 붙여 넣어 부모님께 보내세요')}catch(x){prompt('이 링크를 복사해 보내세요',u)}}
function play(id){const v=HV.find(x=>x.id==id);if(!v)return;const m=document.createElement('div');m.className='hvm';
 m.innerHTML=`<div class="bx"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${e(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe><div class="ft"><b>${e(v.t)}</b><button class="btn p" data-send>부모님께 보내기</button><a class="btn" target="_blank" rel="noopener" href="${url(id)}">유튜브에서 보기</a><button class="btn" data-x>닫기</button></div></div>`;
 const close=()=>{m.remove();removeEventListener('keydown',esc)},esc=k=>{if(k.key=='Escape')close()};addEventListener('keydown',esc);
 m.onclick=k=>{if(k.target==m||k.target.closest('[data-x]'))close();else if(k.target.closest('[data-send]'))send(v)};document.body.appendChild(m)}
document.addEventListener('click',k=>{const b=k.target.closest('[data-hv]');if(b){k.preventDefault();play(b.dataset.hv)}});
let TAB='all';
function page(){const L=HV.filter(v=>TAB=='all'||v.c==TAB);
 document.getElementById('app').innerHTML=`<div class="wrap"><section class="sec"><div class="sh"><h2>제철건강</h2><span class="sub">휴롬 제철건강 유튜브 · 제철 레시피와 건강 강의 ${HV.length}편 · 보고 「부모님께 보내기」</span><a target="_blank" rel="noopener" href="https://www.youtube.com/@%EC%A0%9C%EC%B2%A0%EA%B1%B4%EA%B0%95">채널 구독 →</a></div>
 <div class="hvtab">${[['all','전체'],['rec','따라 만드는 레시피'],['talk','건강 강의']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${TAB==k}">${n}</button>`).join('')}</div><div class="hvg">${L.map(card).join('')}</div></section></div>`;
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{TAB=b.dataset.tab;page()})}
const N0=window.nav;window.nav=function(cur){N0(cur);const g=document.getElementById('gnb');if(g&&!g.querySelector('[href="#health"]')){const a=document.createElement('a');a.href='#health';a.textContent='제철건강';if(cur=='health')a.setAttribute('aria-current','page');const r=g.querySelector('[href="#road"]');g.insertBefore(a,r||null)}};
const R0=window.route;window.route=function(){const h=decodeURIComponent(location.hash.slice(1));
 if(h=='health'){try{clearInterval(window.heroT)}catch(x){}page();nav('health');scrollTo(0,0);return}
 R0();
 const app=document.getElementById('app');if(!app||app.querySelector('.hvsec'))return;
 if(h==''){const w=app.querySelector('.srow');const anchor=w?w.closest('section'):null;const html=sec(HV.slice(0,10),'휴롬 제철건강 · 제철 레시피와 건강 강의',true);
  if(anchor)anchor.insertAdjacentHTML('afterend',html);else{const w2=app.querySelector('.wrap')||app;w2.insertAdjacentHTML('beforeend',html)}}
 else if(h=='short'){const ss=app.querySelectorAll('section');const html=sec(HV.filter(v=>v.c=='rec').slice(0,8),'숏강의 사이 쉬어 가기 · 따라 만드는 제철 레시피',true);
  if(ss.length>1)ss[0].insertAdjacentHTML('afterend',html);else(app.querySelector('.wrap')||app).insertAdjacentHTML('beforeend',html)}
 if(window.IntersectionObserver)app.querySelectorAll('.hvsec').forEach(x=>x.classList.add('in'))};
if(location.hash=='#health')route();
})();
