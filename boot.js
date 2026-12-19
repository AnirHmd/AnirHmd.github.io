// Le démarrage XP se lance uniquement depuis le menu Démarrer de l’accueil.
const bootDialog = document.querySelector('.boot-screen');
const bootButton = document.querySelector('[data-boot]');
let bootSound;
let bootTimer;

bootButton.addEventListener('click', () => {
  closeStartMenu();
  bootDialog.showModal();

  bootTimer = window.setTimeout(() => bootDialog.close(), 2200);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bootSound ??= new Audio('windows-xp-startup.wav');
    bootSound.volume = 0.5;
    void bootSound.play().catch(() => {});
  }
});

bootDialog.querySelector('.boot-skip').addEventListener('click', () => bootDialog.close());

bootDialog.addEventListener('close', () => {
  window.clearTimeout(bootTimer);
  if (bootSound) {
    bootSound.pause();
    bootSound.currentTime = 0;
  }
  startButton.focus();
});
