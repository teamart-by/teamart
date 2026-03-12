const links = {
  instagram: 'https://www.instagram.com/team_art.by/',
  direct: 'https://ig.me/m/team_art.by'
};

const pricingData = [
  {
    title: 'Футболка с индивидуальным принтом',
    price: '70',
    currency: 'BYN',
    badge: 'Базовый формат',
    features: [
      'Индивидуальный дизайн или выбранный принт из публикаций.',
      'Качественная печать DTF.',
      'Оформление заказа через Instagram Direct.'
    ]
  },
  {
    title: 'Футболка с принтом и логотипом магазина',
    price: '50',
    currency: 'BYN',
    badge: 'Спец. предложение',
    features: [
      'Дополнительное нанесение логотипа и аккаунта TeamART.',
      'Удобный вариант для брендированной версии дизайна.',
      'Доставка оплачивается отдельно по тарифу Европочты.'
    ]
  }
];

const worksData = [
  {
    title: 'Made in [year] Limited Edition',
    category: 'Лимитированная серия',
    description: 'Сильная типографика, персонализация по году и городской характер в фирменной подаче TeamART.',
    image: 'assets/post-5.png',
    alt: 'Пост TeamART с дизайном Made in 1986 Limited Edition',
    cardClass: 'work-card--wide',
    instagramUrl: links.instagram,
    directUrl: links.direct
  },
  {
    title: 'Vintage 1986',
    category: 'Ретро-палитра',
    description: 'Узнаваемый винтажный круг, тёплая палитра и универсальный городской вайб.',
    image: 'assets/post-3.png',
    alt: 'Пост TeamART с дизайном Vintage 1986',
    instagramUrl: links.instagram,
    directUrl: links.direct
  },
  {
    title: 'Classic 1986 Original',
    category: 'Классика',
    description: 'Чистая ретро-типографика без перегруза. Подходит тем, кто любит лаконичный винтаж.',
    image: 'assets/post-4.png',
    alt: 'Пост TeamART с дизайном Classic 1986 Original',
    cardClass: 'work-card--tall',
    instagramUrl: links.instagram,
    directUrl: links.direct
  },
  {
    title: 'Made in 1986',
    category: 'Персональный год',
    description: 'Фирменный формат с годом рождения, который легко адаптируется под заказчика и повод.',
    image: 'assets/post-1.png',
    alt: 'Пост TeamART с футболкой Made in 1986',
    instagramUrl: links.instagram,
    directUrl: links.direct
  },
  {
    title: 'Vintage 1986 All This Years of Being Awesome',
    category: 'Графика для подарка',
    description: 'Более мягкая и повседневная ретро-подача для подарка с настроением.',
    image: 'assets/post-2.png',
    alt: 'Пост TeamART с футболкой Vintage 1986',
    instagramUrl: links.instagram,
    directUrl: links.direct
  },
  {
    title: 'Коллекция направлений TeamART',
    category: 'Подборка работ',
    description: 'Сетка публикаций показывает диапазон бренда: от годов рождения и ретро до городских мотивов.',
    image: 'assets/post-grid.png',
    alt: 'Сетка публикаций Instagram TeamART',
    instagramUrl: links.instagram,
    directUrl: links.direct
  }
];

const sizesData = [
  { size: 'S', a: 50, b: 70 },
  { size: 'M', a: 52, b: 72 },
  { size: 'L', a: 54, b: 74 },
  { size: 'XL', a: 56, b: 76 },
  { size: 'XXL', a: 58, b: 78 },
  { size: '3XL', a: 62, b: 80 },
  { size: '4XL', a: 66, b: 82 },
  { size: '5XL', a: 70, b: 84 },
  { size: '6XL', a: 74, b: 86 }
];

const careData = [
  'Стирать не ранее, чем через 24 часа после нанесения термонаклейки.',
  'Стирать при температуре не выше 40 градусов без агрессивных моющих средств.',
  'При машинной стирке выворачивать изделие наизнанку.',
  'Машинная сушка нежелательна.',
  'Нельзя использовать отбеливатели и пятновыводители.',
  'Утюжить принт нужно с изнаночной стороны.',
  'Нельзя отпаривать вещь в месте, где расположена наклейка.',
  'Химчистка и сухая чистка недопустимы.'
];

const faqData = [
  {
    question: 'Можно ли сделать любой год?',
    answer: 'Да. Один из фирменных сценариев TeamART - персонализация дизайна под нужный год.'
  },
  {
    question: 'Есть ли размеры больше XL?',
    answer: 'Да. По материалам бренда доступны размеры от S до 6XL.'
  },
  {
    question: 'Как оплатить заказ?',
    answer: 'Оплата за футболку происходит на пункте выдачи при получении. Доставка оплачивается отдельно по тарифу Европочты.'
  },
  {
    question: 'Можно ли заказать подарок?',
    answer: 'Да. Формат с персональным годом, ретро-палитрой и городской графикой хорошо подходит для подарков с характером.'
  },
  {
    question: 'Как ухаживать за принтом?',
    answer: 'Соблюдайте рекомендации по стирке и уходу: до 40 градусов, без агрессивной химии, выворачивать наизнанку и не отпаривать место с наклейкой.'
  },
  {
    question: 'Сколько стоит доставка?',
    answer: 'Доставка оплачивается отдельно по тарифу Европочты.'
  }
];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const worksGrid = document.getElementById('worksGrid');
const pricingGrid = document.getElementById('pricingGrid');
const sizesTableBody = document.getElementById('sizesTableBody');
const sizesMobileGrid = document.getElementById('sizesMobileGrid');
const careGrid = document.getElementById('careGrid');
const faqList = document.getElementById('faqList');
const siteHeader = document.getElementById('siteHeader');
const scrollBar = document.getElementById('scrollBar');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

const modal = document.getElementById('workModal');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalInstagram = document.getElementById('modalInstagram');
const modalDirect = document.getElementById('modalDirect');
let lastFocusedElement = null;

function renderWorks() {
  if (!worksGrid) return;

  worksGrid.innerHTML = worksData.map((work, index) => `
    <article class="glass-card work-card ${work.cardClass || ''}" data-reveal data-tilt>
      <div class="work-card__image">
        <img src="${work.image}" alt="${work.alt}" loading="lazy" decoding="async">
      </div>
      <div class="work-card__content">
        <span class="work-card__category">${work.category}</span>
        <h3 class="work-card__title">${work.title}</h3>
        <p class="work-card__description">${work.description}</p>
        <div class="work-card__actions">
          <button class="button button--ghost button--small work-card__button js-open-modal" type="button" data-work-index="${index}">Подробнее</button>
          <a class="button button--primary button--small" href="${work.directUrl}" target="_blank" rel="noopener noreferrer">Заказать похожий</a>
        </div>
      </div>
    </article>
  `).join('');
}

function renderPricing() {
  if (!pricingGrid) return;

  pricingGrid.innerHTML = pricingData.map((plan) => `
    <article class="glass-card price-card" data-reveal data-tilt>
      <div class="price-card__head">
        <div>
          <span class="meta-chip">${plan.badge}</span>
          <h3>${plan.title}</h3>
        </div>
        <div class="price-card__price">
          <span class="price-card__amount">${plan.price}</span>
          <span class="price-card__currency">${plan.currency}</span>
        </div>
      </div>
      <ul class="price-card__list">
        ${plan.features.map((feature) => `<li>${feature}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

function renderSizes() {
  if (sizesTableBody) {
    sizesTableBody.innerHTML = sizesData.map((item) => `
      <tr>
        <td>${item.size}</td>
        <td>${item.a}</td>
        <td>${item.b}</td>
      </tr>
    `).join('');
  }

  if (sizesMobileGrid) {
    sizesMobileGrid.innerHTML = sizesData.map((item) => `
      <div class="size-mini-card">
        <strong>${item.size}</strong>
        <span>A ${item.a} см</span>
        <span>B ${item.b} см</span>
      </div>
    `).join('');
  }
}

function renderCare() {
  if (!careGrid) return;

  careGrid.innerHTML = careData.map((item, index) => `
    <article class="glass-card care-item" data-reveal data-tilt>
      <span class="care-item__index">${String(index + 1).padStart(2, '0')}</span>
      <h3>Рекомендация ${index + 1}</h3>
      <p>${item}</p>
    </article>
  `).join('');
}

function renderFAQ() {
  if (!faqList) return;

  faqList.innerHTML = faqData.map((item, index) => `
    <article class="glass-card faq-item" data-reveal>
      <button class="faq-button" type="button" aria-expanded="false" aria-controls="faq-panel-${index}">
        <span>${item.question}</span>
        <span class="faq-button__icon" aria-hidden="true"></span>
      </button>
      <div class="faq-content" id="faq-panel-${index}">
        <div class="faq-content__inner">
          <p>${item.answer}</p>
        </div>
      </div>
    </article>
  `).join('');

  faqList.querySelectorAll('.faq-button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      faqList.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const otherButton = other.querySelector('.faq-button');
        otherButton?.setAttribute('aria-expanded', 'false');
      });

      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

  if (scrollBar) {
    scrollBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
  }

  siteHeader?.classList.toggle('is-scrolled', scrollTop > 10);
}

function toggleMenu(forceState) {
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !siteNav.classList.contains('is-open');
  siteNav.classList.toggle('is-open', shouldOpen);
  menuToggle.classList.toggle('is-active', shouldOpen);
  menuToggle.setAttribute('aria-expanded', String(shouldOpen));
  document.body.classList.toggle('menu-open', shouldOpen);
}

function handleNavigation() {
  if (!menuToggle || !siteNav) return;

  menuToggle.addEventListener('click', () => toggleMenu());

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  document.addEventListener('click', (event) => {
    if (window.innerWidth >= 920) return;
    if (!siteNav.classList.contains('is-open')) return;
    const target = event.target;
    if (target instanceof Node && !siteNav.contains(target) && !menuToggle.contains(target)) {
      toggleMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 920) {
      toggleMenu(false);
    }
  });
}

function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px'
  });

  elements.forEach((element) => observer.observe(element));
}

function openModal(index) {
  const work = worksData[index];
  if (!work || !modal) return;

  lastFocusedElement = document.activeElement;
  modalImage.src = work.image;
  modalImage.alt = work.alt;
  modalCategory.textContent = work.category;
  modalTitle.textContent = work.title;
  modalDescription.textContent = work.description;
  modalInstagram.href = work.instagramUrl;
  modalDirect.href = work.directUrl;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal__close')?.focus();
}

function closeModal() {
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

function initModal() {
  if (!modal) return;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.closest('.js-open-modal')) {
      const button = target.closest('.js-open-modal');
      const index = Number(button?.dataset.workIndex);
      openModal(index);
    }

    if (target.hasAttribute('data-close-modal')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (siteNav.classList.contains('is-open')) toggleMenu(false);
      if (modal.classList.contains('is-open')) closeModal();
    }
  });
}

function initTilt() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    let frameId = null;

    const resetCard = () => {
      card.style.transform = '';
    };

    const updateCard = (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * 10;
      const rotateY = (x - 0.5) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    };

    card.addEventListener('pointermove', (event) => {
      if (window.innerWidth < 920) return;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => updateCard(event));
    });

    card.addEventListener('pointerleave', resetCard);
    card.addEventListener('pointercancel', resetCard);
  });
}

function initParallax() {
  if (prefersReducedMotion) return;

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const items = hero.querySelectorAll('[data-parallax]');
  if (!items.length) return;

  hero.addEventListener('pointermove', (event) => {
    if (window.innerWidth < 920) return;

    const rect = hero.getBoundingClientRect();
    const relativeX = event.clientX - rect.left - rect.width / 2;
    const relativeY = event.clientY - rect.top - rect.height / 2;

    items.forEach((item) => {
      const factor = Number(item.getAttribute('data-parallax')) || 0.06;
      item.style.transform = `translate3d(${relativeX * factor}px, ${relativeY * factor}px, 0)`;
    });
  });

  hero.addEventListener('pointerleave', () => {
    items.forEach((item) => {
      item.style.transform = '';
    });
  });
}

function init() {
  renderWorks();
  renderPricing();
  renderSizes();
  renderCare();
  renderFAQ();
  handleNavigation();
  initModal();
  initReveal();
  initTilt();
  initParallax();
  updateScrollProgress();

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
}

document.addEventListener('DOMContentLoaded', init);
