"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  FileText,
  Lock,
  MessageSquare,
  PhoneCall,
  Play,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { BatchCourse } from "@/data/platformData";

interface DemoModalProps {
  course: BatchCourse | null;
  onClose: () => void;
  onEnroll: (course: BatchCourse) => void;
}

export function DemoLectureModal({ course, onClose, onEnroll }: DemoModalProps) {
  const [activeTab, setActiveTab] = useState<"notes" | "dpp" | "doubt">("notes");
  const [speed, setSpeed] = useState("1.25x");
  const [doubtText, setDoubtText] = useState("");
  const [doubtSent, setDoubtSent] = useState(false);

  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Free Demo Lecture • {course.categoryLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold">{course.demoLectureTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-5">
          {/* Video player preview */}
          <div className="lg:col-span-3 bg-slate-950 text-white p-5 flex flex-col justify-between min-h-[290px] relative">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                HD Adaptive Stream Ready
              </span>
              <span>Duration: {course.demoDuration}</span>
            </div>

            <div className="my-8 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600/90 hover:bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-transform hover:scale-105 cursor-pointer">
                <Play className="w-7 h-7 text-white fill-white ml-0.5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{course.demoInstructor}</p>
                <p className="text-xs text-slate-400">
                  Interactive Board + Concept Visualisation + Live Poll Mode
                </p>
              </div>
            </div>

            {/* Player controls bar */}
            <div className="space-y-2">
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-gradient-to-r from-indigo-500 to-amber-400 rounded-full" />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>14:32 / {course.demoDuration}</span>
                <div className="flex items-center gap-2">
                  {["1x", "1.25x", "1.5x", "2x"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        speed === s ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  <span className="px-2 py-0.5 rounded bg-slate-800">1080p</span>
                </div>
              </div>
            </div>
          </div>

          {/* Class Notes / DPP / Doubt side panel */}
          <div className="lg:col-span-2 p-5 flex flex-col justify-between bg-slate-50">
            <div>
              <div className="flex gap-1.5 bg-slate-200/70 p-1 rounded-xl mb-4">
                {(
                  [
                    { id: "notes", label: "Class Notes" },
                    { id: "dpp", label: "DPP Sheet" },
                    { id: "doubt", label: "Ask Doubt" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-white text-indigo-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "notes" && (
                <div className="space-y-3 text-sm">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-5 h-5 text-indigo-600 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-900 text-xs">Lecture-01 Annotated PDF</p>
                        <p className="text-[11px] text-slate-500">28 Slides • 3.4 MB</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
                      <Download className="w-3.5 h-3.5" /> Sample
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Includes faculty handwritten derivations, solved Kota-level illustrations, and
                    key NCERT highlight callouts.
                  </p>
                </div>
              )}

              {activeTab === "dpp" && (
                <div className="space-y-3 text-sm">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-900 text-xs">DPP-01 (15 Graded Qs)</p>
                        <p className="text-[11px] text-slate-500">Easy → Advanced + Video Sol.</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-700">Included</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Every lecture unlocks a timed Daily Practice Problem set with instant answer key
                    and step-by-step faculty video solutions.
                  </p>
                </div>
              )}

              {activeTab === "doubt" && (
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Ask a sample doubt at 14:32:
                  </label>
                  <textarea
                    rows={3}
                    value={doubtText}
                    onChange={(e) => {
                      setDoubtText(e.target.value);
                      setDoubtSent(false);
                    }}
                    placeholder="Type a question about this concept..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setDoubtSent(true)}
                    className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Submit Doubt Preview
                  </button>
                  {doubtSent && (
                    <p className="text-xs text-emerald-700 font-semibold">
                      Doubt logged! In the full portal, faculty mentors respond with step-by-step notes.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-slate-500">{course.title}</span>
                <div>
                  <span className="text-lg font-extrabold text-slate-900">
                    ₹{course.price.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-1.5 text-xs line-through text-slate-400">
                    ₹{course.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnroll(course);
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 text-white text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer"
              >
                Enroll in {course.title}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BatchEnrollModalProps {
  course: BatchCourse | null;
  onClose: () => void;
}

export function BatchEnrollModal({ course, onClose }: BatchEnrollModalProps) {
  const [coupon, setCoupon] = useState("RANKER10");
  const [couponApplied, setCouponApplied] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [studentPhone, setStudentPhone] = useState("");

  if (!course) return null;

  const discountAmount = couponApplied ? Math.round(course.price * 0.1) : 0;
  const finalPrice = course.price - discountAmount;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className={`bg-gradient-to-r ${course.accentGradient} text-white px-6 py-5 flex items-start justify-between gap-4`}>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider mb-2">
              {course.categoryLabel} • {course.targetYear}
            </span>
            <h3 className="text-xl font-extrabold">{course.title}</h3>
            <p className="text-sm text-white/85 mt-0.5">{course.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Syllabus &amp; Batch Coverage
            </h4>
            <ul className="space-y-2">
              {course.syllabusSummary.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Tag className="w-4 h-4 text-indigo-600" /> Apply Scholarship / Coupon Code
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  className="w-28 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold uppercase"
                />
                <button
                  type="button"
                  onClick={() => setCouponApplied(coupon.trim().length > 0)}
                  className="px-3 py-1 rounded-lg bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Total Batch Fee (Incl. Tests &amp; PDFs)</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">
                    ₹{finalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm line-through text-slate-400">
                    ₹{course.originalPrice.toLocaleString("en-IN")}
                  </span>
                  {couponApplied && (
                    <span className="text-xs font-bold text-emerald-700">
                      Extra 10% saved!
                    </span>
                  )}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> UPI / Cards / NetBanking
              </span>
            </div>
          </div>

          {!enrolled ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEnrolled(true);
              }}
              className="space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="tel"
                  required
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="Enter 10-digit WhatsApp / Mobile number"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 text-white font-bold text-sm hover:opacity-95 cursor-pointer"
                >
                  Proceed to Enroll
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Preview mode: Razorpay checkout &amp; automated student portal access will connect here next.
              </p>
            </form>
          ) : (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-emerald-950">
                  Seat Reserved for {course.title}!
                </p>
                <p className="text-xs text-emerald-800">
                  Our academic team will share batch access on {studentPhone}. You can preview the student portal now.
                </p>
              </div>
              <Link
                href="/portal"
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 shrink-0 text-center"
              >
                Open Student Portal →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function StudentLoginModal({ open, onClose }: LoginModalProps) {
  const [mode, setMode] = useState<"phone" | "email">("phone");
  const [inputVal, setInputVal] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Lock className="w-4 h-4 text-indigo-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Student Learning Portal
          </span>
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">Sign in to Ranker&apos;s Platform</h3>
        <p className="text-sm text-slate-500 mt-1">
          Access your live classes, recorded lectures, DPPs, and AITS scorecards.
        </p>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl my-5">
          <button
            type="button"
            onClick={() => {
              setMode("phone");
              setOtpSent(false);
            }}
            className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
              mode === "phone" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"
            }`}
          >
            Mobile OTP
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("email");
              setOtpSent(false);
            }}
            className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
              mode === "email" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"
            }`}
          >
            Email Login
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOtpSent(true);
          }}
          className="space-y-3"
        >
          <input
            type={mode === "phone" ? "tel" : "email"}
            required
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={
              mode === "phone" ? "+91 Enter 10-digit mobile number" : "student@example.com"
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {otpSent ? (
            <div className="space-y-3">
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-900">
                OTP authentication preview ready! Click below to explore the live Student Dashboard.
              </div>
              <Link
                href="/portal"
                onClick={onClose}
                className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 text-white text-center font-bold text-sm hover:opacity-95"
              >
                Enter Student Portal Preview →
              </Link>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0F296B] to-indigo-700 text-white font-bold text-sm hover:opacity-95 cursor-pointer"
            >
              Get OTP / Continue
            </button>
          )}
        </form>

        <div className="mt-4 pt-4 border-t border-slate-100 text-center">
          <Link
            href="/portal"
            onClick={onClose}
            className="text-xs font-bold text-indigo-700 hover:underline"
          >
            Skip login &amp; preview the Student Lecture Portal →
          </Link>
        </div>
      </div>
    </div>
  );
}

interface ScholarshipModalProps {
  open: boolean;
  onClose: () => void;
}

export function ScholarshipModal({ open, onClose }: ScholarshipModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close scholarship modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> RPSAT 2027 Free Registration
        </span>
        <h3 className="text-xl font-extrabold text-slate-900">
          Win Up to 90% Scholarship + Free Counseling
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Take the 60-minute online aptitude test from home and get personalized JEE/NEET guidance.
        </p>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-4 space-y-3"
          >
            <input
              type="text"
              required
              placeholder="Student Full Name"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Mobile Number (WhatsApp)"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <select
              required
              defaultValue=""
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="" disabled>
                Select Target Exam
              </option>
              <option value="jee">IIT JEE (Class 11 / 12 / Dropper)</option>
              <option value="neet">NEET UG (Class 11 / 12 / Dropper)</option>
              <option value="foundation">Foundation (Class 8 – 10)</option>
              <option value="boards">CBSE / State Boards (Class 11 – 12)</option>
            </select>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm hover:opacity-95 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" /> Register Free &amp; Get Admit Card
            </button>
          </form>
        ) : (
          <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="font-bold text-emerald-950">Registration Confirmed!</p>
            <p className="text-xs text-emerald-800">
              Your RPSAT exam slot details and free sample paper will be sent shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
