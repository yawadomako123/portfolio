import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="w-full mt-[var(--space-10)] border-t border-[var(--border-hairline)] bg-[var(--color-abyss)] py-[var(--space-8)] px-[var(--space-6)] md:px-[var(--space-9)]">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-[var(--space-6)]">
        
        <div className="font-ui text-[10px] tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
          © {new Date().getFullYear()} Adomako. All Rights Reserved.
        </div>
        
        <div className="flex items-center gap-[var(--space-5)]">
          {socialImgs.map((item) => (
            <a 
              key={item.name} 
              href={item.url} 
              className="w-10 h-10 border border-[var(--border-subtle)] rounded flex justify-center items-center hover:border-[var(--border-gold)] hover:bg-[rgba(201,168,76,0.06)] transition-all duration-300"
              target="_blank"
              rel="noreferrer"
            >
              <img src={item.imgPath} alt={item.name} className="w-4 h-4 object-contain opacity-60" style={{ filter: "invert(1)" }} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;