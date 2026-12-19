/* v56 — 직무 지도(NCS 기반) 첫 판: 전 직무 얕게 + 레벨 틀 + 내 수준 점검(이 기기에만 저장) (2026-12-19 준보 「전 부서 얕게 (직무 지도 + 레벨 틀)」)
   공개 주소라 실제 본부 · 팀 이름 · 사람 이름은 넣지 않고 직무 이름만 쓴다. chk:1 = NCS 세분류를 누리집과 아직 대조하지 못한 줄, own = 휴롬 고유 능력(자체 능력단위). */
(function(){
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LV=[
 [1,'시키는 대로','구체적인 지시와 감독 아래 단순하고 반복되는 일을 한다'],
 [2,'정해진 일 혼자','일반적인 지시와 감독 아래 정해진 절차의 일을 한다'],
 [3,'맡은 범위 스스로','제한된 권한 안에서 기초 이론과 지식으로 일을 한다'],
 [4,'실무 담당','일반적인 권한 안에서 폭넓은 지식으로 복잡하고 다양한 일을 한다'],
 [5,'책임 실무 · 가르침','포괄적인 권한 안에서 일하고, 아는 것을 남에게 전한다'],
 [6,'팀 이끎','독립된 권한으로 일하고, 팀의 결과에 책임을 진다'],
 [7,'분야 전문가','가까운 분야까지 아우르는 전문 지식으로 조직 전반의 일을 책임진다'],
 [8,'최고 전문가','새 이론과 방법을 만들고 조직 전체에 책임을 진다']];
const ST=[['입문','1~2년차',2],['실무','3~7년차',4],['책임','파트를 맡는 단계',5],['리더','팀을 맡는 단계',6],['전문','본부 · 분야를 맡는 단계',7]];
const AI={n:'AI 활용 (휴롬 공통)',own:1,d:-1,c:['native','ai4all']};
const G=[
 ['경영지원',[
  {id:'plan',n:'경영기획 · 전략',p:['경영·회계·사무','기획사무','경영기획','경영기획'],u:['사업환경 분석','경영계획 수립','경영실적 분석']},
  {id:'fin',n:'재무 · 회계',p:['경영·회계·사무','재무·회계','회계','회계·감사'],u:['전표 관리','결산 처리','원가 계산']},
  {id:'hr',n:'인사 · 조직문화',p:['경영·회계·사무','총무·인사','인사·조직','인사'],u:['인력 채용','인사 평가','교육훈련 운영']},
  {id:'ga',n:'총무 · 자산관리',p:['경영·회계·사무','총무·인사','총무','총무'],u:['자산 관리','사무환경 관리','행사 지원']},
  {id:'law',n:'법무 · 감사',p:['법률·경찰·소방·교도·국방','법률','법무','법무'],u:['계약 검토','법률 자문','준법 점검'],chk:1},
  {id:'ip',n:'지식재산',p:['법률·경찰·소방·교도·국방','법률','지식재산관리','지식재산관리'],u:['특허 · 상표 출원','권리 유지 관리','침해 대응'],chk:1},
  {id:'esg',n:'ESG 경영',p:['경영·회계·사무','기획사무','경영기획','경영기획'],u:['ESG 지표 관리',{n:'지속가능 보고',own:1},{n:'협력사 점검',own:1}],chk:1},
  {id:'scm',n:'물류',p:['경영·회계·사무','생산·품질관리','유통관리','물류관리'],u:['입출고 관리','재고 관리','운송 관리'],chk:1},
  {id:'buy',n:'구매',p:['경영·회계·사무','생산·품질관리','생산관리','구매조달'],u:['구매 계획 수립','협력사 선정 · 평가','발주 · 납기 관리']}]],
 ['영업 · 마케팅',[
  {id:'mk',n:'마케팅',p:['경영·회계·사무','기획사무','마케팅','마케팅전략기획'],u:['시장 환경 분석','마케팅 전략 수립','캠페인 실행 · 성과 분석'],c:['creator']},
  {id:'pf',n:'퍼포먼스 마케팅',p:['경영·회계·사무','기획사무','마케팅','마케팅전략기획'],u:[{n:'디지털 광고 운영',own:1},'성과 지표 분석',{n:'자사몰 전환 개선',own:1}],c:['creator'],chk:1},
  {id:'cd',n:'커뮤니케이션 디자인',p:['문화·예술·디자인·방송','디자인','디자인','시각디자인'],u:['시각디자인 기획','시안 제작','디자인 제작 관리'],c:['creator']},
  {id:'ds',n:'국내 영업',p:['영업판매','영업','일반·해외영업','일반영업'],u:['영업 계획 수립','거래처 관리','매출 채권 관리']},
  {id:'os',n:'해외 영업',p:['영업판매','영업','일반·해외영업','해외영업'],u:['해외 시장 조사','바이어 발굴 · 협상','수출입 실무']},
  {id:'mc',n:'미디어 커머스 (홈쇼핑 · 라이브)',p:['영업판매','판매','e-비즈니스','전자상거래'],u:['온라인 판매 기획',{n:'홈쇼핑 방송 준비',own:1},{n:'방송 뒤 성과 분석',own:1}],c:['creator'],chk:1}]],
 ['상품',[
  {id:'pm',n:'상품 전략 · 기획',p:['경영·회계·사무','기획사무','마케팅','마케팅전략기획'],u:[{n:'상품 기획',own:1},'시장 · 경쟁 제품 분석',{n:'출시 일정 관리',own:1}],chk:1},
  {id:'pd',n:'상품 디자인',p:['문화·예술·디자인·방송','디자인','디자인','제품디자인'],u:['제품디자인 리서치','디자인 구체화','양산 디자인 관리']},
  {id:'fn',n:'식품영양 연구 (레시피)',p:['식품가공','식품가공','식품가공','식품가공'],u:[{n:'착즙 레시피 개발',own:1},'영양 성분 분석',{n:'건강 콘텐츠 감수',own:1}],chk:1}]],
 ['연구개발 · 생산 · 품질',[
  {id:'rd',n:'제품 개발 (기구 설계)',p:['기계','기계설계','설계','기계요소설계'],u:['요소 부품 설계','사출 금형 검토',{n:'착즙 구조 설계',own:1}]},
  {id:'ec',n:'전장 · 제어',p:['전기·전자','전자기기개발','가전기기개발','가전기기하드웨어개발'],u:['회로 설계','제어 소프트웨어 개발','전기 안전 규격 대응'],chk:1},
  {id:'rp',n:'개발 기획',p:['사업관리','사업관리','프로젝트관리','프로젝트관리'],u:['개발 일정 관리','개발 원가 관리','위험 관리'],chk:1},
  {id:'mf',n:'생산',p:['경영·회계·사무','생산·품질관리','생산관리','생산관리'],u:['생산 계획 수립','공정 관리','설비 관리'],chk:1},
  {id:'qc',n:'품질 관리',p:['경영·회계·사무','생산·품질관리','품질관리','품질관리'],u:['수입 검사','공정 검사','출하 검사'],chk:1},
  {id:'qa',n:'품질 보증',p:['경영·회계·사무','생산·품질관리','품질관리','품질경영'],u:['품질 경영 체계 운영','신뢰성 시험','고객 불만 원인 분석']}]],
 ['고객',[
  {id:'cs',n:'고객 만족 (상담)',p:['경영·회계·사무','기획사무','마케팅','고객관리'],u:['고객 응대','고객 불만 처리','고객 데이터 분석']},
  {id:'as',n:'AS (수리)',p:['전기·전자','전자기기일반','전자기기설치·정비','가전기기설치·정비'],u:['고장 진단','수리 · 부품 교체',{n:'착즙기 분해 · 세척 안내',own:1}],chk:1},
  {id:'op',n:'고객 운영 기획',p:['경영·회계·사무','기획사무','마케팅','고객관리'],u:['고객 서비스 기획','서비스 지표 관리','서비스 품질 개선']}]],
 ['F&B',[
  {id:'fb',n:'F&B 사업 기획',p:['음식서비스','식음료조리·서비스','식음료서비스','식음료접객'],u:['매장 사업 계획','메뉴 기획','매장 손익 관리'],chk:1},
  {id:'fc',n:'F&B 매장 운영',p:['음식서비스','식음료조리·서비스','식음료서비스','식음료접객'],u:[{n:'착즙 주스 제조',own:1},'위생 관리','접객 서비스'],chk:1}]],
 ['디지털',[
  {id:'it',n:'전산 (IT 운영)',p:['정보통신','정보기술','정보기술운영','IT시스템관리'],u:['시스템 운영 관리','장애 대응','정보 보안 관리']},
  {id:'ax',n:'AX (AI 전환)',p:['정보통신','정보기술','인공지능','인공지능서비스기획'],u:['AI 서비스 기획',{n:'업무 에이전트 설계',own:1},{n:'AI 활용 교육',own:1}],c:['native','creator','ai4all'],chk:1}]]];
const J={};G.forEach(g=>g[1].forEach(j=>{j.g=g[0];j.u=j.u.map(x=>typeof x=='string'?{n:x}:x).concat([AI]);J[j.id]=j}));
const S=()=>{try{return JSON.parse(localStorage.edu_ncs||'{}')}catch(x){return {}}},save=o=>localStorage.edu_ncs=JSON.stringify(o);
const st=document.createElement('style');st.textContent=`
.ncsg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin:0 0 28px}
.ncsj{display:block;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:16px 18px;color:inherit;text-decoration:none}
.ncsj:hover{border-color:var(--g)}.ncsj b{display:block;font-size:17px;margin-bottom:6px}.ncsj span{display:block;font-size:13px;color:var(--mut);line-height:1.5}
.ncsh{font-size:15px;font-weight:700;color:var(--g);margin:0 0 10px}
.ncst{width:100%;border-collapse:collapse;font-size:15px;background:#fff}.ncst th,.ncst td{border-bottom:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
.ncst th{font-size:13px;color:var(--mut);font-weight:600;white-space:nowrap}.ncst td.n{font-weight:700;white-space:nowrap}
.ncsx{overflow-x:auto;margin:0 0 28px}
.ncsp{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}.ncsp button{border:2px solid var(--line);background:#fff;border-radius:99px;padding:8px 16px;font-size:15px;cursor:pointer}
.ncsp button[aria-pressed=true]{border-color:var(--g);color:var(--g);font-weight:700}
.ncsu select{font-size:15px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:#fff}
.ncstag{display:inline-block;font-size:12px;border-radius:99px;padding:2px 8px;margin-left:6px;background:var(--gl);color:var(--g);font-weight:600;white-space:nowrap}
.ncstag.q{background:#fff4e0;color:#9a5b00}
.ncsgap{font-weight:700;white-space:nowrap}.ncsgap.g2{color:#b42318}.ncsgap.g1{color:#9a5b00}.ncsgap.g0{color:var(--g)}
.ncsnote{background:var(--soft);border-radius:var(--r);padding:14px 16px;font-size:14px;line-height:1.6;color:#374151;margin:0 0 28px}
.ncspath{font-size:14px;color:var(--mut);margin:0 0 18px;line-height:1.6}
.ncsnote a,.ncst a{color:var(--g);font-weight:600}`;
document.head.appendChild(st);
const path=j=>j.p.join(' › ');
const tag=u=>u.own?'<span class="ncstag">휴롬 고유</span>':'';
function list(){
 const my=S().job&&J[S().job];
 return `<div class="wrap"><section class="sec"><div class="sh"><h2>직무 지도</h2><span class="sub">국가직무능력표준(NCS)에 맞춘 휴롬 직무 ${Object.keys(J).length}개 · 첫 판</span></div>
 <div class="ncsnote"><b>이렇게 씁니다.</b> ① 내 직무를 고릅니다 ② 능력마다 지금 수준을 고릅니다 ③ 목표와 차이가 큰 것부터 배울 것을 봅니다.<br>
 내가 고른 수준은 <b>이 기기에만</b> 저장되고 회사 서버로 가지 않습니다. 주황 표시 「확인 필요」는 NCS 분류를 아직 누리집과 대조하지 못한 줄입니다.${my?`<br><a href="#ncs/${my.id}">내가 고른 직무 「${e(my.n)}」 이어서 보기 →</a>`:''}</div>
 ${G.map(g=>`<p class="ncsh">${e(g[0])}</p><div class="ncsg">${g[1].map(j=>`<a class="ncsj" href="#ncs/${j.id}"><b>${e(j.n)}${j.chk?'<span class="ncstag q">확인 필요</span>':''}</b><span>${e(path(j))}</span><span>${j.u.slice(0,3).map(u=>e(u.n)).join(' · ')}</span></a>`).join('')}</div>`).join('')}
 <div class="sh"><h2>레벨 틀</h2><span class="sub">NCS 8수준 + 휴롬 단계(안)</span></div>
 <div class="ncsx"><table class="ncst"><tr><th>수준</th><th>한마디</th><th>할 수 있는 일</th><th>휴롬 단계(안)</th></tr>
 ${LV.map(l=>`<tr><td class="n">${l[0]}수준</td><td class="n">${l[1]}</td><td>${l[2]}</td><td>${ST.filter(s=>s[2]==l[0]).map(s=>`${s[0]} (${s[1]})`).join('')||(l[0]==3?'입문 → 실무 사이':l[0]==1?'수습':l[0]==8?'사내 최고 전문가':'')}</td></tr>`).join('')}</table></div>
 <div class="ncsnote">휴롬 단계는 아직 안(案)입니다. 실제 직급 · 평가 제도와 맞추는 일은 인사 쪽 확인이 필요합니다.</div></section></div>`}
function job(id){
 const j=J[id];if(!j)return list();const o=S();o.job=id;o.stage=o.stage??1;o.now=o.now||{};o.now[id]=o.now[id]||{};save(o);
 const tg=ST[o.stage][2],rows=j.u.map((u,i)=>{const t=Math.max(1,tg+(u.d||0)),nw=+o.now[id][i]||0,gap=nw?t-nw:null;
  const cs=(u.c||j.c||[]).filter(c=>window.EDU&&EDU.series.some(s=>s.id==c)).map(c=>`<a href="#c/${c}">${e(EDU.series.find(s=>s.id==c).name)}</a>`);
  const how=gap==null?'지금 수준을 골라 주세요':gap>=2?'기초부터: 강의 + 선배와 함께 해 보기':gap==1?'한 단계: 실제 과제를 맡아 해 보기':'목표에 닿음: 다음 단계 준비 · 동료 가르치기';
  return `<tr class="ncsu"><td class="n">${e(u.n)}${tag(u)}</td><td><select data-u="${i}" aria-label="${e(u.n)} 지금 수준"><option value="0">고르기</option>${LV.map(l=>`<option value="${l[0]}"${nw==l[0]?' selected':''}>${l[0]}수준 · ${l[1]}</option>`).join('')}</select></td><td class="n">${t}수준</td>
  <td class="ncsgap ${gap==null?'':gap>=2?'g2':gap==1?'g1':'g0'}">${gap==null?'–':gap>0?'+'+gap+' 단계':'닿음'}</td><td>${how}${cs.length?'<br>'+cs.join(' · '):u.own||gap==null?'':'<br><span style="color:var(--mut);font-size:13px">에듀랩에 아직 강의가 없습니다</span>'}</td></tr>`});
 return `<div class="wrap"><section class="sec"><div class="sh"><h2>${e(j.n)}</h2><span class="sub">${e(j.g)}</span><a href="#ncs" style="white-space:nowrap">← 직무 지도</a></div>
 <p class="ncspath">NCS 분류: ${e(path(j))}${j.chk?'<span class="ncstag q">확인 필요</span>':''}</p>
 <p class="ncsh">내 단계</p><div class="ncsp">${ST.map((s,i)=>`<button data-st="${i}" aria-pressed="${i==o.stage}">${s[0]} <small>(${s[1]})</small></button>`).join('')}</div>
 <div class="ncsx"><table class="ncst"><tr><th>능력</th><th>지금 수준</th><th>목표</th><th>차이</th><th>이렇게 채웁니다</th></tr>${rows.join('')}</table></div>
 <div class="ncsnote">목표 수준은 고른 단계에서 자동으로 정해집니다(첫 판 기준, 능력마다 조정 전). 능력 이름은 NCS 능력단위를 휴롬 일에 맞게 줄여 쓴 초안입니다.<br>고른 값은 이 기기에만 저장됩니다. <a href="javascript:void 0" id="ncsreset">내 점검 지우기</a></div></section></div>`}
function draw(h){const app=document.getElementById('app');const id=h.split('/')[1];app.innerHTML=id?job(id):list();
 app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const o=S();o.stage=+b.dataset.st;save(o);draw(h)});
 app.querySelectorAll('select[data-u]').forEach(s=>s.onchange=()=>{const o=S();o.now=o.now||{};o.now[id]=o.now[id]||{};o.now[id][s.dataset.u]=+s.value;save(o);draw(h)});
 const r=document.getElementById('ncsreset');if(r)r.onclick=()=>{if(confirm('이 기기에 저장된 내 직무 점검을 지울까요?')){localStorage.removeItem('edu_ncs');location.hash='ncs'}}}
const R0=window.route;window.route=function(){const h=decodeURIComponent(location.hash.slice(1));
 if(h=='ncs'||h.startsWith('ncs/')){try{clearInterval(heroT)}catch(x){}draw(h);window.nav&&window.nav('me');scrollTo(0,0);return}
 R0();if(h=='me'){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.myncs')){const my=S().job&&J[S().job];
  const html=`<section class="sec myncs"><div class="sh"><h2>내 직무 지도</h2><span class="sub">NCS 기준으로 내 직무 수준을 점검하고 배울 것을 찾아요</span><a href="#ncs${my?'/'+my.id:''}">${my?e(my.n)+' 이어서 보기':'직무 고르기'} →</a></div></section>`;
  const t=w.querySelector('.mytrip');t?t.insertAdjacentHTML('afterend',html):w.insertAdjacentHTML('afterbegin',html)}}};
})();
