
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img alt="">';
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.gallery img').forEach(function (img) {
  img.addEventListener('click', function () {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
}

lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// 2. Шапка становится компактнее при прокрутке
const header = document.querySelector('.top');
window.addEventListener('scroll', function () {
  header.classList.toggle('small', window.scrollY > 60);
});

// 3. Подсветка пункта меню текущего раздела
const links = document.querySelectorAll('.top nav a');
const sections = document.querySelectorAll('main section[id]');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      links.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(function (section) { observer.observe(section); });