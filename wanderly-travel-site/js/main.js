// Small interactions used by the Wanderly website.
document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', isOpen);
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = isOpen ? '×' : '☰';
    });
    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.textContent = '☰';
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const topButton = document.getElementById('back-top');
  if (topButton) {
    window.addEventListener('scroll', function () {
      topButton.classList.toggle('show', window.scrollY > 450);
    });
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Destination category filter.
  const filterButtons = document.querySelectorAll('[data-filter]');
  const destinationItems = document.querySelectorAll('.destination-item[data-category]');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      filterButtons.forEach(function (item) { item.classList.remove('active'); });
      button.classList.add('active');
      destinationItems.forEach(function (item) {
        item.hidden = filter !== 'all' && item.dataset.category !== filter;
      });
    });
  });

  // Gallery image viewer.
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-tile').forEach(function (tile) {
      tile.addEventListener('click', function () {
        lightboxImage.src = tile.dataset.full;
        lightboxImage.alt = tile.querySelector('img').alt;
        lightbox.showModal();
      });
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', function () { lightbox.close(); });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });
  }

  // Set the earliest selectable departure date to today.
  const travelDate = document.getElementById('travel-date');
  if (travelDate) {
    const today = new Date();
    travelDate.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
    const selectedPackage = new URLSearchParams(window.location.search).get('package');
    const packageSelect = document.querySelector('select[name="package"]');
    if (selectedPackage && packageSelect) {
      Array.from(packageSelect.options).forEach(function (option) {
        if (option.text === selectedPackage) packageSelect.value = option.value;
      });
    }
  }

  // This is a front-end demo form. It does not send or store enquiries.
  const bookingForm = document.querySelector('.booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;
      const note = document.getElementById('form-note');
      note.textContent = 'Thank you! The form layout is working. Connect a secure form service or backend to receive real enquiries.';
      note.classList.add('form-success');
    });
  }
});
