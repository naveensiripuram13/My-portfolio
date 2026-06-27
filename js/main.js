/* ============================================
   Naveen Siripuram — Portfolio JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTyping();
  initNavbar();
  initMobileNav();
  initScrollReveal();
  initSkillBars();
  initCounters();
  initVoiceIntro();
  initContactForm();
  initBackToTop();
  initActiveNavLink();
});

/* ---- Particle Background ---- */
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(Math.floor(window.innerWidth / 12), 100);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(129, 140, 248, ${p.opacity})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - p.x;
        const dy = particles[j].y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${0.08 * (1 - dist / 120)})`;
          ctx.stroke();
        }
      }
    });

    animationId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}

/* ---- Typing Effect ---- */
function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const roles = [
    'Full-Stack Python Developer',
    'Django & REST API Specialist',
    'React.js Frontend Developer',
    'Building Scalable Web Apps',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = roles[roleIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ---- Navbar Scroll ---- */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ---- Mobile Navigation ---- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

/* ---- Skill Bar Animation ---- */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.dataset.width;
          entry.target.style.width = width + '%';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* ---- Counter Animation ---- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + (target === 10 ? '+' : '');
    }
  }

  requestAnimationFrame(update);
}

/* ---- Voice Introduction (Web Speech API) ---- */
function pickMaleVoice() {
  const voices = speechSynthesis.getVoices();
  const english = voices.filter(v => v.lang.startsWith('en'));

  const softMaleNames = [
    'Natural', 'Neural', 'Christopher', 'Oliver', 'Thomas', 'William',
    'Google UK English Male', 'Guy', 'Rishi'
  ];

  const maleNames = [
    'David', 'Mark', 'James', 'Daniel', 'George', 'Alex', 'Ryan',
    'Microsoft David', 'Microsoft Mark', 'Male', 'Rishi', 'Arjun'
  ];

  const deepMaleNames = [
    'Microsoft David Desktop', 'Microsoft Mark', 'David', 'Mark', 'James'
  ];

  const femaleNames = [
    'Zira', 'Samantha', 'Karen', 'Victoria', 'Susan', 'Jenny', 'Aria',
    'Female', 'Google UK English Female', 'Microsoft Zira', 'Microsoft Jenny'
  ];

  const isFemale = (name) => femaleNames.some(n => name.includes(n));
  const isDeep = (name) => deepMaleNames.some(n => name.includes(n));
  const isSoft = (name) => softMaleNames.some(n => name.includes(n));
  const isMale = (name) => maleNames.some(n => name.includes(n));

  return (
    english.find(v => isSoft(v.name) && !isFemale(v.name)) ||
    english.find(v => isMale(v.name) && !isDeep(v.name) && !isFemale(v.name)) ||
    english.find(v => isMale(v.name) && !isFemale(v.name)) ||
    english.find(v => !isFemale(v.name) && !isDeep(v.name)) ||
    english.find(v => !isFemale(v.name)) ||
    english[0] ||
    null
  );
}

function initVoiceIntro() {
  const btn = document.getElementById('voiceBtn');
  const icon = document.getElementById('voiceIcon');
  const label = document.getElementById('voiceLabel');

  if (!btn || !('speechSynthesis' in window)) {
    if (btn) {
      btn.style.display = 'none';
    }
    return;
  }

  const introText =
    'Hello! I am Naveen Siripuram, a Full-Stack Python Developer based in Hyderabad, Telangana. ' +
    'I specialize in building Django-powered web applications and RESTful APIs, with expertise in React.js and MySQL. ' +
    'I have built projects including CinemaGO, a movie ticket booking platform, NextGen Junior College student management system, ' +
    'and a full-stack eCommerce website. I am passionate about clean code, scalable architecture, and continuous growth. ' +
    'Feel free to explore my portfolio and get in touch!';

  let speaking = false;
  let utterance = null;
  let voicesReady = false;

  function loadVoices() {
    if (speechSynthesis.getVoices().length > 0) {
      voicesReady = true;
    }
  }

  loadVoices();
  speechSynthesis.addEventListener('voiceschanged', loadVoices);

  function resetBtn() {
    speaking = false;
    btn.classList.remove('speaking');
    icon.className = 'fas fa-volume-up';
    label.textContent = 'Voice Intro';
  }

  function speakIntro() {
    utterance = new SpeechSynthesisUtterance(introText);
    utterance.rate = 0.86;
    utterance.pitch = 1.12;
    utterance.volume = 0.9;

    const maleVoice = pickMaleVoice();
    if (maleVoice) {
      utterance.voice = maleVoice;
    }

    utterance.onstart = () => {
      speaking = true;
      btn.classList.add('speaking');
      icon.className = 'fas fa-stop';
      label.textContent = 'Stop';
    };

    utterance.onend = resetBtn;
    utterance.onerror = resetBtn;

    speechSynthesis.speak(utterance);
  }

  btn.addEventListener('click', () => {
    if (speaking) {
      speechSynthesis.cancel();
      resetBtn();
      return;
    }

    speechSynthesis.cancel();

    if (!voicesReady) {
      loadVoices();
    }

    speakIntro();
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailto = `mailto:naveensiripuram39@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Opening Email...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Active Nav Link on Scroll ---- */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}
