/**
 * Devtara Emporium Events — Enquiry Form Handling & Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initEnquiryForm();
});

function initEnquiryForm() {
  const form = document.getElementById('weddingEnquiryForm');
  if (!form) return;

  const successBox = document.getElementById('formSuccessBox');
  const dateInput = document.getElementById('weddingDate');

  // Set min date to tomorrow
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    const nameInput = document.getElementById('clientName');
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please enter your full name.');
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Validate Phone / Contact
    const phoneInput = document.getElementById('clientPhone');
    if (!phoneInput.value.trim() || phoneInput.value.trim().length < 6) {
      showError(phoneInput, 'Please enter a valid contact phone / WhatsApp number.');
      isValid = false;
    } else {
      clearError(phoneInput);
    }

    // Validate Email
    const emailInput = document.getElementById('clientEmail');
    if (emailInput.value.trim() && !isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(emailInput);
    }

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Details...';

      setTimeout(() => {
        form.style.display = 'none';
        if (successBox) {
          successBox.style.display = 'block';
          successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 700);
    }
  });

  function showError(inputEl, message) {
    const parent = inputEl.closest('.form-group');
    if (!parent) return;
    parent.classList.add('has-error');
    const feedback = parent.querySelector('.form-feedback-error');
    if (feedback) feedback.textContent = message;
  }

  function clearError(inputEl) {
    const parent = inputEl.closest('.form-group');
    if (!parent) return;
    parent.classList.remove('has-error');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
