import Link from "next/link";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white tracking-tight">
                  Rankers<span className="text-indigo-400">Platform</span>
                </p>
                <p className="text-xs text-slate-400">rankersplatform.in</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Uniting Kota-standard discipline and All India Test Series rigor with accessible,
              high-energy online batches for every aspirant in India.
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" /> support@rankersplatform.in
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400" /> +91 98XXX XXXXX (Academic Desk)
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400" /> India • Online Learning Hub
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Popular Batches</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#batches" className="hover:text-white transition-colors">
                  Lakshya JEE 2027 (Class 12)
                </Link>
              </li>
              <li>
                <Link href="/#batches" className="hover:text-white transition-colors">
                  Yakeen NEET Dropper 2027
                </Link>
              </li>
              <li>
                <Link href="/#batches" className="hover:text-white transition-colors">
                  Arjuna JEE Class 11
                </Link>
              </li>
              <li>
                <Link href="/#batches" className="hover:text-white transition-colors">
                  Udaan Foundation (Class 8–10)
                </Link>
              </li>
              <li>
                <Link href="/#batches" className="hover:text-white transition-colors">
                  Prachand All India Test Series
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Free Student Vault</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#resources" className="hover:text-white transition-colors">
                  JEE &amp; NEET Formula Sheets
                </Link>
              </li>
              <li>
                <Link href="/#resources" className="hover:text-white transition-colors">
                  10 Years Solved PYQ Bank
                </Link>
              </li>
              <li>
                <Link href="/#resources" className="hover:text-white transition-colors">
                  NCERT Line-by-Line Biology
                </Link>
              </li>
              <li>
                <Link href="/#ecosystem" className="hover:text-white transition-colors">
                  Interactive NTA CBT Sample Test
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-white transition-colors text-indigo-300">
                  Student Portal Preview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Why Rankers Platform</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>IIT &amp; AIIMS Alumni Faculty</li>
              <li>Daily Practice Problems (DPPs)</li>
              <li>All India Rank Predictor</li>
              <li>24×7 Doubt Resolution Engine</li>
              <li>RPSAT Scholarship Program</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Rankers Platform (rankersplatform.in). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms &amp; Refund Policy</span>
            <span>Academic Integrity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
