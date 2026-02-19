import { useState } from 'react';

const defaultState = {
  name: '',
  email: '',
  message: '',
};

export default function InquiryForm({ title }) {
  const [form, setForm] = useState(defaultState);
  const [submitted, setSubmitted] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm(defaultState);
  }

  return (
    <div className="border border-charcoal/12 bg-white/75 p-7 backdrop-blur-sm md:p-9">
      <p className="section-caption text-charcoal/55">Private Inquiry</p>
      <h3 className="mt-4 font-heading text-3xl tracking-[0.06em] text-charcoal">{title}</h3>

      {submitted ? (
        <p className="mt-6 border border-muted-gold/45 bg-muted-gold/10 p-4 text-sm font-light leading-relaxed text-charcoal/78">
          Your message has been received. A Velmora advisor will respond shortly.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-7 space-y-4">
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
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            placeholder="Email Address"
            className="input-editorial"
          />
          <textarea
            required
            name="message"
            value={form.message}
            onChange={onChange}
            rows={5}
            placeholder="Acquisition priorities"
            className="input-editorial"
          />
          <button type="submit" className="btn-outline-gold-muted text-charcoal">
            Submit
          </button>
        </form>
      )}
    </div>
  );
}