/* v32 캐릭터 리뉴얼 — 휴롬허브 고양이 캐릭터(선경 님 제공 68장)로 첫 화면 · 여행 지도 · 강좌 카드 · 퀴즈 · 강사진 · 숏강의 업/다운 */
(function(){
const W=n=>`web/img${String(n).padStart(2,'0')}.webp`;
const css=`
:root{--g:#3d7a1f;--g2:#8bc34a;--gl:#eef6e2;--soft:#f6f9ef;--line:#ece8df;--r:18px}
body{background:#fffdf8}header{background:#fffdf8!important;border-bottom:1px solid var(--line)!important}
.logo i{display:grid!important;background:none!important;font-size:20px;width:auto}.logo b{border:0!important;color:var(--g)!important;font-weight:800!important;padding:0!important}
.btn{border-radius:99px!important}.btn.p{background:var(--g);border-color:var(--g)}
.chips{border:0}.chip{border-radius:99px!important}.chip[aria-pressed=true]{background:var(--g)!important;color:#fff!important;box-shadow:none!important}
.sh h2{font-size:22px;font-weight:800}
.c-hero{position:relative;height:340px;margin:20px auto 0;max-width:1200px;border-radius:22px;overflow:hidden;background:url(${W(45)}) center/cover}
.c-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fffdf8 32%,#fffdf800 72%)}
.c-hero .t{position:absolute;left:44px;top:56px;max-width:500px}
.c-hero h1{font-size:clamp(30px,3.4vw,42px);line-height:1.2;margin:0 0 12px;letter-spacing:-.03em;font-weight:800}
.c-hero h1 em{font-style:normal;color:var(--g);background:linear-gradient(transparent 60%,#d9f2b4 60%)}
.c-hero p{font-size:16px;color:#666;margin:0 0 22px}
.c-hero .cta{display:flex;gap:8px;flex-wrap:wrap}.c-hero .btn{height:46px;padding:0 22px;font-size:15px}.c-hero .btn.gh{background:#fff;color:var(--g);border:2px solid var(--g)}
.c-hero>img{position:absolute;right:60px;bottom:-6px;height:310px;animation:wave 3s ease-in-out infinite;transform-origin:bottom center}
@keyframes wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-2deg) translateY(-4px)}}
.cmap{display:flex;align-items:flex-end;justify-content:space-between;padding:12px 20px 22px;background:var(--gl);border-radius:20px;position:relative;gap:8px}
.cmap:before{content:"";position:absolute;left:80px;right:80px;top:58%;border-top:4px dashed #b5d98d}
.cst{text-align:center;position:relative;flex:1;max-width:170px;color:inherit}
.cst img{height:110px;margin:0 auto;transition:transform .25s}.cst:hover img{transform:translateY(-6px)}
.cst b{display:block;font-size:14px;margin-top:4px}.cst small{color:#888;font-size:12px}
.cst.on b{color:var(--g)}.cst.dn img{filter:saturate(1.1)}.cst.lk img{filter:grayscale(.7);opacity:.6}
.cst .me{position:absolute;left:50%;top:-6px;transform:translateX(-50%);background:var(--g);color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;white-space:nowrap}
.ccards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
.ccard{display:block;background:#fff;border-radius:18px;border:1px solid var(--line);overflow:hidden;transition:transform .2s,box-shadow .2s}
.ccard:hover{transform:translateY(-4px);box-shadow:0 12px 28px #0000000f}
.ccard .im{height:160px;display:grid;place-items:center;background:var(--soft);position:relative}.ccard .im img{height:146px}
.ccard .im .bdg{position:absolute;left:12px;top:12px;background:var(--g);color:#fff;font-size:11px;font-weight:800;padding:3px 8px;border-radius:99px}
.ccard .b{padding:14px 16px 16px}.ccard h3{margin:0 0 4px;font-size:17px}.ccard p{margin:0;color:#888;font-size:13px}
.ccard .bar{height:8px;background:#eee;border-radius:9px;margin-top:10px}.ccard .bar i{background:var(--g2);border-radius:9px}
.ccard .tags{margin-top:8px}
.ctg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.ctc{background:#fff;border:1px solid var(--line);border-radius:18px;text-align:center;padding:14px 10px 16px;position:relative}
.ctc img{height:120px;margin:0 auto 8px;object-fit:contain}.ctc img.ph{width:110px;height:110px;border-radius:50%;object-fit:cover;object-position:top}
.ctc b{display:block}.ctc span{color:#888;font-size:12.5px}.ctc .st2{position:absolute;left:10px;top:10px;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#f1f1f1;color:#888}
.ctc .st2.on{background:var(--g);color:#fff}.ctc.wt img{filter:grayscale(.35)}
/* 퀴즈 */
.cq{max-width:460px;margin:30px auto;background:#fffdf8;border:1px solid var(--line);border-radius:26px;overflow:hidden;box-shadow:0 10px 30px #0000000d}
.cq .top{padding:18px 22px;display:flex;align-items:center;gap:10px;font-weight:700}.cq .dots{display:flex;gap:5px;margin-left:auto}.cq .dots i{width:26px;height:8px;border-radius:9px;background:#e3e3e3}.cq .dots i.ok{background:var(--g2)}.cq .dots i.no{background:#f2b8a0}.cq .dots i.now{background:var(--g)}
.cq .hd{position:relative;background:url(${W(33)}) center/cover;height:200px;margin:0 16px;border-radius:18px}.cq .hd img{position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:188px}
.cq .bub{margin:-14px 30px 0;position:relative;background:#fff;border:2px solid var(--g);border-radius:16px;padding:14px 16px;font-weight:700;font-size:17px;line-height:1.45}
.cq .opts{padding:16px 22px;display:grid;gap:10px}
.cq .op{border:2px solid #e6e6e6;border-radius:14px;padding:13px 14px;font-size:15px;display:flex;gap:10px;align-items:center;background:#fff;text-align:left;width:100%}
.cq .op:hover{border-color:#cfe3b5}.cq .op:disabled{color:inherit;opacity:1;cursor:default}.cq .op i{font-style:normal;flex:none;width:26px;height:26px;border-radius:8px;background:#f1f1f1;display:grid;place-items:center;font-weight:700;font-size:13px}
.cq .op.ok{border-color:var(--g2);background:#f1f9e6}.cq .op.ok i{background:var(--g2);color:#fff}.cq .op.no{border-color:#f0a58a;background:#fff3ee}.cq .op.no i{background:#f0a58a;color:#fff}
.cq .fb{margin:0 22px 18px;border-radius:16px;padding:12px 14px;display:flex;gap:12px;align-items:center;background:#f1f9e6}.cq .fb.no{background:#fff3ee}
.cq .fb img{height:84px}.cq .fb b{color:var(--g);font-size:16px}.cq .fb.no b{color:#c2410c}.cq .fb p{margin:4px 0 0;font-size:13px;color:#555;line-height:1.5}
.cq .nx{margin:0 22px 22px;width:calc(100% - 44px)}
.cq .from{font-size:12px;color:#999;padding:0 22px 6px}
.lxcat{display:flex;gap:12px;align-items:center;margin-bottom:12px}.lxcat img{height:70px}.lxcat b{color:#d9f2b4}
.lxres{display:flex;gap:12px;align-items:center;margin-top:12px;padding:10px 12px;border-radius:12px;background:#22c55e1a}.lxres.no{background:#f973161a}.lxres img{height:70px}
/* 숏강의 업 · 다운 */
.shw{position:relative}.shw .vt{display:flex;justify-content:center;gap:6px;margin-top:6px}
.vt button{border:1px solid var(--line);background:#fff;border-radius:99px;height:30px;padding:0 10px;font-size:13px;font-weight:700;color:#555}
.vt button[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#fff}
.reel .ac .vu,.reel .ac .vd{font-size:15px}.reel .ac .vu[aria-pressed=true],.reel .ac .vd[aria-pressed=true]{background:var(--g2)!important;color:#fff!important}
.reel .ac small{display:block;text-align:center;font-size:11px;margin-top:-6px;color:inherit;opacity:.8}
@media(max-width:900px){.c-hero{height:auto;padding:30px 20px 230px;margin:12px}.c-hero .t{position:static}.c-hero>img{right:50%;transform:translateX(50%);height:220px;animation:none}.cmap{overflow-x:auto;justify-content:flex-start}.cst{min-width:120px}.cmap:before{display:none}}
`;
document.head.insertAdjacentHTML('beforeend',`<style id="renew">${css}</style>`);
const lg=document.querySelector('.logo i');if(lg)lg.textContent='🌱';

/* 강좌마다 캐릭터 */
const CC={aivideo:5,job:12,native:9,creator:5,eco:25,ai4all:21,book:33,m365:8,m365doc:20,hub:8,hubdoc:20};
const cimg=s=>W(CC[s.id]||19);
window.card=function(s){const p=pct(s),t=tut(s);
 return `<a class="ccard" href="#c/${s.id}"><div class="im"><img loading="lazy" src="${cimg(s)}" alt="">${s.id=='hub'||s.id=='hubdoc'?'<span class="bdg">NEW</span>':''}</div><div class="b"><h3>${esc(fix(s.name))}</h3><p>${esc(fix(s.desc||''))}</p>
 <div class="tags">${priceTags(s)}<span>${meta(s).lv}</span><span>${isDoc(s)?`교안 ${s.items.length}개`:`${s.items.length}강${tot(s)?' · '+hm(tot(s)):''}`}</span>${t?`<span>${t.name} ${t.role}</span>`:''}</div>
 <div class="bar"><i style="width:${p}%"></i></div><p style="margin-top:6px">${p?p+'% 들음':'아직 시작 전'}</p></div></a>`};
const cgrid=L=>`<div class="ccards">${L.map(card).join('')}</div>`;

/* 나의 AI 여행 지도 — 출발 · 숲 · 보물 · 성 · 수료 */
function qPass(){let n=0,all=0;S.forEach(s=>s.items.forEach(i=>{if(QZK(i.title)){all++;if(((P[key(s,i.n)]||{}).qz||0)>=2)n++}}));return[n,all]}
function stations(){const f=id=>S.find(x=>x.id==id)||{items:[]},nv=f('native'),cr=f('creator'),m=f('m365'),md=f('m365doc');
 const [qp,qa]=qPass(),C=JSON.parse(localStorage.edu_cert||'{}'),nc=Object.keys(C).length;
 const dn=s=>s.items.length?done(s):0;
 return [
  {img:1,b:'출발 · AI 입문',sm:`${nv.items.length}강 중 ${dn(nv)}강`,ok:nv.items.length&&dn(nv)==nv.items.length,h:'#c/native'},
  {img:2,b:'숲 · 퀴즈 통과',sm:`퀴즈 ${qp}/${qa}개`,ok:qa&&qp>=Math.min(5,qa),h:'#quiz'},
  {img:3,b:'보물 · 콘텐츠 만들기',sm:`${cr.items.length}강 중 ${dn(cr)}강`,ok:cr.items.length&&dn(cr)==cr.items.length,h:'#c/creator'},
  {img:4,b:'성 · M365 실무',sm:`영상 ${dn(m)}/${m.items.length} · 교안 ${dn(md)}/${md.items.length}`,ok:(m.items.length+md.items.length)&&dn(m)+dn(md)==m.items.length+md.items.length,h:'#c/m365'},
  {img:6,b:'수료 · AI 리더',sm:nc?`수료증 ${nc}장`:'수료증 받기',ok:nc>0,h:'#me'}]}
function tmap(){const st=stations();let cur=st.findIndex(x=>!x.ok);if(cur<0)cur=st.length-1;
 return `<div class="cmap">${st.map((x,i)=>`<a class="cst ${i<cur||x.ok?'dn':i==cur?'on':'lk'}" href="${x.h}">${i==cur?'<span class="me">지금 여기</span>':''}<img src="${W(x.img)}" alt=""><b>${x.ok?'✓ ':''}${x.b}</b><small>${x.sm}</small></a>`).join('')}</div>`}
window.road=tmap;

/* 강사진 — 사람 강사(민선생) + 친구 고양이 */
const CATS2=[[12,'박사냥','데이터 · 엑셀 박사'],[13,'잿빛이','AI 기초 길잡이',1,'AI 네이티브 되기'],[14,'베레','디자인 · 이미지'],[15,'까망이','보안 · 개인정보'],[16,'삼색이','마케팅 · 광고'],[17,'귤냥','콘텐츠 · 영상',1,'AI 콘텐츠 크리에이터'],[18,'초코','영업 · 고객 응대'],
 [57,'얼룩이','회의 · 협업'],[58,'호두','문서 · 보고서'],[59,'깜짝이','AI 트렌드 · 뉴스'],[60,'먹물이','개발 · 자동화'],[61,'단풍이','기획 · 아이디어'],[62,'당근이','숏폼 · 릴스'],[63,'코코아','품질 · 생산'],[64,'안경냥','에이전트 · 고급']];
CATS2.forEach(c=>c[1]+='(안)'); /* 고양이 이름도 선경 님 확인 전 임시 */
function ctgrid(lim){const ppl=TUT.filter(t=>t.on).map(t=>`<div class="ctc"><span class="st2 on">강의 중</span><img class="ph" src="t/${t.id}.jpg" alt=""><b>${t.name} ${t.role}</b><span>${t.what||''}</span></div>`);
 const cats=CATS2.map(([n,nm,w,on,c])=>`<div class="ctc ${on?'':'wt'}"><span class="st2 ${on?'on':''}">${on?'강의 중':'대기 중'}</span><img loading="lazy" src="${W(n)}" alt=""><b>${nm}</b><span>${on?c+' 길잡이':w}</span></div>`);
 const all=ppl.concat(cats);return `<div class="ctg">${(lim?all.slice(0,lim):all).join('')}</div>`}
window.tutors=function(){const on=TUT.filter(t=>t.on).length+CATS2.filter(c=>c[3]).length;
 app.innerHTML=`<div class="wrap"><section class="sec"><div class="sh"><h2>강사진</h2><span class="sub">강의 중 ${on}명 · 대기 중 ${TUT.filter(t=>t.on).length+CATS2.length-on}명</span></div>
 <p class="note" style="margin:-6px 0 16px">사람 강사 사진 · 목소리는 AI로 만든 가상 인물이고, 고양이 친구들은 휴롬허브 캐릭터입니다. 대기 중인 친구는 새 강좌가 생기면 맡습니다.</p>${ctgrid()}</section></div>`};

/* 첫 화면 */
/* v33 첫 화면 5구역 — 숏강의 한 줄(전체 · 키워드 사전 탭, 업 많은 순 최대 8) + 퀴즈 */
let STAB='all';
function srowT(){if(!SH.length)return'';const L=SH.filter(x=>STAB=='all'||x.kw).slice(0,8);
 return `<section class="sec" id="shsec"><div class="sh"><h2>1분 숏강의</h2><span class="sub">뉴스 속 AI 낱말 · 따라 하는 꿀팁, 1분이면 끝</span><a href="#short">모두 보기 →</a></div>
 <div class="chips" role="tablist" style="margin:0 0 14px"><button class="chip st" data-st="all" aria-pressed="${STAB=='all'}">전체</button><button class="chip st" data-st="kw" aria-pressed="${STAB=='kw'}">키워드 사전</button></div>
 <div class="srow">${L.map(x=>scover(x)).join('')}</div></section>`}
function bindSrowT(){document.querySelectorAll('.chip.st').forEach(b=>b.onclick=e=>{e.stopPropagation();STAB=b.dataset.st;const o=$('#shsec');if(o){o.outerHTML=srowT();bindSrowT()}})}
function quizSec(){return `<section class="sec"><div class="sh"><h2>오늘의 퀴즈</h2><span class="sub">3문제 · 1분 · 고양이와 함께</span><a href="#quiz">모두 보기 →</a></div>
 <a class="qteaser" href="#quiz"><img src="${W(8)}" alt=""><div><b>오늘 배운 거, 3문제로 확인해 볼까요?</b><span>맞히면 +10점 · 연속 정답 보너스</span></div><span class="go">퀴즈 풀기 ▶</span></a></section>`}
(function(){const c=document.createElement('style');c.textContent=`.qteaser{display:flex;align-items:center;gap:18px;padding:14px 22px;border-radius:18px;background:linear-gradient(120deg,#f1f8e6,#fff8e1);border:1px solid #e6edd6;color:inherit;text-decoration:none}
.qteaser img{height:110px}.qteaser b{display:block;font-size:19px;margin-bottom:4px}.qteaser span{color:#666;font-size:14px}.qteaser .go{margin-left:auto;background:var(--g);color:#fff;font-weight:800;padding:12px 20px;border-radius:99px;white-space:nowrap}
#shsec .chip.st{cursor:pointer}#shsec .srow{display:grid!important;grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:200px;gap:14px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:8px;scroll-snap-type:x mandatory}#shsec .srow>*{scroll-snap-align:start;min-width:0}@media(max-width:640px){.qteaser{flex-wrap:wrap}.qteaser .go{margin-left:0}}`;document.head.appendChild(c)})();
window.home=function(){
 const first=S.find(s=>s.id=='native')||S[0];
 const hero=`<section class="c-hero"><div class="t"><h1>하루 3분,<br><em>일이 쉬워지는 AI</em></h1><p>짧은 강의 · 퀴즈 · 숏강의로 오늘 바로 써먹는 실무 AI</p>
  <div class="cta"><a class="btn p" href="#c/${first.id}">첫 강의 시작</a><a class="btn gh" href="#quiz">3문제 퀴즈 풀기</a></div></div><img src="${W(19)}" alt="손 흔드는 고양이"></section>`;
 const l=lastKey();let cont='';
 if(l){const[sid,n]=l.split('/'),s=S.find(x=>x.id==sid),it=s&&s.items.find(x=>x.n==n);
  if(it)cont=`<section class="sec"><div class="sh"><h2>이어서 학습하기</h2></div><div class="cont">${thumb(s,n)}<div><div class="meta">${esc(fix(s.name))}</div><h3 style="margin:6px 0 12px;font-size:19px">${pad(it.n)}. ${esc(fix(it.title))}</h3><div class="bar" style="max-width:420px"><i style="width:${pct(s)}%"></i></div><div class="meta" style="margin-top:8px">강좌 진도 ${pct(s)}% · ${done(s)}/${s.items.length}강</div></div><a class="btn p" href="#${l}">이어 보기 ▶</a></div></section>`}
 const list=S.filter(s=>pub(s)&&(CAT=='all'||meta(s).cat==CAT)&&(PF=='all'||(PF=='paid')==!!biz(s).price));
 app.innerHTML=hero+`<div class="wrap">
 <section class="sec"><div class="sh"><h2>나의 AI 여행 지도</h2><span class="sub">한 칸씩 지나가면 수료증까지</span><a href="#road">자세히 →</a></div>${tmap()}</section>
 <section class="sec"><div class="sh"><h2>오늘의 강좌</h2><span class="sub">${list.length}개 강좌</span></div>
 <div class="chips" role="group" aria-label="분야" style="margin:0 0 16px">${CATS.filter(([k])=>k=='all'||S.some(s=>pub(s)&&meta(s).cat==k)).map(([k,n])=>`<button class="chip" data-c="${k}" aria-pressed="${CAT==k}">${n}</button>`).join('')}${PFS.map(([k,n])=>`<button class="chip pf" data-pf="${k}" aria-pressed="${PF==k}">${n}</button>`).join('')}</div>${cgrid(list)}</section>
 ${srowT()}${quizSec()}</div>`;
 bindSrowT();
 document.querySelectorAll('.chip.pf').forEach(b=>b.onclick=()=>{PF=b.dataset.pf;home()});
 document.querySelectorAll('.chip:not(.pf):not(.st)').forEach(b=>b.onclick=()=>{CAT=b.dataset.c;home()});
};
window.roadPage=function(){app.innerHTML=`<div class="wrap"><section class="sec"><div class="sh"><h2>나의 AI 여행 지도</h2><span class="sub">출발 → 숲 → 보물 → 성 → 수료</span></div>${tmap()}</section><section class="sec"><div class="sh"><h2>전체 강좌</h2></div>${cgrid(S)}</section></div>`};

/* 퀴즈 화면 — 한 문제씩, 고양이가 묻고 답한다 */
let QS=null;
function pickQ(){const all=[];S.forEach(s=>s.items.forEach(i=>{const z=QZK(i.title);if(z)z.q.forEach(q=>all.push({q,s,i}))}));
 for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]]}return all.slice(0,3)}
window.quizPage=function(){if(!QS||QS.end){QS={L:pickQ(),i:0,r:[],pt:0}}
 const x=QS.L[QS.i];if(!x){app.innerHTML='<div class="wrap"><div class="empty">퀴즈 문항이 아직 없어요.</div></div>';return}
 const ans=QS.r[QS.i];const[q,opts,a,ex]=x.q;
 const dots=QS.L.map((_,j)=>`<i class="${j<QS.r.length?(QS.r[j].ok?'ok':'no'):j==QS.i?'now':''}"></i>`).join('');
 const hdImg=ans==null?8:ans.ok?65:51;
 app.innerHTML=`<div class="wrap"><div class="cq"><div class="top">퀴즈 ${QS.i+1} / ${QS.L.length}<span style="color:var(--g);font-size:14px;margin-left:8px">${QS.pt}점</span><span class="dots">${dots}</span></div>
 <div class="hd"><img src="${W(hdImg)}" alt=""></div><div class="bub">${esc(q)}</div>
 <div class="opts">${opts.map((o,j)=>`<button class="op ${ans!=null?(j==a?'ok':j==ans.c?'no':''):''}" data-j="${j}" ${ans!=null?'disabled':''}><i>${j+1}</i>${esc(o)}${ans!=null&&j==a?' ✓':''}</button>`).join('')}</div>
 ${ans!=null?`<div class="fb ${ans.ok?'':'no'}"><img src="${W(ans.ok?65:51)}" alt=""><div><b>${ans.ok?'정답이에요! +10점':'아쉬워요, 정답은 '+(a+1)+'번'}</b><p>${esc(ex)}</p></div></div>
 <button class="btn p big nx" id="qn">${QS.i<QS.L.length-1?'다음 문제 →':'결과 보기'}</button>`:''}
 <div class="from">출처 강의 · <a href="#${key(x.s,x.i.n)}" style="text-decoration:underline">${esc(fix(x.s.name))} ${pad(x.i.n)}강</a></div></div></div>`;
 document.querySelectorAll('.op[data-j]').forEach(b=>b.onclick=()=>{const c=+b.dataset.j,ok=c==a;QS.r[QS.i]={c,ok};if(ok)QS.pt+=10;quizPage()});
 const n=$('#qn');if(n)n.onclick=()=>{if(QS.i<QS.L.length-1){QS.i++;quizPage()}else quizEnd()}};
function quizEnd(){const ok=QS.r.filter(r=>r.ok).length;QS.end=1;localStorage.edu_qbest=Math.max(+localStorage.edu_qbest||0,QS.pt);
 app.innerHTML=`<div class="wrap"><div class="cq"><div class="top">퀴즈 결과<span class="dots">${QS.r.map(r=>`<i class="${r.ok?'ok':'no'}"></i>`).join('')}</span></div>
 <div class="hd"><img src="${W(ok>=2?6:51)}" alt=""></div><div class="bub">${QS.L.length}문제 중 ${ok}개 맞혔어요 · ${QS.pt}점 ${ok>=2?'🎉':''}</div>
 <div class="fb ${ok>=2?'':'no'}" style="margin-top:16px"><img src="${W(ok>=2?7:68)}" alt=""><div><b>${ok>=2?'잘했어요!':'다시 해 볼까요?'}</b><p>최고 점수 ${localStorage.edu_qbest}점 · 강의마다 있는 확인 퀴즈를 통과하면 수료증에 반영돼요.</p></div></div>
 <button class="btn p big nx" id="qa">새 문제 3개 풀기</button></div></div>`;
 $('#qa').onclick=()=>{QS=null;quizPage()}}

/* 강의실 확인 퀴즈에도 고양이 */
const L0=learn,B0=bindLearn;
window.learn=function(s,it,k){const h=L0(s,it,k);if(!h)return h;
 return h.replace('<div id="lq">',`<div id="lq"><div class="lxcat"><img src="${W(8)}" alt=""><div><b>고양이 선생님 퀴즈</b><div class="note" style="color:#9ca3af">3문항 중 2개를 맞히면 통과예요.</div></div></div>`)};
window.bindLearn=function(s,it,k){B0(s,it,k);const g=$('#qgo');if(!g)return;
 g.addEventListener('click',()=>{const r=$('#qrs');if(!r||!/\d\/3/.test(r.textContent))return;const ok=/통과/.test(r.textContent);
  let box=$('#lxres');if(!box){box=document.createElement('div');box.id='lxres';g.parentNode.insertBefore(box,g)}
  box.className='lxres'+(ok?'':' no');box.innerHTML=`<img src="${W(ok?65:51)}" alt=""><div><b>${ok?'통과! 잘했어요':'조금만 더!'}</b><div class="note" style="color:#cbd5e1">${ok?'다음 강의로 가 볼까요?':'풀이를 읽고 다시 골라 보세요.'}</div></div>`})};

/* 숏강의 업 · 다운 — 업이 많은 편부터 */
const VK='edu_vote';const V=()=>JSON.parse(localStorage[VK]||'{}');
const score=x=>(x.up||0)-(x.down||0)+(V()[x.id]||0);
function sortSH(){SH.sort((a,b)=>score(b)-score(a))}
sortSH();
const vbtn=x=>{const v=V()[x.id]||0;return `<div class="vt"><button data-vu="${x.id}" aria-pressed="${v==1}">▲ 업 ${(x.up||0)+(v==1?1:0)}</button><button data-vd="${x.id}" aria-pressed="${v==-1}">▼ ${(x.down||0)+(v==-1?1:0)}</button></div>`};
const SC0=scover;window.scover=x=>`<div class="shw">${SC0(x)}${vbtn(x)}</div>`;
function vote(id,d){const o=V();o[id]=o[id]==d?0:d;localStorage[VK]=JSON.stringify(o);toast(o[id]==1?'업! 더 위로 올라가요':o[id]==-1?'다운 · 덜 보이게 할게요':'선택을 풀었어요')}
document.addEventListener('click',e=>{const u=e.target.closest('[data-vu],[data-vd]');if(!u)return;e.preventDefault();e.stopPropagation();
 const id=u.dataset.vu||u.dataset.vd;vote(id,u.dataset.vu?1:-1);
 if(u.closest('.reel')){const v=V()[id]||0,x=SH.find(z=>z.id==id),ac=u.closest('.ac');ac.querySelector('.vu').setAttribute('aria-pressed',v==1);ac.querySelector('.vd').setAttribute('aria-pressed',v==-1);ac.querySelector('small').textContent=(x.up||0)+(v==1?1:0)}
 else{sortSH();route()}},true);
const SP0=shortsPage;window.shortsPage=function(st){SP0(st);const v=V();
 document.querySelectorAll('.sp').forEach(el=>{const x=SH[+el.dataset.si],ac=el.querySelector('.ac');if(!x||!ac)return;
  ac.insertAdjacentHTML('afterbegin',`<button class="vu" data-vu="${x.id}" aria-pressed="${v[x.id]==1}" aria-label="업">▲</button><small>${(x.up||0)+(v[x.id]==1?1:0)}</small><button class="vd" data-vd="${x.id}" aria-pressed="${v[x.id]==-1}" aria-label="다운">▼</button>`)})};

/* 메뉴에 퀴즈 · 길 */
const N0=nav;window.nav=function(cur){N0(cur);const g=$('#gnb');if(!g)return;const sh=g.querySelector('a[href="#short"]');
 if(sh&&!g.querySelector('a[href="#quiz"]'))g.querySelector('a[href="#road"]')?.insertAdjacentHTML('afterend',`<a href="#quiz" ${cur=='quiz'?'aria-current="page"':''}>퀴즈</a>`);
 const rd=g.querySelector('a[href="#road"]');if(rd)rd.textContent='여행 지도'};
const R1=window.route;window.route=function(){const h=decodeURIComponent(location.hash.slice(1));
 if(h=='quiz'){clearInterval(heroT);quizPage();nav('quiz');scrollTo(0,0);return}if(h!='quiz')QS=QS&&QS.end?null:QS;R1()};
/* v35 — 문동은 v3 시안 모양: 크림 바탕 · Jua 제목 · 게임 단추 · 지도+강좌 한 구역 · 첫 화면 퀴즈 바로 풀기 (2026-12-14 준보 「두팔 ㄱㄱ」) */
(function(){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Jua&display=swap';document.head.appendChild(l);
const c=document.createElement('style');c.textContent=`
:root{--o:#f29a2e;--o2:#d97f12;--cr:#fff8ee}
body,header{background:var(--cr)!important}
.c-hero h1,.sh h2,.logo b,.hq .bub,.ccard h3,.cst b,.qteaser b{font-family:"Jua","Pretendard Variable",sans-serif!important;font-weight:400!important;letter-spacing:-.01em}
.c-hero h1{font-size:clamp(32px,3.8vw,48px)}.sh h2{font-size:26px}
.c-hero{background-color:#fff;border:4px solid #fff;box-shadow:0 12px 32px #b4824014}
.c-hero .badge{display:inline-block;background:#fff;border:2px solid #efe3cf;color:var(--g);font-size:13px;font-weight:700;padding:5px 12px;border-radius:99px;margin-bottom:14px}
.c-hero .say{position:absolute;right:290px;top:44px;background:#fff;color:var(--o2);font-family:"Jua",sans-serif;font-size:19px;padding:10px 18px;border-radius:18px;box-shadow:0 6px 18px #0000000f;z-index:2}
.btn.p{box-shadow:0 5px 0 #2b5a14!important;transition:transform .08s,box-shadow .08s}.btn.p:active{transform:translateY(4px);box-shadow:0 1px 0 #2b5a14!important}
.c-hero .btn.gh{box-shadow:0 5px 0 #d5e8bf}.c-hero .btn{font-family:"Jua",sans-serif;font-size:17px;height:50px}
.trip .cmap{background:#ecf8dc;border:2px solid #d8eebd;margin-bottom:22px}
.cst .me{background:var(--o)!important}.cst.on b{color:var(--o2)!important}
.trip .sub2{display:flex;align-items:center;gap:10px;margin:4px 0 12px}.trip .sub2 b{font-family:"Jua",sans-serif;font-size:20px;font-weight:400}.trip .sub2 span{color:#888;font-size:14px}
.ccard{border:2px solid #f1e8d8;border-radius:22px;box-shadow:0 6px 0 #f1e8d8}.ccard:hover{box-shadow:0 10px 0 #eadcc4}
.hq{background:#fff;border:2px solid #f1e8d8;border-radius:24px;padding:22px 24px;box-shadow:0 6px 0 #f1e8d8}
.hq .top{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--g)}.hq .top .pt{color:var(--o2)}.hq .top .dots{margin-left:auto;display:flex;gap:6px}
.hq .dots i{width:30px;height:8px;border-radius:9px;background:#eee}.hq .dots i.now{background:var(--o)}.hq .dots i.ok{background:var(--g2)}.hq .dots i.no{background:#f19c9c}
.hq .row{display:flex;gap:16px;align-items:center;margin:16px 0}.hq .row img{height:100px}
.hq .bub{flex:1;border:3px solid var(--g2);border-radius:20px;padding:16px 20px;font-size:21px;line-height:1.4;position:relative}
.hq .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.hq .op{display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:2px solid #efe3cf;border-radius:16px;padding:14px 16px;font-size:16px;font-weight:600;box-shadow:0 4px 0 #efe3cf}
.hq .op:hover:not([disabled]){border-color:var(--g2)}.hq .op i{font-style:normal;width:26px;height:26px;border-radius:50%;background:#f6efe2;display:grid;place-items:center;font-size:13px;flex:none}
.hq .op.ok{border-color:var(--g2);background:#f1f9e6}.hq .op.ok i{background:var(--g2);color:#fff}.hq .op.no{border-color:#f19c9c;background:#fff3f3}
.hq .fb{display:flex;gap:12px;align-items:center;margin-top:14px;background:#fff6e8;border-radius:16px;padding:12px 16px}.hq .fb img{height:56px}.hq .fb b{font-family:"Jua",sans-serif;font-weight:400;font-size:19px;color:var(--o2)}.hq .fb.no b{color:#d05050}.hq .fb p{margin:2px 0 0;color:#666;font-size:14px}
.hq .nx{margin-left:auto;white-space:nowrap}
@media(max-width:900px){.c-hero .t{position:relative!important;z-index:1;left:0!important;top:0!important;max-width:none}.c-hero .cta .btn{flex:1}.c-hero:before{background:linear-gradient(180deg,#fff 48%,#fff0 78%)!important}.c-hero{padding-bottom:200px!important}.c-hero>img{height:200px!important}}
@media(max-width:640px){.c-hero .say{display:none}.hq .opts{grid-template-columns:1fr}.hq .row img{height:70px}.hq .bub{font-size:18px}.hq .fb{flex-wrap:wrap}.hq .nx{margin-left:0;width:100%}}
`;document.head.appendChild(c)})();
quizSec=function(){if(!QS||QS.end)QS={L:pickQ(),i:0,r:[],pt:0};const x=QS.L[QS.i];
 if(!x)return `<section class="sec"><div class="sh"><h2>오늘의 퀴즈</h2></div><a class="qteaser" href="#quiz"><b>퀴즈 풀기 ▶</b></a></section>`;
 const ans=QS.r[QS.i],[q,opts,a,ex]=x.q;
 const dots=QS.L.map((_,j)=>`<i class="${j<QS.r.length?(QS.r[j].ok?'ok':'no'):j==QS.i?'now':''}"></i>`).join('');
 return `<section class="sec" id="hqs"><div class="sh"><h2>오늘의 퀴즈</h2><span class="sub">맞히면 +10점</span><a href="#quiz">퀴즈 화면 →</a></div>
 <div class="hq"><div class="top">퀴즈 ${QS.i+1} / ${QS.L.length}<span class="pt">${QS.pt}점</span><span class="dots">${dots}</span></div>
 <div class="row"><img src="${W(ans==null?8:ans.ok?65:51)}" alt=""><div class="bub">${esc(q)}</div></div>
 <div class="opts">${opts.map((o,j)=>`<button class="op ${ans!=null?(j==a?'ok':j==ans.c?'no':''):''}" data-hj="${j}" ${ans!=null?'disabled':''}><i>${j+1}</i>${esc(o)}${ans!=null&&j==a?' ✓':''}</button>`).join('')}</div>
 ${ans!=null?`<div class="fb ${ans.ok?'':'no'}"><img src="${W(ans.ok?65:51)}" alt=""><div><b>${ans.ok?'정답이에요! +10점':'아쉬워요, 정답은 '+(a+1)+'번'}</b><p>${esc(ex)}</p></div><button class="btn p nx" id="hqn">${QS.i<QS.L.length-1?'다음 문제 →':'결과 보기'}</button></div>`:''}
 </div></section>`};
function bindHQ(){document.querySelectorAll('.op[data-hj]').forEach(b=>b.onclick=()=>{const x=QS.L[QS.i],a=x.q[2],c=+b.dataset.hj,ok=c==a;QS.r[QS.i]={c,ok};if(ok)QS.pt+=10;
  const s=$('#hqs');s.outerHTML=quizSec();bindHQ()});
 const n=$('#hqn');if(n)n.onclick=()=>{if(QS.i<QS.L.length-1){QS.i++;const s=$('#hqs');s.outerHTML=quizSec();bindHQ()}else{location.hash='#quiz'}}}
const _home=window.home;
window.home=function(){_home();
 /* 지도 + 오늘의 강좌를 한 구역으로 */
 const secs=[...document.querySelectorAll('#app .wrap>section.sec, .wrap>section.sec')];
 const mapS=secs.find(s=>s.querySelector('.cmap')),crs=secs.find(s=>s.querySelector('.ccards')&&!s.querySelector('.cmap'));
 if(mapS&&crs){mapS.classList.add('trip');const h=mapS.querySelector('.sh h2');if(h)h.textContent='나의 AI 여행';const sb=mapS.querySelector('.sh .sub');if(sb)sb.textContent='한 칸씩 지나가면 수료증까지 · 아래에서 강좌를 골라 시작';
  const n=crs.querySelector('.sh .sub');const t=document.createElement('div');t.className='sub2';t.innerHTML=`<b>오늘의 강좌</b><span>${n?n.textContent:''}</span>`;
  mapS.appendChild(t);[...crs.children].forEach(ch=>{if(!ch.classList.contains('sh'))mapS.appendChild(ch)});crs.remove()}
 /* 첫 화면 말풍선 · 배지 */
 const hr=document.querySelector('.c-hero');if(hr&&!hr.querySelector('.say')){const t=hr.querySelector('.t');t.insertAdjacentHTML('afterbegin','<span class="badge">하루 3분 · 실무 AI</span>');hr.insertAdjacentHTML('beforeend','<span class="say">안녕! 같이 가자옹</span>')}
 bindHQ()};

})();
