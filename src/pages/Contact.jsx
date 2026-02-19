import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const initialState = {
  name: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <>
      <section className="section-canvas section-canvas-light pt-24">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <div className="grid w-full gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <ScrollReveal className="max-w-xl">
              <p className="section-caption text-charcoal/55">Private Consultation</p>
              <h1 className="editorial-title mt-4 text-charcoal">Begin in confidence.</h1>
              <p className="mt-8 text-base font-light leading-relaxed text-charcoal/72 md:text-lg">
                Share your acquisition horizon, preferred geographies, and architectural priorities.
              </p>

              <div className="mt-10 space-y-3 text-sm font-light tracking-[0.06em] text-charcoal/62">
                <p>advisory@velmoraestates.com</p>
                <p>+1 (212) 555-0182</p>
                <p>250 Park Avenue, New York, NY 10177</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} className="border border-charcoal/12 bg-white/72 p-7 backdrop-blur-sm md:p-10">
              {submitted ? (
                <p className="border border-muted-gold/45 bg-muted-gold/10 p-5 text-sm font-light leading-relaxed text-charcoal/78">
                  Your note has been received. A senior advisor will respond shortly.
                </p>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Full Name"
                    className="input-editorial"
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="Email Address"
                    className="input-editorial"
                  />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="Phone (Optional)"
                    className="input-editorial"
                  />
                  <input
                    name="interest"
                    value={form.interest}
                    onChange={onChange}
                    placeholder="Preferred Market"
                    className="input-editorial"
                  />
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={6}
                    placeholder="Tell us about your acquisition brief."
                    className="input-editorial"
                  />
                  <button type="submit" className="btn-outline-gold-muted text-charcoal">
                    Submit
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}