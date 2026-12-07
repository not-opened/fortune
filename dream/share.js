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
})();
