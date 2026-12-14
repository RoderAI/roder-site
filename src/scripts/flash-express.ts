// The HTML poster is also the final frame. Play the short sequence once,
// then release its layers and leave the normal page completely still.
for (const art of document.querySelectorAll<HTMLElement>("flash-express")) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const control = art.parentElement?.querySelector<HTMLButtonElement>(".express-control");
  const poster = art.querySelector("img")!;
  const template = art.querySelector("template")!;
  let scene: SVGSVGElement | undefined;
  let hasPlayed = false;
  let paused = false;
  let visible = false;

  function label(state: "Replay" | "Resume" | "Pause") {
    if (!control) return;
    control.hidden = motion.matches;
    control.dataset.action = state;
    control.setAttribute("aria-label", state + " train animation");
    control.title = state + " train animation";
  }

  function finish() {
    scene?.remove();
    scene = undefined;
    paused = false;
    art.dataset.ready = "";
    label("Replay");
  }

  function play() {
    if (scene || motion.matches) return;
    hasPlayed = true;
    scene = template.content.querySelector("svg")!.cloneNode(true) as SVGSVGElement;
    scene.addEventListener("animationend", (event) => {
      if (event.target === scene) finish();
    });
    art.append(scene);
    art.dataset.ready = "";
    label("Pause");
  }

  function update() {
    if (motion.matches) {
      hasPlayed = true;
      finish();
      return;
    }
    if (!scene && hasPlayed) label("Replay");
    const onScreen = visible && !document.hidden;
    if (!hasPlayed && onScreen && loaded) play();
    if (scene) scene.classList.toggle("express-paused", paused || !onScreen);
  }

  let loaded = false;
  async function prepare() {
    const valley = new Image();
    valley.src = template.content.querySelector("image")!.getAttribute("href")!;
    try {
      await Promise.all([valley.decode(), poster.decode()]);
      loaded = true;
      update();
    } catch {
      art.dataset.ready = "";
    }
  }

  if (motion.matches || !("IntersectionObserver" in window)) {
    art.dataset.ready = "";
    continue;
  }

  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !loaded) void prepare();
    update();
  }, { threshold: 0.12 });
  watch.observe(art);
  control?.addEventListener("click", () => {
    if (!scene) return play();
    paused = !paused;
    label(paused ? "Resume" : "Pause");
    update();
  });
  motion.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
}
