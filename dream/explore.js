/* 2026-12-09 4차: dream hub/detail — today's auspicious pick, recently viewed (localStorage), next-step links.
   Data generated from the hub markup + detail meta descriptions. No personal data leaves the browser. */
(() => {
  'use strict';
  const DREAMS = [{"slug":"pig","tone":"lucky","label":"돼지 꿈","emoji":"🐷","topic":"동물","topicId":"0","desc":"돼지 꿈은 전통 해몽에서 재물과 풍요의 길몽으로 읽힙니다. "},{"slug":"dragon","tone":"lucky","label":"용 꿈","emoji":"🐉","topic":"동물","topicId":"0","desc":"용 꿈은 전통 해몽에서 성취와 승진의 상징으로 읽힙니다. "},{"slug":"snake","tone":"lucky","label":"뱀 꿈","emoji":"🐍","topic":"동물","topicId":"0","desc":"뱀 꿈은 전통 해몽에서 재물·인연·경계를 상징합니다. "},{"slug":"tiger","tone":"lucky","label":"호랑이 꿈","emoji":"🐯","topic":"동물","topicId":"0","desc":"호랑이 꿈은 전통 해몽에서 힘과 위엄, 또는 나를 압도하는 존재로 읽습니다. "},{"slug":"dog","tone":"symbolic","label":"강아지·개 꿈","emoji":"🐶","topic":"동물","topicId":"0","desc":"강아지·개 꿈은 전통 해몽에서 가까운 사람과 신뢰로 읽습니다. "},{"slug":"cat","tone":"caution","label":"고양이 꿈","emoji":"🐱","topic":"동물","topicId":"0","desc":"고양이 꿈은 전통 해몽에서 속을 알기 어려운 사람과 조용한 경계로 읽습니다. "},{"slug":"insects","tone":"caution","label":"벌레·거미 꿈","emoji":"🕷️","topic":"동물","topicId":"0","desc":"벌레·거미 꿈은 작고 반복되는 신경 쓰임을 상징합니다. "},{"slug":"bird","tone":"symbolic","label":"새 꿈","emoji":"🐦","topic":"동물","topicId":"0","desc":"새가 손이나 어깨에 앉는 꿈은 가까이 다가온 소식과 인연으로 읽습니다. "},{"slug":"fish","tone":"lucky","label":"물고기 꿈","emoji":"🐟","topic":"동물","topicId":"0","desc":"물고기 꿈은 전통 해몽에서 재물·자녀·좋은 소식으로 읽습니다. "},{"slug":"rat","tone":"caution","label":"쥐 꿈","emoji":"🐭","topic":"동물","topicId":"0","desc":"쥐 꿈은 작지만 반복되는 손실과 신경 쓰임을 상징합니다. "},{"slug":"turtle","tone":"lucky","label":"거북이 꿈","emoji":"🐢","topic":"동물","topicId":"0","desc":"거북이가 집 안으로 들어오는 꿈은 전통 해몽에서 재물과 안정이 들어온다는 길몽으로 봅니다. "},{"slug":"cow","tone":"lucky","label":"소 꿈","emoji":"🐄","topic":"동물","topicId":"0","desc":"소가 집 안으로 들어오는 꿈은 재산과 먹을 복이 들어오는 길몽입니다. "},{"slug":"horse","tone":"lucky","label":"말 꿈","emoji":"🐎","topic":"동물","topicId":"0","desc":"말을 타고 힘차게 달리는 꿈은 추진력과 출세를 상징하는 길몽입니다. "},{"slug":"butterfly","tone":"lucky","label":"나비 꿈","emoji":"🦋","topic":"동물","topicId":"0","desc":"나비가 몸이나 손에 앉는 꿈은 전통적으로 태몽이나 좋은 변화의 신호로 봅니다. "},{"slug":"whale","tone":"lucky","label":"고래 꿈","emoji":"🐋","topic":"동물","topicId":"0","desc":"고래가 배 옆에서 헤엄치거나 물을 뿜는 꿈은 큰 기회와 재물의 흐름을 뜻합니다. "},{"slug":"frog","tone":"lucky","label":"개구리 꿈","emoji":"🐸","topic":"동물","topicId":"0","desc":"개구리가 집이나 방으로 들어오는 꿈은 재물과 좋은 소식이 들어온다는 길몽으로 봅니다. "},{"slug":"water","tone":"symbolic","label":"물 꿈","emoji":"💧","topic":"자연·재물","topicId":"1","desc":"물 꿈은 감정과 상황의 흐름을 상징합니다. "},{"slug":"fire","tone":"symbolic","label":"불나는 꿈","emoji":"🔥","topic":"자연·재물","topicId":"1","desc":"불나는 꿈은 전통 해몽에서 재물·열정과 분노·다툼 두 갈래로 읽힙니다. "},{"slug":"mountain","tone":"symbolic","label":"산 꿈","emoji":"⛰️","topic":"자연·재물","topicId":"1","desc":"산 꿈은 목표와 노력의 크기를 상징합니다. "},{"slug":"rain","tone":"symbolic","label":"비 오는 꿈","emoji":"🌧️","topic":"자연·재물","topicId":"1","desc":"비 오는 꿈은 감정의 정화와 계획의 차질을 함께 상징합니다. "},{"slug":"money","tone":"lucky","label":"돈 줍는 꿈","emoji":"💰","topic":"자연·재물","topicId":"1","desc":"돈 줍는 꿈은 전통 해몽에서 재물운의 상징으로 읽히지만 실제 수입을 약속하지는 않습니다. "},{"slug":"poop","tone":"lucky","label":"똥 꿈","emoji":"💩","topic":"자연·재물","topicId":"1","desc":"똥 꿈은 전통 해몽에서 재물을 상징하는 대표적인 길몽입니다. "},{"slug":"lottery","tone":"lucky","label":"복권 꿈","emoji":"🎫","topic":"자연·재물","topicId":"1","desc":"복권을 사거나 당첨되는 꿈은 기회를 잡고 싶은 마음과 재물운의 상승을 보여 줍니다. "},{"slug":"snow","tone":"symbolic","label":"눈 내리는 꿈","emoji":"❄️","topic":"자연·재물","topicId":"1","desc":"눈 내리는 꿈은 쌓인 감정을 덮고 새로 시작하는 정화의 뜻으로 봅니다. "},{"slug":"flood","tone":"caution","label":"홍수 꿈","emoji":"🏞️","topic":"자연·재물","topicId":"1","desc":"홍수가 나서 물이 넘치는 꿈은 감정과 지출이 한꺼번에 몰리는 상태를 보여 줍니다. "},{"slug":"earthquake","tone":"caution","label":"지진 꿈","emoji":"🏚️","topic":"자연·재물","topicId":"1","desc":"지진 꿈은 생활의 기반이 흔들린다는 불안과 큰 변화의 예감을 보여 줍니다. "},{"slug":"flower","tone":"lucky","label":"꽃 꿈","emoji":"🌸","topic":"자연·재물","topicId":"1","desc":"꽃을 받거나 꽃밭을 걷는 꿈은 좋은 인연과 기쁜 소식의 상징입니다. "},{"slug":"tree","tone":"symbolic","label":"나무 꿈","emoji":"🌳","topic":"자연·재물","topicId":"1","desc":"큰 나무가 우거진 꿈은 성장과 안정된 기반을 뜻합니다. "},{"slug":"ancestor","tone":"symbolic","label":"조상 꿈","emoji":"🙏","topic":"인물","topicId":"2","desc":"전통 해몽에서 조상이 웃으며 무언가를 건네는 꿈은 집안을 챙기는 마음과 도움으로 읽습니다. "},{"slug":"partner","tone":"symbolic","label":"연인 꿈","emoji":"💕","topic":"인물","topicId":"2","desc":"연인 꿈은 관계에서 느끼는 감정을 비춥니다. "},{"slug":"baby","tone":"symbolic","label":"아기 꿈","emoji":"👶","topic":"인물","topicId":"2","desc":"아기를 안는 꿈은 전통 해몽에서 새로 생긴 일과 돌봄의 책임으로 읽습니다. "},{"slug":"friend","tone":"symbolic","label":"친구 꿈","emoji":"🤝","topic":"인물","topicId":"2","desc":"친구 꿈은 그리움과 지금의 관계를 비춥니다. "},{"slug":"celebrity","tone":"symbolic","label":"연예인 꿈","emoji":"⭐","topic":"인물","topicId":"2","desc":"연예인 꿈은 인정받고 싶은 마음과 닮고 싶은 모습을 비춥니다. "},{"slug":"stranger","tone":"symbolic","label":"낯선 사람 꿈","emoji":"👤","topic":"인물","topicId":"2","desc":"낯선 사람 꿈은 새로운 관계와 경계를 비춥니다. "},{"slug":"birth","tone":"symbolic","label":"임신·출산 꿈","emoji":"🤰","topic":"인물","topicId":"2","desc":"임신·출산 꿈은 실제 임신 여부와 관계없이 새로 시작한 일과 그 책임을 비춥니다. "},{"slug":"wedding","tone":"symbolic","label":"결혼하는 꿈","emoji":"💍","topic":"인물","topicId":"2","desc":"결혼하는 꿈은 약속과 변화를 상징합니다. "},{"slug":"parents","tone":"symbolic","label":"부모님 꿈","emoji":"👪","topic":"인물","topicId":"2","desc":"부모님 꿈은 안부와 그리움을 비춥니다. "},{"slug":"taemong","tone":"lucky","label":"태몽 꿈","emoji":"🍑","topic":"인물","topicId":"2","desc":"태몽의 특징과 꾸는 시기, 아들·딸 태몽의 전통 속설과 현대적 해석을 정리하고, 과일·호랑이·용·큰 뱀·돼지·소·물고기·해와 달·보석·꽃 열 가지 세부 태몽으로 이어집니다."},{"slug":"flying","tone":"symbolic","label":"하늘을 나는 꿈","emoji":"🕊️","topic":"행동","topicId":"3","desc":"하늘을 나는 꿈은 자유와 벗어나고 싶은 마음을 비춥니다. "},{"slug":"falling","tone":"caution","label":"떨어지는 꿈","emoji":"🪂","topic":"행동","topicId":"3","desc":"떨어지는 꿈은 통제를 잃는 느낌과 불안을 비춥니다. "},{"slug":"chase","tone":"caution","label":"쫓기는 꿈","emoji":"🏃","topic":"행동","topicId":"3","desc":"쫓기는 꿈은 전통 해몽에서 피하고 싶은 일과 미뤄 둔 문제로 읽습니다. "},{"slug":"exam","tone":"caution","label":"시험 보는 꿈","emoji":"📝","topic":"행동","topicId":"3","desc":"시험 보는 꿈은 평가받는 느낌과 준비 부족의 불안을 비춥니다. "},{"slug":"crying","tone":"symbolic","label":"우는 꿈","emoji":"😭","topic":"행동","topicId":"3","desc":"우는 꿈은 감정의 배출과 위로로 읽습니다. "},{"slug":"laughing","tone":"symbolic","label":"웃는 꿈","emoji":"😄","topic":"행동","topicId":"3","desc":"웃는 꿈은 기쁨이거나 분위기를 맞추는 긴장일 수 있습니다. "},{"slug":"drowning","tone":"caution","label":"물에 빠지는 꿈","emoji":"🌊","topic":"행동","topicId":"3","desc":"물에 빠지는 꿈은 감정에 휩쓸리거나 도움을 기다리는 마음으로 읽습니다. "},{"slug":"bridge","tone":"symbolic","label":"다리를 건너는 꿈","emoji":"🌉","topic":"행동","topicId":"3","desc":"다리를 건너는 꿈은 전환점과 사람 사이의 연결로 읽습니다. "},{"slug":"teeth","tone":"caution","label":"이빨 빠지는 꿈","emoji":"🦷","topic":"신체","topicId":"4","desc":"이빨 빠지는 꿈은 전통 해몽에서 가족·건강·자신감의 변화로 읽힙니다. "},{"slug":"hair","tone":"symbolic","label":"머리카락 꿈","emoji":"💇","topic":"신체","topicId":"4","desc":"머리카락 꿈은 변화와 자존감을 상징합니다. "},{"slug":"blood","tone":"lucky","label":"피 꿈","emoji":"🩸","topic":"신체","topicId":"4","desc":"피 꿈은 전통 해몽에서 재물과 생기를 상징합니다. "},{"slug":"nails","tone":"caution","label":"손톱 빠지는 꿈","emoji":"💅","topic":"신체","topicId":"4","desc":"손톱 꿈은 작지만 계속 신경 쓰이는 일을 비춥니다. "},{"slug":"house","tone":"symbolic","label":"이사하는 꿈","emoji":"🏠","topic":"사물·상황","topicId":"5","desc":"이사하는 꿈은 환경의 변화와 내 자리를 상징합니다. "},{"slug":"driving","tone":"symbolic","label":"운전하는 꿈","emoji":"🚗","topic":"사물·상황","topicId":"5","desc":"운전하는 꿈은 내 삶의 통제감을 비춥니다. "},{"slug":"lost","tone":"symbolic","label":"길 잃는 꿈","emoji":"🧭","topic":"사물·상황","topicId":"5","desc":"길 잃는 꿈은 방향을 정하지 못한 상태를 비춥니다. "},{"slug":"key","tone":"symbolic","label":"열쇠 꿈","emoji":"🔑","topic":"사물·상황","topicId":"5","desc":"열쇠 꿈은 기회와 허락, 책임을 상징합니다. "},{"slug":"mirror","tone":"symbolic","label":"거울 꿈","emoji":"🪞","topic":"사물·상황","topicId":"5","desc":"거울 꿈은 나를 보는 눈과 자존감을 비춥니다. "},{"slug":"ghost","tone":"caution","label":"귀신 꿈","emoji":"👻","topic":"사물·상황","topicId":"5","desc":"귀신 꿈은 전통 해몽에서 풀지 못한 두려움과 막연한 걱정으로 읽습니다. "},{"slug":"death","tone":"symbolic","label":"죽는 꿈과 장례식 꿈","emoji":"⚰️","topic":"사물·상황","topicId":"5","desc":"죽는 꿈은 전통 해몽에서 끝과 새로운 시작, 관계의 변화로 읽습니다. "},{"slug":"door","tone":"symbolic","label":"문을 여는 꿈","emoji":"🚪","topic":"사물·상황","topicId":"5","desc":"문을 여는 꿈은 기회와 허락, 나를 지키는 경계로 읽습니다. "},{"slug":"stairs","tone":"symbolic","label":"계단·엘리베이터 꿈","emoji":"🛗","topic":"사물·상황","topicId":"5","desc":"계단·엘리베이터 꿈은 진행 방식과 목표까지의 거리를 비춥니다. "},{"slug":"shoes","tone":"caution","label":"신발 꿈","emoji":"👟","topic":"사물·상황","topicId":"5","desc":"신발을 잃어버리는 꿈은 가던 길이나 관계의 방향이 흔들린다는 신호입니다. "},{"slug":"phone","tone":"caution","label":"휴대폰 꿈","emoji":"📱","topic":"사물·상황","topicId":"5","desc":"휴대폰이 깨지거나 잃어버리는 꿈은 소통의 단절과 관계의 긴장을 보여 줍니다. "},{"slug":"wallet","tone":"caution","label":"지갑 꿈","emoji":"👛","topic":"사물·상황","topicId":"5","desc":"지갑을 잃어버리는 꿈은 재물과 자신감의 흔들림을 보여 줍니다. "},{"slug":"knife","tone":"caution","label":"칼 꿈","emoji":"🔪","topic":"사물·상황","topicId":"5","desc":"칼을 받는 꿈은 결단과 권한을 얻는 신호로, 칼에 찔리는 꿈은 관계의 갈등과 긴장을 보여 줍니다. "},{"slug":"car-accident","tone":"caution","label":"교통사고 꿈","emoji":"🚑","topic":"사물·상황","topicId":"5","desc":"교통사고 꿈은 속도 조절과 안전에 대한 경고로 읽습니다. "},{"slug":"temple","tone":"symbolic","label":"절 꿈","emoji":"🪷","topic":"사물·상황","topicId":"5","desc":"절에 가는 꿈은 마음을 정리하고 답을 찾으려는 상태를 보여 줍니다. "},{"slug":"train","tone":"symbolic","label":"기차 꿈","emoji":"🚆","topic":"사물·상황","topicId":"5","desc":"기차를 놓치는 꿈은 기회를 놓칠까 하는 조바심을, 기차를 타고 떠나는 꿈은 새로운 단계로의 이동을 뜻합니다. "},{"slug":"food","tone":"symbolic","label":"밥 먹는 꿈","emoji":"🍚","topic":"음식·생활","topicId":"6","desc":"밥 먹는 꿈은 채움과 나눔을 상징합니다. "},{"slug":"fruit","tone":"lucky","label":"과일 꿈","emoji":"🍎","topic":"음식·생활","topicId":"6","desc":"과일 꿈은 결실과 풍요를 상징합니다. "},{"slug":"taemong-fruit","tone":"lucky","label":"복숭아·사과·수박 과일 태몽","emoji":"🍑","topic":"태몽","topicId":"7","desc":"태몽에서 과일은 자녀의 복과 집안의 결실을 상징합니다. "},{"slug":"taemong-nuts","tone":"lucky","label":"대추·밤·고추 태몽","emoji":"🌰","topic":"태몽","topicId":"7","desc":"대추·밤·고추·호박 태몽은 알이 꽉 찬 열매와 붉은 기운으로 자녀의 기질을 읽어 왔습니다. "},{"slug":"taemong-tiger","tone":"lucky","label":"호랑이 태몽","emoji":"🐯","topic":"태몽","topicId":"7","desc":"호랑이 태몽은 기운이 세고 앞장서는 아이를 상징합니다. "},{"slug":"taemong-dragon","tone":"lucky","label":"용 태몽","emoji":"🐉","topic":"태몽","topicId":"7","desc":"용 태몽은 큰 그릇과 출세를 상징하는 으뜸 태몽으로 전해집니다. "},{"slug":"taemong-big-snake","tone":"lucky","label":"큰 뱀·구렁이 태몽","emoji":"🐍","topic":"태몽","topicId":"7","desc":"큰 뱀 태몽은 재물과 자녀의 복을 함께 상징합니다. "},{"slug":"taemong-pig-cow","tone":"lucky","label":"돼지·소 태몽","emoji":"🐷","topic":"태몽","topicId":"7","desc":"돼지 태몽은 재물과 복, 소 태몽은 근면과 재산을 상징합니다. "},{"slug":"taemong-fish","tone":"lucky","label":"잉어·금붕어·고래 태몽","emoji":"🐟","topic":"태몽","topicId":"7","desc":"물고기 태몽은 출세와 재능을 상징합니다. "},{"slug":"taemong-sun-moon-star","tone":"lucky","label":"해·달·별 태몽","emoji":"🌙","topic":"태몽","topicId":"7","desc":"해·달·별 태몽은 크게 빛나는 사람을 상징합니다. "},{"slug":"taemong-jewelry","tone":"lucky","label":"금·보석·반지 태몽","emoji":"💍","topic":"태몽","topicId":"7","desc":"금과 보석 태몽은 귀한 자녀와 재물복을 상징합니다. "},{"slug":"taemong-flower-butterfly-bird","tone":"lucky","label":"꽃·나비·새 태몽","emoji":"🌸","topic":"태몽","topicId":"7","desc":"꽃·나비·새 태몽은 고운 기질과 재능을 상징합니다. "}];
  const AUSPICIOUS = ['pig', 'dragon', 'poop', 'money', 'lottery', 'fish', 'turtle', 'tiger', 'cow', 'flower', 'fruit', 'snake'];
  /* 2026-12-10 2차: 상세·허브에서 바로 눌러 들어가는 인기 꿈 키워드 */
  const POPULAR = ['teeth', 'snake', 'water', 'flying', 'chase', 'money', 'pig', 'dog', 'cat', 'taemong'];
  const POPULAR_LABEL = { teeth: '이빨', snake: '뱀', water: '물', flying: '하늘을 나는', chase: '쫓기는', money: '돈 줍는', pig: '돼지', dog: '강아지', cat: '고양이', taemong: '태몽' };
  /* 2026-12-20 새벽 5차: 최근 본 꿈 칩에 꿈의 결(톤) 배지 — 허브 톤 필터와 같은 분류 */
  const TONE_LABEL = { lucky: '길몽·긍정', caution: '주의·경고', symbolic: '상징·기타' };
  const KEY = 'notopened.dream.recent.v1';
  const SAVED_KEY = 'notopened.dream.saved.v1';
  const bySlug = new Map(DREAMS.map(d => [d.slug, d]));
  const parts = location.pathname.split('/').filter(Boolean);
  const isDream = parts[0] === 'fortune' && parts[1] === 'dream';
  const detailSlug = isDream && parts.length === 3 && bySlug.has(decodeURIComponent(parts[2])) ? decodeURIComponent(parts[2]) : '';
  const isHub = isDream && parts.length === 2;
  const isThemes = parts[0] === 'fortune' && parts[1] === 'themes' && parts.length === 2;

  function read() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      const seen = new Set();
      return raw.filter(item => item && bySlug.has(item.slug) && !seen.has(item.slug) && seen.add(item.slug)).slice(0, 8);
    } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 8))); } catch (e) { /* private mode */ }
  }
  function readSaved() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      const seen = new Set();
      return raw.filter(s => typeof s === 'string' && bySlug.has(s) && !seen.has(s) && seen.add(s)).slice(0, 30);
    } catch (e) { return []; }
  }
  function writeSaved(list) {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 30))); } catch (e) { /* private mode */ }
  }
  /* 2026-12-20 새벽 1차: 꿈 상세의 '이 꿈 저장하기' 버튼 — 이 기기의 localStorage에만 저장 */
  function addSaveControl(article, slug) {
    if (!article || article.querySelector('[data-dream-save]')) return;
    const row = document.createElement('div');
    row.className = 'dream-save-row';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dream-save-btn';
    btn.setAttribute('data-dream-save', slug);
    const st = document.createElement('span');
    st.className = 'dream-save-status';
    st.setAttribute('role', 'status');
    st.setAttribute('aria-live', 'polite');
    const sync = (announce) => {
      const on = readSaved().includes(slug);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '★ 저장한 꿈' : '☆ 이 꿈 저장하기';
      if (announce) st.textContent = on ? '이 기기에 저장했어요. 꿈풀이 목록의 ‘저장한 꿈’에서 다시 볼 수 있어요.' : '저장을 해제했어요.';
    };
    btn.addEventListener('click', () => {
      const now = readSaved().includes(slug);
      const list = readSaved().filter(s => s !== slug);
      if (!now) list.unshift(slug);
      writeSaved(list);
      sync(true);
    });
    sync(false);
    row.append(btn, st);
    const lead = article.querySelector('p.lead');
    if (lead) lead.insertAdjacentElement('afterend', row); else article.insertBefore(row, article.firstChild);
  }
  function link(d, cls) {
    const a = document.createElement('a');
    a.href = '/fortune/dream/' + d.slug + '/';
    if (cls) a.className = cls;
    const em = document.createElement('span');
    em.className = 'recent-emoji';
    em.setAttribute('aria-hidden', 'true');
    em.textContent = d.emoji;
    const label = document.createElement('span');
    label.className = 'recent-label';
    label.textContent = d.label;
    a.append(em, label);
    /* 2026-12-09 6차: 최근 본 꿈에 테마 태그(동물·자연·재물·인물·행동·신체·사물·상황·음식·생활·태몽)를 붙인다. */
    if (d.topic) {
      const tag = document.createElement('span');
      tag.className = 'recent-tag';
      tag.textContent = d.slug.indexOf('taemong') === 0 ? '태몽' : d.topic;
      a.append(tag);
    }
    /* 2026-12-20 새벽 5차: 꿈의 결(톤) 배지 — 상세 하단 '최근 본 꿈'·허브 최근 목록에 표시 */
    const tone = d.tone || 'symbolic';
    if (TONE_LABEL[tone]) {
      const tb = document.createElement('span');
      tb.className = 'recent-tone';
      tb.setAttribute('data-tone', tone);
      tb.textContent = TONE_LABEL[tone];
      a.append(tb);
    }
    return a;
  }
  function recentBlock(limit, heading) {
    const list = read().filter(item => item.slug !== detailSlug);
    if (!list.length) return null;
    const sec = document.createElement('section');
    sec.className = 'card recent-card';
    const h = document.createElement('h2');
    h.textContent = heading + ' ';
    /* 2026-12-21 새벽 3차: 최근 본 꿈 개수 배지 */
    const shownCount = list.slice(0, limit).length;
    const hc = document.createElement('span');
    hc.className = 'recent-count';
    hc.textContent = String(shownCount);
    h.append(hc);
    const p = document.createElement('p');
    p.className = 'note';
    p.textContent = '이 기기에서 최근에 읽은 꿈입니다. 눌러서 다시 읽어 보세요.';
    const wrap = document.createElement('div');
    wrap.className = 'recent-strip';
    list.slice(0, limit).forEach(item => wrap.append(link(bySlug.get(item.slug))));
    sec.append(h, p, wrap);
    return sec;
  }

  if (detailSlug) {
    const current = bySlug.get(detailSlug);
    const list = read().filter(item => item.slug !== detailSlug);
    list.unshift({ slug: detailSlug, at: Date.now() });
    write(list);

    const article = document.querySelector('main.article article');
    if (article) {
      addSaveControl(article, current.slug);
      /* 같은 테마의 다른 꿈 + 사주·퀴즈·상황별 동선 (정적 '이어서 읽을 꿈풀이'와 겹치지 않게) */
      const shown = new Set([...document.querySelectorAll('main.article a[href^="/fortune/dream/"]')]
        .map(a => (a.getAttribute('href').match(/^\/fortune\/dream\/([^/]+)\/$/) || [])[1])
        .filter(Boolean));
      shown.add(current.slug);
      const same = DREAMS.filter(d => d.topic === current.topic && !shown.has(d.slug));
      const start = Math.max(0, DREAMS.findIndex(d => d.slug === current.slug)) % Math.max(same.length, 1);
      const picked = same.length ? [...same.slice(start), ...same.slice(0, start)].slice(0, 3) : [];
      const next = document.createElement('section');
      next.className = 'card dream-next';
      const h = document.createElement('h2');
      h.textContent = '이 꿈에서 더 이어가기';
      const note = document.createElement('p');
      note.className = 'note';
      note.textContent = picked.length
        ? '같은 ‘' + current.topic + '’ 꿈을 더 읽거나, 내 사주와 오늘의 행운을 확인해 보세요.'
        : '내 사주와 오늘의 행운, 상식 퀴즈로 이어서 볼 수 있어요.';
      next.append(h, note);
      if (picked.length) {
        const ul = document.createElement('ul');
        ul.className = 'grid';
        picked.forEach(d => {
          const li = document.createElement('li');
          li.append(link(d));
          ul.append(li);
        });
        next.append(ul);
      }
      const cross = document.createElement('div');
      cross.className = 'next-links';
      [['/fortune/?tab=saju', '🔮 내 사주·오늘의 행운'], ['/quiz/', '🧠 상식 퀴즈 98문항'], ['/fortune/themes/', '🧭 상황별로 비교하기'], ['/fortune/dream/', '🌙 꿈풀이 78편 전체']].forEach(([href, text]) => {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        cross.append(a);
      });
      next.append(cross);

      /* 인기 꿈 키워드 빠른 점프 — 같은 테마가 아니어도 지금 많이 찾는 꿈으로 바로 */
      const jump = document.createElement('div');
      jump.className = 'dream-jump';
      const jumpLabel = document.createElement('p');
      jumpLabel.className = 'dream-jump-label';
      jumpLabel.textContent = '인기 꿈 키워드로 바로가기';
      const jumpRow = document.createElement('div');
      jumpRow.className = 'dream-jump-row';
      POPULAR.forEach((slug) => {
        const d = bySlug.get(slug);
        if (!d || slug === current.slug) return;
        const a = document.createElement('a');
        a.href = '/fortune/dream/' + d.slug + '/';
        a.textContent = d.emoji + ' ' + (POPULAR_LABEL[slug] || d.label);
        jumpRow.append(a);
      });
      if (jumpRow.children.length) {
        jump.append(jumpLabel, jumpRow);
        next.append(jump);
      }
      article.append(next);

      /* 꿈 해석 끝에서 오늘의 행운 리포트로 자연스럽게 이어지는 카드 */
      const lucky = document.createElement('section');
      lucky.className = 'card dream-lucky';
      const lh = document.createElement('h2');
      lh.textContent = '꿈을 풀었다면, 오늘 하루는?';
      const lp = document.createElement('p');
      lp.className = 'note';
      lp.textContent = '오늘의 행운 컬러·방위, 작은 실천 1줄, 이번 주 실천 진행까지 한 화면에서 볼 수 있어요. 생년월일은 이 브라우저에서만 계산되고 저장되지 않습니다.';
      const cta = document.createElement('div');
      cta.className = 'dream-lucky-cta';
      [['/fortune/?tab=lucky#luckyCard', '🍀 오늘의 행운 포인트 보기'], ['/fortune/?tab=saju', '🔮 내 사주 오행 보기']].forEach(([href, text]) => {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        cta.append(a);
      });
      lucky.append(lh, lp, cta);
      article.append(lucky);

      /* 2026-12-14 3차: 무료 상담 카드는 정적 '이 꿈을 읽고 나서' 3칸이 맡는다.
         같은 상담 CTA가 360px에서 283px 간격으로 두 번 나오던 JS 패널을 여기서 걷어 냈다. */
      const recent = recentBlock(4, '최근 본 꿈풀이');
      if (recent) article.append(recent);
    }
  }

  if (isHub) {
    /* 오늘의 길몽 — 날짜로만 정해지는 고정 추천(개인정보 없음) */
    const day = Math.floor((Date.now() + 9 * 3600e3) / 864e5);
    const pick = bySlug.get(AUSPICIOUS[day % AUSPICIOUS.length]) || DREAMS[0];
    const box = document.getElementById('dreamDailyPick');
    if (box) {
      box.href = '/fortune/dream/' + pick.slug + '/';
      const em = box.querySelector('.pick-emoji');
      const name = box.querySelector('.pick-name');
      const desc = box.querySelector('.pick-desc');
      if (em) em.textContent = pick.emoji;
      if (name) name.textContent = pick.label;
      if (desc) desc.textContent = pick.desc || '오늘은 이 꿈을 가볍게 읽어 보세요.';
      box.hidden = false;
    }
    /* 허브에서도 인기 꿈 키워드를 첫 화면에 노출 */
    const finder = document.querySelector('section.card .finder');
    if (finder && !document.getElementById('dreamJumpTop')) {
      const box = document.createElement('div');
      box.id = 'dreamJumpTop';
      box.className = 'dream-jump is-hub';
      const label = document.createElement('p');
      label.className = 'dream-jump-label';
      label.textContent = '많이 찾는 꿈 바로가기';
      const row = document.createElement('div');
      row.className = 'dream-jump-row';
      POPULAR.forEach((slug) => {
        const d = bySlug.get(slug);
        if (!d) return;
        const a = document.createElement('a');
        a.href = '/fortune/dream/' + d.slug + '/';
        a.textContent = d.emoji + ' ' + (POPULAR_LABEL[slug] || d.label);
        row.append(a);
      });
      box.append(label, row);
      finder.after(box);
    }

    const host = document.getElementById('dreamRecent');
    if (host) {
      const list = read();
      if (list.length) {
        const strip = host.querySelector('.recent-strip');
        const clear = host.querySelector('[data-recent-clear]');
        strip.textContent = '';
        const recentShown = list.slice(0, 6);
        recentShown.forEach(item => strip.append(link(bySlug.get(item.slug))));
        /* 2026-12-21 새벽 3차: 허브 제목 옆 개수 배지 */
        const recentCount = document.getElementById('dreamRecentCount');
        if (recentCount) recentCount.textContent = String(recentShown.length);
        host.hidden = false;
        if (clear) clear.addEventListener('click', () => {
          write([]);
          host.hidden = true;
          const status = document.getElementById('dreamRecentStatus');
          if (status) status.textContent = '최근 본 꿈 기록을 지웠습니다.';
        });
      }
    }

    const savedHost = document.getElementById('dreamSaved');
    if (savedHost) {
      const renderSaved = () => {
        const list = readSaved();
        const strip = savedHost.querySelector('.saved-strip');
        if (strip) {
          strip.textContent = '';
          /* 2026-12-21 새벽 3차: 저장한 꿈 제목 옆 개수 배지(삭제·비우기 때도 갱신) */
          const savedShown = list.slice(0, 6);
          const savedCount = document.getElementById('dreamSavedCount');
          if (savedCount) savedCount.textContent = String(savedShown.length);
          savedShown.forEach(s => {
            const d = bySlug.get(s);
            if (!d) return;
            /* 2026-12-20 새벽 2차: 저장한 꿈 칩마다 개별 삭제(×) 버튼 */
            const wrap = document.createElement('span');
            wrap.className = 'recent-chip-wrap';
            wrap.append(link(d));
            const x = document.createElement('button');
            x.type = 'button';
            x.className = 'saved-chip-x';
            x.setAttribute('data-saved-remove', s);
            x.setAttribute('aria-label', d.label + ' 저장 목록에서 삭제');
            const mark = document.createElement('span');
            mark.setAttribute('aria-hidden', 'true');
            mark.textContent = '×';
            x.append(mark);
            x.addEventListener('click', () => {
              writeSaved(readSaved().filter(slug => slug !== s));
              renderSaved();
              const status = document.getElementById('dreamSavedStatus');
              if (status) status.textContent = '‘' + d.label + '’을 저장 목록에서 뺐어요.';
            });
            wrap.append(x);
            strip.append(wrap);
          });
        }
        savedHost.hidden = !list.length;
      };
      const clearSaved = savedHost.querySelector('[data-saved-clear]');
      if (clearSaved) clearSaved.addEventListener('click', () => {
        writeSaved([]);
        renderSaved();
        const status = document.getElementById('dreamSavedStatus');
        if (status) status.textContent = '저장한 꿈을 모두 비웠습니다.';
      });
      renderSaved();
    }
  }

  if (isThemes) {
    /* 2026-12-10 2차: 상황 비교 페이지에서도 인기 꿈 키워드로 바로 들어가게 */
    const jumpNav = document.querySelector('nav.jump');
    if (jumpNav && !document.getElementById('themeJumpTop')) {
      const box = document.createElement('div');
      box.id = 'themeJumpTop';
      box.className = 'dream-jump is-hub';
      const label = document.createElement('p');
      label.className = 'dream-jump-label';
      label.textContent = '많이 찾는 꿈 바로가기';
      const row = document.createElement('div');
      row.className = 'dream-jump-row';
      POPULAR.forEach((slug) => {
        const d = bySlug.get(slug);
        if (!d) return;
        const a = document.createElement('a');
        a.href = '/fortune/dream/' + d.slug + '/';
        a.textContent = d.emoji + ' ' + (POPULAR_LABEL[slug] || d.label);
        row.append(a);
      });
      box.append(label, row);
      jumpNav.after(box);
    }

    const host = document.getElementById('themeRecent');
    if (host) {
      const list = read();
      const strip = host.querySelector('.recent-strip');
      if (list.length && strip) {
        strip.textContent = '';
        list.slice(0, 6).forEach(item => strip.append(link(bySlug.get(item.slug))));
        host.hidden = false;
      }
    }
  }
})();
