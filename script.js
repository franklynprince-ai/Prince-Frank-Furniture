document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert('Thanks! Your message has been sent. A Prince Frank advisor will contact you shortly.');
      contactForm.reset();
    });
  }
});
