/* xxjsq-link47.com.cn — 页面交互：广告层显示/关闭（每次刷新必弹）+ 延迟表排序 + 折叠面板 */
(function () {
  'use strict';

  /* ---------- 广告弹窗：每次加载必弹，不写 localStorage / sessionStorage / Cookie ---------- */
  function showPopup() {
    var mask = document.querySelector('.xxjsq47-popup-mask');
    if (!mask) { return; }

    var doc = document.querySelector('.xxjsq47-popup-doc');
    var close = mask.querySelector('.popup-close');
    var lastFocus = document.activeElement;

    mask.removeAttribute('hidden');
    document.body.classList.add('xxjsq47-locked');

    var shut = function () {
      mask.classList.add('xxjsq47-popup-out');
      document.body.classList.remove('xxjsq47-locked');
      window.setTimeout(function () {
        mask.setAttribute('hidden', 'hidden');
        mask.classList.remove('xxjsq47-popup-out');
      }, 180);
      if (lastFocus && typeof lastFocus.focus === 'function') { lastFocus.focus(); }
    };

    if (close) { close.addEventListener('click', shut); }
    mask.addEventListener('click', function (e) {
      if (e.target === mask) { shut(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mask.hasAttribute('hidden')) { shut(); }
    });

    // 焦点落到关闭按钮，键盘可操作
    if (close && typeof close.focus === 'function') {
      window.setTimeout(function () { close.focus(); }, 60);
    }
    // 广告图兜底：加载失败时保留占位比例，不出现裂图难看
    var img = mask.querySelector('.popup-image');
    if (img) {
      img.addEventListener('error', function () {
        img.style.visibility = 'hidden';
      });
    }
    void doc;
  }

  /* ---------- 延迟表排序 ---------- */
  function bindTableSort() {
    var table = document.querySelector('[data-xxjsq47-sortable]');
    var toggle = document.querySelector('[data-xxjsq47-sort-btn]');
    if (!table || !toggle) { return; }
    var tbody = table.tBodies[0];
    var asc = true;
    toggle.addEventListener('click', function () {
      var rows = Array.prototype.slice.call(tbody.rows);
      rows.sort(function (a, b) {
        var av = parseFloat(a.getAttribute('data-rtt')) || 0;
        var bv = parseFloat(b.getAttribute('data-rtt')) || 0;
        return av - bv;
      });
      if (!asc) { rows.reverse(); }
      rows.forEach(function (r) { tbody.appendChild(r); });
      toggle.textContent = asc ? '当前：低延迟优先 ↑' : '当前：高延迟优先 ↓';
      asc = !asc;
    });
  }

  /* ---------- FAQ 折叠 ---------- */
  function bindAccordion() {
    var items = document.querySelectorAll('.xxjsq47-faq-q');
    Array.prototype.forEach.call(items, function (btn) {
      btn.addEventListener('click', function () {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (panel) { panel.hidden = open; }
      });
    });
  }

  /* ---------- 阅读进度 ---------- */
  function bindProgress() {
    var bar = document.querySelector('[data-xxjsq47-progress]');
    if (!bar) { return; }
    var tick = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, p)).toFixed(2) + '%';
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

  function init() {
    showPopup();
    bindTableSort();
    bindAccordion();
    bindProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
