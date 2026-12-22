"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
    <div className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-[#E6EAF2] overflow-hidden my-auto">
        <div className="px-5 py-4 bg-[#0A1630] text-white flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F7931E]">
              Free Demo Lecture • {course.categoryLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold">{course.demoLectureTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#B9C4DD] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-5">
          {/* Video player preview */}
          <div className="lg:col-span-3 bg-[#05091A] text-white p-5 flex flex-col justify-between min-h-[290px] relative">
            <div className="flex items-center justify-between text-xs text-[#B9C4DD]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                HD Adaptive Stream Ready
              </span>
              <span>Duration: {course.demoDuration}</span>
            </div>

            <div className="my-8 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full rp-grad-bg flex items-center justify-center shadow-lg shadow-[#F7931E]/30 transition-transform hover:scale-105 cursor-pointer">
                <Play className="w-7 h-7 text-white fill-white ml-0.5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{course.demoInstructor}</p>
                <p className="text-xs text-[#8A94AB]">
                  Interactive Board + Concept Visualisation + Live Poll Mode
                </p>
              </div>
            </div>

            {/* Player controls bar */}
            <div className="space-y-2">
              <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div className="w-1/3 h-full rp-grad-bg rounded-full" />
              </div>
              <div className="flex items-center justify-between text-xs text-[#B9C4DD]">
                <span>14:32 / {course.demoDuration}</span>
                <div className="flex items-center gap-2">
                  {["1x", "1.25x", "1.5x", "2x"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        speed === s ? "bg-[#0B84D8] text-white" : "bg-white/10 text-[#C9D3EA]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  <span className="px-2 py-0.5 rounded bg-white/10">1080p</span>
                </div>
              </div>
            </div>
          </div>

          {/* Class Notes / DPP / Doubt side panel */}
          <div className="lg:col-span-2 p-5 flex flex-col justify-between bg-[#F6F8FC]">
            <div>
              <div className="flex gap-1.5 bg-[#E6EAF2] p-1 rounded-xl mb-4">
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
                        ? "bg-white text-[#0B84D8] shadow-xs"
                        : "text-[#46516B] hover:text-[#0B1530]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "notes" && (
                <div className="space-y-3 text-sm">
                  <div className="p-3.5 rounded-xl bg-white border border-[#E6EAF2] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-5 h-5 text-[#0B84D8] shrink-0" />
                      <div>
                        <p className="font-bold text-[#0B1530] text-xs">Lecture-01 Annotated PDF</p>
                        <p className="text-[11px] text-[#8A94AB]">28 Slides • 3.4 MB</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B84D8]">
                      <Download className="w-3.5 h-3.5" /> Sample
                    </span>
                  </div>
                  <p className="text-xs text-[#46516B] leading-relaxed">
                    Includes faculty handwritten derivations, solved Kota-level illustrations, and
                    key NCERT highlight callouts.
                  </p>
                </div>
              )}

              {activeTab === "dpp" && (
                <div className="space-y-3 text-sm">
                  <div className="p-3.5 rounded-xl bg-white border border-[#E6EAF2] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                      <div>
                        <p className="font-bold text-[#0B1530] text-xs">DPP-01 (15 Graded Qs)</p>
                        <p className="text-[11px] text-[#8A94AB]">Easy → Advanced + Video Sol.</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#16A34A]">Included</span>
                  </div>
                  <p className="text-xs text-[#46516B] leading-relaxed">
                    Every lecture unlocks a timed Daily Practice Problem set with instant answer key
                    and step-by-step faculty video solutions.
                  </p>
                </div>
              )}

              {activeTab === "doubt" && (
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-[#46516B]">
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
                    className="w-full rounded-xl border border-[#E6EAF2] bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                  />
                  <button
                    type="button"
                    onClick={() => setDoubtSent(true)}
                    className="w-full py-2 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Submit Doubt Preview
                  </button>
                  {doubtSent && (
                    <p className="text-xs text-[#16A34A] font-semibold">
                      Doubt logged! In the full portal, faculty mentors respond with step-by-step notes.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-[#E6EAF2] space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-[#8A94AB]">{course.title}</span>
                <div>
                  <span className="text-lg font-extrabold text-[#0B1530]">
                    ₹{course.price.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-1.5 text-xs line-through text-[#8A94AB]">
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
                className="w-full py-2.5 rounded-full bg-[#F7931E] hover:bg-[#E6830F] text-white text-sm font-bold transition-colors cursor-pointer"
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
    <div className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-[#E6EAF2] overflow-hidden my-auto">
        <div
          className={`bg-gradient-to-r ${course.accentGradient} text-white px-6 py-5 flex items-start justify-between gap-4`}
        >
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
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#8A94AB] mb-2.5">
              Syllabus &amp; Batch Coverage
            </h4>
            <ul className="space-y-2">
              {course.syllabusSummary.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#46516B]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#F6F8FC] border border-[#E6EAF2] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B1530]">
                <Tag className="w-4 h-4 text-[#0B84D8]" /> Apply Scholarship / Coupon Code
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  className="w-28 px-2.5 py-1 rounded-lg border border-[#E6EAF2] bg-white text-xs font-bold uppercase"
                />
                <button
                  type="button"
                  onClick={() => setCouponApplied(coupon.trim().length > 0)}
                  className="px-3.5 py-1 rounded-full bg-[#0B84D8] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#E6EAF2]">
              <div>
                <p className="text-xs text-[#8A94AB]">Total Batch Fee (Incl. Tests &amp; PDFs)</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[#0B1530]">
                    ₹{finalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm line-through text-[#8A94AB]">
                    ₹{course.originalPrice.toLocaleString("en-IN")}
                  </span>
                  {couponApplied && (
                    <span className="text-xs font-bold text-[#16A34A]">Extra 10% saved!</span>
                  )}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#46516B]">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" /> UPI / Cards / NetBanking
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
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[#E6EAF2] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#F7931E] hover:bg-[#E6830F] text-white font-bold text-sm cursor-pointer transition-colors"
                >
                  Proceed to Enroll
                </button>
              </div>
              <p className="text-[11px] text-[#8A94AB]">
                Preview mode: Razorpay checkout &amp; automated student portal access will connect here next.
              </p>
            </form>
          ) : (
            <div className="rounded-xl bg-[#E8F8EF] border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                className="px-4 py-2 rounded-full bg-[#16A34A] text-white text-xs font-bold hover:opacity-95 shrink-0 text-center"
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
  const router = useRouter();
  const [mode, setMode] = useState<"phone" | "email">("phone");
  const [studentName, setStudentName] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [goal, setGoal] = useState("NEET 2027");
  const [otpCode, setOtpCode] = useState("4827");
  const [otpSent, setOtpSent] = useState(false);

  if (!open) return null;

  const completeLogin = () => {
    const cleanName =
      studentName.trim() ||
      (mode === "email" && inputVal.includes("@")
        ? inputVal.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ")
        : "Riya");
    try {
      window.localStorage.setItem(
        "rp_student_session",
        JSON.stringify({
          name: cleanName || "Riya",
          identifier: inputVal.trim(),
          goal,
          loggedInAt: new Date().toISOString(),
        })
      );
      window.dispatchEvent(new Event("rp-session-changed"));
    } catch {
      // Ignore storage errors
    }
    setOtpSent(false);
    onClose();
    router.push("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E6EAF2] relative my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#8A94AB] hover:text-[#0B1530] hover:bg-[#F6F8FC] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Lock className="w-4 h-4 text-[#0B84D8]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B84D8]">
            Student Learning Portal
          </span>
        </div>
        <h3 className="text-xl font-extrabold text-[#0B1530]">
          Sign in to Ranker&apos;s Platform
        </h3>
        <p className="text-sm text-[#46516B] mt-1">
          Open your daily plan, live classes, performance snapshot, and weak-chapter practice.
        </p>

        <div className="grid grid-cols-2 gap-1.5 bg-[#F6F8FC] p-1 rounded-xl my-4">
          <button
            type="button"
            onClick={() => {
              setMode("phone");
              setOtpSent(false);
            }}
            className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
              mode === "phone" ? "bg-white text-[#0B84D8] shadow-xs" : "text-[#46516B]"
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
              mode === "email" ? "bg-white text-[#0B84D8] shadow-xs" : "text-[#46516B]"
            }`}
          >
            Email Login
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (mode === "phone" && !otpSent) {
              setOtpSent(true);
              return;
            }
            completeLogin();
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Your Name (e.g. Riya)"
              className="px-3.5 py-2.5 rounded-xl border border-[#E6EAF2] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
            />
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-[#E6EAF2] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
            >
              <option value="NEET 2027">NEET 2027</option>
              <option value="JEE 2027">JEE 2027</option>
              <option value="Foundation 9–10">Foundation 9–10</option>
            </select>
          </div>

          <input
            type={mode === "phone" ? "tel" : "email"}
            required
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={
              mode === "phone" ? "+91 Enter 10-digit mobile number" : "student@example.com"
            }
            className="w-full px-4 py-2.5 rounded-xl border border-[#E6EAF2] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
          />

          {otpSent && mode === "phone" ? (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#EEF4FF] border border-sky-200 p-3 space-y-2">
                <p className="text-xs font-semibold text-[#0B1530]">
                  Enter 4-digit OTP sent to {inputVal || "your mobile"} (Demo OTP: 4827)
                </p>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-sky-300 bg-white text-center font-extrabold tracking-[0.4em] text-base focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full rp-grad-bg text-white text-center font-bold text-sm hover:opacity-95 cursor-pointer"
              >
                Verify &amp; Open Student Dashboard →
              </button>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full py-2.5 rounded-full rp-grad-bg text-white font-bold text-sm hover:opacity-95 cursor-pointer"
            >
              {mode === "phone" ? "Get OTP / Continue" : "Sign In & Open Dashboard →"}
            </button>
          )}
        </form>

        <div className="mt-4 pt-4 border-t border-[#E6EAF2] text-center">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="text-xs font-bold text-[#0B84D8] hover:underline"
          >
            Preview Student Dashboard directly →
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
    <div className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E6EAF2] relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close scholarship modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#8A94AB] hover:text-[#0B1530] hover:bg-[#F6F8FC] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF4E5] text-[#B45309] text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#F7931E]" /> RPSAT 2027 Free Registration
        </span>
        <h3 className="text-xl font-extrabold text-[#0B1530]">
          Win Up to 90% Scholarship + Free Counseling
        </h3>
        <p className="text-sm text-[#46516B] mt-1">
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
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6EAF2] text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Mobile Number (WhatsApp)"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6EAF2] text-sm"
            />
            <select
              required
              defaultValue=""
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6EAF2] text-sm bg-white"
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
              className="w-full py-2.5 rounded-full rp-grad-bg text-white font-bold text-sm hover:opacity-95 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" /> Register Free &amp; Get Admit Card
            </button>
          </form>
        ) : (
          <div className="mt-5 rounded-xl bg-[#E8F8EF] border border-emerald-200 p-4 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#16A34A] mx-auto" />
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
