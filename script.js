// Filter videos by category
const navItems = document.querySelectorAll('nav li');
const videos = document.querySelectorAll('.video-card');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active class
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const category = item.getAttribute('data-category');

    videos.forEach(video => {
      if (category === 'all' || video.dataset.category === category) {
        video.style.display = 'block';
        video.classList.add('fade-in');
      } else {
        video.style.display = 'none';
      }
    });
  });
});
