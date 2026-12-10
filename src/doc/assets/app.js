/* Minimal vanilla behaviors for the static help-doc clone. */
(function () {
  'use strict';

  /* ---------- Sidebar: expand / collapse ---------- */
  document.addEventListener('click', function (event) {
    var caret = event.target.closest('.VPSidebarItem .caret');
    var item = null;

    if (caret) {
      item = caret.closest('.VPSidebarItem');
      event.preventDefault();
    } else {
      var header = event.target.closest('.VPSidebarItem > .item');
      if (header && !header.querySelector('a.link') && header.querySelector('h2.text, .text')) {
        item = header.closest('.VPSidebarItem');
      }
    }

    if (item && item.classList.contains('collapsible')) {
      item.classList.toggle('collapsed');
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    var target = event.target;
    if (!target || !target.classList) return;
    if (target.classList.contains('caret') || target.getAttribute('role') === 'button') {
      var item = target.closest('.VPSidebarItem');
      if (item && item.classList.contains('collapsible')) {
        event.preventDefault();
        item.classList.toggle('collapsed');
      }
    }
  });


  /* ---------- Mark the active page in the sidebar ---------- */
  (function markActive() {
    var current = decodeURIComponent((location.pathname.split('/').pop() || 'index.html'));
    if (!current) current = 'index.html';
    if (current === 'index.html') {
      document.querySelectorAll('.VPSidebarItem.level-0').forEach(function (group) {
        if (group.querySelector('a.link[href^="./"]')) group.classList.remove('collapsed');
      });
    }
    document.querySelectorAll('.VPSidebar a.link[href]').forEach(function (link) {
      var file = (link.getAttribute('href') || '').split('#')[0].split('/').pop();
      if (file !== current) return;
      link.classList.add('has-active');
      var item = link.closest('.VPSidebarItem');
      if (item) item.classList.add('is-active', 'has-active');
      while (item) {
        item.classList.add('has-active');
        item.classList.remove('collapsed');
        item = item.parentElement ? item.parentElement.closest('.VPSidebarItem') : null;
      }
    });
  })();


  /* ---------- Outline scroll spy ---------- */
  (function outlineSpy() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll('.VPDocAsideOutline .outline-link')
    );
    if (!links.length) return;
    var entries = links.map(function (link) {
      var id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
      return { link: link, el: document.getElementById(id) };
    }).filter(function (entry) { return entry.el; });
    if (!entries.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var pos = window.scrollY + 120;
      var current = null;
      entries.forEach(function (entry) {
        var top = entry.el.getBoundingClientRect().top + window.scrollY;
        if (top <= pos) current = entry;
      });
      links.forEach(function (link) { link.classList.remove('active'); });
      if (current) current.link.classList.add('active');
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  })();

  /* ---------- Mobile navigation ---------- */
  var sidebar = document.querySelector('.VPSidebar');
  var hamburger = document.querySelector('.VPNavBarHamburger');
  var localMenu = document.querySelector('.VPLocalNav .menu');
  var backdrop = document.createElement('div');
  backdrop.className = 'vp-backdrop';
  document.body.appendChild(backdrop);

  function setSidebar(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('open', open);
    if (hamburger) {
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    }
    if (localMenu) localMenu.setAttribute('aria-expanded', String(open));
    backdrop.classList.toggle('show', open);
    document.body.classList.toggle('lock', open);
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      setSidebar(!sidebar.classList.contains('open'));
    });
  }
  if (localMenu) {
    localMenu.addEventListener('click', function () {
      setSidebar(!sidebar.classList.contains('open'));
    });
  }
  backdrop.addEventListener('click', function () {
    setSidebar(false);
  });

  /* ---------- Theme appearance switch ---------- */
  var appearance = document.querySelector('.VPSwitchAppearance');
  function syncAppearance() {
    if (!appearance) return;
    appearance.setAttribute(
      'aria-checked',
      String(document.documentElement.classList.contains('dark'))
    );
  }
  syncAppearance();
  if (appearance) {
    appearance.addEventListener('click', function () {
      var dark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('vitepress-theme-appearance', dark ? 'dark' : 'light');
      } catch {
        /* ignore */
      }
      syncAppearance();
    });
  }

  /* ---------- Nav flyouts (touch / click support) ---------- */
  document.querySelectorAll('.VPFlyout > .button').forEach(function (button) {
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
    });
  });

  /* ---------- "Return to top" ---------- */
  var backToTop = document.querySelector('.VPLocalNavOutlineDropdown button');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Simple client-side search over cloned pages ---------- */
  var pages = [
    { title: '系统初始化事项清单', group: '入门', href: './bypgus0vs1er6koc.html' },
    { title: '快速使用流程图', group: '入门', href: './dusw5ael899g3ik2.html' },
    { title: '楼宇各角色登录端口', group: '入门', href: './lgyhrnvgdmmd2r3g.html' },
    { title: '注册/登录账号', group: '入门 · 基本操作', href: './kle1unrzqgb5qbzk.html' },
    { title: '成员/部门', group: '入门 · 基本操作', href: './uxgly8m65agzem6c.html' },
    { title: '个人信息修改', group: '入门 · 基本操作', href: './lg3f5zwt0sdrg4sc.html' },
    { title: '升级日志', group: '入门', href: './ndgiezckpbyhsges.html' },
    { title: '联系我们', group: '入门', href: './hgfyklmgiz672xem.html' }
  ];

  var overlay = document.createElement('div');
  overlay.className = 'doc-search-overlay';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="doc-search-dialog" role="dialog" aria-label="搜索页面">' +
    '<input id="doc-search-input" name="doc-search" class="doc-search-input" type="text" placeholder="搜索页面…" autocomplete="off">' +
    '<ul class="doc-search-results"></ul>' +
    '<div class="doc-search-empty" hidden>没有匹配的页面</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var input = overlay.querySelector('.doc-search-input');
  var results = overlay.querySelector('.doc-search-results');
  var empty = overlay.querySelector('.doc-search-empty');

  function renderResults(query) {
    var q = query.trim().toLowerCase();
    results.innerHTML = '';
    var matched = pages.filter(function (page) {
      return !q || page.title.toLowerCase().indexOf(q) !== -1 || page.group.toLowerCase().indexOf(q) !== -1;
    });
    empty.hidden = matched.length > 0;
    matched.forEach(function (page) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = page.href;
      a.textContent = page.title + '  ·  ' + page.group;
      li.appendChild(a);
      results.appendChild(li);
    });
  }

  function openSearch() {
    overlay.hidden = false;
    input.value = '';
    renderResults('');
    input.focus();
  }

  function closeSearch() {
    overlay.hidden = true;
  }

  var searchButton = document.querySelector('.DocSearch-Button');
  if (searchButton) searchButton.addEventListener('click', openSearch);
  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) closeSearch();
  });
  input.addEventListener('input', function () {
    renderResults(input.value);
  });
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeSearch();
    } else if (event.key === 'Enter') {
      var first = results.querySelector('a');
      if (first) window.location.href = first.getAttribute('href');
    }
  });
  document.addEventListener('keydown', function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (overlay.hidden) {
        openSearch();
      } else {
        closeSearch();
      }
    }
    if (event.key === 'Escape' && !overlay.hidden) closeSearch();
  });


  /* ---------- Image zoom (medium-zoom equivalent) ---------- */
  var zoomOverlay = document.createElement('div');
  zoomOverlay.className = 'doc-zoom-overlay';
  zoomOverlay.innerHTML = '<img alt="">';
  document.body.appendChild(zoomOverlay);
  var zoomImg = zoomOverlay.querySelector('img');

  function closeZoom() {
    zoomOverlay.classList.remove('show');
    document.body.classList.remove('lock');
  }

  document.querySelectorAll('.vp-doc img').forEach(function (img) {
    img.addEventListener('click', function () {
      zoomImg.src = img.currentSrc || img.src;
      zoomOverlay.classList.add('show');
      document.body.classList.add('lock');
    });
  });
  zoomOverlay.addEventListener('click', closeZoom);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeZoom();
  });

  /* ---------- Close mobile sidebar after navigation ---------- */
  if (sidebar) {
    sidebar.addEventListener('click', function (event) {
      if (event.target.closest('a[href]')) setSidebar(false);
    });
  }
})();
