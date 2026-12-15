import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SUPPORT_EMAIL = 'smrutiranjandas2619@gmail.com';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Travel Guide Feedback',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    `[India Tour Planner] ${formData.topic}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name || 'Visitor'}\nEmail: ${formData.email || ''}\n\n${formData.message || ''}`
  )}`;

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 animate-fade-in">
      <div className="glass-panel p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2 border-b border-[rgba(255,255,255,0.08)] pb-5">
          <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-marigoldGold/15 border border-marigoldGold/25 text-marigoldGold text-[11px] font-extrabold uppercase tracking-wider">
            <i className="fa-solid fa-envelope"></i>
            Contact Us
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Get in Touch with India Tour Planner</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Have a question about an itinerary, want to suggest a destination update, report a technical bug, or reach out
            regarding partnerships and privacy requests? We would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Direct Contact Info */}
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-sunsetCoral flex items-center gap-2">
                <i className="fa-solid fa-paper-plane"></i>
                Direct Email Support
              </h2>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-xs sm:text-sm font-semibold text-white hover:text-sunsetCoral break-all transition"
              >
                {SUPPORT_EMAIL}
              </a>
              <p className="text-xs text-slate-400 leading-relaxed">
                Typical response time: 1–2 business days for travel guide corrections, account help, and general
                inquiries.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-oceanTeal flex items-center gap-2">
                <i className="fa-solid fa-circle-info"></i>
                Helpful Links
              </h2>
              <ul className="flex flex-col gap-1.5 text-xs text-slate-300">
                <li>
                  <Link to="/guides" className="hover:text-white transition">
                    → Browse India Travel Guides
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition">
                    → Learn About Our Platform
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-white transition">
                    → Read Our Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="md:col-span-2">
            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-base">
                  <i className="fa-solid fa-circle-check"></i>
                  Message Prepared Successfully
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your message regarding{' '}
                  <strong className="text-white">{formData.topic}</strong> is ready. Click below to send it directly via
                  your email client, or copy our support address{' '}
                  <span className="text-white font-semibold">{SUPPORT_EMAIL}</span>.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunsetCoral to-marigoldGold text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition"
                  >
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', topic: 'Travel Guide Feedback', message: '' });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 border border-[rgba(255,255,255,0.1)] text-xs font-bold text-slate-300 hover:text-white transition"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-[10px] text-slate-400 font-bold uppercase">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      className="glass-input p-3 text-xs sm:text-sm w-full"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-[10px] text-slate-400 font-bold uppercase">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="glass-input p-3 text-xs sm:text-sm w-full"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-topic" className="text-[10px] text-slate-400 font-bold uppercase">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="glass-input p-3 text-xs sm:text-sm w-full"
                  >
                    <option value="Travel Guide Feedback">Travel Guide Feedback</option>
                    <option value="Account & Technical Support">Account &amp; Technical Support</option>
                    <option value="Destination Correction">Destination Correction</option>
                    <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-[10px] text-slate-400 font-bold uppercase">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your question, itinerary feedback, or destination suggestion..."
                    className="glass-input p-3 text-xs sm:text-sm w-full resize-y"
                    required
                  />
                </div>

                {error && (
                  <p className="text-xs text-red-400 font-semibold bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                    {error}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sunsetCoral to-marigoldGold text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition active:scale-95 shadow-lg shadow-sunsetCoral/15"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
