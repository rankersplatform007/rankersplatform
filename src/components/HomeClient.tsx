"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Flame,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import {
  BATCH_COURSES,
  BatchCourse,
  EXAM_CATEGORIES,
  ExamCategory,
  FACULTY_TEAM,
  FREE_RESOURCES,
  TOP_RANKERS,
} from "@/data/platformData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CbtPreview } from "@/components/CbtPreview";
import {
  BatchEnrollModal,
  DemoLectureModal,
  ScholarshipModal,
  StudentLoginModal,
} from "@/components/PlatformModals";

export function HomeClient() {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>("all");
  const [heroTrack, setHeroTrack] = useState<"jee" | "neet" | "foundation" | "boards">("jee");
  const [ecosystemTab, setEcosystemTab] = useState<"lectures" | "notes" | "cbt" | "doubts">("cbt");
  const [demoCourse, setDemoCourse] = useState<BatchCourse | null>(null);
  const [enrollCourse, setEnrollCourse] = useState<BatchCourse | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scholarshipOpen, setScholarshipOpen] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const filteredBatches =
    selectedCategory === "all"
      ? BATCH_COURSES
      : BATCH_COURSES.filter((b) => b.category === selectedCategory);

  const heroTrackCourse =
    BATCH_COURSES.find((b) => b.category === heroTrack) ?? BATCH_COURSES[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        onOpenLogin={() => setLoginOpen(true)}
        onOpenScholarship={() => setScholarshipOpen(true)}
        onOpenDemo={() => setDemoCourse(BATCH_COURSES[0])}
      />

      {/* HERO SECTION (Allen trust + PW energy) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white bg-grid-pattern border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 shadow-xs text-xs font-bold text-indigo-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Trusted by 45,000+ Students • Admissions Open for 2026–27 Batches
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 leading-[1.12]">
                Where{" "}
                <span className="bg-gradient-to-r from-[#0F296B] via-indigo-700 to-violet-700 bg-clip-text text-transparent">
                  Kota-Level Rigor
                </span>{" "}
                Meets Affordable Learning
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Prepare for <strong className="text-slate-900">IIT JEE, NEET UG, Olympiads &amp; Boards</strong>{" "}
                with structured live classes, Daily Practice Problems (DPPs), 24×7 doubt solving, and
                All India NTA-pattern CBT test series—built for every aspiring ranker.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#batches"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-600/20 hover:opacity-95 transition-all"
                >
                  Explore Live Batches <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setDemoCourse(heroTrackCourse)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm sm:text-base border border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all cursor-pointer"
                >
                  <PlayCircle className="w-5 h-5 text-indigo-700" />
                  Watch Free Demo Lecture
                </button>
              </div>

              {/* 4 Key Proof Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {[
                  { value: "45K+", label: "Active Students", accent: "text-indigo-700" },
                  { value: "1,850+", label: "IIT & AIIMS Picks", accent: "text-emerald-700" },
                  { value: "99.4%", label: "NCERT Strike Rate", accent: "text-violet-700" },
                  { value: "₹2,499", label: "Batches Starting", accent: "text-amber-600" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white border border-slate-200/90 px-4 py-3 shadow-xs"
                  >
                    <p className={`text-xl sm:text-2xl font-extrabold ${stat.accent}`}>{stat.value}</p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Allen-Style Goal & Demo Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden">
                <div className="bg-gradient-to-r from-[#0F296B] via-indigo-800 to-violet-800 px-6 py-4 text-white flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Quick Goal Selector
                    </p>
                    <h2 className="text-base font-extrabold">Find Your Rankers Batch</h2>
                  </div>
                  <Target className="w-6 h-6 text-amber-300" />
                </div>

                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: "jee", label: "IIT JEE" },
                        { id: "neet", label: "NEET UG" },
                        { id: "foundation", label: "Class 8–10" },
                        { id: "boards", label: "Boards 11–12" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setHeroTrack(t.id)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          heroTrack === t.id
                            ? "bg-indigo-700 text-white border-indigo-700 shadow-xs"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Highlighted Recommended Batch */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                        {heroTrackCourse.targetYear} • {heroTrackCourse.language}
                      </span>
                      <span className="text-xs font-bold text-emerald-700">
                        {heroTrackCourse.startDate}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {heroTrackCourse.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">{heroTrackCourse.subtitle}</p>
                    </div>

                    <ul className="space-y-1.5">
                      {heroTrackCourse.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-extrabold text-slate-900">
                          ₹{heroTrackCourse.price.toLocaleString("en-IN")}
                        </span>
                        <span className="ml-1.5 text-xs line-through text-slate-400">
                          ₹{heroTrackCourse.originalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnrollCourse(heroTrackCourse)}
                        className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 cursor-pointer"
                      >
                        View Syllabus →
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <button
                      type="button"
                      onClick={() => setScholarshipOpen(true)}
                      className="font-bold text-amber-600 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Claim up to 90% Scholarship
                    </button>
                    <Link href="/portal" className="font-bold text-indigo-700 hover:underline">
                      Preview Portal →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXAM CATEGORIES & BATCHES (PW-Style Course Explorer) */}
      <section id="batches" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              Structured Programs 2026–28
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-1">
              Explore Our Flagship Batches
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Choose your exam goal—every batch includes live classes, DPPs, PDF notes &amp; All India Tests.
            </p>
          </div>
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-800 shrink-0"
          >
            See Student Classroom Experience <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {EXAM_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-br from-[#0F296B] to-indigo-700 text-white border-indigo-700 shadow-md shadow-indigo-500/15"
                    : "bg-slate-50/80 text-slate-800 border-slate-200 hover:border-indigo-300 hover:bg-white"
                }`}
              >
                <p className="text-sm font-extrabold">{cat.label}</p>
                <p className={`text-[11px] mt-0.5 ${active ? "text-indigo-100" : "text-slate-500"}`}>
                  {cat.classes}
                </p>
              </button>
            );
          })}
        </div>

        {/* Batch Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBatches.map((course) => {
            const discountPct = Math.round(
              ((course.originalPrice - course.price) / course.originalPrice) * 100
            );

            return (
              <article
                key={course.id}
                className="group bg-white rounded-3xl border border-slate-200 hover:border-indigo-300 shadow-xs hover:shadow-xl hover:shadow-indigo-900/5 transition-all flex flex-col overflow-hidden"
              >
                {/* Card Top Gradient Header */}
                <div className={`bg-gradient-to-r ${course.accentGradient} p-5 text-white`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                      {course.mode}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                      {course.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">{course.title}</h3>
                  <p className="text-xs text-white/85 mt-1">{course.subtitle}</p>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600" /> {course.startDate}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100">{course.language}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold">
                        {course.targetYear}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {course.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-extrabold text-slate-950">
                          ₹{course.price.toLocaleString("en-IN")}
                        </span>
                        <span className="ml-2 text-xs line-through text-slate-400">
                          ₹{course.originalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
                        {discountPct}% OFF
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDemoCourse(course)}
                        className="py-2.5 px-3 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4" /> Watch Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => setEnrollCourse(course)}
                        className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 hover:opacity-95 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer"
                      >
                        Explore &amp; Enroll
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ALLEN-STYLE HALL OF FAME / RESULTS BAND */}
      <section id="results" className="bg-gradient-to-br from-slate-950 via-[#0F296B] to-indigo-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5" /> Hall of Fame • Proven Outcomes
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">
                Consistent Top Ranks Across India
              </h2>
              <p className="text-sm sm:text-base text-indigo-100/80 mt-1.5 max-w-2xl">
                Built on weekly cumulative testing, personal error notebooks, and disciplined revision cycles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setScholarshipOpen(true)}
              className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm hover:bg-amber-300 transition-colors shrink-0 cursor-pointer"
            >
              Aim for Next Rank →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOP_RANKERS.map((ranker) => (
              <div
                key={ranker.id}
                className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950 font-extrabold flex items-center justify-center text-base">
                      {ranker.initials}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-amber-300">{ranker.rank}</p>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                        {ranker.exam}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{ranker.name}</h3>
                    <p className="text-xs font-semibold text-emerald-300">{ranker.score}</p>
                    <p className="text-[11px] text-indigo-200/80 mt-0.5">{ranker.batch}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-200/90 leading-relaxed italic border-t border-white/10 pt-3">
                  &ldquo;{ranker.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM ECOSYSTEM + INTERACTIVE CBT MOCK TEST */}
      <section id="ecosystem" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              Complete Learning Ecosystem
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-1">
              Everything a Ranker Needs in One Place
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Experience live lectures, instant PDF notes, our NTA-pattern CBT test engine, and
              mentor doubt support—try the interactive test below!
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {(
              [
                { id: "cbt", label: "NTA CBT Test Engine", icon: Award, sub: "Try 3-Q Demo Live" },
                { id: "lectures", label: "HD Live & Recorded", icon: Video, sub: "Low-data adaptive" },
                { id: "notes", label: "DPPs & Class Notes", icon: FileText, sub: "Zero-wait PDFs" },
                { id: "doubts", label: "24×7 Doubt Engine", icon: MessageSquareHeart, sub: "Faculty-verified" },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = ecosystemTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEcosystemTab(tab.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                    active
                      ? "bg-white border-indigo-600 shadow-md ring-2 ring-indigo-600/15"
                      : "bg-white/70 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      active ? "bg-indigo-700 text-white" : "bg-indigo-50 text-indigo-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">{tab.label}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{tab.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {ecosystemTab === "cbt" && <CbtPreview />}

          {ecosystemTab === "lectures" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
                  Adaptive Lecture Player
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Buffer-Free HD Classes on Any Connection
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Students can attend live polls, revise at 1.25x–2x speed, bookmark tough derivations,
                  and jump straight to any chapter topic without wasting data.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setDemoCourse(BATCH_COURSES[0])}
                    className="px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 cursor-pointer"
                  >
                    Launch Demo Player
                  </button>
                  <Link
                    href="/portal"
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50"
                  >
                    Open Full Student Portal →
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950 text-white p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Physics • Electrostatics</span>
                  <span className="text-emerald-400 font-bold">1080p / 360p Auto</span>
                </div>
                <div className="py-6 text-center">
                  <PlayCircle className="w-14 h-14 text-indigo-400 mx-auto mb-2" />
                  <p className="font-bold">Protected Streaming + Timestamp Bookmarks</p>
                </div>
              </div>
            </div>
          )}

          {ecosystemTab === "notes" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Annotated Class Slides",
                  desc: "Exact board PDF uploaded within 15 minutes after every live class ends.",
                  icon: FileText,
                },
                {
                  title: "Daily Practice Problems (DPPs)",
                  desc: "15 graded questions after every lecture with difficulty tags & video solutions.",
                  icon: Layers,
                },
                {
                  title: "Fast Edge Downloads",
                  desc: "Zero-lag PDF delivery powered by global edge caching for smooth mobile study.",
                  icon: Download,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <Icon className="w-6 h-6 text-indigo-700" />
                    <h4 className="font-extrabold text-slate-900">{card.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          )}

          {ecosystemTab === "doubts" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  Zero Doubt Backlog
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Timestamped Lecture Doubts &amp; Dedicated Mentors
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Stuck on a numerical or concept at minute 24:10? Post your question directly inside
                  the lecture or DPP sheet and receive verified step-by-step explanations.
                </p>
              </div>
              <Link
                href="/portal"
                className="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 shrink-0"
              >
                Try Doubt Box in Portal →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FREE STUDY RESOURCES VAULT */}
      <section id="resources" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Free for All Students
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-1">
              Free Study Material &amp; PYQ Vault
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Start learning today with curated formula sheets, solved previous year papers, and NCERT highlights.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FREE_RESOURCES.map((res) => {
            const isDownloaded = downloadedId === res.id;
            return (
              <div
                key={res.id}
                className="rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 p-5 flex flex-col justify-between space-y-4 shadow-xs transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{res.itemsCount}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{res.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{res.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDownloadedId(res.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isDownloaded
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-slate-100 hover:bg-indigo-700 hover:text-white text-slate-800"
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Sample Unlocked in Portal
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" /> Access {res.category}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* KOTA & IIT/AIIMS FACULTY */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              Mentors Who Build Rankers
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-1">
              Learn From IIT, AIIMS &amp; Kota Senior Faculty
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACULTY_TEAM.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-14 h-14 rounded-2xl ${fac.accentBg} text-white font-extrabold text-lg flex items-center justify-center shrink-0`}
                  >
                    {fac.initials}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{fac.name}</h3>
                    <p className="text-xs font-bold text-indigo-700">{fac.role}</p>
                  </div>
                </div>
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <p className="font-semibold text-slate-800">{fac.subject}</p>
                  <p>{fac.credentials}</p>
                  <p className="text-emerald-700 font-semibold">{fac.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOLARSHIP + PORTAL LAUNCH BANNER */}
      <section id="scholarship" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F296B] via-indigo-700 to-violet-700 text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold">
              <Flame className="w-4 h-4" /> RPSAT 2027 • Limited-Time Fee Waiver
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Not Sure Which Batch Fits You? Get Free Academic Counseling + Up to 90% Scholarship
            </h2>
            <p className="text-sm sm:text-base text-indigo-100">
              Speak with an academic mentor or preview our Student Learning Portal right now.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-indigo-100">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> 100% Online &amp; Flexible
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-amber-300" /> Personal Rank Mentor
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-sky-300" /> Free Sample Notes
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => setScholarshipOpen(true)}
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm text-center transition-colors cursor-pointer"
            >
              Register Free for RPSAT →
            </button>
            <Link
              href="/portal"
              className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
            >
              <GraduationCap className="w-4 h-4" /> Preview Student Portal
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Interactive Modals */}
      <DemoLectureModal
        course={demoCourse}
        onClose={() => setDemoCourse(null)}
        onEnroll={(course) => setEnrollCourse(course)}
      />
      <BatchEnrollModal course={enrollCourse} onClose={() => setEnrollCourse(null)} />
      <StudentLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <ScholarshipModal open={scholarshipOpen} onClose={() => setScholarshipOpen(false)} />
    </div>
  );
}
