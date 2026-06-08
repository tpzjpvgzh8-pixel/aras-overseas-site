import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Business | Ishikawa Resin Industry",
  description:
    "Ishikawa Resin Industry operates across three divisions: industrial resin components, consumer brands, and full-service OEM manufacturing.",
};

const industrialProducts = [
  {
    name: "Power Transmission Parts",
    description:
      "High-strength resin components used in catenary and trackside power systems for Shinkansen and tunnel installations — demanding the highest standards of durability and electrical insulation.",
  },
  {
    name: "Coil Components",
    description:
      "Precision-molded coil housing and insulation parts for electrical equipment, designed to withstand high-voltage environments.",
  },
  {
    name: "Municipal Infrastructure Parts",
    description:
      "Resin covers and fittings for water utility systems supplied to local governments and public works contractors across Japan.",
  },
];

const oemCapabilities = [
  { title: "Concept & Design", desc: "Collaborative product planning and strength-based design with our in-house engineering team." },
  { title: "Mold Fabrication", desc: "On-site mold manufacturing enabling rapid prototyping and fast defect correction during production." },
  { title: "Resin Molding", desc: "Thermoset and thermoplastic molding with deep accumulated know-how in wall thickness and clarity control." },
  { title: "Coating & Finishing", desc: "Hand-finished painting and surface treatment performed entirely in-house for premium quality output." },
  { title: "Inspection & Shipping", desc: "Visual inspection of every unit before shipping to ensure zero coating defects or dimensional errors." },
];

export default function BusinessPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-navy-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-label text-gold-400">What We Do</p>
          <h1 className="text-5xl font-extrabold text-white mt-2 mb-6 leading-tight">
            Our Business
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Three distinct divisions, one integrated manufacturing philosophy —
            quality-first, precision-driven, and built to serve customers worldwide.
          </p>
        </div>
      </section>

      {/* ─── INDUSTRIAL PRODUCTS ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label">Division 01</p>
              <h2 className="section-title mb-6">Industrial Products</h2>
              <p className="section-body mb-6">
                Our industrial products division manufactures precision resin
                components for Japan&apos;s most demanding infrastructure applications.
                Products include power transmission parts for Shinkansen systems,
                coil components, and municipal utility fittings.
              </p>
              <p className="section-body mb-8">
                Clients include railway operators, power companies, and local
                governments — all sectors where failure is not an option. Our
                parts are engineered with strength calculations performed by our
                in-house design team, and manufactured with zero tolerance for
                defects.
              </p>
              <Link href="/contact" className="btn-primary">
                Inquire About Industrial Products
              </Link>
            </div>
            <div className="space-y-6">
              {industrialProducts.map((p) => (
                <div key={p.name} className="border-l-4 border-gold-500 pl-6 py-2">
                  <h3 className="font-bold text-navy-900 mb-1">{p.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONSUMER BRANDS ─── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label">Division 02</p>
            <h2 className="section-title">Consumer Brands</h2>
            <p className="text-slate-600 text-lg mt-4 max-w-2xl mx-auto">
              We channel our manufacturing expertise into three distinctive brands —
              combining Japanese craft sensibility with the properties of advanced
              resin materials.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* ARAS */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">
                Brand 01
              </p>
              <h3 className="text-2xl font-extrabold text-navy-900 mb-4">ARAS</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Award-winning resin tableware that fuses glass-like clarity with
                the durability of high-performance polymer. ARAS products are
                designed for everyday luxury — strong, beautiful, and built to last.
              </p>
              <p className="text-sm text-gold-600 font-semibold">
                ★ Cool Japan Award 2025
              </p>
            </div>

            {/* Plakira */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">
                Brand 02
              </p>
              <h3 className="text-2xl font-extrabold text-navy-900 mb-4">Plakira</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Innovative resin lifestyle goods, including the signature &ldquo;Yuragi
                Tumbler&rdquo; — products that demonstrate how resin can become a material
                of choice for modern, design-forward consumers.
              </p>
            </div>

            {/* 104Lab. */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs font-bold tracking-widest text-gold-500 uppercase mb-3">
                Brand 03
              </p>
              <h3 className="text-2xl font-extrabold text-navy-900 mb-4">104Lab.</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our research and development brand — a creative laboratory where we
                explore the boundaries of resin technology and prototype the consumer
                products of tomorrow.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/brands" className="btn-primary">
              Explore All Brands
            </Link>
          </div>
        </div>
      </section>

      {/* ─── OEM ─── */}
      <section className="py-24 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label text-gold-400">Division 03</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                OEM Manufacturing
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                From concept to shipping, we manage every stage of your resin
                product&apos;s lifecycle. Our integrated facility in Kaga means
                mold design, molding, coating, and logistics happen under one
                roof — resulting in shorter lead times and tighter quality control.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                We partner with brands and manufacturers seeking a reliable,
                technically sophisticated Japanese OEM partner for custom resin
                goods.
              </p>
              <Link href="/contact" className="btn-primary">
                Discuss Your OEM Requirements
              </Link>
            </div>

            <div className="space-y-4">
              {oemCapabilities.map((step, i) => (
                <div
                  key={step.title}
                  className="flex gap-5 bg-navy-800 rounded-lg p-5"
                >
                  <div className="text-gold-400 font-extrabold text-lg shrink-0 w-8">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gold-500 text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">
          Let&apos;s build something together.
        </h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Tell us about your project and we&apos;ll respond within two business days.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-gold-600 hover:bg-gray-100 font-bold px-10 py-4 rounded transition-colors"
        >
          Contact Us
        </Link>
      </section>
    </>
  );
}
