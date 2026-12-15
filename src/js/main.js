const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contactForm');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = document.querySelector('#formMessage');
  message.textContent = 'Cảm ơn bạn! Đây là biểu mẫu giao diện mẫu, chưa gửi dữ liệu đến máy chủ.';
  message.setAttribute('role', 'status');
  contactForm.reset();
});
