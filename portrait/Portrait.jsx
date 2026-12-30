import React, { useEffect, useRef } from "react";
import {
  blink,
  gaze,
  smile,
  peakSmile,
  timing,
  directionAt,
  tapExpression,
  winkLeft,
  winkRight,
} from "./sequence";

const files = import.meta.glob("./frames/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const source = (id) => files[`./frames/${String(id).padStart(3, "0")}.webp`];

function animate(button, photo) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const center = { dir: "left", level: 0 };
  let target = center,
    direction = center.dir,
    level = 0;
  let clip = null,
    step = 0,
    timer,
    idle,
    idleCount = 0;
  let loading = false,
    visible = false,
    ready = false,
    greeted = false,
    disposed = false;
  let press,
    skipClick = false,
    queued = null,
    request = 0;
  const cache = new Map();
  const decoding = new Map();
  const active = () => visible && !document.hidden && !disposed;

  async function preload(ids) {
    await Promise.all(
      [...new Set(ids)].map(async (id) => {
        if (!id || cache.has(id)) return;
        if (decoding.has(id)) return decoding.get(id);
        const img = new Image();
        img.decoding = "async";
        img.src = source(id);
        const pending = img
          .decode()
          .then(() => {
            if (!disposed) cache.set(id, img);
          })
          .catch(() => {})
          .finally(() => decoding.delete(id));
        decoding.set(id, pending);
        return pending;
      }),
    );
  }

  function show(id) {
    const src = id ? cache.get(id)?.src : source(0);
    if (!src || photo.dataset.frame === String(id)) return;
    photo.src = src;
    photo.dataset.frame = id;
  }

  function scheduleIdle() {
    clearTimeout(idle);
    if (!active() || reduced.matches || !ready || press) return;
    idle = setTimeout(
      () => {
        target = center;
        play(++idleCount % 3 === 0 ? smile : blink);
      },
      timing.idle + Math.random() * timing.idleVariation,
    );
  }

  // Only run a timer while a transition is in progress. When changing axes
  // or starting an expression, retrace the current gaze through the center.
  function advance() {
    timer = undefined;
    if (!active()) return;
    const goal = clip || target.dir !== direction ? 0 : target.level;
    if (level !== goal) {
      level += Math.sign(goal - level);
      show(gaze[direction][level]);
      timer = setTimeout(advance, timing.turn);
    } else if (clip) {
      const id = clip[step++];
      show(id);
      if (step === clip.length) {
        clip = queued;
        queued = null;
        step = 0;
        if (!clip) scheduleIdle();
      }
      timer = setTimeout(
        advance,
        id === peakSmile
          ? timing.holdSmile
          : id === 204 || id === 214
            ? timing.holdWink
            : timing.frame,
      );
    } else if (direction !== target.dir) {
      direction = target.dir;
      advance();
    }
  }

  function play(sequence) {
    if (!active()) return;
    if (clip) {
      if (clip !== sequence) queued = sequence;
      return;
    }
    clearTimeout(idle);
    clearTimeout(timer);
    clip = sequence;
    step = 0;
    advance();
  }

  function aim(next) {
    target = next;
    if (!clip && timer === undefined) advance();
  }

  function move(e) {
    if (!active() || !ready || reduced.matches || !e.isPrimary) return;
    if (e.pointerType === "touch" && !button.contains(e.target)) return;
    if (press && e.pointerId === press.id) {
      if (!press.drag && performance.now() - press.start >= timing.press)
        return;
      if (
        !press.drag &&
        Math.hypot(e.clientX - press.x, e.clientY - press.y) < 9
      )
        return;
      press.drag = true;
    }
    const rect = button.getBoundingClientRect();
    aim(directionAt(e.clientX, e.clientY, rect, target.dir));
    if (!clip) scheduleIdle();
  }

  // Stay centered on a long press. A quick horizontal swipe directs the gaze
  // instead. Neither gesture should also trigger the browser's synthetic click.
  function down(e) {
    if (!active() || !e.isPrimary || e.button !== 0) return;
    skipClick = false;
    if (reduced.matches) return;
    press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      start: performance.now(),
      drag: false,
    };
    button.setPointerCapture(e.pointerId);
    clearTimeout(idle);
    aim(center);
  }
  function release(e) {
    if (!press || e.pointerId !== press.id) return;
    skipClick = press.drag || performance.now() - press.start >= timing.press;
    press = null;
    if (e.pointerType === "touch") aim(center);
    else move(e);
    if (!clip) scheduleIdle();
  }
  function reset() {
    if (press) skipClick = true;
    press = null;
    aim(center);
    if (!clip) scheduleIdle();
  }
  async function respond(sequence) {
    const token = ++request;
    const still = sequence === smile ? peakSmile : sequence[3];
    // Wink frames are only fetched if the visitor asks for a wink.
    await preload(reduced.matches ? [still] : sequence);
    if (!active() || token !== request) return;
    idleCount = 0;
    if (reduced.matches) {
      clearTimeout(timer);
      show(still);
      timer = setTimeout(
        () => {
          timer = undefined;
          show(0);
        },
        sequence === smile ? 950 : 380,
      );
    } else play(sequence);
  }
  function click(e) {
    if (e.detail && skipClick) {
      skipClick = false;
      return;
    }
    respond(
      e.detail
        ? tapExpression(e.clientX, e.clientY, button.getBoundingClientRect())
        : smile,
    );
  }
  function keyboard(e) {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    respond(e.key === "ArrowLeft" ? winkLeft : winkRight);
  }

  function sync() {
    if (!active() || reduced.matches) {
      clearTimeout(timer);
      clearTimeout(idle);
      timer = undefined;
      ++request;
      queued = null;
      press = null;
      target = center;
      level = 0;
      clip = null;
      show(0);
    } else if (!loading) {
      loading = true;
      load();
    } else if (ready && !greeted) {
      greeted = true;
      play(smile);
    } else if (ready && !clip) {
      scheduleIdle();
    }
  }

  async function load() {
    await preload(smile);
    if (disposed) return;
    const rest = preload([...blink, ...Object.values(gaze).flat()]);
    ready = true;
    sync();
    await rest;
    if (active() && !clip) show(gaze[direction][level]);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(button);
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  window.addEventListener("pointermove", move, options);
  button.addEventListener("pointerdown", down, options);
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", reset, options);
  window.addEventListener("blur", reset, options);
  document.documentElement.addEventListener("pointerleave", reset, options);
  document.addEventListener("visibilitychange", sync, options);
  reduced.addEventListener("change", sync, options);
  button.addEventListener("click", click, options);
  button.addEventListener("keydown", keyboard, { signal: listeners.signal });
  return () => {
    disposed = true;
    listeners.abort();
    observer.disconnect();
    clearTimeout(idle);
    clearTimeout(timer);
    cache.clear();
  };
}

export function Portrait({ vi }) {
  const button = useRef(null);
  const photo = useRef(null);
  useEffect(() => animate(button.current, photo.current), []);
  const label = vi ? "Nhấn để An mỉm cười" : "Click to make An smile";
  const help = vi
    ? "Chạm để cười · Giữ để nhìn thẳng · Chạm vào mắt để nháy mắt"
    : "Tap to smile · Hold for eye contact · Tap an eye to wink";
  return (
    <button
      type="button"
      ref={button}
      className="art"
      title={help}
      aria-description={
        vi
          ? "Dùng phím mũi tên trái hoặc phải để An nháy mắt."
          : "Use the left or right arrow key to wink."
      }
      aria-keyshortcuts="ArrowLeft ArrowRight"
      aria-label={label}
    >
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="shoulder" clipPathUnits="objectBoundingBox">
            <path d="M0 0H1V.64H.79V.76C.944 .833 .961 .875 .98 1H.02C.04 .884 .06 .84 .205 .775V.64H0Z" />
          </clipPath>
        </defs>
      </svg>
      <img
        ref={photo}
        width="720"
        height="720"
        src={source(0)}
        data-frame="0"
        alt="Trần Ngọc An"
        fetchPriority="high"
        draggable="false"
      />
    </button>
  );
}
