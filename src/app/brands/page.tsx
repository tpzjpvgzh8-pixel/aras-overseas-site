import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | ARAS by Ishikawa Resin Industry",
  description:
    "Explore the ARAS tableware collection — glass-like resin tableware made in Kaga, Japan. Basic, Heat, Sustainable, and Cedar Bark collections.",
};

const collections = [
  {
    id: "basic",
    label: "Basic Collection",
    tag: "Everyday",
    tagColor: "bg-navy-900 text-white",
    desc: "The ARAS core range. Crystal-clear resin that looks and feels like fine glassware — shatter-resistant, dishwasher-safe, and built to last a lifetime.",
    products: [
      {
        name: "Wave Plate Large",
        detail: "27 cm",
        img: "https://aras-jp.com/cdn/shop/files/wave_L_BL.jpg?v=1771482535&width=800",
        note: "Bestseller",
      },
      {
        name: "Wave Plate Medium",
        detail: "22 cm",
        img: "https://aras-jp.com/cdn/shop/files/wave_M_BL.jpg?v=1771483787&width=800",
        note: "",
      },
      {
        name: "Deep Scoop Bowl",
        detail: "26 cm",
        img: "https://aras-jp.com/cdn/shop/files/SCP_L_GR.jpg?v=1771484400&width=800",
        note: "Top-rated",
      },
      {
        name: "Deep Bowl Miru",
        detail: "20 cm",
        img: "https://aras-jp.com/cdn/shop/files/mr_BL.jpg?v=1771485137&width=800",
        note: "",
      },
      {
        name: "Mug",
        detail: "210 ml",
        img: "https://aras-jp.com/cdn/shop/products/mug_S_BL.jpg?v=1771487837&width=800",
        note: "",
      },
    ],
  },
  {
    id: "heat",
    label: "Heat Collection",
    tag: "Microwave-safe",
    tagColor: "bg-gold-500 text-white",
    desc: "All the beauty of ARAS, now microwave-safe. For modern kitchens where tableware moves from storage to oven to table without switching pieces.",
    products: [
      {
        name: "Heat Round Plate L",
        detail: "27 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_Heat_RoundPlate_L_Black.jpg",
        note: "Microwave-safe",
      },
      {
        name: "Heat Round Plate M",
        detail: "22 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_Heat_RoundPlate_M_Black.jpg",
        note: "Microwave-safe",
      },
      {
        name: "Heat Round Plate S",
        detail: "18 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_Heat_RoundPlate_S_Black.jpg",
        note: "Microwave-safe",
      },
      {
        name: "Heat Rectangle Plate",
        detail: "—",
        img: "https://arj.la/cdn/shop/files/ARAS_Heat_RectanglePlate_Grey.jpg",
        note: "Microwave-safe",
      },
    ],
  },
  {
    id: "cedar",
    label: "Cedar Bark Collection",
    tag: "Sustainable",
    tagColor: "bg-slate-700 text-white",
    desc: "The Sustainable line uses cedar bark texture and LCA-assessed production — a materials-conscious collection that carries the warmth of Japanese natural craft.",
    products: [
      {
        name: "Oval Serving Plate",
        detail: "40 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Oval_40cm_Black.jpg",
        note: "Signature piece",
      },
      {
        name: "Dinner Plate",
        detail: "27 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Plate_27cm_Black.jpg",
        note: "",
      },
      {
        name: "Salad Plate",
        detail: "22 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Plate_22cm_Black.jpg",
        note: "",
      },
      {
        name: "Scoop Bowl L",
        detail: "26 cm",
        img: "https://arj.la/cdn/shop/files/ARAS_CedarBark_Scoop_26cm_Black-1.jpg",
        note: "",
      },
      {
        name: "Small Bowl",
        detail: "—",
        img: "https://arj.la/cdn/shop/files/ARAS_CedarBark_SmallBowl_Black_59befbcd-57e1-4754-9057-15b2b84a21d6.jpg",
        note: "",
      },
      {
        name: "Chopsticks",
        detail: "Cedar Bark",
        img: "https://arj.la/cdn/shop/files/ARAS_Cutlery_Chopstick_Cedar_Bark_Brown.jpg",
        note: "",
      },
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-navy-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="section-label text-gold-400">ARAS Collections</p>
          <h1 className="text-5xl font-extrabold text-white mt-2 mb-6 leading-tight">
            Products
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Three collections. One philosophy — resin that looks like glass,
            feels like craft, and lasts like nothing else.
          </p>
        </div>
      </section>

      {/* ─── COLLECTIONS ─── */}
      {collections.map((col, ci) => (
        <section key={col.id} className={`py-24 ${ci % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Collection header */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-12">
              <div className="flex-1">
                <span className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full ${col.tagColor}`}>
                  {col.tag}
                </span>
                <h2 className="text-3xl font-extrabold text-navy-900 mt-3 mb-2">{col.label}</h2>
                <p className="text-slate-500 max-w-xl">{col.desc}</p>
              </div>
              <a
                href="https://aras-jp.com/collections/all-items"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gold-500 hover:text-gold-600 font-semibold whitespace-nowrap"
              >
                Shop this collection ↗
              </a>
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {col.products.map((p) => (
                <a
                  key={p.name}
                  href="https://aras-jp.com/collections/all-items"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden mb-3">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                    {p.note && (
                      <span className="absolute top-2 left-2 bg-gold-500 text-white text-[10px] font-bold tracking-wide px-2 py-0.5 rounded">
                        {p.note}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-navy-900 text-sm group-hover:text-gold-500 transition-colors">
                    {p.name}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">{p.detail}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ─── ABOUT THE BRAND ─── */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label text-gold-400">The Brand</p>
              <h2 className="text-3xl font-bold text-white mb-4">About ARAS</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                ARAS launched in spring 2020, born from Ishikawa Resin Industry — a resin
                manufacturer founded in 1947 in Kaga, Ishikawa. The brand was
                created with one question: can resin, long seen as cheap and generic,
                become a material people truly love?
              </p>
              <p className="text-gray-300 leading-relaxed mb-8">
                The answer is in every piece — glass-like clarity, unbreakable
                durability, and the quiet pride of something made in Japan with
                genuine care.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="https://aras-jp.com" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit aras-jp.com ↗
                </a>
                <a href="https://www.instagram.com/aras.japan/" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  @aras.japan
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://aras-jp.com/cdn/shop/files/wave_L_BL.jpg?v=1771482535&width=600"
                  alt="ARAS Wave Plate"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://aras-jp.com/cdn/shop/files/SCP_L_GR.jpg?v=1771484400&width=600"
                  alt="ARAS Scoop Bowl"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://arj.la/cdn/shop/files/ARAS_CedarBark_Oval_40cm_Black.jpg"
                  alt="ARAS Cedar Bark Oval Plate"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://aras-jp.com/cdn/shop/products/mug_S_BL.jpg?v=1771487837&width=600"
                  alt="ARAS Mug"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-white text-center px-4">
        <p className="section-label justify-center flex">International Partners</p>
        <h2 className="section-title mb-4">Interested in distributing ARAS?</h2>
        <p className="text-slate-600 text-lg mb-8 max-w-xl mx-auto">
          We welcome wholesale and retail partnerships with buyers, importers,
          and specialty retailers outside Japan.
        </p>
        <Link href="/contact" className="btn-primary">
          Partner with Us
        </Link>
      </section>
    </>
  );
}
