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
  X,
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
import { DEFAULT_UPDATES, formatBytes, type ContentItem } from "@/lib/contentTypes";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CbtPreview } from "@/components/CbtPreview";
import { UpdatesCarousel } from "@/components/UpdatesCarousel";
import { ModernPdfViewer } from "@/components/ModernPdfViewer";
import {
  BatchEnrollModal,
  DemoLectureModal,
  ScholarshipModal,
  StudentLoginModal,
} from "@/components/PlatformModals";

interface HomeClientProps {
  initialUpdates?: ContentItem[];
  initialFreeZone?: ContentItem[];
}

export function HomeClient({
  initialUpdates,
  initialFreeZone = [],
}: HomeClientProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>("all");
  const [heroTrack, setHeroTrack] = useState<"jee" | "neet" | "foundation" | "boards">("jee");
  const [ecosystemTab, setEcosystemTab] = useState<"lectures" | "notes" | "cbt" | "doubts">("cbt");
  const [demoCourse, setDemoCourse] = useState<BatchCourse | null>(null);
  const [enrollCourse, setEnrollCourse] = useState<BatchCourse | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scholarshipOpen, setScholarshipOpen] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [activePdfItem, setActivePdfItem] = useState<ContentItem | null>(null);

  const updates = initialUpdates && initialUpdates.length > 0 ? initialUpdates : DEFAULT_UPDATES;

  const filteredBatches =
    selectedCategory === "all"
      ? BATCH_COURSES
      : BATCH_COURSES.filter((b) => b.category === selectedCategory);

  const heroTrackCourse =
    BATCH_COURSES.find((b) => b.category === heroTrack) ?? BATCH_COURSES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0B1530]">
      <Navbar
        onOpenLogin={() => setLoginOpen(true)}
        onOpenScholarship={() => setScholarshipOpen(true)}
        onOpenDemo={() => setDemoCourse(BATCH_COURSES[0])}
      />

      {/* LATEST UPDATES CAROUSEL — Right after Navbar */}
      <UpdatesCarousel
        updates={updates}
        onOpenPdf={(item) => setActivePdfItem(item)}
        onOpenScholarship={() => setScholarshipOpen(true)}
      />

      {/* QUICK EXAM CATEGORY STRIP — Below Slide Section */}
      <section aria-label="Exam Tracks" className="bg-[#F6F8FC] py-3.5 sm:py-4 border-b border-[#E6EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-[#E6EAF2] px-3 sm:px-6 py-2.5 shadow-2xs flex flex-wrap items-center justify-center lg:justify-between gap-2 sm:gap-3 lg:gap-4">
            {[
              { emoji: "🩺", label: "NEET UG", cat: "neet" as const, target: "#batches" },
              { emoji: "⚙️", label: "JEE Main", cat: "jee" as const, target: "#batches" },
              { emoji: "🚀", label: "JEE Advanced", cat: "jee" as const, target: "#batches" },
              { emoji: "🌱", label: "Foundation 9–10", cat: "foundation" as const, target: "#batches" },
              { emoji: "📝", label: "Test Series", cat: "test-series" as const, target: "#batches" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.target}
                onClick={() => setSelectedCategory(item.cat)}
                className="inline-flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#F6F8FC] lg:bg-transparent hover:bg-[#F6F8FC] transition-colors group"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#EEF4FF] group-hover:bg-[#E0ECFF] flex items-center justify-center text-sm sm:text-base leading-none shrink-0 transition-colors">
                  {item.emoji}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1530] group-hover:text-[#0B84D8] whitespace-nowrap transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HERO SECTION — Moved down below Updates Carousel (Deep Navy #0A1630 + Cyan-to-Saffron Gradient) */}
      <section className="rp-hero-bg text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/20 text-xs font-semibold text-[#DCE4F5]">
                <span className="w-2 h-2 rounded-full bg-[#F7931E] animate-pulse" />
                Trusted by 45,000+ Students • Admissions Open for 2026–27 Batches
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]">
                Study Smart.{" "}
                <span className="rp-grad-text">Rank Higher.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#B9C4DD] max-w-2xl leading-relaxed">
                Prepare for <strong className="text-white">IIT JEE, NEET UG, Olympiads &amp; Boards</strong>{" "}
                with structured live + recorded classes, Daily Practice Problems (DPPs), 24×7 doubt
                solving, and NTA-pattern All India CBT test series.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#batches"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full rp-grad-bg text-white font-bold text-sm sm:text-base shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-all"
                >
                  Explore Live Batches <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setDemoCourse(heroTrackCourse)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/5 text-white font-bold text-sm sm:text-base border border-white/30 hover:bg-white/10 transition-all cursor-pointer"
                >
                  <PlayCircle className="w-5 h-5 text-[#22B8F0]" />
                  Watch Free Demo Lecture
                </button>
              </div>

              {/* 4 Key Proof Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {[
                  { value: "45K+", label: "Active Students", accent: "text-[#22B8F0]" },
                  { value: "1,850+", label: "IIT & AIIMS Picks", accent: "text-[#F7931E]" },
                  { value: "99.4%", label: "NCERT Strike Rate", accent: "text-[#FDC010]" },
                  { value: "₹2,499", label: "Batches Starting", accent: "text-emerald-400" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-xs"
                  >
                    <p className={`text-xl sm:text-2xl font-extrabold ${stat.accent}`}>{stat.value}</p>
                    <p className="text-xs font-medium text-[#9FAACB] mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Goal Selector Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-[#E6EAF2] shadow-2xl overflow-hidden text-[#0B1530]">
                <div className="bg-[#0F1F45] px-6 py-4 text-white flex items-center justify-between border-b border-white/10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F7931E]">
                      Quick Goal Selector
                    </p>
                    <h2 className="text-base font-extrabold">Find Your Rankers Batch</h2>
                  </div>
                  <Target className="w-6 h-6 text-[#22B8F0]" />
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
                            ? "bg-[#0B84D8] text-white border-[#0B84D8] shadow-xs"
                            : "bg-[#F6F8FC] text-[#46516B] border-[#E6EAF2] hover:border-[#0B84D8]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Highlighted Recommended Batch */}
                  <div className="rounded-2xl bg-[#F6F8FC] border border-[#E6EAF2] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-[11px] font-bold">
                        {heroTrackCourse.targetYear} • {heroTrackCourse.language}
                      </span>
                      <span className="text-xs font-bold text-[#16A34A]">
                        {heroTrackCourse.startDate}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-[#0B1530]">
                        {heroTrackCourse.title}
                      </h3>
                      <p className="text-xs text-[#46516B] mt-0.5">{heroTrackCourse.subtitle}</p>
                    </div>

                    <ul className="space-y-1.5">
                      {heroTrackCourse.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#46516B]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 border-t border-[#E6EAF2] flex items-center justify-between">
                      <div>
                        <span className="text-xl font-extrabold text-[#0B1530]">
                          ₹{heroTrackCourse.price.toLocaleString("en-IN")}
                        </span>
                        <span className="ml-1.5 text-xs line-through text-[#8A94AB]">
                          ₹{heroTrackCourse.originalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnrollCourse(heroTrackCourse)}
                        className="px-4 py-2 rounded-full bg-[#F7931E] hover:bg-[#E6830F] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        View Syllabus →
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#8A94AB] pt-1">
                    <button
                      type="button"
                      onClick={() => setScholarshipOpen(true)}
                      className="font-bold text-[#F7931E] hover:text-[#F15A29] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Claim up to 90% Scholarship
                    </button>
                    <Link href="/portal" className="font-bold text-[#0B84D8] hover:underline">
                      Preview Portal →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXAM CATEGORIES & BATCHES */}
      <section id="batches" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F7931E]">
              Structured Programs 2026–28
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
              Explore Our Flagship Batches
            </h2>
            <p className="text-sm sm:text-base text-[#46516B] mt-1.5">
              Choose your exam goal—every batch includes live classes, DPPs, PDF notes &amp; All India Tests.
            </p>
          </div>
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B84D8] hover:underline shrink-0"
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
                    ? "bg-[#0B84D8] text-white border-[#0B84D8] shadow-md shadow-[#0B84D8]/20"
                    : "bg-white text-[#0B1530] border-[#E6EAF2] hover:border-[#0B84D8]"
                }`}
              >
                <p className="text-sm font-extrabold">{cat.label}</p>
                <p className={`text-[11px] mt-0.5 ${active ? "text-sky-100" : "text-[#8A94AB]"}`}>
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
                className="group bg-white rounded-3xl border border-[#E6EAF2] hover:border-[#0B84D8] shadow-xs hover:shadow-xl transition-all flex flex-col overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${course.accentGradient} p-5 text-white`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                      {course.mode}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FDC010] text-[#0A1630] text-[11px] font-extrabold">
                      {course.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">{course.title}</h3>
                  <p className="text-xs text-white/85 mt-1">{course.subtitle}</p>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#46516B]">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6F8FC]">
                        <Calendar className="w-3.5 h-3.5 text-[#0B84D8]" /> {course.startDate}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F6F8FC]">{course.language}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#EEF4FF] text-[#0B84D8] font-bold">
                        {course.targetYear}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {course.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-xs sm:text-sm text-[#46516B]">
                          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E6EAF2] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-extrabold text-[#0B1530]">
                          ₹{course.price.toLocaleString("en-IN")}
                        </span>
                        <span className="ml-2 text-xs line-through text-[#8A94AB]">
                          ₹{course.originalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#E8F8EF] text-[#16A34A] text-xs font-extrabold">
                        {discountPct}% OFF
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDemoCourse(course)}
                        className="py-2.5 px-3 rounded-full border border-[#E6EAF2] hover:border-[#0B84D8] text-[#0B1530] hover:text-[#0B84D8] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 text-[#0B84D8]" /> Watch Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => setEnrollCourse(course)}
                        className="py-2.5 px-3 rounded-full bg-[#F7931E] hover:bg-[#E6830F] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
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

      {/* HALL OF FAME / RESULTS BAND */}
      <section id="results" className="bg-gradient-to-br from-[#0A1630] via-[#0F1F45] to-[#16295A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7931E]/15 border border-[#F7931E]/35 text-[#FDC010] text-xs font-bold uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5" /> Hall of Fame • Proven Outcomes
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">
                Consistent Top Ranks Across India
              </h2>
              <p className="text-sm sm:text-base text-[#B9C4DD] mt-1.5 max-w-2xl">
                Built on weekly cumulative testing, personal error notebooks, and disciplined revision cycles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setScholarshipOpen(true)}
              className="px-6 py-3 rounded-full rp-grad-bg text-white font-extrabold text-sm shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
            >
              Aim for Next Rank →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOP_RANKERS.map((ranker) => (
              <div
                key={ranker.id}
                className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FDC010] to-[#F15A29] text-[#0A1630] font-extrabold flex items-center justify-center text-base">
                      {ranker.initials}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-[#FDC010]">{ranker.rank}</p>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#22B8F0]">
                        {ranker.exam}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{ranker.name}</h3>
                    <p className="text-xs font-semibold text-emerald-400">{ranker.score}</p>
                    <p className="text-[11px] text-[#9FAACB] mt-0.5">{ranker.batch}</p>
                  </div>
                </div>
                <p className="text-xs text-[#DCE4F5] leading-relaxed italic border-t border-white/10 pt-3">
                  &ldquo;{ranker.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM ECOSYSTEM + INTERACTIVE CBT MOCK TEST */}
      <section id="ecosystem" className="py-16 sm:py-20 bg-white border-b border-[#E6EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F7931E]">
              Complete Learning Ecosystem
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
              Learn → Practise → Test &amp; Track
            </h2>
            <p className="text-sm sm:text-base text-[#46516B] mt-2">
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
                      ? "bg-[#F6F8FC] border-[#0B84D8] shadow-sm ring-2 ring-[#0B84D8]/15"
                      : "bg-white border-[#E6EAF2] hover:border-[#0B84D8]"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      active ? "bg-[#0B84D8] text-white" : "bg-[#EEF4FF] text-[#0B84D8]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-[#0B1530]">{tab.label}</p>
                    <p className="text-[11px] text-[#8A94AB] mt-0.5">{tab.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {ecosystemTab === "cbt" && <CbtPreview />}

          {ecosystemTab === "lectures" && (
            <div className="bg-[#F6F8FC] rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-xs font-bold">
                  Adaptive Lecture Player
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B1530]">
                  Buffer-Free HD Classes on Any Connection
                </h3>
                <p className="text-sm text-[#46516B] leading-relaxed">
                  Students can attend live polls, revise at 1.25x–2x speed, bookmark tough derivations,
                  and jump straight to any chapter topic without wasting data.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setDemoCourse(BATCH_COURSES[0])}
                    className="px-5 py-2.5 rounded-full bg-[#0B84D8] text-white text-xs font-bold hover:opacity-95 cursor-pointer"
                  >
                    Launch Demo Player
                  </button>
                  <Link
                    href="/portal"
                    className="px-5 py-2.5 rounded-full border border-[#E6EAF2] bg-white text-[#0B1530] text-xs font-bold hover:border-[#0B84D8]"
                  >
                    Open Full Student Portal →
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl bg-[#0A1630] text-white p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#9FAACB]">
                  <span>Physics • Electrostatics</span>
                  <span className="text-emerald-400 font-bold">1080p / 360p Auto</span>
                </div>
                <div className="py-6 text-center">
                  <PlayCircle className="w-14 h-14 text-[#22B8F0] mx-auto mb-2" />
                  <p className="font-bold">Protected Streaming + Timestamp Bookmarks</p>
                </div>
              </div>
            </div>
          )}

          {ecosystemTab === "notes" && (
            <div className="bg-[#F6F8FC] rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 grid md:grid-cols-3 gap-6">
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
                  <div
                    key={card.title}
                    className="p-5 rounded-2xl bg-white border border-[#E6EAF2] space-y-2.5"
                  >
                    <Icon className="w-6 h-6 text-[#0B84D8]" />
                    <h4 className="font-extrabold text-[#0B1530]">{card.title}</h4>
                    <p className="text-xs sm:text-sm text-[#46516B] leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          )}

          {ecosystemTab === "doubts" && (
            <div className="bg-[#F6F8FC] rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <span className="px-3 py-1 rounded-full bg-[#E8F8EF] text-[#16A34A] text-xs font-bold">
                  Zero Doubt Backlog
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B1530]">
                  Timestamped Lecture Doubts &amp; Dedicated Mentors
                </h3>
                <p className="text-sm text-[#46516B] leading-relaxed">
                  Stuck on a numerical or concept at minute 24:10? Post your question directly inside
                  the lecture or DPP sheet and receive verified step-by-step explanations.
                </p>
              </div>
              <Link
                href="/portal"
                className="px-6 py-3 rounded-full bg-[#0A1630] text-white text-sm font-bold hover:bg-[#16295A] shrink-0"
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
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A34A]">
              Free Zone • No Login Required
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
              Free Study Material &amp; PYQ Vault
            </h2>
            <p className="text-sm sm:text-base text-[#46516B] mt-1.5">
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
                className="rounded-2xl bg-white border border-[#E6EAF2] hover:border-[#0B84D8] p-5 flex flex-col justify-between space-y-4 shadow-xs transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8F8EF] text-[#16A34A] text-[11px] font-bold">
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-[#8A94AB]">{res.itemsCount}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#0B84D8] flex items-center justify-center">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B1530]">{res.title}</h3>
                  <p className="text-xs text-[#46516B] leading-relaxed">{res.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDownloadedId(res.id)}
                  className={`w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isDownloaded
                      ? "bg-[#E8F8EF] text-[#16A34A]"
                      : "bg-[#F6F8FC] hover:bg-[#0B84D8] hover:text-white text-[#0B1530]"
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

        {/* Newly Uploaded Admin PDFs in Free Zone */}
        {initialFreeZone.length > 0 && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B84D8]">
                Recently Added Study PDFs
              </p>
              <span className="text-xs font-semibold text-[#8A94AB]">
                {initialFreeZone.length} new upload{initialFreeZone.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {initialFreeZone.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl bg-white border border-[#0B84D8]/30 p-4 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-[10px] font-extrabold uppercase">
                      {doc.tag}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#0B1530] mt-1 truncate">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-[#8A94AB] truncate">
                      {doc.subtitle || doc.fileName || "PDF Study Sheet"}{" "}
                      {doc.fileSizeBytes ? `• ${formatBytes(doc.fileSizeBytes)}` : ""}
                    </p>
                  </div>
                  {doc.fileUrl && (
                    <button
                      type="button"
                      onClick={() => setActivePdfItem(doc)}
                      className="px-3.5 py-2 rounded-full rp-grad-bg text-white text-xs font-bold shrink-0 cursor-pointer hover:opacity-95"
                    >
                      Read PDF
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 rounded-2xl bg-[#0A1630] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F7931E]/20 text-[#FDC010] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22B8F0]">
                Featured Study PDF • 21 Chapters
              </span>
              <h3 className="text-base sm:text-lg font-extrabold">
                NEET Chemistry NCERT One-Page Revision Sheets
              </h3>
              <p className="text-xs text-[#B9C4DD]">
                Open inside our modern built-in website reader with instant Class 11 &amp; 12 chapter jump.
              </p>
            </div>
          </div>
          <Link
            href="/neet-paper"
            className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-bold hover:opacity-95 shrink-0 text-center"
          >
            Open NEET Paper Reader →
          </Link>
        </div>
      </section>

      {/* KOTA & IIT/AIIMS FACULTY */}
      <section className="py-16 bg-white border-y border-[#E6EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F7931E]">
              Mentors Who Build Rankers
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
              Learn From IIT, AIIMS &amp; Kota Senior Faculty
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACULTY_TEAM.map((fac) => (
              <div
                key={fac.id}
                className="bg-[#F6F8FC] rounded-2xl border border-[#E6EAF2] p-5 space-y-4"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-14 h-14 rounded-2xl ${fac.accentBg} text-white font-extrabold text-lg flex items-center justify-center shrink-0`}
                  >
                    {fac.initials}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#0B1530] text-base">{fac.name}</h3>
                    <p className="text-xs font-bold text-[#0B84D8]">{fac.role}</p>
                  </div>
                </div>
                <div className="space-y-1.5 pt-2 border-t border-[#E6EAF2] text-xs text-[#46516B]">
                  <p className="font-semibold text-[#0B1530]">{fac.subject}</p>
                  <p>{fac.credentials}</p>
                  <p className="text-[#16A34A] font-semibold">{fac.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOLARSHIP + PORTAL LAUNCH BANNER */}
      <section id="scholarship" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-[#0A1630] text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7931E]/20 text-[#FDC010] text-xs font-bold">
              <Flame className="w-4 h-4" /> RPSAT 2027 • Limited-Time Fee Waiver
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Not Sure Which Batch Fits You? Get Free Academic Counseling + Up to 90% Scholarship
            </h2>
            <p className="text-sm sm:text-base text-[#B9C4DD]">
              Speak with an academic mentor or preview our Student Learning Portal right now.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#DCE4F5]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" /> 100% Online &amp; Flexible
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#F7931E]" /> Personal Rank Mentor
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#22B8F0]" /> Free Sample Notes
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => setScholarshipOpen(true)}
              className="px-6 py-3.5 rounded-full rp-grad-bg text-white font-extrabold text-sm text-center shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              Register Free for RPSAT →
            </button>
            <Link
              href="/portal"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
            >
              <GraduationCap className="w-4 h-4 text-[#22B8F0]" /> Preview Student Portal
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

      {/* In-Website Modern PDF Reader Modal for Updates & Free Zone PDFs */}
      {activePdfItem && activePdfItem.fileUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-6xl bg-[#F6F8FC] rounded-3xl border border-[#E6EAF2] p-4 sm:p-6 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-[11px] font-extrabold uppercase">
                  {activePdfItem.tag}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1530] mt-1">
                  {activePdfItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePdfItem(null)}
                aria-label="Close PDF Reader"
                className="w-10 h-10 rounded-full bg-white border border-[#E6EAF2] hover:border-[#0B84D8] flex items-center justify-center text-[#0B1530] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ModernPdfViewer
              initialUrl={activePdfItem.fileUrl}
              initialTitle={activePdfItem.title}
            />
          </div>
        </div>
      )}
    </div>
  );
}
