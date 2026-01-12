// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  document.querySelector('nav').classList.toggle('show');
});

// Smooth scroll with header offset
const headerHeight = document.querySelector('header').offsetHeight;
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    const offsetTop = target.offsetTop - headerHeight;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    document.querySelector('nav').classList.remove('show'); // close mobile menu
  });
});

// Lightbox
const menuImages = document.querySelectorAll('.menu-lightbox');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

menuImages.forEach(img => {
  img.addEventListener('click', function(e){
    e.preventDefault();
    lightbox.style.display = 'flex';
    lightboxImg.src = this.href;
  });
});

closeBtn.addEventListener('click', () => { lightbox.style.display = 'none'; });
lightbox.addEventListener('click', e => { if(e.target === lightbox) lightbox.style.display = 'none'; });

// Active nav highlight on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if(window.scrollY >= section.offsetTop - headerHeight) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});