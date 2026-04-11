import { useGSAP } from "@gsap/react";
import { expCards } from "../constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  useGSAP(() => {
    gsap.utils.toArray('.exp-card').forEach((card: any, i) => {
      gsap.fromTo(card, 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1 * i,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%'
          }
        }
      );
    });
  }, []);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] py-[var(--space-10)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)]" id="experience">
      <div className="pb-[var(--space-6)] border-b border-[var(--border-gold-faint)] mb-[var(--space-8)]">
        <div className="overline-text mb-[var(--space-3)]">Career Timeline</div>
        <h2 className="text-4xl md:text-5xl font-display">Professional Experience</h2>
      </div>

      <div className="flex flex-col gap-[var(--space-6)]">
        {expCards.map((card: any, index: number) => (
          <div key={index} className="exp-card bento-cell standard flex flex-col md:flex-row gap-[var(--space-6)]">
            
            {/* Left side: Company & Time */}
            <div className="md:w-1/3 flex flex-col border-b md:border-b-0 md:border-r border-[var(--border-hairline)] pb-[var(--space-5)] md:pb-0 md:pr-[var(--space-6)] shrink-0">
              <div className="w-12 h-12 mb-[var(--space-4)] p-1 bg-[var(--color-slate-mid)] border border-[var(--border-subtle)] rounded flex justify-center items-center">
                 <img src={card.logoPath} alt="logo" className="max-w-full max-h-full object-contain" style={{ filter: 'brightness(0) invert(1) opacity(0.8)' }} />
              </div>
              <h3 className="ui-label text-[var(--color-gold)] mb-[var(--space-2)]">
                {card.company}
              </h3>
              <p className="font-body text-sm text-[var(--color-text-secondary)]">
                {card.date}
              </p>
            </div>

            {/* Right side: Role & Details */}
            <div className="md:w-2/3 flex flex-col pt-[var(--space-2)] md:pt-0">
              <h4 className="font-display text-3xl text-[var(--color-text-primary)] mb-[var(--space-4)]">
                {card.title}
              </h4>
              <p className="font-body text-sm italic text-[var(--color-text-muted)] mb-[var(--space-3)]">
                Responsibilities
              </p>
              <ul className="flex flex-col gap-[var(--space-3)]">
                {card.responsibilities.map((res: any, i: number) => (
                  <li key={i} className="flex gap-[var(--space-3)] items-start">
                    <span className="text-[var(--color-gold)] font-ui text-[8px] mt-1 shrink-0">◆</span>
                    <span className="font-body text-[var(--color-text-secondary)] text-[15px] leading-relaxed">
                      {res}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;