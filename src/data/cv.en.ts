import type { Cv } from "./types";

/**
 * English CV content. Mirrors D:\Homework\CV\main.tex.
 * `title`, `subtitle` and `bullets` accept inline HTML (e.g. <strong>, <a>).
 */
export const cvEn: Cv = {
  profile: {
    name: "Kaitai Zhang",
    photo: "/my_photo.jpg",
    tagline: "Software developer and M.Sc. student in Information Technology at HKUST",
    links: [
      { label: "zhang_kt_hk@outlook.com", href: "mailto:zhang_kt_hk@outlook.com" },
      { label: "GitHub", href: "https://github.com/Bob8259" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kaitai-zhang-b903b6338" },
      { label: "CV (PDF)", href: "cv.pdf" },
    ],
    intro:
      "I'm a Master's student in Information Technology at the Hong Kong University of Science and Technology, expected to graduate in June 2027. I previously studied Computer Science at Hong Kong Baptist University and worked as a research assistant and software intern at HKBU.",
  },

  sections: [
    {
      id: "education",
      title: "Education",
      entries: [
        {
          title: "Hong Kong University of Science and Technology",
          outline: "HKUST",
          subtitle: "Master of Information Technology",
          meta: "Sep 2026 – Jun 2027",
          gpa: "Current cGPA: 3.8/4.3",
          note: "Current student; expected to graduate in June 2027.",
          bullets: [
            "<strong>Relevant coursework:</strong> Data Mining and Knowledge Discovery, Advanced Algorithms, Machine Learning.",
          ],
        },
        {
          title: "Hong Kong Baptist University",
          outline: "HKBU",
          subtitle: "Bachelor of Science (Hons.) in Computer Science — First Class Honours",
          meta: "Sep 2021 – Jun 2025",
          gpa: "Cumulative GPA: 3.66/4.0",
          bullets: [
            "<strong>Relevant coursework:</strong> Software Engineering, Artificial Intelligence Application Development.",
          ],
        },
      ],
    },

    {
      id: "experience",
      title: "Experience",
      entries: [
        {
          title: "Research Assistant",
          subtitle: "HKBU Language Centre, Hong Kong",
          meta: "Sep 2025 – May 2026",
          bullets: [
            "Designed a realistic on-screen AI avatar for Chinese medicine learning by integrating <strong>Azure Speech-to-Text</strong>, an <strong>LLM API</strong>, and <strong>Azure Text-to-Speech</strong> into a voice-conversation pipeline, increasing student engagement by 50%.",
            "Built an automated homework-grading system that processes text, image, and PDF submissions, evaluates answers against rubrics with <strong>multimodal AI</strong>, and uses a <strong>task queue</strong> for concurrent grading, increasing grading speed by 300%.",
          ],
        },
        {
          title: "Part-time Intern",
          subtitle: "HKBU Language Centre, Hong Kong",
          meta: "Feb 2025 – Aug 2025",
          bullets: [
            "Built a centralized identity service with <strong>OAuth 2.0</strong> and <strong>Next.js</strong> to unify user authentication and secure single sign-on (SSO) across multiple internal applications, reducing authentication latency and login time by 30%.",
            "Automated <strong>CI/CD</strong> with <strong>GitHub Actions</strong> for deployment to <strong>Alibaba Cloud ECS</strong>, packaging the <strong>Next.js</strong> application with standalone output to remove redundant files, reducing deployment package size by 70% and deployment time by 40%.",
          ],
        },
        {
          title: "Software Developer Intern",
          subtitle: "HKBU Language Centre, Hong Kong",
          meta: "May 2024 – Jun 2024",
          bullets: [
            "Built and deployed a self-hosted multi-tenant database platform with <strong>SurrealDB</strong>, <strong>Nuxt.js</strong>, and <strong>Alibaba Cloud ECS</strong>. Containerized services with <strong>Docker Compose</strong> and configured server and domain routing for internal database access.",
          ],
        },
        {
          title: "Website Developer",
          subtitle: "Songshan Lake Materials Laboratory, Dongguan",
          meta: "Jul 2024 – Aug 2024",
          bullets: [
            "Integrated <strong>C++</strong> physics-simulation algorithms into <strong>FastAPI</strong> by loading compiled <strong>DLLs</strong> through <strong>ctypes</strong>, improving simulation execution speed by 70%.",
            "Developed a responsive website introducing the laboratory, with data visualizations built using <strong>Vue 3</strong> and an adaptive interface for different device sizes.",
            "Deployed the web application on <strong>Windows Server</strong> with <strong>Apache</strong>, adapting the deployment architecture to hardware constraints in a Windows environment.",
          ],
        },
        {
          title: "Software Developer (Government Internship Scheme)",
          outline: "Software Developer (Gov't Scheme)",
          subtitle: "Profind AI, Hong Kong",
          meta: "Dec 2023 – Jan 2024",
          bullets: [
            "Developed a university-focused CV-improvement platform with <strong>Next.js</strong> and the <strong>OpenAI API</strong>, enabling students to upload PDF resumes and receive AI-generated text feedback, increasing daily active users by 5%.",
            "Automated user registration by integrating <strong>Tally Forms</strong>, <strong>Zapier</strong>, and <strong>Supabase</strong> for user-data management, deploying the full-stack application on <strong>Vercel</strong>.",
          ],
        },
        {
          title: "Intern",
          outline: "Intern (Ping An Bank)",
          subtitle: "Ping An Bank, Shenzhen Branch",
          meta: "May 2023 – Aug 2023",
          bullets: [
            "Automated WeChat data collection using <strong>Python</strong> and <strong>PyAutoGUI</strong> and analyzed the resulting data with <strong>pandas</strong> and <strong>Matplotlib</strong>, increasing operational efficiency by 150%.",
          ],
        },
      ],
    },

    {
      id: "research",
      title: "Research Experience",
      entries: [
        {
          title: "Hong Kong Baptist University",
          outline: "Visual-LLM-Logic (VLL)",
          note: "Supervisor: Dr. Renjie Wan",
          meta: "Jun 2024 – Jun 2025",
          bullets: [
            "Developed <strong>Visual-LLM-Logic (VLL)</strong>, an award-winning hybrid AI framework for MOBA games that combines <strong>YOLO</strong>-based real-time object detection, <strong>LLM</strong>-driven strategic planning, and a logic-based tactical decision layer.",
            "Designed an asynchronous modular architecture that coordinates perception, reasoning, and action components using <strong>AutoJS</strong>, enabling rapid adaptation and transparent, context-aware gameplay decisions.",
          ],
        },
        {
          title: "Hong Kong Baptist University",
          outline: "HKBUniverse",
          note: "Supervisor: Dr. Choy, Martin Man Ting",
          meta: "Sep 2023 – Jan 2024",
          bullets: [
            "Contributed to <strong>HKBUniverse</strong>, an immersive AI-enabled virtual environment, by building a <strong>Java</strong>-based backend integration with the <strong>Google Gemini API</strong> to refine item descriptions and return structured JSON output.",
            "Developed a <strong>Python</strong> point-cloud detection prototype for spatial analysis and visualization within the virtual environment.",
          ],
        },
      ],
    },

    {
      id: "projects",
      title: "Projects",
      entries: [
        {
          title: "Gaming Automation Tool",
          meta: "Jan 2025 – Present",
          links: [{ label: "GitHub", href: "https://github.com/Bob8259/zkqCodeOpen" }],
          bullets: [
            "Developed an Android gaming automation platform with root access using <strong>Kotlin</strong>, <strong>Jetpack Compose</strong>, <strong>libsu</strong>, Android AccessibilityService, and MediaProjection, orchestrating multi-account workflows with scheduled, configurable game tasks and serving 320 daily active users.",
            "Built a local command bridge using <strong>Ktor WebSockets</strong>, root shell services, and JSON APIs to connect the Android UI to touch-injection and file-operation services, supporting up to 10 simultaneous touch pointers.",
            "Trained custom <strong>YOLO26</strong> models for game-scene recognition and deployed them in an on-device detection service using <strong>ONNX Runtime</strong> and <strong>NanoHTTPD</strong>, exposing model loading and inference through local APIs.",
            "Integrated <strong>SQLite</strong> for local data persistence, accelerated the project website with the <strong>Cloudflare CDN</strong> to improve page-load speed by 40%, and protected API requests and responses from interception with <strong>X25519</strong> encryption.",
          ],
        },
        {
          title: "Mobile Game Client Security Analysis",
          subtitle:
            "Native protection reversing and client-side data exposure · Independent security research",
          meta: "Dec 2026 – Jan 2027",
          links: [
            {
              label: "Security analysis summary",
              href: "#/security",
            },
            {
              label: "Demo video",
              href: "https://www.bilibili.com/video/BV1Ty2bzfEuW/",
            },
          ],
          bullets: [
            "Analyzed the native protection of a commercial mobile game client in an independent study: decoded the APK, diffed a clean <strong>/proc/&lt;pid&gt;/mem</strong> dump against the on-disk ELF to rebuild the ~5.11 MB runtime-decrypted image for <strong>IDA Pro</strong> / <strong>Hex-Rays</strong>, and mapped its startup checks using observational <strong>Frida</strong> hooks and matched-control experiments.",
            "Named the packer as <strong>Promon SHIELD</strong>, reversed its payload decryptor to <strong>ChaCha20 with 8 rounds</strong> plus a static nonce and XOR key derivation, and proved a suspected “value decoder” was actually a 64-bit self-integrity checksum over ~97 KB of <strong>.text</strong>.",
            "Isolated the anti-debugging trigger to an abstract <strong>AF_UNIX</strong> socket name containing “frida”, read from <strong>/proc/&lt;pid&gt;/net/unix</strong>, and documented a forked <strong>ptrace</strong> helper with a <strong>wait4</strong> watchdog thread that silently terminates the app within milliseconds if the helper dies.",
            "Identified a client-side trust weak point in the game: the opponent's state is held in full in the client process's own heap; demonstrated read-only extraction through <strong>adb</strong> root and <strong>/proc/&lt;pid&gt;/mem</strong>, and designed a <strong>pagemap</strong>-based scan that skips non-resident decoy mappings.",
          ],
        },
        {
          title: "Investment Notes",
          subtitle: "Book manuscript (in Chinese) · Independent quantitative research project",
          meta: "2026",
          links: [{ label: "Read the book (PDF)", href: "investment-notes.pdf" }],
          bullets: [
            "Wrote a Chinese book manuscript on quantitative investing, covering market efficiency, factor returns, factor-by-factor analysis, factor decay, asset selection, and practical pitfalls.",
            "Backed it with independent <strong>Python</strong> research on <strong>CRSP</strong> data: factor proxy construction, robustness tests, and long-horizon strategy backtests (1994–2025).",
          ],
        },
      ],
    },

    {
      id: "publications",
      title: "Publications",
      entries: [
        {
          title:
            "Advancing Music Therapy: Integrating Eastern Five-Element Music Theory and Western Techniques with AI in the Novel Five-Element Harmony System",
          outline: "Five-Element Harmony System",
          italic: true,
          subtitle: "Accepted for presentation at ISCSLP 2024",
          links: [
            {
              label: "IEEE Xplore",
              href: "https://ieeexplore.ieee.org/abstract/document/10800517",
            },
          ],
        },
        {
          title:
            "EmoSpeech: A Corpus of Emotionally Rich and Contextually Detailed Speech Annotations",
          outline: "EmoSpeech",
          italic: true,
          subtitle: "Accepted for presentation at ISCSLP 2024",
          links: [
            {
              label: "IEEE Xplore",
              href: "https://ieeexplore.ieee.org/abstract/document/10800745",
            },
          ],
        },
      ],
    },

    {
      id: "awards",
      title: "Awards and Scholarships",
      entries: [
        {
          title: "ASMPT Technology Award 2025, Silver Award",
          outline: "ASMPT Technology Award 2025",
          subtitle: "Nominated by the Department of Computer Science",
          meta: "Jun 2025",
          links: [
            {
              label: "Details",
              href: "https://www.comp.hkbu.edu.hk/v1/?page=std_ach&id=235",
            },
          ],
        },
        {
          title: "Prototyping Award, Young Creative Entrepreneur (YCE)",
          outline: "Prototyping Award (YCE)",
          subtitle: "Academy of Visual Arts",
          meta: "Jun 2025",
        },
        {
          title: "Concentration Award for Top Grades",
          subtitle: "Department of Computer Science",
          meta: "Sep 2024",
        },
        {
          title: "HKSTP Ideation Financial Grant",
          subtitle: "Hong Kong Science Park",
          meta: "Aug 2024",
        },
        {
          title: "Market Validation Award, Startup Weekend Social Innovation Competition",
          outline: "Market Validation Award",
          subtitle: "HKBU Triangle",
          meta: "Mar 2024",
          links: [
            {
              label: "Details",
              href: "https://cisl.hkbu.edu.hk/Whats-On/Event-Calendar/2024/Techstars_-Startup-Weekend-2024.html",
            },
          ],
        },
        {
          title: "Outstanding Student Scholarship",
          subtitle: "Department of Computer Science",
          meta: "Sep 2023",
        },
        {
          title: "Undergraduate Scholarship",
          subtitle: "Department of Computer Science",
          meta: "Sep 2022",
        },
      ],
    },

    {
      id: "entrepreneurship",
      title: "Entrepreneurial Experience",
      entries: [
        {
          title: "Head of Technology",
          subtitle: "Bio-Leisure, Hong Kong",
          meta: "Feb 2024 – Dec 2025",
          links: [
            {
              label: "Project page",
              href: "https://cisl.hkbu.edu.hk/triangle/Projects/Bio-Leisure.html",
            },
          ],
          bullets: [
            "<strong>Technical team leadership:</strong> Led a 9-member team through the agile development of interactive AR software, coordinating delivery of immersive, script-driven outdoor experiences for historical sites that attracted more than 500 users.",
            "<strong>3D AR avatar development:</strong> Implemented multilingual interactions with a 3D AR avatar, combining speech recognition and synthesis to support interactive user experiences.",
            "<strong>Cloud and AI integration:</strong> Deployed the application on <strong>Azure Virtual Machines</strong> and integrated the <strong>Azure LLM API</strong> to power avatar dialogue.",
          ],
        },
      ],
    },

    {
      id: "skills",
      title: "Languages and Skills",
      kind: "skills",
    },
  ],

  skills: [
    {
      label: "Languages",
      value: "Mandarin (Native), English (IELTS 7.5), Cantonese (Fluent)",
    },
    {
      label: "Programming Languages",
      value: "Python, JavaScript, TypeScript, SQL, Java, Kotlin, Rust, C++",
    },
  ],
};
