'use strict';
(() => {
  const by = id => document.getElementById(id);
  const kind = by('consult-kind');
  const form = by('web-consult');
  const question = by('web-question');
  const birth = by('web-birth');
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
  // Only the consultation kind is carried in the URL; no birth data ever is.
  const preset = new URLSearchParams(location.search).get('kind');
  if (preset === 'dream' || preset === 'fortune') {
    const radio = kind.querySelector(`input[name="consult-kind"][value="${preset}"]`);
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
})();
