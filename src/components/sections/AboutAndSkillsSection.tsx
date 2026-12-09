import { ABOUT_CHARACTERISTICS } from '../../data/portfolio';
import { TechOrbitShowcase } from '../TechOrbitShowcase';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 md:scroll-mt-20 w-full px-5 md:px-10 lg:px-14 xl:px-16 py-16 md:py-24 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="flex flex-col gap-3 mb-10 md:mb-12">
        <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
          About
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface max-w-2xl text-balance">
          Curious by nature. Driven by building.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed text-pretty">
          <p>
            I&apos;m Harish V, an Information Technology undergraduate passionate about software
            development and emerging technologies.
          </p>
          <p>
            From building a multi-role smart parking portal during my Infosys internship to
            orchestrating multilingual AI agents for Indian farmers, I learn fastest by shipping
            practical software that addresses real problems.
          </p>
          <p>
            My core foundation is in Java, data structures, and modern React &amp; TypeScript
            web engineering, complemented by API integration, relational and cloud databases, and
            applied AI workflows.
          </p>
        </div>

        {/* Unboxed Editorial Index List aligned top-to-bottom with the bio column */}
        <div className="lg:col-span-7 border-y border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline lg:grid lg:grid-rows-4">
          {ABOUT_CHARACTERISTICS.map((item) => (
            <article
              key={item.num}
              className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline lg:items-center group"
            >
              <div className="sm:col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-accent-strong dark:group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="sm:col-span-7 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 md:scroll-mt-20 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline dark:border-dark-outline"
    >
      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-16 py-16 md:py-24">
        <div className="flex flex-col gap-3 mb-10 md:mb-14">
          <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
            Tech Stack
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface max-w-2xl text-balance">
            Tools I use to turn concepts into products.
          </h2>
        </div>

        <TechOrbitShowcase />
      </div>
    </section>
  );
}
