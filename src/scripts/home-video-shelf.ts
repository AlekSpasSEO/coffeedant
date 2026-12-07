import type { ShelfVideo } from '../lib/home-videos';

function setupShelf(root: HTMLElement) {
  const form = root.querySelector('form')!;
  const input = form.querySelector('input')!;
  const clear = form.querySelector('button')!;
  const list = root.querySelector('ul')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const pages = root.querySelector<HTMLElement>('.video-pages')!;
  const previous = pages.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = pages.querySelector<HTMLButtonElement>('[data-next]')!;
  const retry = root.querySelector<HTMLButtonElement>('.video-retry')!;
  const clone = (entry: HTMLLIElement) => entry.cloneNode(true) as HTMLLIElement;
  const featured = [...list.querySelectorAll('li')].map(clone);
  if (!featured.length) return;
  const pageSize = 5;
  let indexRequest: Promise<{video: ShelfVideo; words: string}[]> | undefined;
  let matches: ShelfVideo[] = [];
  let page = 0;
  let revision = 0;

  const normalize = (text: string) => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  function loadLibrary() {
    if (!indexRequest) {
      const local = root.querySelector('[data-brand-video-list]');
      const library: Promise<ShelfVideo[]> = local
        ? Promise.resolve().then(() => JSON.parse(local.textContent!))
        : fetch(root.dataset.endpoint!).then(response => {
        if (!response.ok) throw new Error('Video library unavailable');
        return response.json();
      });
      indexRequest = library.then(records => {
        return records.map(video => ({ video, words: normalize([video.title, video.credit, video.topics].join(' ')) }));
      }).catch(error => {
        indexRequest = undefined;
        throw error;
      });
    }
    return indexRequest;
  }

  function makeEntry(video: ShelfVideo) {
    const entry = clone(featured[0]);
    const poster = entry.querySelector<HTMLAnchorElement>('.video-poster')!;
    const title = entry.querySelector<HTMLAnchorElement>('h3 a')!;
    entry.dataset.id = video.id;
    poster.href = title.href = root.dataset.base + video.path.slice(1);
    title.textContent = video.title;
    poster.setAttribute('aria-label', 'Play ' + video.title);
    poster.querySelector('img')!.src = 'https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg';
    const time = entry.querySelector<HTMLElement>('.video-time')!;
    time.textContent = video.time;
    time.hidden = !video.time;
    entry.querySelector('.video-credit')!.textContent = video.credit;
    const disclosure = entry.querySelector<HTMLElement>('.video-disclosure')!;
    disclosure.textContent = video.disclosure;
    disclosure.hidden = !video.disclosure;
    entry.querySelector<HTMLAnchorElement>('.youtube')!.href = 'https://www.youtube.com/watch?v=' + video.id;
    return entry;
  }

  function stopPlayer(restoreFocus = false) {
    const player = list.querySelector('iframe');
    if (!player) return;
    const entry = player.closest('li')!;
    const poster = entry.querySelector<HTMLAnchorElement>('.video-poster')!;
    player.remove();
    poster.hidden = false;
    entry.querySelector<HTMLElement>('.player-tools')!.hidden = true;
    if (restoreFocus) poster.focus();
  }

  function renderPage() {
    const start = page * pageSize;
    const items = matches.slice(start, start + pageSize);
    list.replaceChildren(...items.map(makeEntry));
    list.hidden = items.length === 0;
    status.textContent = items.length ? 'Showing ' + (start + 1) + '–' + (start + items.length) +
      ' of ' + matches.length + (matches.length === 1 ? ' video' : ' videos') : 'No matching videos. Try another model or channel.';
    pages.hidden = matches.length <= pageSize;
    previous.disabled = page === 0;
    next.disabled = start + items.length >= matches.length;
  }

  async function search() {
    const current = ++revision;
    const query = normalize(input.value);
    clear.hidden = !input.value;
    retry.hidden = true;
    pages.hidden = true;
    stopPlayer();
    page = 0;
    if (!query) {
      list.hidden = false;
      list.replaceChildren(...featured.map(clone));
      status.textContent = featured.length + ' featured videos';
      return;
    }
    status.textContent = 'Searching videos…';
    list.hidden = true;
    try {
      const records = await loadLibrary();
      if (revision !== current) return;
      const terms = query.split(' ');
      matches = records.filter(({ words }) => terms.every(term => words.includes(term))).map(({ video }) => video);
      renderPage();
    } catch {
      if (revision !== current) return;
      status.textContent = 'Video search is unavailable. Retry or browse all videos.';
      retry.hidden = false;
    }
  }

  list.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('.close-video')) {
      stopPlayer(true);
      return;
    }
    const link = event.target.closest<HTMLAnchorElement>('.video-poster, h3 a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const entry = link.closest('li')!;
    const active = entry.querySelector('iframe');
    if (active) { active.focus(); return; }
    stopPlayer();
    if (entry !== list.firstElementChild) list.prepend(entry);
    const stage = entry.querySelector<HTMLElement>('.video-stage')!;
    entry.querySelector<HTMLElement>('.video-poster')!.hidden = true;
    entry.querySelector<HTMLElement>('.player-tools')!.hidden = false;
    const player = document.createElement('iframe');
    player.title = entry.querySelector('h3')!.textContent!.trim();
    player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/' + entry.dataset.id + '?autoplay=1&rel=0';
    stage.append(player);
    player.focus();
  });
  input.addEventListener('input', search);
  form.addEventListener('submit', event => { event.preventDefault(); search(); });
  form.addEventListener('reset', event => {
    event.preventDefault();
    input.value = '';
    search();
    input.focus();
  });
  retry.addEventListener('click', search);
  previous.addEventListener('click', () => { page--; renderPage(); });
  next.addEventListener('click', () => { page++; renderPage(); });
  window.addEventListener('pagehide', () => stopPlayer());
  form.hidden = root.hasAttribute('data-single-video');
}
document.querySelectorAll<HTMLElement>('[data-video-shelf]').forEach(setupShelf);
