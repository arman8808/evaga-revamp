'use client';
import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '../index';
import { companyDetails } from '../../../utils/companyDetails';
import commonApis from '../../../services/commonApis';

const fieldSx = {
  width: '100%',
  display: 'block',
  padding: '12px 14px',
  border: '1px solid var(--eev-line)',
  background: '#FFFFFF',
  color: 'var(--eev-ink)',
  fontSize: '14px',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color 0.15s',
};

function Field({ label, id, type = 'text', required, value, onChange, as: Tag = 'input', rows }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[11px] uppercase tracking-[0.16em] text-[var(--eev-muted)]">
        {label}{required && <span className="text-[var(--eev-gold)] ml-1">*</span>}
      </label>
      {Tag === 'textarea' ? (
        <textarea
          id={id}
          rows={rows || 4}
          required={required}
          value={value}
          onChange={onChange}
          style={fieldSx}
          className="focus:border-[var(--eev-forest)] resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          style={fieldSx}
          className="focus:border-[var(--eev-forest)]"
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', occasion: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await commonApis.submitContactUs({
        name: form.name,
        phone: form.phone,
        email: form.email,
        occasion: form.occasion,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Eevagga · Contact"
        title="Let's start a conversation."
        subtitle="Tell us a little about your celebration and we will be in touch within one business day."
      />

      <section className="px-5 md:px-10 py-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-14 items-start">

          {/* Form */}
          <div>
            {submitted ? (
              <div className="border border-[var(--eev-line)] bg-[var(--eev-surface)] p-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--eev-forest)]/10 flex items-center justify-center mx-auto">
                  <span className="text-xl text-[var(--eev-forest)]">✓</span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)]">Message received</p>
                <h2
                  className="text-2xl text-[var(--eev-ink)]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Thank you, {form.name.split(' ')[0]}.
                </h2>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed max-w-sm mx-auto">
                  Our team will review your message and reach out within one business day.
                </p>
                <Link
                  href="/"
                  className="inline-block mt-2 text-[11px] uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
                >
                  Return home →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <Field label="Your name" id="name" required value={form.name} onChange={set('name')} />
                  <Field label="Phone number" id="phone" type="tel" required value={form.phone} onChange={set('phone')} />
                </div>
                <Field label="Email address" id="email" type="email" value={form.email} onChange={set('email')} />
                <div className="space-y-1.5">
                  <label htmlFor="occasion" className="block text-[11px] uppercase tracking-[0.16em] text-[var(--eev-muted)]">
                    What are you celebrating?<span className="text-[var(--eev-gold)] ml-1">*</span>
                  </label>
                  <select
                    id="occasion"
                    required
                    value={form.occasion}
                    onChange={set('occasion')}
                    style={{ ...fieldSx, appearance: 'none' }}
                    className="focus:border-[var(--eev-forest)] cursor-pointer"
                  >
                    <option value="">Select an occasion</option>
                    <optgroup label="Welcoming Life">
                      <option value="baby-shower">Baby Shower</option>
                      <option value="naming-ceremony">Naming Ceremony</option>
                      <option value="annaprashan">Annaprashan / First Feeding</option>
                    </optgroup>
                    <optgroup label="Growing Together">
                      <option value="first-birthday">First Birthday</option>
                      <option value="kids-birthday">Kids' Birthday</option>
                      <option value="milestone-birthday">Milestone Birthday</option>
                      <option value="adult-birthday">Adult Birthday</option>
                    </optgroup>
                    <optgroup label="Faith & Traditions">
                      <option value="baptism">Baptism</option>
                      <option value="holy-communion">Holy Communion</option>
                      <option value="half-saree">Half Saree Ceremony</option>
                      <option value="cultural-milestone">Other Cultural Milestone</option>
                    </optgroup>
                    <optgroup label="New Chapters">
                      <option value="engagement">Engagement</option>
                      <option value="housewarming">Housewarming</option>
                      <option value="new-beginning">Other New Beginning</option>
                    </optgroup>
                    <optgroup label="Forever Moments">
                      <option value="wedding">Wedding</option>
                      <option value="anniversary">Wedding Anniversary</option>
                      <option value="vow-renewal">Vow Renewal</option>
                    </optgroup>
                  </select>
                </div>
                <Field label="Tell us more (optional)" id="message" as="textarea" rows={4} value={form.message} onChange={set('message')} />

                {error && (
                  <p className="text-[12px] text-[var(--eev-error,#c0392b)] text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[var(--eev-forest)] px-6 py-4 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending…' : 'Send message →'}
                </button>
                <p className="text-[11px] text-[var(--eev-muted)] text-center">
                  Or call us directly —{' '}
                  <a href={`tel:${companyDetails.phone}`} className="text-[var(--eev-forest)] hover:underline">
                    {companyDetails.phone}
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-10">
            <div className="space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">Get in touch</p>
              {[
                { label: 'Phone', value: companyDetails.phone, href: `tel:${companyDetails.phone}` },
                { label: 'Email', value: companyDetails.email, href: `mailto:${companyDetails.email}` },
              ].map(({ label, value, href }) => (
                <div key={label}>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)] mb-1">{label}</p>
                  <a
                    href={href}
                    className="text-sm text-[var(--eev-ink)] hover:text-[var(--eev-forest)] transition-colors"
                  >
                    {value}
                  </a>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--eev-line)] pt-8 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)]">Our office</p>
              <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{companyDetails.address}</p>
            </div>

            <div className="border-t border-[var(--eev-line)] pt-8 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)]">Response time</p>
              <p className="text-sm text-[var(--eev-stone)] leading-relaxed">
                We respond to all enquiries within one business day. For urgent matters, please call directly.
              </p>
            </div>

            <div className="border-t border-[var(--eev-line)] pt-8 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)]">Follow us</p>
              <div className="flex gap-4">
                {Object.entries(companyDetails.socialMedia).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] hover:opacity-70 transition-opacity capitalize"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
