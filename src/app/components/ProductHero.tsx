import { motion } from "motion/react";
import { Star, Shield, Leaf, Zap, Heart, Share2, Check } from "lucide-react";
import { ImageWithFallback } from "./imagesF/ImageWithFallback";

const productImages = [
  "https://images.unsplash.com/photo-1768161681443-f6f116e7a2d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFudXQlMjBidXR0ZXIlMjBjaG9jb2xhdGUlMjBqYXIlMjBwcm9kdWN0fGVufDF8fHx8MTc3NzE4NDA3MHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1605528446505-e7933aa7768d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFudXQlMjBidXR0ZXIlMjBzcG9vbiUyMGNob2NvbGF0ZSUyMGRyaXp6bGV8ZW58MXx8fHwxNzc3MTg0MDc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1623064260120-f35de45abfbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBwcm90ZWluJTIwc21vb3RoaWUlMjBib3dsJTIwaGVhbHRoeXxlbnwxfHx8fDE3NzcxODQwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
];

const variants = [
  { label: "200g", price: 399, mrp: 499 },
  { label: "400g", price: 649, mrp: 899 },
  { label: "1kg", price: 1349, mrp: 1799 },
];

const nutritionFacts = [
  { label: "Protein", value: "28g", per: "per 100g", icon: "💪" },
  { label: "Calories", value: "589", per: "kcal/100g", icon: "⚡" },
  { label: "Sugar", value: "0g", per: "added sugar", icon: "🚫" },
  { label: "Peanuts", value: "98%", per: "pure content", icon: "🥜" },
];

const badges = [
  { icon: Shield, label: "100% Natural", color: "#16A34A" },
  { icon: Leaf, label: "Vegan", color: "#16A34A" },
  { icon: Zap, label: "High Protein", color: "#D97706" },
];

const accordionItems = [
  {
    title: "Ingredients",
    content:
      "Roasted Peanuts (98%), Dark Chocolate (2%) [Cocoa Solids 70%, Cocoa Butter, Sugar]. May contain traces of tree nuts and milk.",
  },
  {
    title: "Nutritional Info (per 100g)",
    content:
      "Energy: 589 kcal | Protein: 28g | Carbohydrates: 12g | Fat: 50g | Fibre: 6g | Sodium: 5mg",
  },
  {
    title: "How To Use",
    content:
      "Enjoy straight from the jar, spread on toast, blend into smoothies, bake into cookies, or use as a dip for fruits and veggies. No stirring required!",
  },
];

export function ProductHero() {
  return (
    <div className="bg-[#FDF7EE] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          className="mb-6 flex items-center gap-2"
          style={{ fontSize: "12px", color: "#9CA3AF" }}
        >
          <span>Home</span>
          <span>/</span>
          <span>Products</span>
          <span>/</span>
          <span>Peanut Butter</span>
          <span>/</span>
          <span className="text-[#6B3A2A]">Chocolate Salvation</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* IMAGE GALLERY */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {/* Main image */}
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg aspect-square">
              <ImageWithFallback
                src={productImages[0]}
                alt="Maska Peanut Butter Chocolate Salvation"
                className="w-full h-full object-cover"
              />
              {/* Badges overlay */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                <div
                  className="bg-[#E8612C] text-white rounded-full px-3 py-1"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  28% OFF
                </div>
                <div
                  className="bg-[#16A34A] text-white rounded-full px-3 py-1"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  BESTSELLER
                </div>
              </div>
              {/* Action icons */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-gray-400">
                  <Heart size={16} />
                </div>
                <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-gray-400">
                  <Share2 size={16} />
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {productImages.map((img, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl overflow-hidden border-2 ${i === 0 ? "border-[#D97706] shadow-md" : "border-transparent opacity-60"}`}
                >
                  <ImageWithFallback
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* PRODUCT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            {/* Brand + Name */}
            <div>
              <p
                className="text-[#D97706] uppercase tracking-widest mb-1"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                MASKA BUTTERS
              </p>
              <h1
                className="text-[#1C0A00]"
                style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1.2 }}
              >
                Peanut Butter –<br />
                <span className="text-[#6B3A2A]">Chocolate Salvation</span>
              </h1>
            </div>

            {/* Rating Row */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i <= 4 ? "#F59E0B" : "none"}
                    stroke="#F59E0B"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span
                className="text-[#1C0A00]"
                style={{ fontSize: "14px", fontWeight: 600 }}
              >
                4.8
              </span>
              <span className="text-[#6B7280]" style={{ fontSize: "13px" }}>
                (2,847 reviews)
              </span>
              <span className="h-4 w-px bg-gray-300" />
              <span
                className="text-[#16A34A] flex items-center gap-1"
                style={{ fontSize: "12px", fontWeight: 600 }}
              >
                <Check size={12} /> 89% would repurchase
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span
                className="text-[#1C0A00]"
                style={{ fontSize: "32px", fontWeight: 800 }}
              >
                ₹649
              </span>
              <span
                className="text-gray-400 line-through"
                style={{ fontSize: "18px" }}
              >
                ₹899
              </span>
              <span
                className="bg-[#E8612C]/10 text-[#E8612C] rounded-full px-2 py-0.5"
                style={{ fontSize: "12px", fontWeight: 700 }}
              >
                Save ₹250
              </span>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-3 flex-wrap">
              {badges.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-full px-3 py-1.5 shadow-sm"
                >
                  <Icon size={13} style={{ color }} />
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#374151",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Variant selector */}
            <div>
              <p
                className="mb-2 text-[#374151]"
                style={{ fontSize: "13px", fontWeight: 600 }}
              >
                Size: <span className="text-[#D97706]">400g</span>
              </p>
              <div className="flex gap-3">
                {variants.map((v, i) => (
                  <div
                    key={v.label}
                    className={`flex-1 py-2 rounded-xl border-2 text-center ${
                      i === 1
                        ? "border-[#D97706] bg-[#D97706]/10 text-[#D97706]"
                        : "border-gray-200 bg-white text-gray-400"
                    }`}
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    {v.label}
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        opacity: 0.7,
                        marginTop: 2,
                      }}
                    >
                      ₹{v.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrition Quick Facts */}
            <div className="grid grid-cols-4 gap-2">
              {nutritionFacts.map((n) => (
                <div
                  key={n.label}
                  className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-50"
                >
                  <div style={{ fontSize: "18px" }}>{n.icon}</div>
                  <div
                    className="text-[#1C0A00]"
                    style={{ fontSize: "14px", fontWeight: 700 }}
                  >
                    {n.value}
                  </div>
                  <div
                    className="text-gray-400"
                    style={{
                      fontSize: "9px",
                      fontWeight: 500,
                      lineHeight: 1.3,
                    }}
                  >
                    {n.per}
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity + CTA — static prototype buttons */}
            <div className="flex gap-3">
              <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 text-gray-400 text-lg">−</div>
                <div
                  className="px-4 py-3 text-[#1C0A00] min-w-[3rem] text-center"
                  style={{ fontWeight: 700 }}
                >
                  1
                </div>
                <div className="px-4 py-3 text-gray-400 text-lg">+</div>
              </div>
              <div
                className="flex-1 rounded-xl py-3 px-6 bg-[#E8612C] text-white shadow-lg text-center cursor-default"
                style={{ fontWeight: 700, fontSize: "15px" }}
              >
                Add to Cart 🛒
              </div>
            </div>

            <div
              className="w-full py-3 rounded-xl border-2 border-[#1C0A00] text-[#1C0A00] text-center cursor-default"
              style={{ fontWeight: 700, fontSize: "15px" }}
            >
              Buy Now — Pay on Delivery Available
            </div>

            {/* Delivery info */}
            <div className="bg-[#F0FDF4] rounded-xl p-3 flex items-start gap-3">
              <span style={{ fontSize: "20px" }}>🚚</span>
              <div>
                <p
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#15803D",
                  }}
                >
                  Free delivery on this order!
                </p>
                <p style={{ fontSize: "12px", color: "#16A34A" }}>
                  Order within 2h 34m for same-day dispatch · Delivered by
                  Monday, Apr 28
                </p>
              </div>
            </div>

            {/* Static accordion */}
            <div className="space-y-2">
              {accordionItems.map((item, i) => (
                <div
                  key={i}
                  className="border border-gray-200 rounded-xl bg-white overflow-hidden"
                >
                  <div className="w-full flex items-center justify-between px-4 py-3">
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#1C0A00",
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="text-gray-400"
                      style={{ fontSize: "16px" }}
                    >
                      +
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
