import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-[#666]">
      {/* Top akane rule */}
      <div className="h-[3px] bg-akane opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-display text-3xl font-light tracking-[0.3em] text-white mb-1">
              ARAS
            </p>
            <p className="text-[#555] text-[9px] tracking-[0.2em] mb-6 font-sans">
              by Ishikawa Resin Industry · Kaga, Japan · Est. 1947
            </p>
            <p className="text-sm leading-relaxed text-[#555] max-w-sm mb-6">
              Japanese tableware reimagined in high-performance resin.
              Shatter-resistant, dishwasher-safe, and built to last a lifetime —
              crafted in Kaga, Ishikawa with over 75 years of resin expertise.
            </p>
            <div className="flex gap-6">
              <a href="https://aras-jp.com" target="_blank" rel="noopener noreferrer"
                className="text-[10px] tracking-widest uppercase text-[#555] hover:text-akane transition-colors">
                aras-jp.com ↗
              </a>
              <a href="https://www.instagram.com/aras.japan/" target="_blank" rel="noopener noreferrer"
                className="text-[10px] tracking-widest uppercase text-[#555] hover:text-akane transition-colors">
                Instagram ↗
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-[10px] tracking-widest uppercase text-[#444] mb-5 font-sans">
              Collections
            </h3>
            <ul className="space-y-3">
              {["Basic Collection", "Heat Collection", "Cedar Bark Collection", "All Products"].map((item) => (
                <li key={item}>
                  <Link href="/brands" className="text-xs text-[#555] hover:text-white transition-colors tracking-wide">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[10px] tracking-widest uppercase text-[#444] mb-5 font-sans">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "Our Story" },
                { href: "/technology", label: "Craftsmanship" },
                { href: "/contact", label: "Partner with Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-[#555] hover:text-white transition-colors tracking-wide">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-1 text-[#444] text-[10px] leading-relaxed">
              <p>Ishikawa Resin Industry Co., Ltd.</p>
              <p>Kaga City, Ishikawa 922-0312</p>
              <p>+81-761-77-4556</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-[#444] tracking-wide">
            © {new Date().getFullYear()} Ishikawa Resin Industry Co., Ltd.
          </p>
          <p className="text-[10px] text-[#444] tracking-wide">
            ARAS · Cool Japan Award 2025 · Made in Japan
          </p>
        </div>
      </div>
    </footer>
  );
}
