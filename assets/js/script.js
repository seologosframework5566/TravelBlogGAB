/* ==========================================================================
   WANDERLUST TRAVEL BLOG - MAIN JAVASCRIPT
   Handles Mobile Menu, Destination Filters, Story Reader Modal & Forms
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileBtn.setAttribute('aria-expanded', isOpen);
      mobileBtn.textContent = isOpen ? '✕' : '☰';
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.textContent = '☰';
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. DESTINATION REGION FILTER (DESTINATIONS PAGE)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destinationCards = document.querySelectorAll('.destination-card');

  if (filterBtns.length > 0 && destinationCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedRegion = btn.getAttribute('data-filter');

        destinationCards.forEach(card => {
          const cardRegion = card.getAttribute('data-region');
          if (selectedRegion === 'all' || cardRegion === selectedRegion) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. TRAVEL STORIES FULL ARTICLE MODAL (STORIES PAGE)
     ------------------------------------------------------------------------ */
  const storyArticles = {
    kyoto: {
      tag: 'Japan • 6 Min Read',
      title: 'Dawn in Arashiyama: Walking Kyoto’s Bamboo Groves Before the Crowds',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      content: [
        'At 5:45 AM, Kyoto feels like a secret kept exclusively for early risers. While the rest of the city still sleeps behind wooden shutters, the narrow lanes of Arashiyama are bathed in cool silver light, and the only sound is the gentle creaking of towering bamboo stalks swaying in the morning breeze.',
        'Walking through the grove at this hour transforms a world-famous landmark into a deeply meditative experience. Sunlight filters slowly over the Sagano hills, casting long emerald shadows across the stone pathway. By 7:30 AM, we crossed the Togetsukyo Bridge to warm our hands over a steaming cup of ceremonial matcha at a riverside café just opening its doors.',
        'Traveler Tip: Take the earliest JR San-In Line train from Kyoto Station to Saga-Arashiyama Station, and pair your morning walk with a visit to Okochi Sanso Villa just up the hill for panoramic views over the city.'
      ]
    },
    palawan: {
      tag: 'Philippines • 5 Min Read',
      title: 'Island Hopping in El Nido: Hidden Lagoons and Limestone Cliffs',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
      content: [
        'Nothing quite prepares you for your first glimpse of Bacuit Bay from the bow of a traditional wooden bangka boat. Dramatic black-and-grey karst cliffs rise vertically out of water so clear you can count the starfish resting on the sandy seabed ten feet below.',
        'Slipping into a kayak to paddle through the narrow rock opening into the Big Lagoon is pure magic. Inside, the water turns a luminous shade of turquoise, sheltered from the open sea by ancient limestone walls draped in tropical orchids and vines.',
        'Traveler Tip: Book a private or small-group early departure for Tour A so you reach the lagoons before midday boats arrive, and always bring reef-safe sunscreen and a dry bag for your camera.'
      ]
    },
    swiss: {
      tag: 'Switzerland • 7 Min Read',
      title: 'Aboard the Glacier Express: Slow Travel Through the Swiss Alps',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      content: [
        'Often called the slowest express train in the world, the eight-hour journey between Zermatt and St. Moritz proves that the best way to experience the Swiss Alps is without rushing. Through floor-to-ceiling panoramic windows, snow-dusted peaks, wooden chalets, and emerald valleys drift past like a living postcard.',
        'Crossing the iconic Landwasser Viaduct—where the red train curves high above a river gorge straight into a mountainside tunnel—is a moment that brings every passenger to the window. Along the way, freshly prepared regional dishes are served right at your seat.',
        'Traveler Tip: Reserve window seats on the right-hand side when traveling from Zermatt to St. Moritz for uninterrupted views of the Rhine Gorge, often called the Swiss Grand Canyon.'
      ]
    },
    italy: {
      tag: 'Italy • 6 Min Read',
      title: 'Golden Hour on the Amalfi Coast: Cliffside Villages & Lemon Groves',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      content: [
        'High above the Tyrrhenian Sea, the Path of the Gods winds along terraced hillsides fragrant with wild rosemary and Sorrento lemons. Walking from Bomerano toward Nocelle in the late afternoon rewards every step with sweeping views of Positano’s pastel houses cascading down to the water.',
        'As the sun dips below the horizon, the coastline glows warm amber and rose. Down in the village piazzas, locals gather for evening passeggiata before sitting down to handmade scialatielli pasta with fresh seafood.',
        'Traveler Tip: Visit in late May or September for warm sea breezes without peak summer highway congestion, and use local ferries to hop effortlessly between Amalfi, Positano, and Ravello.'
      ]
    },
    korea: {
      tag: 'South Korea • 5 Min Read',
      title: 'Midnight Markets & Hanok Courtyards in the Heart of Seoul',
      image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80',
      content: [
        'Seoul thrives on contrast. In a single afternoon, you can step out of a sleek glass subway station into the quiet timber alleys of Bukchon Hanok Village, where curved tiled roofs frame views of Namsan Seoul Tower in the distance.',
        'Once night falls, head straight to Gwangjang Market. Neon signs buzz above rows of steaming food stalls where vendors deftly flip crispy mung bean pancakes (bindaetteok) and serve bowls of hand-cut knife noodles alongside warm hospitality.',
        'Traveler Tip: Pick up a T-money transit card at any convenience store upon arrival—it works seamlessly on subways, buses, and even in neighborhood cafés.'
      ]
    },
    france: {
      tag: 'France • 6 Min Read',
      title: 'Lavender Fields and Stone Hilltop Towns in Rural Provence',
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
      content: [
        'Beyond the boulevards of Paris lies the slower rhythm of Provence, where limestone villages like Gordes and Roussillon perch above patchwork valleys of vineyards, olive groves, and blooming lavender.',
        'Morning markets are the heartbeat of every town square. We spent unhurried mornings browsing wicker baskets of sun-ripened peaches, local goat cheeses, and crusty baguettes before setting out on quiet country roads.',
        'Traveler Tip: Lavender typically reaches peak bloom between late June and mid-July—visit the Valensole Plateau or Sénanque Abbey just after sunrise for soft light and peaceful surroundings.'
      ]
    }
  };

  const storyModal = document.getElementById('storyModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalBody = document.getElementById('modalBody');

  document.querySelectorAll('.open-story-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const storyKey = btn.getAttribute('data-story');
      const story = storyArticles[storyKey];

      if (story && storyModal) {
        modalTag.textContent = story.tag;
        modalTitle.textContent = story.title;
        modalImage.src = story.image;
        modalImage.alt = story.title;
        modalBody.innerHTML = story.content.map(p => `<p>${p}</p>`).join('');
        storyModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalCloseBtn && storyModal) {
    const closeModal = () => {
      storyModal.classList.remove('open');
      document.body.style.overflow = '';
    };

    modalCloseBtn.addEventListener('click', closeModal);
    storyModal.addEventListener('click', (e) => {
      if (e.target === storyModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && storyModal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. NEWSLETTER FORM VALIDATION (ALL PAGES)
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailValue = newsletterEmail.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailValue)) {
        newsletterFeedback.textContent = 'Please enter a valid email address (e.g., alex@example.com).';
        newsletterFeedback.className = 'form-feedback error';
        return;
      }

      newsletterFeedback.textContent = `Welcome aboard! Weekly travel inspiration has been sent to ${emailValue}.`;
      newsletterFeedback.className = 'form-feedback success';
      newsletterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. CONTACT FORM VALIDATION (ABOUT US PAGE)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        contactFeedback.textContent = 'Please enter your name.';
        contactFeedback.className = 'form-feedback error';
        return;
      }

      if (!emailPattern.test(email)) {
        contactFeedback.textContent = 'Please enter a valid email address.';
        contactFeedback.className = 'form-feedback error';
        return;
      }

      if (message.length < 10) {
        contactFeedback.textContent = 'Please write a short message (at least 10 characters).';
        contactFeedback.className = 'form-feedback error';
        return;
      }

      contactFeedback.textContent = `Thank you, ${name}! Your message has been received by the Wanderlust editorial team.`;
      contactFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }
});
