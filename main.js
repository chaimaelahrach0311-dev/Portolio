// ---- Project Modal ----
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalTech = document.getElementById('modalTech');
  const modalDescription = document.getElementById('modalDescription');
  const modalGithub = document.getElementById('modalGithub');
  const modalClose = document.getElementById('modalClose');

  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      modalImage.src = card.dataset.image;
      modalImage.alt = card.dataset.title;
      modalTitle.textContent = card.dataset.title;
      modalTech.innerHTML = '<span>Tech:</span> ' + card.dataset.tech;
      modalDescription.textContent = card.dataset.description;
      modalGithub.href = card.dataset.github;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  // Close when clicking outside the modal box
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});


// ---- Contact Form (AJAX submit, stays on page) ----
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('contactSubmitBtn');
  const statusEl = document.getElementById('contactFormStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        statusEl.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
        statusEl.classList.add('form-status-success');
        form.reset();
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error) {
      statusEl.textContent = "Something went wrong. Please try again, or email me directly.";
      statusEl.classList.add('form-status-error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
});