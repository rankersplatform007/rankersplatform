export type ExamCategory = "all" | "jee" | "neet" | "foundation" | "boards" | "test-series";

export interface BatchCourse {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ExamCategory, "all">;
  categoryLabel: string;
  targetYear: string;
  language: string;
  mode: string;
  startDate: string;
  price: number;
  originalPrice: number;
  badge: string;
  accentGradient: string;
  highlights: string[];
  syllabusSummary: string[];
  demoLectureTitle: string;
  demoDuration: string;
  demoInstructor: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subject: string;
  credentials: string;
  experience: string;
  initials: string;
  accentBg: string;
}

export interface TopRanker {
  id: string;
  name: string;
  rank: string;
  exam: string;
  score: string;
  batch: string;
  quote: string;
  initials: string;
}

export interface StudyResource {
  id: string;
  slug: "formula-vault" | "pyq-archive" | "ncert-vault" | "daily-quiz";
  title: string;
  tag: string;
  itemsCount: string;
  description: string;
  category: string;
}

export interface SampleQuestion {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EXAM_CATEGORIES: {
  id: ExamCategory;
  label: string;
  tagline: string;
  classes: string;
}[] = [
  { id: "all", label: "All Programs", tagline: "Explore every live & recorded batch", classes: "Class 8 – 12 & Dropper" },
  { id: "jee", label: "IIT JEE", tagline: "Main + Advanced rankers track", classes: "Class 11, 12 & Dropper" },
  { id: "neet", label: "NEET UG", tagline: "NCERT line-by-line + AIIMS prep", classes: "Class 11, 12 & Dropper" },
  { id: "foundation", label: "Foundation", tagline: "Olympiads, NTSE & early edge", classes: "Class 8, 9 & 10" },
  { id: "boards", label: "Boards 11–12", tagline: "CBSE & State Board 95%+ mastery", classes: "Class 11 & 12" },
  { id: "test-series", label: "Test Series", tagline: "All India NTA CBT & video solutions", classes: "JEE & NEET 2027" },
];

export const BATCH_COURSES: BatchCourse[] = [
  {
    id: "lakshya-jee-2027",
    title: "Lakshya JEE 2027",
    subtitle: "Class 12 + JEE Main & Advanced Complete Batch",
    category: "jee",
    categoryLabel: "IIT JEE",
    targetYear: "Target 2027",
    language: "Hinglish",
    mode: "LIVE + Recorded",
    startDate: "Starts 14 Apr",
    price: 4499,
    originalPrice: 8999,
    badge: "Most Popular",
    accentGradient: "from-[#4F46E5] via-[#0B84D8] to-[#0A1630]",
    highlights: [
      "Daily Live Classes by Kota & IIT Alumni Faculty",
      "Topic-wise DPPs with Video Solutions",
      "Full Class 11 Revision + Class 12 Boards Included",
      "24 All India JEE CBT Tests + Rank Predictor",
    ],
    syllabusSummary: [
      "Physics: Electrostatics, Current Electricity, Magnetism, Optics & Modern Physics",
      "Chemistry: Physical, Organic Mechanisms & Coordination Compounds",
      "Mathematics: Calculus, Vectors & 3D, Matrices & Probability",
    ],
    demoLectureTitle: "Electrostatics L-01: Gauss Law & Electric Flux Mastery",
    demoDuration: "48:20",
    demoInstructor: "Er. Vikramaditya Rao (IIT Delhi)",
  },
  {
    id: "yakeen-neet-2027",
    title: "Yakeen NEET Dropper 2027",
    subtitle: "Focused 1-Year Rank Booster for NEET UG Aspirants",
    category: "neet",
    categoryLabel: "NEET UG",
    targetYear: "Target 2027",
    language: "Hinglish",
    mode: "LIVE + Recorded",
    startDate: "Starts 21 Apr",
    price: 4299,
    originalPrice: 8499,
    badge: "680+ Track",
    accentGradient: "from-[#E11D48] via-[#BE123C] to-[#4C0519]",
    highlights: [
      "100% NCERT Line-by-Line Biology & Chemistry Coverage",
      "High-Yield Physics Numericals & Errorless PYQ Drills",
      "Daily Practice Sheets (DPPs) + Mind Maps PDF",
      "30 Full-Syllabus OMR & CBT Part + Major Tests",
    ],
    syllabusSummary: [
      "Biology: Human Physiology, Genetics, Ecology & Plant Kingdom (NCERT Mastery)",
      "Chemistry: NCERT Inorganic, Named Organic Reactions & Equilibrium",
      "Physics: Mechanics, Optics, Semiconductors & Speed-Calculation Tricks",
    ],
    demoLectureTitle: "Human Physiology L-01: Cardiac Cycle & ECG Shortcuts",
    demoDuration: "52:10",
    demoInstructor: "Dr. Ananya Deshmukh (AIIMS Delhi)",
  },
  {
    id: "arjuna-jee-2028",
    title: "Arjuna JEE Class 11 (2028)",
    subtitle: "Strong Concept Foundation for Class 11 JEE Aspirants",
    category: "jee",
    categoryLabel: "IIT JEE",
    targetYear: "Target 2028",
    language: "English / Hinglish",
    mode: "LIVE + Recorded",
    startDate: "Starts 28 Apr",
    price: 3999,
    originalPrice: 7999,
    badge: "Early Bird",
    accentGradient: "from-[#0B84D8] via-[#16295A] to-[#0A1630]",
    highlights: [
      "Zero-to-Advanced Transition from Class 10 to 11",
      "3 Days/Week Scheduled Classes + School Balance",
      "Handwritten Kota Class Notes & Solved Examples",
      "Dedicated Doubt Engine + Bi-Weekly Parent Reports",
    ],
    syllabusSummary: [
      "Physics: Kinematics, Laws of Motion, Rotational Dynamics & Thermodynamics",
      "Chemistry: Atomic Structure, Chemical Bonding, GOC & Hydrocarbons",
      "Mathematics: Quadratic Equations, Trigonometry, Straight Lines & Conics",
    ],
    demoLectureTitle: "Rotational Motion L-01: Moment of Inertia Visualised",
    demoDuration: "44:15",
    demoInstructor: "Prof. Siddharth Nair (IIT Bombay)",
  },
  {
    id: "udaan-foundation-10",
    title: "Udaan Foundation Class 10",
    subtitle: "Board Excellence + NTSE, IOQM & Junior Science Olympiad",
    category: "foundation",
    categoryLabel: "Foundation",
    targetYear: "2026–27",
    language: "Hinglish",
    mode: "LIVE + Recorded",
    startDate: "Starts 10 Apr",
    price: 2499,
    originalPrice: 4999,
    badge: "Best Value",
    accentGradient: "from-[#D97706] via-[#F7931E] to-[#92400E]",
    highlights: [
      "Complete CBSE / ICSE Science, Maths & SST",
      "Early Bridge Modules for JEE & NEET Concepts",
      "Sample Papers, Subjective Answer-Writing Workshops",
      "Monthly Olympiad & Scholarship Practice Tests",
    ],
    syllabusSummary: [
      "Science: Light, Electricity, Carbon Compounds & Life Processes",
      "Mathematics: Trigonometry, Triangles, Quadratic & Olympiad Problem Sets",
      "Mental Ability: Logical Reasoning & NTSE Stage-1/2 Patterns",
    ],
    demoLectureTitle: "Light Reflection & Refraction: Ray Diagram Mastery",
    demoDuration: "39:40",
    demoInstructor: "Rohan Kulkarni (NIT Surathkal)",
  },
  {
    id: "sankalp-boards-12",
    title: "Sankalp Boards 12th Mastery",
    subtitle: "95%+ Score Guaranteed Track for CBSE & State Boards",
    category: "boards",
    categoryLabel: "Boards 11–12",
    targetYear: "2026–27",
    language: "English / Hinglish",
    mode: "LIVE + Recorded",
    startDate: "Starts 18 Apr",
    price: 2799,
    originalPrice: 5499,
    badge: "95%+ Focus",
    accentGradient: "from-[#059669] via-[#047857] to-[#0A1630]",
    highlights: [
      "Complete NCERT + Case-Based & Assertion-Reason Questions",
      "Board Answer Presentation & Marking Scheme Drills",
      "10 Years Solved Board PYQ Bank Included",
      "Full Mock Pre-Boards with Checked Paper Feedback",
    ],
    syllabusSummary: [
      "Physics, Chemistry, Mathematics / Biology Complete NCERT",
      "English Core Writing Skills & Literature Revision",
      "Practical Viva Preparation & Formula Compendiums",
    ],
    demoLectureTitle: "Board Strategy: Scoring 70/70 in Class 12 Physics",
    demoDuration: "35:50",
    demoInstructor: "Meera Joshi (M.Sc. Physics, 11 Yrs Exp)",
  },
  {
    id: "prachand-aits-2027",
    title: "Prachand All India Test Series",
    subtitle: "Allen-Standard NTA Computer-Based Test Series (JEE & NEET)",
    category: "test-series",
    categoryLabel: "Test Series",
    targetYear: "2026–27",
    language: "English & Hindi",
    mode: "Online CBT + PDF",
    startDate: "Join Anytime",
    price: 1299,
    originalPrice: 2999,
    badge: "Allen-Grade CBT",
    accentGradient: "from-[#0A1630] via-[#16295A] to-[#0B84D8]",
    highlights: [
      "Exact NTA Exam Interface with Negative Marking",
      "All India Rank, Percentile & Topic-Wise Accuracy Graph",
      "Step-by-Step Video Solutions for Every Tough Question",
      "20 Part Tests + 12 Full-Length Grand Mock Tests",
    ],
    syllabusSummary: [
      "Minor Tests: Bi-weekly syllabus checkpoints",
      "Semi-Major Tests: Half-syllabus cumulative evaluation",
      "Major AITS: Full-syllabus national benchmark tests",
    ],
    demoLectureTitle: "Paper Attempt Strategy: Turning 140 into 210+ Marks",
    demoDuration: "28:10",
    demoInstructor: "Er. Vikramaditya Rao (IIT Delhi)",
  },
];

export const TOP_RANKERS: TopRanker[] = [
  {
    id: "r1",
    name: "Aarav Sharma",
    rank: "AIR 14",
    exam: "JEE Advanced",
    score: "99.98 %ile (Main)",
    batch: "Lakshya JEE Classroom + Online",
    quote: "The daily DPPs and Sunday AITS analysis pinpointed every silly mistake before exam day.",
    initials: "AS",
  },
  {
    id: "r2",
    name: "Ishita Verma",
    rank: "AIR 38",
    exam: "NEET UG",
    score: "705 / 720 Marks",
    batch: "Yakeen NEET Rankers Batch",
    quote: "NCERT line-by-line revision sheets and 30 mock OMR tests gave me complete confidence.",
    initials: "IV",
  },
  {
    id: "r3",
    name: "Karanveer Singh",
    rank: "AIR 72",
    exam: "JEE Main",
    score: "99.94 %ile",
    batch: "Arjuna + Lakshya 2-Year",
    quote: "Kota-level concepts explained at affordable fees with zero doubt backlog.",
    initials: "KS",
  },
  {
    id: "r4",
    name: "Niharika Iyer",
    rank: "99.2%",
    exam: "CBSE Class 12",
    score: "100/100 Physics & Maths",
    batch: "Sankalp Boards Mastery",
    quote: "Answer presentation workshops and solved PYQ banks made board exams effortless.",
    initials: "NI",
  },
];

export const FACULTY_TEAM: FacultyMember[] = [
  {
    id: "f1",
    name: "Er. Vikramaditya Rao",
    role: "Head of Physics",
    subject: "Physics (JEE Adv)",
    credentials: "B.Tech, IIT Delhi • Ex-Kota Senior Faculty",
    experience: "14+ Years • Mentored 400+ Top-1000 Rankers",
    initials: "VR",
    accentBg: "bg-blue-700",
  },
  {
    id: "f2",
    name: "Dr. Ananya Deshmukh",
    role: "Head of Biology",
    subject: "Botany & Zoology (NEET)",
    credentials: "MBBS, AIIMS New Delhi • Author",
    experience: "11+ Years • 95% NCERT Strike-Rate Modules",
    initials: "AD",
    accentBg: "bg-violet-700",
  },
  {
    id: "f3",
    name: "Prof. Siddharth Nair",
    role: "Dean of Mathematics",
    subject: "Calculus & Algebra (JEE)",
    credentials: "M.Tech, IIT Bombay • Olympiad Mentor",
    experience: "13+ Years • Visual Problem-Solving Specialist",
    initials: "SN",
    accentBg: "bg-indigo-700",
  },
  {
    id: "f4",
    name: "Dr. Prateek Chaturvedi",
    role: "Lead Chemistry Faculty",
    subject: "Organic & Physical Chem",
    credentials: "Ph.D. IIT Kanpur • Ex-Allen Faculty",
    experience: "12+ Years • Mechanism-First Teaching",
    initials: "PC",
    accentBg: "bg-emerald-700",
  },
];

export const FREE_RESOURCES: StudyResource[] = [
  {
    id: "res1",
    slug: "formula-vault",
    title: "JEE & NEET Master Formula Handbook",
    tag: "Free PDF",
    itemsCount: "180+ Pages",
    description: "Chapter-wise Physics, Chemistry & Maths crisp revision sheets for last-minute prep.",
    category: "Formula Vault",
  },
  {
    id: "res2",
    slug: "pyq-archive",
    title: "Last 10 Years Solved PYQs (2016–2026)",
    tag: "With Video Sol.",
    itemsCount: "4,500+ Qs",
    description: "Shift-wise JEE Main, JEE Advanced & NEET UG previous papers with detailed solutions.",
    category: "PYQ Archive",
  },
  {
    id: "res3",
    slug: "ncert-vault",
    title: "NCERT Line-by-Line Highlighted Notes",
    tag: "NEET Must-Have",
    itemsCount: "38 Chapters",
    description: "Color-coded Biology & Inorganic Chemistry diagrams directly mapped to exam questions.",
    category: "NCERT Vault",
  },
  {
    id: "res4",
    slug: "daily-quiz",
    title: "Daily Free Rankers Mini-Quiz (CBT)",
    tag: "Live Daily",
    itemsCount: "15 Qs / Day",
    description: "15-minute daily speed & accuracy test with instant leaderboard and solutions.",
    category: "Daily Practice",
  },
];

export const SAMPLE_CBT_QUESTIONS: SampleQuestion[] = [
  {
    id: 1,
    subject: "Physics • Electrostatics",
    question:
      "A point charge +q is placed at the centre of a cube of side a. What is the electric flux passing through one face of the cube?",
    options: ["q / ε₀", "q / 6ε₀", "q / 4ε₀", "Zero"],
    correctIndex: 1,
    explanation:
      "By Gauss's Law, total flux through all 6 symmetric faces is q/ε₀, so flux through a single face is q / (6ε₀).",
  },
  {
    id: 2,
    subject: "Chemistry • Chemical Bonding",
    question: "Which of the following molecules has a trigonal planar geometry with zero dipole moment?",
    options: ["NH₃", "BF₃", "PF₃", "CHCl₃"],
    correctIndex: 1,
    explanation:
      "BF₃ is sp² hybridized with three identical B–F bonds at 120°, making it trigonal planar and nonpolar (μ = 0).",
  },
  {
    id: 3,
    subject: "Mathematics • Calculus",
    question: "What is the value of the definite integral ∫₀^(π/2) [sin x / (sin x + cos x)] dx?",
    options: ["π / 2", "π / 4", "π / 8", "1"],
    correctIndex: 1,
    explanation:
      "Using King's property I = ∫₀^(π/2) f(π/2 − x) dx, adding 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.",
  },
];
