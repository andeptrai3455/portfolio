import { siReact, siTypescript, siJavascript, siRedux, siAntdesign, siMui, siSass, siTailwindcss, siCssmodules, siStyledcomponents, siSupabase, siFirebase, siVercel, siGit, siJira, siFigma } from "simple-icons";
import { faCode, faDiagramProject, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish, faPlus, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import React from "react";



import ocean from "./assets/ocean.webp";
const brandIcons = {
  "React": siReact,
  "TypeScript": siTypescript,
  "JavaScript": siJavascript,
  "Redux": siRedux,
  "Redux Toolkit": siRedux,
  "Ant Design": siAntdesign,
  "Material UI": siMui,
  "SCSS": siSass,
  "Tailwind CSS": siTailwindcss,
  "CSS Modules": siCssmodules,
  "Styled Components": siStyledcomponents,
  "Supabase": siSupabase,
  "Firebase": siFirebase,
  "Vercel": siVercel,
  "Git": siGit,
  "Jira": siJira,
  "Figma": siFigma,
};

function SkillIcon({ tag, group }) {
  const brand = brandIcons[tag];
  if (!brand) {
    const icon = tag === "AI tools" ? faWandMagicSparkles : group === 2 ? faDiagramProject : faCode;
    return <FontAwesomeIcon icon={icon} aria-hidden="true" />;
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ "--skill-color": "#" + brand.hex }}>
      <path d={brand.path} />
    </svg>
  );
}
export function Career({ t, jobs, open }) {
  const bullets = [
    [
      t(
        "I build registration, vessel renaming and promotion workflows in React and TypeScript. I connect forms and tables to REST APIs, validate entries and handle errors.",
        "Mình xây dựng các luồng đăng ký, đổi tên tàu và quản lý khuyến mãi bằng React và TypeScript. Mình kết nối form và bảng dữ liệu với REST API, kiểm tra đầu vào và xử lý lỗi.",
      ),
      t(
        "I maintain shared components, trace issues with backend engineers and QA, and support other modules when changes overlap.",
        "Mình bảo trì component dùng chung, phối hợp với backend và QA để tìm nguyên nhân lỗi, hỗ trợ các module khác khi thay đổi liên quan đến nhiều nhóm.",
      ),
      t(
        "I divide work across four people, estimate delivery times, onboard new teammates and report progress to teams in Da Nang, Hanoi and China.",
        "Với nhóm 4 người, mình chia việc, ước lượng thời gian và hướng dẫn thành viên mới. Mình báo cáo tiến độ và phối hợp với các nhóm ở Đà Nẵng, Hà Nội và Trung Quốc.",
      ),
    ],
    [
      t(
        "I joined as an intern and stayed on to develop internal employee tools and sales websites for Japanese clients.",
        "Từ vị trí thực tập sinh, mình tiếp tục làm frontend cho các ứng dụng nội bộ và website bán hàng phục vụ khách hàng Nhật Bản.",
      ),
      t(
        "I turned designs into interactive screens, connected them to APIs and handled loading, empty and error states. I worked with the team to diagnose and fix UI defects.",
        "Mình chuyển thiết kế thành màn hình tương tác, tích hợp API và xử lý các trạng thái đang tải, chưa có dữ liệu và gặp lỗi. Mình cùng nhóm kiểm tra và sửa lỗi giao diện.",
      ),
    ],
    [],
  ];
  return (
    <section id="about" data-section>
      <div className="wrap">
        <h2 data-reveal>
          {t("Experience", "Kinh nghiệm")}
          <span>.</span>
        </h2>
        <div className="split history">
          <div className="side">
            <button className="feature" onClick={open} data-reveal>
              <img src={ocean} alt="" />
              <small>AvePoint · 06/2025 – {t("Present", "Nay")}</small>
              <strong>{t("Vessel management", "Quản lý tàu")}</strong>
              <span>
                {t("Explore the project", "Khám phá dự án")} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </span>
            </button>
            <div className="numbers" data-reveal>
              {[
                [4, t("in my team", "người trong nhóm")],
                ["60+", t("contributors", "thành viên dự án")],
                [3, t("locations", "địa điểm")],
              ].map(([n, label]) => (
                <div key={n}>
                  <b>{n}</b>
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div className="timeline">
            {jobs.map(([date, name, role], i) => (
              <article key={date}>
                <div data-reveal>
                  <small>{date}</small>
                  <h3>{name}</h3>
                  <strong>{role}</strong>
                  {bullets[i].map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Skills({ t, skills, swim }) {
  return (
    <>
      <section id="skills" className="wrap split" data-section>
        <div className="side">
          <h2 data-reveal>
            {t("Skills & tools", "Kỹ năng & công cụ")}
            <span>.</span>
          </h2>
          <p data-reveal>
            {t(
              "React is my main focus. I’ve also explored data storage, permissions and deployment through the products I build at home.",
              "Thế mạnh của mình là React. Qua các sản phẩm cá nhân, mình học thêm cách lưu trữ dữ liệu, phân quyền và đưa ứng dụng lên web.",
            )}
          </p>
        </div>
        <div className="accordion">
          {skills.map(([name, description, tags], i) => (
            <details key={i} open data-reveal>
              <summary>
                {name}
                <FontAwesomeIcon icon={faPlus} />
              </summary>
              <div>
                <p>{description}</p>
                <ul>
                  {tags.split(", ").map((tag) => (
                    <li key={tag}><SkillIcon tag={tag} group={i} />{tag}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>
      <aside className="personal">
        <div className="wrap" data-reveal>
          <button aria-label={t("Send fish swimming", "Thả cá")} onClick={swim}>
            <FontAwesomeIcon icon={faFish} />
          </button>
          <h2>
            {t("Away from the keyboard", "Ngoài giờ làm")}
            <span>.</span>
          </h2>
          <p>
            {t(
              "I was born in 2000 and live in Da Nang. I borrowed my English name, Lionel, from Lionel Messi. When I’m not watching football, I’m usually gaming or taking care of my aquarium.",
              "Mình sinh năm 2000, sống ở Đà Nẵng. Vì mê bóng đá và thích Lionel Messi, mình chọn Lionel làm tên tiếng Anh. Khi không xem bóng đá, mình thường chơi game hoặc chăm bể cá ở nhà.",
            )}
          </p>
        </div>
      </aside>
    </>
  );
}
