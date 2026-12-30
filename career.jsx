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
                "Nearly five years building frontends, from an internship in February 2022 to module ownership at AvePoint. I work across implementation, maintenance and team coordination.",
                "Gần 5 năm phát triển frontend, từ kỳ thực tập tháng 02/2022 đến phụ trách module tại AvePoint. Công việc của mình trải từ xây dựng tính năng, bảo trì hệ thống đến điều phối nhóm.",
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
                  {index < 2 && (
                    <ul className="responsibilities">
                      {(index === 0
                        ? [
                            t(
                              "Build React / TypeScript forms, tables and validation for business workflows.",
                              "Xây dựng form, bảng dữ liệu và validation bằng React / TypeScript theo nghiệp vụ.",
                            ),
                            t(
                              "Integrate REST APIs and handle loading, empty and error states.",
                              "Tích hợp REST API, xử lý trạng thái tải, dữ liệu trống và lỗi.",
                            ),
                            t(
                              "Investigate defects and refactor shared components across existing modules.",
                              "Điều tra lỗi, bảo trì module và refactor component dùng chung.",
                            ),
                            t(
                              "Estimate work, distribute tasks, report progress and own a four-person module.",
                              "Ước lượng thời gian, phân chia công việc, báo cáo tiến độ và phụ trách module 4 người.",
                            ),
                            t(
                              "Onboard teammates and support modules across Da Nang, Hanoi and China.",
                              "Hướng dẫn thành viên mới, hỗ trợ các module tại Đà Nẵng, Hà Nội và Trung Quốc.",
                            ),
                          ]
                        : [
                            t(
                              "Joined as an intern and continued as a frontend developer.",
                              "Bắt đầu với vai trò thực tập sinh, sau đó tiếp tục làm Frontend Developer.",
                            ),
                            t(
                              "Contributed to internal employee applications and sales websites for Japanese clients.",
                              "Tham gia ứng dụng nội bộ và website bán hàng cho khách hàng Nhật Bản.",
                            ),
                            t(
                              "Implemented designs, client-side logic, API integration and bug fixes with the project team.",
                              "Triển khai thiết kế, logic phía client, tích hợp API và sửa lỗi cùng nhóm dự án.",
                            ),
                          ]
                      ).map((text) => (
                        <li key={text}>{text}</li>
                      ))}
                    </ul>
                  )}
                  {index < 2 && (
                    <details className="company-project">
                      <summary>
                        {index === 0
                          ? t(
                              "ISS · Vessel management · 06/2025–present",
                              "ISS · Quản lý tàu · 06/2025–nay",
                            )
                          : t(
                              "Internal tools & sales websites",
                              "Ứng dụng nội bộ & website bán hàng",
                            )}
                        <Plus />
                      </summary>
                      <p>
                        {index === 0
                          ? t(
                              "React and TypeScript forms, tables, validation and REST APIs. Vessel registration, renaming and promotion workflows. Reusable components, investigation, bug fixing and refactoring across modules. Module ownership, task estimates, onboarding and coordination across Da Nang, Hanoi and China.",
                              "Phát triển form, bảng dữ liệu, validation và tích hợp REST API bằng React, TypeScript. Triển khai luồng đăng ký, đổi tên tàu và quản lý khuyến mãi. Xây dựng component dùng chung, điều tra lỗi, sửa lỗi và refactor giữa các module. Phụ trách module, chia việc, ước lượng thời gian và hướng dẫn thành viên mới.",
                            )
                          : t(
                              "Contributed to internal employee applications and sales projects for Japanese clients. Built interfaces from designs, implemented client-side logic, integrated APIs and fixed bugs as an intern and frontend developer.",
                              "Tham gia ứng dụng dành cho nhân viên nội bộ và dự án bán hàng cho khách hàng Nhật Bản. Triển khai giao diện theo thiết kế, xử lý logic phía client, tích hợp API và sửa lỗi từ giai đoạn thực tập đến Frontend Developer.",
                            )}
                      </p>
                    </details>
                  )}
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
