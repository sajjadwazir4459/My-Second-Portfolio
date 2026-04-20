
    (function () {
        const box = document.getElementById('imgParticles');
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.className = 'img-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.bottom = Math.random() * 30 + '%';
            p.style.animationDuration = (4 + Math.random() * 6) + 's';
            p.style.animationDelay = Math.random() * 5 + 's';
            const colors = ['rgba(6,182,212,0.5)', 'rgba(139,92,246,0.4)', 'rgba(59,130,246,0.4)'];
            p.style.background = colors[i % 3];
            p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
            box.appendChild(p);
        }
    })();


const topNav = document.getElementById('topNav');
window.addEventListener('scroll', () => topNav.classList.toggle('scrolled', scrollY > 50));


const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const y = scrollY + 250;
    secs.forEach(s => {
        const t = s.offsetTop, h = s.offsetHeight, id = s.id;
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) { if (y >= t && y < t + h) link.classList.add('active'); else link.classList.remove('active'); }
    });
});


const obs = new IntersectionObserver(e => { e.forEach(x => { if (x.isIntersecting) x.target.classList.add('on'); }); }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(el => obs.observe(el));


function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('sendBtn');
    btn.innerHTML = '<span class="iconify" data-icon="mdi:loading" data-width="16" style="animation:spin 1s linear infinite;"></span> Sending...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    setTimeout(() => {
        btn.innerHTML = '<span class="iconify" data-icon="mdi:check-circle" data-width="16"></span> Sent Successfully!';
        btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
        btn.style.opacity = '1';
        setTimeout(() => {
            btn.innerHTML = '<span class="iconify" data-icon="mdi:send" data-width="16"></span> Send Message';
            btn.style.background = 'linear-gradient(135deg,#06b6d4,#3b82f6)';
            btn.disabled = false;
            e.target.reset();
        }, 3000);
    }, 2000);
}

const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin{to{transform:rotate(360deg);}}';
document.head.appendChild(spinStyle);


document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});


const leftImg = document.querySelector('.left-panel img');
window.addEventListener('scroll', () => {
    if (window.innerWidth > 1024) {
        const s = scrollY * 0.15;
        leftImg.style.transform = `scale(1.05) translateY(${s}px)`;
    }
});