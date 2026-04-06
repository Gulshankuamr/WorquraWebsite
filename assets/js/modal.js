const modal = document.getElementById('space-modal');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-space-image');
const modalSpaceInput = document.getElementById('modal-space-input');
const openButtons = document.querySelectorAll('.open-space-modal');

if (modal && modalClose && modalTitle && modalImage && modalSpaceInput && openButtons.length) {
  const closeModal = () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openModal = (spaceName, imageUrl) => {
    modalTitle.textContent = `Enquire for ${spaceName}`;
    modalSpaceInput.value = spaceName;
    if (imageUrl) {
      modalImage.src = imageUrl;
      modalImage.alt = `${spaceName} preview`;
    }
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const spaceName = button.dataset.space || 'Selected Space';
      const imageUrl = button.dataset.image || '';
      openModal(spaceName, imageUrl);
    });
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}
