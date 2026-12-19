// Démarrage XP court et skippable à la première ouverture de l’accueil.
(() => {
  const locationParams = new URLSearchParams(window.location.search);
  if (locationParams.get('skipIntro') === '1') return;

  try {
    const key = 'portfolio-startup-seen';
    if (sessionStorage.getItem(key) === '1') return;
    sessionStorage.setItem(key, '1');
  } catch {
    // En l’absence de stockage, éviter de rejouer le démarrage en revenant d’une autre page.
    if (document.referrer.startsWith(window.location.origin + '/')) return;
  }

  const dialog = document.querySelector('.boot-screen');
  const skipButton = dialog.querySelector('.boot-skip');
  let sound;

  dialog.showModal();
  const timer = window.setTimeout(() => dialog.close(), 2200);
  skipButton.addEventListener('click', () => dialog.close(), { once: true });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sound = new Audio();
    sound.preload = 'none';
    sound.src = 'windows-xp-startup.wav';
    sound.volume = 0.5;
    void sound.play().catch(() => {});
  }

  dialog.addEventListener('close', () => {
    window.clearTimeout(timer);
    sound?.pause();
  }, { once: true });
})();
