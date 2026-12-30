import React from "react";
import { Fish, Plus } from "lucide-react";

export function Career({ t, jobs, skills, swim }) {
  return (
    <>
      <section id="about" data-section>
        <div className="wrap split">
          <div className="side">
            <h2 data-reveal>
              {t("Experience", "Kinh nghiệm")}
              <span>.</span>
            </h2>
            <p data-reveal>
              {t(
                "I started as a frontend intern in Da Nang in 2022. Today I still write React every day, alongside planning a module and helping teammates get started.",
                "Mình bắt đầu từ vị trí thực tập frontend ở Đà Nẵng năm 2022. Bây giờ, bên cạnh việc viết React mỗi ngày, mình còn lên kế hoạch cho một module và hướng dẫn các bạn mới vào nhóm.",
              )}
            </p>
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
            {jobs.map(([date, name, role, body], index) => (
              <article key={date}>
                <div data-reveal>
                  <small>{date}</small>
                  <h3>{name}</h3>
                  <strong>{role}</strong>
                  <p>
                    {index === 0
                      ? t(
                          "I build React interfaces for vessel management at AvePoint. Our teams in Da Nang, Hanoi and China work on the same platform. I coordinate the frontend work for one module, estimate tasks, report progress and help resolve issues across modules.",
                          "Mình phát triển giao diện React cho phần mềm quản lý tàu tại AvePoint, phối hợp với các nhóm ở Đà Nẵng, Hà Nội và Trung Quốc. Trong module mình phụ trách, mình chia việc, ước lượng thời gian, báo cáo tiến độ và hỗ trợ xử lý các vấn đề kỹ thuật giữa các nhóm.",
                        )
                      : index === 1
                        ? body
                        : t(
                            "I started my internship at Monstarlab during my final year, moving from coursework to building interfaces for a project team.",
                            "Năm cuối đại học, mình bắt đầu thực tập tại Monstarlab và có cơ hội đưa những gì đã học vào dự án thực tế.",
                          )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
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
            <details key={i} open={i === 0} data-reveal>
              <summary>
                {name}
                <Plus />
              </summary>
              <div>
                <p>{description}</p>
                <ul>
                  {tags.split(", ").map((tag) => (
                    <li key={tag}>{tag}</li>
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
            <Fish />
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
