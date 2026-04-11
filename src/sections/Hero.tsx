import { useGSAP } from "@gsap/react";
import Button from "../components/Button";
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
        delay: 0.2,
      }
    );
  }, []);

  return (
    <section id="hero" className="w-full relative min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-16 pt-24 md:pt-16">
      <div
        className="w-full max-w-[1440px] bento-cell min-h-[85vh] md:min-h-[70vh] flex flex-col lg:flex-row relative z-10"
        style={{
          clipPath: isMobile 
            ? "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)"
            : "polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%)",
        }}
      >
        {/* Text Area */}
        <div className="flex-1 p-6 md:p-12 lg:p-16 flex flex-col justify-center relative z-20">
          <div className="hero-text-anim overline-text mb-4">Architecture of Code</div>
          <h1 className="hero-text-anim text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
            Shaping Ideas <br />
            <span className="text-[var(--color-text-secondary)] italic">
              into Real Projects
            </span>
          </h1>
          <p
            className="hero-text-anim text-[var(--color-text-secondary)] text-base md:text-xl max-w-md mb-8 md:mb-12"
            style={{ lineHeight: 1.8 }}
          >
            Hi, I'm Adomako, a developer based in Ghana with a passion for precise, scalable architecture.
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
        <div className="flex-1 relative z-10 w-full min-h-[300px] md:min-h-[400px] lg:h-full overflow-hidden p-6 md:p-8 lg:p-[var(--space-6)] flex items-center justify-center bg-[var(--color-abyss)] border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)]">
          {/* Tonal Sepia Wash */}
          <div className="absolute inset-0 z-20 pointer-events-none" style={{ background: "rgba(35, 25, 20, 0.1)" }}></div>
          <div className="w-full h-full relative overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--color-slate-mid)]">
            <img
              src="/images/yaw adomako.png"
              alt="Adomako Profile"
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}