// On-screen pedals and steering for keyboard-driven pages (driving test): each button holds down its key.
if (matchMedia('(pointer: coarse)').matches) {
  const style = document.createElement('style');
  style.textContent = `
    #tk { position: fixed; left: 14px; right: 14px; bottom: 190px; z-index: 5; display: flex; justify-content: space-between; pointer-events: none; }
    #tk div { display: flex; gap: 10px; align-items: flex-end; }
    #tk button { pointer-events: auto; width: 82px; height: 82px; border-radius: 50%; border: 2px solid rgba(255,255,255,.45);
      background: rgba(0,0,0,.45); color: #fff; font: 700 14px system-ui; touch-action: none; user-select: none; -webkit-user-select: none; }
    #tk button.on { background: rgba(255,255,255,.35); }
    body:has(.overlay:not(.hidden)) #tk { display: none; }`;
  const bar = document.createElement('div');
  bar.id = 'tk';
  bar.innerHTML = '<div><button data-key="KeyA">◀</button><button data-key="KeyD">▶</button></div>' +
    '<div><button data-key="Space">HAND<br>BRAKE</button><button data-key="KeyS">BRAKE</button><button data-key="KeyW">GAS</button></div>';
  document.head.append(style);
  document.body.append(bar);
  const send = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
  const held = new Map(); // button -> release()
  for (const b of bar.querySelectorAll('button')) {
    const off = () => { if (held.delete(b)) { b.classList.remove('on'); send('keyup', b.dataset.key); } };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { b.setPointerCapture(e.pointerId); } catch {}
      held.set(b, off);
      b.classList.add('on');
      send('keydown', b.dataset.key);
    });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, off);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  addEventListener('blur', () => [...held.values()].forEach((off) => off()));
}
