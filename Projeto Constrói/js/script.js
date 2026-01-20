gsap.registerPlugin(ScrollTrigger);

/* HERO - animação inicial*/
gsap.from (".hero-content h1", {
    y: -60,
    opacity: 0,
    duration: 1
});

gsap.from(".hero-content p", {
    y: 40,
    opacity: 0,
    delay: 0.3,
    duration: 1
});

gsap.from(".buttons", {
    scale: 0,
    opacity: 0,
    stagger: 0.2,
    delay: 0.6,
    duration: 1
});

/* SEÇÃO SOBRE (entra e sai)*/
gsap.fromTo(".sobre h2, .sobre p",
    { y: 50, opacity: 0 },
    {
        y: 0,
        opacity: 1,
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".sobre",
            start: "top 80%",
            end: "bottom 30%",
            toggleActions: "play reverse play reverse"
        }
    }
);

