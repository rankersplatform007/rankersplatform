import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="rp-logo-header text-[#C8BEE3] border-t border-white/10">
      <div className="h-[2px] w-full rp-logo-spectrum" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2.5">
              <img
                src="/rp-logo.png"
                alt="Ranker's Platform Logo"
                className="w-10 h-10 rounded-full object-contain ring-2 ring-[#A87FFB]/45 bg-[#181523] shrink-0"
              />
              <div>
                <p className="text-lg font-extrabold text-white tracking-tight">
                  Ranker&apos;s Platform
                </p>
                <p className="text-xs text-[#A99EC9]">NEET • JEE • Foundation</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#C8BEE3]">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#A87FFB]" /> support@rankersplatform.in
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E130A8]" /> India
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <Link href="/" className="text-[#DFD7FE] hover:text-white transition-colors">
              Front Page
            </Link>
            <Link href="/test-series" className="text-[#F472B6] hover:text-[#E130A8] transition-colors">
              Test Series
            </Link>
            <Link href="/free-zone" className="text-[#A87FFB] hover:text-white transition-colors">
              Free Zone
            </Link>
            <Link href="/founder" className="text-white/90 hover:text-white transition-colors">
              Founder
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-[#A99EC9] flex flex-col sm:flex-row items-center justify-between gap-2">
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
