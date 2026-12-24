// Klaviatura va barmoq bitta natijaga aylanadi: input.x, input.z (-1..1) va input.dash.
const KEYS = {
  KeyW: [0, -1], ArrowUp: [0, -1],
  KeyS: [0, 1], ArrowDown: [0, 1],
  KeyA: [-1, 0], ArrowLeft: [-1, 0],
  KeyD: [1, 0], ArrowRight: [1, 0],
};
const STICK = 50; // joystik radiusi, piksel

export function createInput({ zone, stick, knob, dashButton, onPause }) {
  const input = { x: 0, z: 0, dash: false };
  const pressed = new Set();
  let finger = null, startX = 0, startY = 0, touchX = 0, touchZ = 0;

  addEventListener("keydown", (e) => {
    if (e.code in KEYS) { pressed.add(e.code); e.preventDefault(); }
    if (e.repeat) return;
    if (e.code === "Space") {
      input.dash = true;
      if (document.activeElement?.tagName !== "BUTTON") e.preventDefault();
    }
    if (e.code === "Escape" || e.code === "KeyP") onPause();
  });
  addEventListener("keyup", (e) => pressed.delete(e.code));

  zone.addEventListener("pointerdown", (e) => {
    if (finger !== null) return;
    finger = e.pointerId;
    zone.setPointerCapture(finger);
    startX = e.clientX; startY = e.clientY;
    stick.style.transform = `translate(${startX}px, ${startY}px)`;
    stick.classList.add("on");
  });
  zone.addEventListener("pointermove", (e) => {
    if (e.pointerId !== finger) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    const k = Math.max(1, Math.hypot(dx, dy) / STICK);
    touchX = dx / k / STICK; touchZ = dy / k / STICK;
    knob.style.transform = `translate(${dx / k}px, ${dy / k}px)`;
  });
  const release = (e) => { if (e.pointerId === finger) drop(); };
  zone.addEventListener("pointerup", release);
  zone.addEventListener("pointercancel", release);
  dashButton.addEventListener("pointerdown", (e) => { e.preventDefault(); input.dash = true; });

  function drop() {
    finger = null; touchX = 0; touchZ = 0;
    knob.style.transform = "";
    stick.classList.remove("on");
  }

  input.read = () => {
    let x = touchX, z = touchZ;
    for (const code of pressed) { x += KEYS[code][0]; z += KEYS[code][1]; }
    const k = Math.max(1, Math.hypot(x, z)); // qiyshiq yurganda tezroq bo'lib ketmasin
    input.x = x / k; input.z = z / k;
    return input;
  };
  input.clear = () => { pressed.clear(); drop(); input.dash = false; };
  addEventListener("blur", input.clear);
  return input;
}
