// =====================================
// RESPONSIVE MOBILE NAVBAR
// =====================================

const menuBtn =
    document.querySelector(".menu-btn");

const navLinks =
    document.querySelector(".nav-links");


function closeMobileMenu() {

    if (!menuBtn || !navLinks) return;

    navLinks.classList.remove("active");

    menuBtn.setAttribute(
        "aria-expanded",
        "false"
    );

    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.remove(
            "fa-times",
            "fa-xmark"
        );

        icon.classList.add("fa-bars");

    }

}


function toggleMobileMenu() {

    if (!menuBtn || !navLinks) return;

    const isOpen =
        navLinks.classList.toggle("active");

    menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.toggle(
            "fa-bars",
            !isOpen
        );

        icon.classList.toggle(
            "fa-xmark",
            isOpen
        );

    }

}


if (menuBtn && navLinks) {

    menuBtn.setAttribute(
        "aria-expanded",
        "false"
    );

    menuBtn.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            toggleMobileMenu();

        }
    );

    navLinks
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                closeMobileMenu
            );

        });

    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(".navbar")
            ) {

                closeMobileMenu();

            }

        }
    );

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        }
    );

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 992) {

                closeMobileMenu();

            }

        }
    );

}


// =====================================
// STICKY HEADER SHADOW
// =====================================

const siteHeader =
    document.querySelector("header");

function updateHeaderShadow() {

    if (!siteHeader) return;

    siteHeader.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );

}

window.addEventListener(
    "scroll",
    updateHeaderShadow,
    { passive:true }
);

updateHeaderShadow();


// =====================================
// SCROLL ANIMATION
// =====================================

const animatedElements =
    document.querySelectorAll(
        ".product, .product-card, .cat-box, .box, .review, .why-box, .testimonial-card"
    );

if (
    "IntersectionObserver" in window &&
    animatedElements.length
) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList.add("show");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold:.15
            }
        );

    animatedElements.forEach(element => {

        observer.observe(element);

    });

}


// =====================================
// BACK TO TOP BUTTON
// =====================================

const topBtn =
    document.createElement("button");

topBtn.type = "button";
topBtn.id = "topBtn";
topBtn.setAttribute(
    "aria-label",
    "Back to top"
);

topBtn.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

topBtn.style.cssText = `
    position:fixed;
    right:22px;
    bottom:25px;
    z-index:9997;
    width:48px;
    height:48px;
    display:none;
    align-items:center;
    justify-content:center;
    border:none;
    border-radius:50%;
    background:#D4AF37;
    color:#fff;
    font-size:18px;
    cursor:pointer;
    box-shadow:0 7px 20px rgba(0,0,0,.25);
`;

window.addEventListener(
    "scroll",
    () => {

        topBtn.style.display =
            window.scrollY > 350
                ? "flex"
                : "none";

    },
    { passive:true }
);

topBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }
);


// =====================================
// HERO FADE ANIMATION
// =====================================

window.addEventListener(
    "load",
    () => {

        const hero =
            document.querySelector(
                ".home-collection-hero, .hero"
            );

        if (!hero) return;

        hero.style.opacity = "0";
        hero.style.transform =
            "translateY(15px)";

        requestAnimationFrame(() => {

            hero.style.transition =
                "opacity .9s ease, transform .9s ease";

            hero.style.opacity = "1";
            hero.style.transform =
                "translateY(0)";

        });

    }
);


// =====================================
// GENERAL SLIDER
// =====================================

const slides =
    document.querySelectorAll(".slide");

const nextBtn =
    document.querySelector(".next");

const prevBtn =
    document.querySelector(".prev");

let currentSlide = 0;
let generalSliderTimer = null;


function showSlide(index) {

    if (!slides.length) return;

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    currentSlide =
        (index + slides.length) %
        slides.length;

    slides[currentSlide]
        .classList.add("active");

}


function startGeneralSlider() {

    if (
        !slides.length ||
        !nextBtn ||
        !prevBtn
    ) {

        return;

    }

    clearInterval(
        generalSliderTimer
    );

    generalSliderTimer =
        setInterval(() => {

            showSlide(
                currentSlide + 1
            );

        }, 5000);

}


if (
    slides.length &&
    nextBtn &&
    prevBtn
) {

    showSlide(0);

    nextBtn.addEventListener(
        "click",
        () => {

            showSlide(
                currentSlide + 1
            );

            startGeneralSlider();

        }
    );

    prevBtn.addEventListener(
        "click",
        () => {

            showSlide(
                currentSlide - 1
            );

            startGeneralSlider();

        }
    );

    startGeneralSlider();

}


// =====================================
// SECRET ADMIN LOGIN - 5 LOGO CLICKS
// =====================================

const logoLink = document.querySelector(".brand-logo");

let logoClickCount = 0;
let logoClickTimer = null;

if (logoLink) {

    logoLink.addEventListener("click", (event) => {

        event.preventDefault();

        logoClickCount++;

        clearTimeout(logoClickTimer);

        if (logoClickCount >= 5) {

            logoClickCount = 0;

            window.location.href = "admin-login.html";

            return;

        }

        logoClickTimer = setTimeout(() => {

            if (logoClickCount === 1) {
                window.location.href = "index.html";
            }

            logoClickCount = 0;

        }, 1200);

    });

}

// =====================================
// PRELOADER
// =====================================

window.addEventListener(
    "load",
    () => {

        const preloader =
            document.getElementById(
                "preloader"
            );

        if (!preloader) return;

        setTimeout(() => {

            preloader.style.opacity =
                "0";

            preloader.style.visibility =
                "hidden";

            preloader.style.pointerEvents =
                "none";

        }, 900);

    }
);


// =====================================
// NEW ARRIVALS
// =====================================

const arrivalTrack =
    document.getElementById(
        "arrivalTrack"
    );


function loadArrivals() {

    if (!arrivalTrack) return;

    if (
        typeof products === "undefined" ||
        !Array.isArray(products)
    ) {

        return;

    }

    arrivalTrack.innerHTML = "";

    const arrivals =
        products.filter(product => {

            return product.isNew === true;

        });

    const productsToShow =
        arrivals.length
            ? arrivals
            : products.slice(0, 8);

    productsToShow.forEach(
        product => {

            arrivalTrack.insertAdjacentHTML(
                "beforeend",
                `

                <article class="arrival-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='images/logo/logo.png'">

                    <h4>
                        ${product.name}
                    </h4>

                    <p>
                        ₹${product.price}
                    </p>

                    <a href="review.html?id=${product.id}">
                        Shop Now
                    </a>

                </article>

                `
            );

        }
    );

}

loadArrivals();


// =====================================
// NEW ARRIVALS SLIDER
// =====================================

const prevArrival =
    document.getElementById(
        "prevArrival"
    );

const nextArrival =
    document.getElementById(
        "nextArrival"
    );

let arrivalAutoSlide = null;


function getArrivalScrollAmount() {

    if (!arrivalTrack) return 300;

    const firstCard =
        arrivalTrack.querySelector(
            ".arrival-card"
        );

    if (!firstCard) return 300;

    const cardWidth =
        firstCard
            .getBoundingClientRect()
            .width;

    const trackStyles =
        window.getComputedStyle(
            arrivalTrack
        );

    const gap =
        parseFloat(
            trackStyles.columnGap ||
            trackStyles.gap
        ) || 20;

    return cardWidth + gap;

}


function scrollArrivals(direction) {

    if (!arrivalTrack) return;

    arrivalTrack.scrollBy({
        left:
            getArrivalScrollAmount() *
            direction,
        behavior:"smooth"
    });

}


if (
    nextArrival &&
    arrivalTrack
) {

    nextArrival.addEventListener(
        "click",
        () => {

            scrollArrivals(1);

        }
    );

}


if (
    prevArrival &&
    arrivalTrack
) {

    prevArrival.addEventListener(
        "click",
        () => {

            scrollArrivals(-1);

        }
    );

}


// =====================================
// AUTO SLIDE
// =====================================

function stopArrivalAutoSlide() {

    if (!arrivalAutoSlide) return;

    clearInterval(
        arrivalAutoSlide
    );

    arrivalAutoSlide = null;

}


function startArrivalAutoSlide() {

    if (!arrivalTrack) return;

    stopArrivalAutoSlide();

    if (
        arrivalTrack.scrollWidth <=
        arrivalTrack.clientWidth
    ) {

        return;

    }

    arrivalAutoSlide =
        setInterval(() => {

            const maximumScroll =
                arrivalTrack.scrollWidth -
                arrivalTrack.clientWidth;

            const reachedEnd =
                arrivalTrack.scrollLeft >=
                maximumScroll - 10;

            if (reachedEnd) {

                arrivalTrack.scrollTo({
                    left:0,
                    behavior:"smooth"
                });

            } else {

                scrollArrivals(1);

            }

        }, 3500);

}


if (arrivalTrack) {

    arrivalTrack.addEventListener(
        "mouseenter",
        stopArrivalAutoSlide
    );

    arrivalTrack.addEventListener(
        "mouseleave",
        startArrivalAutoSlide
    );

    arrivalTrack.addEventListener(
        "touchstart",
        stopArrivalAutoSlide,
        { passive:true }
    );

    arrivalTrack.addEventListener(
        "touchend",
        startArrivalAutoSlide,
        { passive:true }
    );

    startArrivalAutoSlide();

}

// =====================================
// NEWSLETTER EMAIL SUBSCRIPTION
// =====================================

const newsletterForm =
    document.getElementById("newsletterForm");

const newsletterEmail =
    document.getElementById("newsletterEmail");

const newsletterSubmitBtn =
    document.getElementById("newsletterSubmitBtn");

const newsletterMessage =
    document.getElementById("newsletterMessage");


// =====================================
// EMAILJS SETTINGS
// =====================================

const EMAILJS_PUBLIC_KEY =
    "5Qq-cqBSy4H-ppjAO";

const EMAILJS_SERVICE_ID =
    "service_1tj0k5d";

const EMAILJS_TEMPLATE_ID =
    "template_gay155n";


// =====================================
// INITIALIZE EMAILJS
// =====================================

if (
    typeof emailjs !== "undefined" &&
    EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
) {

    emailjs.init({

        publicKey:
            EMAILJS_PUBLIC_KEY,

        limitRate: {

            id:"newsletter",

            throttle:10000

        }

    });

}


// =====================================
// SHOW NEWSLETTER MESSAGE
// =====================================

function showNewsletterMessage(
    message,
    type = "success"
) {

    if (!newsletterMessage) return;

    newsletterMessage.textContent =
        message;

    newsletterMessage.className =
        `newsletter-message ${type}`;

}


// =====================================
// VALIDATE EMAIL
// =====================================

function isValidNewsletterEmail(
    email
) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


// =====================================
// SAVE SUBSCRIBER LOCALLY
// =====================================

function saveNewsletterSubscriber(
    email
) {

    let subscribers = [];

    try {

        subscribers =
            JSON.parse(
                localStorage.getItem(
                    "newsletterSubscribers"
                )
            ) || [];

    } catch (error) {

        subscribers = [];

    }

    const alreadySubscribed =
        subscribers.some(item => {

            return String(
                item.email
            ).toLowerCase() ===
                email.toLowerCase();

        });

    if (!alreadySubscribed) {

        subscribers.unshift({

            email,

            subscribedAt:
                new Date().toISOString()

        });

        localStorage.setItem(
            "newsletterSubscribers",
            JSON.stringify(subscribers)
        );

    }

}


// =====================================
// SUBMIT NEWSLETTER
// =====================================

if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const email =
                newsletterEmail
                    ?.value
                    .trim();

            if (
                !email ||
                !isValidNewsletterEmail(
                    email
                )
            ) {

                showNewsletterMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                newsletterEmail?.focus();

                return;

            }

            if (
                EMAILJS_PUBLIC_KEY ===
                    "YOUR_PUBLIC_KEY" ||
                EMAILJS_SERVICE_ID ===
                    "YOUR_SERVICE_ID" ||
                EMAILJS_TEMPLATE_ID ===
                    "YOUR_TEMPLATE_ID"
            ) {

                showNewsletterMessage(
                    "Email service is not configured yet.",
                    "error"
                );

                return;

            }

            newsletterSubmitBtn.disabled =
                true;

            newsletterSubmitBtn.textContent =
                "Subscribing...";

            showNewsletterMessage(
                "Please wait...",
                "loading"
            );

            try {

                await emailjs.send(

                    EMAILJS_SERVICE_ID,

                    EMAILJS_TEMPLATE_ID,

                    {

                        subscriber_email:
                            email,

                        subscriber_name:
                            "Devotee",

                        website_name:
                            "Shri Gopal Vastra",

                        reply_to:
                            email,

                        subscribed_at:
                            new Date()
                                .toLocaleString(
                                    "en-IN"
                                )

                    }

                );

                saveNewsletterSubscriber(
                    email
                );

                newsletterForm.reset();

                showNewsletterMessage(
                    "Thank you! A confirmation email has been sent.",
                    "success"
                );

            } catch (error) {

                console.error(
                    "Newsletter email error:",
                    error
                );

                showNewsletterMessage(
                    "Email could not be sent. Please try again.",
                    "error"
                );

            } finally {

                newsletterSubmitBtn.disabled =
                    false;

                newsletterSubmitBtn.textContent =
                    "Subscribe";

            }

        }
    );

}

