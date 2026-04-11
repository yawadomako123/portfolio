import { abilities } from "../constants"

const FeatureCards = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] py-[var(--space-8)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)]">
        <div className="grid gap-[var(--space-6)] grid-cols-1 md:grid-cols-3">
          {abilities.map(({imgPath,title,desc}:{imgPath:string,title:string,desc:string}) => (
              <div key={title} className="bento-cell standard col-span-1 flex flex-col items-center text-center">
                  <div className="w-12 h-12 flex items-center justify-center mb-[var(--space-4)]">
                    {/* Applying a golden filter or just keeping raw image */}
                    <img src={imgPath} alt={title} className="w-full h-full object-contain" style={{ filter: 'brightness(0) sepia(1) hue-rotate(10deg) saturate(3) opacity(0.8)' }} />
                  </div>
                  <h3 className="text-[var(--color-text-primary)] text-2xl font-display mb-[var(--space-3)]">
                      {title}
                  </h3>
                  <p className='text-[var(--color-text-secondary)] font-body text-sm leading-relaxed'>
                      {desc}
                  </p>
              </div>
          ))}
        </div>
    </section>
  )
}

export default FeatureCards