/**
 * Infinite Slide
 * Update Clock
 * Setting Color
 * Counter
 * Cursor Image Hover
 * Switch Mode
 * Text Rotate
 * Draw Svg
 * Active Class
 * Scroll Link
 * Handle Open Menu
 * Contact Form
 * Work Fullscreen Detail
 */

(function ($) {
    "use strict";
    /* Infinite Slide 
    ---------------------------------------------------------- */
    var infiniteSlide = function () {
        if ($(".infiniteSlide").length > 0) {
            $(".infiniteSlide").each(function () {
                var $this = $(this);
                var style = $this.data("style") || "left";
                var clone = $this.data("clone") || 2;
                var speed = $this.data("speed") || 50;
                $this.infiniteslide({
                    speed: speed,
                    direction: style,
                    clone: clone,
                    pauseonhover: true,
                });
            });
        }
    };

    /* Update Clock
    ---------------------------------------------------------- */
    var updateClock = () => {
        function startClocks(container = ".time-local") {
            function updateClock() {
                const now = new Date();

                const timeString = now.toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                });

                const dateString = now.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                });

                document.querySelectorAll(container).forEach((el) => {
                    const dateEl = el.querySelector(".date");
                    const clockEl = el.querySelector(".clock");

                    if (dateEl) dateEl.textContent = dateString;
                    if (clockEl) clockEl.textContent = timeString;
                });
            }

            updateClock();
            setInterval(updateClock, 1000);
        }

        startClocks(".time-local");
    };

    /* Setting Color
    ---------------------------------------------------------- */
    const settingColor = () => {
        if (!$(".settings-color").length) return;

        const buttons = document.querySelectorAll(".choose-item");
        const body = document.body;

        buttons.forEach((btn, index) => {
            btn.addEventListener("click", () => {
                const isLight = btn.classList.contains("theme-light");
                const num = (index % 3) + 1;
                const bodyClass = `${isLight ? "body-v" : "dark-v"}${num}`;
                const sameGroupSelector = `.choose-item.${isLight ? "theme-light" : "theme-dark"}`;

                if (btn.classList.contains("active")) {
                    btn.classList.remove("active");
                    body.classList.remove(bodyClass);
                    return;
                }

                document.querySelectorAll(sameGroupSelector).forEach((b) => b.classList.remove("active"));

                btn.classList.add("active");

                body.classList.forEach((cls) => {
                    if (cls.startsWith(isLight ? "body-v" : "dark-v")) {
                        body.classList.remove(cls);
                    }
                });

                body.classList.add(bodyClass);
            });
        });
    };

    /* Counter
    ---------------------------------------------------------- */
    var counter = function () {
        if ($(document.body).hasClass("counter-scroll")) {
            function isInViewport(el) {
                var rect = el.getBoundingClientRect();
                return rect.top < window.innerHeight && rect.bottom > 0;
            }

            function startCount($el) {
                if ($().countTo) {
                    $el.find(".number").each(function () {
                        var to = $(this).data("to"),
                            speed = $(this).data("speed");
                        $(this).countTo({
                            to: to,
                            speed: speed,
                        });
                    });
                }
            }

            $(".counter").each(function () {
                $(this).data("started", false);
            });

            function checkAndStart() {
                $(".counter").each(function () {
                    var $this = $(this);
                    var started = $this.data("started");

                    if (!started && isInViewport(this)) {
                        startCount($this);
                        $this.data("started", true);
                    }
                });
            }

            checkAndStart();
            $(window).on("scroll resize", checkAndStart);
        }
    };

    /* Cursor Image Hover
    ---------------------------------------------------------- */
    var hoverImgCursor = function () {
        let offsetX = 20;
        let offsetY = 20;
        $(".hover-cursor-img").on("mousemove", function (e) {
            let hoverImage = $(this).find(".hover-image");
            hoverImage.css({
                top: e.clientY + offsetY + "px",
                left: e.clientX + offsetX + "px",
            });
        });

        $(".hover-cursor-img").on("mouseenter", function () {
            let hoverImage = $(this).find(".hover-image");
            hoverImage.css({
                transform: "scale(1)",
                opacity: 1,
            });
        });

        $(".hover-cursor-img").on("mouseleave", function () {
            let hoverImage = $(this).find(".hover-image");
            hoverImage.css({
                transform: "scale(0)",
                opacity: 0,
            });
        });
    };

    /* Switch Mode
    ---------------------------------------------------------- */
    const switchMode = () => {
        const $toggles = $(".toggle-switch-mode");
        const $body = $("body");
        const $logoHeader = $(".image-switch");
        const $logoMobile = $("#logo_mode");

        if (!$toggles.length) return;

        $logoHeader.each(function () {
            const $this = $(this);
            if (!$this.data("light-original")) {
                $this.data("light-original", $this.attr("src"));
            }
        });

        if ($logoMobile.length && !$logoMobile.data("light-original")) {
            $logoMobile.data("light-original", $logoMobile.attr("src"));
        }

        const applyLogo = (isDark) => {
            $logoHeader.each(function () {
                const $this = $(this);
                const lightSrc = $this.data("light-original");
                const darkSrc = $this.data("dark");
                $this.attr("src", isDark && darkSrc ? darkSrc : lightSrc);
            });

            if ($logoMobile.length) {
                const lightSrc = $logoMobile.data("light-original");
                const darkSrc = $logoMobile.data("dark");
                $logoMobile.attr("src", isDark && darkSrc ? darkSrc : lightSrc);
            }
        };

        const updateToggles = (isDark) => {
            $toggles.each(function () {
                $(this).toggleClass("active", isDark);
            });
        };

        const savedMode = localStorage.getItem("darkMode");
        const defaultMode = $body.data("default-mode");

        let isDarkInitially;

        // The visitor's saved choice wins; data-default-mode is only the first-visit fallback.
        if (savedMode !== null) {
            isDarkInitially = savedMode === "enabled";
        } else if (typeof defaultMode !== "undefined") {
            isDarkInitially = defaultMode === "dark";
        } else {
            isDarkInitially = false;
        }

        $body.toggleClass("dark-mode", isDarkInitially);
        applyLogo(isDarkInitially);
        updateToggles(isDarkInitially);

        $toggles.on("click", function () {
            const isDark = !$body.hasClass("dark-mode");

            $body.toggleClass("dark-mode", isDark);
            updateToggles(isDark);
            applyLogo(isDark);

            localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
        });
    };

    /* Text Rotate
    ---------------------------------------------------------- */
    var textRotate = function () {
        if ($(".wg-curve-text").length > 0) {
            if ($(".text-rotate").length > 0) {
                const text = "full stack developer - open to work - ";
                const chars = text.split("");
                const degree = 360 / chars.length;

                $(".text-rotate .text").each(function () {
                    const $circularText = $(this);
                    $circularText.empty();
                    chars.forEach((char, i) => {
                        const $span = $("<span></span>")
                            .text(char)
                            .css({
                                transform: `rotate(${i * degree}deg)`,
                            });
                        $circularText.append($span);
                    });
                });
            }
        }
    };

    /* Active Class
    ---------------------------------------------------------- */
    var activeClass = () => {
        function checkInView() {
            const elements = document.querySelectorAll(".intro-title span");

            elements.forEach((el) => {
                if (el.classList.contains("active")) return;

                const rect = el.getBoundingClientRect();
                const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;

                if (inView) {
                    setTimeout(() => {
                        el.classList.add("active");
                    }, 300);
                }
            });
        }

        window.addEventListener("scroll", checkInView);
        window.addEventListener("load", checkInView);
    };

    /* Scroll Link
    ---------------------------------------------------------- */
    var scrollLink = function () {
        let sectionIds = $("a.scroll-link");
        $(document).on("scroll", function () {
            sectionIds.each(function () {
                let container = $(this).attr("href");

                if (!container || container === "#") return;

                if (!$(container).length) return;

                let containerOffset = $(container).offset().top;
                let containerHeight = $(container).outerHeight();
                let containerBottom = containerOffset + containerHeight;
                let scrollPosition = $(document).scrollTop();

                if (scrollPosition < containerBottom - 20 && scrollPosition >= containerOffset - 20) {
                    $(this).addClass("active");
                } else {
                    $(this).removeClass("active");
                }
            });
        });
    };

    /* Handle Open Menu
    ---------------------------------------------------------- */
    var handleOpenNav = () => {
        $(".action-open-mobile, .overlay-pop").on("click", function () {
            $(".nav-mobile-list, .overlay-pop").toggleClass("open");
            $("body").toggleClass("overflow-hidden");
            $(".btn-mobile-menu").toggleClass("close");
        });
    };

    /* Contact Form
    ---------------------------------------------------------- */
    var ajaxContactForm = function () {
        var PLACEHOLDER_KEY = "PASTE-YOUR-WEB3FORMS-KEY-HERE";

        $("#contactform").each(function () {
            $(this).validate({
                submitHandler: function (form) {
                    var $form = $(form),
                        fallbackEmail = $form.data("fallback-email"),
                        accessKey = $form.find('[name="access_key"]').val(),
                        loading = $("<div />", { class: "loading" });

                    function showAlert(cls, result) {
                        $form.find(".flat-alert").remove();
                        $form.prepend(
                            $("<div />", {
                                class: "flat-alert " + cls,
                                text: result,
                            }).append($('<a class="close" href="#"><i class="icon icon-close2"></i></a>'))
                        );
                    }

                    // No key configured yet: hand the message to the visitor's email client
                    // so the form is never a dead end.
                    if (!accessKey || accessKey === PLACEHOLDER_KEY) {
                        var name = $form.find('[name="name"]').val() || "",
                            email = $form.find('[name="email"]').val() || "",
                            message = $form.find('[name="message"]').val() || "";

                        var body =
                            "Name: " + name + "\n" +
                            "Email: " + email + "\n\n" +
                            (message || "(no message)");

                        window.location.href =
                            "mailto:" + fallbackEmail +
                            "?subject=" + encodeURIComponent("Portfolio enquiry from " + (name || "a visitor")) +
                            "&body=" + encodeURIComponent(body);

                        showAlert("msg-success", "Opening your email app so you can send the message.");
                        return;
                    }

                    $.ajax({
                        type: "POST",
                        url: $form.attr("action"),
                        data: $form.serialize(),
                        dataType: "json",
                        beforeSend: function () {
                            $form.find(".send-wrap").append(loading);
                        },
                        success: function (res) {
                            // Web3Forms / Formspree / getform all answer with a truthy success flag
                            var ok = res && (res.success === true || res.success === "true" || res.ok === true);

                            if (ok) {
                                showAlert(
                                    "msg-success",
                                    "Thanks for reaching out - your message has been sent. I'll get back to you shortly."
                                );
                                form.reset();
                            } else {
                                showAlert(
                                    "msg-error",
                                    (res && res.message) || "Something went wrong. Please email me directly at " + fallbackEmail + "."
                                );
                            }
                        },
                        error: function () {
                            showAlert(
                                "msg-error",
                                "Could not send the message. Please email me directly at " + fallbackEmail + "."
                            );
                        },
                        complete: function () {
                            $form.find(".loading").remove();
                        },
                    });
                },
            });
        }); // each contactform
    };

    /* Work Fullscreen Detail
    ---------------------------------------------------------- */
    var workDetailModal = function () {
        var $modal = $("#workDetailModal");
        if (!$modal.length) return;

        var projects = [
            {
                title: "Threads Online",
                category: "Full-Stack · E-commerce",
                desc: "Women's apparel e-commerce app with cart, checkout, order tracking and a full admin dashboard.",
                explain: [
                    "Threads Online is a fully functional e-commerce web application focused on women's apparel, built with HTML, CSS, JavaScript, jQuery, PHP and MySQL.",
                    "The platform lets users browse products, view details, manage a shopping cart and wishlist, select a payment method (COD or internet banking), and track their orders. It includes both user and admin dashboards for smooth operation.",
                    "A dedicated admin panel manages products, categories and customer orders, backed by order history tracking and a secure simulated checkout system.",
                ],
                full: "Threads Online was built as a complete full-stack case study for Ayush Ladumor's portfolio. It covers product listing with images and dynamic pricing, user account creation and authentication, cart and billing/shipping flows, order placement, and a full admin dashboard — demonstrating end-to-end web application development.",
                year: "2024",
                role: "Full-Stack Developer",
                duration: "Oct 2023 – Jan 2024",
                technology: "HTML, CSS, JavaScript, jQuery, PHP, MySQL",
                url: "https://github.com/ayushahir434/threadsonline",
                urlLabel: "GitHub",
                image: "assets/images/section/work-1.jpg",
                gallery: [
                    "assets/images/section/work-1.jpg",
                    "assets/images/section/work-2.jpg",
                    "assets/images/section/work-3.jpg",
                ],
                tags: ["PHP", "MySQL", "JavaScript", "jQuery"],
                overview:
                    "A complete women's apparel e-commerce platform with user shopping flows and a full admin management panel.",
                challenge:
                    "An e-commerce app needs a reliable path from browsing to checkout, plus a clear admin side to manage products and orders.",
                solution:
                    "I built user and admin dashboards, dynamic product listings, cart and wishlist management, and a secure simulated checkout with multiple payment options.",
                scope: [
                    "Product listing & detail pages",
                    "Cart & wishlist management",
                    "Billing / shipping & checkout",
                    "Order placement & history",
                    "Admin product & order panel",
                ],
                process: [
                    "Database & schema design",
                    "User authentication flow",
                    "Front-end with HTML/CSS/jQuery",
                    "PHP & MySQL back-end logic",
                    "Admin dashboard & testing",
                ],
                tools: ["PHP", "MySQL", "phpMyAdmin", "jQuery"],
                results: [
                    "End-to-end shopping journey",
                    "Working user & admin dashboards",
                    "COD & internet-banking checkout",
                    "Order history & tracking",
                ],
            },
            {
                title: "BENEDICTUS",
                category: "Full-Stack · Spiritual Platform",
                desc: "Spiritual platform for Christian prayers, scriptures and gospel music streaming with playlists and reminders.",
                explain: [
                    "BENEDICTUS is a modern, web-based spiritual platform that gives users access to Christian prayers, holy scriptures, gospel music and devotional resources, built with React.js, Tailwind CSS, jQuery and JavaScript.",
                    "The platform enriches users' faith journeys through digital worship tools, community features and music streaming — all within a clean, responsive and interactive interface.",
                    "Users can explore religious content, register for spiritual sessions, create personalized playlists, access a liturgical calendar, and receive real-time notifications and session reminders.",
                ],
                full: "BENEDICTUS represents Ayush Ladumor's full-stack work on a content-rich, community-focused product. It covers secure user authentication, a responsive dashboard, gospel music streaming with personalized playlists, a liturgical calendar, and real-time notifications — delivering a seamless experience across desktop and mobile.",
                year: "2025",
                role: "Full-Stack Developer",
                duration: "Jan 2024 – Apr 2025",
                technology: "React.js, Tailwind CSS, jQuery, JavaScript, HTML",
                url: "https://github.com/ayushahir434/benedictus-app",
                urlLabel: "GitHub",
                image: "assets/images/section/work-2.jpg",
                gallery: [
                    "assets/images/section/work-2.jpg",
                    "assets/images/section/work-1.jpg",
                    "assets/images/section/work-3.jpg",
                ],
                tags: ["React.js", "Tailwind CSS", "jQuery", "JavaScript"],
                overview:
                    "A responsive spiritual platform combining content access, music streaming and community features in one interface.",
                challenge:
                    "Deliver prayers, scriptures, music streaming and scheduling in a single clean, responsive experience that works across devices.",
                solution:
                    "I built a React.js interface with Tailwind CSS, personalized playlists, a liturgical calendar, secure authentication and real-time notifications for an engaging worship experience.",
                scope: [
                    "Prayers & scripture access",
                    "Gospel music streaming",
                    "Personalized playlists",
                    "Liturgical calendar & events",
                    "Secure auth & dashboard",
                ],
                process: [
                    "UI design & component structure",
                    "React.js & Tailwind build",
                    "Content & playlist features",
                    "Calendar & notifications",
                    "Responsive testing & polish",
                ],
                tools: ["React.js", "Tailwind CSS", "jQuery", "VS Code"],
                results: [
                    "Unified worship experience",
                    "Smooth music streaming & playlists",
                    "Real-time session reminders",
                    "Fully responsive across devices",
                ],
            },
        ];

        var currentIndex = 0;
        var total = projects.length;

        $("#workDetailTotal").text(String(total).padStart(2, "0"));

        function listHtml(items) {
            return (items || [])
                .map(function (item) {
                    return "<li>" + item + "</li>";
                })
                .join("");
        }

        function render(index) {
            currentIndex = (index + total) % total;
            var project = projects[currentIndex];

            $("#workDetailImage").attr({ src: project.image, alt: project.title });
            $("#workDetailCategory").text(project.category);
            $("#workDetailTitle").text(project.title);
            $("#workDetailTitleSide").text(project.title);
            $("#workDetailDesc").text(project.desc);
            $("#workDetailDescSide").text(project.desc);
            $("#workDetailExplain").html(
                (project.explain || [])
                    .map(function (para) {
                        return '<p class="work-detail-full">' + para + "</p>";
                    })
                    .join("")
            );
            $("#workDetailFull").text(project.full);
            $("#workDetailYear").text(project.year);
            $("#workDetailRole").text(project.role);
            $("#workDetailDuration").text(project.duration);
            $("#workDetailTech").text(project.technology);
            $("#workDetailUrl").attr("href", project.url).text(project.urlLabel || project.url);
            $("#workDetailUrlBtn").attr("href", project.url);
            $("#workDetailOverview").text(project.overview);
            $("#workDetailChallenge").text(project.challenge);
            $("#workDetailSolution").text(project.solution);
            $("#workDetailScope").html(listHtml(project.scope));
            $("#workDetailProcess").html(listHtml(project.process));
            $("#workDetailTools").html(listHtml(project.tools));
            $("#workDetailResults").html(listHtml(project.results));
            $("#workDetailIndex").text(String(currentIndex + 1).padStart(2, "0"));
            $("#workDetailTags").html(
                project.tags
                    .map(function (tag) {
                        return (
                            '<div class="tag"><span class="text-body-3 fw-medium">' +
                            tag +
                            "</span></div>"
                        );
                    })
                    .join("")
            );
            $("#workDetailGallery").html(
                (project.gallery || [])
                    .map(function (src, i) {
                        return (
                            '<div class="work-gallery-item">' +
                            '<img loading="lazy" src="' +
                            src +
                            '" alt="' +
                            project.title +
                            " gallery " +
                            (i + 1) +
                            '">' +
                            "</div>"
                        );
                    })
                    .join("")
            );

            scrollToTop(true);
        }

        var detailLenis = null;
        var detailRafId = null;

        function stopDetailLenis() {
            if (detailRafId) {
                cancelAnimationFrame(detailRafId);
                detailRafId = null;
            }
            if (detailLenis) {
                detailLenis.destroy();
                detailLenis = null;
            }
        }

        function startDetailLenis() {
            stopDetailLenis();

            var wrapper = document.getElementById("workFsScroll");
            var content = wrapper && wrapper.querySelector(".work-fs-scroll-content");
            if (!wrapper || !content || typeof Lenis === "undefined") {
                if (wrapper) wrapper.scrollTop = 0;
                return;
            }

            // On stacked mobile layout, the outer fullscreen scrolls instead.
            if (window.matchMedia("(max-width: 991px)").matches) {
                wrapper.scrollTop = 0;
                return;
            }

            detailLenis = new Lenis({
                wrapper: wrapper,
                content: content,
                lerp: 0.09,
                wheelMultiplier: 0.88,
                touchMultiplier: 1.3,
                smoothWheel: true,
                syncTouch: true,
                orientation: "vertical",
                gestureOrientation: "vertical",
            });

            function raf(time) {
                if (!detailLenis) return;
                detailLenis.raf(time);
                detailRafId = requestAnimationFrame(raf);
            }
            detailRafId = requestAnimationFrame(raf);
            detailLenis.scrollTo(0, { immediate: true });
        }

        function scrollToTop(immediate) {
            if (detailLenis) {
                detailLenis.scrollTo(0, { immediate: !!immediate, duration: 0.9 });
                return;
            }
            var wrapper = document.getElementById("workFsScroll");
            if (wrapper) wrapper.scrollTop = 0;
        }

        function openModal(index) {
            render(index);
            $modal.addClass("is-open").attr("aria-hidden", "false");
            $("body").addClass("work-detail-open");

            if (window.__lenis && window.__lenis.stop) {
                window.__lenis.stop();
            }

            requestAnimationFrame(function () {
                startDetailLenis();
            });
        }

        function closeModal() {
            stopDetailLenis();
            $modal.removeClass("is-open").attr("aria-hidden", "true");
            $("body").removeClass("work-detail-open");

            if (window.__lenis && window.__lenis.start) {
                window.__lenis.start();
            }
        }

        $(document).on("click", "[data-work-detail]", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var index = parseInt($(this).attr("data-work-detail"), 10);
            if (isNaN(index)) return;
            openModal(index);
        });

        $modal.on("click", "[data-work-close]", function (e) {
            if ($(this).is("a[href^='#']")) {
                closeModal();
                return;
            }
            e.preventDefault();
            closeModal();
        });

        $modal.on("click", ".work-detail-prev", function (e) {
            e.preventDefault();
            render(currentIndex - 1);
        });

        $modal.on("click", ".work-detail-next", function (e) {
            e.preventDefault();
            render(currentIndex + 1);
        });

        $(document).on("keydown", function (e) {
            if (!$modal.hasClass("is-open")) return;
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowLeft") render(currentIndex - 1);
            if (e.key === "ArrowRight") render(currentIndex + 1);
        });
    };

    // Dom Ready
    $(function () {
        ajaxContactForm();
        scrollLink();
        textRotate();
        infiniteSlide();
        updateClock();
        counter();
        settingColor();
        hoverImgCursor();
        switchMode();
        activeClass();
        handleOpenNav();
        workDetailModal();
    });
})(jQuery);
