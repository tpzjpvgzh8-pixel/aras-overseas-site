import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technology | Ishikawa Resin Industry",
  description:
    "Four proprietary resin manufacturing technologies that set Ishikawa Resin Industry apart — precision mold engineering, two-color molding, integrated production, and curved-surface printing.",
};

const technologies = [
  {
    number: "01",
    title: "Precision Mold Engineering",
    headline: "Crystal clarity from 0.3 mm to 16 mm",
    body: [
      "Ishikawa Resin Industry has mastered the design and fabrication of molds that exploit the properties of high-performance resins such as Tritan — a copolyester known for its glass-like transparency, impact resistance, and food safety.",
      "Our engineering team designs mold geometries that preserve optical clarity even in thick cross-sections, enabling products that look and feel like premium glassware while offering the durability and safety of resin.",
      "Wall thickness capability spans 0.3 mm (thin-walled precision parts) to 16 mm (structural elements), all produced in-house at our Kaga facility.",
    ],
    specs: [
      { label: "Min. wall thickness", value: "0.3 mm" },
      { label: "Max. wall thickness", value: "16 mm" },
      { label: "Specialty material", value: "Tritan (Eastman)" },
      { label: "Mold fabrication", value: "In-house" },
    ],
  },
  {
    number: "02",
    title: "Two-Color Molding",
    headline: "Two materials, one seamless product",
    body: [
      "Our two-color (bi-material) molding process combines two different resins or colorways in a single molded component — without adhesives or assembly. The result is an integrated part with contrasting aesthetics, layered functionality, or internal recycled-material cores.",
      "Applications include tableware with colored bodies and clear bases, handles with soft-grip overlays, and consumer goods with integrated decorative panels — capabilities rarely available from a single manufacturer.",
      "This process also enables sustainable product design by incorporating recycled resin as the inner substrate while maintaining a pristine outer surface.",
    ],
    specs: [
      { label: "Process", value: "Bi-injection molding" },
      { label: "Materials", value: "Dissimilar resins / colorways" },
      { label: "Recycled content", value: "Supported" },
      { label: "Assembly required", value: "None" },
    ],
  },
  {
    number: "03",
    title: "Integrated Production",
    headline: "Design to delivery — under one roof",
    body: [
      "Unlike manufacturers who outsource mold making, painting, or logistics, every step of our process happens within our Kaga facility: concept engineering, mold fabrication, injection molding, surface coating, printing, inspection, and shipping.",
      "This vertical integration is a structural advantage. When a mold requires adjustment during a production run, our engineers can modify it the same day. When a client needs a design iteration, prototypes can be turned around in days rather than weeks.",
      "For overseas clients, this means fewer vendors, one point of contact, and a production team that understands your product from start to finish.",
    ],
    specs: [
      { label: "Location", value: "Kaga City, Ishikawa, Japan" },
      { label: "Processes", value: "Mold → Mold → Coat → Print → Ship" },
      { label: "Prototyping", value: "Rapid (same-site)" },
      { label: "QC", value: "End-to-end in-house" },
    ],
  },
  {
    number: "04",
    title: "Curved-Surface Printing",
    headline: "High-fidelity graphics on any geometry",
    body: [
      "Standard printing processes work on flat surfaces. Our proprietary printing technology applies consistent, high-resolution graphics to curved and irregular surfaces — including the cylindrical bodies of tumblers, the concave undersides of plates, and other complex geometries.",
      "This capability is essential for branded consumer goods, promotional novelties, and any product where packaging and decoration cannot be separated from the object itself.",
      "We work with clients to develop print-ready artwork optimized for curved application, handling the full workflow from digital file to finished product.",
    ],
    specs: [
      { label: "Surface types", value: "Flat + curved" },
      { label: "Applications", value: "Tumblers, cups, novelties" },
      { label: "Artwork support", value: "In-house" },
      { label: "Min. order", value: "Contact us" },
    ],
  },
];

const processSteps = [
  { step: "01", title: "Concept & Engineering", desc: "Structural design, material selection, and strength calculations by our in-house engineering team." },
  { step: "02", title: "Mold Fabrication", desc: "On-site mold manufacturing enabling rapid iteration without delays from external suppliers." },
  { step: "03", title: "Resin Molding", desc: "Precision injection molding with accumulated expertise in clarity, wall uniformity, and dimensional accuracy." },
  { step: "04", title: "Coating & Finishing", desc: "Hand-applied painting and surface treatment — each unit individually finished for premium quality." },
  { step: "05", title: "Inspection & Dispatch", desc: "100% visual inspection before packaging and shipping, ensuring zero defects reach the client." },
];

export default function TechnologyPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-navy-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-label text-gold-400">Manufacturing Excellence</p>
          <h1 className="text-5xl font-extrabold text-white mt-2 mb-6 leading-tight">
            Our Technology
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Four proprietary manufacturing capabilities, developed over decades
            of precision resin work, that our competitors cannot replicate without
            our depth of engineering and production experience.
          </p>
        </div>
      </section>

      {/* ─── TECHNOLOGIES ─── */}
      {technologies.map((tech, i) => (
        <section
          key={tech.number}
          className={`py-24 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className={i % 2 !== 0 ? "md:order-2" : ""}>
                <p className="text-gold-500 text-4xl font-extrabold mb-2">{tech.number}</p>
                <h2 className="text-3xl font-bold text-navy-900 mb-2">{tech.title}</h2>
                <p className="text-gold-600 font-semibold mb-6">{tech.headline}</p>
                {tech.body.map((para, j) => (
                  <p key={j} className="text-slate-600 leading-relaxed mb-4">
                    {para}
                  </p>
                ))}
              </div>
              <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                <div className="bg-navy-900 rounded-2xl p-8 text-white">
                  <h3 className="text-gold-400 font-semibold uppercase tracking-widest text-xs mb-6">
                    Specifications
                  </h3>
                  <div className="space-y-4">
                    {tech.specs.map((s) => (
                      <div key={s.label} className="flex justify-between border-b border-navy-800 pb-4">
                        <span className="text-gray-400 text-sm">{s.label}</span>
                        <span className="text-white text-sm font-semibold">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ─── PROCESS ─── */}
      <section className="py-24 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label text-gold-400">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Five-Step Manufacturing Process
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="relative">
                <p className="text-gold-500 text-3xl font-extrabold mb-3">{s.step}</p>
                <h3 className="text-white font-bold mb-2 text-sm">{s.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white text-center px-4">
        <p className="section-label justify-center flex">Work with Us</p>
        <h2 className="section-title mb-4">Ready to discuss your project?</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Our engineers will help you select the right process, material, and
          finish for your resin product.
        </p>
        <Link href="/contact" className="btn-primary">
          Contact Our Engineering Team
        </Link>
      </section>
    </>
  );
}
