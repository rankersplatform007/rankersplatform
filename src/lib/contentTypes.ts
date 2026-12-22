export type UploadSection = "updates" | "neet-paper" | "free-zone" | "batch-material";

export interface ContentItem {
  id: string;
  section: UploadSection;
  title: string;
  subtitle?: string;
  tag: string;
  badgeText?: string;
  batchId?: string;
  fileUrl?: string;
  fileName?: string;
  fileSizeBytes?: number;
  thumbnailUrl?: string;
  actionHref?: string;
  createdAt: string;
  isDefault?: boolean;
}

export interface SectionDefinition {
  id: UploadSection;
  stepNumber: number;
  shortName: string;
  title: string;
  destinationPath: string;
  placementSummary: string;
  acceptedFiles: string;
  needsThumbnail: boolean;
  needsBatch: boolean;
  accentColor: string;
  pillBg: string;
  pillText: string;
}

export const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    id: "updates",
    stepNumber: 1,
    shortName: "Updates Carousel",
    title: "Latest Updates Strip (Top of Homepage)",
    destinationPath: "/  →  Directly below Navbar (above Hero)",
    placementSummary:
      "Appears as a 16:9 thumbnail + title card inside the scrollable Next/Prev Updates strip right under the top navigation bar.",
    acceptedFiles: "16:9 Thumbnail Image (PNG/JPG/WebP) + Optional PDF/Notice",
    needsThumbnail: true,
    needsBatch: false,
    accentColor: "#F7931E",
    pillBg: "bg-amber-50",
    pillText: "text-amber-800",
  },
  {
    id: "neet-paper",
    stepNumber: 2,
    shortName: "NEET Paper Reader",
    title: "NEET Paper & Revision Vault (Sidebar)",
    destinationPath: "/neet-paper  →  Sidebar 'NEET Paper'",
    placementSummary:
      "Adds the PDF straight into the interactive in-website PDF.js Reader accessible from the 'NEET Paper' button in the left sidebar.",
    acceptedFiles: "PDF Document (Question Paper, Answer Key, or Notes)",
    needsThumbnail: false,
    needsBatch: false,
    accentColor: "#0B84D8",
    pillBg: "bg-sky-50",
    pillText: "text-[#0B84D8]",
  },
  {
    id: "free-zone",
    stepNumber: 3,
    shortName: "Free Zone Vault",
    title: "Free Study Resources Vault (/free-zone)",
    destinationPath: "/free-zone  →  Dedicated Free PDF Vault Page",
    placementSummary:
      "Appears inside the dedicated Free Zone PDF Vault page & homepage Free Zone card, opening inside the website's built-in reader.",
    acceptedFiles: "PDF Document (Formula Sheet, PYQ Pack, NCERT Notes)",
    needsThumbnail: false,
    needsBatch: false,
    accentColor: "#16A34A",
    pillBg: "bg-emerald-50",
    pillText: "text-emerald-700",
  },
  {
    id: "batch-material",
    stepNumber: 4,
    shortName: "Batch Material",
    title: "Batch Study Notes & DPPs (Courses & Portal)",
    destinationPath: "/portal  →  Student Portal + Chosen Batch",
    placementSummary:
      "Attaches lecture PDFs, DPPs, or test solutions directly to a chosen batch (Lakshya JEE, Yakeen NEET, Arjuna, etc.).",
    acceptedFiles: "PDF Document + Select Target Batch",
    needsThumbnail: false,
    needsBatch: true,
    accentColor: "#7C3AED",
    pillBg: "bg-violet-50",
    pillText: "text-violet-700",
  },
];

export const BATCH_OPTIONS = [
  { id: "lakshya-jee-12", label: "Lakshya JEE 2027 (Class 12)" },
  { id: "yakeen-neet-dropper", label: "Yakeen NEET Dropper 2027" },
  { id: "arjuna-jee-11", label: "Arjuna JEE Class 11" },
  { id: "udaan-foundation", label: "Udaan Foundation (Class 8–10)" },
  { id: "sankalp-neet-12", label: "Sankalp NEET 2027 (Class 12)" },
  { id: "prachand-aits", label: "Prachand All India Test Series" },
];

export const DEFAULT_UPDATES: ContentItem[] = [
  {
    id: "default-upd-neet-chem",
    section: "updates",
    title: "NEET Chemistry One-Page NCERT Revision Sheets (21 Chapters)",
    subtitle: "Open all 21 chapters inside our interactive PDF reader.",
    tag: "NEET PAPER",
    badgeText: "NEW PDF",
    thumbnailUrl: "/updates/update-neet-chem.svg",
    fileUrl: "/pdfs/neet-chemistry-revision-sheets.pdf",
    actionHref: "/neet-paper",
    createdAt: "2026-12-03T10:00:00.000Z",
    isDefault: true,
  },
  {
    id: "default-upd-rpsat",
    section: "updates",
    title: "RPSAT 2027 National Scholarship Exam — Up to 90% Tuition Waiver",
    subtitle: "Online proctored test for Class 8–12 & Droppers. Free registration.",
    tag: "SCHOLARSHIP",
    badgeText: "90% WAIVER",
    thumbnailUrl: "/updates/update-rpsat-2027.svg",
    actionHref: "/#scholarship",
    createdAt: "2026-12-02T10:00:00.000Z",
    isDefault: true,
  },
  {
    id: "default-upd-lakshya",
    section: "updates",
    title: "Lakshya JEE 2027 (Class 12) New Batch Schedule & Syllabus Released",
    subtitle: "IIT Alumni live classes + daily DPPs + 32 NTA CBT tests.",
    tag: "JEE 2027",
    badgeText: "BATCH OPEN",
    thumbnailUrl: "/updates/update-lakshya-jee.svg",
    actionHref: "/#batches",
    createdAt: "2026-12-01T10:00:00.000Z",
    isDefault: true,
  },
  {
    id: "default-upd-yakeen",
    section: "updates",
    title: "Yakeen NEET Dropper 2027 — 680+ Rankers Track & NCERT Line-by-Line",
    subtitle: "Starts with AIIMS mentors and 36 full-syllabus Grand Tests.",
    tag: "NEET 2027",
    badgeText: "DROPPER",
    thumbnailUrl: "/updates/update-yakeen-neet.svg",
    actionHref: "/#batches",
    createdAt: "2026-11-30T10:00:00.000Z",
    isDefault: true,
  },
  {
    id: "default-upd-aits",
    section: "updates",
    title: "Prachand All India Test Series (CBT Interface) Sample Test Live",
    subtitle: "Experience exact NTA question palette & instant AIR prediction.",
    tag: "TEST SERIES",
    badgeText: "CBT LIVE",
    thumbnailUrl: "/updates/update-aits-mock.svg",
    actionHref: "/#ecosystem",
    createdAt: "2026-11-29T10:00:00.000Z",
    isDefault: true,
  },
];

export const DEFAULT_NEET_PAPER_DOC: ContentItem = {
  id: "default-neet-chemistry-21",
  section: "neet-paper",
  title: "NEET Chemistry NCERT One-Page Revision Sheets (21 Chapters)",
  subtitle: "Built-in Class 11 & Class 12 interactive NCERT chapter sheets",
  tag: "NEET Chemistry • NCERT",
  badgeText: "21 Pages",
  fileUrl: "/pdfs/neet-chemistry-revision-sheets.pdf",
  fileName: "NEET_Chemistry_One_Page_Notes_A3.pdf",
  createdAt: "2026-12-03T10:00:00.000Z",
  isDefault: true,
};

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
