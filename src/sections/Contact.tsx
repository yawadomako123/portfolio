import Button from "../components/Button";

const Contact = () => {
  return (
    <section id="contact" className="w-full max-w-[1440px] mx-auto px-[var(--space-9)] py-[var(--space-10)] lg:px-[var(--space-9)] md:px-[var(--space-7)] px-[var(--space-6)] relative z-10">
      <div className="pb-[var(--space-6)] border-b border-[var(--border-gold-faint)] mb-[var(--space-8)]">
        <div className="overline-text mb-[var(--space-3)]">Correspondence</div>
        <h2 className="text-4xl md:text-5xl font-display">Get In Touch</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-[var(--space-9)] pt-[var(--space-4)]">
        <div className="md:w-1/2 flex flex-col gap-[var(--space-6)]">
          <p className="font-body text-lg text-[var(--color-text-secondary)] leading-relaxed">
            I am currently open to new opportunities, collaborations, and architectural web projects.
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <div className="p-8 bento-cell standard border-[var(--border-gold)]">
            <h3 className="font-display text-3xl mb-[var(--space-4)] text-[var(--color-text-primary)]">Ready to start?</h3>
            <p className="font-body text-[var(--color-text-muted)] mb-[var(--space-6)]">
              Drop me a line or send an email directly.
            </p>
            <a href="mailto:adomakoy42@gmail.com" className="font-ui text-[12px] tracking-[0.18em] uppercase text-[var(--color-gold)] border-b border-[var(--color-gold-warm)] pb-1 hover:text-[var(--color-gold-warm)] transition-colors">
              adomakoy42@gmail.com
            </a>
          </div>
        </div>

        <form className="md:w-1/2 flex flex-col gap-[var(--space-5)]">
          <div>
            <label className="form-label" htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="John Doe" className="form-input" />
          </div>
          <div>
            <label className="form-label" htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="john@domain.com" className="form-input" />
          </div>
          <div>
            <label className="form-label" htmlFor="message">Your Message</label>
            <textarea id="message" rows={5} placeholder="How can we help you?" className="form-input resize-y min-h-[120px]"></textarea>
          </div>
          <div className="mt-[var(--space-2)]">
            <Button text="Send Message" variant="primary" />
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;