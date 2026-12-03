import type { IconType } from "react-icons";
import {
  SiReact, SiJavascript, SiTailwindcss, SiReactrouter, SiThreedotjs,
  SiPython, SiOpenjdk, SiFastapi, SiNodedotjs, SiExpress, SiNextdotjs,
  SiTrpc, SiPostgresql, SiPrisma, SiMysql, SiUnity, SiRenpy, SiGithub,
  SiGradle, SiPoetry, SiDocker, SiVite, SiLinux,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandAdobePhotoshop, TbBrandAdobePremiere } from "react-icons/tb";
import "./SkillTable.css";

// icon is optional: skills without a logo fall back to a short text badge
type Skill = { name: string; icon?: IconType; short?: string };

const SKILLS: { title: string; items: Skill[] }[] = [
  {
    title: "FrontEnd",
    items: [
      { name: "React", icon: SiReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TailwindCSS", icon: SiTailwindcss },
      { name: "React Router", icon: SiReactrouter },
      { name: "Three.js", icon: SiThreedotjs },
    ],
  },
  {
    title: "BackEnd",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: SiOpenjdk },
      { name: "JavaScript", icon: SiJavascript },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NextAuth.js", short: "NA" },
      { name: "tRPC", icon: SiTrpc },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "GameDev",
    items: [
      { name: "Unity", icon: SiUnity },
      { name: "C#", icon: TbBrandCSharp },
      { name: "Ren'Py", icon: SiRenpy },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub", icon: SiGithub },
      { name: "Gradle (Java)", icon: SiGradle },
      { name: "Poetry (Python)", icon: SiPoetry },
      { name: "Docker", icon: SiDocker },
      { name: "Vite", icon: SiVite },
      { name: "WSL2", icon: SiLinux },
    ],
  },
  {
    title: "Utilities",
    items: [
      { name: "Clip Studio Paint", short: "CSP" },
      { name: "Photoshop", icon: TbBrandAdobePhotoshop },
      { name: "Premiere Pro", icon: TbBrandAdobePremiere },
      { name: "FL Studio", short: "FL" },
      { name: "Ableton", short: "Live" },
    ],
  },
];

function SkillTable() {
  return (
    <div className="flex flex-row">
      <ul className="flex flex-row flex-wrap gap-6 py-5">
        {SKILLS.map((section) => (
          <li key={section.title} className="skill-section">
            <h2 className="skill-header">{section.title}</h2>
            <ul className="skill-grid">
              {section.items.map(({ name, icon: Icon, short }) => (
                <li key={name} className="skill-icon" aria-label={name}>
                  {Icon ? <Icon /> : <span className="skill-badge"><span>{short}</span></span>}
                  <span className="skill-tooltip">{name}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillTable;
