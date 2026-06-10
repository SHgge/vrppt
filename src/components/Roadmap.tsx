import { roadmapMeta } from "../data/content";
import Section from "./Section";
import CurriculumPlan from "./CurriculumPlan";

/**
 * "Төлөвлөгөө" section — now driven entirely by the curriculum VR-lab plan
 * (subject + grade selector with animated lab cards). The old milestone
 * timeline was removed; the section header introduces the plan.
 */
export default function Roadmap() {
  return (
    <Section
      id="roadmap"
      kicker={roadmapMeta.kicker}
      title={roadmapMeta.title}
      subtitle={roadmapMeta.subtitle}
    >
      <CurriculumPlan />
    </Section>
  );
}
