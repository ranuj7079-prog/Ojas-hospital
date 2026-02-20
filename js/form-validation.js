// Ojas Multispeciality Hospital - Form Validation Script

document.addEventListener('DOMContentLoaded', function() {
  // Appointment form validation
  const appointmentForm = document.getElementById('appointmentForm');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (validateAppointmentForm()) {
        // Show success message
        showAlert('success', 'Appointment request received! We will contact you within 2 hours.');
        appointmentForm.reset();
        document.getElementById('appointmentForm').style.display = 'none';
      }
    });
  }

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (validateContactForm()) {
        // Show success message
        showAlert('success', 'Thank you! We have received your message and will respond shortly.');
        contactForm.reset();
      }
    });
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const header = document.querySelector('header');
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      header.classList.toggle('nav-open');
    });
  }

  // Close mobile menu when link is clicked
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      header.classList.remove('nav-open');
    });
  });
});

function validateAppointmentForm() {
  const name = document.getElementById('patientName');
  const phone = document.getElementById('patientPhone');
  const department = document.getElementById('department');
  const date = document.getElementById('preferredDate');

  let isValid = true;

  // Clear previous errors
  document.querySelectorAll('.form-error').forEach(el => el.remove());

  // Name validation
  if (!name.value.trim()) {
    showError(name, 'Please enter your name');
    isValid = false;
  } else if (name.value.trim().length < 3) {
    showError(name, 'Name must be at least 3 characters');
    isValid = false;
  }

  // Phone validation
  if (!phone.value.trim()) {
    showError(phone, 'Please enter your phone number');
    isValid = false;
  } else if (!/^[0-9]{10}$/.test(phone.value.replace(/\D/g, ''))) {
    showError(phone, 'Please enter a valid 10-digit phone number');
    isValid = false;
  }

  // Department validation
  if (!department.value) {
    showError(department, 'Please select a department');
    isValid = false;
  }

  // Date validation
  if (!date.value) {
    showError(date, 'Please select a preferred date');
    isValid = false;
  }

  return isValid;
}

function validateContactForm() {
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const message = document.getElementById('contactMessage');

  let isValid = true;

  // Clear previous errors
  document.querySelectorAll('.form-error').forEach(el => el.remove());

  // Name validation
  if (!name.value.trim()) {
    showError(name, 'Please enter your name');
    isValid = false;
  }

  // Email validation
  if (!email.value.trim()) {
    showError(email, 'Please enter your email');
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showError(email, 'Please enter a valid email address');
    isValid = false;
  }

  // Message validation
  if (!message.value.trim()) {
    showError(message, 'Please enter your message');
    isValid = false;
  } else if (message.value.trim().length < 10) {
    showError(message, 'Message must be at least 10 characters');
    isValid = false;
  }

  return isValid;
}

function showError(field, message) {
  const errorEl = document.createElement('div');
  errorEl.className = 'form-error';
  errorEl.textContent = message;
  field.parentNode.appendChild(errorEl);
  field.style.borderColor = '#d32f2f';
}

function showAlert(type, message) {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  
  // Get the main content area
  const mainContent = document.querySelector('main') || document.querySelector('.section');
  if (mainContent) {
    mainContent.insertBefore(alertDiv, mainContent.firstChild);
    
    // Auto-remove alert after 5 seconds
    setTimeout(() => {
      alertDiv.remove();
    }, 5000);
  }
}

// Click-to-call enhancement
document.addEventListener('DOMContentLoaded', function() {
  const callButtons = document.querySelectorAll('.call-now');
  callButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // On mobile, the href will trigger the call
      // On desktop, we can add analytics
      if (window.gtag) {
        gtag('event', 'phone_call', {
          'phone_number': this.href
        });
      }
    });
  });
});
