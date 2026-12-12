// SALVAVIDAS LEGAL — animaciones suaves (la página funciona igual sin JavaScript)

(function () {
    "use strict";

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Aparición al hacer scroll
    var items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("visible");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add("visible"); });
    }

    // Contadores (+500, +10, 100%)
    var counters = document.querySelectorAll("[data-count]");

    function animate(el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var prefix = el.getAttribute("data-prefix") || "";
        var suffix = el.getAttribute("data-suffix") || "";
        if (reduce) {
            el.textContent = prefix + target + suffix;
            return;
        }
        var start = null;
        var duration = 1400;
        function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = prefix + Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window) {
        var co = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    animate(e.target);
                    co.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) { co.observe(el); });
    } else {
        counters.forEach(animate);
    }

    // Cerrar el menú móvil al tocar un enlace
    var toggle = document.getElementById("nav-toggle");
    if (toggle) {
        document.querySelectorAll(".menu a").forEach(function (a) {
            a.addEventListener("click", function () { toggle.checked = false; });
        });
    }
})();
