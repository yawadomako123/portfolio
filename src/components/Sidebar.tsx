import { useState } from "react";
import { navLinks } from "../constants";

const Sidebar = () => {
  const [active, setActive] = useState("#hero");

  return (
    <aside className="fixed top-0 left-0 h-screen w-[240px] flex flex-col z-50 bg-[var(--color-slate-deep)]" style={{ borderRight: 'var(--border-hairline)' }}>
      {/* Logo Area */}
      <div className="p-8 pb-10 shrink-0" style={{ borderBottom: 'var(--border-hairline)' }}>
        <div className="flex flex-col gap-2">
          {/* Gold Mark */}
          <div className="w-8 h-8 rounded flex items-center justify-center bg-[var(--color-slate-deep)]" style={{ border: '1px solid rgba(201, 168, 76, 0.4)' }}>
            <div className="w-4 h-4 rounded-[1px]" style={{ background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold) 50%, transparent 50%)' }}></div>
          </div>
          <a href="#hero" className="font-display text-2xl font-light text-[var(--color-text-primary)] mt-2 hover:text-[var(--color-gold)] transition-colors">
            Adomako Yaw
          </a>
          <div className="overline-text">Portfolio</div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-1">
        {navLinks.map(({ link, name }) => {
          const isActive = active === link;
          return (
            <a
              key={name}
              href={link}
              onClick={() => setActive(link)}
              className="px-6 py-3 transition-all duration-200 uppercase font-ui text-[10px]"
              style={{
                letterSpacing: '0.14em',
                borderLeft: isActive ? '2px solid var(--color-gold)' : '2px solid transparent',
                backgroundColor: isActive ? 'var(--color-gold-faint)' : 'transparent',
                color: isActive ? 'var(--color-gold)' : 'var(--color-text-secondary)',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(201, 168, 76, 0.06)';
                  e.currentTarget.style.color = 'var(--color-text-primary)';
                  e.currentTarget.style.borderLeft = '2px solid var(--color-gold)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.borderLeft = '2px solid transparent';
                }
              }}
            >
              {name}
            </a>
          );
        })}
      </nav>

      {/* User Profile Area */}
      <div className="p-6 shrink-0 flex items-center gap-4" style={{ borderTop: 'var(--border-hairline)' }}>
        <div className="w-8 h-8 rounded shrink-0 bg-[var(--color-slate-mid)] border border-[var(--border-subtle)] flex items-center justify-center overflow-hidden">
          <img src="/images/yaw adomako.png" alt="Yaw Adomako" className="w-full h-full object-cover grayscale opacity-90 transition-all duration-300 hover:grayscale-0 hover:opacity-100" />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="font-body text-sm text-[var(--color-text-primary)] truncate">Adomako</span>
          <span className="font-ui text-[9px] text-[var(--color-text-muted)] tracking-[0.14em]">Developer</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
