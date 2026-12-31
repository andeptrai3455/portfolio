import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faArrowLeft, faArrowRight, faShip, faHeart, faCheck, faBatteryFull, faWifi, faSignal, faCalendarDays, faBaby, faMicrophone, faLock } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useRef } from "react";

import ocean from "./assets/ocean.webp";
import rirao from "./assets/rirao.jpg";
import { scrollToSlide } from "./motion";

function Phone({ t }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="status">
        9:41 <i />
        <FontAwesomeIcon icon={faSignal} />
        <FontAwesomeIcon icon={faWifi} />
        <FontAwesomeIcon icon={faBatteryFull} />
      </div>
      <strong>
        <FontAwesomeIcon icon={faHeart} fill="currentColor" />
        Chăm Con
      </strong>
      <div className="week">
        <span>{t("Week 24", "Tuần thứ 24")}</span>
        <small>{t("Our little one", "Bé yêu của mình")}</small>
        <div>
          <FontAwesomeIcon icon={faBaby} />
        </div>
      </div>
      <b>{t("Today", "Hôm nay")}</b>
      {[
        [faCalendarDays, t("Book a checkup", "Đặt lịch khám"), t("Dad", "Ba")],
        [faMicrophone, t("Record a message", "Lời nhắn cho bé"), t("Mom", "Mẹ")],
      ].map(([Icon, title, who]) => (
        <div className="task" key={title}>
          <FontAwesomeIcon icon={Icon} />
          <span>
            {title}
            <small>{who}</small>
          </span>
          <FontAwesomeIcon icon={faCheck} />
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
          <FontAwesomeIcon icon={faLock} /> {title}
        </span>
      </div>
      <img alt="" loading="lazy" src={beach} />
      {beach !== rirao && (
        <div className="resort">
          {title}
          <small>VILLA · TAM TIẾN</small>
        </div>
      )}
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
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <button
              aria-label={t("Next project", "Dự án sau")}
              aria-disabled={slide === projects.length - 1}
              onClick={() => next(1)}
            >
              <FontAwesomeIcon icon={faArrowRight} />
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
                    {t("View project", "Xem chi tiết")} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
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
      <FontAwesomeIcon icon={faShip} />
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
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}
