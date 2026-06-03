// Get all cards and the blur overlay
const cards = document.querySelectorAll('.holo-card');
const blurOverlay = document.querySelector('.blur-overlay');
let activeCard = null;

// Add click event listeners to each card
cards.forEach(card => {
  card.addEventListener('click', (e) => {
    // If a card is already active, close it first
    if (activeCard && activeCard !== card) {
      closeCard();
    }
    
    // If clicking the same card, close it
    if (activeCard === card) {
      closeCard();
      return;
    }
    
    // Open the clicked card
    openCard(card);
  });
});

// Close blur overlay when clicked
blurOverlay.addEventListener('click', closeCard);

// Open card function
function openCard(card) {
  // Add flipped class to the card
  card.classList.add('flipped');
  
  // Blur all other cards
  cards.forEach(c => {
    if (c !== card) {
      c.classList.add('blurred');
    }
  });
  
  // Activate blur overlay
  blurOverlay.classList.add('active');
  
  // Set active card
  activeCard = card;
}

// Close card function
function closeCard() {
  if (activeCard) {
    // Remove flipped class
    activeCard.classList.remove('flipped');
    
    // Remove blur from all cards
    cards.forEach(c => {
      c.classList.remove('blurred');
    });
    
    // Deactivate blur overlay
    blurOverlay.classList.remove('active');
    
    // Reset active card
    activeCard = null;
  }
}

// Allow ESC key to close the active card
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeCard) {
    closeCard();
  }
});