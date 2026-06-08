"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const inquiryTypes = [
  "ARAS Retail / Distribution Partnership",
  "Wholesale / Bulk Order Inquiry",
  "Press / Media Inquiry",
  "General Inquiry",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    type: inquiryTypes[0],
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-navy-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-label text-gold-400">International Distribution</p>
          <h1 className="text-5xl font-extrabold text-white mt-2 mb-6 leading-tight">
            Partner with Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            We are actively seeking retail and wholesale partners to bring ARAS
            to markets outside Japan. Tell us about your business and we will
            get back to you within two business days.
          </p>
        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-16">
            {/* Contact info */}
            <div className="md:col-span-2 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-navy-900 mb-6">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-1">
                      Head Office
                    </p>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      Ishikawa Resin Industry Co., Ltd.<br />
                      Utani-machi Ta 1-8<br />
                      Kaga City, Ishikawa 922-0312<br />
                      Japan
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-1">
                      Telephone
                    </p>
                    <a
                      href="tel:+810761774556"
                      className="text-slate-700 text-sm hover:text-navy-900 transition-colors"
                    >
                      +81-761-77-4556
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-1">
                      Facsimile
                    </p>
                    <p className="text-slate-700 text-sm">+81-761-77-4629</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-1">
                      Business Hours
                    </p>
                    <p className="text-slate-700 text-sm">
                      Monday – Friday, 9:00 – 18:00 JST (UTC+9)
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8">
                <h3 className="text-navy-900 font-bold mb-3">Our Brands</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    <a
                      href="https://aras-jp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-500 transition-colors"
                    >
                      aras-jp.com → ARAS Tableware ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://ishikawajyushi.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-500 transition-colors"
                    >
                      ishikawajyushi.net → Corporate (JP) ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 bg-gray-50 rounded-2xl">
                  <div className="text-gold-500 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">
                    Thank you for reaching out.
                  </h3>
                  <p className="text-slate-600 max-w-sm">
                    We have received your message and will respond within two
                    business days. For urgent inquiries, please call us directly
                    at +81-761-77-4556.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold text-navy-900 mb-8">
                    Distribution Inquiry
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-navy-900 mb-2" htmlFor="name">
                        Full Name <span className="text-gold-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow"
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy-900 mb-2" htmlFor="company">
                        Company Name
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow"
                        placeholder="Acme Corp."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy-900 mb-2" htmlFor="email">
                      Email Address <span className="text-gold-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy-900 mb-2" htmlFor="type">
                      Inquiry Type <span className="text-gold-500">*</span>
                    </label>
                    <select
                      id="type"
                      name="type"
                      required
                      value={form.type}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow bg-white"
                    >
                      {inquiryTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy-900 mb-2" htmlFor="message">
                      Message <span className="text-gold-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow resize-none"
                      placeholder="Tell us about your business, the markets you serve, and what you are looking for in an ARAS partnership."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full text-center"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-slate-400 text-center">
                    We respond to all inquiries within two business days (Mon–Fri, JST).
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── MAP PLACEHOLDER ─── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-navy-900 flex items-center justify-center h-64">
            <div className="text-center text-white">
              <p className="text-gold-400 font-semibold uppercase tracking-widest text-xs mb-2">Location</p>
              <p className="font-bold text-lg">Kaga City, Ishikawa Prefecture, Japan</p>
              <p className="text-gray-400 text-sm mt-1">922-0312 Utani-machi Ta 1-8</p>
              <a
                href="https://maps.google.com/?q=Ishikawa+Resin+Industry+Kaga+Japan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-xs text-gold-400 hover:text-gold-300 underline"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
