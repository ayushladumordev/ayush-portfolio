/**
 * Lenis smooth scroll + GSAP ScrollTrigger sync
 */
(function () {
    "use strict";

    if (typeof Lenis === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.4,
        smoothWheel: true,
    });

    window.__lenis = lenis;

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(function (time) {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    } else {
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    function goTo(target, offset) {
        var opts = { offset: offset || 0 };
        try {
            lenis.scrollTo(target, opts);
        } catch (err) {
            if (typeof target === "number") {
                window.scrollTo(0, target);
            } else if (target) {
                var top = target.getBoundingClientRect().top + window.pageYOffset + (offset || 0);
                window.scrollTo(0, top);
            }
        }
    }

    document.addEventListener(
        "click",
        function (e) {
            var link = e.target.closest("a.scroll-link, a.go-top");
            if (!link) return;

            if (link.classList.contains("go-top")) {
                e.preventDefault();
                goTo(0);
                return;
            }

            var href = link.getAttribute("href");
            if (!href || href === "#" || href.charAt(0) !== "#") return;
            var el = document.querySelector(href);
            if (!el) return;
            e.preventDefault();
            goTo(el, -24);
        },
        true
    );

    function refresh() {
        if (lenis.resize) lenis.resize();
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    }

    window.addEventListener("load", function () {
        requestAnimationFrame(refresh);
        setTimeout(refresh, 500);
    });
})();
