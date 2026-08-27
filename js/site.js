/* ============================================================
   站点公共脚本
   - 报头滚动收缩
   - 图表入场动画（IntersectionObserver）
   - 主页卡片列表渲染（#issue-list）
   - 文章页上一/下期导航（#post-nav）
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 报头滚动收缩 ---------- */
  const masthead = document.querySelector(".masthead");
  if (masthead) {
    let ticking = false;
    const update = () => {
      if (window.scrollY > 40) masthead.classList.add("is-compact");
      else masthead.classList.remove("is-compact");
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ---------- 图表入场动画 ---------- */
  const figures = document.querySelectorAll(".figure");
  if (figures.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      figures.forEach((f) => io.observe(f));
    } else {
      figures.forEach((f) => f.classList.add("is-visible"));
    }
  }

  /* ---------- 主页卡片列表渲染 ---------- */
  const listEl = document.getElementById("issue-list");
  if (listEl && Array.isArray(window.POSTS)) {
    const countEl = document.getElementById("issue-count");
    if (countEl) countEl.textContent = String(window.POSTS.length).padStart(2, "0");

    const arrowSVG =
      '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';

    listEl.innerHTML = window.POSTS.map((p) => {
      const dateLabel = window.formatPostDate ? window.formatPostDate(p.date) : p.date;
      return `
        <a class="issue-card" href="/posts/${p.slug}.html">
          <div class="issue-date">
            <span class="dow">${p.dow} · ${p.date.slice(0, 7)}</span>
            <span class="ymd">${p.date.slice(8)}</span>
            <span class="vol">${p.vol}</span>
          </div>
          <div class="issue-body">
            <h3 class="issue-title">
              ${p.title}
              <span class="en">${p.titleEn}</span>
            </h3>
            <p class="issue-summary">${p.summary}</p>
            <div class="issue-meta">
              <span><strong>${p.chartCount}</strong> 张图表</span>
              <span class="dot">${dateLabel}</span>
            </div>
          </div>
          <div class="issue-arrow">${arrowSVG}</div>
        </a>`;
    }).join("");
  }

  /* ---------- 文章页：上一/下期导航 ---------- */
  const navEl = document.getElementById("post-nav");
  if (navEl && Array.isArray(window.POSTS)) {
    const slug = navEl.getAttribute("data-slug");
    const sib = window.getSiblings ? window.getSiblings(slug) : { prev: null, next: null };

    const part = (p, dir, label) =>
      p
        ? `<a class="${dir}" href="/posts/${p.slug}.html" rel="${dir}">
             <span class="dir">${label}</span>
             <span class="ttl">${p.title}</span>
           </a>`
        : `<span class="${dir}" aria-hidden="true"></span>`;

    navEl.innerHTML =
      part(sib.prev, "prev", "← 上一期") + part(sib.next, "next", "下一期 →");
  }
})();
