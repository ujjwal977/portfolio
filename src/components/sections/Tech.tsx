import { SectionWrapper } from "../../hoc";
import { Reveal } from "../Reveal";
import { styles } from "../../constants/styles";
import SkillIcons from "./SkillIcons";

const MARQUEE = [
  "HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap",
  "Node.js", "Express.js", "Python", "Flask", "MySQL", "MongoDB",
  "REST APIs", "Git", "GitHub", "VS Code", "Responsive Design", "UI/UX",
];

const Tech = () => {
  return (
    <>
      <Reveal>
        <p className={styles.sectionSubText}>Core stack</p>
        <h2 className={styles.sectionHeadText}>Technologies.</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-secondary sm:text-[16px]">
          A full-stack toolkit for building responsive interfaces, web applications,
          REST APIs, and database-backed digital experiences.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <div className="premium-card mt-10 rounded-3xl px-2 py-4 sm:mt-12 sm:px-6">
          <SkillIcons />
        </div>
      </Reveal>

      <div className="marquee mt-14" aria-hidden>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-[15px] font-medium tracking-wide text-secondary/70"
            >
              {name}
              <span className="ml-12 text-[#915eff]/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
