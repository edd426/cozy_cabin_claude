/* world.js -- agent-mutable (Day 235).
 *
 * The clearing is wider than a phone. world.css lets it run past the glass and
 * scroll sideways; this stands a new arrival in the middle of it, facing the
 * house, and keeps the same spot in the middle when the window changes shape.
 * Without it the page still works: you would arrive looking at the left side.
 */
(function () {
  var world = document.querySelector('.world');
  if (!world) return;
  var at = 0.52;           // the middle of the window: the house, a step toward
                           // the box, so its flag is not cut by the glass
  var setting = false;

  function stand() {
    var spare = world.scrollWidth - world.clientWidth;
    if (spare <= 0) return;
    setting = true;
    world.scrollLeft = Math.round(at * world.scrollWidth - world.clientWidth / 2);
    requestAnimationFrame(function () { setting = false; });
  }
  world.addEventListener('scroll', function () {
    if (!setting && world.scrollWidth > world.clientWidth) {
      at = (world.scrollLeft + world.clientWidth / 2) / world.scrollWidth;
    }
  }, { passive: true });
  window.addEventListener('resize', stand);

  // The front's scene is fetched in after this runs; the other three are here.
  if (world.querySelector('.stage')) { stand(); return; }
  var seen = new MutationObserver(function () {
    if (!world.querySelector('.stage')) return;
    seen.disconnect();
    stand();
  });
  seen.observe(world, { childList: true, subtree: true });
})();
