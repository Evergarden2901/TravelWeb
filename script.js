// Trip-cards: support touch devices (tap to toggle overlay)
document.querySelectorAll('.trip-card').forEach(card => {
  card.addEventListener('click', () => {
    if (window.matchMedia('(hover: none)').matches) {
      card.classList.toggle('active');
    }
  });
});

// Click outside to close overlays on mobile
document.addEventListener('click', e => {
  if (!e.target.closest('.trip-card')) {
    document.querySelectorAll('.trip-card.active').forEach(c => c.classList.remove('active'));
  }
});

function scrollTrips(direction) {
  const container = document.getElementById("tripScroll");
  const scrollAmount = 260; // ความกว้างการ์ด + margin
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });
}
