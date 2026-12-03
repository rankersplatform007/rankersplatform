"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Flame,
  MessageSquare,
  Play,
  PlayCircle,
  Trophy,
  Video,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CbtPreview } from "@/components/CbtPreview";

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
  const [selectedLecture, setSelectedLecture] = useState(PORTAL_LECTURES[0]);
  const [activeSubject, setActiveSubject] = useState("All");
  const [doubtInput, setDoubtInput] = useState("");
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      topic: "Electrostatics L-01",
      question: "Why is net flux zero when a charge is outside a closed Gaussian surface?",
      answer: "Field lines entering the closed surface also exit it, giving equal negative and positive flux.",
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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Portal Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0F296B] via-indigo-800 to-violet-800 text-white rounded-2xl p-6 shadow-md">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
              <Flame className="w-4 h-4" /> Interactive Student Portal Preview
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Lakshya JEE 2027 — Student Classroom
            </h1>
            <p className="text-sm text-indigo-100">
              Watch HD lectures, download class notes &amp; DPPs, ask doubts, and take AITS mock tests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs">
              <p className="text-indigo-200">Study Streak</p>
              <p className="text-base font-extrabold text-white">14 Days 🔥</p>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs">
              <p className="text-indigo-200">Last AITS Rank</p>
              <p className="text-base font-extrabold text-amber-300">AIR 142 (Top 1%)</p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Website
            </Link>
          </div>
        </div>

        {/* Lecture Player + Playlist */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="bg-slate-950 text-white p-6 min-h-[320px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 font-semibold">
                  {selectedLecture.subject} • {selectedLecture.chapter}
                </span>
                <span>{selectedLecture.duration} • 1080p HD</span>
              </div>

              <div className="my-10 text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 cursor-pointer hover:scale-105 transition-transform">
                  <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold">{selectedLecture.title}</h2>
                <p className="text-xs text-slate-400">{selectedLecture.instructor}</p>
              </div>

              <div className="space-y-2">
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-2/5 h-full bg-gradient-to-r from-blue-500 to-amber-400" />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>19:15 / {selectedLecture.duration}</span>
                  <span>Cloudflare Stream / DRM Player Slot</span>
                </div>
              </div>
            </div>

            {/* Lecture Resources Bar */}
            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold hover:bg-indigo-100 cursor-pointer"
                >
                  <FileText className="w-4 h-4" /> Class Notes PDF (R2)
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Download Today&apos;s DPP
                </button>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Video Solution Unlocked ✓
              </span>
            </div>
          </div>

          {/* Playlist & Today's Schedule */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                <Video className="w-4 h-4 text-indigo-700" /> Today&apos;s Lectures
              </h3>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Live &amp; Recorded
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["All", "Physics", "Chemistry", "Mathematics"].map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setActiveSubject(subj)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    activeSubject === subj
                      ? "bg-indigo-700 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                        ? "border-indigo-600 bg-indigo-50/70"
                        : "border-slate-200 hover:border-indigo-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-indigo-700 mb-1">
                      <span>
                        {lec.subject} • {lec.chapter}
                      </span>
                      {lec.watched ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Watched
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-600">
                          <PlayCircle className="w-3.5 h-3.5" /> Up Next
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-slate-900">{lec.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {lec.instructor} • {lec.duration}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Doubt Engine + Quick Mock Test */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-700" /> Doubt Engine
            </h3>
            <form onSubmit={handleAddDoubt} className="space-y-2.5">
              <textarea
                rows={3}
                value={doubtInput}
                onChange={(e) => setDoubtInput(e.target.value)}
                placeholder={`Ask a doubt on ${selectedLecture.chapter}...`}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
              >
                Post Doubt to Mentor
              </button>
            </form>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              {doubts.map((d) => (
                <div key={d.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <span className="font-bold text-indigo-700">{d.topic}</span>
                  <p className="font-semibold text-slate-900">{d.question}</p>
                  <p className="text-emerald-800">{d.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" /> Quick Practice Test (CBT)
              </h3>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Interactive Sample
              </span>
            </div>
            <CbtPreview />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
