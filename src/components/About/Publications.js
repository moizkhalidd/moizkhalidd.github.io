import React, { useState } from "react";
import "./Publications.css";

const ME = "M. M. Khalid";

const STATUS = {
  published: { label: "Published", cls: "pub-badge-published" },
  accepted: { label: "Accepted, in press", cls: "pub-badge-accepted" },
  review: { label: "Under review", cls: "pub-badge-review" },
  ready: { label: "Ready for submission", cls: "pub-badge-ready" },
  ongoing: { label: "Ongoing", cls: "pub-badge-ongoing" },
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "accepted", label: "Accepted" },
  { key: "review", label: "Under review" },
  { key: "progress", label: "In progress" },
];

const PAPERS = [
  {
    title: "AZNet: An Efficient Convolutional Neural Network for Alzheimer's Disease Classification",
    authors: ["M. M. Khalid", "M. S. Abbas", "A. Muhammad"],
    venue: "IEEE ICISCT 2026",
    detail:
      "4th International Conference on Information Science and Communication Technology, Karachi, Pakistan, pp. 1-6",
    status: "published",
    link: "https://doi.org/10.1109/ICISCT67740.2026.11576503",
  },
  {
    title: "EmoNet: A Lightweight Attention-Based CNN for Speech Emotion Recognition",
    authors: ["M. M. Khalid", "A. Rehman Tariq", "M. O. Yamin"],
    venue: "IEEE IBCAST 2026",
    detail:
      "23rd International Bhurban Conference on Applied Sciences and Technology, Murree, Pakistan, pp. 221-226",
    status: "published",
    link: "https://doi.org/10.1109/IBCAST71075.2026.11761621",
  },
  {
    title: "Analysing User Reviews to Identify User Concerns Around Permissions in AI Apps",
    authors: ["B. Shah", "F. Ullah", "M. Watkinson", "M. M. Khalid", "T. K. Khan", "M. Junaid"],
    venue: "CAAIE 2026",
    detail:
      "6th Conference on Advanced Artificial Intelligence and Education, Cardiff, UK, pp. 1-10",
    status: "accepted",
    link: "https://doi.org/10.48550/arXiv.2607.29343",
  },
  {
    title: "LLMs for Software Vulnerability Prediction and Prioritization: A Review",
    authors: ["F. Ullah", "M. M. Khalid", "S. A. Khan", "H. Ahmad"],
    venue: "IEEE ICTMOD 2026",
    detail:
      "8th IEEE International Conference on Technology Management, Operations and Decisions, Paris, France, pp. 1-8",
    status: "accepted",
    link: "https://doi.org/10.48550/arXiv.2611.23304",
  },
  {
    title: "Security Vulnerabilities in Big Data Systems: An Empirical Study Across 19 Platforms",
    authors: ["F. Ullah", "P. Gupta", "M. M. Khalid", "H. Ahmad"],
    venue: "PeerJ Computer Science",
    detail: "Journal paper",
    status: "review",
  },
  {
    title: "Towards AI-Driven Cyber Deception Mechanism for Enterprise Networks: A Literature Review",
    authors: ["H. Ahmad", "F. Ullah", "M. Almistehi", "P. Sherpa", "Y. Zhang", "M. M. Khalid"],
    venue: "MDPI Journal of Cybersecurity and Privacy",
    detail: "Journal paper",
    status: "review",
  },
  {
    title:
      "Predicting Real-World Vulnerability Exploitation at Disclosure: A Time-Aware Analysis of Vulnerability Descriptions",
    authors: ["S. A. Khan", "M. M. Khalid", "F. Ullah", "B. Shah"],
    venue: "Elsevier Journal of Systems and Software",
    detail: "Journal paper",
    status: "review",
  },
  {
    title: "JEV vs. LLMs: A Comparative Analysis for Phishing Email Detection",
    authors: ["M. M. Malik", "M. M. Khalid", "H. Ahmed", "F. Ullah"],
    venue: "Conference paper",
    detail: "Ready for submission",
    status: "ready",
    link: "https://doi.org/10.48550/arXiv.2611.23683",
  },
  {
    title: "A Machine Learning based Approach for Detecting Failures in Big Data Systems",
    authors: ["F. Ullah", "J. Hynds", "M. M. Khalid", "S. A. Khan"],
    venue: "Conference paper",
    detail: "Ready for submission",
    status: "ready",
  },
  {
    title: "Australian Bushfire Intelligence with AI-Driven Environmental Analytics",
    authors: ["T. Jois", "H. Ahmad", "F. Ullah", "M. M. Khalid"],
    venue: "Research in progress",
    detail: "",
    status: "ongoing",
  },
  {
    title: "Lightweight Agentic Threat Hunting: A Cost-Aware Escalation Gate for Security Triage",
    authors: ["M. M. Khalid", "A. Rehman Tariq", "M. O. Yamin"],
    venue: "Research in progress",
    detail: "",
    status: "ongoing",
  },
  {
    title: "LiteIDS: A Lightweight Attention-Based Framework for Network Intrusion Detection",
    authors: ["M. M. Khalid", "A. Rehman Tariq"],
    venue: "Research in progress",
    detail: "",
    status: "ongoing",
  },
];

const matches = (paper, filter) => {
  if (filter === "all") return true;
  if (filter === "progress") return paper.status === "ready" || paper.status === "ongoing";
  return paper.status === filter;
};

const count = (filter) => PAPERS.filter((p) => matches(p, filter)).length;

function Publications() {
  const [filter, setFilter] = useState("all");
  const visible = PAPERS.filter((p) => matches(p, filter));

  const stats = [
    { value: PAPERS.length, label: "Total papers" },
    { value: count("published"), label: "Published" },
    { value: count("accepted"), label: "Accepted, in press" },
    { value: count("review"), label: "Under review" },
    { value: count("progress"), label: "In progress" },
  ];

  return (
    <div className="pub-wrap">
      <h1 className="project-heading">
        <strong className="purple">Publications</strong>
      </h1>
      <p className="pub-sub">Research on security, deep learning, and big data systems</p>

      <div className="pub-stats">
        {stats.map((s) => (
          <div className="pub-stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="pub-pills" role="group" aria-label="Filter publications">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={"pub-pill" + (filter === f.key ? " pub-pill-on" : "")}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="pub-grid">
        {visible.map((p) => (
          <article className="pub-card" key={p.title}>
            <div className="pub-top">
              <span className={"pub-badge " + STATUS[p.status].cls}>{STATUS[p.status].label}</span>
              <span className="pub-venue">{p.venue}</span>
            </div>

            <h3 className="pub-title">{p.title}</h3>

            <p className="pub-authors">
              {p.authors.map((a, i) => (
                <React.Fragment key={a + i}>
                  {a === ME ? <em>{a}</em> : a}
                  {i < p.authors.length - 1 ? ", " : ""}
                </React.Fragment>
              ))}
            </p>

            {p.detail && <p className="pub-detail">{p.detail}</p>}

            {p.link && (
              <a className="pub-link" href={p.link} target="_blank" rel="noopener noreferrer">
                View paper
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default Publications;
