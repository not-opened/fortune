'use strict';
(() => {
  const YEAR=2027, key='notopened.monthly.topic.v1';
  const options={love:'연애운',money:'재물운',health:'건강운',study:'학업운',family:'가족운',work:'사업·직장운'};
  const index=Object.keys(options);
  const jeolgi=[
    '소한 1월 5일 · 대한 1월 20일 · 신축월','입춘 2월 4일 · 우수 2월 19일 · 임인월','경칩 3월 6일 · 춘분 3월 21일 · 계묘월',
    '청명 4월 5일 · 곡우 4월 20일 · 갑진월','입하 5월 6일 · 소만 5월 21일 · 을사월','망종 6월 6일 · 하지 6월 21일 · 병오월',
    '소서 7월 7일 · 대서 7월 23일 · 정미월','입추 8월 8일 · 처서 8월 23일 · 무신월','백로 9월 8일 · 추분 9월 23일 · 기유월',
    '한로 10월 8일 · 상강 10월 24일 · 경술월','입동 11월 8일 · 소설 11월 22일 · 신해월','대설 12월 7일 · 동지 12월 22일 · 임자월'
  ];
  const $=id=>document.getElementById(id);
  const put=(id,text)=>{$(id).textContent=text;};
  const allowed=value=>Object.hasOwn(options,value);
  const load=()=>{try{const value=localStorage.getItem(key);return allowed(value)?value:null;}catch{return null;}};
  const korea=new Date(Date.now()+9*3600000);
  const nowYear=korea.getUTCFullYear(), nowMonth=korea.getUTCMonth()+1;
  const suggest=nowYear<YEAR?1:(nowYear>YEAR?12:nowMonth);
  const params=new URLSearchParams(location.search);
  const request=params.get('topic');
  const requestedMonth=params.get('month');
  let pinned=load();
  $('topic').value=allowed(request)?request:(pinned||'work');
  $('month').value=/^(?:[1-9]|1[0-2])$/.test(requestedMonth||'')?requestedMonth:String(suggest);
  const titleOf=(month,topic)=>window.NOTOPENED_MONTHLY[month-1][index.indexOf(topic)*2];

  // 2026-12-19 CBDO: 같은 주제의 열두 달 제목만 훑어보고 한 달을 고르는 목록
  const monthList=$('monthList');
  const monthButtons=[];
  if(monthList){
    for(let m=1;m<=12;m++){
      const li=document.createElement('li');
      const btn=document.createElement('button');
      btn.type='button'; btn.className='month-btn'; btn.dataset.month=String(m);
      const num=document.createElement('span'); num.className='month-num'; num.textContent=m+'월';
      const title=document.createElement('span'); title.className='month-title';
      btn.appendChild(num); btn.appendChild(title);
      btn.addEventListener('click',()=>{
        $('month').value=String(m);
        paint();
        const heading=$('reading-title');
        if(heading&&heading.focus) heading.focus();
      });
      li.appendChild(btn); monthList.appendChild(li); monthButtons.push(btn);
    }
  }

  // 고른 달·주제만 URL에 담아 다시 열거나 링크로 보낼 수 있게 합니다(생년월일 등 개인정보 없음).
  function syncUrl(month,topic){
    try{
      const url=new URL(location.href);
      url.searchParams.set('topic',topic);
      url.searchParams.set('month',String(month));
      history.replaceState(null,'',url.pathname+'?'+url.searchParams.toString()+url.hash);
    }catch(e){/* 주소를 바꿀 수 없는 환경이면 그대로 둡니다 */}
  }

  function paint(){
    const month=Number($('month').value), topic=$('topic').value;
    const [title,body]=window.NOTOPENED_MONTHLY[month-1].slice(index.indexOf(topic)*2);
    const isCurrent=nowYear===YEAR&&month===nowMonth;
    const future=nowYear<YEAR||(nowYear===YEAR&&month>nowMonth);
    put('edition',`2027년 ${month}월${isCurrent?' · 이번 달':future?' · 미리보기':' · 지난 달'}`);
    put('reading-label',`${month}월 · ${options[topic]}`);
    put('reading-title',title);put('reading-body',body);
    put('jeolgiLine',`이 달의 절기 — ${jeolgi[month-1]} (한국 시각)`);
    $('forget').hidden=!pinned;
    $('prev-month').hidden=month===1;
    $('next-month').hidden=month===12;
    put('remember',pinned===topic?'이 주제를 기억하고 있어요':'이 주제 기억하기');
    $('remember').disabled=pinned===topic;
    monthButtons.forEach((btn,i)=>{
      const m=i+1;
      btn.querySelector('.month-title').textContent=titleOf(m,topic);
      if(m===month) btn.setAttribute('aria-current','true'); else btn.removeAttribute('aria-current');
    });
    syncUrl(month,topic);
  }
  $('controls').hidden=false;
  $('extras').hidden=false;
  if(monthList) monthList.closest('.month-index').hidden=false;
  $('month').addEventListener('change',paint);
  $('topic').addEventListener('change',paint);
  $('next-month').addEventListener('click',()=>{
    if(Number($('month').value)<12){
      $('month').value=String(Number($('month').value)+1);
      paint(); $('month').focus();
    }
  });
  $('prev-month').addEventListener('click',()=>{
    if(Number($('month').value)>1){
      $('month').value=String(Number($('month').value)-1);
      paint(); $('month').focus();
    }
  });
  $('remember').addEventListener('click',()=>{
    const topic=$('topic').value;
    if(!allowed(topic))return;
    try {localStorage.setItem(key,topic);pinned=topic;paint();put('save-status',options[pinned]+' 주제를 이 브라우저에 기억했어요.');}
    catch{put('save-status','이 브라우저가 저장을 허용하지 않아 기억하지 못했어요.');}
  });
  $('forget').addEventListener('click',()=>{
    try{localStorage.removeItem(key);pinned=null;paint();put('save-status','기억한 주제를 지웠어요.');$('remember').focus();}
    catch{put('save-status','브라우저에서 저장한 주제를 지울 수 없어요.');}
  });

  // 2026-12-19 CBDO: 지금 고른 달·주제 주소를 복사(클립보드가 막힌 환경은 예전 방식으로 재시도)
  function copiedText(ok,label){
    put('copy-status',ok?`${label} 링크를 복사했어요.`:`${label} 링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요.`);
  }
  $('copy-month-link').addEventListener('click',()=>{
    const month=Number($('month').value), topic=$('topic').value;
    const label=`2027년 ${month}월 · ${options[topic]}`;
    const link=location.href;
    const fallback=()=>{
      try{
        const ta=document.createElement('textarea');
        ta.value=link; ta.setAttribute('readonly','');
        ta.style.position='fixed'; ta.style.top='-1000px'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        const ok=document.execCommand('copy');
        ta.remove(); copiedText(ok,label);
      }catch(e){copiedText(false,label);}
    };
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(()=>copiedText(true,label),fallback);
    } else fallback();
  });

  window.addEventListener('storage',event=>{if(event.key===key||event.key===null){pinned=load();paint();}});
  paint();
})();
