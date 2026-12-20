/**
 * ============================================================================
 *  BEZALEL TAN (BEZ) — PORTFOLIO DATA
 * ============================================================================
 *  Single source of truth for the entire portfolio website.
 *
 *  HOW TO ADD NEW POLYTECHNIC ITEMS (Projects, Certs, Contributions, Honors):
 *  1. Place any image (.png/.jpg), PDF (.pdf), or slide deck (.pptx) inside:
 *       portfolio/assets/poly/
 *     using a clean lowercase kebab-case filename (e.g. my-project.png).
 *  2. Find `sections.poly.tabs` below, pick the matching tab (`projects`,
 *     `certifications`, `contributions`, or `honors`), and add a new object
 *     to its `items` array using this schema:
 *
 *     {
 *       id: "poly-unique-slug",
 *       title: "Project or Certificate Title",
 *       issuer: "Nanyang Polytechnic · Module / Organization",
 *       date: "Month YYYY",
 *       description: "Short 1-2 sentence summary of what you built or achieved.",
 *       tags: ["Skill 1", "Skill 2"],
 *       type: "image", // "image" | "pdf" | "pptx" | "link" | "award"
 *       filePath: "assets/poly/my-file.png", // or "" for link/award
 *       externalUrl: "", // live demo, GitHub repo, or verification URL
 *       driveUrl: ""     // optional Google Drive share link for Google Sites
 *     }
 *
 *  HOW TO ADD GOOGLE DRIVE LINKS (for Google Sites Embed):
 *  - Upload any PDF or PPTX to Google Drive, set sharing to
 *    "Anyone with the link -> Viewer", and paste the URL into `driveUrl`.
 *  - When `driveUrl` is set, the site automatically prefers it for viewing
 *    and downloading documents inside Google Sites.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Bezalel Tan",
    fullName: "Bezalel Tan Tiong Ghee",
    nickname: "Bez",
    headline: "Diploma in Information Technology Student at Nanyang Polytechnic",
    summary:
      "Technology-driven Diploma in Information Technology student at Nanyang Polytechnic (Director's List, AY 2026/27 Sem 1) with a strong foundation from ITE College Central's Higher Nitec in Immersive Applications & Game (Net GPA 3.9, CCA Gold Honors, 3x Director's List). Passionate about web development, cloud & AI tooling, interactive 3D applications, workflow automation, and practical IT problem-solving.",
    location: "Singapore",
    contact: {
      email: "your.email@example.com",
      linkedin: "https://linkedin.com/in/your-profile",
      github: "https://github.com/BezalelTan"
    }
  },

  education: [
    {
      id: "edu-poly",
      level: "poly",
      institution: "Nanyang Polytechnic",
      school: "School of Information Technology",
      program: "Diploma in Information Technology",
      period: "AY 2026/27 – Present",
      status: "Current",
      highlights: [
        "Admitted to the Director's List for Academic Year 2026/27 Semester 1",
        "Completed International Research & Study Exchange Program at Chengdu Aeronautic Polytechnic University (Sep 2026)",
        "Earned IBM SkillsBuild credentials in Web Development Fundamentals and UX Design Fundamentals (Jul 2026)",
        "AWS Student Builder Group participant at Singapore Institute of Technology (SIT)",
        "Attended GDG on Campus NYP Sign In with Google (Python Flask) Workshop",
        "Volunteered in DDAS Digital Literacy Workshop at Ang Mo Kio CC"
      ]
    },
    {
      id: "edu-ite",
      level: "ite",
      institution: "ITE College Central",
      school: "School of Electronics & Info-Comm Technology",
      program: "Higher Nitec in Immersive Applications & Game",
      period: "Jan 2023 – Oct 2025",
      status: "Graduated",
      highlights: [
        "Graduated with Net GPA 3.9 and CCA Gold Honors (0.15 GPA Advantage Point)",
        "3x Director's List recipient (Jan–Jun 2023, Jul–Dec 2024, and Jan–Jun 2025)",
        "Completed 7-month Industrial Attachment (IT) at RMA Contracts Pte Ltd with CEO Testimonial for workflow automation",
        "Participated in ITE Overseas Student Exchange Programme (OSEP) at Nanjing University of Industry Technology (Jun 2025)",
        "Cyber Games Club Office Bearer · 30 Service Hours & 56 Enrichment Hours",
        "Recipient of MOE Edusave EAGLES Award 2026 and MOE Edusave Skills Award 2026"
      ]
    }
  ],

  skills: [
    {
      category: "Web & App Development",
      items: [
        "HTML5 & CSS3",
        "Python (Flask)",
        "Sign In with Google (OAuth)",
        "Front-End UI Prototyping",
        "Workflow Automation",
        "Requirements Analysis"
      ]
    },
    {
      category: "Cloud & AI",
      items: [
        "AWS Cloud Fundamentals",
        "Amazon Q & Q Business",
        "AI Foundations (AI4I / AI4E)",
        "Digitalization & Sustainability"
      ]
    },
    {
      category: "Game & UX Design",
      items: [
        "Unity 3D Game Development",
        "VR / OpenXR",
        "Interactive 3D Environments",
        "Design Thinking",
        "User Research & Prototyping"
      ]
    },
    {
      category: "IT Infrastructure & Security",
      items: [
        "Computer Networking",
        "Operating Systems",
        "System Administration",
        "IT Security & Cybersecurity Foundations",
        "Technical Support"
      ]
    }
  ],

  sections: {
    poly: {
      id: "polytechnic",
      title: "Polytechnic",
      subtitle: "Nanyang Polytechnic · Diploma in Information Technology",
      badge: "Current · School of IT",
      tabs: [
        {
          id: "projects",
          label: "Projects",
          emptyTitle: "Polytechnic Projects Coming Soon",
          emptyMessage:
            "New Diploma in Information Technology projects will be added here over the coming semesters.",
          items: []
        },
        {
          id: "certifications",
          label: "Certifications",
          items: [
            {
              id: "poly-aws-sbg-sit",
              title: "AWS Student Builder Group — Certificate of Achievement",
              issuer: "Amazon Web Services (AWS) · Singapore Institute of Technology (SIT)",
              date: "2026",
              description:
                "Recognized for outstanding achievement in a local AWS Student Builder Group hosted at Singapore Institute of Technology (SIT).",
              tags: ["AWS", "Cloud Computing", "Student Builder Group"],
              type: "pdf",
              filePath: "assets/poly/aws-student-builder-group-sit.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1pXYcO-wTaQ3dGc2TtnGDgvJEmR4Gyvo6/view?usp=sharing"
            },
            {
              id: "poly-gdg-nyp-flask",
              title: "Sign In with Google (Python Flask) Workshop",
              issuer: "Google Developer Group (GDG) on Campus · Nanyang Polytechnic",
              date: "21 Nov 2026",
              description:
                "Participated in and contributed to a hands-on workshop implementing Google OAuth authentication in a Python Flask web application.",
              tags: ["Python", "Flask", "Google OAuth", "Web Development"],
              type: "pdf",
              filePath: "assets/poly/gdg-nyp-sign-in-with-google-flask.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1ADVDOx8SeRoVxWNfkxOxZS00GMifaRmK/view?usp=sharing"
            },
            {
              id: "poly-chengdu-exchange-2026",
              title: "International Research & Study Exchange Program (Chengdu)",
              issuer: "Chengdu Aeronautic Polytechnic University · Office of International Cooperation and Exchange",
              date: "6 – 11 Sep 2026",
              description:
                "Successfully participated in and completed the International Research and Study Program organized by Chengdu Aeronautic Polytechnic University in Chengdu, China.",
              tags: ["International Exchange", "Research & Study", "Chengdu", "Global Exposure"],
              type: "image",
              filePath: "assets/poly/chengdu-exchange-program-2026.jpeg",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1BcGaI-AcL9aJ2XvbwisA3_pFt73ekXvg/view?usp=sharing"
            },
            {
              id: "poly-ibm-web-dev-fundamentals",
              title: "IBM SkillsBuild — Web Development Fundamentals",
              issuer: "IBM SkillsBuild · Credly Verified",
              date: "24 Jul 2026",
              description:
                "Completed IBM SkillsBuild's Web Development Fundamentals credential covering modern front-end development, responsive web concepts, and web engineering best practices.",
              tags: ["IBM SkillsBuild", "Web Development", "Credly Verified"],
              type: "pdf",
              filePath: "assets/poly/ibm-skillsbuild-web-dev-fundamentals.pdf",
              externalUrl: "https://www.credly.com/badges/6390a887-f4a2-4f1a-a574-e8c8b6ed8578",
              driveUrl: "https://drive.google.com/file/d/1P_KPmfck3M3e3RwFd4vSYFu8wpc1iR8x/view?usp=sharing"
            },
            {
              id: "poly-ibm-ux-design-fundamentals",
              title: "IBM SkillsBuild — User Experience Design Fundamentals",
              issuer: "IBM SkillsBuild · Credly Verified",
              date: "15 Jul 2026",
              description:
                "Completed IBM SkillsBuild's User Experience Design Fundamentals credential covering user-centered design, wireframing, usability testing, and UX methodologies.",
              tags: ["IBM SkillsBuild", "UX Design", "Credly Verified"],
              type: "pdf",
              filePath: "assets/poly/ibm-skillsbuild-ux-design-fundamentals.pdf",
              externalUrl: "https://www.credly.com/badges/935282fa-f5e0-47d3-b3f5-f54f61325bbb",
              driveUrl: "https://drive.google.com/file/d/1q-uCQuWyDQzn13p6K4_33bidF0Lu8LU8/view?usp=sharing"
            }
          ]
        },
        {
          id: "contributions",
          label: "Contributions",
          items: [
            {
              id: "poly-ddas-volunteer",
              title: "DDAS Digital Literacy Workshop Volunteer",
              issuer: "Digital Defence Alliance Singapore (DDAS) · Ang Mo Kio CC",
              date: "26 Jul 2026",
              description:
                "Awarded Certificate of Appreciation for volunteering at the DDAS Digital Literacy Workshop at Ang Mo Kio Community Club, helping community members build safe digital habits.",
              tags: ["Volunteering", "Digital Literacy", "Community Outreach"],
              type: "pdf",
              filePath: "assets/poly/ddas-digital-literacy-volunteer.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1k_2KWKM79HcZu0ordGiwzckYoL800H-2/view?usp=sharing"
            }
          ]
        },
        {
          id: "honors",
          label: "Director's List & Honors",
          items: [
            {
              id: "poly-directors-list-ay2627-sem1",
              title: "NYP Director's List — AY 2026/27 Semester 1",
              issuer: "Nanyang Polytechnic · School of Information Technology",
              date: "AY 2026/27 Sem 1",
              description:
                "Admitted to the Director's List for outstanding academic performance in the Diploma in Information Technology programme.",
              tags: ["Director's List", "Academic Excellence", "NYP School of IT"],
              type: "pdf",
              filePath: "assets/poly/nyp-directors-list-ay2627-sem1.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1I3zeTEkk4T1cljhy26GcP5TMvMzZSgpJ/view?usp=sharing"
            }
          ]
        }
      ]
    },

    ite: {
      id: "ite",
      title: "ITE",
      subtitle: "ITE College Central · Higher Nitec in Immersive Applications & Game",
      badge: "2023 – 2025 · Net GPA 3.9 · CCA Gold",
      tabs: [
        {
          id: "projects",
          label: "Projects",
          items: [
            {
              id: "ite-3d-pc-building-sim",
              title: "3D PC Building Simulator (Unity VR/XR)",
              issuer: "ITE College Central · Immersive Applications & Game Project",
              date: "2025",
              description:
                "Interactive 3D VR/XR PC assembly simulation built in Unity with OpenXR, guiding users step-by-step through identifying, handling, and installing desktop hardware components in an immersive virtual workspace.",
              tags: ["Unity 3D", "VR / OpenXR", "Interactive Simulation", "Demo Video"],
              type: "video",
              filePath: "",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1Teqdy1Zy2eDTTGSiavrTnrKCO3c7eVpC/view?usp=sharing"
            },
            {
              id: "ite-heart-of-the-community",
              title: "Heart of the Community — 3D Game",
              issuer: "ITE College Central · 3D Game Development Project",
              date: "2024",
              description:
                "Interactive 3D game developed in Unity around three core themes: Sustainability, Hospitality, and Education. Playable directly in the browser on Unity Play.",
              tags: ["Unity 3D", "Game Development", "Sustainability", "Interactive Media"],
              type: "link",
              filePath: "",
              externalUrl:
                "https://play.unity.com/en/games/38a265b9-269e-4e70-ac00-9e402d00b284/heartofthecommunity",
              driveUrl: ""
            },
            {
              id: "ite-mcdonalds-kiosk-dt",
              title: "McDonald's Self-Service Kiosk Redesign",
              issuer: "ITE College Central · Design Thinking Project (Group 7)",
              date: "2024",
              description:
                "Applied the Design Thinking methodology—empathy, problem definition, ideation, and prototyping—to streamline usability and accessibility for McDonald's self-service kiosks.",
              tags: ["Design Thinking", "UX Research", "Prototyping", "Presentation"],
              type: "pptx",
              filePath: "assets/ite/design-thinking-mcdonalds-kiosk.pptx",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1WNFXrM0Hhg1ENgdkyfTBFwyHByWnVdf6/view?usp=sharing"
            },
            {
              id: "ite-sdp-mental-wellness",
              title: "The Therapist — Mental Wellness App",
              issuer: "ITE College Central · Software Development Practices Project",
              date: "2024",
              description:
                "Designed a front-end application solution addressing a client problem statement through structured requirements gathering, separating functional and non-functional requirements.",
              tags: ["Software Engineering", "Requirements Gathering", "Front-End UI", "UX"],
              type: "pptx",
              filePath: "assets/ite/sdp-mental-wellness-app.pptx",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1PRTIHhscN2KlGfZQGyAVjaL_1i89i5M_/view?usp=sharing"
            },
            {
              id: "ite-webdev-slack-fashion",
              title: "Slack Online Fashion Store",
              issuer: "ITE College Central · Web Development Project",
              date: "Mar 2024",
              description:
                "Hand-coded multi-page e-commerce storefront (Home, Products, About Us, Contact Us) built from scratch using pure HTML and CSS, inspired by modern sportswear and apparel brands.",
              tags: ["HTML5", "CSS3", "Web Design", "Hand-Coded"],
              type: "image",
              filePath: "assets/ite/web-dev-slack-fashion-store.png",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1irUfTAO0u-F3aTFIAmtCP2z1X5huafHV/view?usp=sharing"
            }
          ]
        },
        {
          id: "certifications",
          label: "Certifications",
          items: [
            {
              id: "ite-higher-nitec-graduation",
              title: "Higher National ITE Certificate in Immersive Applications & Game",
              issuer: "Institute of Technical Education (ITE), Singapore",
              date: "26 Dec 2025",
              description:
                "Official graduation certificate awarded upon completing the Higher Nitec in Immersive Applications & Game programme with Net GPA 3.9 and CCA Gold Honors.",
              tags: ["Higher Nitec", "Graduation Certificate", "Immersive Applications & Game"],
              type: "image",
              filePath: "assets/ite/ite-higher-nitec-graduation-cert.jpeg",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1_JsZlI1XxZipS2SKB7I_4BdqROeiC76d/view?usp=sharing"
            },
            {
              id: "ite-ai4i-foundations",
              title: "AI4I® — Foundations in AI",
              issuer: "AI Singapore",
              date: "19 Oct 2024",
              description:
                "Completed AI Singapore's AI for Industry (AI4I®) Foundations in AI programme, covering core artificial intelligence concepts, data literacy, and real-world applications.",
              tags: ["Artificial Intelligence", "AI Singapore", "Data Literacy"],
              type: "image",
              filePath: "assets/ite/ai4i-foundations-in-ai.png",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/12ucKxyrKTMEEqpTVdNcFMqlP-p4NKkSf/view?usp=sharing"
            },
            {
              id: "ite-dig-sustainability-2025",
              title: "ITE Digitalization & Sustainability Challenge 2025",
              issuer: "Institute of Technical Education, Singapore",
              date: "May – Nov 2025",
              description:
                "Awarded Certificate of Participation for competing in the ITE Digitalization & Sustainability Challenge 2025 from 5 May 2025 to 13 Nov 2025.",
              tags: ["Digitalization", "Sustainability", "Innovation Challenge"],
              type: "pdf",
              filePath: "assets/ite/ite-digitalization-sustainability-challenge-2025.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/16GlytUmTwQN3JGVv3zWDNBgiZFwJm0fJ/view?usp=sharing"
            },
            {
              id: "ite-google-cybersecurity",
              title: "Foundations of Cybersecurity",
              issuer: "Google · Coursera",
              date: "17 Feb 2024",
              description:
                "Completed Google's Foundations of Cybersecurity course covering core security principles, threat landscapes, risk frameworks, and defensive security fundamentals.",
              tags: ["Cybersecurity", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-foundations-of-cybersecurity.png",
              externalUrl: "https://coursera.org/verify/H5X5QJHSWJUJ",
              driveUrl: "https://drive.google.com/file/d/1AjTF0EYeF4DjbzyZ01RRmN3QSfmoNmmT/view?usp=sharing"
            },
            {
              id: "ite-google-it-security",
              title: "IT Security: Defense against the digital dark arts",
              issuer: "Google · Coursera",
              date: "6 Aug 2023",
              description:
                "Covered encryption, authentication, network security, system hardening, and creating a culture of security in IT environments.",
              tags: ["IT Security", "Encryption", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-it-security.png",
              externalUrl: "https://coursera.org/verify/V74FKVEDGLYD",
              driveUrl: "https://drive.google.com/file/d/1RB5dERLwpzSizePvcNx-ZBOgShQ9XtiZ/view?usp=sharing"
            },
            {
              id: "ite-google-sysadmin",
              title: "System Administration and IT Infrastructure Services",
              issuer: "Google · Coursera",
              date: "16 Jul 2023",
              description:
                "Learned directory services, IT infrastructure deployment, cloud administration, data recovery, and enterprise system maintenance.",
              tags: ["System Administration", "IT Infrastructure", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-system-administration.png",
              externalUrl: "https://coursera.org/verify/D6Q7RRKDERCS",
              driveUrl: "https://drive.google.com/file/d/1mu4K01DpkEVXXZcbxYZ1MzF_b5aH5kfc/view?usp=sharing"
            },
            {
              id: "ite-google-os",
              title: "Operating Systems and You: Becoming a Power User",
              issuer: "Google · Coursera",
              date: "8 Jun 2023",
              description:
                "Hands-on command-line administration, file systems, package management, process monitoring, and troubleshooting across Windows and Linux.",
              tags: ["Operating Systems", "Linux & Windows", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-operating-systems.png",
              externalUrl: "https://coursera.org/verify/PCG8GSD7Y3LB",
              driveUrl: "https://drive.google.com/file/d/1TNycNLCbXTA7J9Yd2bTOg96-QhELT_Tw/view?usp=sharing"
            },
            {
              id: "ite-google-networking",
              title: "The Bits and Bytes of Computer Networking",
              issuer: "Google · Coursera",
              date: "8 May 2023",
              description:
                "Studied TCP/IP, DNS, DHCP, routing, cloud networking fundamentals, and network troubleshooting methodologies.",
              tags: ["Networking", "TCP/IP", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-computer-networking.png",
              externalUrl: "https://coursera.org/verify/BWSPX3LHGXD2",
              driveUrl: "https://drive.google.com/file/d/1uUufl_UbcLcicBT8NvEgilmU9f4kZS2m/view?usp=sharing"
            },
            {
              id: "ite-google-tech-support",
              title: "Technical Support Fundamentals",
              issuer: "Google · Coursera",
              date: "17 Apr 2023",
              description:
                "Built core IT support skills including computer hardware, software troubleshooting, networking basics, and structured customer support.",
              tags: ["IT Support", "Hardware & Software", "Google", "Coursera"],
              type: "image",
              filePath: "assets/ite/google-tech-support-fundamentals.png",
              externalUrl: "https://coursera.org/verify/58T9XAQ85WK2",
              driveUrl: "https://drive.google.com/file/d/1J4l8LgRteBsnZJLwC4Z5AYC0g0t2Hmyy/view?usp=sharing"
            }
          ]
        },
        {
          id: "contributions",
          label: "Contributions & CCA",
          items: [
            {
              id: "ite-osep-nanjing-reflection",
              title: "ITE OSEP Nanjing — Personal Reflection Slides",
              issuer: "ITE College Central · Overseas Student Exchange Programme (Nanjing, China)",
              date: "17 – 27 Jun 2025",
              description:
                "Personal reflection deck from ITE's Overseas Student Exchange Programme in Nanjing covering Python software design, Huawei big data & networking, Linux cloud virtualization, AI weather prediction experiments at Nanjing University (NJU), and DeepSeek AI industry workflows.",
              tags: ["OSEP Exchange", "Nanjing", "AI & Cloud", "Networking", "Reflection"],
              type: "pdf",
              filePath: "assets/ite/ite-osep-reflection-slides.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1J7jBxU8668okiip6rascLQ-aXEZPWfkU/view?usp=sharing"
            },
            {
              id: "ite-osep-nanjing-report",
              title: "ITE OSEP Nanjing — Study Report (NJUIT)",
              issuer: "Nanjing University of Industry Technology (NJUIT) · ITE OSEP Group 2",
              date: "17 – 27 Jun 2025",
              description:
                "Comprehensive overseas study report documenting technical modules, NJU experiential AI weather prediction labs, Huawei Technologies & China Telecom visits, OpenHarmony OS exploration, and cross-cultural observations in Nanjing.",
              tags: ["OSEP Exchange", "NJUIT", "Huawei & OpenHarmony", "Study Report"],
              type: "pdf",
              filePath: "assets/ite/ite-osep-report.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/17lOS5gxMQQgFUBwLdBOtClKYs0lpBBX_/view?usp=sharing"
            },
            {
              id: "ite-cca-gold-record",
              title: "ITE CCA Gold Record — Leadership, Service & Enrichment",
              issuer: "ITE College Central · PRAISE CCA Gold (20 Marks · 0.15 GPA Advantage)",
              date: "Jan 2023 – Oct 2025",
              description:
                "Served as Cyber Games Club Office Bearer (2025) and completed 30 Service Hours (Salvation Army mural painting at Westlite Kranji Link, Migrant Worker IT Training Workshop, Hao Ren Hao Shi grocery distribution in Toa Payoh, Earth Hour 2025) alongside 56 Enrichment Hours (AWS Amazon Q & Q Business web app workshop, Singapore Design Week hackathon, AI4E, and ICT Bootcamp).",
              tags: [
                "CCA Gold",
                "Cyber Games Club Office Bearer",
                "30 Service Hours",
                "56 Enrichment Hours",
                "AWS Amazon Q"
              ],
              type: "award",
              filePath: "",
              externalUrl: "",
              driveUrl: ""
            }
          ]
        },
        {
          id: "honors",
          label: "Internship & Honors",
          items: [
            {
              id: "ite-internship-rma",
              title: "Industrial Attachment — RMA Contracts Pte Ltd",
              issuer: "RMA Contracts Pte Ltd (IT Department)",
              date: "16 Sep 2024 – 17 Apr 2025",
              description:
                "Successfully completed a 7-month Industrial Attachment with RMA Contracts Pte Ltd's IT team, gaining real-world workplace experience in IT operations and enterprise support.",
              tags: ["Internship", "Industrial Attachment", "IT Operations"],
              type: "pdf",
              filePath: "assets/ite/ite-internship-rma-contracts.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1X9sSs_orS-7DP1s3NcKi6oIvi6It0UnX/view?usp=sharing"
            },
            {
              id: "ite-rma-ceo-testimonial",
              title: "CEO Testimonial — RMA Group (Genevieve Ngoh)",
              issuer: "Genevieve Ngoh · Chief Executive Officer, RMA Group",
              date: "17 Apr 2025",
              description:
                "Written testimonial from RMA Group's CEO commending Bezalel's initiative, accountability, cross-department collaboration, and workflow automation solutions that streamlined manual tasks and boosted team productivity.",
              tags: ["CEO Testimonial", "Workflow Automation", "Internship", "RMA Group"],
              type: "pdf",
              filePath: "assets/ite/rma-ceo-testimonial-bezalel.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1YXiZQZXhfSUvag4A_CSZJRzDOFHhyk--/view?usp=sharing"
            },
            {
              id: "ite-directors-list-jan-jun-2025",
              title: "ITE Director's List — Jan to Jun 2025",
              issuer: "ITE College Central · School of Electronics & Info-Comm Technology",
              date: "Jan – Jun 2025",
              description:
                "Admitted to the Director's List for meritorious academic performance in Higher Nitec in Immersive Applications & Game.",
              tags: ["Director's List", "Academic Excellence", "ITE College Central"],
              type: "pdf",
              filePath: "assets/ite/ite-directors-list-jan-jun-2025.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1q9CPW10kTMk9CRxJbxH4jeOxDdCKz5rO/view?usp=sharing"
            },
            {
              id: "ite-directors-list-jul-dec-2024",
              title: "ITE Director's List — Jul to Dec 2024",
              issuer: "ITE College Central · School of Electronics & Info-Comm Technology",
              date: "Jul – Dec 2024",
              description:
                "Admitted to the Director's List for meritorious academic performance in Higher Nitec in Immersive Applications & Game.",
              tags: ["Director's List", "Academic Excellence", "ITE College Central"],
              type: "pdf",
              filePath: "assets/ite/ite-directors-list-jul-dec-2024.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1ITsFk8tpRHULMzUZjiQ81t82tQPClD4o/view?usp=sharing"
            },
            {
              id: "ite-directors-list-jan-jun-2023",
              title: "ITE Director's List — Jan to Jun 2023",
              issuer: "ITE College Central · School of Electronics & Info-Comm Technology",
              date: "Jan – Jun 2023",
              description:
                "Admitted to the Director's List for meritorious academic performance in Higher Nitec in Immersive Applications & Game.",
              tags: ["Director's List", "Academic Excellence", "ITE College Central"],
              type: "pdf",
              filePath: "assets/ite/ite-directors-list-jan-jun-2023.pdf",
              externalUrl: "",
              driveUrl: "https://drive.google.com/file/d/1ZCAsamEL_sZ3-87cmTSb5uwEpYxeKNV7/view?usp=sharing"
            },
            {
              id: "ite-moe-eagles-2026",
              title: "MOE Edusave Award for Achievement, Good Leadership and Service (EAGLES) 2026",
              issuer: "Ministry of Education (MOE), Singapore",
              date: "2026",
              description:
                "Awarded by the Ministry of Education in recognition of leadership qualities, service to the community and school, excellence in non-academic activities, and good conduct.",
              tags: ["MOE Edusave", "EAGLES Award", "Leadership & Service"],
              type: "award",
              filePath: "",
              externalUrl: "",
              driveUrl: ""
            },
            {
              id: "ite-moe-skills-2026",
              title: "MOE Edusave Skills Award 2026",
              issuer: "Ministry of Education (MOE), Singapore",
              date: "2026",
              description:
                "Awarded by the Ministry of Education to graduating ITE students who demonstrated outstanding professional and soft skills throughout their course of study.",
              tags: ["MOE Edusave", "Skills Award", "Technical Excellence"],
              type: "award",
              filePath: "",
              externalUrl: "",
              driveUrl: ""
            }
          ]
        }
      ]
    }
  }
};
