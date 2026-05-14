// Khởi tạo hiệu ứng hạt tinh tú
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 100 },
        "color": { "value": "#ffffff" },
        "size": { "value": 2 },
        "move": { "speed": 1 }
    }
});

// Khởi tạo hiệu ứng cuộn trang
AOS.init();

// Hiệu ứng Spear rơi khi vào trang
gsap.from(".spear", { y: -500, opacity: 0, duration: 1.5, ease: "bounce.out" });

// Custom Cursor (Theo chuột)
const dot = document.querySelector('.cursor-dot');
document.addEventListener('mousemove', (e) => {
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
});