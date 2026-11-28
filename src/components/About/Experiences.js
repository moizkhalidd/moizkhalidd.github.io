import React, { useState } from "react";
import "./Experiences.css";

import zayed from "../../Assets/zayed.png";
import uni from "../../Assets/Uni.png";
import turing from "../../Assets/turing.png";
import teach from "../../Assets/teach.png";
import wwf from "../../Assets/wwf.png";
import pk from "../../Assets/pk.png";

/*
  HOW TO EDIT
  - group: "research" | "industry" | "teaching" | "community"
  - period: put dates here when you have them, e.g. "Jan 2025 to Present". Leave "" to hide it.
  - paragraphs: each string is one paragraph. Wrap a phrase in **double asterisks** to highlight it in white.
*/
const EXPERIENCES = [
  {
    group: "research",
    logo: zayed,
    role: "Research Assistant",
    org: "Working with Dr. Faheem Ullah",
    period: "",
    paragraphs: [
      "I work closely with Dr. Faheem Ullah on various research topics and projects, contributing to research activities, reviewing papers written by graduate students, and providing feedback to improve their quality. I was selected as **one of the few undergraduate students** for this role, giving me valuable hands-on experience with graduate-level research. My research contributions have resulted in **multiple accepted publications**, with additional research papers currently under review.",
    ],
    tags: [],
  },
  {
    group: "research",
    logo: uni,
    role: "Undergraduate Researcher",
    org: "Under the guidance of a university professor",
    period: "",
    paragraphs: [
      "I’m currently working as an undergraduate researcher under the guidance of a university professor, contributing to research across Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision. My work involves developing and evaluating AI models to address real-world challenges, improving model efficiency, and contributing to research paper writing and publication.",
      "I’m honored to be **one of only five students** selected for this opportunity, based on achieving the highest grade in my batch in a course taught by the same professor.",
      "As first author, I have had **two IEEE conference papers** accepted for publication in IEEE Xplore: “AZNet: An Efficient Convolutional Neural Network for Alzheimer’s Disease Classification” and “EmoNet: A Lightweight Attention-Based CNN for Speech Emotion Recognition.”",
    ],
    tags: ["AI", "Machine learning", "Deep learning", "Computer vision"],
  },
  {
    group: "industry",
    logo: turing,
    role: "Data Annotator",
    org: "Turing",
    period: "",
    paragraphs: [
      "I worked as a Data Annotator at Turing, where I contributed to the development of **Claude**, an agentic AI assistant by Anthropic designed for real-world, browser-based interactions.",
      "My day-to-day work involved using internal tools to create and refine high-quality training data that improved the model’s reasoning, information synthesis, and task execution capabilities. I focused on summarizing long-form content, organizing information into clear and logical sections, fact-checking with trusted sources, and handling reasoning-driven prompts.",
      "Once the data was generated, I carefully reviewed it to ensure it aligned with strict content and quality standards.",
    ],
    tags: [],
  },
  {
    group: "teaching",
    logo: uni,
    role: "Teaching Assistant / Lab Demonstrator",
    org: "Courses: OOP Lab (Fall ’24), PF Lab (Spring ’25), IDS Lab (Fall ’25), PF Theory (Fall ’25), OOP Lab (Spring ’26)",
    period: "",
    paragraphs: [
      "As a Programming Fundamentals Teaching Assistant, I mentored **250+ students** and assisted with quizzes, assignments, grading, and semester project supervision. During lab sessions, I guided **60+ undergraduates** in each session, providing hands-on support, programming demonstrations, and debugging assistance in C++, Python, and object-oriented programming.",
    ],
    tags: [],
  },
  {
    group: "community",
    logo: teach,
    role: "Intern and Group Leader",
    org: "Teach For Pakistan",
    period: "",
    paragraphs: [
      "During my internship at Teach for Pakistan, the national chapter of Teach for All, I learned from successful leaders about running impactful campaigns and initiatives. As the leader of my group, I successfully organized fundraising efforts that benefited **over 1,500 underprivileged students** across Pakistan.",
    ],
    tags: [],
  },
  {
    group: "community",
    logo: wwf,
    role: "Eco-Intern",
    org: "WWF",
    period: "",
    paragraphs: [
      "As an Eco-Intern at WWF, I ran awareness campaigns on endangered species and the impact of excessive plastic waste on the environment. I organized a plastic collection drive, successfully collecting **over 10 kilograms of plastic waste**. During the internship, I also learned graphic design, creating posters and flyers to promote campaigns on social media.",
    ],
    tags: [],
  },
  {
    group: "community",
    logo: pk,
    role: "Volunteer",
    org: "Pehli Kiran Schools",
    period: "",
    paragraphs: [
      "Passionate about bridging the education gap, I volunteered with Pehli Kiran Schools, an NGO dedicated to providing quality education to underprivileged children. In support of the UN Sustainable Development Goal for education, I engaged in learning initiatives and built meaningful connections with students to positively impact their academic journey.",
    ],
    tags: [],
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "research", label: "Research" },
  { key: "industry", label: "Industry" },
  { key: "teaching", label: "Teaching" },
  { key: "community", label: "Community" },
];

const renderText = (text) =>
  text.split("**").map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : part));

function Experiences() {
  const [filter, setFilter] = useState("all");
  const visible = EXPERIENCES.filter((e) => filter === "all" || e.group === filter);

  return (
    <div className="exp-wrap">
      <h1 className="project-heading">
        <strong className="purple">Experiences</strong>
      </h1>
      <p className="exp-sub">Research, industry, teaching, and community work</p>

      <div className="exp-pills" role="group" aria-label="Filter experiences">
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
        {visible.map((e) => (
          <article className="exp-card" key={e.role + e.org}>
            <div className="exp-logo">
              <img src={e.logo} alt={e.org} />
            </div>

            <div className="exp-body">
              <div className="exp-row">
                <h3 className="exp-role">{e.role}</h3>
                {e.period && <span className="exp-when">{e.period}</span>}
              </div>
              <p className="exp-org">{e.org}</p>

              <div className="exp-text">
                {e.paragraphs.map((p, i) => (
                  <p key={i}>{renderText(p)}</p>
                ))}
              </div>

              {e.tags.length > 0 && (
                <div className="exp-tags">
                  {e.tags.map((t) => (
                    <span className="exp-tag" key={t}>
                      {t}
                    </span>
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

export default Experiences;
