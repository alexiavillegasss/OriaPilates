/**
 * ORIA STUDIO PILATES & COFFEE SHOP - JAVASCRIPT
 * Simple, élégant et sans données inventées.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initSimpleModal();
  initSmoothScroll();
});

/* 1. STICKY HEADER */
function initStickyHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* 2. FULLSCREEN MOBILE DRAWER (Style Screenshot 2) */
function initMobileDrawer() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerLinks = document.querySelectorAll('.drawer-nav-link, .drawer-footer a, .drawer-footer button');

  if (!hamburgerBtn || !mobileDrawer) return;

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    hamburgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    document.body.style.overflow = '';
  };

  hamburgerBtn.addEventListener('click', () => {
    if (mobileDrawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* 3. MODAL SIMPLE DE PRÉ-INSCRIPTION */
function initSimpleModal() {
  const modal = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const openBtns = document.querySelectorAll('[data-open-modal]');
  const form = document.getElementById('bookingForm');
  const successBox = document.getElementById('bookingSuccessBox');

  if (!modal) return;

  window.openModal = function() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (form) form.style.display = 'block';
    if (successBox) successBox.style.display = 'none';
  };

  window.closeModal = function() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName')?.value || 'vous';
      const email = document.getElementById('modalEmail')?.value || '';

      form.style.display = 'none';
      if (successBox) {
        successBox.style.display = 'block';
        const summary = document.getElementById('successSummary');
        if (summary) {
          summary.innerHTML = `Merci <strong>${name}</strong> ! Votre pré-inscription avec l'adresse <em>${email}</em> est bien prise en compte.`;
        }
      }
    });
  }
}

/* 5. SMOOTH SCROLL */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '' || targetId.startsWith('#preinscription')) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
