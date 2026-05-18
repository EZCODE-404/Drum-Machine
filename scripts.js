const display = document.getElementById('display');

  const padNames = {
    Q: 'Heater 1', W: 'Heater 2', E: 'Heater 3',
    A: 'Heater 4', S: 'Clap',     D: 'Open HH',
    Z: "Kick-n'-Hat", X: 'Kick',  C: 'Closed HH'
  };

  function triggerPad(padEl) {
    const clip = padEl.querySelector('.clip');
    clip.currentTime = 0;
    clip.play();
    display.textContent = padNames[clip.id] || padEl.id;
    padEl.classList.add('active');
    setTimeout(() => padEl.classList.remove('active'), 150);
  }

  document.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    if (!padNames[key]) return;
    const clip = document.getElementById(key);
    if (!clip) return;
    const pad = clip.closest('.drum-pad');
    if (pad) triggerPad(pad);
  });