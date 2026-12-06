/*
 * content.js — everything you are likely to edit lives here.
 *
 * Rules the page follows:
 *  - An empty string ("") hides the thing it belongs to (a button, a link, an image).
 *  - Links must start with https:// . Images and the résumé can also be files in
 *    this folder, e.g. "images/explorer.png" or "Laura-Pineda-Resume.pdf".
 *  - Keep text in plain English sentences; no HTML needed.
 */

window.SITE_CONTENT = {
  /* ------------------------------------------------------------------ */
  /* Links                                                              */
  /* ------------------------------------------------------------------ */
  /* Portrait for the home section. Put the photo in an images/ folder,
     e.g. "images/laura.jpg". Empty = typographic home section, no photo. */
  portrait: { src: "images/laura.jpg", alt: "Portrait of Laura Pineda Ballesteros" },

  links: {
    // Shown as an "Email me" button in Contact. Empty = no button.
    email: "laurapinedaballesteros@gmail.com",
    linkedin: "https://www.linkedin.com/in/laura-pineda-ball",
    github: "https://github.com/lauraxpb",
    instagram: "https://www.instagram.com/pinedalauuu",
    tiktok: "https://www.tiktok.com/@pinedalauuu",
    // Public résumé (no phone number). File in this folder. Empty = no button.
    resume: "Laura-Pineda-Ballesteros-CV.pdf"
  },

  /* ------------------------------------------------------------------ */
  /* Metrics (used inside sentences on the page)                         */
  /* ------------------------------------------------------------------ */
  metrics: {
    followers: "130,000+",
    processingTimeReduction: "70%"
  },

  /* ------------------------------------------------------------------ */
  /* Projects                                                           */
  /* The first project with featured: true becomes the large block.     */
  /* Any other project appears in a "More projects" list below it.      */
  /* To add one, copy the template at the bottom of this file into the  */
  /* array and fill it in. Only publish projects that are real.         */
  /* ------------------------------------------------------------------ */
  projects: [
    {
      featured: true,
      title: "Industry Insight Explorer",
      tagline: "Ask a question, get the industry it belongs to, then the articles behind it.",
      context:
        "I built this on my own initiative while preparing for my Industry Insights interviews at MongoDB.",
      description: [
        "A Python and FastAPI backend that uses embeddings and MongoDB Atlas Vector Search to match a question with an industry.",
        "If the vector query fails, the service falls back to text search, so a question still gets an answer.",
        "Other endpoints retrieve articles by industry and generate summaries of them."
      ],
      stack: ["Python", "FastAPI", "Embeddings", "MongoDB Atlas Vector Search"],
      // No screenshot on purpose: the architecture sketch is shown instead.
      // Repository link. Empty = the "View the code" button stays hidden.
      repoUrl: "https://github.com/lauraxpb/industry-insight-explorer",
      // Static, illustrative walkthrough. It makes no requests.
      walkthrough: {
        note: "Illustrative example. This shows how a query moves through the system; it is not real output.",
        exampleQuestion: "How are retailers using AI to personalise online shopping?",
        exampleIndustry: "Retail",
        steps: [
          {
            label: "Question",
            title: "A question comes in",
            body: "The question is turned into an embedding, a vector that captures what it is about."
          },
          {
            label: "Industry match",
            title: "Atlas Vector Search finds the industry",
            body: "The vector is compared against industries with MongoDB Atlas Vector Search. If that query fails, a text search takes over."
          },
          {
            label: "Articles",
            title: "Articles for that industry",
            body: "A separate endpoint retrieves articles for the matched industry, and another one generates a summary."
          }
        ]
      }
    }

    /* Template for another project — copy everything between { and },
       paste it above (after the closing brace of the previous project,
       separated by a comma) and fill it in:

    ,{
      featured: false,
      title: "Project name",
      tagline: "One sentence on what it does.",
      context: "",
      description: ["What you built.", "How it works."],
      stack: ["Python"],
      screenshot: { src: "images/project.png", alt: "What the screenshot shows" },
      repoUrl: "https://github.com/lauraxpb/project"
    }
    */
  ],

  /* ------------------------------------------------------------------ */
  /* Experience (most recent first)                                     */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      org: "El Corte Inglés",
      role: "Product Owner Intern, E-commerce",
      dates: "Sep 2026 – Dec 2026",
      body: "I translated user needs into product specifications and worked with Engineering, UX and Business to prioritise features and resolve product issues."
    },
    {
      org: "Universidad Politécnica de Madrid",
      role: "Research collaboration grant",
      dates: "Nov 2024 – Dec 2024",
      // {processingTimeReduction} is replaced by the value in metrics.
      body: "I used Python and SQL to automate data workflows for a startup accelerator, cutting manual processing time by {processingTimeReduction}. I also wrote scripts to organise data in Excel."
    }
  ],

  education: {
    org: "Universidad Rey Juan Carlos",
    degree: "Dual Degree in Software Engineering and Mathematics",
    dates: "2022 – Present"
  },

  /* ------------------------------------------------------------------ */
  /* Videos                                                             */
  /* Up to three are shown. A video appears only when it has all four:  */
  /* thumbnail, title, learn and url, AND the thumbnail file exists.    */
  /* Save each cover in images/ with exactly the name written below and */
  /* it appears automatically; until then that card stays hidden.       */
  /* ------------------------------------------------------------------ */
  videos: {
    intro:
      "I make videos about programming, mathematics, and technology for an audience of {followers} followers across TikTok and Instagram.",
        items: [
      {
        thumbnail: "images/video-databases.jpg",
        thumbnailAlt: "Laura with the title “Bases de datos (relacionales) de fútbol” and the 2026 FIFA World Cup logo",
        title: "Relational databases, World Cup edition",
        learn: "How relational databases work, explained with the 2026 FIFA World Cup.",
        url: "https://www.instagram.com/reel/DbQ2dfzNNCx/"
      },
      {
        thumbnail: "images/video-decimals.jpg",
        thumbnailAlt: "Laura with the question “0.1 + 0.2 = 0.3?” on screen",
        title: "Does 0.1 + 0.2 equal 0.3?",
        learn: "How a computer stores decimal numbers in memory, and why 0.1 + 0.2 is not exactly 0.3.",
        url: "https://www.instagram.com/reel/DXzZJzQNC1f/"
      },
      {
        thumbnail: "images/video-oop.jpg",
        thumbnailAlt: "Laura with the title “Explicando POO con la Isla de las Tentaciones”",
        title: "OOP, reality-show style",
        learn: "The core ideas of object-oriented programming, explained through Temptation Island.",
        url: "https://vm.tiktok.com/ZN8QJA6vu/"
      }
    ]
  }
};
