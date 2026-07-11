// script.js — real‑time validation, password match, inline errors, and submit handling

(function() {
  "use strict";

  // DOM elements
  const form = document.getElementById('registerForm');
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  // Error message spans
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const confirmError = document.getElementById('confirmError');

  // Feedback div (for submit result)
  const feedback = document.getElementById('formFeedback');

  // ---------- helper functions ----------
  function setError(element, message) {
    // element is the error span (e.g., nameError)
    if (message) {
      element.textContent = message;
      element.classList.add('visible');
    } else {
      element.textContent = '';
      element.classList.remove('visible');
    }
  }

  // Validate name: non‑empty
  function validateName() {
    const name = fullName.value.trim();
    if (name === '') {
      setError(nameError, 'Full name is required.');
      return false;
    } else {
      setError(nameError, '');
      return true;
    }
  }

  // Validate email: non‑empty + valid format
  function validateEmail() {
    const emailValue = email.value.trim();
    // basic email regex (covers most cases)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === '') {
      setError(emailError, 'Email is required.');
      return false;
    } else if (!emailPattern.test(emailValue)) {
      setError(emailError, 'Please enter a valid email address (e.g., name@domain.com).');
      return false;
    } else {
      setError(emailError, '');
      return true;
    }
  }

  // Validate password: non‑empty + minimum length 6
  function validatePassword() {
    const pass = password.value.trim();
    if (pass === '') {
      setError(passwordError, 'Password is required.');
      return false;
    } else if (pass.length < 6) {
      setError(passwordError, 'Password must be at least 6 characters.');
      return false;
    } else {
      setError(passwordError, '');
      return true;
    }
  }

  // Validate confirm password: match password and non‑empty
  function validateConfirm() {
    const pass = password.value.trim();
    const confirm = confirmPassword.value.trim();

    if (confirm === '') {
      setError(confirmError, 'Please confirm your password.');
      return false;
    } else if (pass !== confirm) {
      setError(confirmError, 'Passwords do not match.');
      return false;
    } else {
      setError(confirmError, '');
      return true;
    }
  }

  // ---------- real‑time validation (on input / blur) ----------
  // Each field triggers its own validator on 'input' for instant feedback
  fullName.addEventListener('input', validateName);
  email.addEventListener('input', validateEmail);
  password.addEventListener('input', function() {
    validatePassword();
    // if confirm password has a value, re‑validate confirm on password change
    if (confirmPassword.value.trim() !== '') {
      validateConfirm();
    }
  });
  confirmPassword.addEventListener('input', validateConfirm);

  // Also validate on blur to catch incomplete interactions
  fullName.addEventListener('blur', validateName);
  email.addEventListener('blur', validateEmail);
  password.addEventListener('blur', validatePassword);
  confirmPassword.addEventListener('blur', validateConfirm);

  // ---------- form submit: check all fields + final validation ----------
  form.addEventListener('submit', function(event) {
    event.preventDefault(); // prevent page reload

    // Run all validators to ensure everything is up‑to‑date
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirm();

    // Also double‑check password match specifically (extra safety)
    const pass = password.value.trim();
    const confirm = confirmPassword.value.trim();
    let passwordsMatch = true;
    if (pass !== confirm) {
      setError(confirmError, 'Passwords do not match.');
      passwordsMatch = false;
    } else if (confirm !== '' && pass === confirm) {
      setError(confirmError, '');
    }

    // Final check: all must be valid
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && passwordsMatch) {
      // Everything is OK → show success message
      feedback.textContent = '✅ Registration successful!';
      feedback.style.color = '#1a7a4a';
      // Optionally reset the form (uncomment if you want clear fields)
      // form.reset();
      // Clear all error messages after reset (optional)
      // setError(nameError, '');
      // setError(emailError, '');
      // setError(passwordError, '');
      // setError(confirmError, '');
    } else {
      // If any error, show a general hint
      feedback.textContent = '⚠️ Please fix the errors above.';
      feedback.style.color = '#b33a3f';
    }
  });

  // ---------- extra: clear feedback when user starts typing ----------
  // This gives a cleaner UX: remove feedback on any input change
  const allInputs = [fullName, email, password, confirmPassword];
  allInputs.forEach(input => {
    input.addEventListener('input', function() {
      if (feedback.textContent !== '') {
        feedback.textContent = '';
      }
    });
  });

})();