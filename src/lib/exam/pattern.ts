import type { SectionId } from "@/lib/questions/types";

/**
 * Infosys SE online test pattern as reported for recent campus drives (2024–2026).
 * Sources disagree slightly (some list a separate 5-question grammar section, some list the
 * essay at 10 or 20 minutes), so this is the most commonly reported version. Edit freely.
 *
 *   Reasoning   15 Q / 25 min      Mathematical 10 Q / 35 min     Verbal 20 Q / 20 min
 *   Pseudocode   5 Q / 10 min      Puzzles       4 Q / 10 min     Writing 1 essay / 20 min
 *
 * No negative marking; each section has its own cut-off and its own timer, and you cannot
 * return to a section once it is submitted.
 */
export interface SectionSpec {
  section: SectionId;
  questions: number;
  minutes: number;
  /**
   * Optional, per exam: topic id → weight for this section. When set, only these topics are served
   * (at these weights) instead of every topic of the section at its default weight.
   */
  topics?: Record<string, number>;
}

export const INFOSYS_SE_PATTERN: SectionSpec[] = [
  { section: "reasoning", questions: 15, minutes: 25 },
  { section: "math", questions: 10, minutes: 35 },
  { section: "verbal", questions: 20, minutes: 20 },
  { section: "pseudocode", questions: 5, minutes: 10 },
  { section: "puzzle", questions: 4, minutes: 10 },
  { section: "writing", questions: 1, minutes: 20 },
];

/**
 * Deloitte National Level Assessment (NLA), used for the Cyber Gurukul · Analyst Trainee drives
 * (2024–2027 batches). Deloitte does not publish the paper; this follows the pattern that prep sites
 * and candidate write-ups agree on (PrepInsta, Tech6Sense, onlinestudy4u, GeeksforGeeks, Nov 2026):
 * HirePro, 90 min, five sections each with its own timer (no going back), no negative marking.
 *
 *   English 13 Q (10 MCQ + 3 fill-ups) / 13 min   Reasoning 12 Q / 12 min   Quant 10 Q / 10 min
 *   Technical 30 Q / 30 min   Coding 2 Q (1 nugget + 1 program) / 25 min
 *
 * Topic weights per section mirror the questions reported from real papers:
 *  - English: error spotting, sentence correction, fill-ups, voice, para jumble, synonym/antonym,
 *    one-word substitution; one short RC passage.
 *  - Reasoning: letter puzzles, statement/assumption/conclusion, series, coding, blood relations,
 *    data sufficiency, direction, arrangement, syllogism. No clocks or calendars reported.
 *  - Quant: profit & loss, P&C, probability, time & work, speed/trains, mixtures, number system,
 *    interest, percentages, averages, mensuration. No data interpretation charts.
 *  - Technical: networking & cyber security dominate, then DBMS/SQL, programming & OOP,
 *    software testing, OS, cloud, computer fundamentals.
 *  - Coding: one short "nugget" (arrays/strings/maths, the PYQ types) and one medium program, judged on
 *    hidden tests in C++ or Java (the real test also allows C and Python). See lib/code/problems.ts.
 * Difficulty is easy to medium throughout, so the mock runs at the realistic (standard) tier.
 */
export const DELOITTE_NLA_PATTERN: SectionSpec[] = [
  { section: "verbal", questions: 13, minutes: 13, topics: { "v-correction": 3, "v-fill": 3, "v-error": 2, "v-vocab": 2, "v-jumble": 1, "v-voice": 1, "v-oneword": 1 } },
  {
    section: "reasoning",
    questions: 12,
    minutes: 12,
    topics: { "r-alpha": 3, "r-statement": 3, "r-series": 2, "r-coding": 2, "r-blood": 2, "r-ds": 2, "r-direction": 1, "r-seating": 1, "r-syllogism": 1, "r-odd": 1, "r-ranking": 1 },
  },
  {
    section: "math",
    questions: 10,
    minutes: 10,
    topics: { "m-profit": 3, "m-pnc": 3, "m-prob": 3, "m-timework": 3, "m-speed": 3, "m-ratio": 2, "m-number": 2, "m-interest": 2, "m-percent": 2, "m-average": 1, "m-mensuration": 1, "m-algebra": 1 },
  },
  {
    section: "technical",
    questions: 30,
    minutes: 30,
    topics: { "t-security": 5, "t-networks": 5, "t-dbms": 4, "t-programming": 4, "t-testing": 3, "t-os": 2, "t-cloud": 2, "t-fundamentals": 2 },
  },
  { section: "coding", questions: 2, minutes: 25, topics: { "c-nugget": 1, "c-program": 1 } },
];

/**
 * Cognizant GenC 2027 campus drive. The official student brochure (Dec 2026) gives the process and the skill clusters:
 *   Round 1 (online): communication and aptitude assessment. Round 2 (offline, on a platform): technical assessment.
 *   Round 3 (offline): technical interview. One attempt per assessment; all three assessments are mandatory.
 *   Skill Cluster 1 (default): Java, ANSI SQL, HTML, CSS, JavaScript, Gen AI — 85% of questions on Java and ANSI SQL.
 *   Skill Cluster 2: Python, ANSI SQL, Cloud fundamentals, Gen AI — 85% on Python and ANSI SQL.
 *   Skill Cluster 3: C#, ANSI SQL, HTML, CSS, JavaScript, Gen AI — not simulated (no C# judge yet).
 * The brochure gives no section sizes or timers, so those still follow candidate reports from the Nov–Dec 2025 drive
 * (GeeksforGeeks, PrepInsta, PlacementPreparation):
 *
 *   Aptitude ~80 min: Quant 25 / 30 min, Logical 30 / 35 min, Verbal 15 / 15 min
 *   Games 50 min: 4 games picked from a larger set (PrepInsta 2025). Simulated as 6 MCQ rounds each of
 *   Geo-Sudo, Switch, Digit and Motion challenge (see lib/questions/games.ts).
 *   Technical 120 min, one timer: 2 coding + 2 SQL queries + 30 MCQs. The MCQ mix follows the 2027 clusters
 *   (lib/questions/genc-2027.ts): Java cluster 29 of 34 questions on Java/SQL (85%), 5 on HTML/CSS/JS and Gen AI;
 *   Python cluster 29 on Python/SQL, 5 on cloud and Gen AI.
 *
 * Not simulated yet: the AI communication round (speaking), and the Grid and Inductive games.
 * No negative marking.
 */
const GENC_APTITUDE: SectionSpec[] = [
  {
    section: "math",
    questions: 25,
    minutes: 30,
    topics: { "m-profit": 3, "m-timework": 3, "m-speed": 3, "m-percent": 3, "m-number": 2, "m-average": 2, "m-ratio": 2, "m-interest": 2, "m-pnc": 1, "m-prob": 1, "m-progression": 1, "m-mensuration": 1, "m-algebra": 1 },
  },
  {
    section: "reasoning",
    questions: 30,
    minutes: 35,
    topics: { "r-series": 4, "r-coding": 4, "r-blood": 3, "r-direction": 3, "r-seating": 3, "r-syllogism": 3, "r-ds": 2, "r-odd": 2, "r-ranking": 2, "r-alpha": 2, "r-statement": 2 },
  },
  { section: "verbal", questions: 15, minutes: 15, topics: { "v-correction": 4, "v-fill": 4, "v-vocab": 3, "v-error": 2, "v-jumble": 2 } },
  { section: "game", questions: 24, minutes: 50, topics: { "g-geosudo": 6, "g-switch": 6, "g-digit": 6, "g-motion": 6 } },
];

export const COGNIZANT_GENC_PATTERN: SectionSpec[] = [
  ...GENC_APTITUDE,
  // 2 + 2 + 15 + 6 + 4 = 29 of 34 on Java and SQL (85%); 3 HTML/CSS/JS + 2 Gen AI.
  { section: "technical", questions: 34, minutes: 120, topics: { "c-genc": 2, "c-sql": 2, "t-debug-c1": 15, "t-java": 6, "t-dbms": 4, "t-web": 3, "t-genai": 2 } },
];

export const COGNIZANT_GENC_PYTHON_PATTERN: SectionSpec[] = [
  ...GENC_APTITUDE,
  // 2 + 2 + 15 + 6 + 4 = 29 of 34 on Python and SQL (85%); 3 cloud + 2 Gen AI.
  { section: "technical", questions: 34, minutes: 120, topics: { "c-genc": 2, "c-sql": 2, "t-debug-c2": 15, "t-python": 6, "t-dbms": 4, "t-cloud": 3, "t-genai": 2 } },
];

/**
 * Difficulty of a mock: the share of each section's questions served from the hard tier
 * (see lib/questions/hard.ts), drawn at random within the range for every section of every mock.
 * Topics without a hard tier always stay standard, so a section can fall short of the range until
 * more topics get one.
 */
/** "max" (every question from the hard tier where one exists) is for built-in mocks only; the admin form offers the other three. */
export type ExamLevel = "realistic" | "normal" | "hard" | "max";
export const HARD_SHARE_BY_LEVEL: Record<ExamLevel, readonly [min: number, max: number]> = { realistic: [0, 0], normal: [0.3, 0.5], hard: [0.7, 0.8], max: [1, 1] };

/** Exams students can take as full mocks. Add an entry when a new company's pattern exists. */
export const EXAMS = [
  { id: "infosys-se", company: "Infosys", name: "Systems Engineer (SE) online test · Mock 1", short: "Infosys SE 1", pattern: INFOSYS_SE_PATTERN, level: "normal" as ExamLevel, note: null },
  {
    id: "infosys-se-hard",
    company: "Infosys",
    name: "Systems Engineer (SE) online test · Mock 2 (Hard)",
    short: "Infosys SE 2 Hard",
    pattern: INFOSYS_SE_PATTERN,
    level: "hard" as ExamLevel,
    note: "Hard mode: same pattern and timers, but multi-step questions designed with traps. Expect a lower score than in Mock 1 — that's the point.",
  },
  {
    id: "deloitte-nla",
    company: "Deloitte",
    name: "Cyber Gurukul · Analyst Trainee (NLA)",
    short: "Deloitte NLA",
    pattern: DELOITTE_NLA_PATTERN,
    level: "realistic" as ExamLevel,
    note: "The last section is coding: one short problem and one medium one, 25 minutes, judged on hidden tests. Write C++ or Java here (the real test also allows C and Python). The reported cut-off is 1 of 2.",
  },
  {
    id: "cognizant-genc",
    company: "Cognizant",
    name: "GenC · GenC Pro · GenC Next — Java cluster",
    short: "Cognizant GenC (Java)",
    pattern: COGNIZANT_GENC_PATTERN,
    // Deliberately above the real paper (1.5–2×): most questions come from the hard tier.
    level: "hard" as ExamLevel,
    note: "2027 drive (Skill Cluster 1), pitched 1.5–2× harder than the real paper so the real one feels easy. Aptitude first, then one 120-minute technical round: 2 coding problems and 2 SQL queries judged on hidden tests, 15 code-debugging MCQs (Java, JavaScript, SQL), 10 Java/SQL MCQs and 5 on HTML/CSS/JavaScript and Gen AI. 85% of the technical round is Java and SQL, as in the brochure. A 50-minute game round (Geo-Sudo, Switch, Digit and Motion challenges) sits between aptitude and technical. The AI communication round and the Grid and Inductive games are not simulated yet.",
  },
  {
    id: "cognizant-genc-python",
    company: "Cognizant",
    name: "GenC · GenC Pro · GenC Next — Python cluster",
    short: "Cognizant GenC (Python)",
    pattern: COGNIZANT_GENC_PYTHON_PATTERN,
    level: "hard" as ExamLevel,
    note: "Pitched 1.5–2× harder than the real paper. Same aptitude and game rounds, then the technical round for Skill Cluster 2 (Python, SQL, cloud, Gen AI): 2 coding problems (solve them in Python) and 2 SQL queries judged on hidden tests, 15 code-debugging MCQs (Python, SQL), 10 Python/SQL MCQs and 5 on cloud and Gen AI.",
  },
  {
    id: "cognizant-genc-hard",
    company: "Cognizant",
    name: "GenC · GenC Pro · GenC Next — Java cluster (Extreme)",
    short: "Cognizant GenC (Java) Extreme",
    pattern: COGNIZANT_GENC_PATTERN,
    level: "max" as ExamLevel,
    note: "Extreme mode: same pattern and timers as the Java mock, but every aptitude, game, verbal and technical MCQ comes from the hard tier (multi-step, trap options, bigger grids and mazes). Clear this and the real paper feels easy.",
  },
  {
    id: "cognizant-genc-python-hard",
    company: "Cognizant",
    name: "GenC · GenC Pro · GenC Next — Python cluster (Extreme)",
    short: "Cognizant GenC (Python) Extreme",
    pattern: COGNIZANT_GENC_PYTHON_PATTERN,
    level: "max" as ExamLevel,
    note: "Extreme mode: same pattern and timers as the Python mock, with every MCQ from the hard tier.",
  },
] as const;
/**
 * Cognizant GenC as three separate papers, taken whenever the student likes and combined afterwards
 * (lib/exam/runs.ts). They reuse the sections of the one-sitting GenC mocks above:
 *   Communication = the verbal round (15 Q) plus an optional essay
 *   Aptitude      = quant, logical and the game rounds
 *   Coding        = the 120-minute technical round (coding + SQL + debugging + tech MCQs), Java or Python cluster
 * Not listed anywhere: students reach them through /genc.
 */
const GENC_COMMUNICATION: SectionSpec[] = [GENC_APTITUDE.find((s) => s.section === "verbal")!, { section: "writing", questions: 1, minutes: 20 }];
const GENC_APTITUDE_PAPER: SectionSpec[] = GENC_APTITUDE.filter((s) => s.section !== "verbal");
const gencCoding = (full: SectionSpec[]): SectionSpec[] => full.filter((s) => s.section === "technical");
const GENC_PAPER_NOTE = "Pitched 1.5–2× harder than the real paper. Part of the Cognizant GenC 2027 drive: take the three papers whenever you like and your combined score appears once all three are done. In the real drive, Communication and Aptitude are Round 1 (online) and the technical paper is Round 2 (offline), with one attempt each.";

export const PAPER_EXAMS = [
  { id: "genc-communication", company: "Cognizant", name: "GenC · Communication paper", short: "GenC Communication", pattern: GENC_COMMUNICATION, level: "hard" as ExamLevel, note: GENC_PAPER_NOTE },
  { id: "genc-aptitude", company: "Cognizant", name: "GenC · Aptitude paper", short: "GenC Aptitude", pattern: GENC_APTITUDE_PAPER, level: "hard" as ExamLevel, note: GENC_PAPER_NOTE },
  { id: "genc-coding-java", company: "Cognizant", name: "GenC · Technical paper (Skill Cluster 1: Java, SQL, web, Gen AI)", short: "GenC Coding (Java)", pattern: gencCoding(COGNIZANT_GENC_PATTERN), level: "hard" as ExamLevel, note: GENC_PAPER_NOTE },
  { id: "genc-coding-python", company: "Cognizant", name: "GenC · Technical paper (Skill Cluster 2: Python, SQL, cloud, Gen AI)", short: "GenC Coding (Python)", pattern: gencCoding(COGNIZANT_GENC_PYTHON_PATTERN), level: "hard" as ExamLevel, note: GENC_PAPER_NOTE },
] as const;

export type ExamId = (typeof EXAMS)[number]["id"];
export const EXAM_BY_ID = new Map<string, (typeof EXAMS)[number]>(EXAMS.map((e) => [e.id, e]));

/**
 * Infosys does not publish cut-offs. These are practice targets (fraction correct per section)
 * based on what candidates commonly report being "safe". Treat them as a goal, not a fact.
 */
export const PRACTICE_TARGETS: Partial<Record<SectionId, number>> = {
  reasoning: 0.6,
  math: 0.6,
  verbal: 0.65,
  pseudocode: 0.6,
  puzzle: 0.5,
  game: 0.5,
  technical: 0.6,
  coding: 0.5,
};

/** Auto-submit the mock after this many proctoring violations. */
export const MAX_VIOLATIONS = 3;

/** Grace period for answers that arrive just after a section timer ends (network latency). */
export const SUBMIT_GRACE_MS = 5000;

/**
 * The open test page checks in every HEARTBEAT_MS. No check-in for LEFT_AFTER_MS means the student
 * left, and the test is scored as it stands, but only when that is seen from elsewhere: the dashboard,
 * starting another test, or reopening the test page. A request from the still-open page (a check-in or
 * an answer after the network comes back) never submits it: a network drop is not leaving.
 */
export const HEARTBEAT_MS = 30 * 1000;
export const LEFT_AFTER_MS = 10 * 60 * 1000;
