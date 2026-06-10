import { useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { lessons, lessonsMeta } from "../data/content";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import Section from "./Section";
import LessonCard from "./LessonCard";
import LessonModal from "./LessonModal";

type Lesson = (typeof lessons)[number];

/**
 * VR lessons section: a responsive card grid. Clicking a card opens the
 * detail modal. The selected lesson is kept while the modal animates out so
 * its content does not flash away during the exit transition.
 */
export default function Lessons() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Lesson | null>(null);
  const [open, setOpen] = useState(false);

  const openLesson = (lesson: Lesson) => {
    setActive(lesson);
    setOpen(true);
  };

  return (
    <Section
      id="lessons"
      kicker={lessonsMeta.kicker}
      title={lessonsMeta.title}
      subtitle={lessonsMeta.subtitle}
    >
      <LayoutGroup>
        <motion.div
          className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer(0.08)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.1 }}
        >
          {lessons.map((lesson) => (
            <motion.div
              key={lesson.title}
              variants={reduce ? undefined : fadeUpItem}
              className="h-full [perspective:1000px]"
            >
              <LessonCard lesson={lesson} onOpen={() => openLesson(lesson)} />
            </motion.div>
          ))}
        </motion.div>

        <LessonModal lesson={active} open={open} onClose={() => setOpen(false)} />
      </LayoutGroup>
    </Section>
  );
}
