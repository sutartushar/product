import { motion } from "motion/react";
import { Star, TrendingUp, Users, Award, RefreshCw, Quote, ThumbsUp, BarChart3 } from "lucide-react";

const ratingBreakdown = [
  { stars: 5, count: 2285, percentage: 80 },
  { stars: 4, count: 399, percentage: 14 },
  { stars: 3, count: 114, percentage: 4 },
  { stars: 2, count: 28, percentage: 1 },
  { stars: 1, count: 21, percentage: 1 },
];

const statCards = [
  { value: "2,847", label: "Total Reviews", icon: Users, color: "#6B3A2A", bg: "#FEF3C7" },
  { value: "2,534", label: "Verified Purchases", icon: Award, color: "#16A34A", bg: "#F0FDF4" },
  { value: "89%", label: "Would Repurchase", icon: RefreshCw, color: "#7C3AED", bg: "#F5F3FF" },
  { value: "98%", label: "Satisfaction Score", icon: TrendingUp, color: "#0369A1", bg: "#EFF6FF" },
];

const sentimentTags = [
  { label: "Tastes Amazing", count: 1842, color: "#D97706" },
  { label: "Protein-Rich", count: 1204, color: "#16A34A" },
  { label: "Great Value", count: 987, color: "#7C3AED" },
  { label: "No Added Sugar", count: 876, color: "#0369A1" },
  { label: "Kid-Friendly", count: 654, color: "#DB2777" },
  { label: "Perfect Texture", count: 621, color: "#E8612C" },
  { label: "Fast Delivery", count: 512, color: "#374151" },
  { label: "Gym Essential", count: 489, color: "#B45309" },
];

const featuredQuotes = [
  {
    quote: "This is the only peanut butter that convinced me chocolate and health can coexist. I'm obsessed.",
    author: "Meera S.", location: "Delhi • 400g buyer", avatar: "MS", color: "#7C3AED",
  },
  {
    quote: "My nutritionist actually recommended switching to Maska. The macros are insane — 28g protein, zero junk.",
    author: "Arjun V.", location: "Bangalore • 1kg buyer", avatar: "AV", color: "#0369A1",
  },
  {
    quote: "We go through a 400g jar every 10 days in our house. My husband even puts it in his coffee. 10/10.",
    author: "Deepa R.", location: "Mumbai • Repeat Buyer", avatar: "DR", color: "#DB2777",
  },
];

function RatingBar({ stars, count, percentage, index }: { stars: number; count: number; percentage: number; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-center gap-3"
    >
      <div className="flex items-center gap-1 w-16 shrink-0">
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>{stars}</span>
        <Star size={12} fill="#F59E0B" stroke="#F59E0B" />
      </div>
      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: stars >= 4 ? "#F59E0B" : stars === 3 ? "#FB923C" : "#EF4444" }}
        />
      </div>
      <div className="w-20 text-right shrink-0">
        <span style={{ fontSize: "12px", color: "#6B7280" }}>
          {count.toLocaleString()} <span className="text-gray-400">({percentage}%)</span>
        </span>
      </div>
    </motion.div>
  );
}

export function RatingDashboard() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#EFF6FF] rounded-full px-4 py-2 mb-4">
            <BarChart3 size={14} className="text-[#0369A1]" />
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#1D4ED8", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Variation 2 — By The Numbers
            </span>
          </div>
          <h2 className="text-[#1C0A00]" style={{ fontSize: "36px", fontWeight: 800, lineHeight: 1.2 }}>
            What Our Community Says 📊
          </h2>
          <p className="mt-2 text-gray-500 max-w-xl mx-auto" style={{ fontSize: "15px" }}>
            Real data from real customers. No filters, no fabrications.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {statCards.map(({ value, label, icon: Icon, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 text-center shadow-sm border border-gray-50"
              style={{ backgroundColor: bg }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: color + "20" }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div className="text-[#1C0A00]" style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{value}</div>
              <div className="text-gray-500 mt-1" style={{ fontSize: "12px" }}>{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Rating breakdown + Featured quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Rating Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#FDF7EE] rounded-2xl p-8"
          >
            <div className="flex items-start gap-6 mb-8">
              <div className="text-center shrink-0">
                <div className="text-[#1C0A00]" style={{ fontSize: "64px", fontWeight: 900, lineHeight: 1 }}>4.8</div>
                <div className="flex items-center justify-center gap-0.5 mt-1">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} size={18} fill={i <= 4 ? "#F59E0B" : "none"} stroke="#F59E0B" />
                  ))}
                </div>
                <div className="text-gray-400 mt-1" style={{ fontSize: "11px" }}>out of 5</div>
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-[#1C0A00] mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Rating Breakdown</h3>
                {ratingBreakdown.map((item, i) => (
                  <RatingBar key={item.stars} {...item} index={i} />
                ))}
              </div>
            </div>

            {/* Sentiment Tags */}
            <div>
              <p className="text-[#374151] mb-3" style={{ fontSize: "13px", fontWeight: 600 }}>Top mentioned in reviews:</p>
              <div className="flex flex-wrap gap-2">
                {sentimentTags.map((tag) => (
                  <span
                    key={tag.label}
                    className="rounded-full px-3 py-1 flex items-center gap-1.5"
                    style={{
                      backgroundColor: tag.color + "15",
                      border: `1px solid ${tag.color}30`,
                      fontSize: "11px", fontWeight: 600, color: tag.color,
                    }}
                  >
                    {tag.label}
                    <span className="opacity-60" style={{ fontSize: "10px" }}>({tag.count.toLocaleString()})</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Featured Quotes */}
          <div className="space-y-4">
            <h3 className="text-[#1C0A00]" style={{ fontSize: "18px", fontWeight: 700 }}>Featured Customer Quotes</h3>
            {featuredQuotes.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-2 right-4 opacity-5">
                  <Quote size={60} style={{ color: q.color }} />
                </div>
                <Quote size={20} style={{ color: q.color }} className="mb-3 opacity-60" />
                <p className="text-[#374151] italic mb-4" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                  "{q.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: q.color, fontSize: "11px", fontWeight: 700 }}
                    >
                      {q.avatar}
                    </div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#1C0A00" }}>{q.author}</div>
                      <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{q.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-gray-300" style={{ fontSize: "12px" }}>
                    <ThumbsUp size={14} />
                    <span>Helpful</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { emoji: "🏆", title: "Product of the Year", sub: "HealthKart 2024" },
            { emoji: "🌿", title: "Certified Natural", sub: "FSSAI Approved" },
            { emoji: "💯", title: "No Artificial Additives", sub: "Lab Tested" },
            { emoji: "🔄", title: "30-Day Return Policy", sub: "No Questions Asked" },
          ].map((t) => (
            <div key={t.title} className="flex items-center gap-3 bg-[#FDF7EE] rounded-xl p-4">
              <span style={{ fontSize: "24px" }}>{t.emoji}</span>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#1C0A00" }}>{t.title}</div>
                <div style={{ fontSize: "10px", color: "#9CA3AF" }}>{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
