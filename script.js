// Сайт толық жүктелгенде анимацияны бастау
window.addEventListener('DOMContentLoaded', () => {

    // 1. Суреттің астынан жоғары қарай баяу шығуы
    gsap.to("#judd-image", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out"
    });

    // 2. Мәтіннің (оң жақ блоктың) пайда болуы
    gsap.to("#judd-content", {
        opacity: 1,
        x: 0,
        duration: 1.2,
        delay: 0.4, // Азғантай кешігумен шығады
        ease: "power2.out"
    });

    // 3. Түйме мен бағаның бөлек анимациясы
    gsap.from(".btn", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1,
        ease: "power2.out"
    });

});
// script.js соңына қосыңыз
// Төмен айналдырғанда каталогтың шығуы

gsap.from(".grid-item", {
    scrollTrigger: {
        trigger: ".collection-section",
        start: "top 80%", // Секция экранның 80%-ына келгенде басталады
    },
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2, // Әр өнім бірінен кейін бірі шығады
    ease: "power2.out"
});