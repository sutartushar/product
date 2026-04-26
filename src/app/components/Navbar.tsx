import { ShoppingCart, Search } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#1C0A00] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[#D97706] flex items-center justify-center">
              <span style={{ fontSize: "18px" }}>🥜</span>
            </div>
            <div>
              <span className="text-white tracking-widest uppercase" style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.15em" }}>
                MASKA
              </span>
              <span className="text-[#D97706] tracking-widest uppercase" style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.15em" }}>
                BUTTERS
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Products", "Our Story", "Blog", "Nutrition", "Wholesale"].map((item) => (
              <span
                key={item}
                className="text-white/80 hover:text-[#D97706] transition-colors cursor-pointer"
                style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.05em" }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <Search size={18} className="text-white/70" />
            <div className="relative">
              <ShoppingCart size={20} className="text-white/70" />
              <span className="absolute -top-2 -right-2 bg-[#E8612C] text-white rounded-full w-4 h-4 flex items-center justify-center"
                style={{ fontSize: "10px", fontWeight: 700 }}>
                2
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
