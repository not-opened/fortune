'use strict';
(() => {
  const by = id => document.getElementById(id);
  const group = by('consult-choices');
  const buttons = Array.from(group.querySelectorAll('button[aria-controls]'));
  const kind = by('consult-kind');
  const form = by('web-consult');
  const question = by('web-question');
  const birth = by('web-birth');
  const fallback = by('fallback-web-form');
  const baseLink = fallback.href;
  const prefix = '[꿈풀이] ';
  const isDream = () => kind.querySelector('input:checked')?.value === 'dream';
  birth.max = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  function updateKind() {
    const dream = isDream();
    const url = new URL(baseLink);
    if (dream) {
      url.searchParams.set('usp', 'pp_url');
      url.searchParams.set('entry.1331930154', prefix);
    }
    fallback.href = url.href;
    birth.disabled = dream;
    by('web-birth-row').hidden = dream;
    by('web-question-label').textContent = dream ? '기억나는 꿈 장면' : '질문 한 가지';
    question.maxLength = 500 - (dream ? prefix.length : 0);
    question.placeholder = dream ? '예: 비 오는 날, 오래된 집 앞에서 길을 잃었어요.' : '예: 이직을 고민하고 있어요. 무엇부터 점검하면 좋을까요?';
    question.setCustomValidity('');
    group.hidden = !kind.querySelector('input:checked');
    by('web-send').disabled = group.hidden;
  }
  kind.addEventListener('change', updateKind);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      for (const choice of buttons) {
        const expanded = choice === button && open;
        choice.setAttribute('aria-expanded', String(expanded));
        by(choice.getAttribute('aria-controls')).hidden = !expanded;
      }
    });
  }
  question.addEventListener('input', () => question.setCustomValidity(''));
  form.addEventListener('submit', event => {
    const dream = isDream();
    const text = question.value.trim();
    const limit = 500 - (dream ? prefix.length : 0);
    if (!kind.querySelector('input:checked') || !text || text.length > limit) {
      event.preventDefault();
      question.setCustomValidity((dream ? '꿈 장면을 ' : '질문을 ') + limit + '자 이내로 적어 주세요.');
      question.reportValidity();
      return;
    }
    by('web-question-value').value = (dream ? prefix : '') + text;
    const date = !dream && /^\d{4}-\d{2}-\d{2}$/.test(birth.value) ? birth.value.split('-') : [];
    for (const [i, part] of ['year','month','day'].entries()) {
      const target = by('web-birth-' + part);
      target.disabled = !date.length;
      target.value = date.length ? String(Number(date[i])) : '';
    }
  });
  kind.hidden = false;
  updateKind();
})();
