/**
 * LIPPO ESTÉTICA — PRODUCTION MOTION & INTERACTION ENGINE
 * Phase 06: Motion & Interaction Fidelity
 * Reference Target: Houston Aesthetic Lab
 * Client: Lippo Estética (São Bernardo do Campo - SP)
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------------------------
  // 1. FIXED HEADER TRANSFORMATION (rAF Optimized)
  // ---------------------------------------------------------------------------
  const header = document.getElementById('main-header');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateHeader() {
    if (lastScrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  // Initial check on load
  updateHeader();

  // ---------------------------------------------------------------------------
  // 2. INTERSECTION OBSERVER FOR SCROLL REVEALS
  // ---------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('.reveal-init');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // If reduced motion or unsupported, show immediately
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // ---------------------------------------------------------------------------
  // 3. REAL CLIENT TESTIMONIAL CAROUSEL (Touch & Keyboard Supported)
  // ---------------------------------------------------------------------------
  const testimonials = [
    {
      quote: "“Já frequento a clínica a mais de um ano, o atendimento é excelente, atendentes super atenciosas e educadas, ambiente agradável, vaga de estacionamento, super limpo, organizado, acompanhamento semanal de evolução do peso e medidas, super indico.”",
      author: "Claudia Damiani",
      meta: "Local Guide · 119 avaliações no Google"
    },
    {
      quote: "“Passei por uma avaliação para eliminar 6 kg e já consegui perder 4 kg em 31 dias. Fiquei muito satisfeito com o atendimento! Foi montado um protocolo personalizado, de acordo com meu objetivo e também com meu orçamento.”",
      author: "Emanuel Alcantara",
      meta: "Avaliação verificada no Google Maps"
    },
    {
      quote: "“Passei por uma avaliação com a Carol por conta de uma promoção que vi no Instagram. Durante a consulta, ela explicou com muita atenção todos os protocolos que a clínica oferece e indicou o tratamento mais adequado para o meu biotipo.”",
      author: "Daniele Silva",
      meta: "Avaliação verificada no Google Maps"
    }
  ];

  let currentIdx = 0;
  const quoteElem = document.querySelector('.testimonial-quote');
  const authorElem = document.querySelector('.author-name');
  const metaElem = document.querySelector('.author-meta');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const carouselContainer = document.querySelector('.social-proof-card-wrap');

  function setTestimonial(idx) {
    if (!quoteElem || !authorElem || !metaElem) return;

    if (prefersReducedMotion) {
      quoteElem.textContent = testimonials[idx].quote;
      authorElem.textContent = testimonials[idx].author;
      metaElem.textContent = testimonials[idx].meta;
      return;
    }

    quoteElem.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    quoteElem.style.opacity = '0';
    quoteElem.style.transform = 'translateY(-6px)';

    setTimeout(() => {
      quoteElem.textContent = testimonials[idx].quote;
      authorElem.textContent = testimonials[idx].author;
      metaElem.textContent = testimonials[idx].meta;

      quoteElem.style.transition = 'opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
      quoteElem.style.opacity = '1';
      quoteElem.style.transform = 'translateY(0)';
    }, 180);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentIdx = (currentIdx - 1 + testimonials.length) % testimonials.length;
      setTestimonial(currentIdx);
    });

    nextBtn.addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % testimonials.length;
      setTestimonial(currentIdx);
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowLeft') {
        currentIdx = (currentIdx - 1 + testimonials.length) % testimonials.length;
        setTestimonial(currentIdx);
      } else if (e.key === 'ArrowRight') {
        currentIdx = (currentIdx + 1) % testimonials.length;
        setTestimonial(currentIdx);
      }
    });

    // Touch swipe gesture support for mobile
    if (carouselContainer) {
      let touchStartX = 0;
      let touchEndX = 0;

      carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) {
            // Swiped left -> next
            currentIdx = (currentIdx + 1) % testimonials.length;
          } else {
            // Swiped right -> prev
            currentIdx = (currentIdx - 1 + testimonials.length) % testimonials.length;
          }
          setTestimonial(currentIdx);
        }
      }, { passive: true });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. SMOOTH INTERNAL ANCHOR NAVIGATION
  // ---------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        // Update active class on nav
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        if (this.classList.contains('nav-link')) {
          this.classList.add('active');
        }
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 5. ACTIVE NAVIGATION OBSERVER ON SCROLL
  // ---------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(sec => navObserver.observe(sec));
  }
});
