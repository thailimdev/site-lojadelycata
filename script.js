function scrollCards(direction) {
  const carousel = document.getElementById('carousel');
  const card = carousel.querySelector('.card');
  const cardStyle = window.getComputedStyle(card);
  
  const cardWidth = card.offsetWidth;
  const gap = parseInt(cardStyle.marginRight) || 20;
  
  const scrollAmount = cardWidth + gap;

  carousel.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
}
