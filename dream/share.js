(() => {
  'use strict';
  const origin = 'https://notopened.com';
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  function getLink(control) {
    const node = document.querySelector('link[rel="canonical"]');
    if (!node) return null;
    const url = new URL(node.href);
    if (url.origin !== origin) return null;
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length !== 3 || parts[0] !== 'fortune' || parts[1] !== 'dream') return null;
    if (!slug.test(parts[2])) return null;
    url.search = '';
    url.hash = '';
    const heading = document.querySelector('h1')?.textContent.trim();
    return { title: heading ? heading + ' | notopened' : 'notopened 꿈풀이', url: url.href };
  }

  for (const control of document.querySelectorAll('[data-share-kind]')) {
    const share = control.querySelector('[data-share-native]');
    const copy = control.querySelector('[data-share-copy]');
    const manual = control.querySelector('[data-share-manual]');
    const status = control.querySelector('[data-share-status]');

    function clear() {
      if (manual) {
        manual.hidden = true;
        manual.value = '';
      }
      if (status) status.textContent = '';
    }

    function showManual(data) {
      if (!manual || !status) return;
      manual.value = data.url;
      manual.hidden = false;
      manual.focus();
      manual.select();
      status.textContent = '링크를 길게 눌러 복사해 주세요.';
    }

    control.hidden = false;
    if (share && typeof navigator.share === 'function') share.hidden = false;

    if (share) {
      share.addEventListener('click', async () => {
        const data = getLink(control);
        if (!data) return;
        clear();
        try {
          await navigator.share(data);
        } catch (error) {
          if (error.name !== 'AbortError') showManual(data);
        }
      });
    }

    if (copy) {
      copy.addEventListener('click', async () => {
        const data = getLink(control);
        if (!data) return;
        clear();
        try {
          if (!navigator.clipboard?.writeText) return showManual(data);
          await navigator.clipboard.writeText(data.url);
          if (getLink(control)?.url === data.url && status) status.textContent = '링크를 복사했어요.';
        } catch {
          showManual(data);
        }
      });
    }
  }

  /* 2026-12-08 6차: 상세 → 허브로 돌아갈 때 그 꿈의 분류(과 검색어)를 이어 준다. */
  (() => {
    const node = document.querySelector('link[rel="canonical"]');
    if (!node) return;
    let url;
    try { url = new URL(node.href); } catch { return; }
    if (url.origin !== origin) return;
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length !== 3 || parts[0] !== 'fortune' || parts[1] !== 'dream') return;
    if (!slug.test(parts[2])) return;

    const label = (document.querySelector('main .note')?.textContent || '').trim();
    const segments = label.split(' · ').map(s => s.trim()).filter(Boolean);
    const last = segments[segments.length - 1] || '';
    const map = {
      '동물': 'topic-0', '자연·재물': 'topic-1', '인물': 'topic-2', '행동': 'topic-3',
      '신체': 'topic-4', '사물·상황': 'topic-5', '음식·생활': 'topic-6', '태몽': 'topic-7'
    };
    let topic = '';
    if (label.indexOf('태몽 세부') > -1) topic = 'topic-7';
    else if (last === '태몽 종합 가이드') topic = 'topic-2';
    else topic = map[last] || '';

    const params = new URLSearchParams();
    if (topic) params.set('topic', topic);
    try {
      const ref = new URL(document.referrer);
      if (ref.origin === location.origin && /^\/fortune\/dream\/?$/.test(ref.pathname)) {
        const q = (ref.searchParams.get('q') || '').trim();
        if (q) params.set('q', q);
      }
    } catch { /* no referrer: 분류만 이어 준다 */ }

    if (!params.toString()) return;
    for (const a of document.querySelectorAll('a[href="/fortune/dream/"]')) {
      a.href = '/fortune/dream/?' + params.toString();
    }
  })();
})();
