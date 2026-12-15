/* ==========================================================================
   RODNOVERI.CZ - Hlavní skripty
   Mobilní menu, Kolo roku, filtrování a Cookies lišta (EU / ČR opt-in)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initWheelOfYear();
  initFilters();
  initCookieConsent();
});

/* --------------------------------------------------------------------------
   1. MOBILNÍ NAVIGACE
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (!toggleBtn || !mainNav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggleBtn.textContent = isOpen ? 'Zavřít menu' : 'Menu';
  });
}

/* --------------------------------------------------------------------------
   2. KOLO ROKU - Výpočet aktuálního nebo nejbližšího svátku na úvodní stránce
   -------------------------------------------------------------------------- */
function initWheelOfYear() {
  const banner = document.getElementById('wheel-of-year-banner');
  if (!banner) return;

  const holidays = [
    {
      name: 'Velesův den',
      month: 2,
      day: 11,
      dateText: 'kolem 11. února',
      desc: 'Svátek boha Velese, strážce moudrosti, stád, umění, hudby a pouta se světem předků.',
      anchor: 'velesuv-den'
    },
    {
      name: 'Vynášení Morany',
      month: 3,
      day: 20,
      dateText: 'kolem 20. března (jarní rovnodennost)',
      desc: 'Odchod zimy a spánku země, jarní očista domova a radostné přivítání nového života.',
      anchor: 'vynaseni-morany'
    },
    {
      name: 'Jarovítův den',
      month: 4,
      day: 30,
      dateText: 'přelom dubna a května',
      desc: 'Oslava bující jarní síly, odvahy, ochrany úrody a zapalování očistných ohňů.',
      anchor: 'jarovituv-den'
    },
    {
      name: 'Kupadla',
      month: 6,
      day: 21,
      dateText: 'kolem 21. června (letní slunovrat)',
      desc: 'Vrchol sluneční síly a posvátné spojení ohně a vody, čas bylin, věnců a hojnosti.',
      anchor: 'kupadla'
    },
    {
      name: 'Perunův den',
      month: 7,
      day: 20,
      dateText: 'konec července / začátek srpna',
      desc: 'Uctění hromovládného Peruna, prosba o vláhu a ochranu polí před letními bouřemi.',
      anchor: 'perunuv-den'
    },
    {
      name: 'Dožínky',
      month: 8,
      day: 18,
      dateText: 'druhá polovina srpna',
      desc: 'Poděkování Matce Zemi Mokoši a bohům za úrodu, sklizeň obilí a čerstvý chléb.',
      anchor: 'dozinky'
    },
    {
      name: 'Dziady',
      month: 11,
      day: 1,
      dateText: 'přelom října a listopadu',
      desc: 'Podzimní čas ztišení, kdy se stírá hranice mezi světy a s láskou pohostíme duše předků.',
      anchor: 'dziady'
    },
    {
      name: 'Kračun',
      month: 12,
      day: 21,
      dateText: 'kolem 21. prosince (zimní slunovrat)',
      desc: 'Zrození mladého Slunce uprostřed nejdelší noci roku, svátek rodinného krbu a naděje.',
      anchor: 'kracun'
    }
  ];

  const now = new Date();
  const currentYear = now.getFullYear();
  const todayMidnight = new Date(currentYear, now.getMonth(), now.getDate());

  let upcoming = null;
  let isCurrentPeriod = false;

  for (const h of holidays) {
    const hDate = new Date(currentYear, h.month - 1, h.day);
    const diffDays = Math.round((hDate - todayMidnight) / (1000 * 60 * 60 * 24));

    if (diffDays >= -2 && diffDays <= 2) {
      upcoming = h;
      isCurrentPeriod = true;
      break;
    }

    if (diffDays > 2) {
      upcoming = h;
      break;
    }
  }

  // Pokud jsme po Kračunu (konec prosince), další svátek je Velesův den v příštím roce
  if (!upcoming) {
    upcoming = holidays[0];
  }

  const labelEl = banner.querySelector('.holiday-banner-label');
  const titleEl = banner.querySelector('h2');
  const descEl = banner.querySelector('p');
  const linkEl = banner.querySelector('a');

  if (labelEl) {
    labelEl.textContent = isCurrentPeriod
      ? `Právě nastává čas svátku • ${upcoming.dateText}`
      : `Kolo roku se otáčí • Blíží se svátek (${upcoming.dateText})`;
  }
  if (titleEl) {
    titleEl.textContent = upcoming.name;
  }
  if (descEl) {
    descEl.textContent = upcoming.desc;
  }
  if (linkEl) {
    linkEl.href = `kolo-roku.html#${upcoming.anchor}`;
  }
}

/* --------------------------------------------------------------------------
   3. FILTROVÁNÍ MODLITEB A ČLÁNKŮ
   -------------------------------------------------------------------------- */
function initFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');

  if (!filterButtons.length || !filterItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      filterItems.forEach((item) => {
        const categories = item.getAttribute('data-category').split(' ');
        if (selected === 'all' || categories.includes(selected)) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. COOKIES LIŠTA (Souhlas dle legislativy EU / GDPR a zákona ČR)
   -------------------------------------------------------------------------- */
const COOKIE_STORAGE_KEY = 'rodnoveri_cookie_consent_v1';

function initCookieConsent() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const btnAcceptAll = document.getElementById('cookie-accept-all');
  const btnRejectAll = document.getElementById('cookie-reject-all');
  const btnToggleSettings = document.getElementById('cookie-toggle-settings');
  const btnSaveCustom = document.getElementById('cookie-save-custom');
  const detailsBox = document.getElementById('cookie-details');
  const analyticsCheckbox = document.getElementById('cookie-analytics');
  const openTriggers = document.querySelectorAll('.cookie-settings-trigger');

  const savedConsent = getStoredConsent();

  if (!savedConsent) {
    banner.classList.add('visible');
  } else {
    applyConsent(savedConsent);
    if (analyticsCheckbox) {
      analyticsCheckbox.checked = Boolean(savedConsent.analytics);
    }
  }

  // Otevření nastavení z patičky kdykoli později
  openTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const current = getStoredConsent();
      if (analyticsCheckbox) {
        analyticsCheckbox.checked = current ? Boolean(current.analytics) : false;
      }
      banner.classList.add('visible');
    });
  });

  // Rozbalení/sbalení podrobností
  if (btnToggleSettings && detailsBox) {
    btnToggleSettings.addEventListener('click', () => {
      const isOpen = detailsBox.classList.toggle('open');
      btnToggleSettings.textContent = isOpen ? 'Skrýt nastavení' : 'Podrobné nastavení';
    });
  }

  // Přijmout vše
  if (btnAcceptAll) {
    btnAcceptAll.addEventListener('click', () => {
      saveAndApply({ necessary: true, analytics: true });
      banner.classList.remove('visible');
    });
  }

  // Odmítnout vše (pouze nezbytné technické)
  if (btnRejectAll) {
    btnRejectAll.addEventListener('click', () => {
      saveAndApply({ necessary: true, analytics: false });
      banner.classList.remove('visible');
    });
  }

  // Uložit vlastní volbu
  if (btnSaveCustom) {
    btnSaveCustom.addEventListener('click', () => {
      const analyticsAllowed = analyticsCheckbox ? analyticsCheckbox.checked : false;
      saveAndApply({ necessary: true, analytics: analyticsAllowed });
      banner.classList.remove('visible');
    });
  }
}

function getStoredConsent() {
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveAndApply(preferences) {
  const payload = {
    necessary: true,
    analytics: Boolean(preferences.analytics),
    timestamp: new Date().toISOString()
  };

  try {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    // Záložní uložení do technického cookie, pokud by bylo localStorage blokováno
    document.cookie = `${COOKIE_STORAGE_KEY}=${encodeURIComponent(JSON.stringify(payload))}; path=/; max-age=15552000; SameSite=Lax`;
  }

  applyConsent(payload);
}

function applyConsent(consent) {
  if (consent && consent.analytics) {
    // Místo pro aktivaci analytických měřicích skriptů (např. Google Analytics / Plausible)
    // Spustí se výhradně po explicitním souhlasu uživatele.
    window.rodnoveriAnalyticsEnabled = true;
  } else {
    window.rodnoveriAnalyticsEnabled = false;
  }
}
