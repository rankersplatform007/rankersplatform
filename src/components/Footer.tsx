import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#070F22] text-[#AEB9D4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/rp-logo.png"
                alt="Ranker's Platform Logo"
                className="w-10 h-10 rounded-full object-contain ring-1 ring-white/15 shrink-0"
              />
              <div>
                <p className="text-lg font-extrabold text-white tracking-tight">
                  Ranker&apos;s <span className="rp-grad-text">Platform</span>
                </p>
                <p className="text-xs text-[#8A94AB]">NEET • JEE • Foundation</p>
              </div>
            </div>
            <p className="text-sm text-[#AEB9D4] leading-relaxed">
              Live + recorded classes, notes, PYQs and All India test series for NEET, JEE and
              11th–12th Foundation.
            </p>
            <div className="space-y-2 text-xs text-[#AEB9D4]">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1EA7E8]" /> support@rankersplatform.in
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F7931E]" /> +91 98XXX XXXXX (Academic Desk)
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1EA7E8]" /> India • Online Learning Hub
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Popular Batches</h4>
            <ul className="space-y-2.5 text-sm text-[#AEB9D4]">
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
            <h4 className="text-sm font-bold text-white mb-4">Free Zone</h4>
            <ul className="space-y-2.5 text-sm text-[#AEB9D4]">
              <li>
                <Link href="/neet-paper" className="hover:text-white transition-colors text-[#F7931E] font-semibold">
                  NEET Paper — Chemistry Revision PDF
                </Link>
              </li>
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
                <Link href="/portal" className="hover:text-white transition-colors text-[#22B8F0]">
                  Student Portal Preview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Why Ranker&apos;s Platform</h4>
            <ul className="space-y-2.5 text-sm text-[#AEB9D4]">
              <li>IIT &amp; AIIMS Alumni Faculty</li>
              <li>Daily Practice Problems (DPPs)</li>
              <li>All India Rank Predictor</li>
              <li>24×7 Doubt Resolution Engine</li>
              <li>RPSAT Scholarship Program</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A94AB]">
          <p>
            © {new Date().getFullYear()} Ranker&apos;s Platform (rankersplatform.in). All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-[#22B8F0] hover:text-white font-semibold transition-colors">
              Admin Studio
            </Link>
            <span>Privacy Policy</span>
            <span>Terms &amp; Refund Policy</span>
            <span>Academic Integrity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
