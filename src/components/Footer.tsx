import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="text-white/80 border-t border-white/15"
      style={{
        background: "linear-gradient(90deg, #0E4D5C 0%, #213B70 52%, #472485 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2.5">
              <img
                src="/rp-logo.png"
                alt="Ranker's Platform Logo"
                className="w-10 h-10 rounded-full object-contain ring-2 ring-white/30 bg-[#18191B] shrink-0"
              />
              <div>
                <p className="text-lg font-extrabold text-white tracking-tight">
                  Ranker&apos;s Platform
                </p>
                <p className="text-xs text-white/75">NEET • JEE • Foundation</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-white/80">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#5CE1E6]" /> support@rankersplatform.in
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C4B5FD]" /> India
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <Link href="/" className="text-white/85 hover:text-white transition-colors">
              Front Page
            </Link>
            <Link href="/test-series" className="text-[#5CE1E6] hover:text-white transition-colors">
              Test Series
            </Link>
            <Link href="/#resources" className="text-white hover:underline transition-colors">
              Free Zone
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 text-xs text-white/70 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} Ranker&apos;s Platform (rankersplatform.in). All rights
            reserved.
          </p>
          <span>Test Series • Free Zone</span>
        </div>
      </div>
    </footer>
  );
}
