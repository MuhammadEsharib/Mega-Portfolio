console.log("scroll.js is running.");

(() => {
    /* =========================
       Hard Stops (Fast Exits)
    ========================= */
    if (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const header = document.querySelector('header');
    const anchorExists = document.querySelector('a[href^="#"]');
    const root = document.documentElement;

    if (!header || !anchorExists) return;
    if (root.scrollHeight <= window.innerHeight) return;

    /* =========================
       State
    ========================= */
    let current = window.scrollY;
    let target = current;
    let rafId = null;
    let locked = false;

    /* =========================
       Cached Values
    ========================= */
    let maxScroll =
        root.scrollHeight - window.innerHeight;

    window.addEventListener('resize', () => {
        maxScroll =
            root.scrollHeight - window.innerHeight;
    }, { passive: true });

    /* =========================
       Utils
    ========================= */
    const lerp = (a, b, n) => a + (b - a) * n;

    /* =========================
       Wheel Tracking (SAFE)
    ========================= */
    window.addEventListener('wheel', e => {
        if (
            locked ||
            Math.abs(e.deltaY) < 5 ||
            e.target.closest(
                'pre, code, iframe, textarea, input, select, .no-smooth-scroll'
            )
        ) return;

        target += e.deltaY;
        target = Math.max(0, Math.min(target, maxScroll));

        if (!rafId) rafId = requestAnimationFrame(update);
    }, { passive: true });

    function update() {
        current = lerp(current, target, 0.12);
        window.scrollTo(0, current);

        if (Math.abs(target - current) > 0.5) {
            rafId = requestAnimationFrame(update);
        } else {
            rafId = null;
        }
    }

    /* =========================
       Programmatic Scroll
    ========================= */
    function scrollToY(y, duration = 600) {
        locked = true;

        const start = window.scrollY;
        const dist = y - start;
        let startTime = null;

        function step(t) {
            if (!startTime) startTime = t;
            const p = Math.min((t - startTime) / duration, 1);
            window.scrollTo(0, start + dist * p);

            p < 1
                ? requestAnimationFrame(step)
                : (locked = false);
        }

        requestAnimationFrame(step);
    }

    /* =========================
       Back To Top
    ========================= */
    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
        window.addEventListener('scroll', () => {
            const show = window.scrollY > 300;
            topBtn.style.opacity = show ? 1 : 0;
            topBtn.style.pointerEvents = show ? 'auto' : 'none';
        }, { passive: true });

        topBtn.addEventListener('click', () => scrollToY(0));
    }

    /* =========================
       Anchor Links
    ========================= */
    document.querySelectorAll('header a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href').slice(1);
            const el = document.getElementById(id);
            if (!el) return;

            e.preventDefault();
            scrollToY(
                el.getBoundingClientRect().top +
                window.pageYOffset -
                header.offsetHeight
            );
        });
    });
})();
