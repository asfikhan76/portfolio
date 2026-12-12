// Single typed content source for the portfolio.
// Every string here comes from Muhammad Asfandyar's own portfolio (the
// static site in /home/asfandi/portfolio/My Portfolio: its pages, README, and
// the facts he stated there). Never add projects, dates, tools, or claims
// that are not in those sources.
// Site text rule: no em dashes anywhere in string values.

export interface Role {
  /** "role" for a job (briefcase glyph, the About bento's current-role card
   *  shows the first one), "project" for a project (rocket glyph).
   *  Optional: entries without it are projects. */
  kind?: "role" | "project";
  /** A job's organization, or a project's category line. */
  company: string;
  /** The job title, or the project's name (the timeline's heading). */
  title: string;
  /** The About bento's focal line for a role, verbatim from the source and
   *  short enough for two lines. Falls back to highlights[0]. */
  focus?: string;
  /** One-line context, shown above the highlights. */
  summary?: string;
  /** Where it runs, when there is somewhere to point: "Live on Vercel",
   *  "In progress". Optional: local builds have nothing to say here. */
  location?: string;
  /** Month-name form, e.g. "May 2025". Optional: projects carry no dates. */
  start?: string;
  end?: string | "Present";
  /** Live URL, when the project is deployed. */
  href?: string;
  highlights: string[];
  tags: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  field?: string;
  start?: string;
  end?: string;
}

export interface Project {
  name: string;
  summary: string;
  tools: string[];
  link?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
}

export type SkillGroupId =
  | "domains"
  | "full-stack"
  | "ai-ml"
  | "security"
  | "devops"
  | "iot-mobile"
  | "practices";

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
  items: string[];
}

export interface SiteLink {
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  title: string;
  bio: string;
  location: string;
  /** Standard time zone of `location`; drives the local clocks. */
  timeZone: { iana: string; abbr: string; label: string };
  spokenLanguages: string[];
  /** Timeline entries: the role first, then the projects. */
  experience: Role[];
  education: EducationEntry[];
  projects: Project[];
  skills: SkillGroup[];
  /** The tools shown by the About bento's marquee (a keyword ticker). */
  featuredTools: string[];
  /** Skills & Tools wall: the subline under its heading. */
  skillsSubline: string;
  /** Projects headline in three parts: before, the accent word, after. */
  experienceHeadline: [string, string, string];
  /** Headline specializations for the About bento. */
  specializations: string[];
  /** The two scrolling word rows behind the About portrait (decorative). */
  portraitWords: [string[], string[]];
  certifications: Certification[];
  links: SiteLink[];
  /** Hero subline, in two parts joined by " | " (one line from sm, two below). */
  heroSubline: [string, string];
  /** The footer's one role line, under the logo. */
  footerRole: string;
  /** "More about me" intro after the About bento. headline: the plain line, then
   *  the accent phrase on its own line. paragraphs: rendered in order; add one entry per paragraph.
   *  photo: a path under public/, its intrinsic size, and its alt text. */
  moreAbout: {
    eyebrow: string;
    headline: [string, string];
    paragraphs: string[];
    photo: { src: string; width: number; height: number; alt: string };
  };
  /** aboutPortrait: the About bento's cut-out (a transparent PNG, so the portrait
   *  word rows pass behind him). A path under public/, its intrinsic size, alt text. */
  aboutPortrait: { src: string; width: number; height: number; alt: string };
  /** email: the only direct contact method. cta: the one contact-intent label, used by every contact CTA.
   *  headline: the contact panel's h2 (before, accent word, after). line: its static terminal line. */
  contact: { email: string; cta: string; headline: [string, string, string]; line: string };
  /** Public resume PDF, served from public/. */
  resume: { href: string };
  /** The Get in Touch sheet. trigger: the navbar pill's and mobile nav's label. */
  contactSheet: {
    trigger: string;
    title: string;
    subtitle: string;
    call: { title: string; subtitle: string };
    email: { title: string };
    also: string;
  };
  /** /book-a-call: the header copy and the WhatsApp link the page offers. */
  bookACall: {
    path: string;
    eyebrow: string;
    headline: [string, string];
    whatsapp: string;
    seo: { title: string; description: string };
  };
  /** /credits: the notices the Skills & Tools logos' licenses require.
   *  Each entry: the mark, its notice, and links (source, license). */
  credits: {
    title: string;
    description: string;
    intro: string;
    entries: { mark: string; notice: string; links: SiteLink[] }[];
  };
  /** image: the headshot for the JSON-LD Person (a path under public/). */
  seo: { title: string; description: string; image: string };
}

export const content = {
  name: "Muhammad Asfandyar",
  title: "Full Stack & AI/ML Developer",
  // Sentence 1 is the hero headline (with its accent word), sentence 2 the
  // intro under the projects headline, sentence 3 the About portrait's
  // caption (lib/hero-headline.ts, components/Experience.tsx, PortraitCard).
  bio: "I build secure, intelligent software. Across full-stack development, applied AI and machine learning, and cybersecurity, I ship live products in every track I work in. Architecture, databases, APIs, styling, hosting, and security: I handle all of it myself.",
  location: "Peshawar, Pakistan",
  heroSubline: ["Hello I’m Asfandyar", "A Full Stack, AI/ML & Cybersecurity Developer"],
  footerRole: "Full Stack & AI/ML Developer | Peshawar, Pakistan",

  moreAbout: {
    eyebrow: "MORE ABOUT ME",
    headline: ["I’m Asfandyar, a", "Full Stack & AI/ML Developer"],
    paragraphs: [
      "I'm a Computer Science undergraduate in my 7th semester at the University of Engineering and Technology, Peshawar. Over the last few semesters I've focused on three areas that I genuinely enjoy: full-stack web development, applied AI and machine learning, and cybersecurity.",
      "I've designed, built, and deployed multiple live projects by myself, from a production MERN e-commerce storefront (GemsInsider), to an explainable-AI crop disease detector (CropGuard AI), to an AI business command center (OpsPulse). On each project I handle the architecture, databases, APIs, styling, hosting, and deployment myself.",
      "As a Certified Ethical Hacker (CEH), security is a core part of how I build, not an afterthought. I think in terms of JWT auth, safe input handling, and hardening from day one, which is unusual at the junior level and shows up in the quality of my work.",
      "I'm a quick learner and a self-starter. I'm looking for junior developer, AI/ML, or security roles where I can grow under senior engineers while shipping clean, reliable, and responsive results on schedule.",
    ],
    photo: {
      src: "/asfand-portrait.jpg",
      width: 680,
      height: 680,
      alt: "Portrait of Muhammad Asfandyar in a black hoodie with his arms crossed",
    },
  },
  // Background removed from My Portfolio/asfi.jpeg (rembg birefnet-portrait),
  // trimmed to the subject: the About card composites it over the word rows
  // with a drop shadow. The framed photo below comes from asfand.jpeg.
  aboutPortrait: {
    src: "/asfi-cutout.png",
    width: 886,
    height: 1433,
    alt: "Cut-out portrait of Muhammad Asfandyar with his arms crossed",
  },
  // Peshawar, Pakistan: Pakistan observes no daylight saving time.
  timeZone: { iana: "Asia/Karachi", abbr: "PKT", label: "PKT (UTC+5)" },
  spokenLanguages: ["English", "Urdu"],

  // The experience timeline: his one role first (also the About bento's
  // current-role card), then the sixteen projects. Dates are omitted on
  // purpose: his sources list none.
  experience: [
    {
      // Muhammad_Asfandyar_CV.pdf, "Experience": "Self-Employed Web
      // Developer | Freelance". The five bullets are the CV's, in its
      // order; the focal line is the first clause of bullet four.
      kind: "role",
      company: "Freelance",
      title: "Self-Employed Web Developer",
      focus: "Deployed and maintained live production projects",
      highlights: [
        "Designed and built responsive, mobile-friendly websites and web applications for clients, converting requirements and designs into clean, cross-browser compatible pages.",
        "Developed and customized full-stack solutions end to end: structure, styling, functionality, and deployment to live hosting (Vercel, cPanel).",
        "Independently handled hosting, domains, and deployment for all live projects (Vercel, Streamlit, cPanel), from build through to going live in production.",
        "Deployed and maintained live production projects, handling updates, fixes, and performance.",
        "Troubleshot website errors, layout issues, and technical problems, ensuring sites ran smoothly after launch.",
      ],
      tags: ["Full-Stack Development", "Responsive Design", "Deployment & Hosting"],
    },
    {
      company: "Full-Stack Pharmacy E-commerce",
      title: "Malakand Medicines",
      summary: "A production online pharmacy: medicine catalog, cart and checkout, prescription upload, order tracking, and customer accounts.",
      location: "Live at malakandmedicines.com",
      href: "https://malakandmedicines.com",
      highlights: [
        "Built with Next.js 15, React 19, TypeScript, Tailwind CSS and MongoDB Atlas, with an admin dashboard, secure auth, SMTP notifications, and SEO.",
      ],
      tags: ["Next.js", "React", "TypeScript", "MongoDB"],
    },
    {
      company: "Natural Sapphire E-commerce",
      title: "MexiGems",
      summary: "A natural sapphire storefront: a 35-stone catalogue with per-gem video and specifications, filters, and customer accounts.",
      location: "Live at mexigems.com",
      href: "https://mexigems.com",
      highlights: [
        "Built on a custom Node.js server and MongoDB Atlas, with saved favourites, an admin panel, and SMTP order notifications.",
      ],
      tags: ["Node.js", "MongoDB", "JavaScript", "E-commerce"],
    },
    {
      company: "AI Business Command Center",
      title: "OpsPulse",
      summary: "Real-time operational intelligence in a live dashboard.",
      location: "Live on Vercel",
      href: "https://v0-opspulse.vercel.app/",
      highlights: [
        "Natural-language querying, smart CSV analysis, and automated executive reporting, built and deployed end to end.",
      ],
      tags: ["Next.js", "Gemini", "AI", "Dashboards"],
    },
    {
      company: "Explainable Crop Disease Detection",
      title: "CropGuard AI",
      summary: "Detects disease from leaf photos across 38 classes, with severity and treatment advice.",
      location: "Live on Streamlit Cloud",
      href: "https://cropguardai-project.streamlit.app/",
      highlights: [
        "Grad-CAM heatmaps show exactly where the model looked, so every prediction is explainable.",
      ],
      tags: ["TensorFlow", "MobileNetV2", "Grad-CAM", "Streamlit"],
    },
    {
      company: "Production MERN E-commerce Store",
      title: "GemsInsider",
      summary: "A gemstones storefront running in production at gemsinsider.co.",
      location: "Live at gemsinsider.co",
      href: "https://gemsinsider.co",
      highlights: [
        "JWT auth, cart, checkout and payment flow, order management, admin panel, search, and filtering.",
      ],
      tags: ["React", "Node/Express", "MongoDB", "JWT"],
    },
    {
      company: "Cybersecurity Meets Machine Learning",
      title: "Intrusion Detection System",
      summary: "Detects suspicious network activity from packet-capture data.",
      highlights: [
        "A practical application of my CEH training: an ML pipeline in scikit-learn, served through Flask.",
      ],
      tags: ["Python", "Flask", "scikit-learn", "Network Security"],
    },
    {
      company: "PHP + MySQL Booking App",
      title: "AuraTickets",
      summary: "A ticket booking application built for a database course project.",
      highlights: ["Booking flow, records, and reports handled end to end with plain PHP and MySQL on XAMPP."],
      tags: ["PHP", "MySQL", "XAMPP"],
    },
    {
      company: "Team Learning Management System",
      title: "Medical LMS",
      summary: "A learning management system for medical students.",
      highlights: ["Built as a team of two with Zaka Ullah, my first collaborative project."],
      tags: ["LMS", "Team Project", "Healthcare"],
    },
    {
      company: "IoT Health Wearable",
      title: "SmartVitals",
      summary: "A wearable health device, built as my final year project.",
      location: "In progress",
      highlights: ["My FYP: an IoT wearable that tracks health metrics, currently in progress."],
      tags: ["IoT", "Wearable", "Healthcare"],
    },
    {
      company: "Academic Records System",
      title: "Student Management System",
      summary: "Student records and coursework data in one management system.",
      highlights: ["Built to practice structured application design and data handling."],
      tags: ["CRUD", "Data Management"],
    },
    {
      company: "RoBERTa-Powered Content Detector",
      title: "AI Text Detection Tool",
      summary: "Tells human-written from AI-generated text.",
      highlights: ["Fine-tuned a transformer model on human and AI-written text, then served it through a clean interface."],
      tags: ["Python", "RoBERTa", "Transformers", "NLP"],
    },
    {
      company: "Association Mining on Retail Data",
      title: "Market Basket Analysis",
      summary: "Apriori applied to real retail data to uncover buying patterns.",
      highlights: ["Data science handled end to end, from cleaning the data to the insights."],
      tags: ["Python", "Pandas", "Apriori", "Data Science"],
    },
    {
      company: "Game AI with Pygame",
      title: "Connect Four",
      summary: "Connect Four with a built-in AI opponent.",
      highlights: ["A playable board against a computer opponent, written in Python."],
      tags: ["Python", "Pygame", "Game AI"],
    },
    {
      company: "Two IoT Automation Builds",
      title: "Smart Fan & Smart Irrigation",
      summary: "Hands-on IoT projects: a smart fan and smart irrigation.",
      highlights: ["Two builds covering sensing and automated control."],
      tags: ["IoT", "Automation"],
    },
    {
      company: "Mobile App with Local Storage",
      title: "Flutter Task App",
      summary: "A task manager built in Flutter with on-device storage.",
      highlights: ["Offline persistence with SQFlite: tasks stay on the device."],
      tags: ["Flutter", "SQFlite", "Mobile"],
    },
    {
      company: "Health & Sales Analysis",
      title: "Data Analysis",
      summary: "Data analysis projects across health and sales datasets.",
      highlights: ["Exploratory analysis turning raw datasets into clear charts and takeaways."],
      tags: ["Python", "Pandas", "Data Analysis"],
    },
  ] as Role[],

  education: [
    {
      school: "University of Engineering and Technology, Peshawar",
      degree: "Bachelor of Science (BS)",
      field: "Computer Science",
      start: "2023",
      end: "2027",
    },
    {
      school: "Cadet College Razmak",
      degree: "FSc",
      start: "2020",
      end: "2022",
    },
    {
      school: "EC-Council",
      degree: "Certified Ethical Hacker (CEH)",
    },
  ] as EducationEntry[],

  projects: [],
  certifications: [],

  skills: [
    {
      id: "domains",
      label: "Focus Areas",
      items: [
        "Full-Stack Development",
        "AI & Machine Learning",
        "Cybersecurity",
        "Explainable AI",
        "Data Analysis",
      ],
    },
    {
      id: "full-stack",
      label: "Full-Stack Web",
      items: [
        "React",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "MySQL",
        "PHP",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      id: "ai-ml",
      label: "AI & Machine Learning",
      items: [
        "Python",
        "TensorFlow",
        "Keras",
        "scikit-learn",
        "Pandas",
        "NumPy",
        "OpenCV",
        "Google Gemini",
        "Streamlit",
        "Flask",
      ],
    },
    {
      id: "security",
      label: "Cybersecurity",
      items: ["Burp Suite", "Metasploit", "Wireshark", "Nmap"],
    },
    {
      id: "devops",
      label: "Tools & Platforms",
      items: ["Git", "GitHub", "Vercel", "cPanel", "XAMPP", "Linux"],
    },
    {
      id: "iot-mobile",
      label: "IoT & Mobile",
      items: ["Arduino", "Flutter"],
    },
    {
      id: "practices",
      label: "Practices",
      items: [
        "Security-First Development",
        "REST APIs",
        "JWT Auth",
        "Transfer Learning",
        "Responsive Design",
        "Version Control",
        "Deployment & Hosting",
      ],
    },
  ],

  // The line under the Skills & Tools heading: a plain description of the
  // wall, no claims beyond the tool list above.
  skillsSubline: "The tools I build with, across full stack, AI/ML, security, and deployment.",

  // The projects section's headline; the middle part is the italic
  // gradient accent word.
  experienceHeadline: ["Sixteen projects,", "built", " end to end."],

  // The About bento's keyword ticker, in the spirit of his own site's
  // marquee: stack words and certifications the logo wall does not spell
  // out (Nmap, VS Code, HTML/CSS, and Vite are words here, not tiles).
  featuredTools: [
    "MERN",
    "Next.js",
    "React",
    "TypeScript",
    "HTML/CSS",
    "Vite",
    "TensorFlow",
    "Keras",
    "Grad-CAM",
    "MobileNetV2",
    "Google Gemini",
    "Streamlit",
    "Explainable AI",
    "Ethical Hacking",
    "OWASP Top 10",
    "Nmap",
    "VS Code",
    "SQL",
    "XAMPP",
    "cPanel",
    "Linux",
    "Vercel",
    "Git",
    "GitHub",
    "MongoDB",
    "Tailwind CSS",
    "Express",
    "CEH v13",
  ],

  // Four headline items for the About bento's check list.
  specializations: ["Full-Stack Development", "AI & Machine Learning", "Cybersecurity", "Explainable AI"],

  // Words for the two scrolling rows behind the About portrait: his roles
  // and stacks, verbatim from the skill groups (tools stay out; the tools
  // marquee shows them).
  portraitWords: [
    ["Full Stack", "AI & Machine Learning", "Cybersecurity", "Next.js"],
    ["React", "TensorFlow", "MERN", "Ethical Hacking"],
  ],

  links: [
    { label: "GitHub", href: "https://github.com/asfikhan76" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/asfandi-asfandyar-141b223b0" },
    { label: "WhatsApp", href: "https://wa.me/923196194283" },
    { label: "Instagram", href: "https://www.instagram.com/asfandyar3576" },
    { label: "Facebook", href: "https://www.facebook.com/share/1H8qyiJvn5/" },
  ],

  contact: {
    email: "asfandiasfandyar156@gmail.com",
    cta: "Let’s Connect",
    headline: ["Let’s work", "together", "."],
    line: "asfandyar@dev: secure, tested, and ready to ship.",
  },

  resume: {
    href: "/muhammad-asfandyar-cv.pdf",
  },

  // The sheet's first card leads to /book-a-call (the WhatsApp page).
  contactSheet: {
    trigger: "WhatsApp",
    title: "Get in Touch",
    subtitle: "Pick a way to connect",
    call: { title: "Message on WhatsApp", subtitle: "I reply quickly" },
    email: { title: "Email Me" },
    also: "Also find me on",
  },

  // No Cal.com account: the page keeps its header and atmosphere, and the
  // booking embed is replaced by a WhatsApp CTA.
  bookACall: {
    path: "/book-a-call",
    eyebrow: "CONTACT",
    headline: ["Let’s Get", "In Touch"],
    whatsapp: "https://wa.me/923196194283",
    seo: {
      title: "Get in Touch | Muhammad Asfandyar",
      description:
        "Message Muhammad Asfandyar about a junior developer, AI/ML, or security role, or about a project.",
    },
  },

  // The notices the marks on the Skills & Tools wall ask for. Each follows
  // its owner's requested wording.
  credits: {
    title: "Credits",
    description: "Credits and license notices for the tool logos on Muhammad Asfandyar’s portfolio.",
    intro: "The logos on the Skills & Tools wall, and the notices their licenses ask for.",
    entries: [
      {
        mark: "Tool logos",
        notice:
          "From Simple Icons, released under CC0 1.0. Every mark belongs to its owner and appears only to name a tool I work with; no endorsement is implied.",
        links: [
          { label: "Simple Icons", href: "https://simpleicons.org/" },
          { label: "CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
        ],
      },
      {
        mark: "Git",
        notice:
          "Git Logo by Jason Long is licensed under the Creative Commons Attribution 3.0 Unported License. Shown here in one color.",
        links: [
          { label: "Git logos", href: "https://git-scm.com/community/logos" },
          { label: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" },
        ],
      },
      {
        mark: "Linux (Tux)",
        notice:
          "Tux, the Linux mascot, by Larry Ewing and Simon Budig is licensed under the Creative Commons Attribution-ShareAlike 3.0 Unported License. Shown here in one color, under the same license.",
        links: [
          { label: "linux.org", href: "https://www.linux.org/" },
          { label: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" },
        ],
      },
      {
        mark: "Python",
        notice:
          "The Python logo is a trademark of the Python Software Foundation, used here in one color to name a language I work with.",
        links: [
          { label: "Python Software Foundation", href: "https://www.python.org/psf/trademarks/" },
        ],
      },
    ],
  },

  seo: {
    title: "Muhammad Asfandyar | Full Stack & AI/ML Developer",
    description:
      "Full Stack Developer, AI and Machine Learning practitioner, and Certified Ethical Hacker (CEH) based in Pakistan. I build AI-powered, security-tested web apps end to end.",
    // The same headshot the About portrait and the "More about me" photo use.
    image: "/asfand-portrait.jpg",
  },
} satisfies SiteContent;
