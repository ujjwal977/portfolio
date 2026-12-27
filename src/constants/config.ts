type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks?: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Ujjwal Kr Tiwari — Portfolio",
    fullName: "Ujjwal Kr Tiwari",
    email: "ujjwaltiwari9692@gmail.com",
  },
  hero: {
    name: "Ujjwal Kr Tiwari",
    p: [
      "A passionate Frontend Developer",
      "I create beautiful, interactive, and responsive websites using HTML, CSS, JavaScript, and modern web technologies.",
    ],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I'm Ujjwal Kr Tiwari, a passionate Full Stack Web Developer who enjoys
      building modern, responsive, and dynamic web applications. I work with frontend
      and backend technologies, database management, and creative UI/UX design.
      I love solving problems, learning new technologies, and transforming ideas
      into powerful digital experiences.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    // feedbacks section removed — not rendered in app
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Each project below is a complete full-stack application with
    production-grade architecture and a live deployment. Open the live demo
    to try it, or explore the source code where the repository is public.`,
    },
  },
};
