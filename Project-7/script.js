gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
window.addEventListener("mousemove", (e) => {
    gsap.to("#cursor", { x: e.clientX, y: e.clientY, duration: 0.2 });
});

// Horizontal Scroll
let sections = gsap.utils.toArray(".panel");
let scrollTween = gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: "none",
    scrollTrigger: {
        trigger: ".main-wrapper",
        pin: true,
        scrub: 1,
        end: () => "+=" + (document.querySelector(".main-wrapper").offsetWidth)
    }
});

// Card Stack Logic
let currentCard = 0;
const cards = document.querySelectorAll(".card");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", () => {
    cards[currentCard].classList.remove("active");
    currentCard = (currentCard + 1) % cards.length;
    cards[currentCard].classList.add("active");
    gsap.from(".card.active", { x: 100, opacity: 0, duration: 0.5 });
});

prevBtn.addEventListener("click", () => {
    cards[currentCard].classList.remove("active");
    currentCard = (currentCard - 1 + cards.length) % cards.length;
    cards[currentCard].classList.add("active");
    gsap.from(".card.active", { x: -100, opacity: 0, duration: 0.5 });
});

// Floating & Rotation Animations
gsap.to(".floating-char", {
    y: -30,
    repeat: -1,
    yoyo: true,
    duration: 2,
    ease: "power1.inOut"
});

gsap.to(".sharingan-bg", {
    rotation: 360,
    duration: 20,
    repeat: -1,
    ease: "none"
});

// Thunder Flash for Sasuke
setInterval(() => {
    gsap.to(".sasuke-section", {
        backgroundColor: "#1a1a3a",
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}, 4000);