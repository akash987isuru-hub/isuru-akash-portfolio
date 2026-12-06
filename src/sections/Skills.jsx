import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaReact,
  FaPython,
  FaPhp,
} from "react-icons/fa";
import { SiDotnet, SiExpress, SiMysql, SiTailwindcss, SiFirebase, SiSqlite, SiJupyter } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import "./Skills.css";

const groups = [
  {
    title: "Frontend",
    note: "Interfaces that feel fast and intentional.",
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    title: "Backend",
    note: "APIs, business logic and server-side systems.",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "C# / .NET", icon: <SiDotnet /> },
      { name: "Java", icon: <FaJava /> },
      { name: "PHP", icon: <FaPhp /> },
    ],
  },
  {
    title: "Data",
    note: "Structured, reliable application data.",
    skills: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQL Server", icon: <FaDatabase /> },
      { name: "SQLite", icon: <SiSqlite /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Workflow",
    note: "Tools I use to design, build and ship.",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Visual Studio", icon: <FaCode /> },
      { name: "Figma", icon: <FaFigma /> },
    ],
  },
  { title: "AI & Data — Learning", note: "Current degree and practical AI engineering foundations.", skills: [{ name: "Python", icon: <FaPython /> }, { name: "Jupyter", icon: <SiJupyter /> }, { name: "Vector ETL", icon: <FaDatabase /> }, { name: "Semantic Search", icon: <FaCode /> }] },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="section-heading skills-heading reveal">
          <span>03 — Stack</span>
          <h2>Tools I use to turn ideas into <em>systems.</em></h2>
          <p>
            A focused stack across interfaces, backend development, databases and
            day-to-day engineering workflow, with a growing focus on AI.
          </p>
        </div>

        <div className="skills-v2-grid">
          {groups.map((group, index) => (
            <article className="skill-v2-card reveal" key={group.title}>
              <div className="skill-v2-top">
                <span>0{index + 1}</span>
                <h3>{group.title}</h3>
              </div>
              <p>{group.note}</p>
              <div className="skill-icon-grid">
                {group.skills.map((skill) => (
                  <div className="skill-icon-tile" key={skill.name} title={skill.name}>
                    <div className="skill-logo">{skill.icon}</div>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
