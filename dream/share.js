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

  /* 2026-12-18 새벽 5차: 꿈해몽 결과 카드를 PNG로 저장한다.
     카드에는 꿈 제목·분류·한 줄 요약·되물어 볼 질문·사이트 주소만 담고,
     생년월일·이름처럼 꿈 페이지에 없는 개인정보는 그리지 않는다. */
  (() => {
    const CARD_W = 1080;
    const CARD_H = 1350;
    const BG = '#0d1728';
    const CARD = '#13223a';
    const TEXT = '#e8eefc';
    const SUB = '#9db0cd';
    const GOLD = '#facc15';
    const SANS = '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif';

    function clean(text) {
      return String(text || '').replace(/\s+/g, ' ').trim();
    }

    function clip(text, max) {
      const t = clean(text);
      return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
    }

    function wrap(ctx, text, maxWidth, maxLines) {
      const words = clean(text).split(' ');
      const lines = [];
      let line = '';
      for (const word of words) {
        const next = line ? line + ' ' + word : word;
        if (ctx.measureText(next).width <= maxWidth) {
          line = next;
          continue;
        }
        if (line) lines.push(line);
        line = word;
        if (lines.length === maxLines) break;
      }
      if (line && lines.length < maxLines) lines.push(line);
      if (lines.length === maxLines) {
        const rest = words.join(' ');
        if (ctx.measureText(lines.join(' ')).width < ctx.measureText(rest).width) {
          let last = lines[maxLines - 1];
          while (last.length > 4 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
          lines[maxLines - 1] = last.replace(/[\s,·]$/, '') + '…';
        }
      }
      return lines;
    }

    function readPage() {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) return null;
      let url;
      try { url = new URL(canonical.href); } catch { return null; }
      if (url.origin !== origin) return null;
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length !== 3 || parts[0] !== 'fortune' || parts[1] !== 'dream') return null;
      if (!slug.test(parts[2])) return null;
      const title = clean(document.querySelector('main article h1, main h1')?.textContent);
      if (!title) return null;
      const label = clean(document.querySelector('main .note')?.textContent);
      const lede = clean(document.querySelector('main .lead')?.textContent);
      const cards = Array.from(document.querySelectorAll('main section.card'));
      const moodCard = cards.find(c => /길몽|흉몽|중립|전통 해몽|상징/.test(c.querySelector('h2')?.textContent || ''));
      const moodLine = clean(moodCard?.querySelector('p')?.textContent || '');
      const askCard = cards.find(c => /나에게 묻기|돌아보기|묻기/.test(c.querySelector('h2')?.textContent || ''));
      const ask = clean(askCard?.querySelector('p')?.textContent || '');
      return { title, label: label.replace(/^.*?꿈풀이 78편\s*·\s*/, ''), lede, moodLine, ask, path: url.pathname };
    }

    function drawCard(data) {
      const canvas = document.createElement('canvas');
      canvas.width = CARD_W;
      canvas.height = CARD_H;
      const ctx = canvas.getContext('2d');
      const pad = 56;
      const x = pad + 44;
      const maxW = CARD_W - pad * 2 - 88;
      const body = clip(data.moodLine || data.lede, 260);
      const ask = clip(data.ask || '', 180);

      /* 먼저 글자 수를 재서 카드 상자 높이를 내용에 맞춘다(아래가 비어 보이지 않게). */
      ctx.font = `800 58px ${SANS}`;
      const titleLines = wrap(ctx, data.title, maxW, 3);
      ctx.font = `400 33px ${SANS}`;
      const bodyLines = wrap(ctx, body, maxW, 9);
      ctx.font = `600 30px ${SANS}`;
      const askLines = ask ? wrap(ctx, ask, maxW - 36, 3) : [];

      const titleH = titleLines.length * 74;
      const bodyH = bodyLines.length * 50;
      const askH = askLines.length ? 20 + askLines.length * 46 + 38 : 0;
      const footerH = 128;
      const contentH = 74 + titleH + 18 + 34 + bodyH + askH + footerH + 40;
      const boxTop = 96;
      const boxH = Math.min(Math.max(contentH, 760), CARD_H - boxTop - 84);
      canvas.height = boxTop + boxH + 84; /* 내용에 맞춰 아래 여백을 잘라 낸다 */

      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, CARD_W, CARD_H);
      const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
      grad.addColorStop(0, 'rgba(250,204,21,.14)');
      grad.addColorStop(.45, 'rgba(19,34,58,0)');
      grad.addColorStop(1, 'rgba(56,189,248,.10)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CARD_W, CARD_H);

      ctx.fillStyle = CARD;
      ctx.strokeStyle = 'rgba(157,176,205,.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(pad, boxTop, CARD_W - pad * 2, boxH, 34);
      else ctx.rect(pad, boxTop, CARD_W - pad * 2, boxH);
      ctx.fill();
      ctx.stroke();

      let y = boxTop + 74;
      ctx.textBaseline = 'top';
      ctx.fillStyle = GOLD;
      ctx.font = `700 26px ${SANS}`;
      const kicker = data.label ? `꿈해몽 · ${data.label}` : '꿈해몽 · notopened';
      ctx.fillText(clip(kicker, 40), x, y - 44);

      ctx.fillStyle = TEXT;
      ctx.font = `800 58px ${SANS}`;
      for (const line of titleLines) {
        ctx.fillText(line, x, y);
        y += 74;
      }

      y += 18;
      ctx.strokeStyle = 'rgba(250,204,21,.55)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 96, y);
      ctx.stroke();
      y += 34;

      ctx.fillStyle = SUB;
      ctx.font = `400 33px ${SANS}`;
      for (const line of bodyLines) {
        ctx.fillText(line, x, y);
        y += 50;
      }

      if (askLines.length) {
        y += 20;
        ctx.fillStyle = 'rgba(56,189,248,.16)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - 18, y - 16, maxW + 36, askLines.length * 46 + 38, 18);
        else ctx.rect(x - 18, y - 16, maxW + 36, askLines.length * 46 + 38);
        ctx.fill();
        ctx.fillStyle = '#cfe6ff';
        ctx.font = `600 30px ${SANS}`;
        for (const line of askLines) {
          ctx.fillText(line, x, y);
          y += 46;
        }
      }

      const footTop = boxTop + boxH - 112;
      ctx.strokeStyle = 'rgba(157,176,205,.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, footTop - 22);
      ctx.lineTo(CARD_W - x, footTop - 22);
      ctx.stroke();
      ctx.fillStyle = TEXT;
      ctx.font = `800 30px ${SANS}`;
      ctx.fillText('notopened.com/fortune/dream', x, footTop);
      ctx.fillStyle = SUB;
      ctx.font = `400 23px ${SANS}`;
      ctx.fillText(clip('전통 꿈 해몽을 옮긴 참고용 콘텐츠 · 미래·건강을 예측하지 않습니다', 70), x, footTop + 44);
      return canvas;
    }

    function cardFileName(data) {
      const parts = data.path.split('/').filter(Boolean);
      return `notopened-dream-${parts[2] || 'card'}.png`;
    }

    async function saveCard(control, status) {
      const data = readPage();
      if (!data) return;
      const canvas = drawCard(data);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) return;
      const file = new File([blob], cardFileName(data), { type: 'image/png' });
      let canShare = false;
      try { canShare = !!(navigator.canShare && navigator.canShare({ files: [file] })); } catch { canShare = false; }
      if (canShare) {
        try {
          await navigator.share({ files: [file], title: data.title + ' | notopened' });
          if (status) status.textContent = '카드 이미지를 공유 창으로 열었어요.';
          return;
        } catch (error) {
          if (error && error.name === 'AbortError') return;
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2500);
      if (status) status.textContent = '꿈해몽 카드를 PNG로 저장했어요.';
    }

    for (const control of document.querySelectorAll('[data-share-kind="dream"]')) {
      if (control.querySelector('[data-share-card]')) continue;
      const actions = control.querySelector('.share-actions') || control;
      const status = control.querySelector('[data-share-status]');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'share-btn share-btn-ghost';
      button.setAttribute('data-share-card', '');
      button.textContent = '꿈해몽 카드 저장(PNG)';
      button.addEventListener('click', () => {
        button.disabled = true;
        if (status) status.textContent = '';
        Promise.resolve(saveCard(control, status)).catch(() => {
          if (status) status.textContent = '카드를 만들지 못했어요. 화면을 캡처해 주세요.';
        }).finally(() => { button.disabled = false; });
      });
      const copy = control.querySelector('[data-share-copy]');
      if (copy && copy.parentNode === actions) copy.insertAdjacentElement('afterend', button);
      else actions.appendChild(button);
    }
  })();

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
