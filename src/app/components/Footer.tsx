export function Footer() {
  return (
    <footer className="bg-[#1C0A00] text-white/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontSize: "22px" }}>🥜</span>
              <span className="text-white" style={{ fontSize: "16px", fontWeight: 800, letterSpacing: "0.12em" }}>
                MASKA BUTTERS
              </span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: 1.7 }}>
              Crafting India's finest natural nut butters since 2019. No junk, just pure goodness.
            </p>
            <div className="flex gap-3 mt-4">
              {["📸", "🐦", "📌", "▶️"].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" style={{ fontSize: "13px" }}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-white mb-3" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Products</p>
            {["Peanut Butter", "Almond Butter", "Cashew Butter", "Dark Chocolate PB", "Bundles & Combos"].map((item) => (
              <p key={item} className="hover:text-white cursor-pointer transition-colors mb-2" style={{ fontSize: "12px" }}>{item}</p>
            ))}
          </div>

          <div>
            <p className="text-white mb-3" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Company</p>
            {["Our Story", "Blog", "Press", "Careers", "Wholesale"].map((item) => (
              <p key={item} className="hover:text-white cursor-pointer transition-colors mb-2" style={{ fontSize: "12px" }}>{item}</p>
            ))}
          </div>

          <div>
            <p className="text-white mb-3" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Support</p>
            {["FAQs", "Track Order", "Return Policy", "Contact Us", "Nutrition Guide"].map((item) => (
              <p key={item} className="hover:text-white cursor-pointer transition-colors mb-2" style={{ fontSize: "12px" }}>{item}</p>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p style={{ fontSize: "11px" }}>© 2024 Maska Butters. All rights reserved. Made with ❤️ in India.</p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <button key={item} className="hover:text-white transition-colors" style={{ fontSize: "11px" }}>{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
