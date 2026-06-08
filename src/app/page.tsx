import Link from "next/link";
import Image from "next/image";

const features = [
  {
    accent: "I.",
    en: "Strength",
    desc: "High-performance resin that survives drops and daily wear that would shatter fine glassware.",
  },
  {
    accent: "II.",
    en: "Beauty",
    desc: "Crystal-clear transparency crafted through our proprietary thick-wall molding — indistinguishable from glass.",
  },
  {
    accent: "III.",
    en: "Longevity",
    desc: "Dishwasher-safe and built to last a lifetime. The beauty of ARAS does not fade.",
  },
  {
    accent: "IV.",
    en: "Made in Japan",
    desc: "Every piece made in Kaga, Ishikawa — a region with centuries of artisan heritage.",
  },
];

const collections = [
  {
    name: "Basic Collection",
    accent: "01",
    desc: "The ARAS core range. Glass-like clarity, shatter-resistant resin.",
    tag: "Everyday",
  },
  {
    name: "Heat Collection",
    accent: "02",
    desc: "All the beauty of ARAS, now microwave-safe.",
    tag: "Microwave-safe",
  },
  {
    name: "Cedar Bark",
    accent: "03",
    desc: "A sustainable line that carries the texture and warmth of Japanese cedar bark.",
    tag: "Eco-conscious",
  },
];

const photos = [
  { src: "https://aras-jp.com/cdn/shop/files/wave_L_BL.jpg?v=1771482535&width=800", alt: "ARAS Wave Plate Large" },
  { src: "https://aras-jp.com/cdn/shop/files/SCP_L_GR.jpg?v=1771484400&width=800", alt: "ARAS Deep Scoop Bowl" },
  { src: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Oval_40cm_Black.jpg", alt: "ARAS Cedar Bark Oval Plate" },
  { src: "https://aras-jp.com/cdn/shop/products/mug_S_BL.jpg?v=1771487837&width=800", alt: "ARAS Mug" },
  { src: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Scoop_26cm_Black-1.jpg", alt: "ARAS Cedar Bark Scoop Bowl" },
  { src: "https://arj.la/cdn/shop/files/ARAS_Heat_RoundPlate_L_Black.jpg", alt: "ARAS Heat Round Plate" },
];

const awards = [
  { title: "Cool Japan Award", year: "2025", note: "ARAS Brand" },
  { title: "Cannes Film Festival", year: "2025", note: "Official production partner" },
  { title: "Forbes Japan Small Giants", year: "2025–26", note: "Local Hero Award" },
];

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-washi flex items-center overflow-hidden">
        {/* Seigaiha pattern overlay */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 100%, transparent 62%, rgba(0,0,0,0.06) 62%, rgba(0,0,0,0.06) 75%, transparent 75%),
              radial-gradient(circle at 0% 50%, transparent 62%, rgba(0,0,0,0.06) 62%, rgba(0,0,0,0.06) 75%, transparent 75%),
              radial-gradient(circle at 100% 50%, transparent 62%, rgba(0,0,0,0.06) 62%, rgba(0,0,0,0.06) 75%, transparent 75%)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Decorative vertical text */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 vertical-jp text-[72px] font-display font-light text-[#111]/5 leading-none select-none pointer-events-none hidden lg:block">
          Ishikawa · Japan
        </div>
        {/* Thin red left border */}
        <div className="absolute left-0 top-16 bottom-0 w-[3px] bg-akane" />

        <div className="relative max-w-7xl mx-auto px-8 lg:px-16 py-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-8">Kaga · Ishikawa · Japan · Est. 2020</p>
            <h1 className="font-display font-light text-[#111] leading-none mb-6">
              <span className="text-8xl md:text-[120px] tracking-[0.15em] block">ARAS</span>
              <span className="text-2xl md:text-3xl tracking-widest block mt-2 text-[#666]">
                Enrich Every Meal.
              </span>
            </h1>
            <p className="text-[#555] text-lg leading-relaxed mb-4 max-w-md">
              Japanese tableware reimagined in high-performance resin.
              The beauty of glass — without the fragility.
            </p>
            <p className="text-[#888] text-sm leading-relaxed mb-10 max-w-md">
              Shatter-resistant · Dishwasher-safe · Made in Japan
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/brands" className="btn-primary">Explore Collections</Link>
              <Link href="/contact" className="btn-outline-dark">Partner with Us</Link>
            </div>
            <div className="mt-10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-akane flex items-center justify-center">
                <span className="text-akane text-xs font-bold">★</span>
              </div>
              <p className="text-xs text-[#666] tracking-wide">
                Cool Japan Award 2025 · Forbes Japan Small Giants 2025–26
              </p>
            </div>
          </div>

          {/* Product photo grid */}
          <div className="grid grid-cols-2 gap-3">
            {photos.slice(0, 4).map((p) => (
              <div key={p.alt} className="relative aspect-square overflow-hidden bg-[#e8e4de] group">
                <Image
                  src={p.src} alt={p.alt} fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TAGLINE ─── */}
      <div className="thin-rule" />
      <section className="py-10 bg-[#111]">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-center">
          <p className="font-display text-2xl font-light text-white tracking-widest text-center">
            &ldquo;Made for every day. Built to last a lifetime.&rdquo;
          </p>
        </div>
      </section>
      <div className="thin-rule" />

      {/* ─── FOUR PILLARS ─── */}
      <section className="py-32 bg-washi">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-20">
            <p className="section-label">The ARAS Difference</p>
            <h2 className="section-title max-w-xl">
              Four qualities.<br />
              <span className="text-akane">One uncompromising standard.</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[#111]/10">
            {features.map((f) => (
              <div key={f.en} className="border-b border-r border-[#111]/10 p-8 group hover:bg-[#111] transition-colors duration-500">
                <p className="font-display text-5xl font-light text-[#111]/10 group-hover:text-white/10 mb-6 transition-colors">
                  {f.accent}
                </p>
                <h3 className="text-sm font-semibold tracking-widest uppercase text-[#111] group-hover:text-white mb-3 transition-colors">
                  {f.en}
                </h3>
                <p className="text-[#666] group-hover:text-[#aaa] text-sm leading-relaxed transition-colors">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COLLECTIONS ─── */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <p className="section-label">Collections</p>
              <h2 className="section-title">Three lines.<br />One philosophy.</h2>
            </div>
            <Link href="/brands" className="text-xs tracking-widest uppercase text-akane hover:text-[#111] transition-colors">
              View All Products →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-[#111]/10">
            {collections.map((c) => (
              <div key={c.name} className="bg-white p-10 hover:bg-washi transition-colors duration-300">
                <p className="font-display text-4xl font-light text-[#111]/10 mb-2">{c.accent}</p>
                <p className="text-xs tracking-widest uppercase text-akane mb-2">{c.tag}</p>
                <h3 className="font-display text-2xl font-light text-[#111] mb-4">{c.name}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FULL-WIDTH PRODUCT PHOTO GRID ─── */}
      <section className="bg-[#111]">
        <div className="grid grid-cols-3 md:grid-cols-6">
          {photos.map((p) => (
            <div key={p.alt} className="relative aspect-square group overflow-hidden">
              <Image
                src={p.src} alt={p.alt} fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 33vw, 16vw"
              />
            </div>
          ))}
        </div>
        <p className="text-center text-[#555] text-xs tracking-widest py-4">
          ARAS · Kaga, Ishikawa, Japan
        </p>
      </section>

      {/* ─── JAPAN SCENERY SECTION ─── */}
      <section>
        {/* Full-width temple hero */}
        <div className="relative h-[60vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1920&q=85"
            alt="Fushimi Inari torii gates, Kyoto, Japan"
            fill className="object-cover" sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-[#c8953a] text-[10px] tracking-[0.3em] uppercase mb-4 font-sans">
              — The Land Behind the Brand —
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-light text-white leading-tight mb-4">
              Born in Japan
            </h2>
            <p className="text-white/60 text-lg font-display font-light max-w-xl">
              Crafted in Kaga, Ishikawa — a region whose artisan spirit
              has shaped Japanese craft for over 400 years.
            </p>
          </div>
        </div>

        {/* 3-column photo grid */}
        <div className="grid md:grid-cols-3 h-80">
          <div className="relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80"
              alt="Japanese sushi cuisine" fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="33vw"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-[#c8953a] text-[9px] tracking-widest uppercase font-sans mb-1">Japanese Cuisine</p>
              <p className="font-display text-xl font-light text-white">Food & Culture</p>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80"
              alt="Traditional Japanese temple" fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="33vw"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-[#c8953a] text-[9px] tracking-widest uppercase font-sans mb-1">Temple & Craft</p>
              <p className="font-display text-xl font-light text-white">Tradition & Spirit</p>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&q=80"
              alt="Japanese landscape" fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="33vw"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-[#c8953a] text-[9px] tracking-widest uppercase font-sans mb-1">Kaga · Ishikawa</p>
              <p className="font-display text-xl font-light text-white">Nature of Kaga</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUSHI QUOTE ─── */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1920&q=80"
          alt="Japanese sushi" fill className="object-cover" sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#111]/75" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <p className="font-display text-3xl md:text-4xl font-light text-white">
            &ldquo;A beautiful plate makes the meal.&rdquo;
          </p>
        </div>
      </section>

      {/* ─── MADE IN KAGA ─── */}
      <section className="py-32 bg-washi relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none select-none">
          <span className="vertical-jp font-display text-[180px] font-light text-[#111]/5 leading-none pr-8 hidden xl:block">
            Kaga
          </span>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div>
              <p className="section-label">Behind ARAS</p>
              <h2 className="section-title mb-8">
                75 years of craft<br />
                from <span className="text-akane">Kaga, Japan.</span>
              </h2>
              <p className="section-body mb-6">
                ARAS is made by Ishikawa Resin Industry — a manufacturer
                founded in 1947 in Kaga, Ishikawa Prefecture. Kaga is a region
                celebrated for centuries of lacquerware, ceramics, and
                meticulous handcraft.
              </p>
              <p className="section-body mb-10">
                Every ARAS piece is produced at our integrated facility in Kaga:
                mold design, injection molding, coating, and inspection — all
                under one roof, with the same care as the artisans who came before us.
              </p>
              <Link href="/about" className="btn-outline-dark">Read Our Story</Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "1947", sub: "Founded", label: "Est." },
                { val: "2020", sub: "ARAS launched", label: "Brand" },
                { val: "Kaga", sub: "Kaga, Ishikawa", label: "Made in" },
                { val: "3+", sub: "Industry awards", label: "Awards" },
              ].map((s) => (
                <div key={s.label} className="bg-white border border-[#111]/10 p-8 text-center">
                  <p className="font-display text-xs text-[#bbb] mb-1 uppercase tracking-widest">{s.label}</p>
                  <p className="font-display text-4xl font-light text-[#111] mb-1">{s.val}</p>
                  <p className="text-[10px] tracking-widest uppercase text-[#888]">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── AWARDS ─── */}
      <section className="py-24 bg-white border-t border-[#111]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-label justify-center mb-16">Recognition</p>
          <div className="grid md:grid-cols-3 gap-px bg-[#111]/10">
            {awards.map((a) => (
              <div key={a.title} className="bg-white p-10 text-center hover:bg-washi transition-colors">
                <p className="text-akane text-xs font-semibold tracking-widest uppercase mb-3">{a.year}</p>
                <p className="font-display text-2xl font-light text-[#111] mb-2">{a.title}</p>
                <p className="text-[#888] text-xs tracking-wide">{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARTNERSHIP CTA ─── */}
      <section className="py-36 bg-[#111] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 100%, transparent 62%, rgba(255,255,255,0.15) 62%, rgba(255,255,255,0.15) 75%, transparent 75%),
              radial-gradient(circle at 0% 50%, transparent 62%, rgba(255,255,255,0.15) 62%, rgba(255,255,255,0.15) 75%, transparent 75%),
              radial-gradient(circle at 100% 50%, transparent 62%, rgba(255,255,255,0.15) 62%, rgba(255,255,255,0.15) 75%, transparent 75%)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-akane" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <p className="section-label text-akane justify-center mb-8">International Distribution</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-white mb-4 leading-tight">
            Bring ARAS<br />
            <span className="text-gold-400">to your market.</span>
          </h2>
          <p className="font-display text-xl font-light text-[#888] mb-8">
            Japanese beauty, for the world.
          </p>
          <p className="text-[#666] leading-relaxed mb-12 max-w-lg mx-auto">
            We are actively seeking retail and distribution partners outside
            Japan — specialty retailers, lifestyle importers, and hospitality buyers.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-akane hover:bg-[#7a1f20] text-white font-sans font-medium text-xs tracking-widest uppercase px-14 py-5 transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
