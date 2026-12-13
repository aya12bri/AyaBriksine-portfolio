/* Smooth scrolling (Lenis) and scroll-reveal animations (GSAP + ScrollTrigger).
   Loaded after script.js. If the libraries are missing, or the visitor asked for
   reduced motion, nothing here runs: the page scrolls natively and script.js /
   style.css show the .reveal blocks on their own. */
(function () {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* ---------- Lenis smooth scrolling, driven by GSAP's ticker ---------- */
        let lenis = null;
        let onTick = null;
        if (window.Lenis) {
            lenis = new Lenis({
                lerp: 0.1,                  // gentle easing on wheel / trackpad
                allowNestedScroll: true,    // chat panel, menus and other scroll boxes keep their own scroll
                stopInertiaOnNavigate: true
            });
            window.lenis = lenis;
            lenis.on('scroll', ScrollTrigger.update);
            onTick = time => lenis.raf(time * 1000);
            gsap.ticker.add(onTick);
            gsap.ticker.lagSmoothing(0);
        }

        /* In-page links (#projects, #contact…) glide to their section.
           Lenis honours the page's scroll-padding-top, so sections still land below the fixed header. */
        const onLinkClick = e => {
            if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute('href').slice(1);
            if (!id) return;
            const target = document.getElementById(id);
            if (!target) return;
            e.preventDefault();
            lenis.scrollTo(id === 'home' ? 0 : target);
            if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
        };
        document.addEventListener('click', onLinkClick);

        /* ---------- Sections and cards rise in as they come on screen ---------- */
        const items = gsap.utils.toArray('.reveal:not(.visible)');
        const triggers = ScrollTrigger.batch(items, {
            start: 'top 88%',
            once: true,
            onEnter: batch => {
                // the CSS transition on .reveal would fight the tween, so pause it while GSAP animates
                gsap.set(batch, { transition: 'none' });
                gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    stagger: 0.08,
                    overwrite: true,
                    onComplete: () => {
                        batch.forEach(el => el.classList.add('visible'));
                        gsap.set(batch, { clearProps: 'transition,opacity,transform' });
                    }
                });
            }
        });

        /* Projects render late and the language switch changes text length: keep trigger points right */
        let refreshTimer;
        const ro = new ResizeObserver(() => {
            clearTimeout(refreshTimer);
            refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        const main = document.querySelector('main');
        if (main) ro.observe(main);

        // cleanup when the visitor turns on reduced motion while the page is open
        return () => {
            ro.disconnect();
            clearTimeout(refreshTimer);
            document.removeEventListener('click', onLinkClick);
            triggers.forEach(t => t.kill());
            items.forEach(el => el.classList.add('visible'));
            gsap.set(items, { clearProps: 'transition,opacity,transform' });
            if (onTick) gsap.ticker.remove(onTick);
            if (lenis) lenis.destroy();
            if (window.lenis === lenis) window.lenis = null;
        };
    });
})();
