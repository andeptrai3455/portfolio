import { useLayoutEffect } from "react";

const clamp = (n, end = 1) => Math.max(0, Math.min(n, end));

function dimensions(work) {
  const stage = work.querySelector(".stage");
  const start =
    work.getBoundingClientRect().top +
    window.scrollY -
    parseFloat(getComputedStyle(stage).top);
  return { start, distance: work.offsetHeight - stage.offsetHeight };
}

// The scrollbar stays native. Clicks, keyboard navigation and scrolling all
// use the same vertical positions, even after the viewport changes.
export function scrollToSlide(work, index, count) {
  const { start, distance } = dimensions(work);
  window.scrollTo({
    top: start + (distance * index) / (count - 1),
    behavior: "smooth",
  });
}

// Interpolate the rail only while it moves. When the reader pauses partway
// through a transition, settle the artwork without changing the scroll position.
function projectMotion(work, setSlide) {
  const stage = work.querySelector(".stage");
  const cards = work.querySelectorAll(".card");
  const rail = work.querySelector(".rail");
  let frame,
    idle,
    previousTime,
    current = 0,
    target = 0,
    sticky = false;
  function render(time) {
    const elapsed = Math.min(60, Math.max(1, time - previousTime));
    previousTime = time;
    const delta = target - current;
    if (Math.abs(delta) < 0.001) {
      current = target;
      frame = 0;
    } else {
      current += delta * (1 - Math.exp(-elapsed / 62));
      frame = requestAnimationFrame(render);
    }
    const selected = Math.round(current);
    rail.style.setProperty("--slide", current);
    const transferFocus =
      sticky && document.activeElement?.matches(".card:focus-visible");
    cards.forEach((card, i) => {
      const inactive = sticky && i !== selected;
      if (card.inert !== inactive) card.inert = inactive;
      card.style.setProperty(
        "--depth",
        sticky ? Math.min(1, Math.abs(i - current)) : 0,
      );
    });
    if (transferFocus && document.activeElement !== cards[selected]) {
      cards[selected].focus({ preventScroll: true });
    }
    setSlide(selected);
  }
  function start() {
    if (frame) return;
    previousTime = performance.now();
    frame = requestAnimationFrame(render);
  }
  function update(y) {
    const pinned = getComputedStyle(stage).position === "sticky";
    clearTimeout(idle);
    if (!pinned) {
      if (sticky) {
        cancelAnimationFrame(frame);
        current = target = 0;
        sticky = false;
        render(performance.now());
      }
      return;
    }
    const { start: top, distance } = dimensions(work);
    const raw = clamp((y - top) / distance) * (cards.length - 1);
    const index = Math.floor(raw);
    const t = clamp((raw - index - 0.13) / 0.74);
    target = index + t * t * (3 - 2 * t);
    if (!sticky) {
      sticky = true;
      current = target;
      render(performance.now());
    } else if (target !== current) start();
    if (!Number.isInteger(target)) {
      idle = setTimeout(() => {
        target = Math.round(target);
        start();
      }, 180);
    }
  }
  return {
    update,
    dispose() {
      clearTimeout(idle);
      cancelAnimationFrame(frame);
    },
  };
}

export function usePageMotion(page, lang, setSection, setSlide) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const progressBar = document.querySelector(".progress");
    const sections = Array.from(
      document.querySelectorAll("main [data-section]"),
    );
    const work = document.querySelector("#work");
    const hero = document.querySelector("#home");

    const story = document.querySelector(".opening-story");
    const about = document.querySelector("#about-me");
    const timeline = document.querySelector(".timeline");
    const projects = work && projectMotion(work, setSlide);
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 20px 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => reveal.observe(el));
    let frame = 0;
    function paint() {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const limit = root.scrollHeight - height;
      const progress = limit > 0 ? clamp(y / limit) : 0;
      progressBar.style.setProperty("--read", progress);
      root.classList.toggle("scrolled", y > 8);
      if (!work) {
        setSection(page);
        return;
      }
      let current = "home";
      for (const section of sections) {
        if (
          section.getBoundingClientRect().top < height * 0.36 ||
          progress > 0.999
        )
          current = section.id;
      }
      setSection(current);
      const movement = reduced.matches ? 0 : clamp(y / hero.offsetHeight);
      hero.style.setProperty("--lift", movement);
      if (story && about) {
        const storyRect = story.getBoundingClientRect();
        const aboutRect = about.getBoundingClientRect();
        story.style.setProperty("--story-progress", reduced.matches ? 0 : clamp(-storyRect.top / Math.max(1, storyRect.height - height)));
        about.style.setProperty("--about-crossing", reduced.matches ? 0.5 : clamp((height - aboutRect.top) / (height + aboutRect.height)));
      }
      projects.update(y);
      const rect = timeline.getBoundingClientRect();
      const track = reduced.matches
        ? 1
        : clamp((height * 0.62 - rect.top) / rect.height);
      timeline.style.setProperty("--track", track);
      timeline.querySelectorAll("article").forEach((el) => {
        el.classList.toggle(
          "reached",
          reduced.matches || el.getBoundingClientRect().top < height * 0.62,
        );
      });
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(request);
    observer.observe(document.body);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduced.addEventListener("change", request);
    paint();
    return () => {
      projects?.dispose();
      observer.disconnect();
      reveal.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduced.removeEventListener("change", request);
      cancelAnimationFrame(frame);
    };
  }, [page, lang, setSection, setSlide]);
}
