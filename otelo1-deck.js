// OTELO 1 – slide viewer for the presentation section (otelo1.html)
(function () {
    const deck = document.getElementById('ot-deck');
    if (!deck) return;
    const titles = JSON.parse(deck.dataset.titles);
    const n = titles.length;
    const img = document.getElementById('ot-deck-img');
    const count = document.getElementById('ot-deck-count');
    const title = document.getElementById('ot-deck-title');
    const prev = document.getElementById('ot-deck-prev');
    const next = document.getElementById('ot-deck-next');
    const thumbs = Array.from(deck.querySelectorAll('.ot-deck-thumb'));
    const pad = i => String(i + 1).padStart(2, '0');
    const src = i => `otelo1-slides/slide-${pad(i)}.jpg`;
    let cur = 0;

    function go(i) {
        cur = Math.max(0, Math.min(n - 1, i));
        img.src = src(cur);
        img.alt = `Slide ${cur + 1}: ${titles[cur]}`;
        count.textContent = `${cur + 1} / ${n}`;
        title.textContent = titles[cur];
        prev.disabled = cur === 0;
        next.disabled = cur === n - 1;
        thumbs.forEach((t, k) => {
            t.classList.toggle('is-active', k === cur);
            if (k === cur) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
        });
        const t = thumbs[cur], box = t.parentElement;
        box.scrollTo({ left: t.offsetLeft - box.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
        // preload the next slide
        if (cur + 1 < n) new Image().src = src(cur + 1);
    }

    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    thumbs.forEach(t => t.addEventListener('click', () => go(+t.dataset.i)));

    // keyboard: arrows when the viewer is in view or full screen
    let visible = false;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(deck);
    document.addEventListener('keydown', e => {
        if (!(visible || document.fullscreenElement === deck)) return;
        if (e.target.closest('input, textarea, select')) return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(cur + 1); e.preventDefault(); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(cur - 1); e.preventDefault(); }
        else if (e.key === 'Home' && document.fullscreenElement === deck) go(0);
        else if (e.key === 'End' && document.fullscreenElement === deck) go(n - 1);
    });

    // swipe on touch screens
    let x0 = null;
    const stage = img.parentElement;
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    });

    const full = document.getElementById('ot-deck-full');
    if (!deck.requestFullscreen) full.hidden = true;
    full.addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else deck.requestFullscreen().catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => {
        const on = document.fullscreenElement === deck;
        full.innerHTML = `<i class='bx ${on ? 'bx-exitfullscreen' : 'bx-fullscreen'}'></i>`;
        full.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
    });

    go(0);
})();
