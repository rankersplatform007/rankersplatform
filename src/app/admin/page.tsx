"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { upload } from "@vercel/blob/client";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Lock,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import {
  BATCH_OPTIONS,
  formatBytes,
  SECTION_DEFINITIONS,
  type ContentItem,
  type UploadSection,
} from "@/lib/contentTypes";

function SectionMiniWireframe({ section }: { section: UploadSection }) {
  return (
    <div className="w-full h-24 rounded-xl bg-[#0A1630] p-2.5 flex gap-2 border border-white/10">
      {/* Mini Sidebar */}
      <div className="w-7 rounded-lg bg-white/5 p-1 flex flex-col gap-1 shrink-0">
        <div className="w-full h-1.5 rounded bg-white/20" />
        <div
          className={`w-full h-3 rounded transition-colors ${
            section === "neet-paper"
              ? "bg-[#22B8F0] ring-2 ring-[#22B8F0]/50"
              : "bg-white/15"
          }`}
          title="Sidebar NEET Paper"
        />
        <div className="w-full h-1.5 rounded bg-white/15" />
      </div>

      {/* Mini Main Canvas */}
      <div className="flex-1 flex flex-col gap-1.5">
        {/* Mini Navbar */}
        <div className="h-2.5 rounded bg-white/15 w-full" />

        {/* Top Updates Strip (Highlighted for 'updates') */}
        <div
          className={`h-4 rounded px-1 flex items-center gap-1 ${
            section === "updates"
              ? "bg-[#F7931E]/35 border border-[#FDC010]"
              : "bg-white/5"
          }`}
        >
          <div
            className={`h-2.5 flex-1 rounded-xs ${
              section === "updates" ? "bg-[#FDC010]" : "bg-white/20"
            }`}
          />
          <div
            className={`h-2.5 flex-1 rounded-xs ${
              section === "updates" ? "bg-[#FDC010]" : "bg-white/20"
            }`}
          />
          <div
            className={`h-2.5 flex-1 rounded-xs ${
              section === "updates" ? "bg-[#FDC010]" : "bg-white/20"
            }`}
          />
        </div>

        {/* Bottom Split: Free Zone + Portal Batch */}
        <div className="flex-1 grid grid-cols-2 gap-1.5">
          <div
            className={`rounded p-1 ${
              section === "free-zone"
                ? "bg-[#16A34A]/35 border border-emerald-400"
                : section === "neet-paper"
                ? "bg-[#0B84D8]/35 border border-[#22B8F0]"
                : "bg-white/5"
            }`}
          />
          <div
            className={`rounded p-1 ${
              section === "batch-material"
                ? "bg-violet-500/40 border border-violet-300"
                : "bg-white/5"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default function AdminStudioPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageConnected, setStorageConnected] = useState(true);

  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [selectedSection, setSelectedSection] = useState<UploadSection>("updates");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [tag, setTag] = useState("NEW UPDATE");
  const [badgeText, setBadgeText] = useState("NEW");
  const [batchId, setBatchId] = useState(BATCH_OPTIONS[0].id);
  const [actionHref, setActionHref] = useState("/neet-paper");

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [thumbPreviewUrl, setThumbPreviewUrl] = useState<string | null>(null);

  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [uploadedItems, setUploadedItems] = useState<ContentItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const activeDef = useMemo(
    () => SECTION_DEFINITIONS.find((s) => s.id === selectedSection) ?? SECTION_DEFINITIONS[0],
    [selectedSection]
  );

  const loadContentCatalog = useCallback(async () => {
    setLoadingItems(true);
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          uploadedItems?: ContentItem[];
          storageConnected?: boolean;
        };
        setUploadedItems(data.uploadedItems || []);
        if (typeof data.storageConnected === "boolean") {
          setStorageConnected(data.storageConnected);
        }
      }
    } finally {
      setLoadingItems(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramSection = params.get("section") as UploadSection | null;
    if (
      paramSection &&
      SECTION_DEFINITIONS.some((def) => def.id === paramSection)
    ) {
      setSelectedSection(paramSection);
    }

    fetch("/api/admin/auth", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { authenticated?: boolean; storageConnected?: boolean } | null) => {
        setAuthenticated(Boolean(data?.authenticated));
        if (typeof data?.storageConnected === "boolean") {
          setStorageConnected(data.storageConnected);
        }
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));

    loadContentCatalog();
  }, [loadContentCatalog]);

  useEffect(() => {
    if (!thumbFile) {
      setThumbPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(thumbFile);
    setThumbPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [thumbFile]);

  const handleSelectSection = (section: UploadSection) => {
    setSelectedSection(section);
    setPublishMessage(null);
    if (section === "updates") {
      setTag("NEW UPDATE");
      setBadgeText("LATEST");
      setActionHref("/neet-paper");
    } else if (section === "neet-paper") {
      setTag("NEET PAPER");
      setBadgeText("PDF");
    } else if (section === "free-zone") {
      setTag("FREE ZONE");
      setBadgeText("NOTES");
    } else {
      setTag("BATCH DPP");
      setBadgeText("PDF");
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Invalid Admin Passcode.");
      } else {
        setAuthenticated(true);
        setPasscode("");
      }
    } catch {
      setAuthError("Unable to reach authentication endpoint.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishMessage(null);

    if (!title.trim() || title.trim().length < 3) {
      setPublishMessage({
        type: "error",
        text: "Please enter a clear title (at least 3 characters).",
      });
      return;
    }

    if (selectedSection !== "updates" && !pdfFile) {
      setPublishMessage({
        type: "error",
        text: `Please attach a PDF file for ${activeDef.shortName}.`,
      });
      return;
    }

    if (selectedSection === "updates" && !thumbFile && !pdfFile) {
      setPublishMessage({
        type: "error",
        text: "Please upload a 16:9 thumbnail image (and optionally a PDF) for the Updates Carousel.",
      });
      return;
    }

    setPublishing(true);
    setUploadProgress(5);

    try {
      let uploadedThumbUrl: string | undefined;
      let uploadedPdfUrl: string | undefined;

      if (thumbFile) {
        const cleanName = thumbFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const blob = await upload(`${selectedSection}/thumb-${cleanName}`, thumbFile, {
          access: "public",
          handleUploadUrl: "/api/admin/blob-upload",
          onUploadProgress: (evt) => {
            setUploadProgress(Math.max(10, Math.round(evt.percentage * 0.45)));
          },
        });
        uploadedThumbUrl = blob.url;
      }

      if (pdfFile) {
        const cleanName = pdfFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const blob = await upload(`${selectedSection}/${cleanName}`, pdfFile, {
          access: "public",
          handleUploadUrl: "/api/admin/blob-upload",
          multipart: pdfFile.size > 4 * 1024 * 1024,
          onUploadProgress: (evt) => {
            const base = thumbFile ? 45 : 10;
            setUploadProgress(Math.min(92, base + Math.round(evt.percentage * 0.5)));
          },
        });
        uploadedPdfUrl = blob.url;
      }

      setUploadProgress(95);

      const res = await fetch("/api/admin/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: selectedSection,
          title: title.trim(),
          subtitle: subtitle.trim() || undefined,
          tag: tag.trim() || activeDef.shortName,
          badgeText: badgeText.trim() || "NEW",
          batchId: selectedSection === "batch-material" ? batchId : undefined,
          fileUrl: uploadedPdfUrl,
          fileName: pdfFile?.name,
          fileSizeBytes: pdfFile?.size,
          thumbnailUrl: uploadedThumbUrl,
          actionHref:
            selectedSection === "updates"
              ? uploadedPdfUrl
                ? `/neet-paper?url=${encodeURIComponent(
                    uploadedPdfUrl
                  )}&title=${encodeURIComponent(title.trim())}`
                : actionHref
              : undefined,
        }),
      });

      const payload = (await res.json()) as { error?: string; item?: ContentItem };
      if (!res.ok) {
        throw new Error(payload.error || "Failed to publish content.");
      }

      setUploadProgress(100);
      setTitle("");
      setSubtitle("");
      setPdfFile(null);
      setThumbFile(null);
      setPublishMessage({
        type: "success",
        text: `Published live to "${activeDef.title}"! Visitors can see it immediately.`,
      });
      await loadContentCatalog();
    } catch (err) {
      setPublishMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Upload failed. Check Vercel Blob connection and try again.",
      });
    } finally {
      setPublishing(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/items?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setUploadedItems((prev) => prev.filter((i) => i.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const getSectionViewUrl = (item: ContentItem): string => {
    if (item.section === "updates") return "/#updates";
    if (item.section === "neet-paper") return `/neet-paper?doc=${encodeURIComponent(item.id)}`;
    if (item.section === "free-zone") return "/#resources";
    return "/portal";
  };

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] text-[#0B1530]">
      <AppSidebar
        active="admin"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin App Bar */}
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
              <div className="flex items-center gap-2">
                <p className="text-sm sm:text-base font-extrabold text-[#0B1530]">
                  Content Upload Studio (Admin)
                </p>
                <span
                  className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    storageConnected
                      ? "bg-[#E8F8EF] text-[#16A34A]"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  <Cloud className="w-3 h-3" />
                  {storageConnected ? "Vercel Blob Ready" : "Local Mode (No Blob Token)"}
                </span>
              </div>
              <p className="text-[11px] text-[#8A94AB] hidden sm:block">
                Pick the exact website section first, upload PDF/thumbnail, preview, and publish live.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E6EAF2] hover:border-rose-300 text-xs font-bold text-[#46516B] hover:text-rose-600 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock Admin
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> View Live Site
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {!authChecked ? (
            <div className="py-24 text-center text-sm font-semibold text-[#8A94AB]">
              Checking admin session...
            </div>
          ) : !authenticated ? (
            /* Passcode Gate */
            <div className="max-w-md mx-auto my-8 bg-white rounded-3xl border border-[#E6EAF2] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0A1630] text-[#22B8F0] flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7931E]">
                    Protected Studio
                  </span>
                  <h1 className="text-xl font-extrabold text-[#0B1530]">
                    Unlock Ranker&apos;s Platform Admin
                  </h1>
                </div>
              </div>

              <p className="text-xs text-[#46516B] leading-relaxed">
                Enter your Admin Passcode to upload <strong>Latest Updates</strong>,{" "}
                <strong>NEET Paper PDFs</strong>, <strong>Free Zone Notes</strong>, and{" "}
                <strong>Batch Materials</strong> directly to your live site.
              </p>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                    Admin Passcode
                  </label>
                  <input
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode..."
                    className="w-full rounded-xl border border-[#E6EAF2] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                  />
                </div>

                {authError && (
                  <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-full rp-grad-bg text-white text-sm font-extrabold shadow-md hover:opacity-95 disabled:opacity-60 cursor-pointer"
                >
                  {authBusy ? "Verifying..." : "Unlock Upload Studio →"}
                </button>
              </form>

              <p className="text-[11px] text-[#8A94AB] leading-relaxed pt-2 border-t border-[#E6EAF2]">
                Tip: You can change the passcode anytime inside{" "}
                <strong>Vercel Project Settings → Environment Variables → ADMIN_PASSCODE</strong>.
              </p>
            </div>
          ) : (
            <>
              {!storageConnected && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
                  <strong>Heads up:</strong> `BLOB_READ_WRITE_TOKEN` is not loaded in this local
                  process. Uploads work directly on your deployed Vercel URL (`rankersplatform.vercel.app` / `rankersplatform.in`), or locally after running `vercel env pull`.
                </div>
              )}

              {/* STEP 1: VISUAL SECTION DESTINATION MAP */}
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B84D8]">
                      Step 1 — Zero Guesswork Section Targeting
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1530]">
                      Where do you want this upload to appear?
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#46516B]">
                    Highlighted area in each mini-map shows exact placement on your live website.
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {SECTION_DEFINITIONS.map((def) => {
                    const active = def.id === selectedSection;
                    return (
                      <button
                        key={def.id}
                        type="button"
                        onClick={() => handleSelectSection(def.id)}
                        className={`text-left rounded-2xl p-4 border-2 transition-all space-y-3 cursor-pointer bg-white ${
                          active
                            ? "border-[#0B84D8] shadow-[0_8px_24px_rgba(11,132,216,0.14)] ring-2 ring-[#0B84D8]/15"
                            : "border-[#E6EAF2] hover:border-[#0B84D8]/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${def.pillBg} ${def.pillText}`}
                          >
                            {def.stepNumber}. {def.shortName}
                          </span>
                          {active && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0B84D8]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                            </span>
                          )}
                        </div>

                        <SectionMiniWireframe section={def.id} />

                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-[#0B1530]">{def.title}</h3>
                          <p className="text-[11px] font-mono font-bold text-[#0B84D8]">
                            {def.destinationPath}
                          </p>
                          <p className="text-xs text-[#46516B] leading-relaxed">
                            {def.placementSummary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* STEP 2: UPLOAD FORM + LIVE SITE PREVIEW */}
              <section className="grid lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handlePublish}
                  className="lg:col-span-7 bg-white rounded-2xl border border-[#E6EAF2] p-5 sm:p-6 space-y-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6EAF2]">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7931E]">
                        Step 2 — Upload &amp; Publish
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0B1530]">
                        Uploading into:{" "}
                        <span className="text-[#0B84D8]">{activeDef.shortName}</span>
                      </h3>
                      <p className="text-xs text-[#8A94AB]">{activeDef.destinationPath}</p>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-[#16A34A]" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                        Display Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={
                          selectedSection === "updates"
                            ? "e.g. NEET 2027 Physics One-Shot Formula Book Released"
                            : selectedSection === "neet-paper"
                            ? "e.g. NEET 2026 Official Question Paper + Solutions"
                            : "e.g. Electrostatics Solved PYQ Booklet (2015–2025)"
                        }
                        className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                        Short Subtitle / Notes Summary
                      </label>
                      <input
                        type="text"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        placeholder="e.g. Class 11 & 12 complete chapter coverage • Updated syllabus"
                        className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                        Subject / Category Tag
                      </label>
                      <input
                        type="text"
                        value={tag}
                        onChange={(e) => setTag(e.target.value)}
                        placeholder="NEET PAPER / PHYSICS / UPDATE"
                        className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                        Highlight Pill Badge
                      </label>
                      <input
                        type="text"
                        value={badgeText}
                        onChange={(e) => setBadgeText(e.target.value)}
                        placeholder="NEW / FREE / IMPORTANT"
                        className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                      />
                    </div>

                    {activeDef.needsBatch && (
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                          Target Batch *
                        </label>
                        <select
                          value={batchId}
                          onChange={(e) => setBatchId(e.target.value)}
                          className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                        >
                          {BATCH_OPTIONS.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {activeDef.needsThumbnail && (
                      <div className="sm:col-span-2 space-y-2">
                        <label className="block text-xs font-bold text-[#0B1530]">
                          16:9 Update Thumbnail Image (PNG, JPG, WebP)
                        </label>
                        <label className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#0B84D8]/35 bg-[#F6F8FC] hover:border-[#0B84D8] p-4 cursor-pointer transition-colors">
                          <span className="flex items-center gap-3 text-xs text-[#46516B]">
                            <ImageIcon className="w-5 h-5 text-[#0B84D8] shrink-0" />
                            <span>
                              {thumbFile ? (
                                <strong className="text-[#0B1530]">
                                  {thumbFile.name} ({formatBytes(thumbFile.size)})
                                </strong>
                              ) : (
                                "Choose thumbnail image (16:9 ratio looks crispest in top strip)"
                              )}
                            </span>
                          </span>
                          <span className="px-3 py-1.5 rounded-full bg-white border border-[#E6EAF2] text-xs font-bold text-[#0B1530] shrink-0">
                            Browse Image
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            className="hidden"
                            onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
                          />
                        </label>
                      </div>
                    )}

                    <div className="sm:col-span-2 space-y-2">
                      <label className="block text-xs font-bold text-[#0B1530]">
                        PDF Document {selectedSection === "updates" ? "(Optional — opens inside site on click)" : "*"}
                      </label>
                      <label className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#E6EAF2] bg-[#F6F8FC] hover:border-[#0B84D8] p-4 cursor-pointer transition-colors">
                        <span className="flex items-center gap-3 text-xs text-[#46516B]">
                          <FileText className="w-5 h-5 text-[#F7931E] shrink-0" />
                          <span>
                            {pdfFile ? (
                              <strong className="text-[#0B1530]">
                                {pdfFile.name} ({formatBytes(pdfFile.size)})
                              </strong>
                            ) : (
                              "Select PDF file (up to 50 MB) — opens inside the website reader"
                            )}
                          </span>
                        </span>
                        <span className="px-3 py-1.5 rounded-full bg-white border border-[#E6EAF2] text-xs font-bold text-[#0B1530] shrink-0">
                          Choose PDF
                        </span>
                        <input
                          type="file"
                          accept="application/pdf"
                          className="hidden"
                          onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>

                    {selectedSection === "updates" && !pdfFile && (
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#0B1530] mb-1.5">
                          On-Click Destination (if no PDF attached)
                        </label>
                        <select
                          value={actionHref}
                          onChange={(e) => setActionHref(e.target.value)}
                          className="w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B84D8]"
                        >
                          <option value="/neet-paper">Open NEET Paper Reader (/neet-paper)</option>
                          <option value="/#batches">Jump to Live Batches (/#batches)</option>
                          <option value="/#scholarship">Open RPSAT Scholarship Form</option>
                          <option value="/#resources">Jump to Free Study Vault (/#resources)</option>
                          <option value="/portal">Open Student Portal (/portal)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {publishing && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold text-[#0B84D8]">
                        <span>Uploading to {activeDef.shortName}...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EEF4FF] overflow-hidden">
                        <div
                          className="h-full rp-grad-bg transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {publishMessage && (
                    <div
                      className={`rounded-xl px-4 py-3 text-xs font-semibold border ${
                        publishMessage.type === "success"
                          ? "bg-[#E8F8EF] border-emerald-200 text-emerald-800"
                          : "bg-rose-50 border-rose-200 text-rose-700"
                      }`}
                    >
                      {publishMessage.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={publishing}
                    className="w-full py-3.5 rounded-full rp-grad-bg text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 disabled:opacity-60 cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4" />
                    {publishing
                      ? "Publishing Live..."
                      : `Publish Directly to ${activeDef.shortName}`}
                  </button>
                </form>

                {/* Live Visual Preview */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B84D8]">
                      Live Website Card Preview
                    </span>
                    <span className="text-[11px] font-semibold text-[#8A94AB]">
                      Destination: {activeDef.shortName}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#F6F8FC] border border-[#E6EAF2] p-4 space-y-3">
                    {selectedSection === "updates" ? (
                      <div className="space-y-2.5">
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1630] via-[#13295B] to-[#0B84D8] border border-[#E6EAF2]">
                          {thumbPreviewUrl ? (
                            <img
                              src={thumbPreviewUrl}
                              alt="Thumbnail preview"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full p-4 flex flex-col justify-between text-white">
                              <span className="inline-flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FDC010] text-[#0A1630] text-[10px] font-extrabold">
                                <Sparkles className="w-3 h-3" /> {tag || "UPDATE"}
                              </span>
                              <p className="text-sm font-extrabold line-clamp-2">
                                {title || "Your Update Title Appears Here"}
                              </p>
                            </div>
                          )}
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#0A1630]/85 text-white text-[10px] font-extrabold">
                              {tag || "UPDATE"}
                            </span>
                            {badgeText && (
                              <span className="px-2 py-0.5 rounded-full bg-[#F7931E] text-white text-[10px] font-extrabold">
                                {badgeText}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-extrabold text-[#0B1530]">
                              {title || "Your Update Title Appears Here"}
                            </p>
                            <p className="text-xs text-[#46516B] mt-0.5">
                              {subtitle || "Optional short description below thumbnail."}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#0B84D8] shrink-0" />
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-white border border-[#0B84D8]/30 p-4 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${activeDef.pillBg} ${activeDef.pillText}`}>
                            {tag || activeDef.shortName}
                          </span>
                          <span className="text-[11px] font-bold text-[#8A94AB]">
                            {badgeText || "PDF"}
                          </span>
                        </div>
                        <p className="text-sm font-extrabold text-[#0B1530]">
                          {title || `Your ${activeDef.shortName} Title`}
                        </p>
                        <p className="text-xs text-[#46516B]">
                          {subtitle || pdfFile?.name || "Attached PDF opens in-site"}
                        </p>
                        {selectedSection === "batch-material" && (
                          <p className="text-[11px] font-bold text-violet-700">
                            Target Batch:{" "}
                            {BATCH_OPTIONS.find((b) => b.id === batchId)?.label}
                          </p>
                        )}
                        <div className="pt-1">
                          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full rp-grad-bg text-white text-xs font-bold">
                            <FileText className="w-3.5 h-3.5" /> Open Inside Website Reader
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#0A1630] text-[#B9C4DD] p-3.5 text-xs leading-relaxed space-y-1">
                    <p className="font-bold text-white">Exact Placement Confirmation</p>
                    <p>
                      Clicking Publish saves the file straight to{" "}
                      <strong className="text-[#22B8F0]">{activeDef.destinationPath}</strong>.
                    </p>
                  </div>
                </div>
              </section>

              {/* STEP 3: MANAGE LIVE UPLOADS */}
              <section className="bg-white rounded-2xl border border-[#E6EAF2] p-5 sm:p-6 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B84D8]">
                      Step 3 — Live Content Directory
                    </span>
                    <h2 className="text-lg font-extrabold text-[#0B1530]">
                      Uploaded Files Currently Live ({uploadedItems.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={loadContentCatalog}
                    className="px-3.5 py-1.5 rounded-full border border-[#E6EAF2] hover:border-[#0B84D8] text-xs font-bold text-[#0B1530] cursor-pointer"
                  >
                    {loadingItems ? "Refreshing..." : "Refresh List"}
                  </button>
                </div>

                {uploadedItems.length === 0 ? (
                  <div className="rounded-2xl bg-[#F6F8FC] border border-dashed border-[#E6EAF2] p-8 text-center space-y-1.5">
                    <p className="text-sm font-bold text-[#0B1530]">
                      No custom uploads published yet
                    </p>
                    <p className="text-xs text-[#8A94AB]">
                      Built-in default updates &amp; NEET Chemistry Revision PDFs are active. Any
                      file you publish above will appear here with its exact website section badge.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E6EAF2]">
                    {uploadedItems.map((item) => {
                      const def = SECTION_DEFINITIONS.find((s) => s.id === item.section);
                      return (
                        <div
                          key={item.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            {item.thumbnailUrl ? (
                              <img
                                src={item.thumbnailUrl}
                                alt={item.title}
                                className="w-20 aspect-video rounded-lg object-cover border border-[#E6EAF2] shrink-0"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-xl bg-[#EEF4FF] text-[#0B84D8] flex items-center justify-center shrink-0">
                                <FileText className="w-5 h-5" />
                              </div>
                            )}

                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                    def?.pillBg || "bg-slate-100"
                                  } ${def?.pillText || "text-[#0B1530]"}`}
                                >
                                  Section: {def?.shortName || item.section}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-[#F6F8FC] text-[#46516B] text-[10px] font-bold">
                                  {item.tag}
                                </span>
                                {item.fileSizeBytes && (
                                  <span className="text-[11px] text-[#8A94AB]">
                                    {formatBytes(item.fileSizeBytes)}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-extrabold text-[#0B1530] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#8A94AB]">
                                Published {new Date(item.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <Link
                              href={getSectionViewUrl(item)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E6EAF2] hover:border-[#0B84D8] text-xs font-bold text-[#0B1530]"
                            >
                              View Live <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              disabled={deletingId === item.id}
                              onClick={() => handleDelete(item.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              {deletingId === item.id ? "Removing..." : "Delete"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
