// ─────────────────────────────────────────────
//  MAIN SCRIPT — Navigation, search, listings, modal, inquiry
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Copyright year ──
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });


  // ── Scroll header shadow ──
  const header = document.getElementById('siteHeader');

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle(
        'scrolled',
        window.scrollY > 40
      );
    }, { passive: true });
  }


  // ── Mobile hamburger ──
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {

    hamburger.addEventListener('click', () => {

      const open = !mobileNav.hidden;

      mobileNav.hidden = open;

      hamburger.classList.toggle('open', !open);

      hamburger.setAttribute(
        'aria-expanded',
        String(!open)
      );

    });

  }


  // Close the mobile menu after a link is tapped
  mobileNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.hidden = true;
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });


  // ── Homepage search form ──
  const searchForm = document.getElementById('searchForm');

  if (searchForm) {

    searchForm.addEventListener('submit', (e) => {

      e.preventDefault();

      const fd = new FormData(searchForm);

      const params = new URLSearchParams();

      ['purpose', 'type', 'budget'].forEach(k => {

        const v = fd.get(k);

        if (v) {
          params.set(k, v);
        }

      });

      window.location.href =
        'properties.html' +
        (params.toString() ? '?' + params.toString() : '');

    });

  }


  // ── Build a property card HTML ──
  function buildCard(p) {

    const specs = [];

    if (p.area) {
      specs.push(
        `<span class="spec">&#9638; ${p.area}</span>`
      );
    }

    if (p.bedrooms) {
      specs.push(
        `<span class="spec">&#127968; ${p.bedrooms} Bed</span>`
      );
    }

    if (p.bathrooms) {
      specs.push(
        `<span class="spec">&#128704; ${p.bathrooms} Bath</span>`
      );
    }

    return `
      <article
        class="property-card"
        data-id="${p.id}"
        tabindex="0"
        role="button"
        aria-label="View details for ${p.title}">

        <div class="property-card-img">

          <img
            src="${p.image}"
            alt="${p.title}"
            loading="lazy"
            width="400"
            height="192"
            onerror="this.onerror=null;this.src='images/placeholder.jpg'">

          <div class="property-badges">

            <span class="badge badge-${p.status}">
              ${p.status === 'sale' ? 'Sale' : 'Rent'}
            </span>

            ${
              p.isSample
                ? '<span class="badge badge-sample">Sample</span>'
                : ''
            }

          </div>

        </div>


        <div class="property-card-body">

          <h3>${p.title}</h3>

          <p class="property-location">
            &#128205; ${p.location}
          </p>

          <p class="property-price">
            ${p.price}
          </p>

          <div class="property-specs">
            ${specs.join('')}
          </div>

          <button
            class="btn btn-gold view-btn"
            data-id="${p.id}">
            View Details &#8594;
          </button>

        </div>

      </article>
    `;
  }


  // ── Featured grid (homepage) ──
  const featuredGrid =
    document.getElementById('featuredGrid');

  if (
    featuredGrid &&
    typeof PROPERTIES !== 'undefined'
  ) {

    featuredGrid.innerHTML =
      PROPERTIES
        .slice(0, 4)
        .map(buildCard)
        .join('');

  }


  // ── Properties page grid ──
  const propertiesGrid =
    document.getElementById('propertiesGrid');

  const noResults =
    document.getElementById('noResults');


  function renderGrid(list) {

    if (!propertiesGrid) return;

    if (list.length === 0) {

      propertiesGrid.innerHTML = '';

      if (noResults) {
        noResults.hidden = false;
      }

    } else {

      propertiesGrid.innerHTML =
        list.map(buildCard).join('');

      if (noResults) {
        noResults.hidden = true;
      }

    }

    attachCardListeners();

  }


  // Turns "₹45,00,000", "₹45 Lakh" or "₹1.2 Crore" into a plain number
  function priceNumber(text) {
    const t = String(text).toLowerCase().replace(/,/g, '');
    const n = parseFloat((t.match(/\d+(\.\d+)?/) || [])[0]);
    if (/crore|\bcr\b|\dcr\b/.test(t)) return n * 10000000;
    if (/lakh|lac|\dl\b/.test(t)) return n * 100000;
    return n;
  }

  // Budget ranges: [listing status, test]
  const BUDGETS = {
    'under-10l': ['sale', n => n < 1000000],
    '10l-25l':   ['sale', n => n >= 1000000 && n <= 2500000],
    '25l-50l':   ['sale', n => n >= 2500000 && n <= 5000000],
    '50l-1cr':   ['sale', n => n >= 5000000 && n <= 10000000],
    'above-1cr': ['sale', n => n > 10000000],
    'under-10k': ['rent', n => n < 10000],
    '10k-20k':   ['rent', n => n >= 10000 && n <= 20000],
    'above-20k': ['rent', n => n > 20000]
  };


  function getFiltered() {

    const purpose =
      document.getElementById('f-purpose')?.value || '';

    const type =
      document.getElementById('f-type')?.value || '';

    const budget =
      document.getElementById('f-budget')?.value || '';

    return PROPERTIES.filter(p => {

      if (BUDGETS[budget]) {
        const [status, fits] = BUDGETS[budget];
        if (p.status !== status || !fits(priceNumber(p.price))) {
          return false;
        }
      }

      if (
        purpose &&
        p.status !== purpose
      ) {
        return false;
      }

      if (
        type &&
        p.type !== type
      ) {
        return false;
      }

      return true;

    });

  }


  if (
    propertiesGrid &&
    typeof PROPERTIES !== 'undefined'
  ) {

    const params =
      new URLSearchParams(window.location.search);

    const pPurpose =
      params.get('purpose');

    const pType =
      params.get('type');


    if (pPurpose) {

      const el =
        document.getElementById('f-purpose');

      if (el) {
        el.value = pPurpose;
      }

    }


    if (pType) {

      const el =
        document.getElementById('f-type');

      if (el) {
        el.value = pType;
      }

    }


    const pBudget = params.get('budget');
    const budgetEl = document.getElementById('f-budget');

    if (pBudget && budgetEl) {
      budgetEl.value = pBudget;
    }


    renderGrid(getFiltered());


    document
      .getElementById('applyFilters')
      ?.addEventListener(
        'click',
        () => renderGrid(getFiltered())
      );


    document
      .getElementById('clearFilters')
      ?.addEventListener(
        'click',
        () => {

          [
            'f-purpose',
            'f-type',
            'f-budget'
          ].forEach(id => {

            const el =
              document.getElementById(id);

            if (el) {
              el.value = '';
            }

          });

          renderGrid(PROPERTIES);

        }
      );

  }


  // ── Modal ──
  const modalOverlay =
    document.getElementById('modalOverlay');

  const modalClose =
    document.getElementById('modalClose');


  function openModal(id) {

    const p =
      PROPERTIES.find(x => x.id === id);

    if (!p || !modalOverlay) return;


    document.getElementById('modalImg').src =
      p.image;

    document.getElementById('modalImg').alt =
      p.title;


    document.getElementById('modalTitle').textContent =
      p.title;


    document.getElementById('modalLocation').textContent =
      '📍 ' + p.location;


    document.getElementById('modalPrice').textContent =
      p.price;


    document.getElementById('modalDesc').textContent =
      p.description || '';


    const badges =
      `<span class="badge badge-${p.status}">
        ${p.status === 'sale' ? 'Sale' : 'Rent'}
      </span>
      ${
        p.isSample
          ? '<span class="badge badge-sample">Sample</span>'
          : ''
      }`;


    document.getElementById('modalBadges').innerHTML =
      badges;


    const specs = [];


    if (p.area) {
      specs.push('📐 ' + p.area);
    }

    if (p.bedrooms) {
      specs.push(
        '🛏 ' + p.bedrooms + ' Bedrooms'
      );
    }

    if (p.bathrooms) {
      specs.push(
        '🚿 ' + p.bathrooms + ' Bathrooms'
      );
    }


    document.getElementById('modalSpecs').innerHTML =
      specs
        .map(s => `<span>${s}</span>`)
        .join('');


    modalOverlay.hidden = false;

    document.body.style.overflow = 'hidden';

  }


  function closeModal() {

    if (modalOverlay) {
      modalOverlay.hidden = true;
    }

    document.body.style.overflow = '';

  }


  if (modalClose) {
    modalClose.addEventListener(
      'click',
      closeModal
    );
  }


  if (modalOverlay) {

    modalOverlay.addEventListener(
      'click',
      (e) => {

        if (e.target === modalOverlay) {
          closeModal();
        }

      }
    );

  }


  document.addEventListener(
    'keydown',
    (e) => {

      if (e.key === 'Escape') {
        closeModal();
      }

    }
  );


  function attachCardListeners() {

    document
      .querySelectorAll(
        '.view-btn, .property-card'
      )
      .forEach(el => {

        el.addEventListener(
          'click',
          (e) => {

            const id =
              el.dataset.id ||
              el.closest('[data-id]')?.dataset.id;

            if (id) {

              e.stopPropagation();

              openModal(id);

            }

          }
        );


        el.addEventListener(
          'keydown',
          (e) => {

            if (
              e.key === 'Enter' ||
              e.key === ' '
            ) {

              const id =
                el.dataset.id;

              if (id) {
                openModal(id);
              }

            }

          }
        );

      });

  }


  // Properties page already did this inside renderGrid()
  if (!propertiesGrid) attachCardListeners();


  // ─────────────────────────────────────────────
  // INQUIRY FORM → WHATSAPP
  // ─────────────────────────────────────────────

  const inquiryForm =
    document.getElementById('inquiryForm');


  if (inquiryForm) {

    inquiryForm.addEventListener(
      'submit',
      (e) => {

        e.preventDefault();

        let valid = true;


        const name =
          document.getElementById('inq-name');

        const phone =
          document.getElementById('inq-phone');

        const errName =
          document.getElementById('err-name');

        const errPhone =
          document.getElementById('err-phone');


        errName.textContent = '';
        errPhone.textContent = '';


        // Name validation
        if (!name.value.trim()) {

          errName.textContent =
            'Please enter your name.';

          valid = false;

        }


        // Phone validation
        if (
          !phone.value.trim() ||
          !/^[6-9]\d{9}$/.test(
            phone.value.trim()
          )
        ) {

          errPhone.textContent =
            'Please enter a valid 10-digit Indian mobile number.';

          valid = false;

        }


        if (!valid) return;


        const interest =
          document.getElementById(
            'inq-interest'
          ).value;


        const budget =
          document.getElementById(
            'inq-budget'
          ).value;


        const message =
          document.getElementById(
            'inq-message'
          ).value;


        const interestMap = {

          buy: 'Buying a Property',

          sell: 'Selling a Property',

          rent: 'Renting a Property',

          tenant: 'Finding a Tenant',

          construction:
            'Construction on Demand'

        };


        let text =
          `Hello PS Properties & Construction,\n\n` +
          `I would like to inquire about your services.\n\n`;


        text +=
          `Name: ${name.value.trim()}\n` +
          `Phone: ${phone.value.trim()}\n`;


        if (interest) {

          text +=
            `Interested in: ${
              interestMap[interest] ||
              interest
            }\n`;

        }


        if (budget) {

          text +=
            `Budget: ${budget}\n`;

        }


        if (message) {

          text +=
            `\nDetails: ${message}`;

        }


        text +=
          `\n\nPlease get in touch with me. Thank you.`;


        // NEW WHATSAPP NUMBER
        const waUrl =
          `https://wa.me/919520955695?text=${encodeURIComponent(text)}`;


        window.open(
          waUrl,
          '_blank'
        );

      }
    );

  }

});