const menuToggle = document.getElementById('menuToggle');
const navDesktop = document.querySelector('.nav--desktop');
const navMobile = document.querySelector('.nav--mobile');

menuToggle.addEventListener('click', () => {
  navMobile.style.display = navMobile.style.display === 'block' ? 'none' : 'block';
});
const modal = document.getElementById('contactModal');
const openBtns = document.querySelectorAll('.btn--cta, .btn--login, [id^="openModal"]');
const closeBtn = document.getElementById('closeModal');
const form = document.getElementById('contactForm');

openBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.showModal();
  });
});

closeBtn.addEventListener('click', () => modal.close());

form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Спасибо! Ваша заявка отправлена.');
  modal.close();
  form.reset();
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});