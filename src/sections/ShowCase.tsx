import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { projects } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const ShowCase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1 * (index % 3),
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });
  }, []);

  return (
    <section id="work" ref={sectionRef} className="w-full relative z-20">
      <div className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] pt-[var(--space-9)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)]">
        <div className="pb-[var(--space-6)] border-b border-[var(--border-gold-faint)] mb-[var(--space-8)]">
          <div className="overline-text mb-[var(--space-3)]">Selected Works</div>
          <h2 className="text-4xl md:text-5xl font-display">Featured Projects</h2>
        </div>

        {/* Refined Bento Grid for perfect alignment */}
        <div className="grid gap-[var(--space-6)] grid-cols-1 lg:grid-cols-2 lg:auto-rows-[400px]">
          {projects.map((project, index) => {
            // Give specific cards wider prominence, e.g. the first one
            const isWide = index === 0;
            const classes = isWide ? "lg:col-span-2 lg:row-span-1" : "col-span-1 lg:row-span-1";

            return (
              <div
                key={project.title}
                ref={(el) => (cardsRef.current[index] = el)}
                className={`bento-cell group cursor-pointer w-full h-[400px] lg:h-full ${classes}`}
              >
                <img
                  src={project.imgPath}
                  alt={project.title}
                  className="transition-transform duration-[1.2s] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105 w-full h-full object-cover"
                />
                <div className="bento-scrim flex flex-col justify-end w-full h-full">
                  <div className="overline-text mb-[var(--space-2)] text-[var(--color-gold)]">
                    {project.overline}
                  </div>
                  <h3 className="text-2xl md:text-3xl text-[var(--color-text-primary)] font-display mb-[var(--space-3)]">
                    {project.title}
                  </h3>
                  {project.desc && (
                    <p className="font-body text-sm text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 max-w-xl">
                      {project.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ShowCase;