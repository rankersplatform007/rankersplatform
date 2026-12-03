"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Flame,
  Menu,
  MessageSquare,
  Play,
  PlayCircle,
  Trophy,
  UploadCloud,
  Video,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { CbtPreview } from "@/components/CbtPreview";
import { BATCH_OPTIONS, formatBytes, type ContentItem } from "@/lib/contentTypes";

const PORTAL_LECTURES = [
  {
    id: "l1",
    subject: "Physics",
    chapter: "Electrostatics L-01",
    title: "Gauss Law, Flux & Symmetry Tricks",
    instructor: "Er. Vikramaditya Rao (IIT Delhi)",
    duration: "48:20",
    watched: true,
  },
  {
    id: "l2",
    subject: "Chemistry",
    chapter: "Chemical Kinetics L-04",
    title: "First Order Reactions & Half-Life Problems",
    instructor: "Dr. Prateek Chaturvedi (IIT Kanpur)",
    duration: "51:10",
    watched: true,
  },
  {
    id: "l3",
    subject: "Mathematics",
    chapter: "Definite Integration L-02",
    title: "King's Property & JEE Advanced Applications",
    instructor: "Prof. Siddharth Nair (IIT Bombay)",
    duration: "54:45",
    watched: false,
  },
];

export default function StudentPortalPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedLecture, setSelectedLecture] = useState(PORTAL_LECTURES[0]);
  const [activeSubject, setActiveSubject] = useState("All");
  const [batchMaterials, setBatchMaterials] = useState<ContentItem[]>([]);
  const [doubtInput, setDoubtInput] = useState("");

  useEffect(() => {
    fetch("/api/content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { batchMaterials?: ContentItem[] } | null) => {
        if (data?.batchMaterials) {
          setBatchMaterials(data.batchMaterials);
        }
      })
      .catch(() => {});
  }, []);
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      topic: "Electrostatics L-01",
      question: "Why is net flux zero when a charge is outside a closed Gaussian surface?",
      answer:
        "Field lines entering the closed surface also exit it, giving equal negative and positive flux.",
    },
  ]);

  const filteredLectures =
    activeSubject === "All"
      ? PORTAL_LECTURES
      : PORTAL_LECTURES.filter((l) => l.subject === activeSubject);

  const handleAddDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtInput.trim()) return;
    setDoubts((prev) => [
      {
        id: Date.now(),
        topic: selectedLecture.chapter,
        question: doubtInput.trim(),
        answer: "Queued for faculty mentor review (Avg response: 18 mins).",
      },
      ...prev,
    ]);
    setDoubtInput("");
  };

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] text-[#0B1530]">
      <AppSidebar
        active="portal"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Portal App Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E6EAF2] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open study sidebar"
              className="lg:hidden p-2 rounded-xl border border-[#E6EAF2] text-[#0B1530] hover:bg-[#F6F8FC] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#0B1530]">
                Student Classroom
              </p>
              <p className="text-[11px] text-[#8A94AB] hidden sm:block">
                Lakshya JEE 2027 • Live &amp; Recorded Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/neet-paper"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-xs font-bold hover:bg-sky-100 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" /> NEET Paper PDF
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Website
            </Link>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Top Portal Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0A1630] via-[#0F1F45] to-[#16295A] text-white rounded-2xl p-6 shadow-md border border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FDC010] uppercase tracking-wider">
                <Flame className="w-4 h-4 text-[#F7931E]" /> Interactive Student Portal Preview
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Lakshya JEE 2027 — Student Classroom
              </h1>
              <p className="text-sm text-[#B9C4DD]">
                Watch HD lectures, download class notes &amp; DPPs, ask doubts, and take AITS mock
                tests.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs">
                <p className="text-[#9FAACB]">Study Streak</p>
                <p className="text-base font-extrabold text-[#F7931E]">14 Days 🔥</p>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs">
                <p className="text-[#9FAACB]">Last AITS Rank</p>
                <p className="text-base font-extrabold text-[#22B8F0]">AIR 142 (Top 1%)</p>
              </div>
            </div>
          </div>

          {/* Lecture Player + Playlist */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E6EAF2] shadow-xs overflow-hidden">
              <div className="bg-[#05091A] text-white p-6 min-h-[320px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#B9C4DD]">
                  <span className="px-2.5 py-1 rounded-full bg-[#0B84D8]/20 border border-[#0B84D8]/40 text-[#22B8F0] font-semibold">
                    {selectedLecture.subject} • {selectedLecture.chapter}
                  </span>
                  <span>{selectedLecture.duration} • 1080p HD</span>
                </div>

                <div className="my-10 text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full rp-grad-bg flex items-center justify-center shadow-lg shadow-[#F7931E]/30 cursor-pointer hover:scale-105 transition-transform">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold">{selectedLecture.title}</h2>
                  <p className="text-xs text-[#8A94AB]">{selectedLecture.instructor}</p>
                </div>

                <div className="space-y-2">
                  <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                    <div className="w-2/5 h-full rp-grad-bg" />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#8A94AB]">
                    <span>19:15 / {selectedLecture.duration}</span>
                    <span>Cloudflare Stream / DRM Player Slot</span>
                  </div>
                </div>
              </div>

              {/* Lecture Resources Bar */}
              <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6EAF2] bg-white">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/neet-paper"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-xs font-bold hover:bg-sky-100"
                  >
                    <FileText className="w-4 h-4" /> Open NEET Revision PDF
                  </Link>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F8EF] text-[#16A34A] text-xs font-bold hover:bg-emerald-100 cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> Download Today&apos;s DPP
                  </button>
                </div>
                <span className="text-xs font-semibold text-[#8A94AB]">
                  Video Solution Unlocked ✓
                </span>
              </div>
            </div>

            {/* Playlist & Today's Schedule */}
            <div className="bg-white rounded-2xl border border-[#E6EAF2] shadow-xs p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-[#0B1530] flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#0B84D8]" /> Today&apos;s Lectures
                </h3>
                <span className="text-xs font-semibold text-[#8A94AB] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Live &amp; Recorded
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["All", "Physics", "Chemistry", "Mathematics"].map((subj) => (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setActiveSubject(subj)}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                      activeSubject === subj
                        ? "bg-[#0B84D8] text-white"
                        : "bg-[#F6F8FC] text-[#46516B] hover:bg-[#E6EAF2]"
                    }`}
                  >
                    {subj}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredLectures.map((lec) => {
                  const active = lec.id === selectedLecture.id;
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      onClick={() => setSelectedLecture(lec)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? "border-[#0B84D8] bg-[#F0F7FE]"
                          : "border-[#E6EAF2] hover:border-[#0B84D8] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#0B84D8] mb-1">
                        <span>
                          {lec.subject} • {lec.chapter}
                        </span>
                        {lec.watched ? (
                          <span className="inline-flex items-center gap-1 text-[#16A34A]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Watched
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#F7931E]">
                            <PlayCircle className="w-3.5 h-3.5" /> Up Next
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-[#0B1530]">{lec.title}</p>
                      <p className="text-xs text-[#8A94AB] mt-0.5">
                        {lec.instructor} • {lec.duration}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Batch Material Uploads from Admin */}
          {batchMaterials.length > 0 && (
            <section className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-[#0B1530] flex items-center gap-2 text-sm sm:text-base">
                  <FileText className="w-4 h-4 text-[#0B84D8]" /> Uploaded Batch Notes &amp; DPPs
                </h3>
                <Link
                  href="/admin?section=batch-material"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B84D8] hover:underline"
                >
                  <UploadCloud className="w-3.5 h-3.5" /> Add More via Admin
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {batchMaterials.map((doc) => {
                  const batchLabel =
                    BATCH_OPTIONS.find((b) => b.id === doc.batchId)?.label ||
                    doc.batchId ||
                    "All Batches";
                  return (
                    <div
                      key={doc.id}
                      className="rounded-xl border border-[#E6EAF2] bg-[#F6F8FC] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-extrabold">
                          {batchLabel}
                        </span>
                        <p className="text-xs font-extrabold text-[#0B1530] mt-1 truncate">
                          {doc.title}
                        </p>
                        <p className="text-[11px] text-[#8A94AB] truncate">
                          {doc.subtitle || doc.fileName || "Batch PDF"}
                          {doc.fileSizeBytes ? ` • ${formatBytes(doc.fileSizeBytes)}` : ""}
                        </p>
                      </div>
                      {doc.fileUrl && (
                        <Link
                          href={`/neet-paper?url=${encodeURIComponent(
                            doc.fileUrl
                          )}&title=${encodeURIComponent(doc.title)}`}
                          className="px-3 py-1.5 rounded-full bg-[#0A1630] hover:bg-[#0B84D8] text-white text-[11px] font-bold shrink-0 transition-colors"
                        >
                          Open Reader
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Doubt Engine + Quick Mock Test */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-4">
              <h3 className="font-extrabold text-[#0B1530] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#0B84D8]" /> Doubt Engine
              </h3>
              <form onSubmit={handleAddDoubt} className="space-y-2.5">
                <textarea
                  rows={3}
                  value={doubtInput}
                  onChange={(e) => setDoubtInput(e.target.value)}
                  placeholder={`Ask a doubt on ${selectedLecture.chapter}...`}
                  className="w-full rounded-xl border border-[#E6EAF2] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] cursor-pointer"
                >
                  Post Doubt to Mentor
                </button>
              </form>

              <div className="space-y-2.5 pt-2 border-t border-[#E6EAF2]">
                {doubts.map((d) => (
                  <div
                    key={d.id}
                    className="p-3 rounded-xl bg-[#F6F8FC] border border-[#E6EAF2] text-xs space-y-1"
                  >
                    <span className="font-bold text-[#0B84D8]">{d.topic}</span>
                    <p className="font-semibold text-[#0B1530]">{d.question}</p>
                    <p className="text-[#16A34A]">{d.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-[#0B1530] flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#F7931E]" /> Quick Practice Test (CBT)
                </h3>
                <span className="text-xs font-semibold text-[#8A94AB] flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Interactive Sample
                </span>
              </div>
              <CbtPreview />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
