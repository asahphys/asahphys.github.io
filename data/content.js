window.SITE = {
  url: "https://asahphys.github.io",
  photo: "assets/img/portrait.jpg",

  // Warm welcome (left side of page 1)
  welcome: "Welcome",
  intro: "Thank you for visiting. Here is a structured overview of my journey across leadership, analytics, and impact.",

  // Leadership & experience: same names and order as LinkedIn (newest first).
  // One organisation with several "roles" is shown as a single card with its roles nested inside.
  // color / colorDark = colour of the timeline dot (the organisation's brand colour) in light / dark mode.
  leadership: [
    { org: "Hanyang University", color: "#0E4A84", colorDark: "#5B9FE0", roles: [
      { title: "Winter School (HIWS)", type: "Part-time", date: "Dec 2026 – Present", duration: "1 mo", location: "Seoul, South Korea", skill: "Korean and Entrepreneurship" }
    ] },
    { org: "Amazon Web Services (AWS)", color: "#232F3E", colorDark: "#F2F4F7", span: "8 mos", roles: [
      { title: "Future AWS Agentic AI Business Professional", type: "Apprenticeship", date: "Jul 2026 – Nov 2026", duration: "5 mos", location: "Seattle, Washington, United States" },
      { title: "AWS AI Academy", type: "Apprenticeship", date: "Apr 2026 – Sep 2026", duration: "6 mos", location: "Jakarta, Indonesia", note: "AWS x Dicoding" },
      { title: "AWS AI & ML Scholar", type: "Part-time", date: "Apr 2026 – Jun 2026", duration: "3 mos", location: "Seattle, Washington, United States" }
    ] },
    { org: "Matsuo-Iwasawa Lab U-Tokyo", color: "#00A0E9", colorDark: "#4CC8FF", roles: [
      { title: "Data Science Summer Intern", type: "Part-time", date: "Apr 2026 – Aug 2026", duration: "5 mos", location: "Tokyo, Japan", skill: "Data Science" }
    ] },
    { org: "Hanyang University", color: "#0E4A84", colorDark: "#5B9FE0", roles: [
      { title: "Summer School (HISS)", type: "Part-time", date: "Jun 2026 – Jul 2026", duration: "2 mos", location: "Seoul, South Korea", skill: "Microeconomics" }
    ] },
    { org: "McKinsey & Company", color: "#2251FF", colorDark: "#7F9BFF", roles: [
      { title: "McKinsey Forward Program", type: "Part-time", date: "Mar 2026 – Jun 2026", duration: "4 mos", location: "Jakarta, Indonesia", skill: "Problem Solving" }
    ] },
    { org: "Ashoka", color: "#2F5FA7", colorDark: "#79A9F0", roles: [
      { title: "Ashoka x Boehringer Ingelheim - Social Intrapreneurship", type: "Seasonal", date: "Apr 2026 – May 2026", duration: "2 mos", location: "Arlington, Virginia, United States", skill: "Social Entrepreneurship" }
    ] }
  ],
  // Projects: "icon" picks the animated icon: heart, train, loan, care, mining or spark (a bar chart).
  projects: [
    { title: "Daily Ridership Forecasting for Jakarta Public Transit (Transjakarta, MRT, KRL, LRT)", icon: "train", type: "SK5004 Machine Learning · ITB · 2026", text: "Built to help Jakarta's transit operators anticipate how many people will ride each day, so they can plan fleets, staff and schedules ahead of demand. The goal: less crowding and smoother trips for millions of commuters, especially around peak moments like Idulfitri.", tech: ["Python", "Time series"], link: "" },
    { title: "Heart Disease Risk Classification", icon: "heart", type: "AI & Machine Learning · ITB · 2026", text: "Created to help doctors spot patients at higher risk of heart disease earlier, so screening and preventive care can reach the people who need it most. Earlier warning means earlier treatment, and a better chance of preventing serious heart events.", tech: ["Python", "scikit-learn"], link: "" },
    { title: "MTA New York: Post-COVID Strategic Transit Audit", icon: "train", text: "Started from a simple question: did New York's post-COVID transit recovery go as planned? The audit gives decision-makers a clear view of where ridership fell short and where it surprised, so budgets and investment can follow what riders actually do.", tech: [], link: "" },
    { title: "Automated Loan Eligibility Evaluation", icon: "loan", type: "AI & Machine Learning · ITB · 2026", text: "Designed to make loan decisions faster and more consistent, so applicants get an answer sooner and bank staff can focus on the cases that truly need human judgement. Fairer, quicker decisions build trust on both sides of the counter.", tech: ["Python", "scikit-learn"], link: "" },
    { title: "Win-Wins for All: Shared Value Through the BI × CowTribe Partnership", icon: "care", text: "Explores how a global company can grow its business while improving lives: bringing livestock vaccines and veterinary care to smallholder farmers in remote Ghana. Healthier animals mean steadier farmer incomes, stronger food security and lasting value for the business.", tech: [], link: "" },
    { title: "Uncovering the Key Drivers of Crop Yield", icon: "mining", text: "Aimed at helping farmers and planners understand what really drives a good harvest, so limited resources go where they matter most. The clear answer, rainfall, points to water management as the biggest lever for protecting yields.", tech: [], link: "" },
    { title: "Better Energy Storage Starts with Better Materials: A Simulation Study", icon: "spark", type: "Computational Materials · ITB · 2025", text: "Aimed at helping energy storage teams decide which materials are worth testing in the lab, by screening them on a computer first. Comparing two candidates with published research showed why early results need checking, so time and money go to the right options.", tech: ["Quantum ESPRESSO"], link: "" },
  ],

  // Photos I took myself (shown below Projects, separate from the face gallery).
  // Files go in assets/img/photos/. "caption" is optional (e.g. "ITB Ganesha campus, Bandung"); leave "" for none.
  // photoInterval = seconds each photo stays on screen before the next one slides in.
  photoSubtitle: "Some of the views I've taken with my phone",
  photoInterval: 5,
  photos: [
    { src: "assets/img/photos/01.jpg", caption: "" },
    { src: "assets/img/photos/02.jpg", caption: "" },
    { src: "assets/img/photos/03.jpg", caption: "" },
    { src: "assets/img/photos/04.jpg", caption: "" },
    { src: "assets/img/photos/05.jpg", caption: "" },
    { src: "assets/img/photos/06.jpg", caption: "" },
    { src: "assets/img/photos/07.jpg", caption: "" },
    { src: "assets/img/photos/08.jpg", caption: "" },
    { src: "assets/img/photos/09.jpg", caption: "" },
    { src: "assets/img/photos/10.jpg", caption: "" },
    { src: "assets/img/photos/11.jpg", caption: "" },
    { src: "assets/img/photos/12.jpg", caption: "" }
  ],

  // Music list (shown below Photos): add or remove lines freely
  musicSubtitle: "Some of the songs I listen to through the years",
  songs: [
    { title: "Who Says", artist: "Selena Gomez", date: "2011-03-14" },
    { title: "Queen Of Disaster", artist: "Lana Del Rey", date: "2013-05-16" },
    { title: "Birthday", artist: "Katy Perry", date: "2013-10-18" },
    { title: "I Will Never Let You Down", artist: "Rita Ora", date: "2014-03-31" },
    { title: "Shower", artist: "Becky G", date: "2014-04-23" },
    { title: "Break Free", artist: "Ariana Grande ft. Zedd", date: "2014-07-02" },
    { title: "One Last Time", artist: "Ariana Grande", date: "2014-08-22" },
    { title: "Lush Life", artist: "Zara Larsson", date: "2015-06-05" },
    { title: "Love Myself", artist: "Hailee Steinfeld", date: "2015-08" },
    { title: "Sit Still, Look Pretty", artist: "Daya", date: "2015-09-04" },
    { title: "Rock Bottom", artist: "Hailee Steinfeld", date: "2015-11" },
    { title: "Starving", artist: "Hailee Steinfeld", date: "2016-07-22" },
    { title: "Scars to Your Beautiful", artist: "Alessia Cara", date: "2016-07-26" },
    { title: "Most Girls", artist: "Hailee Steinfeld", date: "2017-04" },
    { title: "I'm the One", artist: "DJ Khaled ft. Justin Bieber, Chance the Rapper, Lil Wayne", date: "2017-04-28" },
    { title: "Let Me Go", artist: "Hailee Steinfeld", date: "2017-09" },
    { title: "Capital Letters", artist: "Hailee Steinfeld", date: "2018-01" },
    { title: "No Tears Left To Cry", artist: "Ariana Grande", date: "2018-04-20" },
    { title: "I'll Be There", artist: "Jess Glynne", date: "2018-05-04" },
    { title: "No Brainer", artist: "DJ Khaled ft. Justin Bieber, Chance the Rapper, Quavo", date: "2018-07-27" },
    { title: "Let You Love Me", artist: "Rita Ora", date: "2018-09-21" },
    { title: "Ruin My Life", artist: "Zara Larsson", date: "2018-10" },
    { title: "Back To Life", artist: "Hailee Steinfeld", date: "2018-12" },
    { title: "Bloodline", artist: "Ariana Grande", date: "2019-02-08" },
    { title: "All The Time", artist: "Zara Larsson", date: "2019-06-21" },
    { title: "10,000 Hours", artist: "Dan + Shay & Justin Bieber", date: "2019-10-04" },
    { title: "Wrong Direction", artist: "Hailee Steinfeld", date: "2020-01-01" },
    { title: "I Love You's", artist: "Hailee Steinfeld", date: "2020-03-26" },
    { title: "POPSTAR (Starring Justin Bieber)", artist: "DJ Khaled ft. Drake", date: "2020-07-17" },
    { title: "Coast", artist: "Hailee Steinfeld", date: "2022-07-29" },
    { title: "I'll Be There", artist: "Robin Schulz, Rita Ora & Tiago PZK", date: "2023-10-13" },
    { title: "Diet Pepsi", artist: "Addison Rae", date: "2024-08-09" },
    { title: "Bittersweet", artist: "Madison Beer", date: "2025-10-10" },
    { title: "The End Of The World (From “Avengers: Doomsday”)", artist: "Sienna Spiro", date: "2026-12-04" }
  ],

  // Movies list (shown below Music): the list sorts itself by "date" (oldest first), so order here does not matter
  movieSubtitle: "Some of the movies and dramas I have enjoyed",
  movies: [
    { title: "The Revenant", date: "2015-12-25", poster: "assets/img/movies/the-revenant.jpg" },
    { title: "Me Before You", date: "2016-06-03", poster: "assets/img/movies/me-before-you.jpg" },
    { title: "La La Land", date: "2016-12-09", poster: "assets/img/movies/la-la-land.jpg" },
    { title: "The Bride of Habaek", date: "2017-07-03", poster: "assets/img/movies/the-bride-of-habaek.jpg" },
    { title: "My ID is Gangnam Beauty", date: "2018-07-18", poster: "assets/img/movies/my-id-is-gangnam-beauty.jpg" },
    { title: "Mission: Impossible – Fallout", date: "2018-07-27", poster: "assets/img/movies/mission-impossible-fallout.jpg" },
    { title: "Rookie Historian Goo Hae-ryung", date: "2019-05-06", poster: "assets/img/movies/rookie-historian-goo-hae-ryung.jpg" },
    { title: "Angel's Last Mission: Love", date: "2019-07-22", poster: "assets/img/movies/angels-last-mission-love.jpg" },
    { title: "Vagabond", date: "2019-09-20", poster: "assets/img/movies/vagabond.jpg" },
    { title: "Crash Landing on You", date: "2019-12-14", poster: "assets/img/movies/crash-landing-on-you.jpg" },
    { title: "Itaewon Class", date: "2020-01-31", poster: "assets/img/movies/itaewon-class.jpg" },
    { title: "Memorist", date: "2020-04-01", poster: "assets/img/movies/memorist.jpg" },
    { title: "Start-Up", date: "2020-10-17", poster: "assets/img/movies/start-up.jpg" },
    { title: "True Beauty", date: "2020-12-09", poster: "assets/img/movies/true-beauty.jpg" },
    { title: "Mr. Queen", date: "2020-12-12", poster: "assets/img/movies/mr-queen.jpg" },
    { title: "Vincenzo", date: "2021-02-20", poster: "assets/img/movies/vincenzo.jpg" },
    { title: "Moonshine", date: "2021-12-20", poster: "assets/img/movies/moonshine.jpg" },
    { title: "Business Proposal", date: "2022-02-28", poster: "assets/img/movies/business-proposal.jpg" },
    { title: "Top Gun: Maverick", date: "2022-05-27", poster: "assets/img/movies/top-gun-maverick.jpg" },
    { title: "Mission: Impossible – Dead Reckoning Part One", date: "2023-07-12", poster: "assets/img/movies/mission-impossible-dead-reckoning.jpg" },
    { title: "Mission: Impossible – The Final Reckoning", date: "2025-05-23", poster: "assets/img/movies/mission-impossible-final-reckoning.jpg" },
    { title: "Runner", date: "2026-09-11", poster: "assets/img/movies/runner.jpg" }
  ],

  // Certifications (last section, after Movies): the list sorts itself by "date" (newest first).
  // file = the PDF in assets/certs/ (opens when clicked); image = a small preview in assets/img/certs/.
  // drive = link to a public Google Drive folder with all certificates (shows a Drive icon in the footer; leave "" to hide it).
  certSubtitle: "",
  drive: "https://drive.google.com/drive/folders/13MwjCp7Vgrb-eCO_UFEm41o8BhzhEUlW",
  certifications: [
    { title: "GCI World April 2026", issuer: "Matsuo-Iwasawa Lab, The University of Tokyo", date: "2026-08-31", file: "assets/certs/gci-world-april-2026.pdf", image: "assets/img/certs/gci-world-april-2026.jpg" },
    { title: "Artificial Intelligence Foundations: Machine Learning", issuer: "LinkedIn Learning", date: "2026-01-30", file: "assets/certs/artificial-intelligence-foundations-machine-learning.pdf", image: "assets/img/certs/artificial-intelligence-foundations-machine-learning.jpg" },
    { title: "Atlassian Agile Project Management Professional Certificate", issuer: "LinkedIn Learning", date: "2026-01-16", file: "assets/certs/atlassian-agile-project-management-professional-certificate.pdf", image: "assets/img/certs/atlassian-agile-project-management-professional-certificate.jpg" },
    { title: "Aha! Product Management Professional Certificate", issuer: "LinkedIn Learning", date: "2026-01-15", file: "assets/certs/aha-product-management-professional-certificate.pdf", image: "assets/img/certs/aha-product-management-professional-certificate.jpg" },
    { title: "Agile Project Management with Jira Cloud: 3 Advanced Topics", issuer: "LinkedIn Learning", date: "2026-01-14T14:11", file: "assets/certs/agile-project-management-with-jira-cloud-3-advanced-topics.pdf", image: "assets/img/certs/agile-project-management-with-jira-cloud-3-advanced-topics.jpg" },
    { title: "Agile Project Management with Jira Cloud: 2 Lean and Agile Processes", issuer: "LinkedIn Learning", date: "2026-01-14T12:39", file: "assets/certs/agile-project-management-with-jira-cloud-2-lean-and-agile-processes.pdf", image: "assets/img/certs/agile-project-management-with-jira-cloud-2-lean-and-agile-processes.jpg" },
    { title: "Agile Project Management with Jira Cloud: 1 Projects, Boards, and Issues", issuer: "LinkedIn Learning", date: "2026-01-14T10:38", file: "assets/certs/agile-project-management-with-jira-cloud-1-projects-boards-and-issues.pdf", image: "assets/img/certs/agile-project-management-with-jira-cloud-1-projects-boards-and-issues.jpg" },
    { title: "Advanced Data Engineering with Snowflake", issuer: "LinkedIn Learning", date: "2026-01-12", file: "assets/certs/advanced-data-engineering-with-snowflake.pdf", image: "assets/img/certs/advanced-data-engineering-with-snowflake.jpg" },
    { title: "Becoming a Manager Professional Certificate", issuer: "LinkedIn Learning", date: "2026-01-11", file: "assets/certs/becoming-a-manager-professional-certificate-by-linkedin-learning.pdf", image: "assets/img/certs/becoming-a-manager-professional-certificate-by-linkedin-learning.jpg" },
    { title: "Agentic AI for Business Analysis", issuer: "LinkedIn Learning", date: "2026-01-08", file: "assets/certs/agentic-ai-for-business-analysis.pdf", image: "assets/img/certs/agentic-ai-for-business-analysis.jpg" }
  ],

  // Instagram-style photos: put files in assets/img/gallery/ and list them here.
  // galleryInterval = seconds each profile photo stays before the next one slides in (0 = no auto-play).
  galleryInterval: 7,
  gallery: [
    { src: "assets/img/gallery/05.jpg" }
  ]
};
