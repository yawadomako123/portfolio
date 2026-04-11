import { useGSAP } from "@gsap/react";
import { techStackImgs, tools } from "../constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "#skills",
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      ".tool-item",
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.05,
        scrollTrigger: {
          trigger: "#skillset",
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section id="skills" className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] py-[var(--space-10)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)]">
      <div className="pb-[var(--space-6)] border-b border-[var(--border-gold-faint)] mb-[var(--space-8)]">
        <div className="overline-text mb-[var(--space-3)]">Technical Arsenal</div>
        <h2 className="text-4xl md:text-5xl font-display">My Preferred Stack</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[var(--space-6)] mb-[var(--space-9)]">
        {techStackImgs.map((icon) => (
          <div key={icon.name} className="tech-card bento-cell standard flex flex-col items-center justify-center min-h-[220px]">
            <div className="w-20 h-20 mb-[var(--space-5)] flex items-center justify-center opacity-80" style={{ filter: "brightness(0) invert(1)" }}>
              <img src={icon.imgPath} alt={icon.name} className="w-full h-full object-contain" />
            </div>
            <p className="font-ui text-[10px] tracking-[0.14em] text-[var(--color-text-secondary)] text-center uppercase">
              {icon.name}
            </p>
          </div>
        ))}
      </div>

      <div id="skillset" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-[var(--space-4)] pt-[var(--space-7)] border-t border-[var(--border-hairline)]">
        {tools.map((tool) => (
          <div key={tool} className="tool-item text-center">
            <span className="font-body text-lg text-[var(--color-text-primary)]">
              {tool}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;