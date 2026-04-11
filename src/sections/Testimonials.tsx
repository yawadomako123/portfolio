import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <section id="testimonials" className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] py-[var(--space-10)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)]">
      <div className="pb-[var(--space-6)] border-b border-[var(--border-gold-faint)] mb-[var(--space-8)]">
        <div className="overline-text mb-[var(--space-3)]">Client Feedback</div>
        <h2 className="text-4xl md:text-5xl font-display">Endorsements</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--space-6)]">
        {testimonials.map(({ name, mentions, review }) => (
          <div key={name} className="bento-cell standard flex flex-col justify-between h-full">
            <p className="font-body text-lg italic text-[var(--color-text-secondary)] leading-relaxed mb-[var(--space-5)]">
              "{review}"
            </p>
            <div className="pt-[var(--space-4)] border-t border-[var(--border-hairline)] flex flex-col gap-1">
              <p className="font-display text-xl text-[var(--color-text-primary)]">
                {name}
              </p>
              {mentions && (
                <p className="font-ui text-[9px] tracking-[0.14em] text-[var(--color-gold)] uppercase">
                  {mentions}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;