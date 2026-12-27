/* Project Idea Generator — Student Career Guidance Portal */

const SKILL_OPTIONS = [
  "HTML/CSS/JS",
  "React",
  "Python",
  "SQL",
  "Node.js",
  "Java",
  "Flutter",
  "Machine Learning",
  "Data Viz",
  "Arduino/ESP32",
  "Firebase",
  "REST APIs"
];

const DURATION_LABELS = {
  Weekend: "Weekend (1–3 days)",
  Short: "1–2 Weeks",
  Medium: "1 Month",
  Capstone: "Semester / Capstone"
};

const DIFFICULTY_RANK = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3
};

const CURATED_IDEAS = [
  {
    id: "study-planner",
    title: "Smart Study Planner & Pomodoro Tracker",
    domain: "Web Development",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Weekend",
    skills: ["HTML/CSS/JS"],
    summary: "Help students break exam syllabi into daily time-boxed study sessions with automatic streak tracking.",
    features: [
      "Add subjects, exam dates, and weighted topic checklists",
      "Built-in Pomodoro timer with audio notification",
      "LocalStorage persistence so schedules survive refreshes",
      "Daily progress bar and completed-session history"
    ],
    roadmap: [
      "Design wireframe for subject list, timer card, and progress panel",
      "Build responsive HTML/CSS layout with accessible controls",
      "Implement Pomodoro countdown and topic CRUD in JavaScript",
      "Add LocalStorage sync and deploy on GitHub Pages"
    ],
    stretch: [
      "Export weekly study schedule as a calendar (.ics) file",
      "Add dark mode and keyboard shortcuts for timer start/pause"
    ],
    resumeBullet: "Built a responsive Smart Study Planner with Pomodoro timer and persistent LocalStorage tracking to help students organize exam preparation."
  },
  {
    id: "campus-lost-found",
    title: "Campus Lost & Found Portal",
    domain: "Web Development",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Short",
    skills: ["HTML/CSS/JS", "Firebase", "REST APIs"],
    summary: "Replace messy WhatsApp group chats with a searchable board where students post and claim lost items.",
    features: [
      "Post lost or found items with photo, location, and category tag",
      "Instant search and filter by building, date, and status",
      "Verification question required before revealing contact info",
      "Mark items as Resolved to keep listings clean"
    ],
    roadmap: [
      "Define item data schema and status workflow (Lost, Found, Claimed)",
      "Set up Firebase Firestore and Storage for photos",
      "Build posting form, search bar, and card grid UI",
      "Add claim verification flow and test with sample campus items"
    ],
    stretch: [
      "Send email alerts when a new found item matches a lost keyword",
      "Add admin moderation panel for campus security"
    ],
    resumeBullet: "Developed a Campus Lost & Found web platform with Firebase storage, category filtering, and claim verification to streamline recovery of student belongings."
  },
  {
    id: "collab-kanban",
    title: "Mini-Project Kanban Board for Student Teams",
    domain: "Web Development",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Medium",
    skills: ["React", "Node.js", "SQL"],
    summary: "A lightweight Trello-style board built for college teams to track assignments, owners, and deadlines.",
    features: [
      "Drag-and-drop columns (To Do, In Progress, Review, Done)",
      "Assign tasks to teammates with due dates and priority badges",
      "Simple REST API backed by SQL database",
      "Activity log showing recent status changes"
    ],
    roadmap: [
      "Design relational schema for boards, columns, tasks, and users",
      "Build Express/Node.js REST API endpoints with validation",
      "Create React board UI with drag-and-drop support",
      "Add team filtering, error states, and deploy frontend + API"
    ],
    stretch: [
      "Add real-time updates with WebSockets",
      "Include GitHub commit link badges on task cards"
    ],
    resumeBullet: "Engineered a full-stack Kanban project tracker using React, Node.js, and SQL with drag-and-drop task workflows for student collaboration."
  },
  {
    id: "dev-portfolio-builder",
    title: "Markdown Developer Portfolio Generator",
    domain: "Web Development",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Short",
    skills: ["HTML/CSS/JS", "React"],
    summary: "Turn a simple form or JSON file into a downloadable, mobile-ready personal portfolio site in minutes.",
    features: [
      "Live split-screen editor with instant preview",
      "3 selectable color themes with accessible contrast",
      "Dynamic sections for skills, projects, and education",
      "One-click export of clean standalone HTML/CSS ZIP"
    ],
    roadmap: [
      "Create clean state structure for profile, projects, and theme",
      "Build form inputs linked to live preview component",
      "Implement 3 responsive CSS theme presets",
      "Add HTML export download and sample preset loader"
    ],
    stretch: [
      "Import repositories directly from public GitHub API",
      "Add custom SEO meta tag preview"
    ],
    resumeBullet: "Created an interactive portfolio generator featuring live preview, switchable accessible themes, and one-click standalone HTML export."
  },
  {
    id: "accessibility-audit-ext",
    title: "Web Accessibility Quick-Audit Dashboard",
    domain: "Web Development",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["React", "Node.js", "REST APIs"],
    summary: "Scan student websites for missing alt text, low color contrast, and heading structure issues with actionable fixes.",
    features: [
      "URL input that audits HTML structure and ARIA attributes",
      "Color contrast checker following WCAG AA ratios",
      "Prioritized issue report with code-snippet fix suggestions",
      "Exportable PDF/Markdown audit report for teams"
    ],
    roadmap: [
      "Build backend HTML fetcher and rule checker service",
      "Implement contrast ratio and semantic tag validators",
      "Design score breakdown dashboard in React",
      "Add saved audit history and printable report view"
    ],
    stretch: [
      "Browser extension mode for one-click checks",
      "Track accessibility score improvements over time"
    ],
    resumeBullet: "Built a WCAG-oriented web accessibility auditing tool that identifies contrast, semantic, and ARIA issues with prioritized remediation snippets."
  },
  {
    id: "resume-matcher",
    title: "Resume-to-Job Description Matcher",
    domain: "AI & ML",
    difficulty: "Intermediate",
    teamSize: "Solo",
    duration: "Short",
    skills: ["Python", "Machine Learning", "HTML/CSS/JS"],
    summary: "Compare a student's resume against a target job description to highlight skill gaps and keyword alignment.",
    features: [
      "Paste or upload resume text and job posting",
      "TF-IDF / cosine similarity match score calculation",
      "Clear lists of Matched Skills vs. Missing Keywords",
      "Actionable bullet-point improvement tips"
    ],
    roadmap: [
      "Preprocess text (tokenize, lowercase, remove stopwords)",
      "Compute keyword overlap and TF-IDF similarity score in Python",
      "Wrap logic in a Flask/FastAPI endpoint",
      "Build a clean web UI showing score gauge and skill tags"
    ],
    stretch: [
      "Use sentence embeddings for semantic matching",
      "Link missing skills directly to free learning resources"
    ],
    resumeBullet: "Implemented an NLP-based Resume Matcher using Python and TF-IDF cosine similarity to surface skill gaps and keyword fit against job descriptions."
  },
  {
    id: "faq-campus-chatbot",
    title: "College Handbook FAQ Assistant",
    domain: "AI & ML",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Medium",
    skills: ["Python", "Machine Learning", "REST APIs"],
    summary: "Answer repetitive student questions on exam rules, fees, scholarships, and library timings from official PDFs.",
    features: [
      "Ingest department handbooks or FAQ CSV/PDF files",
      "Retrieve top relevant passages with source citations",
      "Chat interface with quick-prompt chips for common topics",
      "Fallback message when confidence is below threshold"
    ],
    roadmap: [
      "Collect and chunk sample college FAQ documents",
      "Build vector/keyword retrieval index with Python",
      "Expose chat API returning answer + source snippet",
      "Design chat UI and verify answers against 30 test queries"
    ],
    stretch: [
      "Support Tamil/English bilingual FAQ queries",
      "Add feedback thumbs-up/down logging to improve accuracy"
    ],
    resumeBullet: "Designed a document-grounded campus FAQ assistant with citation-backed retrieval and confidence thresholds to reduce repetitive helpdesk queries."
  },
  {
    id: "fake-news-detector",
    title: "Headline Credibility Classifier",
    domain: "AI & ML",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Short",
    skills: ["Python", "Machine Learning"],
    summary: "Train an interpretable text classifier that flags suspicious news headlines and explains which words influenced the score.",
    features: [
      "Baseline Logistic Regression & Naive Bayes comparison",
      "Confusion matrix, precision, and recall evaluation report",
      "Simple input box to test custom headlines",
      "Top indicator words displayed alongside each prediction"
    ],
    roadmap: [
      "Download and clean a public labeled news dataset",
      "Split train/test sets and extract TF-IDF n-grams",
      "Train and compare 2 classical ML classifiers",
      "Build a lightweight Gradio/Streamlit or HTML demo"
    ],
    stretch: [
      "Include cross-dataset robustness testing",
      "Highlight clickbait phrasing patterns separately"
    ],
    resumeBullet: "Trained and evaluated NLP headline classifiers in Python/scikit-learn with feature-importance explanations for transparent credibility scoring."
  },
  {
    id: "sign-language-app",
    title: "Real-Time Hand Gesture to Text Tutor",
    domain: "AI & ML",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["Python", "Machine Learning", "HTML/CSS/JS"],
    summary: "Use webcam landmark tracking to recognize basic sign-language alphabet gestures and give learners instant feedback.",
    features: [
      "Webcam hand-landmark detection pipeline",
      "Classify 15–26 alphabet or greeting signs",
      "Guided practice quiz mode with accuracy score",
      "Text-to-speech button to read spelled words aloud"
    ],
    roadmap: [
      "Extract 21 hand landmarks per frame using MediaPipe",
      "Collect balanced training samples across lighting conditions",
      "Train lightweight classifier and evaluate per-class accuracy",
      "Build interactive practice interface with live skeleton overlay"
    ],
    stretch: [
      "Add word-level gesture buffering",
      "Run inference fully client-side in the browser"
    ],
    resumeBullet: "Developed a real-time sign-language practice tool using hand-landmark extraction and supervised classification with live webcam feedback."
  },
  {
    id: "attendance-anomaly",
    title: "Student Performance Early-Warning Dashboard",
    domain: "Data Science",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Medium",
    skills: ["Python", "SQL", "Data Viz"],
    summary: "Analyze anonymized attendance and internal marks to help mentors proactively support students at risk of falling behind.",
    features: [
      "CSV/SQL import for attendance and assessment scores",
      "Risk-tier segmentation based on transparent rules or clustering",
      "Interactive cohort charts comparing subjects and weeks",
      "Actionable mentor follow-up list"
    ],
    roadmap: [
      "Generate or source an anonymized student dataset",
      "Clean missing values and engineer trend features in Python",
      "Build SQL summary views for department/subject metrics",
      "Create interactive dashboard charts and risk explanations"
    ],
    stretch: [
      "Add what-if target score calculator for students",
      "Schedule weekly summary email exports"
    ],
    resumeBullet: "Created an anonymized academic early-warning dashboard using Python, SQL, and interactive visualizations to identify declining attendance and grade trends."
  },
  {
    id: "expense-insights",
    title: "Hostel & Student Budget Analyzer",
    domain: "Data Science",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Weekend",
    skills: ["Python", "Data Viz", "SQL"],
    summary: "Upload monthly expense CSVs to visualize spending by category (food, travel, books) and forecast month-end balance.",
    features: [
      "Auto-categorize transactions with keyword rules",
      "Monthly category pie/bar charts and daily trend line",
      "Overspending alert when a category crosses 80% of budget",
      "Simple savings goal tracker"
    ],
    roadmap: [
      "Design clean CSV format and sample 3-month dataset",
      "Write Python script to parse, categorize, and summarize expenses",
      "Render interactive charts and budget alerts",
      "Add exportable monthly summary report"
    ],
    stretch: [
      "Support UPI SMS paste parsing for quick entry",
      "Compare spending averages across semesters"
    ],
    resumeBullet: "Built a personal student budget analyzer that categorizes CSV expense logs, visualizes monthly trends, and flags overspending categories."
  },
  {
    id: "transit-delay-viz",
    title: "City Bus & Train Delay Pattern Explorer",
    domain: "Data Science",
    difficulty: "Intermediate",
    teamSize: "Solo",
    duration: "Medium",
    skills: ["Python", "Data Viz", "SQL"],
    summary: "Explore public transit delay data by route, hour, and weather to recommend more reliable commute windows.",
    features: [
      "Heatmap of average delays by day of week and hour",
      "Route comparison view showing on-time percentage",
      "Filter by peak vs. off-peak commute hours",
      "Summary insights highlighting top bottleneck stops"
    ],
    roadmap: [
      "Acquire open transit timetable/delay dataset",
      "Clean timestamps and compute delay durations in SQL/Python",
      "Build interactive route and heatmap visualizations",
      "Publish written findings and best-time-to-travel guide"
    ],
    stretch: [
      "Predict expected delay range for a selected route/time",
      "Add downloadable route reliability cards"
    ],
    resumeBullet: "Analyzed public transit datasets using SQL and Python visualizations to uncover peak-hour bottlenecks and improve commuter route planning."
  },
  {
    id: "placement-insights",
    title: "Campus Placement Trends & Skill Demand Explorer",
    domain: "Data Science",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["Python", "SQL", "Data Viz", "Machine Learning"],
    summary: "Analyze multi-year placement statistics and job postings to reveal which technical skills correlate with top hiring roles.",
    features: [
      "Interactive role-vs-skill demand matrix",
      "Year-over-year hiring sector and package distribution charts",
      "NLP extraction of top tools from scraped/sample job descriptions",
      "Personalized skill-gap checklist per target role"
    ],
    roadmap: [
      "Compile historical anonymized placement records and job JDs",
      "Normalize role titles and extract skill entities",
      "Store processed tables in SQL and build analytics API",
      "Develop interactive explorer for students and placement cells"
    ],
    stretch: [
      "Compare regional vs. remote role trends",
      "Integrate directly with Dream Job & Skills Required module"
    ],
    resumeBullet: "Led a campus placement analytics project combining SQL modeling and NLP skill extraction to map hiring demand across engineering roles."
  },
  {
    id: "habit-streak-mobile",
    title: "Minimal Habit & Revision Streak App",
    domain: "Mobile App",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Short",
    skills: ["Flutter", "Firebase"],
    summary: "A distraction-free mobile app for tracking daily coding practice, reading, or interview prep streaks.",
    features: [
      "Create custom daily habits with icon and reminder time",
      "One-tap check-in with streak counter and heat-map calendar",
      "Local or Firebase cloud sync",
      "Weekly consistency summary card"
    ],
    roadmap: [
      "Sketch 3 core screens: Today, Calendar, Add Habit",
      "Build reusable Flutter widgets and state management",
      "Add local persistence and reminder notifications",
      "Test on Android emulator and polish empty states"
    ],
    stretch: [
      "Home-screen widget for quick check-ins",
      "Shareable weekly streak image card"
    ],
    resumeBullet: "Built a cross-platform Flutter habit tracker with daily reminders, streak analytics, and calendar heatmaps for consistent student study routines."
  },
  {
    id: "split-bill-roommates",
    title: "Hostel Bill Splitter & Chore Rotator",
    domain: "Mobile App",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Medium",
    skills: ["Flutter", "Firebase"],
    summary: "Help hostel roommates split groceries, electricity bills, and weekly cleaning chores fairly without awkward reminders.",
    features: [
      "Group creation with invite code",
      "Equal or custom percentage expense splitting",
      "Automatic 'Who owes whom' debt-simplification calculator",
      "Rotating weekly chore schedule with completion toggles"
    ],
    roadmap: [
      "Model groups, expenses, balances, and chores in Firestore",
      "Implement greedy debt-simplification algorithm",
      "Build mobile screens for adding bills and viewing balances",
      "Add push reminders and settle-up confirmation"
    ],
    stretch: [
      "Scan grocery receipt photos to prefill amounts",
      "Export monthly settlement ledger as PDF"
    ],
    resumeBullet: "Developed a Flutter + Firebase roommate app featuring automated debt simplification, shared ledgers, and rotating chore assignments."
  },
  {
    id: "offline-first-notes",
    title: "Offline-First Lecture Flashcards App",
    domain: "Mobile App",
    difficulty: "Advanced",
    teamSize: "Duo",
    duration: "Capstone",
    skills: ["Flutter", "SQL", "Firebase"],
    summary: "Create, review, and sync spaced-repetition flashcards that work reliably even in low-signal college classrooms.",
    features: [
      "Spaced-repetition (SM-2) review scheduler",
      "Offline SQLite database with background cloud sync",
      "Organize decks by semester and subject tag",
      "Import/export decks as CSV or JSON"
    ],
    roadmap: [
      "Implement SM-2 scheduling logic with unit tests",
      "Build local SQLite storage layer and conflict-safe sync",
      "Design flip-card review UI with swipe gestures",
      "Add retention stats chart and deck sharing"
    ],
    stretch: [
      "Auto-generate draft flashcards from pasted lecture notes",
      "Voice-readout mode for hands-free revision"
    ],
    resumeBullet: "Architected an offline-first Flutter flashcard app using SQLite and SM-2 spaced repetition with background Firebase synchronization."
  },
  {
    id: "password-strength-lab",
    title: "Password Strength & Breach-Hygiene Checker",
    domain: "Cybersecurity",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Weekend",
    skills: ["HTML/CSS/JS"],
    summary: "Teach students why weak passwords fail with live entropy scoring, crack-time estimates, and safe passphrase generation.",
    features: [
      "Real-time entropy and pattern check (dictionary, repeats, sequences)",
      "Visual strength meter with specific improvement tips",
      "Memorable Diceware-style passphrase generator",
      "100% client-side — passwords never leave the browser"
    ],
    roadmap: [
      "Write entropy and common-pattern scoring functions",
      "Build interactive password tester UI with show/hide toggle",
      "Add customizable passphrase generator with copy button",
      "Add short security checklist explaining 2FA and managers"
    ],
    stretch: [
      "Optional k-anonymity SHA-1 prefix check education demo",
      "Dark mode and high-contrast accessibility audit"
    ],
    resumeBullet: "Created a client-side password hygiene tool computing entropy scores, crack-time estimates, and Diceware passphrases with zero server transmission."
  },
  {
    id: "phishing-url-inspector",
    title: "Phishing URL & Email Risk Inspector",
    domain: "Cybersecurity",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Short",
    skills: ["Python", "HTML/CSS/JS", "REST APIs"],
    summary: "Analyze suspicious internship or scholarship links for lookalike domains, excessive subdomains, and urgency cues.",
    features: [
      "Heuristic URL analyzer (punycode, IP hosts, suspicious TLDs)",
      "Highlight urgency or credential-harvesting phrases in emails",
      "Clear Low / Medium / High risk breakdown with explanations",
      "Interactive quiz mode with 10 real-world scam examples"
    ],
    roadmap: [
      "Compile list of safe URL structure heuristics and test cases",
      "Implement Python/JS parser returning itemized risk reasons",
      "Build dashboard card showing score and highlighted flags",
      "Add practice quiz module to train fellow students"
    ],
    stretch: [
      "Flag misspelled popular brands via edit distance",
      "Browser extension tooltip on link hover"
    ],
    resumeBullet: "Built a heuristic phishing link and email inspector that detects lookalike domains and social-engineering cues with explainable risk scoring."
  },
  {
    id: "log-anomaly-monitor",
    title: "Mini SOC Log Analyzer & Alert Dashboard",
    domain: "Cybersecurity",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["Python", "SQL", "Data Viz"],
    summary: "Ingest simulated server auth logs to detect brute-force spikes, unusual login hours, and port-scan patterns.",
    features: [
      "Parser for Apache/SSH-style log files stored in SQL",
      "Configurable detection rules (failed logins/min, geo/time spikes)",
      "Timeline chart and alert severity triage table",
      "Incident summary export in Markdown"
    ],
    roadmap: [
      "Generate labeled synthetic auth logs with normal and attack traffic",
      "Build Python ingestion pipeline and SQL index tables",
      "Implement rule-based anomaly detector with precision metrics",
      "Create dashboard UI for filtering and resolving alerts"
    ],
    stretch: [
      "Add isolation-forest baseline for unsupervised anomalies",
      "Email/Webhook mock alert dispatcher"
    ],
    resumeBullet: "Engineered a mini Security Operations log analyzer detecting brute-force and anomalous login patterns with SQL storage and triage dashboards."
  },
  {
    id: "smart-plant-monitor",
    title: "Smart Plant Moisture & Light Alert System",
    domain: "IoT & Embedded",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Short",
    skills: ["Arduino/ESP32", "HTML/CSS/JS"],
    summary: "Monitor hostel desk plants using a soil moisture sensor and display live status with low-water alerts on a web dashboard.",
    features: [
      "ESP32 reads soil moisture and ambient light every 5 minutes",
      "Simple local web dashboard or cloud feed",
      "Threshold-based 'Water Needed' alert indicator",
      "7-day moisture trend chart"
    ],
    roadmap: [
      "Wire moisture sensor to ESP32 and calibrate dry/wet values",
      "Write firmware publishing JSON readings over Wi-Fi",
      "Build lightweight dashboard to display current status",
      "Test battery/USB power and enclose wiring safely"
    ],
    stretch: [
      "Auto-trigger a mini 5V relay water pump",
      "Send Telegram bot notification when soil is dry"
    ],
    resumeBullet: "Built an ESP32 IoT plant monitor streaming calibrated soil-moisture telemetry to a live dashboard with automated low-water alerts."
  },
  {
    id: "classroom-air-monitor",
    title: "Smart Classroom Air & Energy Monitor",
    domain: "IoT & Embedded",
    difficulty: "Intermediate",
    teamSize: "Team",
    duration: "Medium",
    skills: ["Arduino/ESP32", "Python", "Data Viz"],
    summary: "Track classroom temperature, humidity, and occupancy cues to reduce wasted AC/fan energy after lectures end.",
    features: [
      "Multi-sensor node (DHT22/CO2 + PIR motion)",
      "Live room status board highlighting empty rooms with lights/AC on",
      "Historical comfort and energy-waste charts",
      "CSV export for campus sustainability audits"
    ],
    roadmap: [
      "Assemble sensor prototype and verify calibrated readings",
      "Send readings via MQTT/HTTP to a Python collector",
      "Store time-series logs and compute idle-energy flags",
      "Create campus dashboard showing room comfort scores"
    ],
    stretch: [
      "Multi-room floor plan heatmap",
      "Automated daily summary for facilities team"
    ],
    resumeBullet: "Prototyped a classroom IoT telemetry node and Python dashboard tracking occupancy and air quality to identify wasted HVAC energy."
  },
  {
    id: "campus-waste-bin",
    title: "Ultrasonic Smart Waste Bin Route Optimizer",
    domain: "IoT & Embedded",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["Arduino/ESP32", "Python", "REST APIs", "Data Viz"],
    summary: "Measure bin fill levels across campus buildings and generate an optimal daily collection route for maintenance staff.",
    features: [
      "Ultrasonic fill-level reporting from simulated/physical bins",
      "Live campus map showing Empty / Half / Full bins",
      "Shortest-path route calculation for bins above 75%",
      "Overflow frequency analytics to optimize bin placement"
    ],
    roadmap: [
      "Prototype ultrasonic distance sensor node and payload format",
      "Build REST API to ingest and store bin fill levels",
      "Implement route-ordering logic for high-priority bins",
      "Render interactive status map and daily collection checklist"
    ],
    stretch: [
      "Solar-powered low-power deep-sleep firmware",
      "Predict fill times using historical weekday patterns"
    ],
    resumeBullet: "Designed an IoT smart-waste monitoring system combining ESP32 ultrasonic telemetry, REST APIs, and route prioritization to streamline campus collection."
  },
  {
    id: "ci-status-board",
    title: "Automated Portfolio CI/CD & Health Monitor",
    domain: "Cloud & DevOps",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Weekend",
    skills: ["HTML/CSS/JS", "REST APIs"],
    summary: "Automatically lint, link-check, and deploy student static sites using GitHub Actions with a live uptime status card.",
    features: [
      "GitHub Actions workflow checking broken links and HTML validity",
      "Automated deployment to GitHub Pages on merge to main",
      "Simple status badge & deployment history page",
      "Clear setup README any classmate can reuse"
    ],
    roadmap: [
      "Create sample static site and add `.github/workflows` YAML",
      "Add HTML validation and link-checker steps",
      "Configure automatic Pages deployment on main branch",
      "Build minimal status dashboard displaying latest build state"
    ],
    stretch: [
      "Add Lighthouse performance budget check in CI",
      "Notify Discord/Slack webhook on failed PR checks"
    ],
    resumeBullet: "Automated static-site quality checks and deployment using GitHub Actions CI/CD with link validation and build-status reporting."
  },
  {
    id: "docker-lab-sandbox",
    title: "One-Click Student Dev Environment Template",
    domain: "Cloud & DevOps",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Short",
    skills: ["Python", "SQL", "Node.js"],
    summary: "Eliminate 'it works on my machine' errors by packaging a web app, API, and database into a reproducible Docker Compose setup.",
    features: [
      "Multi-service Docker Compose (frontend, API, database)",
      "Automated seed data script on first startup",
      "Healthcheck endpoints and startup retry logic",
      "Beginner-friendly troubleshooting guide"
    ],
    roadmap: [
      "Containerize backend API with minimal multi-stage Dockerfile",
      "Add database service with named volume persistence",
      "Wire environment variables via `.env.example`",
      "Document full local setup and verify on a clean machine"
    ],
    stretch: [
      "Add automated pytest/Jest runs inside CI pipeline",
      "Include reverse proxy (Nginx) configuration"
    ],
    resumeBullet: "Containerized a multi-tier student application with Docker Compose, health checks, and automated seed scripts for reproducible onboarding."
  },
  {
    id: "uptime-incident-tracker",
    title: "Microservice Uptime & Latency Status Page",
    domain: "Cloud & DevOps",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["Node.js", "Python", "SQL", "REST APIs", "Data Viz"],
    summary: "Monitor multiple college club websites and APIs, record response latencies, and publish a clean public status page.",
    features: [
      "Scheduled HTTP health checks every 60 seconds",
      "Latency charts (p50/p95) and 30-day uptime percentage",
      "Incident timeline with maintenance window notes",
      "Webhook alert when a service fails 3 consecutive checks"
    ],
    roadmap: [
      "Design database tables for services, checks, and incidents",
      "Build worker scheduler executing timed health probes",
      "Expose REST API aggregating uptime and latency buckets",
      "Create responsive public status page with auto-refresh"
    ],
    stretch: [
      "Multi-region check simulation",
      "RSS/JSON status feed for external tools"
    ],
    resumeBullet: "Built an automated uptime and latency monitoring platform tracking multi-service availability with incident timelines and failure-threshold alerts."
  },
  {
    id: "peer-notes-exchange",
    title: "Verified Peer Notes & PYQ Exchange",
    domain: "EdTech & Social",
    difficulty: "Intermediate",
    teamSize: "Duo",
    duration: "Medium",
    skills: ["HTML/CSS/JS", "Firebase", "SQL"],
    summary: "A clean, organized hub where seniors share verified lecture notes and previous-year question papers by subject and unit.",
    features: [
      "Browse by semester, department, subject, and unit",
      "Upvote/helpful ratings so the clearest notes rise to the top",
      "Tag exam-important topics and quick bookmarking",
      "Report outdated syllabus material"
    ],
    roadmap: [
      "Define taxonomy for department → semester → subject → unit",
      "Set up file metadata storage and search filtering",
      "Build upload form and clean browse cards",
      "Add upvote ranking and bookmark shortlist"
    ],
    stretch: [
      "Add unit-wise study progress checkboxes",
      "Leaderboard highlighting top student contributors"
    ],
    resumeBullet: "Developed a peer-to-peer academic notes hub with semester/unit filtering, upvote ranking, and bookmarking to improve exam resource discovery."
  },
  {
    id: "scholarship-finder",
    title: "Student Scholarship & Eligibility Matcher",
    domain: "EdTech & Social",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Short",
    skills: ["HTML/CSS/JS"],
    summary: "Help students quickly discover scholarships they qualify for based on degree, year, income band, and state.",
    features: [
      "Quick 4-step eligibility filter form",
      "Deadline countdown badges (Closing Soon, Open, Upcoming)",
      "Document checklist per scholarship (income cert, bonafide, etc.)",
      "Save deadlines to a personal tracker"
    ],
    roadmap: [
      "Curate a verified JSON list of 20+ scholarships with criteria",
      "Implement multi-criteria matching and deadline sorting",
      "Build accessible filter UI and detail modal with checklist",
      "Add bookmarking via LocalStorage and deploy"
    ],
    stretch: [
      "Multilingual summary toggle (English / regional language)",
      "Downloadable document-prep checklist PDF"
    ],
    resumeBullet: "Built a scholarship eligibility matcher featuring multi-criteria filtering, deadline countdown badges, and per-grant document checklists."
  },
  {
    id: "blood-donor-connect",
    title: "Emergency Local Blood Donor Directory",
    domain: "EdTech & Social",
    difficulty: "Intermediate",
    teamSize: "Team",
    duration: "Medium",
    skills: ["React", "Firebase", "REST APIs"],
    summary: "Connect verified voluntary campus/community donors with urgent blood requests filtered by blood group and city area.",
    features: [
      "Search by blood group and locality with availability toggle",
      "Urgent request board with expiration timestamps",
      "Privacy-first contact request instead of public phone numbers",
      "Cooldown tracker showing when a donor is next eligible"
    ],
    roadmap: [
      "Design privacy-respecting donor and request schemas",
      "Build blood-group compatibility helper logic",
      "Implement search, urgent request board, and availability toggles",
      "Add verification notice and clear emergency disclaimer"
    ],
    stretch: [
      "Blood-compatibility quick reference chart",
      "Hospital/blood-bank drive event calendar"
    ],
    resumeBullet: "Created a privacy-first community blood donor directory with compatibility filtering, availability cooldowns, and urgent request tracking."
  },
  {
    id: "mock-interview-buddy",
    title: "Structured Mock Interview Timer & Rubric Tool",
    domain: "EdTech & Social",
    difficulty: "Beginner",
    teamSize: "Solo",
    duration: "Weekend",
    skills: ["HTML/CSS/JS"],
    summary: "Practice HR and technical interview questions with timed answers, STAR-method prompts, and self-evaluation rubrics.",
    features: [
      "Role-based question packs (Frontend, Data, Core CS, HR)",
      "2-minute answer timer with pacing cues",
      "STAR-method hint toggle (Situation, Task, Action, Result)",
      "Self-score log saved in LocalStorage to track confidence"
    ],
    roadmap: [
      "Curate 40+ structured interview questions with rubric hints",
      "Build role selector, question card, and countdown timer",
      "Add self-scoring form and history summary",
      "Ensure mobile usability for quick practice anywhere"
    ],
    stretch: [
      "Audio recording playback using MediaRecorder API",
      "Pair directly with Interview Readiness Checker feature"
    ],
    resumeBullet: "Built a structured mock interview practice tool with timed prompts, STAR-method guidance, and persistent self-assessment tracking."
  },
  {
    id: "volunteer-impact-log",
    title: "NSS / Volunteer Hours & Impact Tracker",
    domain: "EdTech & Social",
    difficulty: "Advanced",
    teamSize: "Team",
    duration: "Capstone",
    skills: ["React", "Node.js", "SQL", "Data Viz"],
    summary: "Help college clubs log community-service events, verify student attendance hours, and generate semester impact certificates.",
    features: [
      "Event creation with role slots and QR check-in code",
      "Coordinator approval flow for verified service hours",
      "Club-wide impact dashboard (trees planted, hours, participants)",
      "Printable certificate/transcript summary per student"
    ],
    roadmap: [
      "Design SQL tables for clubs, events, registrations, and hours",
      "Build Node.js API with role-based access (student vs. coordinator)",
      "Create React dashboard with charts and printable certificate view",
      "Test complete event-to-approval workflow with sample data"
    ],
    stretch: [
      "Email verification badges to approved volunteers",
      "Export NAAC/accreditation-ready annual activity CSV"
    ],
    resumeBullet: "Engineered a full-stack volunteer management platform with coordinator approval workflows, impact analytics, and printable service certificates."
  }
];

const CUSTOM_TEMPLATES = {
  "Web Development": {
    titles: [
      "{audience} Self-Service Portal",
      "Smart Scheduling Hub for {audience}",
      "Community Resource Directory for {audience}"
    ],
    problem: "Helps {audience} avoid scattered spreadsheets and chat threads by centralizing daily workflows in one accessible web app.",
    features: [
      "Role-appropriate quick dashboard for {audience}",
      "Instant search, category filters, and status badges",
      "Clean submission form with inline validation",
      "Persistent data storage with exportable summary"
    ],
    roadmap: [
      "Interview 3–5 people from {audience} to confirm top pain points",
      "Sketch mobile-first wireframes for core screens",
      "Build responsive frontend and connect persistence layer",
      "Run usability test, fix friction points, and deploy live"
    ]
  },
  "AI & ML": {
    titles: [
      "Smart Recommendation Assistant for {audience}",
      "Automated Feedback Summarizer for {audience}",
      "Intelligent Priority Classifier for {audience}"
    ],
    problem: "Uses lightweight, explainable machine learning to help {audience} turn unstructured text or logs into clear next steps.",
    features: [
      "Simple input interface designed for non-technical {audience}",
      "Transparent confidence score and top contributing keywords",
      "Baseline model comparison (rule-based vs. ML)",
      "Feedback button to flag inaccurate predictions"
    ],
    roadmap: [
      "Collect or synthesize a small labeled dataset relevant to {audience}",
      "Establish a simple baseline and define evaluation metric",
      "Train an interpretable model and expose via lightweight API",
      "Build demo UI that clearly explains prediction limits"
    ]
  },
  "Data Science": {
    titles: [
      "Interactive Insights Dashboard for {audience}",
      "Trend & Anomaly Explorer for {audience}",
      "Decision-Support Scorecard for {audience}"
    ],
    problem: "Transforms raw records used by {audience} into clear visual comparisons, trends, and actionable alerts.",
    features: [
      "CSV/tabular data upload with automatic sanity checks",
      "Interactive filter controls across dates and categories",
      "Key metric cards and easy-to-read trend charts",
      "Downloadable insight summary for sharing"
    ],
    roadmap: [
      "Define 5 concrete questions {audience} need answered",
      "Clean sample dataset and compute summary metrics in Python/SQL",
      "Build interactive visualizations with accessible color palettes",
      "Write concise takeaway notes directly alongside each chart"
    ]
  },
  "Mobile App": {
    titles: [
      "Pocket Companion App for {audience}",
      "Offline-Friendly Tracker for {audience}",
      "Quick-Action Mobile Helper for {audience}"
    ],
    problem: "Gives {audience} a fast, mobile-first tool that works reliably on the go with minimal taps and clear reminders.",
    features: [
      "3-screen navigation with large touch targets",
      "Offline-ready local storage and quick sync option",
      "Scheduled gentle reminders for key tasks",
      "Weekly progress summary card"
    ],
    roadmap: [
      "Map out the fastest 2-tap user flow for {audience}",
      "Build reusable mobile components and form states",
      "Add local persistence and notification triggers",
      "Test on a small-screen device and refine readability"
    ]
  },
  "Cybersecurity": {
    titles: [
      "Safety & Privacy Awareness Kit for {audience}",
      "Risk-Check Companion for {audience}",
      "Security Hygiene Checklist for {audience}"
    ],
    problem: "Protects {audience} from common scams, weak settings, and data leaks using plain-language checks and guidance.",
    features: [
      "Plain-English risk checklist tailored to {audience}",
      "Client-side analyzer that never stores sensitive inputs",
      "Color-coded Low/Medium/High warning explanations",
      "Interactive practice quiz covering realistic scenarios"
    ],
    roadmap: [
      "List the top 5 security threats facing {audience}",
      "Implement safe, explainable heuristic rules",
      "Design clear, non-alarmist warning UI",
      "Verify with classmates and publish safety tips page"
    ]
  },
  "IoT & Embedded": {
    titles: [
      "Smart Sensor Alert Node for {audience}",
      "Low-Cost Telemetry Monitor for {audience}",
      "Automated Environment Helper for {audience}"
    ],
    problem: "Pairs affordable sensors with a readable dashboard to give {audience} early warnings before problems escalate.",
    features: [
      "Periodic sensor polling with calibrated thresholds",
      "Live status card showing Normal / Caution / Alert",
      "Historical reading log with simple trend chart",
      "Manual override and fault/disconnect indicator"
    ],
    roadmap: [
      "Select 1–2 low-cost sensors matching the core need of {audience}",
      "Calibrate readings and verify stable Wi-Fi/serial output",
      "Build lightweight dashboard to visualize telemetry",
      "Run a 24-hour stability test and document wiring"
    ]
  },
  "Cloud & DevOps": {
    titles: [
      "Automated Health & Backup Suite for {audience}",
      "Zero-Friction Deployment Starter for {audience}",
      "Status & Alerting Board for {audience}"
    ],
    problem: "Reduces manual maintenance errors for {audience} through automated checks, reproducible environments, and clear status alerts.",
    features: [
      "Automated CI check verifying config and links",
      "Clear health-status board with timestamped history",
      "Reproducible setup template with `.env.example`",
      "Concise incident checklist and rollback guide"
    ],
    roadmap: [
      "Identify the most error-prone manual step for {audience}",
      "Automate validation in a reproducible script or workflow",
      "Build a minimal status dashboard showing pass/fail history",
      "Test recovery from a simulated failure"
    ]
  },
  "EdTech & Social": {
    titles: [
      "Guided Learning & Support Hub for {audience}",
      "Accessible Resource Matcher for {audience}",
      "Peer Mentoring & Progress Platform for {audience}"
    ],
    problem: "Lowers barriers for {audience} by organizing verified resources, checklists, and guided steps in a welcoming interface.",
    features: [
      "Guided onboarding filter to match relevant resources",
      "Printable/saveable action checklists",
      "Accessible typography, contrast, and mobile layout",
      "Bookmark shortlist with local persistence"
    ],
    roadmap: [
      "Curate 15–20 verified resources specifically for {audience}",
      "Organize content into clear categories and reading levels",
      "Implement filter, bookmark, and detail modal flows",
      "Gather feedback from 5 users and refine language"
    ]
  }
};

// State
const STORAGE_SAVED_KEY = "scgp_saved_ideas_v1";
const STORAGE_CUSTOM_KEY = "scgp_custom_ideas_v1";
const STORAGE_CHECKS_KEY = "scgp_idea_checks_v1";

let selectedSkills = new Set();
let activeTab = "explore";
let savedIds = loadJSON(STORAGE_SAVED_KEY, []);
let customIdeas = loadJSON(STORAGE_CUSTOM_KEY, []);
let featureChecks = loadJSON(STORAGE_CHECKS_KEY, {});
let currentModalIdea = null;
let lastHighlightedId = null;

// DOM refs
const domainSelect = document.getElementById("domainSelect");
const difficultySelect = document.getElementById("difficultySelect");
const teamSelect = document.getElementById("teamSelect");
const durationSelect = document.getElementById("durationSelect");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const skillChipsEl = document.getElementById("skillChips");

const generateBtn = document.getElementById("generateBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const resetBtn = document.getElementById("resetBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");
const emptyCustomBtn = document.getElementById("emptyCustomBtn");
const openCustomBtn = document.getElementById("openCustomBtn");

const tabExplore = document.getElementById("tabExplore");
const tabSaved = document.getElementById("tabSaved");
const exploreCount = document.getElementById("exploreCount");
const savedCount = document.getElementById("savedCount");
const navSavedCount = document.getElementById("navSavedCount");
const navSavedLink = document.getElementById("navSavedLink");
const resultsSummary = document.getElementById("resultsSummary");

const ideasGrid = document.getElementById("ideasGrid");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyDesc = document.getElementById("emptyDesc");

// Detail modal refs
const detailModal = document.getElementById("detailModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBadges = document.getElementById("modalBadges");
const modalTitle = document.getElementById("modalTitle");
const modalProblem = document.getElementById("modalProblem");
const modalMetaStrip = document.getElementById("modalMetaStrip");
const modalStack = document.getElementById("modalStack");
const modalFeatures = document.getElementById("modalFeatures");
const modalRoadmap = document.getElementById("modalRoadmap");
const modalStretch = document.getElementById("modalStretch");
const modalResumeBullet = document.getElementById("modalResumeBullet");
const modalSaveBtn = document.getElementById("modalSaveBtn");
const copyBulletBtn = document.getElementById("copyBulletBtn");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const downloadMdBtn = document.getElementById("downloadMdBtn");

// Custom modal refs
const customModal = document.getElementById("customModal");
const customCloseBtn = document.getElementById("customCloseBtn");
const customCancelBtn = document.getElementById("customCancelBtn");
const customIdeaForm = document.getElementById("customIdeaForm");
const customDomain = document.getElementById("customDomain");
const customAudience = document.getElementById("customAudience");
const customDifficulty = document.getElementById("customDifficulty");
const customTech = document.getElementById("customTech");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2400);
}

function getAllIdeas() {
  return [...customIdeas, ...CURATED_IDEAS];
}

function renderSkillChips() {
  skillChipsEl.innerHTML = "";
  SKILL_OPTIONS.forEach((skill) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skill-chip" + (selectedSkills.has(skill) ? " selected" : "");
    btn.textContent = skill;
    btn.setAttribute("aria-pressed", String(selectedSkills.has(skill)));
    btn.addEventListener("click", () => {
      if (selectedSkills.has(skill)) {
        selectedSkills.delete(skill);
      } else {
        selectedSkills.add(skill);
      }
      btn.classList.toggle("selected");
      btn.setAttribute("aria-pressed", String(selectedSkills.has(skill)));
      render();
    });
    skillChipsEl.appendChild(btn);
  });
}

function computeMatchScore(idea) {
  const hasFilters =
    domainSelect.value !== "all" ||
    difficultySelect.value !== "all" ||
    teamSelect.value !== "all" ||
    durationSelect.value !== "all" ||
    selectedSkills.size > 0 ||
    searchInput.value.trim() !== "";

  if (!hasFilters) return null;

  let points = 0;
  let possible = 0;

  if (domainSelect.value !== "all") {
    possible += 35;
    if (idea.domain === domainSelect.value) points += 35;
  }
  if (difficultySelect.value !== "all") {
    possible += 20;
    if (idea.difficulty === difficultySelect.value) points += 20;
  }
  if (teamSelect.value !== "all") {
    possible += 15;
    if (idea.teamSize === teamSelect.value) points += 15;
  }
  if (durationSelect.value !== "all") {
    possible += 10;
    if (idea.duration === durationSelect.value) points += 10;
  }
  if (selectedSkills.size > 0) {
    possible += 40;
    const overlap = idea.skills.filter((sk) => selectedSkills.has(sk)).length;
    if (overlap > 0) {
      const ratio = Math.min(1, overlap / Math.min(selectedSkills.size, idea.skills.length));
      points += Math.round(40 * (0.45 + 0.55 * ratio));
    }
  }
  if (searchInput.value.trim() !== "") {
    possible += 20;
    const q = searchInput.value.trim().toLowerCase();
    const haystack = `${idea.title} ${idea.summary} ${idea.domain} ${idea.skills.join(" ")}`.toLowerCase();
    if (haystack.includes(q)) points += 20;
  }

  return possible > 0 ? Math.round((points / possible) * 100) : null;
}

function getFilteredIdeas() {
  const all = getAllIdeas();
  const domain = domainSelect.value;
  const difficulty = difficultySelect.value;
  const team = teamSelect.value;
  const duration = durationSelect.value;
  const query = searchInput.value.trim().toLowerCase();

  let list = activeTab === "saved"
    ? all.filter((idea) => savedIds.includes(idea.id))
    : all.filter((idea) => {
        if (domain !== "all" && idea.domain !== domain) return false;
        if (difficulty !== "all" && idea.difficulty !== difficulty) return false;
        if (team !== "all" && idea.teamSize !== team) return false;
        if (duration !== "all" && idea.duration !== duration) return false;
        if (query) {
          const text = `${idea.title} ${idea.summary} ${idea.domain} ${idea.skills.join(" ")}`.toLowerCase();
          if (!text.includes(query)) return false;
        }
        if (selectedSkills.size > 0) {
          const hasAnySkill = idea.skills.some((sk) => selectedSkills.has(sk));
          if (!hasAnySkill) return false;
        }
        return true;
      });

  list = list.map((idea) => ({
    ...idea,
    matchScore: computeMatchScore(idea)
  }));

  const sortMode = sortSelect.value;
  if (sortMode === "match") {
    list.sort((a, b) => {
      if (a.isCustom && !b.isCustom) return -1;
      if (!a.isCustom && b.isCustom) return 1;
      const sa = a.matchScore ?? 0;
      const sb = b.matchScore ?? 0;
      if (sb !== sa) return sb - sa;
      return DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
    });
  } else if (sortMode === "difficulty") {
    list.sort((a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]);
  } else if (sortMode === "title") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }

  return list;
}

function updateCounts(currentExploreCount) {
  const validSavedCount = getAllIdeas().filter((i) => savedIds.includes(i.id)).length;
  savedCount.textContent = String(validSavedCount);
  navSavedCount.textContent = String(validSavedCount);
  if (currentExploreCount !== undefined) {
    exploreCount.textContent = String(currentExploreCount);
  }
}

function render() {
  const ideas = getFilteredIdeas();
  const exploreTotal = activeTab === "explore"
    ? ideas.length
    : getAllIdeas().filter((idea) => {
        if (domainSelect.value !== "all" && idea.domain !== domainSelect.value) return false;
        if (difficultySelect.value !== "all" && idea.difficulty !== difficultySelect.value) return false;
        if (teamSelect.value !== "all" && idea.teamSize !== teamSelect.value) return false;
        if (durationSelect.value !== "all" && idea.duration !== durationSelect.value) return false;
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
          const text = `${idea.title} ${idea.summary} ${idea.domain} ${idea.skills.join(" ")}`.toLowerCase();
          if (!text.includes(query)) return false;
        }
        if (selectedSkills.size > 0 && !idea.skills.some((sk) => selectedSkills.has(sk))) return false;
        return true;
      }).length;

  updateCounts(exploreTotal);

  tabExplore.classList.toggle("active", activeTab === "explore");
  tabExplore.setAttribute("aria-selected", String(activeTab === "explore"));
  tabSaved.classList.toggle("active", activeTab === "saved");
  tabSaved.setAttribute("aria-selected", String(activeTab === "saved"));

  if (activeTab === "saved") {
    resultsSummary.textContent = `${ideas.length} saved project idea${ideas.length === 1 ? "" : "s"}`;
  } else {
    resultsSummary.textContent = `Showing ${ideas.length} of ${getAllIdeas().length} project ideas`;
  }

  ideasGrid.innerHTML = "";

  if (ideas.length === 0) {
    emptyState.classList.remove("hidden");
    if (activeTab === "saved") {
      emptyTitle.textContent = "Your shortlist is empty";
      emptyDesc.textContent = "Save any project idea you like while exploring to compare options here later.";
      emptyResetBtn.textContent = "Browse Ideas";
    } else {
      emptyTitle.textContent = "No matching projects found";
      emptyDesc.textContent = "Try loosening one or two filters, or build a custom idea blueprint tailored to your exact combination.";
      emptyResetBtn.textContent = "Reset Filters";
    }
    return;
  }

  emptyState.classList.add("hidden");

  ideas.forEach((idea) => {
    const isSaved = savedIds.includes(idea.id);
    const diffClass = `badge-${idea.difficulty.toLowerCase()}`;
    const card = document.createElement("article");
    card.className = "idea-card" + (idea.id === lastHighlightedId ? " highlight" : "");
    card.dataset.id = idea.id;

    const tagsHtml = idea.skills
      .map((sk) => `<span class="tag${selectedSkills.has(sk) ? " matched" : ""}">${escapeHtml(sk)}</span>`)
      .join("");

    card.innerHTML = `
      <div class="card-top">
        <div class="badge-group">
          <span class="badge badge-domain">${escapeHtml(idea.domain)}</span>
          <span class="badge ${diffClass}">${escapeHtml(idea.difficulty)}</span>
          ${idea.isCustom ? `<span class="badge badge-custom">Custom</span>` : ""}
        </div>
        ${idea.matchScore !== null && activeTab === "explore"
          ? `<span class="badge badge-match">${idea.matchScore}% match</span>`
          : ""}
      </div>
      <h3>${escapeHtml(idea.title)}</h3>
      <p class="summary">${escapeHtml(idea.summary)}</p>
      <div class="tag-row">${tagsHtml}</div>
      <div class="card-meta">
        <span>Team: <strong>${escapeHtml(idea.teamSize)}</strong></span>
        <span>Time: <strong>${escapeHtml(DURATION_LABELS[idea.duration] || idea.duration)}</strong></span>
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary btn-view">View Roadmap</button>
        <button type="button" class="btn btn-ghost btn-save${isSaved ? " saved" : ""}">${isSaved ? "Saved" : "Save"}</button>
      </div>
    `;

    card.querySelector(".btn-view").addEventListener("click", () => openDetailModal(idea));
    card.querySelector(".btn-save").addEventListener("click", () => toggleSave(idea.id));
    ideasGrid.appendChild(card);
  });
}

function toggleSave(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
    showToast("Removed from saved shortlist");
  } else {
    savedIds = [id, ...savedIds];
    showToast("Added to saved shortlist");
  }
  saveJSON(STORAGE_SAVED_KEY, savedIds);
  if (currentModalIdea && currentModalIdea.id === id) {
    updateModalSaveBtn();
  }
  render();
}

function updateModalSaveBtn() {
  if (!currentModalIdea) return;
  const isSaved = savedIds.includes(currentModalIdea.id);
  modalSaveBtn.textContent = isSaved ? "Saved in Shortlist" : "Save Idea";
  modalSaveBtn.classList.toggle("btn-outline-accent", isSaved);
  modalSaveBtn.classList.toggle("btn-secondary", !isSaved);
}

function openDetailModal(idea) {
  currentModalIdea = idea;
  const diffClass = `badge-${idea.difficulty.toLowerCase()}`;

  modalBadges.innerHTML = `
    <span class="badge badge-domain">${escapeHtml(idea.domain)}</span>
    <span class="badge ${diffClass}">${escapeHtml(idea.difficulty)}</span>
    ${idea.isCustom ? `<span class="badge badge-custom">Custom Blueprint</span>` : ""}
  `;
  modalTitle.textContent = idea.title;
  modalProblem.textContent = idea.summary;
  modalMetaStrip.innerHTML = `
    <span>Team Size: ${escapeHtml(idea.teamSize)}</span>
    <span>Duration: ${escapeHtml(DURATION_LABELS[idea.duration] || idea.duration)}</span>
    <span>Domain: ${escapeHtml(idea.domain)}</span>
  `;

  modalStack.innerHTML = idea.skills
    .map((sk) => `<span class="tag">${escapeHtml(sk)}</span>`)
    .join("");

  const savedChecks = featureChecks[idea.id] || {};
  modalFeatures.innerHTML = "";
  idea.features.forEach((feat, idx) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checked = Boolean(savedChecks[idx]);
    if (checked) label.classList.add("done");

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.addEventListener("change", () => {
      if (!featureChecks[idea.id]) featureChecks[idea.id] = {};
      featureChecks[idea.id][idx] = input.checked;
      label.classList.toggle("done", input.checked);
      saveJSON(STORAGE_CHECKS_KEY, featureChecks);
    });

    const span = document.createElement("span");
    span.textContent = feat;

    label.appendChild(input);
    label.appendChild(span);
    li.appendChild(label);
    modalFeatures.appendChild(li);
  });

  modalRoadmap.innerHTML = idea.roadmap
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");

  modalStretch.innerHTML = idea.stretch
    .map((goal) => `<li>${escapeHtml(goal)}</li>`)
    .join("");

  modalResumeBullet.textContent = `"${idea.resumeBullet}"`;
  updateModalSaveBtn();

  detailModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeDetailModal() {
  detailModal.classList.add("hidden");
  document.body.style.overflow = "";
  currentModalIdea = null;
}

function openCustomModal() {
  customDomain.value = domainSelect.value !== "all" ? domainSelect.value : "Web Development";
  customDifficulty.value = difficultySelect.value !== "all" ? difficultySelect.value : "Intermediate";
  customTech.value = selectedSkills.size > 0 ? Array.from(selectedSkills).join(", ") : "";
  customModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  customDomain.focus();
}

function closeCustomModal() {
  customModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function buildIdeaMarkdown(idea) {
  return [
    `# ${idea.title}`,
    "",
    `- **Domain:** ${idea.domain}`,
    `- **Difficulty:** ${idea.difficulty}`,
    `- **Team Size:** ${idea.teamSize}`,
    `- **Estimated Duration:** ${DURATION_LABELS[idea.duration] || idea.duration}`,
    `- **Recommended Stack:** ${idea.skills.join(", ")}`,
    "",
    "## Problem & Overview",
    idea.summary,
    "",
    "## Core MVP Features",
    ...idea.features.map((f) => `- [ ] ${f}`),
    "",
    "## Build Roadmap",
    ...idea.roadmap.map((r, i) => `${i + 1}. ${r}`),
    "",
    "## Stretch Goals",
    ...idea.stretch.map((s) => `- ${s}`),
    "",
    "## Sample Resume Bullet",
    `> ${idea.resumeBullet}`,
    ""
  ].join("\n");
}

async function copyText(text, okMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMessage);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(okMessage);
  }
}

function resetFilters() {
  domainSelect.value = "all";
  difficultySelect.value = "all";
  teamSelect.value = "all";
  durationSelect.value = "all";
  searchInput.value = "";
  sortSelect.value = "match";
  selectedSkills.clear();
  lastHighlightedId = null;
  activeTab = "explore";
  renderSkillChips();
  render();
}

function handleSurpriseMe() {
  activeTab = "explore";
  let pool = getFilteredIdeas();
  if (pool.length === 0) {
    pool = getAllIdeas();
  }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  lastHighlightedId = pick.id;
  render();
  openDetailModal(pick);
}

function handleCustomSubmit(e) {
  e.preventDefault();
  const domain = customDomain.value;
  const audience = customAudience.value;
  const difficulty = customDifficulty.value;
  const tpl = CUSTOM_TEMPLATES[domain] || CUSTOM_TEMPLATES["Web Development"];

  const titlePattern = tpl.titles[Math.floor(Math.random() * tpl.titles.length)];
  const title = titlePattern.replaceAll("{audience}", audience);
  const rawTech = customTech.value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const skills = rawTech.length > 0 ? rawTech : ["HTML/CSS/JS", "Python"];

  const duration = difficulty === "Beginner" ? "Short" : difficulty === "Intermediate" ? "Medium" : "Capstone";
  const teamSize = difficulty === "Beginner" ? "Solo" : difficulty === "Intermediate" ? "Duo" : "Team";

  const newIdea = {
    id: `custom-${Date.now()}`,
    isCustom: true,
    title,
    domain,
    difficulty,
    teamSize,
    duration,
    skills,
    summary: tpl.problem.replaceAll("{audience}", audience.toLowerCase()),
    features: tpl.features.map((f) => f.replaceAll("{audience}", audience.toLowerCase())),
    roadmap: tpl.roadmap.map((r) => r.replaceAll("{audience}", audience.toLowerCase())),
    stretch: [
      `Add exportable reports tailored for ${audience.toLowerCase()}`,
      "Collect user feedback after the first live demo and iterate on usability"
    ],
    resumeBullet: `Designed and built "${title}" using ${skills.join(", ")} to solve workflow challenges for ${audience.toLowerCase()} with an accessible, tested MVP.`
  };

  customIdeas = [newIdea, ...customIdeas];
  savedIds = [newIdea.id, ...savedIds];
  saveJSON(STORAGE_CUSTOM_KEY, customIdeas);
  saveJSON(STORAGE_SAVED_KEY, savedIds);

  lastHighlightedId = newIdea.id;
  activeTab = "explore";
  closeCustomModal();
  render();
  openDetailModal(newIdea);
  showToast("Custom blueprint generated & saved!");
}

// Event Listeners
[domainSelect, difficultySelect, teamSelect, durationSelect, sortSelect].forEach((el) => {
  el.addEventListener("change", () => {
    lastHighlightedId = null;
    render();
  });
});

searchInput.addEventListener("input", () => {
  lastHighlightedId = null;
  render();
});

generateBtn.addEventListener("click", () => {
  activeTab = "explore";
  lastHighlightedId = null;
  render();
  document.getElementById("saved-section").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Updated ranked project matches");
});

surpriseBtn.addEventListener("click", handleSurpriseMe);
resetBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", () => {
  if (activeTab === "saved") {
    activeTab = "explore";
    render();
  } else {
    resetFilters();
  }
});

openCustomBtn.addEventListener("click", openCustomModal);
emptyCustomBtn.addEventListener("click", openCustomModal);
customCloseBtn.addEventListener("click", closeCustomModal);
customCancelBtn.addEventListener("click", closeCustomModal);
customIdeaForm.addEventListener("submit", handleCustomSubmit);

tabExplore.addEventListener("click", () => {
  activeTab = "explore";
  render();
});

tabSaved.addEventListener("click", () => {
  activeTab = "saved";
  render();
});

navSavedLink.addEventListener("click", (e) => {
  e.preventDefault();
  activeTab = "saved";
  render();
  document.getElementById("saved-section").scrollIntoView({ behavior: "smooth", block: "start" });
});

modalCloseBtn.addEventListener("click", closeDetailModal);
modalSaveBtn.addEventListener("click", () => {
  if (currentModalIdea) toggleSave(currentModalIdea.id);
});

copyBulletBtn.addEventListener("click", () => {
  if (currentModalIdea) {
    copyText(currentModalIdea.resumeBullet, "Resume bullet copied!");
  }
});

copySummaryBtn.addEventListener("click", () => {
  if (currentModalIdea) {
    copyText(buildIdeaMarkdown(currentModalIdea), "Project summary copied!");
  }
});

downloadMdBtn.addEventListener("click", () => {
  if (!currentModalIdea) return;
  const md = buildIdeaMarkdown(currentModalIdea);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentModalIdea.id}.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Roadmap downloaded (.md)");
});

[detailModal, customModal].forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      if (backdrop === detailModal) closeDetailModal();
      if (backdrop === customModal) closeCustomModal();
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!detailModal.classList.contains("hidden")) closeDetailModal();
    if (!customModal.classList.contains("hidden")) closeCustomModal();
  }
});

// Init
renderSkillChips();
render();
