"use client";

import { Atom, ChevronRight, Dna, FlaskConical } from "lucide-react";

export type ClassLevel = "11" | "12";
export type SubjectId = "physics" | "chemistry" | "biology";

export interface ClassSubjectCardItem {
  key: string;
  classLevel: ClassLevel;
  subjectId: SubjectId;
  subjectName: string;
  metaText: string;
  statusTag?: string;
}

interface ClassSubjectTrackSectionsProps {
  variant: "free-zone" | "test-series";
  selectedKey?: string | null;
  onSelectCard: (item: ClassSubjectCardItem) => void;
}

const SUBJECT_VISUALS: Record<
  SubjectId,
  {
    name: string;
    icon: typeof Atom;
    pillBg: string;
    ringClass: string;
  }
> = {
  physics: {
    name: "Physics",
    icon: Atom,
    pillBg: "bg-[#5B4DF0]",
    ringClass: "ring-[#5B4DF0]/25",
  },
  chemistry: {
    name: "Chemistry",
    icon: FlaskConical,
    pillBg: "bg-[#009965]",
    ringClass: "ring-[#009965]/25",
  },
  biology: {
    name: "Biology",
    icon: Dna,
    pillBg: "bg-[#E11D48]",
    ringClass: "ring-[#E11D48]/25",
  },
};

const FREE_ZONE_SECTIONS: Record<ClassLevel, ClassSubjectCardItem[]> = {
  "11": [
    {
      key: "11-physics",
      classLevel: "11",
      subjectId: "physics",
      subjectName: "Physics",
      metaText: "Units 1–3 · Formula & PYQ Vault",
    },
    {
      key: "11-chemistry",
      classLevel: "11",
      subjectId: "chemistry",
      subjectName: "Chemistry",
      metaText: "9 NCERT Chs · One-Page PDF",
      statusTag: "PDF Live",
    },
    {
      key: "11-biology",
      classLevel: "11",
      subjectId: "biology",
      subjectName: "Biology",
      metaText: "Units 1–5 · NCERT Highlights",
    },
  ],
  "12": [
    {
      key: "12-physics",
      classLevel: "12",
      subjectId: "physics",
      subjectName: "Physics",
      metaText: "Formula & PYQ Vault",
    },
    {
      key: "12-chemistry",
      classLevel: "12",
      subjectId: "chemistry",
      subjectName: "Chemistry",
      metaText: "11 NCERT Chs · One-Page PDF",
      statusTag: "PDF Live",
    },
    {
      key: "12-biology",
      classLevel: "12",
      subjectId: "biology",
      subjectName: "Biology",
      metaText: "NCERT Notes & PYQ Bank",
    },
  ],
};

const TEST_SERIES_SECTIONS: Record<ClassLevel, ClassSubjectCardItem[]> = {
  "11": [
    {
      key: "11-physics",
      classLevel: "11",
      subjectId: "physics",
      subjectName: "Physics",
      metaText: "Units 1–3 · 60 MCQs · 240 Marks",
      statusTag: "Live Test",
    },
    {
      key: "11-chemistry",
      classLevel: "11",
      subjectId: "chemistry",
      subjectName: "Chemistry",
      metaText: "9 NCERT Chs · Revision Track",
    },
    {
      key: "11-biology",
      classLevel: "11",
      subjectId: "biology",
      subjectName: "Biology",
      metaText: "Units 1–5 · 100 MCQs · 400 Marks",
      statusTag: "Live Test",
    },
  ],
  "12": [
    {
      key: "12-physics",
      classLevel: "12",
      subjectId: "physics",
      subjectName: "Physics",
      metaText: "Electrostatics to Modern Physics",
    },
    {
      key: "12-chemistry",
      classLevel: "12",
      subjectId: "chemistry",
      subjectName: "Chemistry",
      metaText: "11 NCERT Chs · Revision Track",
    },
    {
      key: "12-biology",
      classLevel: "12",
      subjectId: "biology",
      subjectName: "Biology",
      metaText: "Reproduction to Ecology",
    },
  ],
};

export function ClassSubjectTrackSections({
  variant,
  selectedKey,
  onSelectCard,
}: ClassSubjectTrackSectionsProps) {
  const sections = variant === "free-zone" ? FREE_ZONE_SECTIONS : TEST_SERIES_SECTIONS;

  const classConfigs: { level: ClassLevel; label: string; subtitle: string; badgeClass: string }[] = [
    {
      level: "11",
      label: "Class 11",
      subtitle:
        variant === "free-zone"
          ? "Foundation NCERT PDFs & Formula Vaults"
          : "Class 11 PYQ Pattern Mock Tests & Revision",
      badgeClass: "bg-[#F3EEFF] text-[#6D4AFF] border-[#A87FFB]/35",
    },
    {
      level: "12",
      label: "Class 12",
      subtitle:
        variant === "free-zone"
          ? "Class 12 Revision PDFs & Solved PYQ Vaults"
          : "Class 12 Board & NEET Practice Tracks",
      badgeClass: "bg-[#FCECF7] text-[#E130A8] border-[#F472B6]/35",
    },
  ];

  return (
    <section
      aria-label="Class 11 and Class 12 Subjects"
      className="grid lg:grid-cols-2 gap-6"
    >
      {classConfigs.map((cfg) => (
        <div
          key={cfg.level}
          className="rounded-3xl bg-white border border-[#E6DFF5] p-5 sm:p-6 space-y-4 shadow-xs"
        >
          {/* Section Header: Class 11 or Class 12 */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div>
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full border text-[11px] font-extrabold uppercase tracking-wider ${cfg.badgeClass}`}
              >
                {cfg.label}
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#181523] mt-1.5">
                {cfg.label} Subjects
              </h2>
              <p className="text-xs text-[#7C7499]">{cfg.subtitle}</p>
            </div>
            <span className="text-[11px] font-bold text-[#7C7499]">3 Subjects</span>
          </div>

          {/* 3 Subject Cards matching exact visual reference (Physics, Chemistry, Biology) */}
          <div className="space-y-3">
            {sections[cfg.level].map((card) => {
              const visual = SUBJECT_VISUALS[card.subjectId];
              const Icon = visual.icon;
              const isSelected = selectedKey === card.key;

              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => onSelectCard(card)}
                  className={`w-full text-left rounded-2xl border bg-white px-4 py-3.5 flex items-center justify-between gap-3.5 transition-all cursor-pointer group ${
                    isSelected
                      ? `border-[#6D4AFF] ring-2 ${visual.ringClass} shadow-sm`
                      : "border-[#E6DFF5] hover:border-[#A87FFB] hover:shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Vertical Rounded-Pill Colored Icon Badge */}
                    <div
                      className={`w-10 h-14 rounded-full ${visual.pillBg} text-white flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#181523]">
                          {card.subjectName}
                        </h3>
                        {card.statusTag && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[10px] font-extrabold uppercase tracking-wide">
                            {card.statusTag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#7C7499] truncate">
                        {card.metaText}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[#6D4AFF] translate-x-0.5"
                        : "text-[#7C7499] group-hover:text-[#181523] group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
