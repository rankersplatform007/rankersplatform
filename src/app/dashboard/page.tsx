"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Download,
  FileText,
  Flame,
  FlaskConical,
  History,
  Home,
  ListChecks,
  LogOut,
  Menu,
  MessageSquare,
  Play,
  PlayCircle,
  Radio,
  Search,
  Target,
  Trophy,
  User,
  Video,
  Zap,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

interface PlanTask {
  id: string;
  title: string;
  subtitle: string;
  icon: "video" | "notes" | "practice" | "test";
  accentBg: string;
  accentText: string;
  done: boolean;
}

const INITIAL_TASKS: PlanTask[] = [
  {
    id: "t1",
    title: "Watch Lecture 14 · Physics",
    subtitle: "Rotational Motion · 52 min",
    icon: "video",
    accentBg: "bg-[#4F46E5]/10",
    accentText: "text-[#4F46E5]",
    done: true,
  },
  {
    id: "t2",
    title: "Revise Chemical Bonding notes",
    subtitle: "Chemistry · 12 pages",
    icon: "notes",
    accentBg: "bg-[#059669]/10",
    accentText: "text-[#059669]",
    done: false,
  },
  {
    id: "t3",
    title: "25 practice questions · Cell",
    subtitle: "Biology · Level 2",
    icon: "practice",
    accentBg: "bg-[#E11D48]/10",
    accentText: "text-[#E11D48]",
    done: false,
  },
  {
    id: "t4",
    title: "Mini test · 15 min",
    subtitle: "Mixed · 20 questions",
    icon: "test",
    accentBg: "bg-[#F7931E]/10",
    accentText: "text-[#F7931E]",
    done: false,
  },
];

const CONTINUE_WATCHING = [
  {
    id: "cw1",
    subject: "Physics",
    title: "L3 · Equations of motion",
    duration: "23:10",
    progress: 38,
    gradient: "from-[#4F46E5] to-[#0A1630]",
  },
  {
    id: "cw2",
    subject: "Chemistry",
    title: "Ionic bonding",
    duration: "41:02",
    progress: 70,
    gradient: "from-[#059669] to-[#0A1630]",
  },
  {
    id: "cw3",
    subject: "Biology",
    title: "Mendel's laws",
    duration: "12:40",
    progress: 22,
    gradient: "from-[#E11D48] to-[#0A1630]",
  },
];

const WEAK_CHAPTERS = [
  {
    id: "w1",
    title: "Thermodynamics",
    percent: 34,
    badgeBg: "bg-[#059669]",
    href: "/neet-paper",
  },
  {
    id: "w2",
    title: "Genetics",
    percent: 41,
    badgeBg: "bg-[#E11D48]",
    href: "/portal",
  },
  {
    id: "w3",
    title: "Electrochemistry",
    percent: 45,
    badgeBg: "bg-[#059669]",
    href: "/neet-paper",
  },
];

const GOALS = ["NEET 2027", "JEE 2027", "Foundation 9–10"] as const;

export default function StudentDashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [studentName, setStudentName] = useState("Riya");
  const [selectedGoal, setSelectedGoal] = useState<(typeof GOALS)[number]>("NEET 2027");
  const [goalDropdownOpen, setGoalDropdownOpen] = useState(false);
  const [tasks, setTasks] = useState<PlanTask[]>(INITIAL_TASKS);
  const [reminderSet, setReminderSet] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("rp_student_session");
      if (raw) {
        const parsed = JSON.parse(raw) as { name?: string; goal?: string };
        if (parsed.name && parsed.name.trim()) {
          setStudentName(parsed.name.trim().split(/\s+/)[0]);
        }
        if (parsed.goal && GOALS.includes(parsed.goal as (typeof GOALS)[number])) {
          setSelectedGoal(parsed.goal as (typeof GOALS)[number]);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const remainingCount = tasks.filter((t) => !t.done).length;
  const initials = studentName.slice(0, 2).toUpperCase() || "RP";

  const handleSignOut = () => {
    try {
      window.localStorage.removeItem("rp_student_session");
      window.dispatchEvent(new Event("rp-session-changed"));
    } catch {
      // Ignore storage errors
    }
    router.push("/");
  };

  const renderTaskIcon = (type: PlanTask["icon"]) => {
    if (type === "video") return <Video className="w-4 h-4" />;
    if (type === "notes") return <FileText className="w-4 h-4" />;
    if (type === "practice") return <ListChecks className="w-4 h-4" />;
    return <ClipboardCheck className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] text-[#0B1530] pb-20 lg:pb-0">
      <AppSidebar
        active="dashboard"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top App Bar (matches mobile & desktop design) */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E6EAF2] px-4 sm:px-7 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open study sidebar"
              className="lg:hidden p-2 rounded-xl border border-[#E6EAF2] text-[#0B1530] hover:bg-[#F6F8FC] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Goal Selector Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setGoalDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 bg-[#0A1630] text-white px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-bold cursor-pointer hover:bg-[#16295A] transition-colors shrink-0"
              >
                {selectedGoal} <ChevronDown className="w-3.5 h-3.5 text-[#22B8F0]" />
              </button>
              {goalDropdownOpen && (
                <div className="absolute left-0 mt-2 w-44 rounded-2xl bg-white border border-[#E6EAF2] shadow-xl py-1.5 z-50">
                  {GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setSelectedGoal(g);
                        setGoalDropdownOpen(false);
                        showToast(`Switched goal to ${g}`);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-bold hover:bg-[#F6F8FC] cursor-pointer ${
                        selectedGoal === g ? "text-[#0B84D8]" : "text-[#0B1530]"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  router.push("/neet-paper");
                }
              }}
              className="hidden md:flex items-center gap-2.5 bg-[#F6F8FC] border border-[#E6EAF2] rounded-xl h-10 px-3.5 w-72 lg:w-96 focus-within:border-[#0B84D8]"
            >
              <Search className="w-4 h-4 text-[#8A94AB] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lectures, notes, PYQs..."
                className="w-full bg-transparent text-xs font-medium text-[#0B1530] outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4E5] text-[#F7931E] text-xs font-extrabold">
              <Flame className="w-3.5 h-3.5 fill-[#F7931E]" /> 12
            </span>

            <button
              type="button"
              onClick={() => showToast("Next mock exam: Sunday 10:00 AM")}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-xl border border-[#E6EAF2] bg-white hover:border-[#0B84D8] flex items-center justify-center text-[#0B1530] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#DC2626] ring-2 ring-white" />
            </button>

            <div
              title={`Signed in as ${studentName}`}
              className="hidden sm:flex w-10 h-10 rounded-full rp-grad-bg text-white text-xs font-extrabold items-center justify-center shadow-xs"
            >
              {initials}
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              title="Sign Out"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#E6EAF2] hover:border-rose-300 text-xs font-bold text-[#46516B] hover:text-rose-600 cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </header>

        {/* Main Dashboard Body */}
        <main className="flex-1 p-4 sm:p-7 max-w-6xl w-full mx-auto space-y-5">
          {/* Greeting Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#0B1530] tracking-tight">
                Good evening, {studentName} 👋
              </h1>
              <p className="text-xs sm:text-sm text-[#8A94AB] font-medium mt-0.5">
                2 h 10 m studied today · keep the streak going!
              </p>
            </div>
            <a
              href="#performance"
              className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E6EAF2] hover:border-[#0B84D8] text-xs font-bold text-[#0B1530] shadow-2xs transition-colors"
            >
              <BarChart3 className="w-4 h-4 text-[#0B84D8]" /> View performance
            </a>
          </div>

          {/* LIVE NOW Card */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0A1630] to-[#16295A] text-white p-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-4 shadow-md overflow-hidden">
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="w-11 h-11 rounded-xl bg-rose-500/20 text-[#FF6B6B] flex items-center justify-center shrink-0 ring-2 ring-rose-500/35">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FDECEC] text-[#DC2626] text-[10px] font-extrabold uppercase tracking-wider">
                  LIVE NOW
                </span>
                <p className="text-sm sm:text-base font-extrabold text-white">
                  Physics: Rotational Motion{" "}
                  <span className="font-medium text-[#AEB9D4] text-xs sm:text-sm">
                    · Dheeraj Tiwari sir · 1,204 watching
                  </span>
                </p>
              </div>
            </div>

            <Link
              href="/portal"
              className="px-6 py-2.5 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-opacity ml-auto shrink-0"
            >
              Join
            </Link>
          </div>

          {/* Row 1: Today's Plan + Performance Snapshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Today's Plan */}
            <section className="min-w-0 lg:col-span-7 bg-white rounded-2xl border border-[#E6EAF2] p-4 sm:p-5 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B1530] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#0B84D8]" /> Today&apos;s Plan
                </h2>
                <span className="text-xs font-bold text-[#0B84D8]">
                  {remainingCount} left
                </span>
              </div>

              <div className="space-y-2.5">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-[#E6EAF2] hover:border-[#0B84D8]/50 transition-colors cursor-pointer"
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${task.accentBg} ${task.accentText}`}
                    >
                      {renderTaskIcon(task.icon)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-bold truncate ${
                          task.done
                            ? "line-through text-[#8A94AB]"
                            : "text-[#0B1530]"
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-[#8A94AB]">{task.subtitle}</p>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        task.done
                          ? "bg-[#16A34A] border-[#16A34A] text-white"
                          : "border-[#E6EAF2] bg-white text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Performance Snapshot */}
            <section
              id="performance"
              className="min-w-0 lg:col-span-5 bg-white rounded-2xl border border-[#E6EAF2] p-4 sm:p-5 space-y-4 shadow-2xs"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1530] flex items-center gap-2">
                <Target className="w-5 h-5 text-[#0B84D8]" /> Performance snapshot
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F6F8FC] p-4 space-y-1.5">
                  <Target className="w-5 h-5 text-[#0B1530]" />
                  <p className="text-2xl font-extrabold text-[#0B1530]">
                    612<span className="text-sm font-semibold text-[#8A94AB]">/720</span>
                  </p>
                  <p className="text-xs text-[#8A94AB] font-medium">Last test</p>
                </div>

                <div className="rounded-xl bg-[#F6F8FC] p-4 space-y-1.5">
                  <Trophy className="w-5 h-5 text-[#F7931E]" />
                  <p className="text-2xl font-extrabold text-[#0B1530]">3,214</p>
                  <p className="text-xs text-[#8A94AB] font-medium">AIR</p>
                </div>

                <div className="rounded-xl bg-[#F6F8FC] p-4 space-y-1.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                  <p className="text-2xl font-extrabold text-[#0B1530]">78%</p>
                  <p className="text-xs text-[#8A94AB] font-medium">Accuracy</p>
                </div>

                <div className="rounded-xl bg-[#F6F8FC] p-4 space-y-1.5">
                  <BookOpen className="w-5 h-5 text-[#4F46E5]" />
                  <p className="text-2xl font-extrabold text-[#0B1530]">46%</p>
                  <p className="text-xs text-[#8A94AB] font-medium">Syllabus</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF8EC] border border-[#FDE6BA] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Calendar className="w-5 h-5 text-[#F7931E] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-[#0B1530]">
                      Next mock: Sun 10 AM
                    </p>
                    <p className="text-[11px] text-[#8A94AB] truncate">
                      NEET Full Mock #12 · 720 marks
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReminderSet(true);
                    showToast("Reminder set for Sunday 9:45 AM");
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border shrink-0 cursor-pointer transition-colors ${
                    reminderSet
                      ? "bg-[#E8F8EF] border-emerald-200 text-[#16A34A]"
                      : "bg-white border-[#E6EAF2] hover:border-[#0B84D8] text-[#0B1530]"
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  {reminderSet ? "Reminder Set" : "Remind"}
                </button>
              </div>
            </section>
          </div>

          {/* Row 2: Continue Watching + Weak Chapters */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Continue Watching */}
            <section className="min-w-0 lg:col-span-7 bg-white rounded-2xl border border-[#E6EAF2] p-4 sm:p-5 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B1530] flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-[#0B84D8]" /> Continue watching
                </h2>
                <Link
                  href="/portal"
                  className="text-xs font-bold text-[#0B84D8] hover:underline"
                >
                  See all
                </Link>
              </div>

              <div className="grid sm:grid-cols-3 gap-3.5">
                {CONTINUE_WATCHING.map((vid) => (
                  <Link
                    key={vid.id}
                    href="/portal"
                    className="group rounded-2xl overflow-hidden border border-[#E6EAF2] hover:border-[#0B84D8] bg-white transition-all block"
                  >
                    <div
                      className={`relative aspect-video bg-gradient-to-br ${vid.gradient} flex items-center justify-center text-white`}
                    >
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/20 text-[10px] font-bold">
                        {vid.subject}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-white/95 text-[#0B1530] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                      <span className="absolute right-2 bottom-2 px-1.5 py-0.5 rounded bg-black/65 text-[10px] font-bold">
                        {vid.duration}
                      </span>
                    </div>
                    <div className="h-1 bg-[#E6EAF2]">
                      <div
                        className="h-full bg-[#F7931E]"
                        style={{ width: `${vid.progress}%` }}
                      />
                    </div>
                    <p className="px-3 py-2.5 text-xs sm:text-[13px] font-bold text-[#0B1530] group-hover:text-[#0B84D8] truncate">
                      {vid.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* Weak Chapters */}
            <section className="min-w-0 lg:col-span-5 bg-white rounded-2xl border border-[#E6EAF2] p-4 sm:p-5 space-y-4 shadow-2xs">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1530] flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#0B84D8]" /> Weak chapters
              </h2>

              <div className="divide-y divide-dashed divide-[#E6EAF2]">
                {WEAK_CHAPTERS.map((ch) => (
                  <div
                    key={ch.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center gap-2.5 min-w-0"
                  >
                    <span
                      className={`w-8 h-8 rounded-full ${ch.badgeBg} text-white flex items-center justify-center shrink-0`}
                    >
                      <FlaskConical className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0B1530] truncate min-w-0 flex-1">
                      {ch.title}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-10 sm:w-20 h-1.5 rounded-full bg-[#E6EAF2] overflow-hidden">
                        <div
                          className="h-full bg-[#DC2626]"
                          style={{ width: `${ch.percent}%` }}
                        />
                      </div>
                      <span className="text-xs text-[#8A94AB] font-semibold w-7 text-right">
                        {ch.percent}%
                      </span>
                      <Link
                        href={ch.href}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF4E5] hover:bg-[#FDE6BA] text-[#F7931E] text-xs font-extrabold whitespace-nowrap transition-colors"
                      >
                        <Zap className="w-3.5 h-3.5" /> Fix it
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Row 3: Quick Access */}
          <section className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-4 shadow-2xs">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0B1530] flex items-center gap-2">
              <History className="w-5 h-5 text-[#0B84D8]" /> Quick access
            </h2>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {[
                {
                  label: "PYQ",
                  href: "/#resources",
                  bg: "bg-[#4F46E5]",
                  icon: History,
                },
                {
                  label: "One Shots",
                  href: "/portal",
                  bg: "bg-[#F7931E]",
                  icon: Zap,
                },
                {
                  label: "Free PDFs",
                  href: "/neet-paper",
                  bg: "bg-[#059669]",
                  icon: Download,
                },
                {
                  label: "Ask doubt",
                  href: "/portal",
                  bg: "bg-[#E11D48]",
                  icon: MessageSquare,
                },
              ].map((qa) => {
                const Icon = qa.icon;
                return (
                  <Link
                    key={qa.label}
                    href={qa.href}
                    className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl bg-[#F6F8FC] hover:bg-[#EAF3FC] transition-colors text-center"
                  >
                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${qa.bg} text-white flex items-center justify-center shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0B1530]">
                      {qa.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (matching uploaded mobile screenshot) */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E6EAF2] px-2 py-2 flex items-center justify-around shadow-[0_-4px_16px_rgba(10,22,48,0.06)]"
      >
        <Link
          href="/dashboard"
          className="flex flex-col items-center gap-0.5 text-[11px] font-extrabold text-[#0B84D8]"
        >
          <Home className="w-4 h-4" />
          Home
        </Link>
        <Link
          href="/portal"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#8A94AB] hover:text-[#0B1530]"
        >
          <BookOpen className="w-4 h-4" />
          Learn
        </Link>
        <Link
          href="/neet-paper"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#8A94AB] hover:text-[#0B1530]"
        >
          <FileText className="w-4 h-4" />
          Practice
        </Link>
        <Link
          href="/test-series"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#8A94AB] hover:text-[#0B1530]"
        >
          <ClipboardCheck className="w-4 h-4" />
          Tests
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#8A94AB] hover:text-[#0B1530] cursor-pointer"
        >
          <User className="w-4 h-4" />
          Me
        </button>
      </nav>

      {/* Lightweight Feedback Toast */}
      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-full bg-[#0A1630] text-white text-xs font-bold shadow-xl border border-white/15">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
