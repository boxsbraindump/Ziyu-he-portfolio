import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Grid3x3, Palette, Brain, Shapes } from "lucide-react";
import "@fontsource-variable/inter";
import "./styles.css";

const navItems = [
  { label: "Work", href: "/#projects" },
  { label: "Playground", href: "/#playground" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/resume.pdf" },
  { label: "Contact", href: "/#contact" },
];

const assets = {
  prefrontalHome: new URL("../portfolio-assets/_generated/prefrontal-scene12-cover.jpg", import.meta.url).href,
  prefrontalDashboard: new URL("../portfolio-assets/Prefrontal Lab/1.jpg", import.meta.url).href,
  prefrontalHeroDashboard: new URL("../portfolio-assets/Prefrontal Lab/hero-dashboard.png", import.meta.url).href,
  prefrontalOverview: new URL("../portfolio-assets/Prefrontal Lab/home.png", import.meta.url).href,
  prefrontalAnalyticsLatest: new URL("../portfolio-assets/Prefrontal Lab/cloudflare-analytics-30-days-2026-06-15.png", import.meta.url).href,
  prefrontalDaily: new URL("../portfolio-assets/Prefrontal Lab/2.jpg", import.meta.url).href,
  prefrontalDailyFull: new URL("../portfolio-assets/Prefrontal Lab/daily.jpg", import.meta.url).href,
  prefrontalHomeMobile: new URL("../portfolio-assets/Prefrontal Lab/home-mobile.jpg", import.meta.url).href,
  prefrontalCasual: new URL("../portfolio-assets/Prefrontal Lab/屏幕截图 2026-06-07 175740.jpg", import.meta.url).href,
  prefrontalMobileOne: new URL("../portfolio-assets/Prefrontal Lab/手机1.jpg", import.meta.url).href,
  prefrontalMobileTwo: new URL("../portfolio-assets/Prefrontal Lab/手机2.jpg", import.meta.url).href,
  prefrontalAnalytics: new URL("../portfolio-assets/Prefrontal Lab/cloudflare数据截止06072026.jpg", import.meta.url).href,
  acupunctureHome: new URL("../portfolio-assets/Lake hills acupuncture/home.png", import.meta.url).href,
  watcHome: new URL("../portfolio-assets/_generated/watc-homepage-cover.jpg", import.meta.url).href,
  whimsyOverview: new URL("../portfolio-assets/nekopaw&whimsy walks/Whimsy Walks/14-Whimsy walks.png", import.meta.url).href,
  nekopawOverview: new URL("../portfolio-assets/nekopaw&whimsy walks/Nekopaw/16-prototype.png", import.meta.url).href,
  splatoonCover: new URL("../portfolio-assets/Splatoon/styleguide-cover.png", import.meta.url).href,
};

const isPlainHomePage = () => window.location.pathname === "/" && window.location.hash === "";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

if (isPlainHomePage()) {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

const projects = [
  {
    title: "Prefrontal Lab",
    tag: "Live product / Front-end implementation / Interaction design",
    description:
      "A live cognitive training web product designed to make short mental exercises easier to start, repeat, and return to. I designed, implemented, launched, and iterated the experience, adding Casual Mode and Daily Challenge in response to user feedback.",
    coverImage: assets.prefrontalHome,
    featured: true,
    caseFacts: [
      { label: "Problem", value: "Cognitive exercises were hard to start and repeat consistently." },
      { label: "Role", value: "Solo product design, front-end implementation, testing, and launch." },
      { label: "Decision", value: "Added low-pressure modes and daily challenges from feedback." },
      { label: "Outcome", value: "Live product with growing 30-day Cloudflare activity." },
    ],
    metrics: [
      "3.58k unique visitors",
      "~65% game completion",
      "75% of play on mobile",
      "Modes + sound from feedback",
    ],
    detailPath: "/projects/prefrontal-lab",
  },
  {
    title: "Acupuncture Clinic Website",
    tag: "Service website / Booking path / Real business UX",
    description:
      "A live healthcare service website designed to build patient trust and make appointment booking easier. The project focused on clearer service information, a more visible booking path, and a real-world third-party scheduling constraint.",
    coverImage: assets.acupunctureHome,
    liveUrl: "https://www.lakehillsaom.com/",
    caseFacts: [
      { label: "Problem", value: "Patients relied on phone or text booking, which created friction." },
      { label: "Role", value: "Designed and launched the website experience." },
      { label: "Decision", value: "Made services and booking access more visible and trustworthy." },
      { label: "Outcome", value: "Online booking became a more convenient path for patients." },
    ],
    meta: ["Live website", "Real clinic context", "Online booking path", "Patient trust focus"],
  },
  {
    title: "WATC Website Redesign",
    tag: "Information architecture / Student-facing UX",
    description:
      "A student-facing website redesign that reorganized the homepage around prospective students' most urgent questions: where to apply, when to apply, and what to prepare.",
    coverImage: assets.watcHome,
    liveUrl: "https://watransportation.camp/",
    caseFacts: [
      { label: "Problem", value: "Prospective students struggled to find apply details and deadlines." },
      { label: "Role", value: "Redesigned homepage layout, hierarchy, and key application paths." },
      { label: "Decision", value: "Moved deadlines, critical timelines, and Apply access forward." },
      { label: "Outcome", value: "14 applications arrived within roughly two weeks after launch." },
    ],
    meta: ["14 applications in roughly two weeks", "Apply path clarity", "Deadline visibility", "Stakeholder-sensitive"],
  },
];

const explorationProjects = [
  {
    title: "Whimsy Walks",
    tag: "Mobile app concept / Community UX / Route planning",
    description:
      "A mobile app concept for discovering neighborhood art and nature walks, shaped by survey insights, route-planning needs, and usability feedback around discovery, groups, and mobile walking context.",
    coverImage: assets.whimsyOverview,
    caseFacts: [
      { label: "Focus", value: "Mobile discovery for walking routes, attractions, and groups." },
      { label: "Evidence", value: "Survey synthesis, personas, wireframes, and usability feedback." },
    ],
    meta: ["Nov-Dec 2022", "Survey research", "Wireframes", "V2 prototype"],
    detailPath: "/projects/whimsy-walks",
  },
  {
    title: "Nekopaw",
    tag: "Mobile app concept / Research / Cat care platform",
    description:
      "A cat care platform concept for helping cat owners and future cat owners learn, manage health records, track feeding schedules, and exchange practical advice through a centralized mobile experience.",
    coverImage: assets.nekopawOverview,
    caseFacts: [
      { label: "Focus", value: "Centralized cat care learning, records, feeding, and community support." },
      { label: "Evidence", value: "Interviews, personas, flows, wireframes, prototype testing." },
    ],
    meta: ["Jan-Jun 2023", "UI/UX + research", "Survey & interviews", "20+ test participants"],
    detailPath: "/projects/nekopaw",
  },
];

const caseStudies = [
  {
    path: "/projects/prefrontal-lab",
    title: "Prefrontal Lab",
    eyebrow: "UX Case Study / Live Product",
    summary:
      "A live browser-based cognitive training product I designed, implemented, launched, and improved through real user feedback.",
    heroImage: assets.prefrontalHome,
    heroProductImage: assets.prefrontalOverview,
    liveUrl: "https://prefrontal-lab.com/",
    storyLayout: "editorial",
    facts: {
      role: "Solo product design, front-end implementation, testing, and launch",
      type: "Live cognitive training web product",
      impact: "3.58k unique visitors in the latest 30-day Cloudflare snapshot",
      tools: "Codex, Gemini, Figma, Cloudflare analytics",
    },
    highlights: [
      "Front-end implementation",
      "User feedback iteration",
      "Live product analytics",
    ],
    imageGroups: [
      {
        title: "Product experience",
        description:
          "Key screens showing the product structure, daily practice loop, lower-pressure entry point, and mobile experience.",
        layout: "wide",
        images: [
          {
            alt: "Prefrontal Lab product dashboard with training modes",
            src: assets.prefrontalDashboard,
          },
          {
            alt: "Prefrontal Lab daily challenge screen",
            src: assets.prefrontalDaily,
          },
          {
            alt: "Prefrontal Lab casual mode screen",
            src: assets.prefrontalCasual,
          },
        ],
      },
      {
        title: "Mobile and outcome evidence",
        description:
          "Responsive mobile screens and a Cloudflare 30-day analytics snapshot used as directional usage evidence.",
        layout: "grid",
        images: [
          {
            alt: "Prefrontal Lab mobile training screen",
            src: assets.prefrontalMobileOne,
          },
          {
            alt: "Prefrontal Lab mobile daily challenge screen",
            src: assets.prefrontalMobileTwo,
          },
          {
            alt: "Prefrontal Lab Cloudflare analytics snapshot",
            src: assets.prefrontalAnalytics,
          },
        ],
      },
    ],
    sections: [
      {
        title: "From Passive Content to a Shipped Product",
        highlights: [
          "videos or static demonstrations",
          "responsive product",
          "front-end implementation",
        ],
        body: [
          "While looking for exercises that could help me work through activation difficulty, I repeatedly found Schulte Grid and Stroop-style practice presented as videos or static demonstrations. I could follow along, but I could not click, receive feedback, or complete a clear interaction loop.",
          "The opportunity was not to create more content about cognitive practice. It was to turn passive exercises into a responsive product people could open in a browser and play immediately. I carried that idea through interaction design, front-end implementation, deployment, and continued maintenance.",
        ],
        visuals: {
          layout: "cards",
          cards: [
            { name: "Schulte Grid", desc: "Focus and visual span", icon: "grid", accent: "blue" },
            { name: "Stroop Test", desc: "Inhibition control", icon: "palette", accent: "rose" },
            { name: "N-Back Memory", desc: "Working memory", icon: "brain", accent: "indigo" },
            { name: "SET Logic", desc: "Logical processing", icon: "shapes", accent: "emerald" },
          ],
        },
      },
      {
        title: "Scope the Core Before Growth Features",
        highlights: [
          "increased scope",
          "narrowed the first release to four games",
          "minimal navigation",
          "immediate entry",
          "clear feedback",
          "stable game flows",
        ],
        body: [
          "The initial concept included streak rewards, leaderboards, achievements, and several engagement ideas. Shipping all of them would have increased scope before I knew whether the core exercises were usable.",
          "I narrowed the first release to four games and one product principle: a player should reach a playable exercise with minimal navigation. This decision let me focus on understandable rules, responsive interactions, and reliable completion states before adding features intended to drive return visits.",
        ],
        bullets: [
          "Shipped first: Schulte Grid, Stroop Test, N-Back, and SET Logic",
          "Prioritized: immediate entry, clear feedback, and stable game flows",
          "Deferred: leaderboards, achievements, and reward mechanics",
        ],
        visuals: {
          layout: "wide",
          images: [
            {
              alt: "Prefrontal Lab desktop training hub showing the core game selection",
              src: assets.prefrontalDashboard,
            },
          ],
        },
      },
      {
        title: "Turn User Friction into Product Decisions",
        highlights: [
          "source of product requirements",
          "underlying friction",
          "0.1-second confirmation",
          "Daily Challenge",
          "sound layer",
          "a real achievement",
        ],
        body: [
          "After launch, feedback became a source of product requirements rather than a list of isolated requests. I looked for the underlying friction, then changed the interaction or product structure without losing the original goal of quick, focused practice.",
          "One early user told me she wanted to use the product with an older family member and would keep returning if I maintained it. That changed the project from a personal experiment into a product with people depending on its clarity and reliability.",
          "More recently I added a sound layer: subtle click feedback and a score-tally tick at the end of each session. It was a small, sensory change, but it landed immediately. The click feedback noticeably raised the urge to start a round, and one user singled out the ending sound, saying she loved \"the sound of the final score ticking up - it feels like a real achievement.\"",
        ],
        bullets: [
          "SET Logic was unclear -> added visible information controls and in-game rules",
          "Timed sessions felt stressful -> introduced an untimed Casual Mode",
          "Advanced Schulte clicks felt uncertain -> added a 0.1-second confirmation",
          "Users needed a reason to return -> added Daily Challenge after the core stabilized",
          "Practice felt mechanical -> added click and score-tally sound that users singled out as satisfying",
        ],
        visuals: {
          layout: "wide",
          images: [
            {
              alt: "Prefrontal Lab Daily Challenge designed from return-use feedback",
              src: assets.prefrontalDaily,
            },
          ],
        },
      },
      {
        title: "Build for Reliability, Then Measure",
        highlights: [
          "regression testing",
          "deployed the product",
          "3.58k unique visitors",
          "persistent progress",
        ],
        body: [
          "Each interaction change could affect multiple game modes, timers, feedback states, and responsive layouts. I tested the complete flow after every update instead of checking only the edited screen. Basic and advanced modes use different logic, so fixes often required parallel implementation and regression testing.",
          "I deployed the product, monitored real traffic, and continued shipping updates rather than treating launch as the finish line. From May 16 to June 15, 2026, Cloudflare recorded 3.58k unique visitors, with 184 in a recent 24-hour snapshot.",
          "Cloudflare measured reach; the product's own event analytics measured depth. Across roughly 84k logged interactions, about two-thirds of started games were completed, three-quarters of play happened on mobile, and close to a third of engaged players returned across multiple days - with all five exercises drawing a balanced audience rather than one breakout. The behavior matched the design intent: low-friction entry, repeat practice, and a product worth returning to.",
          "Next, I am designing persistent progress so scores can survive cleared browser data and follow users across devices.",
        ],
        bullets: [
          "Retested complete basic and advanced flows after logic changes",
          "Verified interaction states across desktop and mobile layouts",
          "Deployed and monitored the live product with Cloudflare analytics",
          "Read in-product event analytics for completion, retention, device split, and per-game balance",
        ],
        visuals: {
          layout: "wide",
          images: [
            {
              alt: "Prefrontal Lab Cloudflare analytics from May 16 to June 15, 2026",
              src: assets.prefrontalAnalyticsLatest,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/projects/whimsy-walks",
    title: "Whimsy Walks",
    eyebrow: "UX Case Study / Mobile App",
    summary:
      "A mobile app concept for discovering neighborhood art and nature walks, planning routes, joining walking groups, and connecting with local community.",
    heroVisual: "path",
    heroImage:
      "https://static.wixstatic.com/media/b586e7_a23a34ae66f443c980f4de354a8f0dcc~mv2.png/v1/fill/w_1230,h_764,al_c,q_90,enc_avif,quality_auto/Whimsy%20walks.png",
    facts: {
      role: "UI/UX Designer and researcher",
      type: "UX Design",
      duration: "November - December 2022",
      tools: "Figma, Photoshop, Illustrator",
    },
    prototypeLinks: [
      {
        label: "Open V1 Prototype",
        href: "https://www.figma.com/proto/SDf12ipTo6mpcqxfWbLeqn/Whimsy-Walks-Prototype?page-id=0%3A1&node-id=269%3A3433&viewport=-1694%2C644%2C0.36&scaling=scale-down&starting-point-node-id=269%3A3433",
      },
      {
        label: "Open V2 Prototype",
        href: "https://www.figma.com/proto/SDf12ipTo6mpcqxfWbLeqn/Whimsy-Walks-Prototype?page-id=0%3A1&node-id=0%3A1&viewport=-2434%2C224%2C0.35&scaling=scale-down&starting-point-node-id=269%3A3433&show-proto-sidebar=1",
      },
    ],
    imageGroups: [
      {
        title: "Prototype screens",
        description:
          "Key mobile screens from the route, icon view, artifact detail, and group experience.",
        layout: "phones",
        images: [
          {
            alt: "Whimsy Walks route screen",
            src: "https://static.wixstatic.com/media/b586e7_34bec2dab7ce45699d958da6845812f7~mv2.png/v1/crop/x_0,y_0,w_3022,h_4723/fill/w_642,h_1002,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/route.png",
          },
          {
            alt: "Whimsy Walks icon view screen",
            src: "https://static.wixstatic.com/media/b586e7_c08523d2781f491180ec6aea380e4a14~mv2.png/v1/fill/w_642,h_1252,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/icon%20view.png",
          },
          {
            alt: "Whimsy Walks artifact detail screen",
            src: "https://static.wixstatic.com/media/b586e7_bf72e3c5af10498a88627baf77b6f729~mv2.png/v1/crop/x_0,y_0,w_3022,h_4734/fill/w_642,h_1006,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/artifact.png",
          },
          {
            alt: "Whimsy Walks group screen",
            src: "https://static.wixstatic.com/media/b586e7_9aaef7c20e9044b0b0c21c3295f60da6~mv2.png/v1/fill/w_642,h_1252,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/group.png",
          },
        ],
      },
      {
        title: "Research and structure",
        description:
          "Survey synthesis, personas, and sitemap artifacts copied from the original case study.",
        layout: "wide",
        images: [
          {
            alt: "Whimsy Walks survey data analysis",
            src: "https://static.wixstatic.com/media/b586e7_90db784eccd844cc92710b96c92aeeda~mv2.png/v1/fill/w_800,h_670,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Data%20Analysis.png",
          },
          {
            alt: "Whimsy Walks persona one",
            src: "https://static.wixstatic.com/media/b586e7_c72cb692f8db4ab5a989bb8c5050d823~mv2.png/v1/fill/w_779,h_438,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%20.png",
          },
          {
            alt: "Whimsy Walks persona two",
            src: "https://static.wixstatic.com/media/b586e7_c2976e3fa1624f34b8dfad63363a7b5f~mv2.png/v1/fill/w_780,h_438,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%203.png",
          },
          {
            alt: "Whimsy Walks persona three",
            src: "https://static.wixstatic.com/media/b586e7_ecd5ea13325146f880c58febe1b0571c~mv2.png/v1/fill/w_784,h_438,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%202.png",
          },
          {
            alt: "Whimsy Walks sitemap",
            src: "https://static.wixstatic.com/media/b586e7_34c395cf91f8480db1392c13e23b4bee~mv2.png/v1/fill/w_984,h_262,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/sitemap.png",
          },
        ],
      },
    ],
    sections: [
      {
        title: "About this project",
        body: [
          "Whimsy Walks is a platform for people to explore neighborhood art and nature walks. The mobile application focuses on neighborhood walkers as the target users.",
          "During the pandemic, exercise options were limited, which helped many people rediscover walking in their community. Whimsy Walks builds on that behavior by helping people find beauty within neighborhoods and connect with the places around them.",
        ],
      },
      {
        title: "Problem",
        body: [
          "Users had difficulty discovering attractions through the existing Whimsy Walks website while walking. Some attractions were far from home, difficult to recognize, or hard to locate.",
          "Users also had to scroll through long pages to find attractions they were interested in, which made the experience less useful in a mobile walking context.",
        ],
      },
      {
        title: "Research",
        body: [
          "The research phase used a survey to introduce the Whimsy Walks program and gather insights into user needs and frustrations.",
          "The survey focused on general user information, walking preferences, community preferences, preferred walking times, and Whimsy Walks site expectations.",
        ],
        bullets: [
          "Some participants felt the project was too Seattle-focused and less useful for residents in other places.",
          "Safety was one of the most important concerns.",
          "Participants wanted attractions to be closer together or grouped into short walking routes.",
          "Most participants used mobile apps while walking, especially for steps, music, navigation, and route recording.",
          "Many participants walked with a companion, often family members.",
        ],
        visuals: {
          layout: "wide",
          images: [
            {
              alt: "Whimsy Walks survey data analysis",
              src: "https://static.wixstatic.com/media/b586e7_90db784eccd844cc92710b96c92aeeda~mv2.png/v1/fill/w_1600,h_1340,al_c,q_95,usm_0.66_1.00_0.01,enc_avif,quality_auto/Data%20Analysis.png",
            },
          ],
        },
      },
      {
        title: "Persona",
        body: [
          "After synthesizing survey data, the team created three user personas. The user base was diverse, so the personas helped guide wireframes and high-fidelity prototypes around different user needs.",
        ],
        visuals: {
          layout: "stack",
          images: [
            {
              alt: "Whimsy Walks persona one",
              src: "https://static.wixstatic.com/media/b586e7_c72cb692f8db4ab5a989bb8c5050d823~mv2.png/v1/fill/w_1558,h_876,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%20.png",
            },
            {
              alt: "Whimsy Walks persona two",
              src: "https://static.wixstatic.com/media/b586e7_c2976e3fa1624f34b8dfad63363a7b5f~mv2.png/v1/fill/w_1560,h_876,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%203.png",
            },
            {
              alt: "Whimsy Walks persona three",
              src: "https://static.wixstatic.com/media/b586e7_ecd5ea13325146f880c58febe1b0571c~mv2.png/v1/fill/w_1568,h_876,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/persona%202.png",
            },
          ],
        },
      },
      {
        title: "Ideation",
        body: [
          "Before sketching, the team defined four main mobile app feature areas. The team then created a sitemap to understand the app structure.",
        ],
        visuals: {
          layout: "wide",
          images: [
            {
              alt: "Whimsy Walks sitemap",
              src: "https://static.wixstatic.com/media/b586e7_34c395cf91f8480db1392c13e23b4bee~mv2.png/v1/fill/w_1968,h_524,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/sitemap.png",
            },
          ],
        },
      },
      {
        title: "Sketches",
        body: [
          "For early ideation, I used the 10 plus 10 sketching method: first creating 10 sketches, then building 10 more detailed sketches based on the strongest directions.",
        ],
        visuals: {
          layout: "grid",
          images: [
            {
              alt: "Whimsy Walks first round sketches",
              src: "https://static.wixstatic.com/media/b586e7_7a3b9d8d81b34742b341e42615ce8471~mv2.jpg/v1/fill/w_762,h_984,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1010%202.jpg",
            },
            {
              alt: "Whimsy Walks second round sketches",
              src: "https://static.wixstatic.com/media/b586e7_f5a8b08d875643a785da072e66ae2659~mv2.jpg/v1/fill/w_762,h_984,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1010.jpg",
            },
          ],
        },
      },
      {
        title: "Wireframes and V1 prototype",
        body: [
          "The wireframes focused on four main features and intentionally kept the structure simple. These wireframes informed the V1 prototype for usability feedback.",
        ],
        visuals: {
          layout: "stack",
          images: [
            {
              alt: "Whimsy Walks low-fidelity wireframes",
              src: "https://static.wixstatic.com/media/b586e7_411890c0bb784e9197b2cd1507093d1d~mv2.png/v1/fill/w_1628,h_1222,al_c,q_95,enc_avif,quality_auto/wireframe.png",
            },
            {
              alt: "Whimsy Walks V1 prototype overview",
              src: "https://static.wixstatic.com/media/b586e7_a23a34ae66f443c980f4de354a8f0dcc~mv2.png/v1/fill/w_1230,h_764,al_c,q_90,enc_avif,quality_auto/Whimsy%20walks.png",
            },
          ],
        },
      },
      {
        title: "Usability test and redesign",
        body: [
          "After the V1 prototype, participants completed heuristic evaluation feedback. The feedback revealed several problems to address.",
        ],
        bullets: [
          "Participants were confused by the discover section.",
          "Participants were unable to join groups.",
          "Participants could not find how to exit a pop-up window.",
          "The discover page was redesigned from a group-finding page into a place where users could see community posts.",
          "Find groups and add friends were reorganized so users could more easily connect with friends and walking groups.",
        ],
        visuals: {
          layout: "grid",
          images: [
            {
              alt: "Whimsy Walks usability feedback one",
              src: "https://static.wixstatic.com/media/b586e7_7940a63cd74640459202d386a4ff699b~mv2.jpg/v1/fill/w_610,h_812,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/feedback%201.jpg",
            },
            {
              alt: "Whimsy Walks usability feedback two",
              src: "https://static.wixstatic.com/media/b586e7_21c5af07865b47c19ad56caf2ccffb2b~mv2.jpg/v1/fill/w_612,h_816,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/feedback%202.jpg",
            },
            {
              alt: "Whimsy Walks redesign change one",
              src: "https://static.wixstatic.com/media/b586e7_4b4a1ec80e0845c7bcfc185173c6f268~mv2.png/v1/fill/w_884,h_874,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/change%201.png",
            },
            {
              alt: "Whimsy Walks redesign change two",
              src: "https://static.wixstatic.com/media/b586e7_eefe8060b4714812a7fccfff7fdcf9c7~mv2.png/v1/fill/w_906,h_874,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/change%202.png",
            },
          ],
        },
      },
      {
        title: "Final prototype",
        body: [
          "The V2 prototype helps users create and join walking groups, discover nearby Whimsy Walk attractions, learn about specific attractions, and plan routes between artifacts.",
          "The final direction encourages people to interact more, move more, and discover their neighborhood with others.",
        ],
        visuals: {
          layout: "phones",
          images: [
            {
              alt: "Whimsy Walks route screen",
              src: "https://static.wixstatic.com/media/b586e7_34bec2dab7ce45699d958da6845812f7~mv2.png/v1/crop/x_0,y_0,w_3022,h_4723/fill/w_642,h_1002,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/route.png",
            },
            {
              alt: "Whimsy Walks icon view screen",
              src: "https://static.wixstatic.com/media/b586e7_c08523d2781f491180ec6aea380e4a14~mv2.png/v1/fill/w_642,h_1252,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/icon%20view.png",
            },
            {
              alt: "Whimsy Walks artifact detail screen",
              src: "https://static.wixstatic.com/media/b586e7_bf72e3c5af10498a88627baf77b6f729~mv2.png/v1/crop/x_0,y_0,w_3022,h_4734/fill/w_642,h_1006,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/artifact.png",
            },
            {
              alt: "Whimsy Walks group screen",
              src: "https://static.wixstatic.com/media/b586e7_9aaef7c20e9044b0b0c21c3295f60da6~mv2.png/v1/fill/w_642,h_1252,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/group.png",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/projects/nekopaw",
    title: "Nekopaw",
    eyebrow: "UX Case Study / Cat Care Platform",
    summary:
      "A mobile app for cat owners and future cat owners to learn about cat care, manage health records, track feeding schedules, and exchange practical advice.",
    heroVisual: "paw",
    heroImage: assets.nekopawOverview,
    facts: {
      role: "UI/UX Designer and researcher",
      type: "UX Design",
      duration: "January - June 2023",
      tools: "Figma, Photoshop, Illustrator, Protopie, After Effects",
    },
    prototypeLinks: [
      {
        label: "Open V2 Prototype",
        href: "https://cloud.protopie.io/p/41ad1cc94a53d1cba0e274d4?ui=true&scaleToFit=true&enableHotspotHints=true&cursorType=touch&mockup=true&bgColor=%23F5F5F5&playSpeed=1&playerAppPopup=true",
      },
    ],
    imageGroups: [
      {
        title: "Prototype screens",
        description:
          "Final mobile flows from the Nekopaw app, including onboarding, cat care, community, and profile experiences.",
        layout: "phones",
        images: [
          {
            alt: "Nekopaw mobile screen one",
            src: "https://static.wixstatic.com/media/b586e7_f93c3624f5e544b39115efd8168ea2bf~mv2.png/v1/fill/w_510,h_1026,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202456.png",
          },
          {
            alt: "Nekopaw mobile screen two",
            src: "https://static.wixstatic.com/media/b586e7_8e6f01bca9e84fa884ce16f052d58479~mv2.png/v1/crop/x_0,y_2,w_558,h_1124/fill/w_510,h_1028,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202458.png",
          },
          {
            alt: "Nekopaw mobile screen three",
            src: "https://static.wixstatic.com/media/b586e7_ceec9cbd0c2447809650a892a4483eaf~mv2.png/v1/fill/w_510,h_1030,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202460.png",
          },
          {
            alt: "Nekopaw mobile screen four",
            src: "https://static.wixstatic.com/media/b586e7_1ea6637e6ebf4c5fa2fa10879180aa1b~mv2.png/v1/fill/w_510,h_1030,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202457.png",
          },
        ],
      },
      {
        title: "Research and brand artifacts",
        description:
          "Original survey visuals, personas, and brand assets from the Nekopaw process.",
        layout: "wide",
        images: [
          {
            alt: "Nekopaw logo exploration",
            src: "https://static.wixstatic.com/media/b586e7_c5942c18b4934125acf6aec96c59421e~mv2.png/v1/fill/w_1112,h_336,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/logo2.png",
          },
          {
            alt: "Nekopaw survey result one",
            src: "https://static.wixstatic.com/media/b586e7_b24ac898dfd340658d57ac0d46dbc766~mv2.png/v1/crop/x_157,y_125,w_1726,h_1379/fill/w_398,h_318,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/survey%203.png",
          },
          {
            alt: "Nekopaw survey result two",
            src: "https://static.wixstatic.com/media/b586e7_4bac1a7107ec45e99bdbe473993aa575~mv2.png/v1/crop/x_173,y_1,w_1533,h_1221/fill/w_398,h_318,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/survey%204.png",
          },
          {
            alt: "Nekopaw potential cat owner persona",
            src: "https://static.wixstatic.com/media/b586e7_95c1f60ec969464095f0225e34b8fcb1~mv2.png/v1/fill/w_401,h_567,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Potential%20Cat%20Owner.png",
          },
          {
            alt: "Nekopaw cat owner persona",
            src: "https://static.wixstatic.com/media/b586e7_ec609d40c7c1425d9a94fd11befcc7ce~mv2.png/v1/fill/w_401,h_567,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Cat%20Owner.png",
          },
        ],
      },
    ],
    sections: [
      {
        title: "About this project",
        body: [
          "Nekopaw is a comprehensive mobile application designed for cat owners and potential cat owners. Personalized features such as customizable homepages and feeding schedule recommendations based on cat information help users manage cat-related tasks.",
          "The app is designed to support adoption research, cat care learning, health records, feeding schedules, reminders, and community knowledge sharing.",
        ],
      },
      {
        title: "Why Nekopaw?",
        body: [
          "Nekopaw helps users learn about cats before adopting one, reducing the likelihood of frustration or misunderstanding.",
          "It also supports community exchange among cat owners and potential cat owners, allowing users to share information, solve problems, and make friends.",
        ],
      },
      {
        title: "Problem",
        body: [
          "Based on surveys and interviews, the team found that there was not a single mobile app or platform helping cat owners and potential cat owners solve a wide range of cat-related problems.",
          "People often felt frustrated because they did not know where to start looking for reliable adoption, health, food, or care information.",
        ],
      },
      {
        title: "Research",
        body: [
          "The formative research plan included online surveys and interviews. The survey targeted people who currently owned a cat or were interested in becoming cat owners.",
          "The interview phase was designed to gather deeper insight into user opinions and needs around the app concept.",
        ],
        bullets: [
          "Survey participants cared most about adoption and health care.",
          "Users wanted advice for new cat or pet owners, information about illnesses, and tips for keeping cats happy and healthy.",
          "Interviewees often researched before adopting and visited multiple adoption places.",
          "Participants wanted more reliable reviews for cat food and supplies because fake reviews and advertisements felt overwhelming.",
          "Most participants were interested in a platform where cat owners could share information, tips, and tricks.",
        ],
        visuals: {
          layout: "grid",
          images: [
            {
              alt: "Nekopaw survey result one",
              src: "https://static.wixstatic.com/media/b586e7_b24ac898dfd340658d57ac0d46dbc766~mv2.png/v1/crop/x_157,y_125,w_1726,h_1379/fill/w_796,h_636,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/survey%203.png",
            },
            {
              alt: "Nekopaw survey result two",
              src: "https://static.wixstatic.com/media/b586e7_4bac1a7107ec45e99bdbe473993aa575~mv2.png/v1/crop/x_173,y_1,w_1533,h_1221/fill/w_796,h_636,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/survey%204.png",
            },
          ],
        },
      },
      {
        title: "Opportunities",
        body: [
          "Research insights led the team to define several product opportunities that would support users across cat ownership and adoption.",
        ],
        bullets: [
          "A community feature for sharing information, tips, and tricks.",
          "A learning feature for exploring cat-care knowledge.",
          "A leaderboard to help users find desirable foods and toys.",
          "Records for clinic visit history and schedules.",
          "Personalized feeding instructions and health records.",
        ],
      },
      {
        title: "Persona",
        body: [
          "Most participants were between ages 16 and 35, so the team created two personas to represent the target audience: an existing cat owner and a potential cat owner.",
        ],
        visuals: {
          layout: "grid",
          images: [
            {
              alt: "Nekopaw potential cat owner persona",
              src: "https://static.wixstatic.com/media/b586e7_95c1f60ec969464095f0225e34b8fcb1~mv2.png/v1/fill/w_802,h_1134,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Potential%20Cat%20Owner.png",
            },
            {
              alt: "Nekopaw cat owner persona",
              src: "https://static.wixstatic.com/media/b586e7_ec609d40c7c1425d9a94fd11befcc7ce~mv2.png/v1/fill/w_802,h_1134,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Cat%20Owner.png",
            },
          ],
        },
      },
      {
        title: "Design process",
        body: [
          "After analyzing the research data, the team identified four exciting feature areas: Learning, Vet, Community, and User Pages for cat health and appointment tracking.",
          "The team created sketches, a sitemap, user flows, and low-fidelity wireframes to clarify structure and interactions before moving into high-fidelity prototypes.",
        ],
        visuals: {
          layout: "stack",
          images: [
            {
              alt: "Nekopaw ideation and visualization",
              src: "https://static.wixstatic.com/media/b586e7_cc2bc8662b714bd2bfd309c527f05277~mv2.png/v1/fill/w_1648,h_382,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Ideation%20_%20Visualization.png",
            },
            {
              alt: "Nekopaw ideation and visualization expanded",
              src: "https://static.wixstatic.com/media/b586e7_5d00eb3350f74ee0bcad05b9e2ce5ec3~mv2.png/v1/fill/w_1668,h_690,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Ideation%20_%20Visualization1.png",
            },
            {
              alt: "Nekopaw wireframe flow",
              src: "https://static.wixstatic.com/media/b586e7_9a53e3d548e344219fe30ef9eb0aa682~mv2.png/v1/fill/w_1764,h_1070,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Frame%2054.png",
            },
            {
              alt: "Nekopaw prototype refinement",
              src: "https://static.wixstatic.com/media/b586e7_abfaa228bca146c0b6ff9f2a29581a74~mv2.png/v1/fill/w_1752,h_918,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Frame%2056.png",
            },
          ],
        },
      },
      {
        title: "Usability test",
        body: [
          "The V1 prototype was tested during a capstone exhibition at UW Bothell Discovery Hall on June 10, 2023. More than 20 participants provided feedback.",
        ],
        bullets: [
          "The add-a-new-cat page should appear when users create an account or sign in.",
          "Some buttons were not working.",
          "The leaderboard needed more categories beyond cat food.",
          "The tutorial was too long and needed a skip button.",
          "The community page should link to user pages when clicking on an avatar.",
        ],
      },
      {
        title: "Final prototype",
        body: [
          "The V2 prototype refined the onboarding, cat profile setup, health records, feeding support, community, and learning features based on research and testing feedback.",
        ],
        visuals: {
          layout: "phones",
          images: [
            {
              alt: "Nekopaw mobile screen one",
              src: "https://static.wixstatic.com/media/b586e7_f93c3624f5e544b39115efd8168ea2bf~mv2.png/v1/fill/w_510,h_1026,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202456.png",
            },
            {
              alt: "Nekopaw mobile screen two",
              src: "https://static.wixstatic.com/media/b586e7_8e6f01bca9e84fa884ce16f052d58479~mv2.png/v1/crop/x_0,y_2,w_558,h_1124/fill/w_510,h_1028,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202458.png",
            },
            {
              alt: "Nekopaw mobile screen three",
              src: "https://static.wixstatic.com/media/b586e7_ceec9cbd0c2447809650a892a4483eaf~mv2.png/v1/fill/w_510,h_1030,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202460.png",
            },
            {
              alt: "Nekopaw mobile screen four",
              src: "https://static.wixstatic.com/media/b586e7_1ea6637e6ebf4c5fa2fa10879180aa1b~mv2.png/v1/fill/w_510,h_1030,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%202457.png",
            },
          ],
        },
      },
    ],
  },
];

const explorations = [
  "Front-End Development",
  "React",
  "JavaScript",
  "HTML & CSS",
  "Responsive UI",
  "Accessibility",
  "Interaction Design",
  "Design Systems",
  "Product Design",
  "AI-assisted Development",
  "Figma",
];

const personalSignals = [
  "Designed and shipped a live product",
  "Front-end implementation",
  "Product thinking",
  "Real-world service websites",
  "Feedback-driven iteration",
  "Cloudflare deployment and analytics",
];

const proofStats = [
  {
    value: 3580,
    suffix: "+",
    label: "unique visitors",
    note: "Prefrontal Lab, May 16 to June 15, 2026",
  },
  {
    value: 10460,
    suffix: "+",
    label: "requests",
    note: "Latest Cloudflare 30-day snapshot",
  },
  {
    value: 184,
    suffix: "+",
    label: "daily visitors",
    note: "Recent 24-hour Cloudflare snapshot",
  },
  {
    value: 14,
    label: "applications",
    note: "WATC, roughly two weeks after launch",
  },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        aria-label="Primary navigation"
      >
        <a href="/#top" className="text-sm font-semibold tracking-tight text-slate-950">
          Ziyu He
        </a>
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isFile = item.href.endsWith(".pdf");
            return (
              <a
                key={item.label}
                href={item.href}
                target={isFile ? "_blank" : undefined}
                rel={isFile ? "noreferrer" : undefined}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

function Button({ href, children, variant = "primary", external = false }) {
  const styles =
    variant === "primary"
      ? "bg-slate-950 text-white hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-300/40"
      : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-slate-200/60";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold shadow-sm transition ${styles}`}
    >
      {children}
    </a>
  );
}

function Hero() {
  const updateCommandGlow = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--cursor-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--cursor-y",
      `${event.clientY - rect.top}px`,
    );
  };

  const resetCommandGlow = (event) => {
    event.currentTarget.style.setProperty("--cursor-x", "50%");
    event.currentTarget.style.setProperty("--cursor-y", "50%");
  };

  return (
    <section
      id="top"
      className="hero-frost pointer-reactive-hero group relative isolate overflow-hidden border-b border-white/70"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-focus-layer absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute right-[-1.5rem] top-12 hidden text-[18rem] font-semibold leading-none tracking-normal text-slate-900/[0.04] lg:block"
        >
          UI
        </div>
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-[9rem] font-semibold uppercase leading-none tracking-normal text-slate-900/[0.035] lg:block"
        >
          Frontend
        </div>
      </div>
      <div className="relative mx-auto flex min-h-[calc(100vh-130px)] w-full max-w-6xl flex-col justify-center px-5 py-10 sm:min-h-[calc(100vh-73px)] sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto w-full max-w-5xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <p className="hero-role-badge inline-flex rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition duration-300">
              Product Designer &amp; Front-End Developer
            </p>
            <span className="hero-availability-badge">
              <span className="hero-availability-dot" aria-hidden="true" />
              Online &middot; Open to work
            </span>
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:mt-7 sm:text-6xl lg:text-7xl">
            I design it. I build it. I ship it.
          </h1>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-500 sm:mt-4 sm:text-4xl lg:text-5xl">
            Hi, I&apos;m Ziyu He &mdash; a product designer who codes.
          </p>
          <div
            className="hero-command-card mx-auto mt-7 w-full max-w-4xl text-left sm:mt-10"
            onMouseMove={updateCommandGlow}
            onMouseLeave={resetCommandGlow}
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Portfolio prompt
                </p>
                <p className="hero-command-text mt-2 text-base font-medium leading-7 text-slate-800 sm:text-xl">
                  Show me real products &mdash; designed, coded, and shipped live
                </p>
              </div>
              <a
                href="#projects"
                className="hero-view-work magnetic-cta inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition"
              >
                View Work
              </a>
            </div>
            <div className="mt-5 flex flex-nowrap gap-2 overflow-x-auto border-t border-slate-200/80 pt-4 sm:flex-wrap sm:overflow-visible">
              <a href="#projects" className="hero-prompt-chip">
                Live products
              </a>
              <a href="#about" className="hero-prompt-chip">
                Front-end &amp; UX
              </a>
              <a href="#projects" className="hero-prompt-chip">
                AI-assisted development
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="hero-prompt-chip">
                Resume
              </a>
              <a href="#contact" className="hero-prompt-chip">
                Contact
              </a>
            </div>
          </div>
          <p className="mx-auto mt-7 hidden max-w-2xl text-base leading-7 text-slate-500 sm:block">
            I turn product ideas and user feedback into responsive interfaces,
            then carry them through implementation, deployment, and iteration.
          </p>
        </div>
        <div className="hero-signal-row mt-16 hidden gap-3 border-y border-slate-200/80 py-4 text-left text-xs font-medium uppercase tracking-[0.18em] text-slate-500 sm:grid sm:grid-cols-3">
          <span className="rounded-xl border border-slate-200/70 bg-white/55 px-3 py-2 backdrop-blur-sm transition duration-300 hover:bg-white/95 hover:text-slate-900">
            Seattle based
          </span>
          <span className="rounded-xl border border-slate-200/70 bg-white/55 px-3 py-2 backdrop-blur-sm transition duration-300 hover:bg-white/95 hover:text-slate-900 sm:text-center">
            Product Design + Front-End
          </span>
          <span className="rounded-xl border border-slate-200/70 bg-white/55 px-3 py-2 backdrop-blur-sm transition duration-300 hover:bg-white/95 hover:text-slate-900 sm:text-right">
            Open to front-end and hybrid roles
          </span>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ type }) {
  if (type === "wireframe") {
    return (
      <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-50 p-6">
        <div className="grid h-full grid-cols-[0.7fr_1.3fr] gap-4 rounded-2xl border border-white/80 bg-white/60 p-5 shadow-sm">
          <div className="space-y-3">
            <div className="h-3 rounded-full bg-slate-300" />
            <div className="h-3 w-3/4 rounded-full bg-slate-200" />
            <div className="h-20 rounded-2xl bg-slate-100" />
          </div>
          <div className="grid gap-3">
            <div className="rounded-2xl bg-white" />
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white" />
              <div className="rounded-2xl bg-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "path") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200">
        <div className="absolute right-8 top-8 h-10 w-10 rounded-[0.9rem] border border-slate-200 bg-slate-100/70" />
        <div className="absolute left-10 top-12 h-10 w-10 rounded-full bg-slate-200" />
        <div className="absolute right-14 bottom-12 h-12 w-12 rounded-full bg-slate-300" />
        <div className="absolute left-20 top-24 h-32 w-64 rotate-[-12deg] rounded-full border-2 border-dashed border-slate-300" />
        <div className="absolute right-24 top-16 h-20 w-20 rounded-2xl bg-white/80 shadow-sm" />
      </div>
    );
  }

  if (type === "paw") {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute left-1/2 top-1/2 h-24 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] bg-white shadow-sm" />
        <div className="absolute left-10 top-10 h-8 w-8 rounded-full bg-slate-200/70" />
        <div className="absolute right-12 top-12 h-8 w-8 rounded-full bg-slate-300/60" />
        <div className="absolute left-[42%] top-[38%] h-6 w-6 rounded-full bg-slate-300" />
        <div className="absolute left-[50%] top-[34%] h-6 w-6 rounded-full bg-slate-300" />
        <div className="absolute left-[58%] top-[38%] h-6 w-6 rounded-full bg-slate-300" />
        <div className="absolute left-1/2 top-[52%] h-9 w-11 -translate-x-1/2 rounded-full bg-slate-300" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-50">
      <div className="absolute left-12 top-10 h-24 w-24 rounded-full bg-slate-300/45 transition duration-500 group-hover:scale-110" />
      <div className="absolute right-10 top-10 h-16 w-16 rounded-[50%_50%_50%_12%] bg-slate-200/70 rotate-12 transition duration-500 group-hover:-rotate-3" />
      <div className="absolute right-14 bottom-10 h-28 w-28 rounded-[2rem] bg-white/75 shadow-sm transition duration-500 group-hover:-translate-y-1" />
      <div className="absolute left-1/2 top-1/2 h-32 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300/70 transition duration-500 group-hover:scale-105" />
      <div className="absolute left-[48%] top-[38%] h-16 w-16 rounded-[2rem] bg-slate-50 shadow-sm transition duration-500 group-hover:rotate-6" />
      <div className="absolute bottom-8 left-12 h-2 w-28 rounded-full bg-slate-300/70" />
      <div className="absolute bottom-8 left-12 h-2 w-16 rounded-full bg-slate-600/70 transition-all duration-500 group-hover:w-24" />
    </div>
  );
}

function CountNumber({ value, suffix = "", decimals = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const numberRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const node = numberRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!hasStarted) return undefined;

    let frameId;
    const duration = 1250;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, value]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-US");

  return (
    <span ref={numberRef} aria-label={`${value}${suffix}`}>
      {formatted}
      {suffix}
    </span>
  );
}

function ProofStrip() {
  return (
    <section className="proof-strip">
      <div className="proof-strip-inner">
        {proofStats.map((item) => (
          <div key={item.label} className="proof-stat">
            <p>
              <CountNumber
                value={item.value}
                suffix={item.suffix}
                decimals={item.decimals}
              />
            </p>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCoverImage({ src, alt, loading = "lazy" }) {
  return (
    <div className="h-full w-full overflow-hidden bg-slate-50">
      <img
        src={src}
        alt={alt}
        loading={loading}
        className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

function ProjectCard({ project }) {
  const isFeatured = project.featured;

  return (
    <article
      className={`pointer-tilt-card group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60 ${
        isFeatured ? "md:col-span-2 md:grid md:grid-cols-[1.05fr_0.95fr]" : ""
      }`}
    >
      <div className={`project-card-media ${isFeatured ? "min-h-72 md:aspect-auto" : "aspect-[16/10]"} border-b border-slate-200 md:border-b-0 ${isFeatured ? "md:border-r md:border-slate-200" : ""}`}>
        {project.coverImage ? (
          <ProjectCoverImage src={project.coverImage} alt={`${project.title} project preview`} />
        ) : (
          <ProjectVisual type={project.visual} />
        )}
      </div>
      <div className={`${isFeatured ? "p-7 sm:p-8" : "p-6"}`}>
        <span className="project-card-tag inline-flex rounded-full border px-3 py-1 text-xs font-semibold">
          {project.tag}
        </span>
        <h3 className={`${isFeatured ? "text-3xl sm:text-4xl" : "text-2xl"} mt-4 font-semibold tracking-tight text-slate-950`}>
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-7 text-slate-600">
          {project.description}
        </p>
        {project.caseFacts ? (
          <dl className={`${isFeatured ? "sm:grid-cols-2" : ""} mt-5 grid gap-x-5 gap-y-3 border-t border-slate-200 pt-5`}>
            {project.caseFacts.map((fact) => (
              <div key={`${project.title}-${fact.label}`}>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {project.metrics ? (
          <div className="mt-6 grid grid-cols-2 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric}
                className="project-card-metric rounded-2xl border px-4 py-3 text-sm font-semibold"
              >
                {metric}
              </div>
            ))}
          </div>
        ) : null}
        {project.meta ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.meta.map((item) => (
              <span
                key={item}
                className="project-card-meta rounded-full border px-3 py-1 text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        ) : null}
        {project.detailPath ? (
          <a
            href={project.detailPath}
            className="project-card-link mt-5 inline-flex text-sm font-semibold transition"
          >
            View Case Study &rarr;
          </a>
        ) : project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="project-card-link mt-5 inline-flex text-sm font-semibold transition"
          >
            View Live Site &rarr;
          </a>
        ) : null}
      </div>
    </article>
  );
}

function getCaseFact(project, label) {
  return project.caseFacts?.find((fact) => fact.label === label)?.value;
}

const selectedCaseContent = {
  "Prefrontal Lab": {
    displayTitle: "Prefrontal Lab",
    summary:
      "A live cognitive training product shaped by AI-assisted prototyping and user feedback.",
    chips: ["Product Design", "AI Integration"],
    facts: [
      { label: "Problem", value: "Cognitive overload" },
      { label: "Role", value: "Solo designer" },
      { label: "Outcome", value: "3.58k visitors / 30 days" },
    ],
    linkLabel: "View Case Study",
  },
  "Acupuncture Clinic Website": {
    displayTitle: "Acupuncture Clinic",
    summary:
      "Redefining patient trust and booking clarity for a holistic medicine clinic.",
    facts: [
      { label: "Role", value: "UX research" },
      { label: "Metric", value: "Booking path clarity" },
    ],
    linkLabel: "View Study",
  },
  "WATC Website Redesign": {
    displayTitle: "WATC Redesign",
    summary:
      "A comprehensive overhaul of the West Australian Training Council homepage, focusing on accessibility and smoother institutional navigation.",
    facts: [
      { label: "The Goal", value: "Unified user flow" },
      { label: "Technology", value: "Design systems" },
    ],
    linkLabel: "Full Case Study",
  },
};

function SelectedCaseCard({ project, variant }) {
  const cardContent = selectedCaseContent[project.title] || {
    summary: project.description,
    facts: project.caseFacts?.slice(0, 3) || [],
    metrics: project.metrics,
  };
  const isLarge = variant === "large";
  const content = (
    <>
      <div className="selected-case-copy">
        <div>
          <h3>{cardContent.displayTitle || project.title}</h3>
          {cardContent.chips?.length ? (
            <div className="selected-case-chips" aria-label={`${project.title} tags`}>
              {cardContent.chips.map((chip) => (
                <span key={`${project.title}-${chip}`}>{chip}</span>
              ))}
            </div>
          ) : null}
          <p>{cardContent.summary}</p>
        </div>

        <div
          className={`selected-case-facts ${
            isLarge ? "selected-case-facts-grid" : ""
          }`}
        >
          {cardContent.facts.map((fact) => (
            <div key={`${project.title}-${fact.label}`}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>

        {isLarge && cardContent.metrics ? (
          <div className="selected-case-metrics">
            {cardContent.metrics.map((metric) => (
              <span key={metric}>{metric}</span>
            ))}
          </div>
        ) : null}

        {project.detailPath ? (
          <span className="selected-case-link">
            {cardContent.linkLabel || "View Case Study"} <span aria-hidden="true">&rarr;</span>
          </span>
        ) : (
          <span className="selected-case-link selected-case-link-muted">
            {cardContent.linkLabel || "Case Study"} <span aria-hidden="true">&rarr;</span>
          </span>
        )}
      </div>

      <figure className="selected-case-media">
        <img src={project.coverImage} alt={`${project.title} preview`} loading="lazy" />
      </figure>
    </>
  );

  const className = `selected-case-card selected-case-${variant}`;

  if (project.detailPath) {
    return (
      <a href={project.detailPath} className={className}>
        {content}
      </a>
    );
  }

  return <article className={className}>{content}</article>;
}

function SectionVisuals({ visuals }) {
  if (!visuals?.images?.length) return null;

  const gridClass =
    visuals.layout === "phones"
      ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      : visuals.layout === "grid"
        ? "grid gap-4 md:grid-cols-2"
        : "grid gap-4";

  return (
    <div className={`mt-7 ${gridClass}`}>
      {visuals.images.map((image) => (
        <figure
          key={image.src}
          className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm ${
            visuals.layout === "phones" ? "p-3" : "p-2"
          }`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className={`h-full w-full rounded-xl object-contain ${
              visuals.layout === "phones" ? "max-h-[34rem]" : "max-h-[42rem]"
            }`}
          />
        </figure>
      ))}
    </div>
  );
}

function ContentBlock({ title, children, visuals }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
        {title}
      </h4>
      <div className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
        {children}
      </div>
      <SectionVisuals visuals={visuals} />
    </section>
  );
}

function PrototypeLinks({ links }) {
  if (!links?.length) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Prototype
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Original interactive prototype links from the previous portfolio.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold shadow-sm transition ${
                index === 0
                  ? "bg-slate-950 text-white hover:bg-slate-800"
                  : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {link.label} &rarr;
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyGallery({ groups }) {
  if (!groups?.length) return null;

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
          Selected visuals
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Process images and prototype screens
        </h2>
      </div>
      {groups.map((group) => (
        <div
          key={group.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5 max-w-2xl">
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              {group.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {group.description}
            </p>
          </div>
          <div
            className={
              group.layout === "phones"
                ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                : "grid gap-4 md:grid-cols-2"
            }
          >
            {group.images.map((image) => (
              <figure
                key={image.src}
                className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 ${
                  group.layout === "phones" ? "p-3" : "p-2"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`h-full w-full rounded-xl object-contain ${
                    group.layout === "phones" ? "max-h-[34rem]" : "max-h-[28rem]"
                  }`}
                />
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function getTimelineImages(section, fallbackImage, title) {
  if (section?.visuals?.images?.length) return section.visuals.images;
  if (fallbackImage) {
    return [
      {
        alt: `${title} project visual`,
        src: fallbackImage,
      },
    ];
  }
  return [];
}

function TimelineVisualPanel({
  section,
  fallbackImage,
  title,
  activeStep,
  variant = "card",
}) {
  const images = getTimelineImages(section, fallbackImage, title);
  const isPhones = section?.visuals?.layout === "phones";

  if (!images.length) return null;

  if (variant === "immersive") {
    const imageLimit = isPhones ? 2 : 3;
    const visibleImages = images.slice(0, imageLimit);

    return (
      <div className="timeline-visual-stage">
        <div className="timeline-visual-label">
          <span>Step {String(activeStep + 1).padStart(2, "0")}</span>
          <span>{section.title}</span>
        </div>
        <div
          key={`${section.title}-${activeStep}`}
          className={`timeline-visual-canvas ${
            isPhones ? "timeline-phone-canvas" : ""
          }`}
        >
          {visibleImages.map((image, index) => (
            <figure
              key={`${section.title}-${image.src}`}
              className={`timeline-floating-image ${
                isPhones
                  ? `timeline-phone-image-${index + 1}`
                  : visibleImages.length === 1
                    ? "timeline-image-single"
                    : `timeline-image-${index + 1}`
              }`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
      <div className="mb-3 flex items-center justify-between px-2 pt-1">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          Step {String(activeStep + 1).padStart(2, "0")}
        </p>
        <p className="max-w-[14rem] truncate text-xs font-semibold text-slate-500">
          {section.title}
        </p>
      </div>
      <div
        key={`${section.title}-${activeStep}`}
        className={`grid animate-[timelineFade_420ms_ease_both] gap-3 ${
          images.length > 1 && !isPhones ? "md:grid-cols-2" : ""
        } ${isPhones ? "grid-cols-2" : ""}`}
      >
        {images.map((image) => (
          <figure
            key={`${section.title}-${image.src}`}
            className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={`h-full w-full object-contain ${
                isPhones ? "max-h-[28rem]" : "max-h-[34rem]"
              }`}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

function HighlightedText({ text, highlights = [] }) {
  const matches = highlights
    .map((highlight) => ({
      highlight,
      index: text.indexOf(highlight),
    }))
    .filter(({ index }) => index >= 0)
    .sort((a, b) => a.index - b.index);

  if (!matches.length) return text;

  const parts = [];
  let cursor = 0;

  matches.forEach(({ highlight, index }) => {
    if (index < cursor) return;
    if (index > cursor) parts.push(text.slice(cursor, index));
    parts.push(
      <mark className="story-keyword" key={`${index}-${highlight}`}>
        {highlight}
      </mark>,
    );
    cursor = index + highlight.length;
  });

  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

function TimelineStepContent({ section }) {
  return (
    <>
      <div className="space-y-4">
        {section.body.map((paragraph) => (
          <p key={paragraph}>
            <HighlightedText text={paragraph} highlights={section.highlights} />
          </p>
        ))}
      </div>
      {section.bullets ? (
        <ul className="mt-5 list-disc space-y-3 pl-5">
          {section.bullets.map((item) => (
            <li key={item}>
              <HighlightedText text={item} highlights={section.highlights} />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

function ShowcasePlaceholder({ item }) {
  return (
    <div className="showcase-placeholder">
      <p>{item.label}</p>
      <h3>{item.title}</h3>
      <span>{item.note}</span>
    </div>
  );
}

const gameCardIcons = { grid: Grid3x3, palette: Palette, brain: Brain, shapes: Shapes };

function ShowcaseVisuals({ section, fallbackImage }) {
  const cards = section?.visuals?.cards || [];
  if (cards.length) {
    return (
      <div className="showcase-game-cards">
        {cards.map((card) => {
          const Icon = gameCardIcons[card.icon];
          return (
            <article key={card.name} className="showcase-game-card">
              <span
                className="showcase-game-card-icon"
                data-accent={card.accent}
                aria-hidden="true"
              >
                {Icon ? <Icon size={22} strokeWidth={2.2} /> : null}
              </span>
              <div>
                <h3>{card.name}</h3>
                <p>{card.desc}</p>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  const placeholders = section?.placeholders || [];
  const sectionImages = section?.visuals?.images || [];
  const images = sectionImages.length
    ? sectionImages
    : placeholders.length || !fallbackImage
      ? []
      : [
          {
            alt: `${section.title} product interface`,
            src: fallbackImage,
          },
        ];
  if (!images.length && !placeholders.length) return null;

  return (
    <div
      className={`showcase-visuals ${
        section.visuals?.layout === "phones"
          ? "showcase-visuals-phones"
          : section.visuals?.layout === "grid"
            ? "showcase-visuals-grid"
            : "showcase-visuals-wide"
      }`}
    >
      {images.map((image) => (
        <figure key={`${section.title}-${image.src}`} className="showcase-figure">
          <img src={image.src} alt={image.alt} loading="lazy" />
        </figure>
      ))}
      {placeholders.map((item) => (
        <ShowcasePlaceholder key={`${section.title}-${item.title}`} item={item} />
      ))}
    </div>
  );
}

function ScrollStorySection({ section, index, fallbackImage }) {
  return (
    <article
      id={`story-section-${index + 1}`}
      className="showcase-story-section scroll-story-section"
    >
      <div className="scroll-story-sticky">
        <div className="scroll-story-layer scroll-story-title">
          <p className="showcase-step">{String(index + 1).padStart(2, "0")}</p>
          <h2 className={section.title.length > 32 ? "is-long" : undefined}>
            {section.title}
          </h2>
        </div>

        <div className="scroll-story-layer scroll-story-description">
          <div className="scroll-story-description-inner">
            <p className="showcase-step">
              {String(index + 1).padStart(2, "0")} / {section.title}
            </p>
            <TimelineStepContent section={section} />
          </div>
        </div>

        <div className="scroll-story-layer scroll-story-visual">
          <ShowcaseVisuals section={section} fallbackImage={fallbackImage} />
        </div>
      </div>
    </article>
  );
}

function CaseStudyShowcasePage({ study }) {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".scroll-story-section"));
    const storyLayout = document.querySelector(".showcase-story-layout");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smoothstep = (start, end, value) => {
      const progress = clamp((value - start) / (end - start));
      return progress * progress * (3 - 2 * progress);
    };

    const updateStory = () => {
      const viewportHeight = window.innerHeight;
      let nextActiveIndex = 0;

      sections.forEach((section, index) => {
        if (reduceMotion.matches) {
          section.style.removeProperty("--story-title-opacity");
          section.style.removeProperty("--story-title-y");
          section.style.removeProperty("--story-description-opacity");
          section.style.removeProperty("--story-description-y");
          section.style.removeProperty("--story-visual-opacity");
          section.style.removeProperty("--story-visual-y");
          return;
        }

        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.45) nextActiveIndex = index;
        const scrollDistance = Math.max(section.offsetHeight - viewportHeight, 1);
        const progress = clamp(-rect.top / scrollDistance);
        const titleExit = smoothstep(0.04, 0.18, progress);
        const descriptionEnter = smoothstep(0.1, 0.25, progress);
        const descriptionExit = smoothstep(0.6, 0.74, progress);
        const visualEnter = smoothstep(0.68, 0.84, progress);

        section.style.setProperty("--story-title-opacity", String(1 - titleExit));
        section.style.setProperty("--story-title-y", `${-5 * titleExit}vh`);
        section.style.setProperty(
          "--story-description-opacity",
          String(descriptionEnter * (1 - descriptionExit)),
        );
        section.style.setProperty(
          "--story-description-y",
          `${5 * (1 - descriptionEnter) - 4 * descriptionExit}vh`,
        );
        section.style.setProperty("--story-visual-opacity", String(visualEnter));
        section.style.setProperty("--story-visual-y", `${5 * (1 - visualEnter)}vh`);
      });

      setActiveStoryIndex(nextActiveIndex);
    };

    updateStory();
    const initialFrame = window.requestAnimationFrame(updateStory);
    const initialTimer = window.setTimeout(updateStory, 120);
    const resizeObserver = new ResizeObserver(updateStory);
    if (storyLayout) resizeObserver.observe(storyLayout);
    sections.forEach((section) => resizeObserver.observe(section));
    window.addEventListener("scroll", updateStory, { passive: true });
    window.addEventListener("resize", updateStory);
    window.addEventListener("pageshow", updateStory);
    document.addEventListener("scroll", updateStory, { passive: true, capture: true });
    window.visualViewport?.addEventListener("resize", updateStory);
    reduceMotion.addEventListener("change", updateStory);

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.clearTimeout(initialTimer);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateStory);
      window.removeEventListener("resize", updateStory);
      window.removeEventListener("pageshow", updateStory);
      document.removeEventListener("scroll", updateStory, { capture: true });
      window.visualViewport?.removeEventListener("resize", updateStory);
      reduceMotion.removeEventListener("change", updateStory);
    };
  }, []);

  const scrollToStorySection = (index) => {
    const target = document.getElementById(`story-section-${index + 1}`);
    if (!target) return;

    const scrollDistance = Math.max(target.offsetHeight - window.innerHeight, 1);
    const descriptionPosition =
      window.scrollY + target.getBoundingClientRect().top + scrollDistance * 0.38;

    window.scrollTo({
      top: descriptionPosition,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <>
      <Navbar />
      <main className="showcase-page prefrontal-showcase">
        <section className="showcase-hero">
          <div className="showcase-hero-copy">
            <a href="/#projects" className="showcase-back-link">
              &larr; Back to projects
            </a>
            <p className="showcase-kicker">{study.eyebrow}</p>
            <h1>{study.title}</h1>
            <p>{study.summary}</p>
            {study.highlights || study.liveUrl ? (
              <div className="showcase-highlights" aria-label="Project highlights">
                {study.highlights?.map((item) => (
                  <span key={item}>{item}</span>
                ))}
                {study.liveUrl ? (
                  <a
                    className="showcase-live-link"
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Live Site <span aria-hidden="true">{"\u2197"}</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
          <figure className="showcase-hero-visual">
            <img
              src={study.heroProductImage || study.heroImage}
              alt={`${study.title} product overview`}
              loading="eager"
            />
          </figure>
        </section>

        <section className="showcase-facts">
          {Object.entries(study.facts).map(([label, value]) => (
            <div key={label}>
              <p>{label}</p>
              <span>{value}</span>
            </div>
          ))}
        </section>

        <div className="showcase-story-layout">
          <nav className="story-timeline" aria-label="Case study timeline">
            <p>Case study</p>
            <ol>
              {study.sections.map((section, index) => (
                <li key={`timeline-${section.title}`}>
                  <button
                    type="button"
                    className={index === activeStoryIndex ? "is-active" : ""}
                    aria-current={index === activeStoryIndex ? "step" : undefined}
                    onClick={() => scrollToStorySection(index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{section.title}</strong>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <section className="showcase-story">
            {study.sections.map((section, index) => (
              <ScrollStorySection
                key={section.title}
                section={section}
                index={index}
                fallbackImage={study.heroProductImage || study.heroImage}
              />
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

const prefrontalConcepts = [
  {
    id: "A",
    title: "Training Journey",
    tagline: "把 case study 读成一次从 0 到上线的产品旅程。",
    bestFor: "适合最清楚地讲 UX process：动机、问题、设计决定、反馈、结果。",
    structure: [
      {
        label: "01",
        title: "Why I built it",
        body: "从 ADHD、自我驱动、前额叶小游戏搜索开始，说明为什么这个产品值得做。",
      },
      {
        label: "02",
        title: "Make it playable",
        body: "展示首页和训练入口，强调降低开始成本，而不是先讲一堆概念。",
      },
      {
        label: "03",
        title: "Return loop",
        body: "用 Daily Challenge / Casual Mode 讲用户反馈如何变成产品迭代。",
      },
      {
        label: "04",
        title: "Proof",
        body: "最后放 Cloudflare 和真实反馈，证明这是上线过、有人用过的产品。",
      },
    ],
    images: [assets.prefrontalDashboard, assets.prefrontalDaily, assets.prefrontalAnalytics],
  },
  {
    id: "B",
    title: "Product Stage",
    tagline: "把右侧变成一个固定的产品舞台，文字像导演旁白。",
    bestFor: "最沉浸、最有作品集视觉记忆点，适合做正式版主方向。",
    structure: [
      {
        label: "Scene",
        title: "The product stays on stage",
        body: "右边一直是大产品画面，滚动时从 dashboard 切到训练、daily、analytics。",
      },
      {
        label: "Scroll",
        title: "Text moves, product reacts",
        body: "左侧每一段文字不是解释截图，而是在指出一个设计决定。",
      },
      {
        label: "Feel",
        title: "More product page, less report",
        body: "整体会更像 Apple/Notion 的产品叙事，不像学校作业或长文档。",
      },
    ],
    images: [assets.prefrontalMobileOne, assets.prefrontalDashboard, assets.prefrontalDaily],
  },
  {
    id: "C",
    title: "Prompt / Answer",
    tagline: "把每个设计决定写成 prompt 和 product answer。",
    bestFor: "最像你本人，也最自然地解释 vibecoding / AI-assisted prototyping。",
    structure: [
      {
        label: "Prompt",
        title: "How do I make brain training less intimidating?",
        body: "Answer: make the first action obvious and the visual system calm.",
      },
      {
        label: "Prompt",
        title: "What did users ask for after launch?",
        body: "Answer: more content, lower-pressure play, and reasons to return.",
      },
      {
        label: "Prompt",
        title: "What shipped?",
        body: "Answer: Casual Mode, Daily Challenge, responsive screens, and a live product.",
      },
    ],
    images: [assets.prefrontalHome, assets.prefrontalCasual, assets.prefrontalAnalytics],
  },
];

function ConceptImageStack({ concept, compact = false }) {
  return (
    <div
      className={`concept-stack concept-stack-${concept.id.toLowerCase()} ${
        compact ? "concept-stack-compact" : ""
      }`}
    >
      {concept.images.map((image, index) => (
        <figure
          key={`${concept.id}-${image}`}
          className={`concept-shot concept-shot-${index + 1}`}
        >
          <img
            src={image}
            alt={`${concept.title} visual ${index + 1}`}
            loading="lazy"
          />
        </figure>
      ))}
    </div>
  );
}

function ConceptJourneyDemo({ concept }) {
  return (
    <article className="concept-demo concept-demo-journey">
      <div className="concept-demo-header">
        <span>{concept.id}</span>
        <div>
          <p>Linear case study</p>
          <h2>{concept.title}</h2>
        </div>
      </div>
      <div className="concept-demo-grid">
        <div className="concept-demo-copy">
          <p className="concept-tagline">{concept.tagline}</p>
          <p className="concept-best">{concept.bestFor}</p>
          <div className="concept-journey-line">
            {concept.structure.map((step) => (
              <section key={step.title} className="concept-journey-step">
                <span>{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </section>
            ))}
          </div>
        </div>
        <div className="concept-demo-visual">
          <ConceptImageStack concept={concept} compact />
        </div>
      </div>
    </article>
  );
}

function ConceptStageDemo({ concept }) {
  return (
    <article className="concept-demo concept-demo-stage">
      <div className="concept-stage-left">
        <div className="concept-demo-header">
          <span>{concept.id}</span>
          <div>
            <p>Immersive product page</p>
            <h2>{concept.title}</h2>
          </div>
        </div>
        <p className="concept-tagline">{concept.tagline}</p>
        <p className="concept-best">{concept.bestFor}</p>
        <div className="concept-stage-script">
          {concept.structure.map((step) => (
            <section key={step.title}>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </section>
          ))}
        </div>
      </div>
      <div className="concept-stage-right">
        <div className="concept-stage-shell">
          <ConceptImageStack concept={concept} compact />
        </div>
      </div>
    </article>
  );
}

function ConceptPromptDemo({ concept }) {
  return (
    <article className="concept-demo concept-demo-prompt">
      <div className="concept-demo-header">
        <span>{concept.id}</span>
        <div>
          <p>AI-style case study</p>
          <h2>{concept.title}</h2>
        </div>
      </div>
      <p className="concept-tagline">{concept.tagline}</p>
      <p className="concept-best">{concept.bestFor}</p>
      <div className="concept-prompt-layout">
        <div className="concept-prompt-thread">
          {concept.structure.map((step, index) => (
            <section key={step.title} className="concept-prompt-bubble">
              <p>{step.label}</p>
              <h3>{step.title}</h3>
              <span>{step.body}</span>
              <small>Step {String(index + 1).padStart(2, "0")}</small>
            </section>
          ))}
        </div>
        <div className="concept-prompt-visual">
          <ConceptImageStack concept={concept} compact />
        </div>
      </div>
    </article>
  );
}

const sydneyInspiredStats = [
  { label: "Role", value: "Solo product designer, UX direction, visual design, launch" },
  { label: "Product", value: "Live cognitive training web game with multiple exercise modes" },
  { label: "Tools", value: "Codex, Gemini, AI-assisted implementation, Cloudflare analytics" },
  { label: "Outcome", value: "3.58k unique visitors in the latest 30-day snapshot" },
];

const sydneyInspiredFlow = [
  {
    kicker: "01 / Context",
    title: "I wanted brain training to feel easier to start.",
    body: "Prefrontal Lab began from a personal motivation around attention, energy, and small self-development rituals. Existing exercises felt scattered, passive, or inconvenient, so I designed a web product people could open and try immediately.",
  },
  {
    kicker: "02 / Problem",
    title: "The UX challenge was not only the games. It was the first minute.",
    body: "A lightweight cognitive training product needs to explain several modes without becoming clinical or overwhelming. The interface had to make practice feel simple, calm, and low-commitment.",
  },
  {
    kicker: "03 / Design decisions",
    title: "I organized the product around playable entry points and return loops.",
    body: "The dashboard gives each mode a clear name and purpose. After launch, feedback pushed the product toward lower-pressure play and repeatable habits, which led to Casual Mode and Daily Challenge.",
  },
  {
    kicker: "04 / Evidence",
    title: "The project became a live product with real usage signals.",
    body: "Instead of stopping at a prototype, I shipped the experience, watched early activity, collected informal feedback, and used that signal to plan the next layer of content and retention.",
  },
];

function SydneyInspiredCaseStudyPreview() {
  return (
    <article className="sydney-preview">
      <section className="sydney-hero">
        <div>
          <p className="sydney-kicker">Sydney-inspired structure / A direction</p>
          <h2>
            Designing a live cognitive training product that made short brain
            exercises easier to start and return to.
          </h2>
          <p>
            这个方向保留 A 的“UX journey”，但排版更像成熟 product design
            case study：先讲价值，再讲职责、证据和过程。
          </p>
        </div>
        <figure>
          <img
            src={assets.prefrontalDashboard}
            alt="Prefrontal Lab dashboard preview"
            loading="lazy"
          />
        </figure>
      </section>

      <section className="sydney-stat-grid">
        {sydneyInspiredStats.map((item) => (
          <div key={item.label}>
            <p>{item.label}</p>
            <span>{item.value}</span>
          </div>
        ))}
      </section>

      <section className="sydney-split">
        <div>
          <p className="sydney-kicker">Case study map</p>
          <h3>Make the reader understand the product before asking them to read the process.</h3>
        </div>
        <p>
          这版的重点不是 timeline 装饰，而是让招聘方快速知道：你做了什么、
          为什么做、怎么判断设计方向、上线后发生了什么。
        </p>
      </section>

      <section className="sydney-flow">
        {sydneyInspiredFlow.map((section, index) => (
          <article key={section.title} className="sydney-flow-row">
            <div>
              <p>{section.kicker}</p>
              <h3>{section.title}</h3>
              <span>{section.body}</span>
            </div>
            <figure>
              <img
                src={
                  [
                    assets.prefrontalHome,
                    assets.prefrontalDashboard,
                    assets.prefrontalDaily,
                    assets.prefrontalAnalytics,
                  ][index]
                }
                alt={`${section.title} visual`}
                loading="lazy"
              />
            </figure>
          </article>
        ))}
      </section>
    </article>
  );
}

function PrefrontalCaseStudyConcepts() {
  const [journeyConcept, stageConcept, promptConcept] = prefrontalConcepts;

  return (
    <>
      <Navbar />
      <main className="bg-[#f7f9fc]">
        <section className="border-b border-slate-200 bg-white/80">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <a
              href="/projects/prefrontal-lab"
              className="text-sm font-semibold text-slate-500 transition hover:text-slate-950"
            >
              &larr; Back to current case study
            </a>
            <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Prefrontal Lab case study sketches
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              A cleaner case study structure.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              你喜欢 Sydney Rasmussen 那种清晰、有章法的项目叙事，所以我把
              A 方向改成更接近成熟 product design case study 的结构。
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-10 px-5 py-10 sm:px-8 lg:py-14">
          <SydneyInspiredCaseStudyPreview />
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-600 sm:p-8">
            <p className="font-semibold text-slate-950">下面三块先保留当对照。</p>
            <p className="mt-2">
              现在最值得继续发展的其实是上面这个 Sydney-inspired 版本：
              它更适合投 UX/Product Designer，因为它先建立可信度，再讲过程。
            </p>
          </div>
          <ConceptJourneyDemo concept={journeyConcept} />
          <ConceptStageDemo concept={stageConcept} />
          <ConceptPromptDemo concept={promptConcept} />
        </section>
      </main>
      <Footer />
    </>
  );
}

function CaseStudyTimelinePage({ study }) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const activeSection = study.sections[activeStep] || study.sections[0];

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.dataset?.stepIndex) {
          setActiveStep(Number(visible.target.dataset.stepIndex));
        }
      },
      {
        rootMargin: "-24% 0px -46% 0px",
        threshold: [0.22, 0.38, 0.55],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [study.sections.length]);

  return (
    <>
      <Navbar />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
            <div>
              <a
                href="/#projects"
                className="text-sm font-semibold text-slate-500 transition hover:text-slate-950"
              >
                &larr; Back to projects
              </a>
              <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                {study.eyebrow}
              </p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                {study.title}
              </h1>
              <p className="mt-6 text-xl leading-9 text-slate-600">
                {study.summary}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <img
                src={study.heroImage}
                alt={`${study.title} project overview`}
                loading="eager"
                className="h-full max-h-[32rem] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <div className="grid gap-4 md:grid-cols-4">
            {Object.entries(study.facts).map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:pb-28">
          <div className="relative z-10">
            <div className="absolute left-3 top-0 hidden h-full w-px bg-slate-200 sm:block" />
            {study.sections.map((section, index) => {
              const isActive = index === activeStep;
              const mobileImages = getTimelineImages(
                section,
                study.heroImage,
                study.title,
              );

              return (
                <article
                  key={section.title}
                  ref={(node) => {
                    stepRefs.current[index] = node;
                  }}
                  data-step-index={index}
                  className={`relative scroll-mt-28 pb-14 pl-0 transition duration-500 sm:pl-10 lg:min-h-[58vh] ${
                    isActive ? "opacity-100" : "opacity-70"
                  }`}
                >
                  <div
                    className={`absolute left-0 top-2 hidden h-6 w-6 rounded-full border bg-white transition duration-500 sm:block ${
                      isActive
                        ? "border-slate-950 shadow-lg shadow-slate-300"
                        : "border-slate-300"
                    }`}
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                    {section.title}
                  </h2>
                  <div className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                    <TimelineStepContent section={section} />
                  </div>
                  <div className="mt-7 lg:hidden">
                    <TimelineVisualPanel
                      section={{ ...section, visuals: { ...section.visuals, images: mobileImages } }}
                      fallbackImage={study.heroImage}
                      title={study.title}
                      activeStep={index}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="sticky top-20 hidden min-h-[calc(100vh-6rem)] self-start lg:block">
            <TimelineVisualPanel
              section={activeSection}
              fallbackImage={study.heroImage}
              title={study.title}
              activeStep={activeStep}
              variant="immersive"
            />
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Counts up to `to` when scrolled into view. Respects reduced-motion + safety fallback.
function CountUp({ to, decimals = 0, suffix = "", className }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setVal(to);
      return;
    }
    let raf = 0;
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done) {
            done = true;
            const dur = 1100;
            const start = performance.now();
            const step = (now) => {
              const p = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(to * eased);
              if (p < 1) raf = requestAnimationFrame(step);
            };
            raf = requestAnimationFrame(step);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref} className={className}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function ImpactBar({ label, value, pct, tone = "indigo" }) {
  const fill =
    tone === "green"
      ? "bg-emerald-600"
      : tone === "green-soft"
        ? "bg-emerald-500"
        : tone === "indigo-soft"
          ? "bg-indigo-300"
          : "bg-indigo-600";
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-500">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`pf-barfill h-full rounded-full ${fill}`} style={{ "--w": pct }} />
      </div>
    </div>
  );
}

function EditorialSection({ index, kicker, title, children }) {
  return (
    <section className="pf-reveal border-t border-slate-200 py-14 first:border-t-0">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
        <span className="text-slate-400">{index}</span> &middot; {kicker}
      </p>
      <h2 className="mt-3 text-pretty text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function PrefrontalCaseStudyPage({ study }) {
  const heroImg = study.heroProductImage || study.heroImage;
  const games = [
    { name: "Schulte table", note: "attention", value: 519, pct: "100%", tone: "green" },
    { name: "Stroop", note: "inhibition", value: 467, pct: "90%", tone: "indigo" },
    { name: "N-Back", note: "working memory", value: 424, pct: "82%", tone: "indigo" },
    { name: "SET", note: "logic", value: 415, pct: "80%", tone: "indigo" },
    { name: "Neuron Counting", note: "enumeration", value: 390, pct: "75%", tone: "indigo" },
  ];

  // Scroll-reveal for sections + cards (drives the bar-fill too). Reduced-motion safe.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".prefrontal-showcase .pf-reveal"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main className="showcase-page prefrontal-showcase bg-white">
        <section className="showcase-hero">
          <div className="showcase-hero-copy">
            <a href="/#projects" className="showcase-back-link">
              &larr; Back to projects
            </a>
            <p className="showcase-kicker">{study.eyebrow}</p>
            <h1>{study.title}</h1>
            <p>{study.summary}</p>
            {study.highlights || study.liveUrl ? (
              <div className="showcase-highlights" aria-label="Project highlights">
                {study.highlights?.map((item) => (
                  <span key={item}>{item}</span>
                ))}
                {study.liveUrl ? (
                  <a
                    className="showcase-live-link"
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Live Site <span aria-hidden="true">{"↗"}</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
          <figure className="showcase-hero-visual">
            <img src={heroImg} alt={`${study.title} product overview`} loading="eager" />
          </figure>
        </section>

        <section className="showcase-facts">
          {Object.entries(study.facts).map(([label, value]) => (
            <div key={label}>
              <p>{label}</p>
              <span>{value}</span>
            </div>
          ))}
        </section>

        <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
          <EditorialSection index="01" kicker="Origin" title="Why the prefrontal cortex">
            <div className="space-y-5 text-pretty text-lg leading-relaxed text-slate-600">
              <p>
                This project started somewhere personal. I came across a short video about the
                prefrontal cortex &mdash; the part of the brain that runs the &ldquo;executive
                functions&rdquo;: planning, focus, impulse control. As someone with ADHD who is
                always wrestling with procrastination, I realized that what I fight every day{" "}
                <strong className="font-semibold text-slate-900">
                  is exactly what the prefrontal cortex is responsible for.
                </strong>
              </p>
              <p>
                I can&rsquo;t &ldquo;cure&rdquo; it. But I wanted to build a small game I&rsquo;d
                genuinely want to open every day &mdash; one that uses regular practice and an
                immediate sense of progress to help me, and people like me, focus a bit more and
                finish a bit more.
              </p>
            </div>
            <blockquote className="mt-8 text-pretty rounded-3xl border border-indigo-100 bg-indigo-50/70 px-7 py-6 text-2xl font-bold leading-snug tracking-tight text-indigo-700">
              &ldquo;I can&rsquo;t cure it. But I wanted a game I&rsquo;d actually want to open every
              day.&rdquo;
            </blockquote>
          </EditorialSection>

          <EditorialSection
            index="02"
            kicker="Challenge"
            title="Breadth and motivation, at the same time"
          >
            <div className="space-y-5 text-pretty text-lg leading-relaxed text-slate-600">
              <p>
                Cognitive-training products have two chronic problems. A single mini-game gets
                boring fast and people leave after a couple of days. And &ldquo;feeling
                scientific&rdquo; and &ldquo;being fun&rdquo; are usually a trade-off. I wanted to
                solve both at once: <strong className="font-semibold text-slate-900">breadth</strong>{" "}
                (cover multiple cognitive dimensions in one product) and{" "}
                <strong className="font-semibold text-slate-900">sustained motivation</strong> (a
                reason to come back daily).
              </p>
              <p>
                The constraints were real: solo development, a bilingual (zh / en) audience, and an
                early CDN + runtime-Babel stack that made first paint slow &mdash; especially
                punishing for the 75% of users on mobile.
              </p>
            </div>
          </EditorialSection>

          <EditorialSection index="03" kicker="Process" title="Five decisions that shaped it">
            <ol className="space-y-7">
              {[
                {
                  h: "Five-in-one, covering complementary dimensions",
                  p: "Schulte table (attention), Stroop (inhibition), N-Back (working memory), SET (logic), Neuron Counting. The data later validated the bet — players spread evenly across all five, with no “only one game gets played” failure.",
                },
                {
                  h: "Three modes to layer motivation",
                  p: "Basic / Advanced / Endless, plus Daily Challenge and Casual Mode — one content set, several rhythms for habit, challenge, and lower-pressure entry.",
                },
                {
                  h: "Retention analytics, built early",
                  p: "A local + Cloudflare D1 pipeline capturing completion, device, language, and daily-challenge activity — making where users drop off visible from day one.",
                },
                {
                  h: "The turning point: CDN/Babel → a precompiled Vite build",
                  p: "After diagnosing runtime compilation as the cause of slow first paint, I migrated to Vite and tree-shook the icon library. Performance treated as experience design — directly benefiting the mobile majority.",
                },
                {
                  h: "The Daily Momentum habit loop",
                  p: "A weekly goal bar, a next-day preview, a completion celebration, sound, and a score animation — turning a single action into a visible, continuous habit.",
                },
              ].map((step, i) => (
                <li key={step.h} className="flex gap-5">
                  <span className="mt-1 font-mono text-sm font-bold text-indigo-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-pretty text-lg font-bold tracking-tight text-slate-900">
                      {step.h}
                    </h3>
                    <p className="mt-1.5 text-pretty leading-relaxed text-slate-600">{step.p}</p>
                  </div>
                </li>
              ))}
            </ol>
            <blockquote className="mt-9 text-pretty rounded-3xl border border-indigo-100 bg-indigo-50/70 px-7 py-6 text-2xl font-bold leading-snug tracking-tight text-indigo-700">
              &ldquo;Performance <em className="not-italic underline decoration-indigo-300 decoration-2 underline-offset-4">is</em> experience design.&rdquo;
            </blockquote>
          </EditorialSection>

          <EditorialSection
            index="04"
            kicker="Solution"
            title="An instantly-playable bilingual web app"
          >
            <p className="mb-8 text-pretty text-lg leading-relaxed text-slate-600">
              Five exercises sharing one visual language; several modes for different motivations;
              and a Daily Momentum system — today&rsquo;s task, a weekly goal bar, a tomorrow
              preview, and a streak — forming a complete feedback loop, on a fast first paint.
            </p>
            <div className="pf-card overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="ml-2 rounded-full bg-white px-3 py-1 font-mono text-[11px] text-slate-400">
                  prefrontal-lab.com
                </span>
              </div>
              <img
                src={assets.prefrontalDashboard}
                alt="Prefrontal Lab desktop training hub"
                loading="lazy"
                className="block w-full"
              />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-5">
              <figure className="pf-card overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-slate-900 shadow-lg">
                <img src={assets.prefrontalHomeMobile} alt="Prefrontal Lab mobile home" loading="lazy" className="block w-full" />
              </figure>
              <figure className="pf-card overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-slate-900 shadow-lg">
                <img src={assets.prefrontalDailyFull} alt="Daily Challenge / Daily Momentum" loading="lazy" className="block w-full" />
              </figure>
            </div>
          </EditorialSection>

          <EditorialSection
            index="05"
            kicker="Impact"
            title="Reach measured by Cloudflare, depth by the product itself"
          >
            <p className="mb-7 text-pretty text-lg leading-relaxed text-slate-600">
              Cloudflare measured how many people arrived; the product&rsquo;s own event analytics
              measured what they did once they started playing.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Reach &middot; Cloudflare 30-day
                </p>
                <p className="mt-4 text-5xl font-extrabold tracking-tight text-indigo-600">
                  <CountUp to={3.58} decimals={2} />
                  <span className="text-2xl text-slate-400">k</span>
                </p>
                <p className="mt-3 text-sm text-slate-600">unique visitors, with 184 in a recent 24-hour snapshot</p>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Depth &middot; completion
                </p>
                <p className="mt-4 text-5xl font-extrabold tracking-tight text-emerald-600">
                  <CountUp to={65.6} decimals={1} />
                  <span className="text-2xl text-slate-400">%</span>
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  of started games completed, across ~84k logged interactions
                </p>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Retention &middot; multi-day return
                </p>
                <p className="mt-4 text-5xl font-extrabold tracking-tight text-indigo-600">
                  <CountUp to={29.5} decimals={1} />
                  <span className="text-2xl text-slate-400">%</span>
                </p>
                <div className="mt-5 space-y-3.5">
                  <ImpactBar label="Returned on ≥2 days" value="29.5%" pct="29.5%" tone="indigo" />
                  <ImpactBar label="Active on ≥3 days" value="15.2%" pct="15.2%" tone="indigo-soft" />
                </div>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Audience &middot; drove the mobile-first call
                </p>
                <div className="mt-5 space-y-3.5">
                  <ImpactBar label="Mobile" value="75%" pct="75%" tone="green" />
                  <ImpactBar label="Chinese / English" value="84 / 16" pct="84%" tone="indigo" />
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  The bilingual investment, validated by real English-speaking users.
                </p>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Game popularity &mdash; an even spread validated the &ldquo;breadth&rdquo; strategy
                </p>
                <div className="mt-5 space-y-3">
                  {games.map((g) => (
                    <div key={g.name} className="grid grid-cols-[8rem_1fr_2.5rem] items-center gap-4">
                      <div className="text-sm">
                        <span className="font-medium text-slate-900">{g.name}</span>
                        <span className="block text-xs text-slate-400">{g.note}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`pf-barfill h-full rounded-full ${g.tone === "green" ? "bg-emerald-600" : "bg-indigo-600/90"}`}
                          style={{ "--w": g.pct }}
                        />
                      </div>
                      <span className="text-right font-mono text-sm text-slate-500">{g.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Performance &mdash; Vite migration
                </p>
                <p className="mt-3 text-4xl font-extrabold tracking-tight text-indigo-600">
                  995<span className="text-xl text-slate-400">KB</span> &rarr; 421
                  <span className="text-xl text-slate-400">KB</span>
                  <span className="ml-4 text-2xl text-emerald-600">&minus;57%</span>
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  main JS bundle (gzip 201KB &rarr; 128KB) &mdash; noticeably faster after launch
                </p>
              </div>
              <div className="pf-card pf-reveal rounded-3xl border border-emerald-200 bg-gradient-to-br from-white to-emerald-50/70 p-7 shadow-sm sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                  Qualitative signal &mdash; the new sound system
                  <span className="ml-2 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    shipped recently
                  </span>
                </p>
                <p className="mt-4 text-pretty text-2xl font-bold leading-snug tracking-tight text-slate-900">
                  <span className="text-emerald-600">&ldquo;</span>I love the sound of the final score
                  ticking up &mdash; it feels like a real achievement.&rdquo;
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
                  A sound layer I added recently landed right away: the{" "}
                  <strong className="font-semibold text-slate-900">
                    click feedback noticeably lifted the urge to play
                  </strong>
                  , and the score-tally tick became something users brought up unprompted.
                </p>
              </div>
            </div>
          </EditorialSection>

          <EditorialSection
            index="06"
            kicker="Reflection"
            title="What building it alone taught me"
          >
            <div className="space-y-5 text-pretty text-lg leading-relaxed text-slate-600">
              <p>
                <strong className="font-semibold text-slate-900">
                  Performance is experience design.
                </strong>{" "}
                In a product where 75% of users are on mobile, a Vite migration saved retention more
                than a new feature could have.
              </p>
              <p>
                But the hardest part wasn&rsquo;t writing code. It was that{" "}
                <strong className="font-semibold text-slate-900">
                  no one tells you what to do next.
                </strong>{" "}
                No team, no design critique; every call was mine. My answer was to make data my
                feedback partner — I built the retention pipeline early so real behavior could answer
                the questions I couldn&rsquo;t answer alone.
              </p>
            </div>
            <blockquote className="mt-8 text-pretty rounded-3xl border border-indigo-100 bg-indigo-50/70 px-7 py-6 text-2xl font-bold leading-snug tracking-tight text-indigo-700">
              &ldquo;When you don&rsquo;t have a review meeting, the data is your review meeting.&rdquo;
            </blockquote>
          </EditorialSection>
        </div>
      </main>
      <Footer />
    </>
  );
}

function CaseStudyPage({ study }) {
  if (study.storyLayout === "editorial") {
    return <PrefrontalCaseStudyPage study={study} />;
  }
  if (study.storyLayout === "timeline") {
    return <CaseStudyShowcasePage study={study} />;
  }

  const hasInlineVisuals = study.sections.some((section) => section.visuals);

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 case-study-surface">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
            <div>
              <a
                href="/#projects"
                className="text-sm font-semibold text-slate-500 transition hover:text-slate-950"
              >
                &larr; Back to projects
              </a>
              <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                {study.eyebrow}
              </p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                {study.title}
              </h1>
              <p className="mt-6 text-xl leading-9 text-slate-600">
                {study.summary}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-[16/10]">
                {study.heroImage ? (
                  <ProjectCoverImage
                    src={study.heroImage}
                    alt={`${study.title} project overview`}
                    loading="eager"
                  />
                ) : (
                  <ProjectVisual type={study.heroVisual} />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid gap-4 md:grid-cols-4">
            {Object.entries(study.facts).map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl space-y-8 px-5 pb-20 sm:px-8 lg:pb-28">
          <PrototypeLinks links={study.prototypeLinks} />
          {study.sections.map((section) => (
            <ContentBlock
              key={section.title}
              title={section.title}
              visuals={section.visuals}
            >
              <div className="space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="list-disc space-y-3 pl-5">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </ContentBlock>
          ))}
          {!hasInlineVisuals ? <CaseStudyGallery groups={study.imageGroups} /> : null}
        </section>
      </main>
      <Footer />
    </>
  );
}

function FeaturedProjects() {
  const [prefrontalProject, acupunctureProject, watcProject] = projects;

  return (
    <section id="projects" className="selected-cases-section scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="selected-cases-header">
          <div>
            <p>Selected Work</p>
            <h2>Live product and website work</h2>
            <span className="selected-cases-divider" aria-hidden="true" />
          </div>
          <span>
            Interaction design, information clarity, and user feedback shaped
            these shipped or real-world experiences.
          </span>
        </div>

        <div className="project-detail-grid grid gap-6 md:grid-cols-2">
          <ProjectCard project={prefrontalProject} />
          <ProjectCard project={acupunctureProject} />
          <ProjectCard project={watcProject} />
        </div>

        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="selected-cases-header earlier-explorations-header">
            <div>
              <p>Earlier UX Explorations</p>
              <h2>
              Earlier explorations in research, interaction, and visual systems
              </h2>
              <span className="selected-cases-divider" aria-hidden="true" />
            </div>
            <span>
              Supporting work that shows the design foundation behind how I
              structure and build customer-facing interfaces.
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {explorationProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const playgroundProjects = [
  {
    title: "Splatoon 3 Design System",
    tag: "Game UI / Design System / Front-end",
    description:
      "A fan-study design system that captures Splatoon's ink-splat visual language — self-authored SVG assets, a 14-section component styleguide, and custom ink-pour interactions, built end to end in HTML and CSS.",
    coverImage: assets.splatoonCover,
    meta: ["Self-authored SVG", "14-section styleguide", "Custom interactions", "Live demo"],
    liveUrl: "https://boxsbraindump.github.io/splatoon-design-system/index-en.html",
  },
];

function Playground() {
  return (
    <section id="playground" className="selected-cases-section scroll-mt-24 border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="selected-cases-header">
          <div>
            <p>Playground</p>
            <h2>Things I build for fun</h2>
            <span className="selected-cases-divider" aria-hidden="true" />
          </div>
          <span>
            Self-initiated experiments where I explore visual systems, game UI, and
            front-end craft.
          </span>
        </div>
        <div className="mt-10 mx-auto grid max-w-3xl gap-6">
          {playgroundProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            About
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            I bridge product design and front-end development to turn ideas into
            working digital products.
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-8 text-slate-600">
            <p>
              My design background helps me make strong decisions about
              hierarchy, interaction, and usability. My front-end work carries
              those decisions into responsive, accessible interfaces that can
              be tested by real users instead of stopping at a mockup.
            </p>
            <p>
              I use React, JavaScript, modern CSS, Vite, Cloudflare, Codex, and
              Gemini to build, deploy, and iterate products. Prefrontal Lab is
              the clearest example: I took it from concept and UX through
              implementation, launch, analytics, and feedback-driven updates.
            </p>
          </div>
        </div>
        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-950">
            Front-end &amp; product skills
          </h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {explorations.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-950">
              Portfolio signals
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {personalSignals.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100/80 px-6 py-14 text-center shadow-sm sm:px-10">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Let&apos;s connect
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            I am open to Front-End Developer and hybrid Product Designer / Front-End
            Developer opportunities focused on responsive, customer-facing
            products and thoughtful interaction systems.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="mailto:boxcec1ly@gmail.com">Email Me</Button>
            <Button href="/resume.pdf" variant="secondary" external>
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-8 text-sm text-slate-500 sm:px-8">
        <p>&copy; 2026 Ziyu He</p>
        <a href="/#top" className="font-medium text-slate-700 transition hover:text-slate-950">
          Back to top
        </a>
      </div>
    </footer>
  );
}

function App() {
  const activeStudy = caseStudies.find(
    (study) => study.path === window.location.pathname,
  );

  useEffect(() => {
    if (isPlainHomePage()) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    }
  }, []);

  useEffect(() => {
    if (window.location.pathname !== "/") return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return undefined;

    const cleanups = [];
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const on = (node, event, handler) => {
      node.addEventListener(event, handler);
      cleanups.push(() => node.removeEventListener(event, handler));
    };

    const hero = document.querySelector(".pointer-reactive-hero");
    const resetHero = () => {
      if (!hero) return;
      hero.style.setProperty("--hero-shift-x", "0px");
      hero.style.setProperty("--hero-shift-y", "0px");
    };
    if (hero) {
      let heroFrame;
      on(hero, "pointermove", (event) => {
        cancelAnimationFrame(heroFrame);
        heroFrame = requestAnimationFrame(() => {
          const rect = hero.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          hero.style.setProperty("--hero-shift-x", `${x * 12}px`);
          hero.style.setProperty("--hero-shift-y", `${y * 9}px`);
        });
      });
      on(hero, "pointerleave", () => {
        cancelAnimationFrame(heroFrame);
        resetHero();
      });
      cleanups.push(() => cancelAnimationFrame(heroFrame));
    }

    let activeCard;
    const resetCard = (card) => {
      if (!card) return;
      card.dataset.pointerActive = "false";
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--media-x", "0px");
      card.style.setProperty("--media-y", "0px");
    };
    document.querySelectorAll(".pointer-tilt-card").forEach((card) => {
      let cardFrame;
      on(card, "pointermove", (event) => {
        if (activeCard && activeCard !== card) resetCard(activeCard);
        activeCard = card;
        cancelAnimationFrame(cardFrame);
        cardFrame = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.dataset.pointerActive = "true";
          card.style.setProperty("--tilt-x", `${y * -3}deg`);
          card.style.setProperty("--tilt-y", `${x * 3}deg`);
          card.style.setProperty("--media-x", `${x * -7}px`);
          card.style.setProperty("--media-y", `${y * -7}px`);
        });
      });
      on(card, "pointerleave", () => {
        cancelAnimationFrame(cardFrame);
        resetCard(card);
        if (activeCard === card) activeCard = undefined;
      });
      cleanups.push(() => cancelAnimationFrame(cardFrame));
    });

    let activeButton;
    const resetButton = (button) => {
      if (!button) return;
      button.style.setProperty("--magnetic-x", "0px");
      button.style.setProperty("--magnetic-y", "0px");
    };
    document.querySelectorAll(".magnetic-cta").forEach((button) => {
      let buttonFrame;
      on(button, "pointermove", (event) => {
        if (activeButton && activeButton !== button) resetButton(activeButton);
        activeButton = button;
        cancelAnimationFrame(buttonFrame);
        buttonFrame = requestAnimationFrame(() => {
          const rect = button.getBoundingClientRect();
          const x = clamp((event.clientX - (rect.left + rect.width / 2)) * 0.1, -4, 4);
          const y = clamp((event.clientY - (rect.top + rect.height / 2)) * 0.1, -4, 4);
          button.style.setProperty("--magnetic-x", `${x}px`);
          button.style.setProperty("--magnetic-y", `${y}px`);
        });
      });
      on(button, "pointerleave", () => {
        cancelAnimationFrame(buttonFrame);
        resetButton(button);
        if (activeButton === button) activeButton = undefined;
      });
      cleanups.push(() => cancelAnimationFrame(buttonFrame));
    });

    on(document, "pointermove", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (hero && target && !hero.contains(target)) resetHero();
      if (activeCard && target && !activeCard.contains(target)) {
        resetCard(activeCard);
        activeCard = undefined;
      }
      if (activeButton && target && !activeButton.contains(target)) {
        resetButton(activeButton);
        activeButton = undefined;
      }
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  if (activeStudy) {
    return <CaseStudyPage study={activeStudy} />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProofStrip />
        <FeaturedProjects />
        <Playground />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
