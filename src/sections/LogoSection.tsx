import { logoIconsList } from "../constants"

const LogoSection = () => {
  return (
    <div className="w-full relative z-10 py-[var(--space-8)] border-y border-[var(--border-hairline)] bg-[var(--color-abyss)] overflow-hidden flex flex-col items-center">
      <div className="overline-text mb-[var(--space-6)] text-[var(--color-text-muted)]">Technologies & Partners</div>
      
      <div className="marquee h-16 md:h-20 w-full max-w-[1440px] flex items-center relative">
        {/* Left/Right Fades */}
        <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-[var(--color-abyss)] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-[var(--color-abyss)] to-transparent z-20 pointer-events-none" />
        
        <div className="marquee-box flex items-center gap-[var(--space-8)] opacity-40 grayscale transition-opacity duration-500 hover:opacity-80">
          {logoIconsList.map((icon: any, idx: number) => (
            <div key={`logo-1-${idx}`} className="flex-none marquee-item flex justify-center items-center h-full w-24 md:w-32">
              <img src={icon.imgPath} alt="logo" className="max-w-full max-h-[40px] object-contain" style={{ filter: 'brightness(2)' }} />   
            </div>
          ))}
          {logoIconsList.map((icon: any, idx: number) => (
            <div key={`logo-2-${idx}`} className="flex-none marquee-item flex justify-center items-center h-full w-24 md:w-32">
              <img src={icon.imgPath} alt="logo" className="max-w-full max-h-[40px] object-contain" style={{ filter: 'brightness(2)' }} />   
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LogoSection