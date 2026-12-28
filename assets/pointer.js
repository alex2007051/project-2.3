const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function positionIn(event, element) {
  const box = element.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
  const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
  return { x, y };
}

function setSpot(element, x, y) {
  element.style.setProperty('--x', x * 100 + '%');
  element.style.setProperty('--y', y * 100 + '%');
}

const hero = document.querySelector('[data-hero-pointer]');
hero.addEventListener('pointermove', (event) => {
  if (!precisePointer.matches || event.pointerType === 'touch') return;
  const { x, y } = positionIn(event, hero);
  setSpot(hero, x, y);
  hero.classList.add('is-tracking');
  hero.style.setProperty('--pull-x', (x - .5) * 90 + 'px');
  hero.style.setProperty('--pull-y', (y - .5) * 65 + 'px');
  hero.style.setProperty('--turn', (x - .5) * 16 + 'deg');
});
hero.addEventListener('pointerleave', () => {
  hero.classList.remove('is-tracking');
  ['--pull-x', '--pull-y', '--turn'].forEach((value) => hero.style.removeProperty(value));
});

const scan = document.querySelector('[data-scan]');
const scanHint = document.getElementById('scan-hint');
const readyHint = 'Наведите курсор · клик фиксирует скан';
const touchHint = 'Коснитесь образца, чтобы зафиксировать скан';
let scanLocked = false;

function resetScanHint() {
  scanHint.textContent = precisePointer.matches ? readyHint : touchHint;
}
resetScanHint();
precisePointer.addEventListener('change', () => {
  if (!scanLocked) resetScanHint();
});

scan.addEventListener('pointermove', (event) => {
  if (scanLocked || event.pointerType === 'touch') return;
  const { x, y } = positionIn(event, scan);
  setSpot(scan, x, y);
  scan.classList.add('is-scanning');
});
scan.addEventListener('pointerleave', () => scan.classList.remove('is-scanning'));
scan.addEventListener('click', (event) => {
  scanLocked = !scanLocked;
  scan.setAttribute('aria-pressed', String(scanLocked));
  if (scanLocked) {
    const { x, y } = event.detail ? positionIn(event, scan) : { x: .5, y: .5 };
    setSpot(scan, x, y);
    scanHint.textContent = precisePointer.matches ? 'Скан зафиксирован · клик для сброса' : 'Скан зафиксирован · коснитесь для сброса';
  } else {
    resetScanHint();
  }
});

document.querySelectorAll('.protocols li').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (!precisePointer.matches || event.pointerType === 'touch') return;
    const { x, y } = positionIn(event, card);
    setSpot(card, x, y);
    card.classList.add('is-tracking');
    card.style.setProperty('--tilt-x', (.5 - y) * 11 + 'deg');
    card.style.setProperty('--tilt-y', (x - .5) * 11 + 'deg');
  });
  card.addEventListener('pointerleave', () => {
    card.classList.remove('is-tracking');
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
  });
});
