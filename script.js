const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const topButton = document.getElementById('topButton');
const productSearch = document.getElementById('productSearch');
const productsGrid = document.getElementById('productsGrid');
const searchEmpty = document.getElementById('searchEmpty');
const loader = document.getElementById('loader');

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('show');
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 420) {
    topButton.classList.add('visible');
  } else {
    topButton.classList.remove('visible');
  }
});

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

productSearch.addEventListener('input', (event) => {
  const query = event.target.value.toLowerCase().trim();
  const cards = productsGrid.querySelectorAll('.product-card');
  let visibleCount = 0;

  cards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category.toLowerCase();
    const keywords = card.dataset.keywords.toLowerCase();
    const matches = !query || name.includes(query) || category.includes(query) || keywords.includes(query);

    card.style.display = matches ? 'grid' : 'none';
    if (matches) visibleCount += 1;
  });

  const hasResults = visibleCount > 0;
  searchEmpty.classList.toggle('visually-hidden', hasResults);
});

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.style.display = 'none';
  }, 700);
});

const revealElements = document.querySelectorAll('.section, .product-card, .detail-card, .category-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach((element) => observer.observe(element));
