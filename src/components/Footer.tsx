import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#161616] text-[#B8B8B8] border-t border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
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
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#AEB9D4]">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#1EA7E8]" /> support@rankersplatform.in
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F7931E]" /> India
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <Link href="/" className="hover:text-white transition-colors">
              Front Page
            </Link>
            <Link href="/test-series" className="hover:text-white transition-colors text-[#F7931E]">
              Test Series
            </Link>
            <Link href="/#resources" className="hover:text-white transition-colors text-[#22B8F0]">
              Free Zone
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-[#8A94AB] flex flex-col sm:flex-row items-center justify-between gap-2">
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
