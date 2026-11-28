import React, { useState } from "react";
import "./Experiences.css";
import "./Achievements.css";

import uni from "../../Assets/Uni.png";
import stan from "../../Assets/stanford.png";
import penn from "../../Assets/penn.png";
import usefp from "../../Assets/usefp.png";

const NUCES = "Associated with National University of Computer and Emerging Sciences";

/*
  HOW TO EDIT
  - group: "medals" | "deans" | "programs"
  - period: the date shown on the right of the title. Leave "" to hide it.
  - items: used for the combined medals card, one entry per medal.
  - paragraphs: each string is one paragraph. Wrap a phrase in **double asterisks** to highlight it in white.
*/
const ACHIEVEMENTS = [
  {
    group: "deans",
    logo: uni,
    role: "Dean's List - Fall 23, Spring 24, Fall 24, Spring 25, Fall 25 & Spring 26",
    org: NUCES,
    period: "",
    paragraphs: [
      "I was honored to be on the Dean's List for the Fall 2023, Spring 2024, Fall 2024, Spring 2025, Fall 2025 and Spring 2026 semesters. This recognition reflects my **consistent academic excellence** and dedication to maintaining high standards throughout my studies.",
    ],
  },
  {
    group: "medals",
    logo: uni,
    role: "Academic Medals",
    org: NUCES,
    period: "",
    paragraphs: [],
    items: [
      {
        title: "Silver Medal - Semester 6",
        date: "Oct 2026",
        tone: "silver",
        text: "In my sixth semester, I secured the **second-highest GPA in my entire batch**, which earned me a prestigious medal and a cash prize. This recognition was awarded based on my academic performance and commitment to excellence.",
      },
      {
        title: "Bronze Medal - Semester 5",
        date: "Apr 2026",
        tone: "bronze",
        text: "In my fifth semester, I secured **third-highest GPA in my entire batch**, which earned me a prestigious medal and a cash prize. This recognition was awarded based on my academic performance and commitment to excellence.",
      },
      {
        title: "Gold Medal - Semester 4",
        date: "Oct 2025",
        tone: "gold",
        text: "In my fourth semester, I secured the **highest GPA in my entire batch**, which earned me a prestigious medal and a cash prize. This recognition was awarded based on my academic performance and commitment to excellence.",
      },
      {
        title: "Gold Medal - Semester 3",
        date: "Mar 2025",
        tone: "gold",
        text: "In my third semester, I secured the **highest GPA in my entire batch**, which earned me a prestigious medal and a cash prize. This recognition was awarded based on my academic performance and commitment to excellence.",
      },
      {
        title: "Silver Medal - Semester 1",
        date: "Mar 2024",
        tone: "silver",
        text: "In my first semester, I secured the **second-highest GPA in my entire batch**, which earned me a prestigious medal and a cash prize. This recognition was awarded based on my academic performance and commitment to excellence.",
      },
    ],
  },
  {
    group: "programs",
    logo: stan,
    role: "Machine Learning Specialization",
    org: "Stanford University and DeepLearning.AI",
    period: "",
    paragraphs: [
      "Completed a specialization course by Stanford University and DeepLearning.AI, gaining in-depth knowledge of supervised and unsupervised machine learning. The course focused primarily on regression and classification models, covering both theory and practical implementation.",
    ],
  },
  {
    group: "programs",
    logo: penn,
    role: "Engineering Summer Academy at Penn (ESAP) Program",
    org: "University of Pennsylvania (UPenn)",
    period: "",
    paragraphs: [
      "I was selected for the ESAP program by UPenn in the Nanotechnology course and with that I was awarded a **97% scholarship** for the whole program.",
    ],
  },
  {
    group: "programs",
    logo: usefp,
    role: "Competitive College Club (CCC)",
    org: "United States Educational Foundation in Pakistan (USEFP)",
    period: "",
    paragraphs: [
      "Selected from across Pakistan for the highly competitive CCC program by USEFP, designed for high school students in the top 10% of their class with strong extracurricular achievements. During the program, I engaged in volunteering and team-building activities while participating in intensive cohort advising sessions.",
    ],
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "medals", label: "Medals" },
  { key: "deans", label: "Dean's List" },
  { key: "programs", label: "Programs" },
];

const renderText = (text) =>
  text.split("**").map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : part));

function Achievements() {
  const [filter, setFilter] = useState("all");
  const visible = ACHIEVEMENTS.filter((a) => filter === "all" || a.group === filter);

  return (
    <div className="exp-wrap">
      <h1 className="project-heading">
        <strong className="purple">Academic Achievements</strong>
      </h1>
      <p className="exp-sub">Medals, honors, and programs</p>

      <div className="exp-pills" role="group" aria-label="Filter achievements">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={"exp-pill" + (filter === f.key ? " exp-pill-on" : "")}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="exp-list">
        {visible.map((a) => (
          <article className="exp-card" key={a.role}>
            <div className="exp-logo">
              <img src={a.logo} alt={a.org} />
            </div>

            <div className="exp-body">
              <div className="exp-row">
                <h3 className="exp-role">{a.role}</h3>
                {a.period && <span className="exp-when">{a.period}</span>}
              </div>
              <p className="exp-org">{a.org}</p>

              {a.paragraphs.length > 0 && (
                <div className="exp-text">
                  {a.paragraphs.map((p, i) => (
                    <p key={i}>{renderText(p)}</p>
                  ))}
                </div>
              )}

              {a.items && (
                <div className="ach-medals">
                  {a.items.map((m) => (
                    <div className="ach-medal" key={m.title}>
                      <div className="ach-medal-head">
                        <h4 className="ach-medal-title">
                          <span className={"ach-dot ach-" + m.tone} aria-hidden="true"></span>
                          {m.title}
                        </h4>
                        <span className="ach-medal-date">{m.date}</span>
                      </div>
                      <p>{renderText(m.text)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
