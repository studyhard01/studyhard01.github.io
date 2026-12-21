(() => {
  const theme = document.querySelector('#theme');
  const root = document.documentElement;
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = mode;
    theme.setAttribute('aria-pressed', mode === 'dark');
    try { localStorage.setItem('blog-theme', mode); } catch {}
  });

  for (const link of document.querySelectorAll('#site-nav a')) {
    if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
  }

  const list = document.querySelector('#entries');
  if (list) {
    const filters = document.querySelectorAll('.filters a');
    const posts = Array.from(list.children);
    const sort = document.querySelector('.sort select');

    function filterPosts() {
      const hash = ['#fix', '#study'].includes(location.hash) ? location.hash : '#all';
      for (const link of filters) {
        link.setAttribute('aria-current', link.hash === hash);
      }
      for (const post of posts) {
        post.hidden = hash !== '#all' && post.dataset.category !== hash.slice(1);
      }
      document.querySelector('#empty').hidden = posts.some(post => !post.hidden);
    }
    window.addEventListener('hashchange', filterPosts);
    filterPosts();
    sort.addEventListener('change', () => {
      list.append(...(sort.value === 'oldest' ? [...posts].reverse() : posts));
    });
  }

  const finder = document.querySelector('#finder');
  const input = finder.querySelector('input');
  const status = finder.querySelector('[role=status]');
  const results = finder.querySelector('#results');
  const normalize = text => text.normalize('NFC').toLowerCase().replace(/\s/g, '');
  let index;

  function searchPosts() {
    if (!index) return;
    const terms = input.value.trim().split(/\s+/).map(normalize);
    const matches = index.filter(post => terms.every(term => post.text.includes(term)));
    results.replaceChildren();
    status.textContent = input.value.trim() ? '검색 결과 ' + matches.length + '개' : '최근 글';
    for (const post of matches.slice(0, input.value.trim() ? matches.length : 5)) {
      const link = document.createElement('a');
      link.href = post.url;
      link.textContent = post.title;
      results.append(link);
    }
  }

  async function openSearch() {
    finder.showModal();
    input.select();
    if (!index) {
      status.textContent = '글을 불러오는 중입니다.';
      try {
        const response = await fetch('/blog/search.json');
        if (!response.ok) throw new Error();
        index = (await response.json()).map(post => ({
          ...post, text: normalize(post.title + ' ' + post.text)
        }));
      } catch {
        status.textContent = '글을 불러오지 못했습니다. 창을 닫고 다시 시도해 주세요.';
        return;
      }
    }
    searchPosts();
  }

  input.addEventListener('input', searchPosts);
  document.querySelector('#search').addEventListener('click', openSearch);
  finder.addEventListener('click', event => {
    if (event.target === finder) finder.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !finder.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      openSearch();
    }
  });
})();
