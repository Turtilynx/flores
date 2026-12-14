/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'verde-bosque': '#243B30',
        'on-verde-bosque': '#FFFDF8',
        'verde-salvia': '#A8B5A0',
        'on-verde-salvia': '#1E352A',
        'crema': '#F7F4EC',
        'on-crema': '#1E352A',
        'beige': '#E8DDCB',
        'on-beige': '#1E352A',
        'blanco-calido': '#FFFDF8',
        'on-blanco-calido': '#1E352A',
        'rosa-empolvado': '#D8B9B0',
        'on-rosa-empolvado': '#281712',
        'primary': '#243B30',
        'on-primary': '#FFFDF8',
        'primary-container': '#CEE9D9',
        'on-primary-container': '#082016',
        'secondary': '#4C6457',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#D9E7D0',
        'on-secondary-container': '#141E10',
        'tertiary': '#715952',
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#FCDBD2',
        'on-tertiary-container': '#281712',
        'surface': '#F7F4EC',
        'surface-container-lowest': '#FFFDF8',
        'surface-container-low': '#F2EFE6',
        'surface-container': '#E8DDCB',
        'surface-container-high': '#DFD4C0',
        'on-surface': '#1E352A',
        'on-surface-variant': '#4C6457',
        'outline': '#7D9688',
        'outline-variant': '#C2C8C2',
        'success': '#2E6F40',
        'on-success': '#FFFFFF',
        'warning': '#8F5A00',
        'on-warning': '#FFFFFF',
        'error': '#BA1A1A',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '80px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'sans-serif'],
        'headline': ['"Playfair Display"', 'sans-serif'],
        'title': ['"Playfair Display"', 'sans-serif'],
        'body': ['"Raleway"', 'sans-serif'],
        'label': ['"Raleway"', 'sans-serif'],
        'mono': ['"Source Code Pro"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '600' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '500' }],
        'title-lg': ['22px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['18px', { lineHeight: '26px', letterSpacing: '0.1px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '28px', letterSpacing: '0.1px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0.1px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.4px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '300ms',
        'surface-exit': '200ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};

if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;

document.addEventListener('DOMContentLoaded', function () {
  (function () {
    // Menú móvil
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.hasAttribute('hidden');
        if (isHidden) {
          mobileMenu.removeAttribute('hidden');
          mobileBtn.setAttribute('aria-expanded', 'true');
        } else {
          mobileMenu.setAttribute('hidden', '');
          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      });
      mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.setAttribute('hidden', '');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Filtros de catálogo
    const filterButtons = document.querySelectorAll('.catalog-filter');
    const catalogCards = document.querySelectorAll('.catalog-card');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', 'false');
          b.className = 'catalog-filter rounded-full border border-outline-variant bg-blanco-calido text-on-surface px-4 py-2 font-label text-label-lg transition-colors duration-state-change hover:bg-beige';
        });
        btn.setAttribute('aria-pressed', 'true');
        btn.className = 'catalog-filter rounded-full bg-verde-bosque text-on-verde-bosque px-4 py-2 font-label text-label-lg transition-colors duration-state-change';

        catalogCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          if (selected === 'todos' || cat === selected) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });
      });
    });

    // Tabs de IA (Asistente público vs Panel privado)
    const aiTabs = document.querySelectorAll('.ai-tab');
    aiTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        aiTabs.forEach((t) => {
          t.setAttribute('aria-selected', 'false');
          t.setAttribute('tabindex', '-1');
          t.className = 'ai-tab inline-flex items-center gap-2 rounded-full text-on-surface-variant px-5 py-2.5 transition-colors duration-state-change hover:text-verde-bosque';
          const panelId = t.getAttribute('aria-controls');
          const panel = document.getElementById(panelId);
          if (panel) panel.setAttribute('hidden', '');
        });
        tab.setAttribute('aria-selected', 'true');
        tab.setAttribute('tabindex', '0');
        tab.className = 'ai-tab inline-flex items-center gap-2 rounded-full bg-blanco-calido text-verde-bosque px-5 py-2.5 shadow-sm transition-colors duration-state-change';
        const activePanel = document.getElementById(tab.getAttribute('aria-controls'));
        if (activePanel) activePanel.removeAttribute('hidden');
      });
    });

    // Chat del Asistente Floral
    const chatForm = document.getElementById('ai-chat-form');
    const chatInput = document.getElementById('ai-chat-input');
    const chatBox = document.getElementById('ai-chat-messages');

    function appendChatMessage(text, fromUser) {
      if (!chatBox) return;
      const wrapper = document.createElement('div');
      wrapper.className = fromUser
        ? 'flex justify-end'
        : 'flex items-start gap-3 max-w-lg';
      if (fromUser) {
        wrapper.innerHTML = `<div class="rounded-lg bg-verde-bosque text-on-verde-bosque px-4 py-3 max-w-md"><p class="font-body text-body-md"></p></div>`;
        wrapper.querySelector('p').textContent = text;
      } else {
        wrapper.innerHTML = `
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            <span class="material-symbols-outlined text-body-md" aria-hidden="true">local_florist</span>
          </span>
          <div class="rounded-lg bg-beige text-on-beige px-4 py-3"><p class="font-body text-body-md"></p></div>
        `;
        wrapper.querySelector('p').textContent = text;
      }
      chatBox.appendChild(wrapper);
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getAssistantReply(query) {
      const q = query.toLowerCase();
      if (q.includes('novia') || q.includes('boda')) {
        return 'Para novias te recomendamos el Ramo Nupcial Jardín de Seda con rosas marfil y eucalipto. Podemos concertar una cita previa en Camas o hablar por WhatsApp al 695 636 349.';
      }
      if (q.includes('temporada') || q.includes('tendencia')) {
        return 'Esta temporada destacan los ranúnculos, las rosas de jardín crema y el olivo andaluz. Aportan frescura natural y gran durabilidad.';
      }
      if (q.includes('vendid') || q.includes('popular')) {
        return 'Nuestras composiciones más solicitadas son el Ramo Brisa de Camas y el Centro Cerámica & Peonías, ambos personalizables según tu presupuesto.';
      }
      return '¡Perfecto! Para esa ocasión te sugerimos nuestro Ramo Brisa de Camas o un Centro Cerámica adaptado a tu presupuesto. Si lo deseas, consúltanos por WhatsApp para prepararlo hoy mismo.';
    }

    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = chatInput.value.trim();
        if (!val) return;
        appendChatMessage(val, true);
        chatInput.value = '';
        setTimeout(() => appendChatMessage(getAssistantReply(val), false), 250);
      });
    }

    document.querySelectorAll('.ai-quick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-prompt') || '';
        appendChatMessage(prompt, true);
        setTimeout(() => appendChatMessage(getAssistantReply(prompt), false), 250);
      });
    });

    // Visor 3D / AR
    const arSelectBtns = document.querySelectorAll('.ar-select-btn');
    const arPreviewImg = document.getElementById('ar-preview-img');
    const arActiveTitle = document.getElementById('ar-active-title');
    const arRotateRange = document.getElementById('ar-rotate-range');
    const arAngleLabel = document.getElementById('ar-angle-label');
    const arStageCard = document.getElementById('ar-stage-card');
    const arRoomToggle = document.getElementById('ar-room-toggle');
    const arRoomBg = document.getElementById('ar-room-bg');
    const arLaunchBtn = document.getElementById('ar-launch-btn');

    arSelectBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        arSelectBtns.forEach((b) => {
          b.className = 'ar-select-btn rounded-lg bg-blanco-calido border border-outline-variant p-4 text-left flex items-center gap-4 hover:bg-beige transition-colors duration-state-change';
        });
        btn.className = 'ar-select-btn rounded-lg bg-blanco-calido border-2 border-verde-bosque p-4 text-left flex items-center gap-4 transition-colors duration-state-change';
        const name = btn.getAttribute('data-ar-name');
        const img = btn.getAttribute('data-ar-img') || btn.querySelector('img')?.getAttribute('src');
        if (arPreviewImg && img) arPreviewImg.setAttribute('src', img);
        if (arActiveTitle && name) arActiveTitle.textContent = 'Visor 3D · ' + name;
      });
    });

    if (arRotateRange && arStageCard && arAngleLabel) {
      arRotateRange.addEventListener('input', () => {
        const deg = arRotateRange.value;
        arAngleLabel.textContent = deg + '°';
        arStageCard.style.transform = `perspective(900px) rotateY(${deg}deg)`;
      });
    }

    if (arRoomToggle && arRoomBg) {
      arRoomToggle.addEventListener('click', () => {
        const isHidden = arRoomBg.hasAttribute('hidden');
        if (isHidden) {
          arRoomBg.removeAttribute('hidden');
          arRoomToggle.textContent = 'Volver a fondo estudio';
        } else {
          arRoomBg.setAttribute('hidden', '');
          arRoomToggle.textContent = 'Cambiar a vista en salón';
        }
      });
    }

    if (arLaunchBtn && arRotateRange && arStageCard && arAngleLabel) {
      arLaunchBtn.addEventListener('click', () => {
        arRotateRange.value = '24';
        arAngleLabel.textContent = '24°';
        arStageCard.style.transform = 'perspective(900px) rotateY(24deg) scale(1.04)';
      });
    }

    // Modal de detalles / opinión
    const modal = document.getElementById('info-modal');
    const modalEyebrow = document.getElementById('modal-eyebrow');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalWa = document.getElementById('modal-wa-link');
    const closeModalBtns = [document.getElementById('modal-close-btn'), document.getElementById('modal-cancel-btn')];

    function openModal(eyebrow, title, body, waText) {
      if (!modal) return;
      if (modalEyebrow) modalEyebrow.textContent = eyebrow;
      if (modalTitle) modalTitle.textContent = title;
      if (modalBody) modalBody.textContent = body;
      if (modalWa) modalWa.href = 'https://wa.me/34695636349?text=' + encodeURIComponent(waText);
      modal.removeAttribute('hidden');
    }

    closeModalBtns.forEach((btn) => {
      if (btn && modal) {
        btn.addEventListener('click', () => modal.setAttribute('hidden', ''));
      }
    });

    document.querySelectorAll('.detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-product') || 'Composición floral';
        const cat = btn.getAttribute('data-category-label') || 'Catálogo';
        const desc = btn.getAttribute('data-desc') || '';
        openModal(cat + ' · Demo editable', name, desc, 'Hola, quisiera más información sobre: ' + name);
      });
    });

    const reviewBtn = document.getElementById('open-review-btn');
    if (reviewBtn) {
      reviewBtn.addEventListener('click', () => {
        openModal(
          'Reseñas · NFC & Web',
          'Déjanos tu opinión',
          'Gracias por valorar nuestro trabajo en El Jardín de Camas. Puedes enviarnos tu reseña directamente tras visitar la tienda mediante NFC o escribiéndonos por WhatsApp.',
          'Hola, me gustaría dejar una opinión sobre mi experiencia en El Jardín de Camas'
        );
      });
    }

    // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');
    if (contactForm && contactFeedback) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactFeedback.removeAttribute('hidden');
        contactForm.reset();
      });
    }
  })();
});