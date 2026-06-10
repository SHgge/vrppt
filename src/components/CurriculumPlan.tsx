import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarClock,
  Check,
  Dna,
  FlaskConical,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  curriculumMeta,
  curriculumPlan,
  ui,
  type GradePlan,
  type LabStatus,
} from "../data/content";

const STATUS: Record<
  LabStatus,
  { label: string; chip: string; icon: LucideIcon }
> = {
  ready: {
    label: curriculumMeta.statusLabels.ready,
    chip: "bg-teal/15 text-teal-400 ring-teal/30",
    icon: Check,
  },
  building: {
    label: curriculumMeta.statusLabels.building,
    chip: "bg-cyan/15 text-cyan-300 ring-cyan/30",
    icon: Wrench,
  },
  planned: {
    label: curriculumMeta.statusLabels.planned,
    chip: "bg-surface/5 text-mistdim ring-line/10",
    icon: CalendarClock,
  },
};

const SUBJECT_ICON: Record<string, LucideIcon> = {
  Биологи: Dna,
  Хими: FlaskConical,
};

const LEVELS: GradePlan["level"][] = ["middle", "high"];

function StatusBadge({ status }: { status: LabStatus }) {
  const s = STATUS[status];
  const Icon = s.icon;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${s.chip}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {s.label}
    </span>
  );
}

/**
 * Curriculum VR-lab plan by grade. A subject context row (Биологи active, Хими
 * shown as a disabled "Удахгүй" chip), a grade selector grouped into Дунд/Ахлах
 * анги, a status legend, and an animated lab-card grid that re-staggers when the
 * grade changes. Parent-friendly: only module title + one line + status.
 */
export default function CurriculumPlan() {
  const reduce = useReducedMotion();
  const firstAvailable = Math.max(
    0,
    curriculumPlan.findIndex((s) => s.available)
  );
  const [subjectIdx, setSubjectIdx] = useState(firstAvailable);
  const [gradeIdx, setGradeIdx] = useState(0);

  const subject = curriculumPlan[subjectIdx];
  const grades = subject.grades;
  const labs = grades[gradeIdx]?.labs ?? [];
  const SubjIcon = SUBJECT_ICON[subject.subject] ?? Dna;

  return (
    <div>
      {/* Subject context — mutually-exclusive filter chips (toggle buttons) */}
      <div
        role="group"
        aria-label="Хичээл сонгох"
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
      >
        {curriculumPlan.map((s, i) => {
          const Icon = SUBJECT_ICON[s.subject] ?? Dna;
          if (!s.available) {
            return (
              <span
                key={s.subject}
                className="glass inline-flex min-h-[2.75rem] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-mistdim opacity-70"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {s.subject}
                <span className="rounded-full bg-surface/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                  {ui.comingSoon}
                </span>
              </span>
            );
          }
          const active = i === subjectIdx;
          return (
            <button
              key={s.subject}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSubjectIdx(i);
                setGradeIdx(0);
              }}
              className={`inline-flex min-h-[2.75rem] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? "bg-grad-brand text-navy-950 shadow-glow-cyan"
                  : "glass text-mist hover:text-fg"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {s.subject}
            </button>
          );
        })}
      </div>

      {/* Grade selector — grouped by level; crossfades on subject switch */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={subjectIdx}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={
            reduce
              ? {}
              : {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                }
          }
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0 } }
              : { opacity: 0, y: -6, transition: { duration: 0.16 } }
          }
          className="mb-7 flex flex-col items-center gap-4"
        >
          {LEVELS.map((lvl) => {
            const inLevel = grades
              .map((g, gi) => ({ g, gi }))
              .filter((x) => x.g.level === lvl);
            if (inLevel.length === 0) return null;
            return (
              <div key={lvl} className="flex flex-col items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mistdim">
                {curriculumMeta.levelLabels[lvl]}
              </span>
              <div
                role="group"
                aria-label={`${curriculumMeta.levelLabels[lvl]} — анги сонгох`}
                className="flex flex-wrap justify-center gap-2"
              >
                {inLevel.map(({ g, gi }) => {
                  const active = gi === gradeIdx;
                  return (
                    <button
                      key={g.grade}
                      type="button"
                      aria-pressed={active}
                      aria-label={g.grade}
                      onClick={() => setGradeIdx(gi)}
                      className={`grid h-11 min-w-[2.75rem] place-items-center rounded-xl px-3 text-sm font-bold transition-all ${
                        active
                          ? "bg-grad-brand text-navy-950 shadow-glow-cyan"
                          : "glass text-mist hover:text-fg"
                      }`}
                    >
                      {g.grade.split("-")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
        {(["ready", "building", "planned"] as LabStatus[]).map((st) => (
          <StatusBadge key={st} status={st} />
        ))}
      </div>

      {/* Lab cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {labs.map((lab, i) => (
            <motion.div
              key={`${subjectIdx}-${gradeIdx}-${lab.title}`}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={
                reduce
                  ? {}
                  : {
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: i * 0.05,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    }
              }
              exit={
                reduce
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -10, transition: { duration: 0.2 } }
              }
              whileHover={reduce ? undefined : { y: -4 }}
              className="group lumi-border rounded-2xl border border-line/10 bg-surface/[0.04] p-5 backdrop-blur-xl transition-shadow duration-300 hover:shadow-glow-cyan"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <span className="inline-grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-grad-brand text-navy-950">
                  <SubjIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <StatusBadge status={lab.status} />
              </div>
              <h4 className="text-base font-bold leading-snug text-fg">
                {lab.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-mistdim">
                {lab.desc}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
