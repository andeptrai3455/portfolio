import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun, faArrowDown, faArrowUpRightFromSquare, faDownload, faBriefcase, faBars, faXmark, faArrowUp, faFish, faGlobe } from "@fortawesome/free-solid-svg-icons";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/inter";
import "@fontsource/caveat/latin-500.css";
import "./style.css";
import "./coast.css";
import { usePageMotion } from "./motion";
import { Showcase, CaseStudy } from "./work";
import { Career, Skills } from "./career";
import { About } from "./about";
import { Journal, Note } from "./journal";
import { content } from "./data";
import { Portrait } from "./portrait/Portrait";
const offline = import.meta.env.MODE === "offline";
const assets = offline
  ? __PORTFOLIO_FILES__
  : {
      logo: "/an.svg",
      beach: "/beach.jpg",
      VI: "/cv/Tran-Ngoc-An-VI.pdf",
      EN: "/cv/Tran-Ngoc-An-EN.pdf",
    };
const anchor = offline ? "#" : "/#";
const email = "antran.tk4@gmail.com";
const facebook = "https://www.facebook.com/tranngoc.an.39904";
const zalo = "https://zalo.me/0386187022";
function Clock() {
  const [time, set] = useState(new Date());
  useEffect(() => {
    let id = setInterval(() => set(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return time.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
  });
}
// Some file viewers and private windows block storage entirely.
function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    return null;
  }
}
function route() {
  if (offline) return location.hash === "#blog" ? "blog" : "home";
  if (/^\/blog\/?$/.test(location.pathname)) return "blog";
  return ["/", "/index.html"].includes(location.pathname) ? "home" : "missing";
}
function App() {
  const [page, setPage] = useState(route);
  const [slide, setSlide] = useState(0);

  const [vi, setVi] = useState(() =>
      (preference("lang") || navigator.language).startsWith("vi"),
    ),
    [dark, setDark] = useState(() => preference("theme") === "dark"),
    [sound, setSound] = useState(false),
    [menu, setMenu] = useState(false),
    [modal, setModal] = useState(null),
    [active, setActive] = useState("home"),
    [fish, setFish] = useState(false),
    [draft, setDraft] = useState("");
  const dialog = useRef(),
    audio = useRef();
  const t = (a, b) => (vi ? b : a),
    { jobs, projects, posts, skills } = content(t);
  const nav = {
    home: t("Home", "Trang chủ"),
    "about-me": t("About me", "Về mình"),
    about: t("Experience", "Kinh nghiệm"),
    work: t("Projects", "Dự án"),
    skills: t("Skills", "Kỹ năng"),
    ...(email ? { contact: t("Contact", "Liên hệ") } : {}),
  };
  useEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.documentElement.classList.toggle("dark", dark);
  }, [vi, dark]);
  useEffect(() => {
    if (modal) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    } else dialog.current.close();
  }, [modal]);
  usePageMotion(page, vi, setActive, setSlide);
  useEffect(() => {
    document.title =
      (page === "blog" ? "Blog · " : "") + "Trần Ngọc An — Software Developer";
    const jump = document.getElementById(location.hash.slice(1));
    if (jump)
      requestAnimationFrame(() => jump.scrollIntoView({ behavior: "instant" }));
  }, [page]);
  useEffect(() => {
    const change = () => {
      setPage(route());
      setMenu(false);
      setModal(null);
    };
    const escape = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  function click(on) {
    if (!on) return;
    let c = (audio.current ??= new AudioContext()),
      o = c.createOscillator(),
      g = c.createGain();
    o.frequency.value = 720;
    g.gain.value = 0.045;
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.09);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.1);
  }
  function swim() {
    setFish(true);
    setTimeout(() => setFish(false), 7200);
  }

  const language = vi ? "VI" : "EN";
  return (
    <div
      onClick={(e) => {
        if (e.target.closest("button,a,summary") && !e.target.closest(".sound"))
          click(sound);
      }}
    >
      <header>
        <div className="progress" />
        <div className="wrap bar">
          <a
            href={anchor + "home"}
            aria-label="Trần Ngọc An"
            onClick={() => setMenu(false)}
          >
            <img className="logo" alt="Trần Ngọc An" src={assets.logo} />
          </a>
          <nav className={menu ? "open" : ""}>
            {Object.entries(nav).map(([id, n]) => (
              <a
                key={id}
                className={active === id ? "active" : ""}
                aria-current={active === id ? "location" : undefined}
                href={anchor + id}
                onClick={() => setMenu(false)}
              >
                {n}
              </a>
            ))}
            <a
              aria-current={page === "blog" ? "page" : undefined}
              className={"blog-link " + (page === "blog" ? "active" : "")}
              href={offline ? "#blog" : "/blog"}
              target={!offline && page !== "blog" ? "_blank" : undefined}
              rel="noopener"
              onClick={() => setMenu(false)}
            >
              Blog{page !== "blog" && !offline && <FontAwesomeIcon icon={faArrowUpRightFromSquare} />}
            </a>
          </nav>
          <div className="tools">
            <button
              className="sound"
              aria-pressed={sound}
              title={t("Sound", "Âm thanh")}
              onClick={() => {
                setSound(!sound);
                click(!sound);
              }}
            >
              {[7, 14, 20, 10, 6].map((h) => (
                <i
                  key={h}
                  style={{ height: h, animationDelay: -h / 10 + "s" }}
                />
              ))}
            </button>
            <button
              title={t("Dark mode", "Chế độ tối")}
              aria-pressed={dark}
              onClick={() => {
                setDark(!dark);
                preference("theme", dark ? "light" : "dark");
              }}
            >
              {dark ? <FontAwesomeIcon icon={faSun} /> : <FontAwesomeIcon icon={faMoon} />}
            </button>
            <button
              className="lang"
              title={t("Switch to Vietnamese", "Chuyển sang tiếng Anh")}
              onClick={() => {
                setVi(!vi);
                preference("lang", vi ? "en" : "vi");
              }}
            >
              <FontAwesomeIcon icon={faGlobe} />
              {vi ? "VI" : "EN"}
            </button>
            <button
              className="mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <FontAwesomeIcon icon={faXmark} /> : <FontAwesomeIcon icon={faBars} />}
            </button>
          </div>
        </div>
      </header>
      {page === "blog" ? (
        <Journal
          t={t}
          posts={posts}
          home={anchor + "home"}
          open={(i) => setModal({ kind: "post", i })}
        />
      ) : page === "missing" ? (
        <main className="wrap hero">
          <div>
            <h1>
              404<span>.</span>
            </h1>
            <a href="/">← {nav.home}</a>
          </div>
          <Portrait vi={vi} />
        </main>
      ) : (
        <main>
          <div className="opening-story">
            <div className="story-depth" aria-hidden="true"><div /></div>
          <div className="coast" id="home" data-section>
            <div className="hero wrap">
              <div className="intro">
                <div className="location">
                  <i />
                  {t("Da Nang, Vietnam", "Đà Nẵng, Việt Nam")} <b>/</b>{" "}
                  <Clock />
                </div>
                <h1>
                  Trần Ngọc An<span>.</span>
                </h1>
                <h2>Software Developer</h2>
                <p>
                  {t(
                    "I build React interfaces at AvePoint and coordinate a team of four on a vessel management platform.",
                    "Mình phát triển giao diện với React tại AvePoint và phụ trách nhóm 4 người trong dự án quản lý tàu.",
                  )}
                </p>
                <div className="actions">
                  <a className="cta" href="#about">
                    {t("Experience", "Kinh nghiệm")} <FontAwesomeIcon icon={faArrowDown} />
                  </a>
                  {assets[language] ? (
                    <a
                      className="outline"
                      download={`Tran-Ngoc-An-${language}.pdf`}
                      href={assets[language]}
                    >
                      {t("Download CV", "Tải CV")}
                      <FontAwesomeIcon icon={faDownload} />
                    </a>
                  ) : (
                    <a className="outline" href="#about">
                      {t("Experience", "Kinh nghiệm")}
                      <FontAwesomeIcon icon={faBriefcase} />
                    </a>
                  )}
                </div>
              </div>
              <div className="portrait">
                <Portrait vi={vi} />
                <div className="signature">
                  Lionel Tran
                  <svg viewBox="0 0 90 58" fill="none" aria-hidden="true">
                    <path
                      pathLength="1"
                      d="M83 3C81 28 54 33 54 19C54 6 81 21 62 39C49 51 23 49 5 37M20 35L4 37L12 51"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <About t={t} />
          <Career t={t} jobs={jobs} open={() => setModal({ i: 0 })} />
          </div>
          <Showcase
            t={t}
            projects={projects.filter((project) => project.id !== "ocean")}
            slide={slide}
            beach={assets.beach}
            open={(i) => setModal({ i: i + 1 })}
          />
          <Skills {...{ t, skills, swim }} />
          <section className="wrap resume" id="resume" data-reveal>
            <h2>
              {t("Résumé", "Hồ sơ ứng tuyển")}
              <span>.</span>
            </h2>
            {["VI", "EN"].map((lang) => (
              <div className="document" key={lang}>
                <a
                  href={assets[lang]}
                  target="_blank"
                  rel="noopener"
                  onClick={(event) => {
                    if (offline) {
                      event.preventDefault();
                      const bytes = Uint8Array.from(
                        atob(assets[lang].split(",")[1]),
                        (c) => c.charCodeAt(0),
                      );
                      const url = URL.createObjectURL(
                        new Blob([bytes], { type: "application/pdf" }),
                      );
                      window.open(url, "_blank", "noopener");
                      setTimeout(() => URL.revokeObjectURL(url), 60000);
                    }
                  }}
                >
                  {lang === "VI" ? "Tiếng Việt" : "English"} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
                <a href={assets[lang]} download={`Tran-Ngoc-An-${lang}.pdf`}>
                  {t("Download PDF", "Tải PDF")} <FontAwesomeIcon icon={faDownload} />
                </a>
              </div>
            ))}
          </section>
          {email && (
            <section className="wrap" id="contact" data-section data-reveal>
              <h2>
                {t("Let’s work together", "Cùng làm việc nhé")}
                <span>.</span>
              </h2>
              <div className="contact">
                <div>
                  <p>
                    {t(
                      "I’m open to frontend roles and conversations about React.",
                      "Mình sẵn sàng trao đổi về cơ hội làm việc ở vị trí Frontend Developer.",
                    )}
                  </p>
                  <a href={"mailto:" + email}>{email} ↗</a>
                  {(facebook || zalo) && (
                    <p>
                      {facebook && <a href={facebook}>Facebook ↗</a>}{" "}
                      {zalo && <a href={zalo}>Zalo ↗</a>}
                    </p>
                  )}
                </div>
                <form
                  onChange={() => setDraft("")}
                  onSubmit={(e) => {
                    e.preventDefault();
                    let { name, from, message } = Object.fromEntries(
                      new FormData(e.target),
                    );
                    let link =
                      "mailto:" +
                      email +
                      "?subject=" +
                      encodeURIComponent("Portfolio — " + name) +
                      "&body=" +
                      encodeURIComponent(
                        message + "\n\n" + name + " · " + from,
                      );
                    setDraft(link);
                    location.href = link;
                  }}
                >
                  <input
                    required
                    name="name"
                    placeholder={t("Your name", "Họ tên")}
                  />
                  <input
                    required
                    type="email"
                    name="from"
                    placeholder="Email"
                  />
                  <textarea
                    required
                    name="message"
                    placeholder={t("Message", "Lời nhắn")}
                  />
                  <button className="cta">
                    {t("Open email draft", "Mở thư nháp")}
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                  </button>
                  {draft && (
                    <p>
                      {t(
                        "Send in your email app. If it did not open, write to ",
                        "Gửi trong ứng dụng email. Nếu ứng dụng không mở, hãy gửi đến ",
                      )}
                      {email}
                    </p>
                  )}
                </form>
              </div>
            </section>
          )}
          <footer className="wrap">
            © {new Date().getFullYear()} Trần Ngọc An
            <a href="#home">
              {t("Back to top", "Lên đầu trang")} <FontAwesomeIcon icon={faArrowUp} />
            </a>
          </footer>
        </main>
      )}
      {fish && (
        <div className="fish">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <FontAwesomeIcon icon={faFish}
              key={i}
              style={{
                top: 14 * i + 9 + "%",
                animationDelay: i * 0.29 + "s",
                width: 35 + i * 9,
                height: 70,
              }}
            />
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClose={() => setModal(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setModal(null);
        }}
      >
        {modal && (
          <>
            <button
              className="close"
              aria-label={t("Close", "Đóng")}
              onClick={() => setModal(null)}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <div className="inner">
              {modal.kind === "post" ? (
                <Note posts={posts} i={modal.i} t={t} />
              ) : (
                <CaseStudy project={projects[modal.i]} t={t} />
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
