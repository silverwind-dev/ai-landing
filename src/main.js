import './index.css';

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const cookieConsent = document.getElementById('cookieConsent');
const acceptCookies = document.getElementById('acceptCookies');
const backToTop = document.getElementById('backToTop');
const header = document.getElementById('header');

// Mobile menu
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mobileMenu.classList.add('hidden')));
}

// Cookie consent
if (cookieConsent && acceptCookies) {
  if (!localStorage.getItem('cookiesAccepted')) cookieConsent.classList.remove('hidden');
  acceptCookies.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieConsent.classList.add('hidden');
  });
}

// Back-to-top and header shadow on scroll
window.addEventListener('scroll', () => {
  if (backToTop) backToTop.classList.toggle('hidden', window.scrollY <= 300);
  if (header) header.classList.toggle('shadow-lg', window.scrollY > 50);
});
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// FAQ: delegated click handler (simpler and more resilient)
const faqSection = document.getElementById('faq');
// Prepare answers for smooth transitions (max-height)
const faqAnswers = document.querySelectorAll('.faq-answer');
faqAnswers.forEach(a => {
  a.style.overflow = 'hidden';
  a.style.transition = 'max-height 300ms ease';
  if (a.classList.contains('hidden')) {
    a.style.maxHeight = '0px';
  } else {
    a.style.maxHeight = a.scrollHeight + 'px';
  }
});

faqSection?.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-question');
  if (!btn) return;
  const item = btn.closest('.faq-item');
  if (!item) return;
  const answer = item.querySelector('.faq-answer');
  const icon = btn.querySelector('svg');

  const isOpen = answer && answer.style.maxHeight && answer.style.maxHeight !== '0px';

  // close others
  document.querySelectorAll('.faq-answer').forEach(a => {
    a.style.maxHeight = '0px';
    a.classList.add('hidden');
  });
  document.querySelectorAll('.faq-question svg').forEach(i => i.classList.remove('rotate-180'));

  if (!isOpen) {
    answer.classList.remove('hidden');
    // allow the browser to compute styles before setting maxHeight to scrollHeight
    requestAnimationFrame(() => {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    });
    icon?.classList.add('rotate-180');
  }
});

// Minimal form handler
const form = document.querySelector('form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
  form.reset();
});
