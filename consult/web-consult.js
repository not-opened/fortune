'use strict';
(() => {
  const by = id => document.getElementById(id);
  const kind = by('consult-kind');
  const form = by('web-consult');
  const question = by('web-question');
  const birth = by('web-birth');
  const human = by('web-human');
  const panel = by('web-panel');
  const done = by('web-done');
  const status = by('web-form-status');
  const fallback = by('fallback-web-form');
  const doneFallback = by('done-fallback');
  const baseLink = fallback.href;
  const prefix = '[꿈풀이] ';
  const isDream = () => kind.querySelector('input:checked')?.value === 'dream';

  // Date input cannot hold a future date (Korea time), same rule as the mail form.
  birth.max = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

  // A CTA on a dream result may arrive as /fortune/consult/?kind=dream.
  // A saju question chip may arrive as /fortune/consult/?topic=job|element|love|dream.
  // Only a topic identifier travels in the URL; no birth date or time ever is.
  const PRESETS = {
    job: {
      kind: 'fortune',
      topic: '직장·진로',
      draft: '올해 이직·직장운이 궁금해요. 지금 회사에 남을지, 옮기는 게 좋을지 알고 싶어요.',
      note: '이직·직장운 질문을 골라 두었어요. 내 상황을 한 줄 더 붙여 주세요.'
    },
    element: {
      kind: 'fortune',
      topic: '기타',
      draft: '내 사주에서 부족한 오행은 무엇이고, 일상에서 어떻게 채우면 좋을까요?',
      note: '부족한 오행 질문을 골라 두었어요. 궁금한 점을 더 적어 주세요.'
    },
    love: {
      kind: 'fortune',
      topic: '연애·관계',
      draft: '요즘 연애·인간관계 고민이 있어요. 어떤 점을 먼저 보면 좋을까요?',
      note: '연애·관계 질문을 골라 두었어요. 상황을 조금만 더 적어 주세요.'
    },
    money: {
      kind: 'fortune',
      topic: '재물·금전',
      draft: '올해 재물운이 궁금해요. 지금은 돈을 모으는 쪽이 좋을지, 새로 시작하는 쪽이 좋을지 알고 싶어요.',
      note: '재물·금전 질문을 골라 두었어요. 궁금한 점을 한 줄 더 붙여 주세요.'
    },
    dream: {
      kind: 'dream',
      topic: '',
      draft: '',
      note: '꿈풀이로 골라 두었어요. 기억나는 꿈 장면을 적어 주세요.'
    },
    /* 2026-12-19 새벽 4차: 손없는 날 달력(이사·개업·계약 날짜)에서 이어지는 질문 초안. */
    timing: {
      kind: 'fortune',
      topic: '날짜·이사',
      draft: '이사·계약 날짜를 고르고 있는데, 손없는 날 달력에서 본 날짜가 우리 일정에 맞는지 궁금해요.',
      note: '날짜·이사 질문을 골라 두었어요. 고르는 날짜와 상황을 한 줄 더 붙여 주세요.'
    }
  };
  /* 2026-12-15 새벽 5차: 사주 결과의 맞춤 질문 칩이 '부족한 오행'·'강한 오행'을 실제 값으로 넘긴다.
     오행 글자는 주소가 아니라 이 브라우저의 sessionStorage에서만 읽는다(?el=weak|strong 은 역할 이름뿐).
     대표 예시 사주로 들어온 경우에는 개인 결과처럼 단정하지 않도록 기본 질문을 그대로 둔다. */
  const EL_KO = { '木': '목(木)', '火': '화(火)', '土': '토(土)', '金': '금(金)', '水': '수(水)' };
  let sajuEl = null;
  try { sajuEl = JSON.parse(sessionStorage.getItem('notopened.consult.el') || 'null'); } catch (e) { sajuEl = null; }
  const elRole = new URLSearchParams(location.search).get('el') === 'strong' ? 'strong' : 'weak';
  if (sajuEl && !sajuEl.example) {
    const target = elRole === 'strong' ? sajuEl.strong : sajuEl.weak;
    const name = EL_KO[target] || target;
    if (name) {
      PRESETS.element.draft = elRole === 'strong'
        ? `제 사주에서 가장 강한 ${name} 기운은 일상에서 어떻게 드러나고, 어떻게 다루면 좋을까요? 기운을 줄이거나 쓰임 좋게 하는 방법이 궁금해요.`
        : `제 사주에서 부족한 ${name} 기운은 무엇이고, 일상에서 어떻게 채우면 좋을까요? 색·숫자·습관처럼 바로 해 볼 수 있는 것도 알려 주세요.`;
      PRESETS.element.note = `사주 결과에서 ${elRole === 'strong' ? '강한' : '부족한'} ${name} 기운을 넘겨받아 질문을 채웠어요. 오행 글자는 주소에 담기지 않고 이 브라우저 안에서만 쓰였습니다.`;
    }
  }

  const params = new URLSearchParams(location.search);
  const presetKind = params.get('kind');
  const presetTopic = PRESETS[params.get('topic') || ''] ? params.get('topic') : '';
  const preset = presetTopic ? PRESETS[presetTopic] : null;
  let wantedKind = preset ? preset.kind : presetKind;
  /* 2026-12-18 손없는 날 달력·만 나이 계산기에서 ?kind=saju 로 들어온다. 사주 질문도 운세·고민 상담으로 연다. */
  if (wantedKind === 'saju') wantedKind = 'fortune';
  if (wantedKind === 'dream' || wantedKind === 'fortune') {
    const radio = kind.querySelector(`input[name="consult-kind"][value="${wantedKind}"]`);
    if (radio) radio.checked = true;
  }

  function syncFallback() {
    const url = new URL(baseLink);
    if (isDream()) {
      url.searchParams.set('usp', 'pp_url');
      url.searchParams.set('entry.1331930154', prefix);
    }
    fallback.href = url.href;
    doneFallback.href = url.href;
  }

  function updateKind() {
    const dream = isDream();
    birth.disabled = dream;
    by('web-birth-row').hidden = dream;
    by('web-question-label').textContent = dream ? '기억나는 꿈 장면' : '질문 한 가지';
    question.maxLength = 500 - (dream ? prefix.length : 0);
    question.placeholder = dream
      ? '예: 비 오는 날, 오래된 집 앞에서 길을 잃었어요.'
      : '예: 이직을 고민하고 있어요. 무엇부터 점검하면 좋을까요?';
    question.setCustomValidity('');
    syncFallback();
  }

  kind.addEventListener('change', updateKind);
  question.addEventListener('input', () => question.setCustomValidity(''));
  /* 2026-12-14 새벽 6차: 사람 확인이 틀렸을 때 고칠 칸 바로 밑에 안내를 띄운다(입력하면 사라짐). */
  const humanError = by('web-human-error');
  function showHumanError(text) {
    if (!humanError) return;
    humanError.textContent = text || '';
    humanError.hidden = !text;
    if (text) human.setAttribute('aria-invalid', 'true');
    else human.removeAttribute('aria-invalid');
  }
  human.addEventListener('input', () => { showError(''); showHumanError(''); });

  function showError(text) {
    status.textContent = text;
    status.hidden = !text;
  }

  function showDone() {
    panel.hidden = true;
    done.hidden = false;
    showError('');
    done.scrollIntoView({ block: 'start', behavior: 'smooth' });
    done.querySelector('h2').focus({ preventScroll: true });
  }

  by('done-again').addEventListener('click', () => {
    done.hidden = true;
    panel.hidden = false;
    by('web-send').disabled = false;
    panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
    by('web-email').focus({ preventScroll: true });
  });

  form.addEventListener('submit', event => {
    const dream = isDream();
    const text = question.value.trim();
    const limit = 500 - (dream ? prefix.length : 0);
    const email = by('web-email').value.trim();
    if (!text || text.length > limit) {
      event.preventDefault();
      question.setCustomValidity((dream ? '꿈 장면을 ' : '질문을 ') + limit + '자 이내로 적어 주세요.');
      question.reportValidity();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      event.preventDefault();
      showError('답변 받을 이메일 주소를 확인해 주세요.');
      by('web-email').focus();
      return;
    }
    if (!by('web-agree').checked) {
      event.preventDefault();
      showError('아래 확인란에 체크해 주세요.');
      by('web-agree').focus();
      return;
    }
    // Human check: the Google Form asks the same question and only accepts 3,
    // so a bot posting straight to the form endpoint never gets a response row
    // (and therefore no confirmation email).
    if (human.value.trim() !== '3') {
      event.preventDefault();
      showError('');
      showHumanError('1 + 2의 답을 숫자로 적어 주세요. 숫자만 들어가야 해요.');
      human.focus();
      human.select();
      return;
    }
    by('web-human-value').value = '3';
    by('web-question-value').value = (dream ? prefix : '') + text;
    const date = !dream && /^\d{4}-\d{2}-\d{2}$/.test(birth.value) ? birth.value.split('-') : [];
    for (const [i, part] of ['year', 'month', 'day'].entries()) {
      const target = by('web-birth-' + part);
      target.disabled = !date.length;
      target.value = date.length ? String(Number(date[i])) : '';
    }
    // The POST goes to the Google Forms endpoint through a hidden iframe, so the
    // reader stays on this page and sees the confirmation here.
    by('web-send').disabled = true;
    setTimeout(showDone, 0);
  });

  kind.hidden = false;
  updateKind();

  // Question chips on the saju result fill a starter question; the reader can
  // rewrite it. Only the topic code came through the URL, never birth data.
  /* 2026-12-12 3차: 답변 예시 카드(직업·이직 / 재물·금전 / 연애·궁합 / 꿈풀이)의
     '이 주제로 질문 채우기' 버튼과 ?topic= 진입을 같은 함수로 처리한다.
     이미 손으로 적은 질문은 덮어쓰지 않는다. */
  function markSample(key) {
    document.querySelectorAll('.consult-sample[data-sample]').forEach(card => {
      card.classList.toggle('is-active', card.dataset.sample === key);
    });
    document.querySelectorAll('[data-sample-use]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.sampleUse === key ? 'true' : 'false');
    });
  }

  function applyPreset(key, opts) {
    const chosen = PRESETS[key];
    if (!chosen) return;
    const radio = kind.querySelector(`input[name="consult-kind"][value="${chosen.kind}"]`);
    if (radio && !radio.checked) { radio.checked = true; updateKind(); }
    const note = by('web-preset-note');
    const current = question.value.trim();
    const presetDrafts = Object.values(PRESETS).map(p => p.draft).filter(Boolean);
    let filled = false;
    if (chosen.draft && (!current || presetDrafts.includes(current))) {
      question.value = chosen.draft;
      try { question.setSelectionRange(chosen.draft.length, chosen.draft.length); } catch (e) { /* ignore */ }
      filled = true;
    }
    if (note) {
      note.textContent = chosen.draft && !filled
        ? '질문란에 적어 둔 내용은 그대로 두었어요. 이 예시로 바꾸려면 질문란을 지우고 다시 눌러 주세요.'
        : chosen.note;
      note.hidden = false;
    }
    const mail = document.getElementById('topic');
    if (mail && chosen.topic) mail.value = chosen.topic;
    const mailQ = document.getElementById('question');
    if (mailQ && chosen.draft && !mailQ.value) mailQ.value = chosen.draft;
    markSample(key);
    if (opts && opts.scroll && panel) {
      panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
      question.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll('[data-sample-use]').forEach(btn => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.sampleUse, { scroll: true }));
  });

  if (preset) {
    applyPreset(presetTopic, { scroll: false });
  } else if (presetKind === 'dream') {
    markSample('dream');
  }
})();
