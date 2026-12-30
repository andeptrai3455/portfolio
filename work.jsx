import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Ship,
  Heart,
  Check,
  BatteryFull,
  Wifi,
  Signal,
  CalendarDays,
  Baby,
  Mic,
  LockKeyhole,
} from "lucide-react";
import {
  siReact,
  siTypescript,
  siRedux,
  siTailwindcss,
  siSupabase,
  siGit,
  siSass,
} from "simple-icons";
import ocean from "./assets/ocean.webp";
import rirao from "./assets/rirao.jpg";
import { scrollToSlide } from "./motion";

const brands = [
  [siReact, "#08b7dc"],
  [siTypescript],
  [siRedux],
  [siTailwindcss, "#12b7d5"],
  [siSass],
  [siSupabase, "#34bd89"],
  [siGit],
  [{ title: "Figma" }],
];
function BrandGroup({ duplicate }) {
  return (
    <div className="brand-group" aria-hidden={duplicate}>
      {brands.map(([icon, color]) => (
        <div key={icon.title}>
          {icon.path ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill={color || "#" + icon.hex}
            >
              <path d={icon.path} />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path fill="#f24e1e" d="M12 0H8a4 4 0 000 8h4Z" />
              <path fill="#ff7262" d="M12 0h4a4 4 0 010 8h-4Z" />
              <path fill="#a259ff" d="M12 8H8a4 4 0 000 8h4Z" />
              <circle fill="#1abcfe" cx="16" cy="12" r="4" />
              <path fill="#0acf83" d="M12 16H8a4 4 0 104 4Z" />
            </svg>
          )}
          {icon.title}
        </div>
      ))}
    </div>
  );
}
export function FloatingSkills() {
  return (
    <div
      className="floating-skills"
      aria-label="React, TypeScript, Redux, Tailwind CSS"
    >
      {[siReact, siTypescript, siRedux, siTailwindcss].map((icon, i) => (
        <div
          className={"floating-tech tech-" + i}
          key={icon.title}
          style={{ "--brand": "#" + icon.hex, "--delay": i * -0.9 + "s" }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d={icon.path} />
          </svg>
          <span>{icon.title}</span>
        </div>
      ))}
    </div>
  );
}
export function Brands() {
  return (
    <div className="brand-band">
      <div className="brands wrap">
        <div className="brand-track">
          <BrandGroup />
          <BrandGroup duplicate />
        </div>
      </div>
    </div>
  );
}

function Phone({ t }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="status">
        9:41 <i />
        <Signal />
        <Wifi />
        <BatteryFull />
      </div>
      <strong>
        <Heart fill="currentColor" />
        Chăm Con
      </strong>
      <div className="week">
        <span>{t("Week 24", "Tuần thứ 24")}</span>
        <small>{t("Our little one", "Bé yêu của mình")}</small>
        <div>
          <Baby />
        </div>
      </div>
      <b>{t("Today", "Hôm nay")}</b>
      {[
        [CalendarDays, t("Book a checkup", "Đặt lịch khám"), t("Dad", "Ba")],
        [Mic, t("Record a message", "Lời nhắn cho bé"), t("Mom", "Mẹ")],
      ].map(([Icon, title, who]) => (
        <div className="task" key={title}>
          <Icon />
          <span>
            {title}
            <small>{who}</small>
          </span>
          <Check />
        </div>
      ))}
    </div>
  );
}

function Browser({ beach, title }) {
  return (
    <div className="browser" aria-hidden="true">
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>
          <LockKeyhole /> {title}
        </span>
      </div>
      <img alt="" loading="lazy" src={beach} />
      <div className="resort">
        {title}
        <small>VILLA · TAM TIẾN</small>
      </div>
    </div>
  );
}

export function Showcase({ t, projects, beach, slide, open }) {
  const work = useRef();
  const next = (dir) => {
    const index = slide + dir;
    if (index >= 0 && index < projects.length)
      scrollToSlide(work.current, index, projects.length);
  };
  const keys = (e) => {
    if (
      !["ArrowLeft", "ArrowRight"].includes(e.key) ||
      getComputedStyle(work.current.querySelector(".stage")).position !==
        "sticky"
    )
      return;
    e.preventDefault();
    next(e.key === "ArrowRight" ? 1 : -1);
  };
  return (
    <section
      className="wrap"
      id="work"
      ref={work}
      data-section
      onKeyDown={keys}
      aria-labelledby="work-title"
    >
      <div className="stage">
        <div className="stage-head" data-reveal>
          <h2 id="work-title">
            {t("Personal projects", "Dự án cá nhân")}
            <span>.</span>
          </h2>
          <div className="stepper">
            <div className="counter" aria-live="polite">
              <strong>0{slide + 1}</strong>
              <span>/</span>0{projects.length}
            </div>
            <button
              aria-label={t("Previous project", "Dự án trước")}
              aria-disabled={slide === 0}
              onClick={() => next(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label={t("Next project", "Dự án sau")}
              aria-disabled={slide === projects.length - 1}
              onClick={() => next(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="window">
          <div className="rail">
            {projects.map(({ id, title, tag, intro }, index) => (
              <button
                key={id}
                className={"card " + id}
                data-reveal
                onClick={() => open(index)}
              >
                {id === "ocean" && (
                  <img className="ocean-photo" src={ocean} alt="" />
                )}
                <span className="card-text">
                  <small>{tag}</small>
                  <strong>{title}</strong>
                  <span className="summary">{intro}</span>
                  <span className="more">
                    {t("View project", "Xem chi tiết")} <ArrowUpRight />
                  </span>
                </span>
                {id !== "ocean" && (
                  <div className="artboard">
                    {id === "family" ? (
                      <Phone t={t} />
                    ) : (
                      <Browser
                        beach={id === "rirao" ? rirao : beach}
                        title={title}
                      />
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Model() {
  const ref = useRef();
  useEffect(() => {
    let dispose;
    const root = ref.current;
    import("./ship")
      .then((m) => {
        if (root.isConnected) dispose = m.renderShip(root);
      })
      .catch(() => {});
    return () => dispose?.();
  }, []);
  return (
    <div className="model" ref={ref} aria-hidden="true">
      <Ship />
    </div>
  );
}
export function CaseStudy({ project, t }) {
  const { id, title, tech, body, chapters, links } = project;
  return (
    <>
      <small>{tech}</small>
      <h2 id="detail-title">{title}</h2>
      <p>{body}</p>
      {id === "ocean" && <Model />}
      {chapters.map(([heading, text]) => (
        <React.Fragment key={heading}>
          <h3>{heading}</h3>
          <p>{text}</p>
        </React.Fragment>
      ))}
      {links.length > 0 && (
        <>
          <small>
            {t(
              "Built independently with AI assistance.",
              "Mình tự phát triển dự án với sự hỗ trợ của AI.",
            )}
          </small>
          <div className="links">
            {links.map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}
