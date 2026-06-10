import { stats } from "../data/content";
import ScrollReveal from "./ScrollReveal";
import StatCounter from "./StatCounter";

/**
 * Stats band: 4 key metrics in a clean white panel, each counting up the
 * first time it scrolls into view. Divided columns on larger screens.
 */
export default function StatsBand() {
  return (
    <section className="relative -mt-2 pb-4">
      <div className="container-content">
        <ScrollReveal className="glass lumi-border rounded-3xl p-8 shadow-elev-2 sm:p-10">
          <div className="grid grid-cols-2 gap-y-8 sm:gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-line/10">
            {stats.map((s) => (
              <div key={s.label} className="lg:px-4">
                <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
