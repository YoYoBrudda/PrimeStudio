document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const loginMessage = document.querySelector('[data-login-message]');
  const loginForm = document.querySelector('[data-login-form]');
  if (loginForm && loginMessage) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loginMessage.textContent = 'Prototype only: later, this form can connect to Firebase Authentication.';
    });
  }

  const composeForm = document.querySelector('[data-chat-form]');
  const composeMessage = document.querySelector('[data-chat-message]');
  if (composeForm && composeMessage) {
    composeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      composeMessage.textContent = 'Prototype only: messages are not stored yet. This is where Firestore will come in later.';
    });
  }

  const levelButtons = document.querySelectorAll('[data-level]');
  const levelOutput = document.querySelector('[data-level-output]');
  if (levelButtons.length && levelOutput) {
    levelButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const level = button.getAttribute('data-level');
        levelOutput.textContent = `Level ${level} selected. Later, this can load the matching word list from your vocab file or Firebase.`;
      });
    });
  }
});
