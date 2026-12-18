/**
 * ORIA STUDIO PILATES & COFFEE SHOP - JAVASCRIPT
 * Simple, élégant et sans données inventées.
 */

/* ==========================================================================
   RÉGLAGE À FAIRE : l'adresse e-mail qui reçoit les messages du site
   (formulaire « Nous contacter » + inscriptions « Être informé de l'ouverture »).
   Écrire l'adresse entre les guillemets, par exemple :
   const ORIA_EMAIL = 'contact@oria-pilates.fr';
   La toute première fois qu'un message est envoyé, le service FormSubmit
   envoie un e-mail « Activate Form » à cette adresse : il faut cliquer
   sur le bouton de cet e-mail une fois, ensuite tout arrive directement.
   ========================================================================== */
const ORIA_EMAIL = 'pilates.oria@gmail.com';

/* Envoie les informations d'un formulaire par e-mail (service FormSubmit) */
async function sendToOriaEmail(subject, fields) {
  if (!ORIA_EMAIL) {
    const err = new Error('not-configured');
    err.code = 'not-configured';
    throw err;
  }
  const response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(ORIA_EMAIL), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(Object.assign({ _subject: subject, _template: 'table', _captcha: 'false' }, fields))
  });
  let data = {};
  try { data = await response.json(); } catch (e) { /* réponse vide */ }
  if (!response.ok || String(data.success) === 'false') {
    const err = new Error(data.message || 'send-failed');
    err.code = 'send-failed';
    throw err;
  }
  return data;
}

const ORIA_MSG_NOT_READY = "Le formulaire n'est pas encore actif. En attendant, écrivez-nous sur Instagram : @oria.studio_pilates";
const ORIA_MSG_ERROR = "Oups, l'envoi n'a pas fonctionné. Réessayez dans un instant ou écrivez-nous sur Instagram : @oria.studio_pilates";

document.addEventListener('DOMContentLoaded', () => {
  initIntro();
  initStickyHeader();
  initMobileDrawer();
  initSimpleModal();
  initSmoothScroll();
  initCoachCarousel();
  initContactForm();
});

/* 0. ANIMATION D'OUVERTURE (rideau)
   L'animation elle-même est en CSS. Ici on bloque juste le défilement
   pendant qu'elle se joue, puis on retire le rideau de la page. */
function initIntro() {
  const intro = document.getElementById('intro');
  if (!intro) return;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    intro.remove();
    return;
  }

  document.body.classList.add('intro-playing');
  window.scrollTo(0, 0);

  setTimeout(() => {
    document.body.classList.remove('intro-playing');
    intro.remove();
  }, 3100);
}

/* 1. EN-TÊTE FIXE : petite ombre dès qu'on descend */
function initStickyHeader() {
  const header = document.getElementById('siteTop');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 10) {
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
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.setAttribute('aria-label', 'Fermer le menu');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Ouvrir le menu');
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
    const status = document.getElementById('modalStatus');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById('modalName')?.value.trim() || '';
      const email = document.getElementById('modalEmail')?.value.trim() || '';
      const phone = document.getElementById('modalPhone')?.value.trim() || '';

      if (status) { status.textContent = ''; status.classList.remove('is-error'); }
      if (submitBtn) submitBtn.disabled = true;

      try {
        await sendToOriaEmail('Nouvelle inscription — ouverture Oria', {
          'Prénom et nom': name,
          'E-mail': email,
          'Téléphone': phone || '—',
          _replyto: email
        });
        form.style.display = 'none';
        if (successBox) {
          successBox.style.display = 'block';
          const summary = document.getElementById('successSummary');
          if (summary) {
            summary.textContent = 'Merci ' + (name || '') + ' ! Votre pré-inscription est bien enregistrée.';
          }
        }
        form.reset();
      } catch (err) {
        if (status) {
          status.textContent = err.code === 'not-configured' ? ORIA_MSG_NOT_READY : ORIA_MSG_ERROR;
          status.classList.add('is-error');
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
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
        const siteTop = document.getElementById('siteTop');
        const headerOffset = siteTop ? siteTop.offsetHeight : 100;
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

/* 6. CARROUSEL DE L'ÉQUIPE
   Une coach à la fois : on glisse avec le doigt ou on utilise les
   flèches (après la dernière, on revient à la première). */
function initCoachCarousel() {
  const track = document.getElementById('coachTrack');
  if (!track) return;
  const slides = Array.from(track.querySelectorAll('.coach-slide'));
  if (!slides.length) return;

  const currentIndex = () => {
    let best = 0;
    let bestDistance = Infinity;
    slides.forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - slides[0].offsetLeft - track.scrollLeft);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  };

  const carousel = track.closest('.coach-carousel') || track;
  carousel.querySelectorAll('[data-coach-dir]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = parseInt(btn.dataset.coachDir, 10) || 1;
      const next = (currentIndex() + dir + slides.length) % slides.length;
      track.scrollTo({ left: slides[next].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    });
  });
}

/* 7. FORMULAIRE « NOUS CONTACTER » (envoyé par e-mail) */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('contactStatus');
  const submitBtn = form.querySelector('.contact-submit');

  const showStatus = (text, isError) => {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('is-error', !!isError);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    // Robot détecté (champ piège rempli) : on ne fait rien
    if (form.elements['_honey'] && form.elements['_honey'].value) return;

    const val = (name) => (form.elements[name] ? form.elements[name].value.trim() : '');
    submitBtn.disabled = true;
    showStatus('Envoi en cours…', false);

    try {
      await sendToOriaEmail('Nouveau message du site Oria', {
        'Prénom': val('prenom'),
        'Nom': val('nom'),
        'E-mail': val('email'),
        'Téléphone': val('telephone') || '—',
        'Message': val('message'),
        _replyto: val('email')
      });
      form.reset();
      showStatus('Merci ! Votre message a bien été envoyé.', false);
    } catch (err) {
      showStatus(err.code === 'not-configured' ? ORIA_MSG_NOT_READY : ORIA_MSG_ERROR, true);
    } finally {
      submitBtn.disabled = false;
    }
  });
}
