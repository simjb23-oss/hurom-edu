/* v53 소개 맨 앞 · 여행 지도는 내 학습 안으로 / v52 소개 탭 — 메뉴 「강사진」→「소개」, 「퀴즈」 메뉴 뺌(퀴즈는 강의 안 확인 퀴즈로), 소개 화면 안에 에듀랩 소개 + 강사진 */
(function(){
const N0=window.nav;window.nav=function(cur){N0(cur);const g=document.getElementById('gnb');if(!g)return;
 g.querySelector('a[href="#quiz"]')?.remove();const t=g.querySelector('a[href="#tutors"]');if(t){t.href='#about';t.textContent='소개';if(cur=='tutors'||cur=='about')t.setAttribute('aria-current','page');g.prepend(t)}
 g.querySelector('a[href="#road"]')?.remove();if(cur=='road')g.querySelector('a[href="#me"]')?.setAttribute('aria-current','page')};
const R0=window.route;window.route=function(){const h=decodeURIComponent(location.hash.slice(1));
 if(h=='about'){history.replaceState(null,'','#tutors');}
 R0();const hh=decodeURIComponent(location.hash.slice(1));
 if(hh=='road'){window.nav&&window.nav('road');return}
 if(hh=='me'){const w=document.querySelector('#app .wrap')||document.getElementById('app');if(w&&!w.querySelector('.mytrip')&&typeof window.road=='function'){w.insertAdjacentHTML('afterbegin',`<section class="sec mytrip"><div class="sh"><h2>나의 AI 여행 지도</h2><span class="sub">한 칸씩 지나가면 수료증까지</span><a href="#road">크게 보기 →</a></div>${window.road()}</section>`)}return}
 if(hh!='tutors')return;
 window.nav&&window.nav('tutors');
 const w=document.querySelector('#app .wrap')||document.getElementById('app');if(!w||w.querySelector('.about'))return;
 w.insertAdjacentHTML('afterbegin',`<section class="sec about"><div class="sh"><h2>소개</h2><span class="sub">휴롬 에듀랩은 휴롬 사람들이 함께 배우는 실무 AI 아카데미입니다</span></div>
 <div class="abg">
  <div class="abx"><b>무엇을 배우나요</b><p>업무에 바로 쓰는 AI 강좌 · 숏강의 · 요리 레시피 · 제철건강 · 퀴즈</p></div>
  <div class="abx"><b>어떻게 배우나요</b><p>여행 지도를 따라 한 칸씩, 짧은 영상과 퀴즈로 익히고 수료증을 받아요</p></div>
  <div class="abx"><b>누가 만드나요</b><p>AX팀과 사내 AX 챔피언이 함께 만들고, 누구나 「함께 만들기」로 강좌를 보탤 수 있어요</p></div>
 </div></section>`);
 const h2=[...w.querySelectorAll('h2')].find(x=>x.textContent.trim()=='강사진');if(h2)h2.id='tutors-h';
};
const st=document.createElement('style');st.textContent='.about .abg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.about .abx{border:1px solid var(--line);border-radius:14px;padding:18px 20px;background:#fff}.about .abx b{display:block;font-size:16px;margin-bottom:6px}.about .abx p{margin:0;color:var(--mut);font-size:14.5px;line-height:1.6;word-break:keep-all}@media(max-width:900px){.about .abg{grid-template-columns:1fr}}';document.head.appendChild(st);
})();
