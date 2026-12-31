import React, { useEffect, useRef } from "react";
import portrait from "./portrait/frames/000.webp";

export function About({ t }) {
  const canvas = useRef(null);
  const photo = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const image = photo.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const { width, height } = surface;
    const pointer = { x: -1000, y: -1000 };
    let points = [];
    let frame = 0;
    let visible = false;
    let dispersion = 1;
    let exit = 0;
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const ease = (n) => {
      const t = clamp(n);
      return t * t * (3 - 2 * t);
    };
    function draw(now = performance.now()) {
      frame = 0;
      if (!visible || motion.matches || !points.length) return;
      surface.dataset.ready = "";
      const rect = surface.getBoundingClientRect();
      const entry = ease((innerHeight * 0.96 - rect.top) / Math.min(rect.height * 0.66, innerHeight * 0.49));
      const departure = ease((innerHeight * 0.35 - rect.bottom) / (innerHeight * 0.32));
      exit += (departure - exit) * 0.15;
      dispersion += (Math.max(1 - entry, exit) - dispersion) * 0.15;
      const scatter = dispersion ** 1.35;
      ctx.globalAlpha = (0.4 + entry * 0.6) * (1 - exit);
      const time = now / 1000;
      ctx.clearRect(0, 0, width, height);
      for (const point of points) {
        const dx = point.x - pointer.x;
        const dy = point.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = Math.max(0, 1 - distance / 48) * 31;
        point.a += (point.x + point.offsetX * scatter + Math.sin(time * 1.65 + point.phase) * 1.5 + dx / Math.max(distance, 1) * push - point.a) * 0.15;
        point.b += (point.y + point.offsetY * scatter + Math.cos(time * 1.25 + point.phase) * 1.7 - exit * 54 + dy / Math.max(distance, 1) * push - point.b) * 0.15;
        ctx.fillStyle = point.color;
        ctx.fillRect(point.a, point.b, 2.5, 2.5);
      }
      frame = requestAnimationFrame(draw);
    }
    function update() {
      if (motion.matches) delete surface.dataset.ready;
      if (visible && !frame) draw();
    }
    function sample() {
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      ctx.globalAlpha = 1;
      ctx.drawImage(image, (width - w) / 2, height - h, w, h);
      const { data } = ctx.getImageData(0, 0, width, height);
      points = [];
      for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
          const i = (y * width + x) * 4;
          if (data[i + 3] < 160) continue;
          points.push({
            x, y, a: x, b: y,
            phase: x * 0.021 + y * 0.027,
            offsetX: (Math.random() - 0.5) * width * 1.15,
            offsetY: (Math.random() - 0.5) * height * 1.15,
            color: `rgb(${data[i]}, ${data[i + 1]}, ${data[i + 2]})`,
          });
        }
      }
      ctx.clearRect(0, 0, width, height);
      update();
    }
    function move(event) {
      const rect = surface.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) * width / rect.width;
      pointer.y = (event.clientY - rect.top) * height / rect.height;
    }
    function reset() {
      pointer.x = pointer.y = -1000;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        // Prepare the correct end state before the next scroll into view.
        exit = entry.boundingClientRect.bottom <= 0 ? 1 : 0;
        dispersion = 1;
      }
      update();
    });
    observer.observe(surface);
    motion.addEventListener("change", update);
    surface.addEventListener("pointermove", move);
    surface.addEventListener("pointerdown", move);
    surface.addEventListener("pointerleave", reset);
    surface.addEventListener("pointerup", reset);
    surface.addEventListener("pointercancel", reset);
    image.addEventListener("load", sample);
    if (image.complete && image.naturalWidth) sample();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", update);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerdown", move);
      surface.removeEventListener("pointerleave", reset);
      surface.removeEventListener("pointerup", reset);
      surface.removeEventListener("pointercancel", reset);
      image.removeEventListener("load", sample);
    };
  }, []);

  return (
    <section id="about-me" className="wrap about-me" data-section>
      <div data-reveal>
        <h2>{t("About me", "Về mình")}<span>.</span></h2>
        <p className="about-lead">{t("I’m An, a software developer in Da Nang who works primarily with React.", "Mình là An, software developer ở Đà Nẵng, làm việc chủ yếu với React.")}</p>
        <p>{t("At AvePoint, I build interfaces for vessel management and coordinate a four-person module team. Outside work, I build tools for my family and websites for local stays.", "Tại AvePoint, mình phát triển giao diện quản lý tàu và điều phối nhóm 4 người phụ trách một module. Ngoài công việc, mình làm ứng dụng cho gia đình và website cho các homestay.")}</p>
        <a href="#about">{t("Explore my experience", "Xem kinh nghiệm làm việc")}</a>
      </div>
      <figure className="particle-portrait">
        <div>
          <img ref={photo} src={portrait} loading="lazy" alt={t("Portrait of Trần Ngọc An", "Chân dung Trần Ngọc An")} />
          <canvas ref={canvas} width="350" height="350" aria-hidden="true" />
        </div>
        <figcaption>{t("Move your pointer or touch the portrait to scatter the particles.", "Rê chuột hoặc chạm vào chân dung để làm các hạt tách ra.")}</figcaption>
      </figure>
    </section>
  );
}
