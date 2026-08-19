/**
 * Devtara Emporium Events — Gallery & Story Modal Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
  initStoryModal();
});

const weddingStoriesData = {
  'PriNavKiHaldi': {
    title: 'PriNavKiHaldi',
    category: 'Haldi & Floral Splendour',
    location: 'Bespoke Courtyard Celebration',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    description: 'An effervescent sunlit morning adorned with marigold cascades, custom brass urulis, and joyful yellow drapes celebrating tradition and soulful laughter.'
  },
  'AkkiKiShaadi': {
    title: 'AkkiKiShaadi',
    category: 'Royal Evening Wedding',
    location: 'Heritage Palace Setting',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    description: 'An opulent royal evening under fairy-lit banyan canopies, featuring a grand floral mandap, crystal chandeliers, and timeless Mughal-inspired symmetry.'
  },
  'RithikSeSanjanaTak': {
    title: 'RithikSeSanjanaTak',
    category: 'Destination Sangeet & Reception',
    location: 'Lakefront Destination',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
    description: 'A magical dusk-to-dawn celebration embracing reflective water mirrors, bespoke ambient lighting, and bespoke tablescapes curated for cherished memories.'
  }
};

function initStoryModal() {
  const storyCards = document.querySelectorAll('.wedding-story-card');
  const modal = document.getElementById('storyLightboxModal');
  if (!modal) return;

  const modalImg = modal.querySelector('.lightbox-img');
  const modalTitle = modal.querySelector('.lightbox-title');
  const modalCategory = modal.querySelector('.lightbox-category');
  const modalDesc = modal.querySelector('.lightbox-desc');
  const closeBtn = modal.querySelector('.lightbox-close-btn');

  function openStory(storyKey, fallbackImg, fallbackTitle, fallbackCat) {
    const data = weddingStoriesData[storyKey];
    if (data) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalDesc.textContent = data.description;
    } else {
      modalImg.src = fallbackImg;
      modalTitle.textContent = fallbackTitle;
      modalCategory.textContent = fallbackCat;
      modalDesc.textContent = 'A bespoke celebration thoughtfully curated by Devtara Emporium Events.';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  storyCards.forEach(card => {
    card.addEventListener('click', () => {
      const storyKey = card.getAttribute('data-story');
      const img = card.querySelector('img')?.src || '';
      const title = card.querySelector('.wedding-card-title')?.textContent || '';
      const cat = card.querySelector('.wedding-card-category')?.textContent || '';
      openStory(storyKey, img, title, cat);
    });
  });

  // Instagram tiles lightbox trigger
  const instaTiles = document.querySelectorAll('.insta-tile');
  instaTiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const img = tile.querySelector('img')?.src || '';
      const alt = tile.querySelector('img')?.alt || 'Devtara Instagram Story';
      openStory(null, img, '@eventsbydevtara', 'Editorial Story', alt);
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
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}
