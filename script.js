const header = document.getElementById('header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const backTop = document.getElementById('back-top');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuToggle.addEventListener('click', () => {
  setMenu(!mobileMenu.classList.contains('open'));
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 30;
  header.classList.toggle('scrolled', scrolled);
  backTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 1300;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target % 1 !== 0
        ? (target * eased).toFixed(1)
        : Math.floor(target * eased);
      counter.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    observer.unobserve(counter);
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

const billingButtons = document.querySelectorAll('.billing-btn');
const priceValues = document.querySelectorAll('.price-card .price b');

billingButtons.forEach(button => {
  button.addEventListener('click', () => {
    billingButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const period = button.dataset.period;
    priceValues.forEach(price => {
      price.textContent = price.dataset[period];
    });
  });
});

document.querySelectorAll('.faq-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.faq-list details').forEach(other => {
      if (other !== detail) other.removeAttribute('open');
    });
  });
});

document.querySelectorAll('.login-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = 'Скоро';
    setTimeout(() => button.textContent = 'Войти', 1200);
  });
});

document.querySelectorAll('.price-card button, .cta-content .btn, .hero-actions .btn-primary').forEach(button => {
  if (button.closest('a')) return;
  button.addEventListener('click', () => {
    const original = button.textContent;
    button.textContent = 'Готово ✓';
    setTimeout(() => button.textContent = original, 1200);
  });
});
