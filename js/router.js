/* =====================================================
   涓崕涓嵂鐧剧 - 璺敱妯″潡
   Chinese Materia Medica Encyclopedia - Router Module
   ===================================================== */

const Router = {
  _currentPage: 'home',
  _currentParams: {},
  _listeners: [],

  /** 瀵艰埅鍒版寚瀹氶〉闈?*/
  navigate(page, params = {}) {
    this._currentPage = page;
    this._currentParams = params;

    // 鏄剧ず瀵瑰簲椤甸潰
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById('page-' + page);
    if (targetPage) {
      targetPage.classList.add('active');
      targetPage.scrollTop = 0;
    }

    // 鏇存柊瀵艰埅楂樹寒
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.nav === page) link.classList.add('active');
    });

    // 婊氬姩鍒伴《閮?    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 鍏抽棴绉诲姩绔彍鍗?    document.getElementById('mainNav')?.classList.remove('open');

    // 瑙﹀彂椤甸潰鍙樺寲鍥炶皟
    this._listeners.forEach(fn => fn(page, params));

    // 鏇存柊 URL hash
    if (page === 'home') {
      window.history.replaceState(null, '', '#');
    } else if (page === 'detail') {
      window.history.replaceState(null, '', '#/herb/' + params.id);
    } else if (page === 'category-detail') {
      window.history.replaceState(null, '', '#/category/' + params.category);
    } else {
      window.history.replaceState(null, '', '#/' + page);
    }
  },

  /** 鑾峰彇褰撳墠椤甸潰 */
  getCurrentPage() {
    return { page: this._currentPage, params: this._currentParams };
  },

  /** 鐩戝惉椤甸潰鍙樺寲 */
  onChange(fn) {
    this._listeners.push(fn);
  },

  /** 澶勭悊鍒濆 hash */
  handleHashChange() {
    const hash = window.location.hash.replace('#', '') || '/';
    if (hash === '/' || hash === '') {
      this.navigate('home');
    } else if (hash.startsWith('/herb/')) {
      const id = hash.replace('/herb/', '');
      this.navigate('detail', { id: id });
    } else if (hash.startsWith('/category/')) {
      const cat = hash.replace('/category/', '');
      this.navigate('category-detail', { category: decodeURIComponent(cat) });
    } else {
      const page = hash.replace('/', '');
      const validPages = ['home','categories','food-therapy','favorites','ai-consult'];
      if (validPages.includes(page)) {
        this.navigate(page);
      } else {
        this.navigate('home');
      }
    }
  }
};

// 鐩戝惉 hash 鍙樺寲
window.addEventListener('hashchange', () => Router.handleHashChange());
