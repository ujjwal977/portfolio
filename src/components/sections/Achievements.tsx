import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { SectionWrapper } from "../../hoc";
import { textVariant } from "../../utils/motion";
import { styles } from "../../constants/styles";
import { Counter, Reveal } from "../Reveal";

const LINKEDIN = "https://www.linkedin.com/in/ujjwal-kr-tiwari-74555a349";
const GITHUB = "https://github.com/ujjwal977";
const stats = [
  { value: 5, suffix: "th", label: "BCA Semester", link: LINKEDIN },
  { value: 18, suffix: "+", label: "Skills", link: GITHUB },
  { value: 4, suffix: "", label: "Projects", link: GITHUB },
  { value: 3, suffix: "", label: "Training & Experience", link: LINKEDIN },
];

/* Clean line icons (no emoji) */
const ICONS: Record<string, string> = {
  award:
    "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5 1.5L7 22l5-2.6L17 22l-1.5-5.5",
  code: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-13-2 16",
  server:
    "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm0 10a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Zm3-8h.01M7 17h.01",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Zm0 0A2.5 2.5 0 0 0 6.5 22H20v-5",
  cloud:
    "M17.5 19a4.5 4.5 0 0 0 .4-8.98A6 6 0 0 0 6.2 12 4 4 0 0 0 7 19h10.5Z",
  cpu: "M9 9h6v6H9zM5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
};

const openSourcePRs = [
  { name: "Cafeteria Booking System", href: "https://github.com/ujjwal977/ujjwal-cafe-3d-order" },
  { name: "Car Rental Booking System", href: "https://github.com/ujjwal977" },
  { name: "Simon Says Game", href: "https://github.com/ujjwal977" },
  { name: "Amazon Clone", href: "https://github.com/ujjwal977" },
];

const achievements = [
  {
    title: "Full Stack Developer Internship",
    description:
      "Completed a 45-day online internship at Codec Technology and gained practical full-stack development experience.",
    icon: "award",
    link: LINKEDIN,
  },
  {
    title: "Hackathon Participation",
    description:
      "Participated in a GDG hackathon, collaborating on innovative technology solutions and team problem-solving.",
    icon: "code",
    link: GITHUB,
  },
  {
    title: "BCA — 5th Semester",
    description:
      "BCA student at RKDF University, currently in the 5th semester, building practical full-stack and frontend development skills.",
    icon: "server",
    link: LINKEDIN,
  },
  {
    title: "Full Stack Developer Training",
    description:
      "Completed offline hands-on training at CCL focused on frontend, backend, database concepts, and web applications.",
    icon: "book",
    link: LINKEDIN,
  },
  {
    title: "Modern Web Development",
    description:
      "Building responsive experiences with HTML, CSS, JavaScript, React.js, Tailwind CSS, Bootstrap, and modern tools.",
    icon: "cloud",
    link: GITHUB,
  },
  {
    title: "Full Stack Projects",
    description:
      "Built responsive web projects including a cafeteria booking system, car rental interface, Simon Says game, and Amazon clone.",
    icon: "cpu",
    link: GITHUB,
  },
];

const Achievements = () => {
  return (
    <div className="relative">
      <div className="css-particles css-particles-violet" aria-hidden />
      <div className="relative z-10">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What I have accomplished</p>
          <h2 className={styles.sectionHeadText}>Achievements.</h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:mt-14 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 110} className={index === stats.length - 1 ? "col-span-2 lg:col-span-1" : ""}>
              <a
                href={stat.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`${stat.value}${stat.suffix} ${stat.label} — open proof`}
              >
                <Tilt
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  glareEnable
                  glareColor="#915EFF"
                  glareMaxOpacity={0.08}
                  perspective={800}
                  scale={1.02}
                  transitionSpeed={1300}
                >
                  <div
                    className="premium-card rounded-2xl px-5 py-8 text-center"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <h3
                      className="text-[34px] font-bold leading-none text-white sm:text-[40px]"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </h3>
                    <p
                      className="mt-2.5 text-[13px] leading-snug text-secondary sm:text-[14px]"
                      style={{ transform: "translateZ(14px)" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                </Tilt>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement.title} delay={(index % 2) * 110}>
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <Tilt
                  tiltMaxAngleX={7}
                  tiltMaxAngleY={7}
                  glareEnable
                  glareColor="#915EFF"
                  glareMaxOpacity={0.06}
                  perspective={1000}
                  scale={1.012}
                  transitionSpeed={1400}
                  className="h-full"
                >
                  <div
                    className="premium-card flex h-full items-start gap-5 rounded-2xl p-6 sm:p-7"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#915EFF]/30 bg-[#915EFF]/10"
                      style={{ transform: "translateZ(22px)" }}
                    >
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d={ICONS[achievement.icon]} />
                      </svg>
                    </span>
                    <div className="flex-1" style={{ transform: "translateZ(12px)" }}>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-[17px] font-semibold leading-snug text-white sm:text-[18px]">
                          {achievement.title}
                        </h4>
                        <span className="shrink-0 text-[13px] text-[#915EFF]" aria-hidden>
                          ↗
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] leading-[23px] text-secondary">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </Tilt>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="premium-card mt-6 rounded-2xl p-6 sm:p-7">
          <h3 className="text-[20px] font-semibold text-white">
            Open Source Contributions
          </h3>
          <p className="mt-2 text-[14px] leading-[23px] text-secondary">
            Five pull requests currently open / under review across Supabase,
            Next.js, httpx, tRPC and Testing Library.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {openSourcePRs.map((pr) => (
              <a
                key={pr.href}
                href={pr.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#915EFF]/40 bg-[#915EFF]/10 px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#915EFF]/20"
              >
                {pr.name} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Achievements, "achievements");
