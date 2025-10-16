document.addEventListener("DOMContentLoaded", (event) => {

    // Initialize a new Lenis instance for smooth scrolling
    const lenis = new Lenis();

    // Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
    // This ensures Lenis's smooth scroll animation updates on each GSAP tick
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000); // Convert time from seconds to milliseconds
    });

    // Disable lag smoothing in GSAP to prevent any delay in scroll animations
    gsap.ticker.lagSmoothing(0);

    /* --------------------------------------------------------------------------------------- */


    // tester en faisant défiler le container plutôt que l'ensemble des cards

    
    gsap.registerPlugin(ScrollTrigger);

    let animation = gsap.to('.container .inner', {
        xPercent: -(100 - window.innerWidth / document.querySelector(".container .inner").offsetWidth * 100) - 2,
        // xPercent = 100% - (largeur de l'écran / largeur du container * 100) - 2% pour éviter les effets de bord
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: ".container",
            pin: true, // reste épinglé au scroll
            scrub: 1, // animation continue
            start: "50% 50%", // Commence lorsque le haut de .container atteint le haut de la fenêtre
            end: () => "+=" + document.querySelector('.container .inner').offsetWidth, // Termine lorsque la largeur totale de .container a défilé
            invalidateOnRefresh: true
        }
    });

    let imgs = gsap.utils.toArray(".container .inner img");
    gsap.to(imgs, { // on applique l'animation à chaque image
        x: "-35%", // Déplacement léger vers la gauche. Cette valeur doit être choisie afin que l'image ne se déplace pas trop à gauche et qu'on voit le fond de la card
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: ".container",
            scrub: true,
            start: "50% 50%",
            end: () => "+=" + document.querySelector('.container .inner').offsetWidth
        }
    });


});

