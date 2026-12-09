/* Kölan — kolan.world */
(() => {
  'use strict';

  const CONTACT_EMAIL = 'hello@kolan.world';

  /* ---------- Product range ----------
     Product details come from each product's page on kolan.co.in.
     benefits: [title, text] pairs · useOn: where it works · freeFrom: what it leaves out
     specs: [label, value] rows (pack sizes are added automatically). */
  const HARSH = ['Phosphates', 'Ammonia', 'Chlorine', 'Bleach'];

  const PRODUCTS = [
    {
      id: 'no-rinse-floor', image: 'no-rinse-floor', name: 'No Rinse Floor Cleaner', category: 'home', label: 'Home care', accent: '#c74377',
      short: 'Streak-free shine without the rinse.',
      description: 'An eco-friendly floor cleaner powered by a proprietary multi-enzyme formula. It breaks down tough stains, dirt and organic matter, then leaves a streak-free, shiny finish — just mop and let it dry. Gentle enough for daily use in homes with babies, pets and people with sensitivities.',
      benefits: [
        ['No rinsing required', 'Mop and let it dry. It saves time and effort.'],
        ['Cleans and disinfects', 'Tackles dirt, stains and organic matter, and eliminates germs, bacteria and viruses.'],
        ['Works on most floors', 'From tiles and hardwood to marble, granite and stone.'],
        ['Safe for families', 'Non-toxic, non-flammable, non-caustic and non-corrosive.'],
        ['Eco-friendly and biodegradable', 'Made without phosphates, ammonia, chlorine or bleach.']
      ],
      useOn: ['Tiles', 'Hardwood', 'Grout', 'Marble', 'Granite', 'Laminate', 'Stone', 'Mosaic', 'Linoleum'],
      freeFrom: HARSH,
      specs: [['Formula', 'Proprietary multi-enzyme blend (proteases, amylases, lipases, cellulases)'], ['Form', 'Liquid'], ['Scent', 'Natural and refreshing'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'no-streak-glass', image: 'no-streak-glass', name: 'No Streak Glass Cleaner', category: 'home', label: 'Home care', accent: '#368356',
      short: 'Sparkling shine without harsh chemicals.',
      description: 'A non-toxic cleaner for spotless, streak-free results on glass and hard surfaces. Its plant-based, multi-enzyme formula breaks down dirt, grime and bacteria, leaving surfaces clean, shiny and hygienic — with no chemical smell or residue.',
      benefits: [
        ['Streak-free shine', 'Spotless results on glass, mirrors and other hard surfaces.'],
        ['Kills germs and bacteria', 'Disinfects as it cleans, for a hygienic shine.'],
        ['Multi-surface', 'Safe on glass, wood, stainless steel, metal, plastic and laminates.'],
        ['Odour-free and gentle', 'Leaves no chemical smell or residue behind.'],
        ['Family-safe', 'Non-toxic and safe around babies, pets and food-preparation areas.']
      ],
      useOn: ['Glass', 'Mirrors', 'Windows', 'Stainless steel', 'Wood', 'Metal', 'Plastic', 'Laminates'],
      freeFrom: HARSH,
      specs: [['Formula', 'Proprietary multi-enzyme blend (proteases, amylases, lipases, cellulases)'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'all-purpose', image: 'all-purpose', name: 'All Purpose Surface Spray', category: 'home', label: 'Home care', accent: '#dd7645',
      short: 'Biodegradable and made for every surface.',
      description: 'A versatile, eco-friendly cleaner for surfaces all around the home. Its proprietary multi-enzyme formula lifts grease, grime and tough stains without harsh chemicals, and neutralises odours as it cleans.',
      benefits: [
        ['Multi-surface cleaning', 'Countertops, tiles, appliances, windows and more.'],
        ['Cuts through grease', 'Breaks down grease, oils and grime without scrubbing.'],
        ['Disinfects and deodorises', 'Eliminates germs, bacteria and viruses while neutralising odours.'],
        ['Family-safe', 'Non-toxic and non-flammable — for homes with babies, pets and allergy-prone people.'],
        ['Biodegradable', 'Made with biodegradable ingredients for safe disposal.']
      ],
      useOn: ['Kitchen countertops', 'Bathroom surfaces', 'Tiles', 'Appliances', 'Windows'],
      freeFrom: HARSH,
      specs: [['Formula', 'Proprietary multi-enzyme blend (proteases, amylases, lipases, cellulases)'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'kitchen', image: 'kitchen', name: 'Kitchen Cleaner', category: 'home', label: 'Home care', accent: '#c8372d',
      short: 'An eco-friendly formula for hygienic kitchens.',
      description: 'Made for modern kitchens, this multi-enzyme cleaner breaks down tough grease, oils and food residue while killing harmful germs. It’s non-toxic and safe for food-handling areas, and it neutralises odours at the source instead of masking them.',
      benefits: [
        ['Removes grease and grime', 'Dissolves oil stains, grease and watermarks.'],
        ['Disinfects as it cleans', 'Eliminates harmful bacteria, viruses and other pathogens.'],
        ['Food-safe formula', 'Gentle on food-preparation areas, with no toxic residue.'],
        ['Neutralises odours', 'Tackles kitchen smells at the source.'],
        ['Plant-based and biodegradable', 'Non-toxic, non-flammable and free from harsh chemicals.']
      ],
      useOn: ['Countertops', 'Hobs', 'Stainless steel', 'Kitchen appliances', 'Food-handling areas'],
      freeFrom: HARSH,
      specs: [['Formula', 'Proprietary multi-enzyme blend (proteases, amylases, lipases, cellulases)'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'bathroom', image: 'bathroom', name: 'Bathroom Cleaner', category: 'home', label: 'Home care', accent: '#347aaa',
      short: 'Tough on stains, mould and mildew.',
      description: 'An enzyme-based cleaner for tough bathroom stains, mould and mildew — without ammonia or bleach. Powerful on grime yet gentle on tiles, glass and metal, it leaves a hygienic, sparkling bathroom with a fresh scent.',
      benefits: [
        ['Tough on stains', 'Removes grime, mould, mildew and germs.'],
        ['Gentle on surfaces', 'Safe on tiles, glass, taps and metal fittings.'],
        ['Antibacterial', 'For a hygienic, sparkling bathroom.'],
        ['Family-safe', 'Non-toxic and non-corrosive — ideal for homes with babies and pets.'],
        ['Eco-friendly', 'Biodegradable and phosphate-free.']
      ],
      useOn: ['Sinks', 'Showers', 'Bathtubs', 'Tiles', 'Floors', 'Drains', 'Glass', 'Taps'],
      freeFrom: HARSH,
      specs: [['Formula', 'Enzyme-based, non-toxic formula'], ['Form', 'Liquid'], ['Scent', 'Fresh and invigorating'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'toilet', image: 'toilet', name: 'Toilet Stain & Odour Remover', category: 'home', label: 'Home care', accent: '#745497',
      short: 'Non-toxic cleaning for a healthier home.',
      description: 'An enzyme-based toilet cleaner for tough stains and odours caused by mould, mildew, bacteria and other organic matter. Its multi-enzyme blend breaks down grime without harsh chemicals, and the non-corrosive formula is safe for every toilet surface, your plumbing and septic tanks.',
      benefits: [
        ['Removes stains and odours', 'Neutralises smells at the source — no synthetic fragrance or masking agents.'],
        ['Multi-enzyme formula', 'Breaks down bacteria, grime and organic matter for a hygienic clean.'],
        ['Safe for plumbing', 'Non-corrosive and non-flammable; safe for pipes and septic tanks.'],
        ['Easy daily cleaning', 'Soap-free and rinse-free.'],
        ['Family-safe', 'Non-toxic, vegetarian and 100% biodegradable.']
      ],
      useOn: ['Toilet bowls', 'Urinals', 'Ceramic', 'Porcelain'],
      freeFrom: [...HARSH, 'Synthetic fragrances'],
      specs: [['Formula', 'Organic multi-enzyme blend'], ['Form', 'Spray'], ['Scent', 'Natural and fresh'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'leather', image: 'leather', name: 'Leather & Upholstery Cleaner', category: 'specialist', label: 'Specialist care', accent: '#ab7755',
      short: 'Restore, protect and clean safely.',
      description: 'A safe, non-toxic way to clean, condition and protect leather and fabric at home or in the car. The plant-based, biodegradable formula lifts dirt, stains and odours while keeping the natural look and feel of your leather and fabrics.',
      benefits: [
        ['Cleans, conditions, restores', 'Keeps leather and fabric looking and feeling natural.'],
        ['Tough stain removal', 'Lifts ink, food stains, drink spills and pet accidents.'],
        ['Neutralises odours', 'Removes unpleasant smells at the source.'],
        ['Gentle formula', 'No bleach, phosphates or abrasives.'],
        ['Family-safe', 'Non-toxic and plant-based — safe around babies and pets.']
      ],
      useOn: ['Leather', 'Sofas & upholstery', 'Car interiors', 'Curtains', 'Carpets', 'Bags', 'Shoes', 'Belts'],
      freeFrom: [...HARSH, 'Abrasives'],
      specs: [['Formula', 'Proprietary plant-based cleaning solution'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'laundry', image: 'laundry', name: 'Laundry Eco-Wash', category: 'specialist', label: 'Specialist care', accent: '#2f3fbf',
      short: 'Eco-conscious care for all fabrics.',
      description: 'A biodegradable, plant-based detergent with a proprietary multi-enzyme formula. It removes tough stains, dirt and odours while staying gentle on every fabric, and its soap-free, pH-neutral composition helps protect colours from fading.',
      benefits: [
        ['Effective stain removal', 'Natural enzymes lift dirt, grease and tough stains.'],
        ['Gentle on every fabric', 'Natural and synthetic fabrics alike.'],
        ['Colour-safe', 'Soap-free and pH-neutral to protect fabrics and colours.'],
        ['Hypoallergenic', 'Non-toxic and gentle on babies, pets and sensitive skin.'],
        ['Machine and hand wash', 'Works just as well either way.']
      ],
      useOnLabel: 'Suitable for',
      useOn: ['Cotton', 'Silk', 'Wool', 'Polyester', 'Nylon', 'Denim'],
      freeFrom: [...HARSH, 'Synthetic fragrances'],
      specs: [['Formula', 'Proprietary plant-based multi-enzyme blend'], ['Washing', 'Machine and hand wash'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'pet-soft', image: 'pet-soft', name: 'Pet Cleaner — Soft Surfaces', category: 'pet', label: 'Pet care', accent: '#52a6a3',
      short: 'Gentle cleaning for soft surfaces.',
      description: 'A plant-based, biodegradable cleaner for tough pet stains and odours on upholstery, rugs, carpets and bedding. Its organic multi-enzyme formula breaks down urine, faeces and vomit and neutralises odours at the source — gentle on fabrics, with no rinsing needed.',
      benefits: [
        ['Breaks down pet messes', 'Urine, faeces and vomit on fabrics and soft furnishings.'],
        ['Odours gone at the source', 'Neutralises smells instead of masking them.'],
        ['Rinse-free, fragrance-free', 'No rinsing and no chemical scent — just a clean, fresh finish.'],
        ['Gentle on fabrics', 'pH-neutral and soap-free to protect delicate upholstery.'],
        ['Pet-safe', 'Non-toxic and biodegradable — safe around pets and babies.']
      ],
      useOn: ['Upholstery', 'Rugs', 'Carpets', 'Curtains', 'Pet bedding'],
      freeFrom: [...HARSH, 'Synthetic fragrances'],
      specs: [['Formula', 'Plant-based, proprietary multi-enzyme formula'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'pet-hard', image: 'pet-hard', name: 'Pet Cleaner — Hard Surfaces', category: 'pet', label: 'Pet care', accent: '#347768',
      short: 'A non-toxic solution for pet messes.',
      description: 'A plant-based, non-toxic cleaner for pet stains and odours on water-safe hard surfaces. Its proprietary multi-enzyme formula tackles urine, vomit and faeces, neutralises odours at the source and disinfects as it cleans.',
      benefits: [
        ['Tough on pet stains', 'Removes urine, vomit and faeces without damaging surfaces.'],
        ['Neutralises odours', 'Removes smells at the source, so none linger.'],
        ['Disinfects surfaces', 'Eliminates germs, viruses and bacteria.'],
        ['No rinse, no fragrance', 'Simple to use, with no chemical smell left behind.'],
        ['Pet-safe', 'Non-toxic, non-abrasive and biodegradable.']
      ],
      useOn: ['Tiles', 'Marble', 'Granite', 'Wood', 'Laminates', 'Stainless steel', 'Plastic', 'Kennels & crates'],
      freeFrom: ['Alcohol', 'Parabens', 'Bleach', 'Synthetic fragrances'],
      specs: [['Formula', 'Plant-based, proprietary multi-enzyme formula'], ['Shelf life', '2 years']],
      packs: '700 ml · 5 L'
    },
    {
      id: 'pet-wipes', image: 'pet-wipes', name: 'Kölan Pet Wipes', category: 'pet', label: 'Pet care', accent: '#039a9f', wide: true,
      short: 'Gentle grooming for dogs, cats and other pets.',
      description: 'Eco-friendly grooming wipes made from 100% natural viscose fibre, for your pet’s eyes, nose, paws, coat and private areas. The alcohol-free, paraben-free, pH-balanced formula soothes skin, eases itching and irritation, and keeps your pet fresh while helping keep dirt and bacteria out of your home.',
      benefits: [
        ['Gentle grooming', 'Cleans and nourishes skin while reducing irritation.'],
        ['Fragrance-free', 'Made with sensitive pets in mind.'],
        ['Vet recommended', 'Helps protect against fleas and ticks.'],
        ['Head-to-tail clean', 'Eyes, nose, paws, coat and private areas.'],
        ['Biodegradable', 'Natural viscose fibre in recyclable packaging.']
      ],
      useOnLabel: 'Made for',
      useOn: ['Dogs', 'Cats', 'Rabbits', 'Small pets'],
      freeFrom: ['Alcohol', 'Parabens', 'Fragrance'],
      specs: [['Material', '100% natural viscose fibre'], ['Formula', 'pH-balanced'], ['Packaging', 'Eco-friendly, recyclable'], ['Shelf life', '2 years']],
      packs: 'Pack of 60 wipes'
    }
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Elements ---------- */
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = [...document.querySelectorAll('.site-nav a[data-route]')];
  const views = [...document.querySelectorAll('.view[data-view]')];
  const ROUTES = views.map((v) => v.dataset.view);
  const HOME = 'step-into-kolan';
  const ALIASES = { '': HOME, start: HOME, 'four-legged': '4-legged-family', connect: 'lets-connect' };

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile navigation ---------- */
  function setNav(open) {
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', () => setNav(!header.classList.contains('nav-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      setNav(false);
      navToggle.focus();
    }
  });
  window.matchMedia('(min-width: 1061px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });

  /* ---------- Header shadow on scroll ---------- */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Tabs (hash routing) ---------- */
  function routeFromHash() {
    const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (ROUTES.includes(raw)) return raw;
    return ALIASES[raw] || HOME;
  }

  function showView(route, moveFocus) {
    let active;
    views.forEach((view) => {
      const on = view.dataset.view === route;
      view.hidden = !on;
      if (on) active = view;
    });
    navLinks.forEach((a) => {
      if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = active.dataset.title || 'Kölan';
    setNav(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (moveFocus) {
      const heading = active.querySelector('h1');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', () => showView(routeFromHash(), true));
  showView(routeFromHash(), false);

  // The skip link should jump to content without switching tabs.
  document.querySelector('.skip-link').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('main').focus();
  });

  /* ---------- Reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    : null;

  function observeReveals(root) {
    root.querySelectorAll('.reveal:not(.in)').forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty('--d', Math.min(i * 0.08, 0.48) + 's');
      if (io) io.observe(el);
      else el.classList.add('in');
    });
  }

  /* ---------- Product cards ---------- */
  function productCard(p, i) {
    return `
      <article class="product" style="--c:${p.accent};--i:${i}">
        <div class="product-stage">
          <span class="product-label">${esc(p.label)}</span>
          <img src="/qatar/assets/products/${p.image}.webp" alt="Kölan ${esc(p.name)}" loading="lazy"${p.wide ? ' class="is-wide"' : ''}>
        </div>
        <div class="product-body">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.short)}</p>
          <div class="product-foot">
            <span class="size">${esc(p.packs)}</span>
            <button type="button" class="details" data-product="${p.id}">Details<span class="visually-hidden"> about ${esc(p.name)}</span> <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </article>`;
  }

  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('result-count');
  const search = document.getElementById('product-search');
  const chips = [...document.querySelectorAll('.chip[data-filter]')];
  let filter = 'all';

  function renderCollection() {
    const q = search.value.trim().toLowerCase();
    // Pet care lives on the 4-Legged Family tab, so it's left out here.
    const found = PRODUCTS.filter((p) =>
      p.category !== 'pet' &&
      (filter === 'all' || p.category === filter) &&
      [p.name, p.short, p.description, p.label, ...p.useOn].join(' ').toLowerCase().includes(q)
    );
    grid.innerHTML = found.length
      ? found.map(productCard).join('')
      : '<p class="no-results">Nothing matches that search. Try another word or category.</p>';
    countEl.textContent = `${found.length} product${found.length === 1 ? '' : 's'}`;
  }

  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    renderCollection();
  }));
  search.addEventListener('input', renderCollection);
  renderCollection();

  document.getElementById('pet-grid').innerHTML = PRODUCTS.filter((p) => p.category === 'pet').map(productCard).join('');

  /* ---------- Product details dialog ---------- */
  const modal = document.getElementById('product-modal');
  const modalBody = document.getElementById('modal-body');
  let lastTrigger = null;

  function openProduct(id, trigger) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    lastTrigger = trigger;
    const tags = (items) => items.map((t) => `<li>${esc(t)}</li>`).join('');
    const specs = [...p.specs.slice(0, -1), ['Pack sizes', p.packs], ...p.specs.slice(-1)];
    modalBody.innerHTML = `
      <button class="modal-close" type="button" aria-label="Close">×</button>
      <div class="modal-grid" style="--c:${p.accent}">
        <div class="modal-media">
          <div class="modal-image"><img src="/qatar/assets/products/${p.image}.webp" alt="Kölan ${esc(p.name)}"${p.wide ? ' class="is-wide"' : ''}></div>
        </div>
        <div class="modal-content">
          <p class="modal-kicker">${esc(p.label)}</p>
          <h2 id="modal-title">${esc(p.name)}</h2>
          <p class="modal-tagline">${esc(p.short)}</p>
          <p class="modal-desc">${esc(p.description)}</p>
          <p class="modal-packs"><span class="size">${esc(p.packs)}</span></p>

          <section class="modal-section" aria-labelledby="md-benefits">
            <h3 id="md-benefits">Why you’ll love it</h3>
            <ul class="modal-benefits">
              ${p.benefits.map(([title, text]) => `<li><strong>${esc(title)}</strong> ${esc(text)}</li>`).join('')}
            </ul>
          </section>

          <section class="modal-section" aria-labelledby="md-use">
            <h3 id="md-use">${esc(p.useOnLabel || 'Use it on')}</h3>
            <ul class="tag-list">${tags(p.useOn)}</ul>
          </section>

          <section class="modal-section" aria-labelledby="md-free">
            <h3 id="md-free">Free from</h3>
            <ul class="tag-list tag-list--free">${tags(p.freeFrom)}</ul>
          </section>

          <section class="modal-section" aria-labelledby="md-specs">
            <h3 id="md-specs">Specifications</h3>
            <dl class="spec-table">
              ${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
            </dl>
          </section>

          <button class="btn btn-solid" type="button" data-enquire="${p.id}">Enquire about this product <span class="arrow" aria-hidden="true">→</span></button>
          <p class="modal-note">Always follow the directions and safety information on the product label.</p>
        </div>
      </div>`;
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    modal.scrollTop = 0;
  }

  function closeProduct() {
    if (modal.open) modal.close();
  }

  modal.addEventListener('close', () => {
    if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.modal-close')) closeProduct();
  });

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contact-form');
  const topic = document.getElementById('cf-topic');
  const message = document.getElementById('cf-message');
  const status = form.querySelector('.form-status');

  function prefill(topicValue, text) {
    topic.value = topicValue;
    if (text && (!message.value.trim() || message.dataset.prefilled === 'true')) {
      message.value = text;
      message.dataset.prefilled = 'true';
    }
  }
  message.addEventListener('input', () => { message.dataset.prefilled = 'false'; });

  document.addEventListener('click', (e) => {
    const details = e.target.closest('[data-product]');
    if (details) { openProduct(details.dataset.product, details); return; }

    const enquire = e.target.closest('[data-enquire]');
    if (enquire) {
      const p = PRODUCTS.find((x) => x.id === enquire.dataset.enquire);
      if (p) {
        prefill(p.category === 'pet' ? 'pets' : 'collection', `Hi Kölan team, I’d like to know more about the ${p.name}.`);
        lastTrigger = null;
        closeProduct();
        location.hash = 'lets-connect';
      }
      return;
    }

    const topicLink = e.target.closest('[data-topic]');
    if (topicLink) prefill(topicLink.dataset.topic);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.classList.remove('is-error');
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.textContent = 'Please add your name, a valid email and a message.';
      status.classList.add('is-error');
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const subject = `Website enquiry: ${topic.options[topic.selectedIndex].text}`;
    const body = `${String(data.get('message')).trim()}\n\n${name}\n${String(data.get('email')).trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Thanks, ${name.split(' ')[0]}! Your email app should open with the message ready to send.`;
  });

  observeReveals(document);
})();
