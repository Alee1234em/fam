let state = { day: 22, month: 0, year: 0 };
const limits = { day: 31, month: 12, year: 99 };
let isUnlocked = false;
let intervalId = null;
let timeoutId = null;

function updateDisplay() {
    document.getElementById('val-day').innerText = state.day.toString().padStart(2, '0');
    document.getElementById('val-month').innerText = state.month.toString().padStart(2, '0');
    document.getElementById('val-year').innerText = state.year.toString().padStart(2, '0');
    checkUnlock();
}

function changeValue(key, delta) {
    if (isUnlocked) return;
    
    state[key] += delta;
    if (state[key] > limits[key]) {
        state[key] = 0;
    } else if (state[key] < 0) {
        state[key] = limits[key];
    }
    
    const el = document.getElementById(`val-${key}`);
    el.classList.add('pop');
    setTimeout(() => el.classList.remove('pop'), 150);
    
    updateDisplay();
}

function startChange(key, delta) {
    if (isUnlocked) return;
    changeValue(key, delta);
    timeoutId = setTimeout(() => {
        intervalId = setInterval(() => changeValue(key, delta), 150);
    }, 400);
}

function stopChange() {
    clearTimeout(timeoutId);
    clearInterval(intervalId);
}

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    generateStars();
    generateShootingStars();
    
    setTimeout(() => {
        const wrapper = document.getElementById('lockWrapper');
        if (wrapper) wrapper.classList.remove('hidden-element');
    }, 300);

    setTimeout(() => {
        const flowers = document.getElementById('flowersContainer');
        if (flowers) flowers.classList.remove('hidden-element');
    }, 1300);
    
    document.querySelectorAll('.arrow-btn').forEach(btn => {
        const key = btn.dataset.key;
        const delta = parseInt(btn.dataset.delta);
        
        const start = (e) => { 
            e.preventDefault(); 
            startChange(key, delta); 
        };
        const stop = (e) => { 
            e.preventDefault();
            stopChange(); 
        };
        
        btn.addEventListener('mousedown', start);
        btn.addEventListener('mouseup', stop);
        btn.addEventListener('mouseleave', stop);
        btn.addEventListener('touchstart', start, {passive: false});
        btn.addEventListener('touchend', stop);
        btn.addEventListener('touchcancel', stop);
    });
});

function checkUnlock() {
    if (state.day === 21 && state.month === 3 && state.year === 26) {
        if (!isUnlocked) {
            isUnlocked = true;
            stopChange();
            triggerUnlockAnimation();
        }
    }
}

function triggerUnlockAnimation() {
    const arch = document.querySelector('.padlock-arch');
    arch.classList.add('unlocked');
    
    const body = document.querySelector('.padlock-body');
    body.style.transform = "scale(1.05)";
    setTimeout(() => {
        body.style.transform = "scale(1)";
    }, 200);

    setTimeout(() => {
        const letterDiv = document.getElementById('letterContainer');
        letterDiv.classList.add('show-letter');
        
        setTimeout(() => {
            document.querySelector('.envelope-flap').classList.add('open');
            setTimeout(() => {
                document.querySelector('.envelope-flap').style.zIndex = '1';
                document.querySelector('.envelope-front').style.zIndex = '3';
                document.querySelector('.paper').classList.add('paper-up');
                createParticles();
            }, 600);
        }, 800);
    }, 1000);
}

function generateStars() {
    const container = document.querySelector('.stars');
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        const size = Math.random() * 2.5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        star.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(star);
    }
}

function generateShootingStars() {
    const container = document.querySelector('.stars');
    setInterval(() => {
        const star = document.createElement('div');
        star.classList.add('shooting-star');
        star.style.left = `${Math.random() * 80}%`;
        star.style.top = `${Math.random() * 50}%`;
        container.appendChild(star);
        setTimeout(() => star.remove(), 5000);
    }, 3500);
}

function createParticles() {
    const container = document.getElementById('letterContainer');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.innerText = Math.random() > 0.5 ? '✨' : '❤️';
        particle.style.fontSize = Math.random() * 20 + 15 + 'px';
        particle.style.left = `calc(50% + ${(Math.random() - 0.5) * 150}px)`;
        particle.style.top = `calc(50% + ${(Math.random() - 0.5) * 150}px)`;
        particle.style.animation = `floatParticle ${Math.random() * 1.5 + 1.5}s ease-out forwards ${Math.random() * 0.5}s`;
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 4000);
    }
}
