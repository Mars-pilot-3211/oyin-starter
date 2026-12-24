// O'yin yuragi. Har kadrda avval update() (qoidalar), keyin draw() (rasm) chaqiriladi.
const STEP = 1 / 60;

export function startLoop(update, draw) {
  let last = performance.now();
  function frame(now) {
    // Oyna yopilib ochilsa, katta sakrash bo'lmasin: ko'pi bilan 0.1 sekund
    const passed = Math.max(0, Math.min((now - last) / 1000, 0.1));
    last = now;
    // Sekin ekranda bir nechta mayda qadam, 90 va 120 Hz ekranda har kadrda bitta: harakat silliq
    const steps = Math.max(1, Math.round(passed / STEP));
    for (let i = 0; i < steps; i++) update(passed / steps);
    draw(passed);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
