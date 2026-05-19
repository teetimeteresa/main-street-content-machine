'use client';

import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm">
        <div className="grid md:grid-cols-2">
          <section className="bg-brand-navy p-8 text-white sm:p-10">
            <h1 className="text-3xl font-extrabold">Get in touch</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Questions about plans, billing, or onboarding? We are here to help you get unstuck.
            </p>
            <div className="mt-8 space-y-5 text-sm">
              <p>
                <strong className="text-white">Email:</strong> support@mainstreetcontentmachine.com
              </p>
              <p>
                <strong className="text-white">Response time:</strong> usually within 24 hours
              </p>
            </div>
          </section>

          <section className="p-8 sm:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-semibold text-brand-navy">
                    Name
                  </label>
                  <input id="name" required className="w-full rounded-xl border-2 border-amber-100 px-4 py-3" />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-semibold text-brand-navy">
                    Business email
                  </label>
                  <input id="email" type="email" required className="w-full rounded-xl border-2 border-amber-100 px-4 py-3" />
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1 block text-sm font-semibold text-brand-navy">
                    Subject
                  </label>
                  <select id="subject" className="w-full rounded-xl border-2 border-amber-100 bg-white px-4 py-3">
                    <option>Question about plans</option>
                    <option>Billing help</option>
                    <option>Technical issue</option>
                    <option>Partnership inquiry</option>
                    <option>Something else</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-semibold text-brand-navy">
                    Message
                  </label>
                  <textarea id="message" rows={4} required className="w-full rounded-xl border-2 border-amber-100 px-4 py-3" />
                </div>

                <button className="w-full rounded-full bg-brand-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-opacity-90">
                  Send message
                </button>
              </form>
            ) : (
              <div className="animate-scale-in flex h-full flex-col items-center justify-center text-center">
                <p className="text-4xl" aria-hidden>
                  ✅
                </p>
                <h2 className="mt-3 text-2xl font-bold text-brand-navy">Message sent</h2>
                <p className="mt-2 text-sm text-brand-charcoal">Thanks! We will get back to you soon.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-full border border-amber-200 px-5 py-2 text-sm font-semibold text-brand-charcoal"
                >
                  Send another
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
