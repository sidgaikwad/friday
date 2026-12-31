// Scrolling inside the little windows, with a mouse or a trackpad. The page does it itself: a part that the browser scrolls becomes a picture of its own, and in a tilted window that picture is not sharp. Fingers use the browser's own scrolling, see screens.css.
const parts = ".scroll, .list, .page, .talk, .body, .steps", can = (el, by) => by > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;

/// Lets the wheel move the part under the pointer. A push that began on the page stays with the page, also when a window comes under the pointer.
export function wheel(box, calm) {
  let part = null, last = 0, to = 0, runs = false;
  const step = () => { const left = to - part.scrollTop; part.scrollTop += Math.abs(left) < 1.5 ? left : left * .3; const at = part.scrollTop; if (Math.abs(to - at) < 1 || Math.abs(left) < 1.5) return void (runs = false); requestAnimationFrame(step); };
  box.addEventListener("wheel", e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const by = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight * .8 : 1), fresh = e.timeStamp - last > 160; last = e.timeStamp;
    if (fresh) { part = null; for (let el = e.target.closest?.(parts); el; el = el.parentElement?.closest(parts)) if (can(el, by)) { part = el; break; } runs = false; if (part) to = part.scrollTop; }
    if (!part?.isConnected) return; e.preventDefault(); e.stopPropagation(); to = Math.min(part.scrollHeight - part.clientHeight, Math.max(0, (runs ? to : part.scrollTop) + by));
    if (calm) part.scrollTop = to; else if (!runs) { runs = true; requestAnimationFrame(step); }
  }, { passive: false, capture: true });
}
