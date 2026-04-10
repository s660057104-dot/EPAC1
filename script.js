document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ระบบทักทายอัจฉริยะ (Dynamic Greeting) ---
    const updateGreeting = () => {
        const hour = new Date().getHours();
        const greetingElement = document.getElementById('greeting-text');
        
        if (hour < 12) greetingElement.innerText = "อรุณสวัสดิ์ครับ";
        else if (hour < 17) greetingElement.innerText = "สวัสดีตอนบ่ายครับ";
        else greetingElement.innerText = "สวัสดีตอนเย็นครับ";
    };

    // --- 2. ตัวเลขวิ่ง (Animated Counter) ---
    const animatePoints = (target) => {
        const display = document.getElementById('points-display');
        let current = 0;
        const duration = 1500; // 1.5 วินาที
        const stepTime = Math.abs(Math.floor(duration / target));
        
        const timer = setInterval(() => {
            current += 1;
            display.innerText = current;
            if (current >= target) {
                clearInterval(timer);
            }
        }, stepTime);
    };

    // --- 3. ระบบ Modal สำหรับปุ่มสแกน ---
    const modal = document.getElementById('qr-modal');
    const qrBtn = document.querySelector('.main-qr-btn');
    const closeBtn = document.querySelector('.close-btn');

    qrBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        // เพิ่มลูกเล่นสั่นเบาๆ (ถ้าเปิดในมือถือที่รองรับ)
        if (navigator.vibrate) navigator.vibrate(50);
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // รันฟังก์ชันเมื่อโหลดหน้าเว็บ
    updateGreeting();
    setTimeout(() => animatePoints(11), 500); // วิ่งไปที่ 11 คะแนน หลังจากรอ 0.5 วินาที
});