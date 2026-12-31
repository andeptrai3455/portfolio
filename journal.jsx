import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faArrowLeft, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import React, { useState } from "react";


export function Journal({ t, posts, open, home }) {
  const [search, setSearch] = useState("");
  const matches = (text) =>
    text
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .replaceAll("đ", "d");
  const filtered = posts
    .map(([tag, title], i) => ({ tag, title, i }))
    .filter(({ tag, title }) =>
      matches(tag + " " + title).includes(matches(search.trim())),
    );
  return (
    <main className="wrap journal" id="blog">
      <a className="back" href={home}>
        <FontAwesomeIcon icon={faArrowLeft} />
        {t("Back to portfolio", "Về portfolio")}
      </a>
      <h1>
        Blog<span>.</span>
      </h1>
      <div className="journal-head">
        <p>
          {t(
            "Notes on building interfaces, working with a team and writing software for my family.",
            "Ghi chép của mình về frontend, phối hợp nhóm và những lần viết phần mềm cho gia đình.",
          )}
        </p>
        <label>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <input
            type="search"
            aria-label={t("Find an article", "Tìm bài viết")}
            placeholder={t("Search articles", "Tìm bài viết")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      {filtered.map(({ tag, title, i }) => (
        <button key={i} className="post" onClick={() => open(i)}>
          <small>{tag}</small>
          <strong>{title}</strong>
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </button>
      ))}
      {!filtered.length && (
        <p role="status">
          {t("No matches.", "Không có bài phù hợp.")}{" "}
          <button className="back" onClick={() => setSearch("")}>
            {t("Clear search", "Xóa tìm kiếm")}
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </p>
      )}
    </main>
  );
}

export function Note({ posts, i, t }) {
  const [tag, title, lead, body, example] = posts[i];

  return (
    <>
      <small>{tag}</small>
      <h2 id="detail-title">{title}</h2>
      <p>{lead}</p>
      <p>{body}</p>
      <h3>{t("Try it", "Thử áp dụng")}</h3>
      <p>{example}</p>
    </>
  );
}
