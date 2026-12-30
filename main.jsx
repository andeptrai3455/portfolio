import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Moon,
  Sun,
  ArrowDown,
  ArrowUpRight,
  Download,
  BriefcaseBusiness,
  Menu,
  X,
  ArrowUp,
  Fish,
  Ship,
  Heart,
  Globe,
} from "lucide-react";
import "@fontsource-variable/inter";
import "./style.css";
import { content } from "./data";
import { Portrait } from "./portrait/Portrait";
const offline = import.meta.env.MODE === "offline";
const assets = offline
  ? __PORTFOLIO_FILES__
  : {
      logo: "/an.svg",
      beach: "/beach.jpg",
      VI: import.meta.env.VITE_CV_VI,
      EN: import.meta.env.VITE_CV_EN,
    };
const anchor = offline ? "#" : "/#";
const email = import.meta.env.VITE_CONTACT_EMAIL;
const facebook = import.meta.env.VITE_FACEBOOK_URL;
const zalo = import.meta.env.VITE_ZALO_URL;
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
function App() {
  const [vi, V] = useState(
      (preference("lang") || navigator.language).startsWith("vi"),
    ),
    [dark, D] = useState(preference("theme") === "dark"),
    [sound, S] = useState(false),
    [menu, M] = useState(false),
    [modal, P] = useState(null),
    [active, A] = useState("home"),
    [fish, F] = useState(false),
    [draft, B] = useState("");
  const dialog = useRef(),
    audio = useRef();
  const t = (a, b) => (vi ? b : a),
    { jobs, projects, posts } = content(t);
  const nav = {
    home: t("Home", "Trang chủ"),
    work: t("Work", "Dự án"),
    about: t("About", "Giới thiệu"),
    journal: t("Journal", "Bài viết"),
    ...(email ? { contact: t("Contact", "Liên hệ") } : {}),
  };
  useEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.documentElement.classList.toggle("dark", dark);
  }, [vi, dark]);
  useEffect(() => {
    if (modal) dialog.current.showModal();
    else dialog.current.close();
  }, [modal]);
  useEffect(() => {
    const ship = document.querySelector(".v2");
    if (ship) watcher.observe(ship);
    const scroll = () => {
      A(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 5
          ? email
            ? "contact"
            : "journal"
          : Object.keys(nav)
              .filter(
                (id) =>
                  document.getElementById(id)?.getBoundingClientRect().top <
                  innerHeight * 0.38,
              )
              .pop() || "home",
      );
    };
    scroll();
    window.addEventListener("scroll", scroll);
    let obs = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("show");
      }),
    );
    document.querySelectorAll("section").forEach((s) => obs.observe(s));
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", scroll);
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
    F(true);
    setTimeout(() => F(false), 7200);
  }
  let data = modal?.kind === "post" ? posts[modal.i] : projects[modal?.i];
  const language = vi ? "VI" : "EN";
  return (
    <div
      onClick={(e) => {
        if (e.target.closest("button,a") && !e.target.closest(".sound"))
          click(sound);
      }}
    >
      <header>
        <div className="wrap bar">
          <a href={anchor + "home"} aria-label="An" onClick={() => M(false)}>
            <img className="logo" alt="Trần Ngọc An" src={assets.logo} />
          </a>
          <nav className={menu ? "open" : ""}>
            {Object.entries(nav).map(([id, n]) => (
              <a
                key={id}
                className={active === id ? "active" : ""}
                href={anchor + id}
                onClick={() => M(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="sound"
              aria-pressed={sound}
              title={t("Sound", "Âm thanh")}
              onClick={() => {
                S(!sound);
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
                D(!dark);
                preference("theme", dark ? "light" : "dark");
              }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="lang"
              title={t("Switch to Vietnamese", "Chuyển sang tiếng Anh")}
              onClick={() => {
                V(!vi);
                preference("lang", vi ? "en" : "vi");
              }}
            >
              <Globe size={17} />
              {vi ? "VI" : "EN"}
            </button>
            <button
              className="mobile"
              aria-label="Menu"
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {!offline &&
      location.pathname !== "/" &&
      location.pathname !== "/index.html" ? (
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
        <main className="wrap">
          <div className="hero" id="home">
            <div className="intro">
              <div className="location">
                <i />
                {t("Da Nang, Vietnam", "Đà Nẵng, Việt Nam")} <b>/</b> <Clock />
              </div>
              <h1>
                Trần Ngọc An<span>.</span>
              </h1>
              <h2>Software Developer</h2>
              <p>
                {t(
                  "I build frontends with React. At AvePoint, I work on vessel management software. At home, I built an app to help my wife and me care for our baby.",
                  "Mình làm frontend với React. Ở AvePoint, mình phát triển phần mềm quản lý tàu. Ở nhà, mình viết ứng dụng để hai vợ chồng cùng chăm con.",
                )}
              </p>
              <div className="actions">
                <a className="cta" href="#work">
                  {t("View work", "Xem dự án")} <ArrowDown />
                </a>
                {assets[language] ? (
                  <a
                    className="outline"
                    download={`Tran-Ngoc-An-${language}.pdf`}
                    href={assets[language]}
                  >
                    {t("Download CV", "Tải CV")}
                    <Download />
                  </a>
                ) : (
                  <a className="outline" href="#about">
                    {t("Experience", "Kinh nghiệm")}
                    <BriefcaseBusiness />
                  </a>
                )}
              </div>
            </div>
            <Portrait vi={vi} />
          </div>
          <section id="work">
            <h2>
              {t("Selected work", "Dự án tiêu biểu")}
              <span>.</span>
            </h2>
            <div className="grid">
              {projects.map(([title, tech], i) => (
                <button className="card" key={i} onClick={() => P({ i })}>
                  <div className={"visual v" + i}>
                    {!i ? (
                      <div className="phone">
                        <small>9:41</small>
                        <Heart fill="#ed836d" stroke="none" />
                        <strong>Chăm Con</strong>
                        <p>Tuần thai thứ 24</p>
                        <div>♡　Cùng nhau đón bé</div>
                      </div>
                    ) : i === 1 ? (
                      <img src={assets.beach} alt="" />
                    ) : (
                      <Ship />
                    )}
                  </div>
                  <h3>
                    {title}
                    <ArrowUpRight />
                  </h3>
                  {tech}
                </button>
              ))}
            </div>
          </section>
          <section id="about">
            <h2>
              {t("About me", "Giới thiệu")}
              <span>.</span>
            </h2>
            <p className="bio">
              {t(
                "I’m An, also known as Lionel Tran. I’ve been building frontends since 2022. Away from my keyboard, you’ll find me watching football, playing games or tending to my aquarium.",
                "Mình là An, tên tiếng Anh là Lionel Tran. Mình làm frontend từ năm 2022. Ngoài giờ làm, mình thích xem bóng đá, chơi game và chăm bể cá.",
              )}{" "}
              <button onClick={swim} aria-label="Aquarium">
                <Fish />
              </button>
            </p>
            {jobs.map(([date, name, role, body]) => (
              <article key={date}>
                <small>{date}</small>
                <div>
                  <h3>{name}</h3>
                  {role}
                  <p>{body}</p>
                </div>
              </article>
            ))}
            <p>
              React · TypeScript · Redux Toolkit · Zustand · Fluent UI · SCSS ·
              Tailwind CSS · Git
            </p>
          </section>
          <section id="journal">
            <h2>
              {t("Journal", "Bài viết")}
              <span>.</span>
            </h2>
            {posts.map(([label, title], i) => (
              <button
                className="post"
                key={i}
                onClick={() => P({ kind: "post", i })}
              >
                <small>{label}</small>
                <h3>{title}</h3>
                <ArrowUpRight />
              </button>
            ))}
          </section>
          {email && (
            <section id="contact">
              <h2>
                {t("Get in touch", "Liên hệ")}
                <span>.</span>
              </h2>
              <div className="contact">
                <div>
                  <a href={"mailto:" + email}>{email} ↗</a>
                  {(facebook || zalo) && (
                    <p>
                      {facebook && <a href={facebook}>Facebook ↗</a>}{" "}
                      {zalo && <a href={zalo}>Zalo ↗</a>}
                    </p>
                  )}
                </div>
                <form
                  onChange={() => B("")}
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
                    B(link);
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
                    <ArrowUpRight />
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
          <footer>
            © {new Date().getFullYear()} Trần Ngọc An
            <a href="#home">
              {t("Back to top", "Lên đầu trang")} <ArrowUp />
            </a>
          </footer>
        </main>
      )}
      {fish && (
        <div className="fish">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Fish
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
        onClose={() => P(null)}
        onClick={(e) => {
          if (e.target === dialog.current) P(null);
        }}
      >
        {data && (
          <div className="inner">
            <button
              className="close"
              aria-label="Close"
              onClick={() => P(null)}
            >
              <X />
            </button>
            {modal.kind === "post" ? (
              <>
                <small>{data[0]}</small>
                <h2>{data[1]}</h2>
                <p>{data[2]}</p>
                <p>{data[3]}</p>
              </>
            ) : (
              <>
                <h2>{data[0]}</h2>
                <small>{data[1]}</small>
                <p>{data[2]}</p>
                <h3>{data[3]}</h3>
                <p>{data[4]}</p>
                {modal.i < 2 && (
                  <p>
                    {t(
                      "Solo project with AI assistance.",
                      "Dự án cá nhân có AI hỗ trợ.",
                    )}
                  </p>
                )}
                {data[5].map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">
                    {label} ↗　
                  </a>
                ))}
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
const watcher = new IntersectionObserver((entries) => {
  for (const entry of entries)
    if (entry.isIntersecting) {
      watcher.disconnect();
      import("./ship").then((m) => m.renderShip(entry.target));
    }
});
