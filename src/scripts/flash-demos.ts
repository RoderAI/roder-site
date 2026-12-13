// Keep controls below the composer, where they won't cover the actions being demonstrated.
// Without JS or in full screen, the browser's own video controls take over.
function enhanceClip(panel: HTMLElement) {
  const video = panel.querySelector("video")!;
  const controls = panel.querySelector<HTMLElement>(".clip-controls")!;
  const toggle = controls.querySelector<HTMLButtonElement>(".clip-toggle")!;
  const slider = controls.querySelector("input")!;
  const time = controls.querySelector("span")!;
  const expand = controls.querySelector<HTMLButtonElement>(".clip-fullscreen")!;

  const clock = (seconds: number) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;
  function updateTime() {
    const duration = video.duration || Number(slider.max);
    const position = video.currentTime;
    slider.max = String(duration);
    slider.value = String(position);
    slider.style.setProperty("--played", `${100 * position / duration}%`);
    slider.setAttribute("aria-valuetext", `${clock(position)} of ${clock(duration)}`);
    time.textContent = `${clock(position)} / ${clock(duration)}`;
  }
  function updateButton() {
    toggle.setAttribute("aria-label", video.paused ? "Play demo" : "Pause demo");
    toggle.classList.toggle("playing", !video.paused);
  }
  function togglePlay() {
    if (video.paused) play(video);
    else video.pause();
  }

  video.addEventListener("play", updateButton);
  video.addEventListener("pause", updateButton);
  video.addEventListener("timeupdate", updateTime);
  video.addEventListener("loadedmetadata", updateTime);
  slider.addEventListener("input", () => {
    video.preload = "metadata";
    video.currentTime = slider.valueAsNumber;
    updateTime();
  });
  toggle.addEventListener("click", togglePlay);
  video.addEventListener("click", () => {
    if (!video.controls) togglePlay();
  });
  if (document.fullscreenEnabled) {
    expand.addEventListener("click", () => video.requestFullscreen().catch(() => {
      video.controls = true;
    }));
    video.addEventListener("fullscreenchange", () => {
      video.controls = document.fullscreenElement === video;
    });
  } else {
    const ios = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (ios.webkitEnterFullscreen) {
      expand.addEventListener("click", () => {
        if (video.readyState) ios.webkitEnterFullscreen!();
        else {
          video.addEventListener("loadedmetadata", () => ios.webkitEnterFullscreen!(), { once: true });
          play(video);
        }
      });
    } else expand.hidden = true;
  }
  updateTime();
  video.controls = false;
  controls.hidden = false;
  return video;
}

function play(video: HTMLVideoElement) {
  // Autoplay may be blocked in Low Power Mode. The play button stays available.
  video.play().catch(() => {});
}

const section = document.querySelector<HTMLElement>(".flash-demos")!;
const picker = section.querySelector<HTMLElement>(".clip-picker")!;
const buttons = Array.from(picker.querySelectorAll("button"));
const panels = Array.from(section.querySelectorAll("figure"));
const videos = panels.map(enhanceClip);
let current = 0;

function select(index: number) {
  if (index !== current) videos[current].pause();
  current = index;
  panels.forEach((panel, i) => {
    panel.hidden = i !== current;
    buttons[i].setAttribute("aria-pressed", String(i === current));
  });
}

select(0);
picker.hidden = false;
buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    select(index);
    play(videos[current]);
  });
  button.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    buttons[(index + direction + buttons.length) % buttons.length].focus();
  });
});
document.querySelector(".flash-watch")?.addEventListener("click", () => {
  // Wait until the browser has followed the #demos fragment before focusing.
  requestAnimationFrame(() => buttons[current].focus({ preventScroll: true }));
  play(videos[current]);
});

const autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches
  && !(navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData;
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) {
    if (!document.fullscreenElement) videos[current].pause();
  } else if (autoplay && entry.intersectionRatio >= 0.45 && videos.every(video => !video.played.length)) {
    play(videos[current]);
  }
}, { threshold: [0, 0.45] });
observer.observe(section);
