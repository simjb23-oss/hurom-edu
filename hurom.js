/* v42 — 「휴롬 전용」 탭: 휴롬 임직원(회사 M365 로그인)만 보는 사내 교육 (2026-12-18 준보 「휴롬 전용교육 탭 하나 만들어라」) */
(function(){
const IDS=['hub','hubdoc','m365','m365doc'];   // 휴롬 전용 강좌 — 여기에 id 를 더하면 탭에 나온다
const SOON=[['휴롬 제품 교육','착즙기 구조 · 세척 · 고객 응대에 자주 나오는 질문'],['전자결재 · 전자장부','처음 쓰는 사람을 위한 따라 하기'],['보안 · 개인정보 기본','회사 자료 · 고객 정보 다루는 법']];
const isStaff=()=>/@hurom\.com$/i.test(localStorage.edu_mail||localStorage.edu_owner||'');
const st=document.createElement('style');st.textContent=`.hlock{max-width:520px;margin:30px auto;background:#fff;border:1px solid var(--line);border-radius:16px;padding:34px 28px;text-align:center}
.hlock h3{margin:10px 0 6px;font-size:20px}.hlock p{color:var(--mut);margin:0 0 20px;line-height:1.6}
.hlock button{display:inline-flex;gap:10px;align-items:center;padding:12px 22px;border:1px solid #8c8c8c;border-radius:6px;background:#fff;font-size:15px;cursor:pointer}
.hsoon{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin-top:8px}
.hsoon div{border:1px dashed var(--line);border-radius:14px;padding:18px;background:#fff}.hsoon b{display:block;margin-bottom:6px}.hsoon span{color:var(--mut);font-size:13.5px}
.hsoon em{display:inline-block;margin-top:10px;font-style:normal;font-size:12px;font-weight:700;color:var(--mut);background:var(--soft);padding:3px 9px;border-radius:999px}
.hbadge{display:inline-block;font-size:12px;font-weight:700;color:#fff;background:var(--g);padding:3px 10px;border-radius:999px;margin-left:8px;vertical-align:middle}`;document.head.appendChild(st);
const MSL='<svg width="18" height="18" viewBox="0 0 21 21"><rect width="10" height="10" fill="#f25022"/><rect x="11" width="10" height="10" fill="#7fba00"/><rect y="11" width="10" height="10" fill="#00a4ef"/><rect x="11" y="11" width="10" height="10" fill="#ffb900"/></svg>';
function page(){const app=document.getElementById('app');
 const head=`<div class="sh"><h2>휴롬 전용 교육<span class="hbadge">임직원</span></h2><span class="sub">휴롬 식구만 보는 사내 교육 · 회사 M365 계정으로 로그인하면 열려요</span></div>`;
 if(!isStaff()){app.innerHTML=`<div class="wrap"><section class="sec">${head}<div class="hlock"><div style="font-size:38px">🔒</div><h3>휴롬 임직원 전용이에요</h3><p>회사 계정(@hurom.com)으로 로그인하면<br>사내 교육을 볼 수 있어요.</p><button id="hlogin">${MSL}회사 계정으로 로그인</button></div></section></div>`;
  document.getElementById('hlogin').onclick=()=>{try{MS.loginRedirect({scopes:['openid','profile'],prompt:'select_account'})}catch(e){alert('로그인을 열지 못했어요. 오른쪽 위 [로그인]을 눌러 주세요.')}};return}
 const L=IDS.map(i=>(window.EDU&&EDU.series||[]).find(s=>s.id==i)).filter(Boolean),cd=window.card||card;
 app.innerHTML=`<div class="wrap"><section class="sec">${head}<div class="ccards">${L.map(cd).join('')}</div></section>
 <section class="sec"><div class="sh"><h2>곧 열려요</h2><span class="sub">휴롬 전용으로 준비 중인 교육</span></div><div class="hsoon">${SOON.map(([t,d])=>`<div><b>${t}</b><span>${d}</span><br><em>준비 중</em></div>`).join('')}</div></section></div>`}
const N0=window.nav;window.nav=function(cur){N0(cur);const g=document.getElementById('gnb');if(g&&!g.querySelector('[href="#hurom"]')){const a=document.createElement('a');a.href='#hurom';a.textContent='휴롬 전용';if(cur=='hurom')a.setAttribute('aria-current','page');const r=g.querySelector('a[href="#short"]');g.insertBefore(a,r||null)}};
const R0=window.route;window.route=function(){const h=decodeURIComponent(location.hash.slice(1));
 if(h=='hurom'){try{clearInterval(window.heroT)}catch(x){}page();nav('hurom');scrollTo(0,0);return}R0()};
})();
