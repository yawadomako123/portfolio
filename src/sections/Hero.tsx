import { useGSAP } from "@gsap/react";
import Button from "../components/Button";
import HeroExperience from "../components/HeroModels/HeroExperience";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

export default function Hero() {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  useGSAP(() => {
    gsap.fromTo(
      ".hero-text-anim",
      {
        y: 30,
        opacity: 0,
        filter: "blur(8px)",
      },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2, // Let the sidebar load slightly ahead
      }
    );
  }, []);

  return (
    <section id="hero" className="w-full relative min-h-screen flex items-center justify-center p-6 md:p-16 pt-24 md:pt-16">
      <div
        className="w-full max-w-[1440px] bento-cell hero-cell min-h-[70vh] flex flex-col md:flex-row relative z-10"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%)",
        }}
      >
        {/* Text Area */}
        <div className="flex-1 p-8 md:p-16 flex flex-col justify-center relative z-20">
          <div className="hero-text-anim overline-text mb-4">Architecture of Code</div>
          <h1 className="hero-text-anim text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6">
            Shaping Ideas <br />
            <span className="text-[var(--color-text-secondary)] italic">
              into Real Projects
            </span>
          </h1>
          <p
            className="hero-text-anim text-[var(--color-text-secondary)] text-lg md:text-xl max-w-md mb-12"
            style={{ lineHeight: 1.8 }}
          >
            Hi, I'm Adomako, a developer based in Ghana with a passion for precise, scalable web architecture.
          </p>
          <div className="hero-text-anim flex gap-4">
            <Button
              text="Explore Work"
              variant="primary"
              onClick={() => {
                const target = document.getElementById("work");
                if (target) {
                  const top = target.getBoundingClientRect().top + window.scrollY - 100;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
            />
          </div>
        </div>

        {/* Visual Area */}
        {!isMobile && (
          <div className="flex-1 relative z-10 w-full h-full min-h-[400px] overflow-hidden p-[var(--space-6)] flex items-center justify-center bg-[var(--color-abyss)]">
            {/* Tonal Sepia Wash requirement for the neoclassical aesthetic */}
            <div className="absolute inset-x-[var(--space-6)] inset-y-[var(--space-6)] z-20 pointer-events-none" style={{ background: "rgba(35, 25, 20, 0.1)" }}></div>
            <div className="w-full h-full relative overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--color-slate-mid)]">
              <img 
                src="/images/yaw adomako.png" 
                alt="Adomako Profile" 
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105" 
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}