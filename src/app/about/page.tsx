import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Ishikawa Resin Industry",
  description:
    "Learn about Ishikawa Resin Industry — our history since 1947, our founding philosophy, and our commitment to innovation in resin manufacturing.",
};

const milestones = [
  {
    year: "1947",
    event: "Founded by Shigeo Ishikawa in Kaga, Ishikawa Prefecture, supplying traditional lacquerware wood forms to artisans across the Yamanaka and Wajima regions.",
  },
  {
    year: "1965",
    event: "Incorporated as Ishikawa Resin Industry Ltd., transitioning from wood materials into resin and polymer manufacturing.",
  },
  {
    year: "1984",
    event: "Reorganized as a joint-stock corporation (kabushiki-gaisha), expanding production capabilities and industrial product offerings.",
  },
  {
    year: "2024",
    event: "Received the Nikkei Reskilling Award Grand Prize, recognizing the company's commitment to workforce development and innovation.",
  },
  {
    year: "2025",
    event: "ARAS brand received the Cool Japan Award. The company was honored with the Forbes Japan Small Giants Award — Local Hero Award.",
  },
];

const companyInfo = [
  { label: "Company Name", value: "Ishikawa Resin Industry Co., Ltd." },
  { label: "Established", value: "1947 (Incorporated April 1965)" },
  { label: "Capital", value: "¥48,000,000" },
  { label: "Representative", value: "Akira Ishikawa, Chairman & CEO" },
  { label: "Head Office", value: "Utani-machi Ta 1-8, Kaga City, Ishikawa 922-0312, Japan" },
  { label: "Telephone", value: "+81-761-77-4556" },
  { label: "Facsimile", value: "+81-761-77-4629" },
  { label: "Business", value: "Design, manufacture, and sale of resin tableware, industrial components, Buddhist altar goods, and OEM products" },
  { label: "Primary Banks", value: "Hokuriku Bank (Yamanaka Branch), Hokkoku Bank (Yamanaka Branch)" },
  { label: "Affiliated Company", value: "Sun Many Co., Ltd." },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── PAGE HERO ─── */}
      <section className="bg-navy-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-label text-gold-400">Our Story</p>
          <h1 className="text-5xl font-extrabold text-white mt-2 mb-6 leading-tight">
            About Ishikawa<br />Resin Industry
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            From a small lacquerware trading business in 1947 to a multi-award-winning
            precision resin manufacturer — our story is one of relentless curiosity and the
            courage to do what no one else has done.
          </p>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Philosophy</p>
              <h2 className="section-title mb-6">
                Doing What No One Else Has Done
              </h2>
              <p className="section-body mb-6">
                Our founder, Shigeo Ishikawa, built this company on a simple but
                powerful principle: identifying value that others overlook and
                bringing it to the world. He saw unmatched quality in Yamanaka&apos;s
                lacquerware wood forms and found buyers where no one else was
                looking.
              </p>
              <p className="section-body mb-6">
                That pioneering spirit carries forward today in everything we do —
                from developing proprietary two-color molding processes to
                launching internationally recognized consumer brands from a small
                city in rural Japan.
              </p>
              <p className="text-navy-900 font-semibold italic text-lg border-l-4 border-gold-500 pl-4">
                &ldquo;We wish to continually challenge material and molding technology,
                surprise society, and continue to enrich it.&rdquo;
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-10 space-y-8">
              <div>
                <div className="text-gold-500 text-4xl font-extrabold mb-2">75+</div>
                <p className="text-navy-900 font-semibold">Years of continuous operation</p>
                <p className="text-slate-500 text-sm mt-1">
                  Rooted in Kaga, Ishikawa — a region with centuries of craft heritage.
                </p>
              </div>
              <div>
                <div className="text-gold-500 text-4xl font-extrabold mb-2">3</div>
                <p className="text-navy-900 font-semibold">Original consumer brands</p>
                <p className="text-slate-500 text-sm mt-1">
                  ARAS, Plakira, and 104Lab. — each representing a distinct market vision.
                </p>
              </div>
              <div>
                <div className="text-gold-500 text-4xl font-extrabold mb-2">3+</div>
                <p className="text-navy-900 font-semibold">Industry awards since 2024</p>
                <p className="text-slate-500 text-sm mt-1">
                  Forbes, Cool Japan, and Nikkei recognition in consecutive years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HISTORY TIMELINE ─── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-center">Our Journey</p>
          <h2 className="section-title text-center mb-16">Company History</h2>
          <div className="relative">
            <div className="absolute left-16 sm:left-20 top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-10">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-8 relative">
                  <div className="flex-shrink-0 w-16 sm:w-20 text-right">
                    <span className="text-gold-500 font-bold text-sm">{m.year}</span>
                  </div>
                  <div className="flex-shrink-0 relative">
                    <div className="w-3 h-3 rounded-full bg-gold-500 mt-1 ring-4 ring-white" />
                  </div>
                  <div className="pb-2">
                    <p className="text-slate-700 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMPANY INFO TABLE ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-center">Corporate Profile</p>
          <h2 className="section-title text-center mb-12">Company Overview</h2>
          <div className="rounded-xl overflow-hidden border border-gray-100 shadow-sm">
            {companyInfo.map((row, i) => (
              <div
                key={row.label}
                className={`flex flex-col sm:flex-row ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
              >
                <div className="sm:w-48 px-6 py-4 font-semibold text-navy-900 text-sm shrink-0 border-b sm:border-b-0 sm:border-r border-gray-100">
                  {row.label}
                </div>
                <div className="px-6 py-4 text-slate-600 text-sm">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-navy-900 text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">
          Interested in partnering with us?
        </h2>
        <p className="text-gray-400 mb-8">
          Explore our manufacturing capabilities or reach out to discuss your requirements.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/technology" className="btn-primary">
            Our Technology
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
