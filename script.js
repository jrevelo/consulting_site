// Simple JavaScript to enhance the landing page experience.

document.addEventListener('DOMContentLoaded', () => {
  // Handle mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Handle contact form submission
  const contactForm = document.getElementById('contact-form');
  const responseEl = document.getElementById('form-response');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.elements['name'].value.trim();
      const email = contactForm.elements['email'].value.trim();
      const message = contactForm.elements['message'].value.trim();
      // Simple validation to ensure required fields are not empty
      if (!name || !email || !message) {
        responseEl.textContent = 'Please fill in all required fields.';
        responseEl.style.color = '#d9534f';
        return;
      }
      // For demonstration purposes we simply display a success message.
      responseEl.textContent = `Thank you, ${name}! Your message has been received.`;
      responseEl.style.color = '#0a3e83';
      // Clear the form fields
      contactForm.reset();
    });
  }
});