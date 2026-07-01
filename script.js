/* ===========================================================
   AKADEMI ANGKATAN UDARA ROBLOX — SCRIPT
   Sections: Loading screen, Navbar, Mobile menu, Scroll fade-in,
   Conditional form field, Accordion, Back-to-top, Form feedback
=========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADING SCREEN ---------- */
  const loadingScreen = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 600);
  });
  // Fallback in case 'load' already fired or takes too long
  setTimeout(() => loadingScreen.classList.add('hidden'), 2500);


  /* ---------- NAVBAR SCROLL STATE ---------- */
  const navbar = document.getElementById('navbar');
  const onScrollNav = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();


  /* ---------- MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ---------- ACTIVE LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  const setActiveLink = () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });


  /* ---------- SCROLL FADE-UP ANIMATIONS ---------- */
  const fadeEls = document.querySelectorAll('.fade-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));

  // Also fade-in individual cards within grids for a staggered feel
  const staggerGroups = [
    document.querySelectorAll('.req-card'),
    document.querySelectorAll('.pillar')
  ];
  staggerGroups.forEach(group => {
    group.forEach((el, i) => {
      el.classList.add('fade-up');
      el.style.transitionDelay = `${i * 0.08}s`;
      fadeObserver.observe(el);
    });
  });


  /* ---------- CONDITIONAL FIELD: PERNAH BERGABUNG MILITER ---------- */
  const militerRadios = document.querySelectorAll('input[name="Pernah Bergabung di Militer Roblox"]');
  const pernahDetailGroup = document.getElementById('pernahDetailGroup');
  const pernahDetailInput = document.getElementById('pernahDetail');

  const toggleDetailField = () => {
    const selected = document.querySelector('input[name="Pernah Bergabung di Militer Roblox"]:checked');
    if (selected && selected.value === 'Ya') {
      pernahDetailGroup.classList.add('show');
      pernahDetailInput.setAttribute('required', 'required');
    } else {
      pernahDetailGroup.classList.remove('show');
      pernahDetailInput.removeAttribute('required');
      pernahDetailInput.value = '';
    }
  };

  militerRadios.forEach(radio => radio.addEventListener('change', toggleDetailField));
  toggleDetailField();


  /* ---------- FAQ ACCORDION ---------- */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const body = item.querySelector('.accordion-body');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      accordionItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.accordion-body').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });


  /* ---------- BACK TO TOP BUTTON ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ---------- REGISTRATION FORM SUBMIT FEEDBACK ---------- */
  /*
    Form submission target is configured via FormSubmit.co in index.html:
    <form action="https://formsubmit.co/staff@aauroblox.example" method="POST">

    To switch to EmailJS or Web3Forms later:
    1. Replace the form "action" attribute (Web3Forms) or
    2. Intercept submit and call the respective SDK (EmailJS), e.g.:

       form.addEventListener('submit', function(e){
         e.preventDefault();
         emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', form)
           .then(() => { ...show success... })
           .catch((err) => { ...show error... });
       });
  */
  const regForm = document.getElementById('regForm');
  const submitBtn = regForm.querySelector('.btn-submit');

  regForm.addEventListener('submit', () => {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim Data...';
  });

});
