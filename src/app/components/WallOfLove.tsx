import { motion } from "motion/react";
import { Star, BadgeCheck, Heart } from "lucide-react";
import { ImageWithFallback } from "./imagesF/ImageWithFallback";

const reviews = [
  {
    id: 1,
    name: "Priya M.",
    location: "Mumbai",
    rating: 5,
    title: "Absolute chocolate heaven! 🍫",
    comment:
      "I've tried every peanut butter brand out there, and Maska's Chocolate Salvation is hands-down the best. It's rich, creamy, and the chocolate flavor is not overpowering. My kids love it on toast!",
    image:
      "https://images.unsplash.com/photo-1515013577215-7e2358592ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVhdGluZyUyMHBlYW51dCUyMGJ1dHRlciUyMHRvYXN0JTIwYnJlYWtmYXN0fGVufDF8fHx8MTc3NzE4NDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "PM",
    avatarColor: "#7C3AED",
    likes: 142,
    verified: true,
    daysAgo: 2,
    tag: "Repeat Buyer 🔁",
    size: "tall",
  },
  {
    id: 2,
    name: "Rohit K.",
    location: "Bangalore",
    rating: 5,
    title: "My gym partner swears by this",
    comment:
      "The protein content is legit. 28g per 100g is unreal for a natural PB. No weird aftertaste, no oil separation. Been using it for 6 months.",
    image:
      "https://images.unsplash.com/photo-1646495003597-0234b81db84c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3b3JraW5nJTIwb3V0JTIwbXVzY2xlcyUyMGZpdG5lc3MlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzc3MTg0MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "RK",
    avatarColor: "#0369A1",
    likes: 89,
    verified: true,
    daysAgo: 5,
    tag: "Fitness Enthusiast 💪",
    size: "short",
  },
  {
    id: 3,
    name: "Aakanksha S.",
    location: "Delhi",
    rating: 5,
    title: "Smoothie bowl perfection!",
    comment:
      "I make smoothie bowls every morning and this chocolate PB takes them to another level. It blends beautifully and adds the perfect richness.",
    image:
      "https://images.unsplash.com/photo-1623064260120-f35de45abfbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBwcm90ZWluJTIwc21vb3RoaWUlMjJib3dsJTIwaGVhbHRoeXxlbnwxfHx8fDE3NzcxODQwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "AS",
    avatarColor: "#B45309",
    likes: 213,
    verified: true,
    daysAgo: 1,
    tag: "Food Blogger 📸",
    size: "medium",
  },
  {
    id: 4,
    name: "Sneha R.",
    location: "Hyderabad",
    rating: 4,
    title: "Loved it, will order again",
    comment:
      "Perfect balance of chocolate and peanut. Great for baking protein cookies too. Slightly expensive but totally worth it.",
    image:
      "https://images.unsplash.com/photo-1734764627104-6ad22c48af6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNtaWxpbmclMjBoZWFsdGh5JTIwZm9vZHxlbnwxfHx8fDE3NzcxODQwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "SR",
    avatarColor: "#16A34A",
    likes: 67,
    verified: true,
    daysAgo: 8,
    tag: "Home Baker 🍪",
    size: "short",
  },
  {
    id: 5,
    name: "Vikram D.",
    location: "Pune",
    rating: 5,
    title: "The only PB I'll ever buy 🙌",
    comment:
      "Switched from another brand 8 months ago and never looked back. The texture is perfect — not too thick, not runny. No sugar, no additives. Just pure chocolatey goodness. We buy the 1kg jar now!",
    image:
      "https://images.unsplash.com/photo-1744551472743-efc22070ec1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwcGVyc29uJTIwcHJvdGVpbiUyMHNoYWtlfGVufDF8fHx8MTc3NzE4NDA3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "VD",
    avatarColor: "#E8612C",
    likes: 304,
    verified: true,
    daysAgo: 3,
    tag: "Loyal Customer ⭐",
    size: "tall",
  },
  {
    id: 6,
    name: "Kavya P.",
    location: "Chennai",
    rating: 5,
    title: "Finally a guilt-free indulgence",
    comment:
      "Zero added sugar but tastes like a dessert. This is genuinely magical. I eat it by the spoon straight from the jar 😄",
    image:
      "https://images.unsplash.com/photo-1740362381413-21a42bc17283?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwZm9vZCUyMHJldmlldyUyMHNlbGZpZXxlbnwxfHx8fDE3NzcxODQwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    avatar: "KP",
    avatarColor: "#DB2777",
    likes: 178,
    verified: true,
    daysAgo: 0,
    tag: "Just Reviewed 🆕",
    size: "medium",
  },
];

function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group break-inside-avoid mb-5"
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{
          height:
            review.size === "tall"
              ? "240px"
              : review.size === "medium"
                ? "180px"
                : "140px",
        }}
      >
        <ImageWithFallback
          src={review.image}
          alt={review.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span
            className="bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1"
            style={{ fontSize: "10px", fontWeight: 700, color: "#374151" }}
          >
            {review.tag}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-1">
          <Heart size={11} className="text-red-400" fill="#F87171" />
          <span
            className="text-white"
            style={{ fontSize: "11px", fontWeight: 600 }}
          >
            {review.likes}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0"
              style={{
                backgroundColor: review.avatarColor,
                fontSize: "9px",
                fontWeight: 700,
              }}
            >
              {review.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#1C0A00",
                  }}
                >
                  {review.name}
                </span>
                {review.verified && (
                  <BadgeCheck
                    size={12}
                    className="text-[#3B82F6]"
                    fill="#3B82F6"
                    color="white"
                  />
                )}
              </div>
              <span style={{ fontSize: "10px", color: "#9CA3AF" }}>
                {review.location}
              </span>
            </div>
          </div>
          <span style={{ fontSize: "10px", color: "#9CA3AF" }}>
            {review.daysAgo === 0 ? "Today" : `${review.daysAgo}d ago`}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={12}
              fill={i <= review.rating ? "#F59E0B" : "none"}
              stroke="#F59E0B"
              strokeWidth={1.5}
            />
          ))}
        </div>

        <p
          className="mt-2 text-[#1C0A00]"
          style={{ fontSize: "13px", fontWeight: 600, lineHeight: 1.4 }}
        >
          {review.title}
        </p>
        <p
          className="mt-1 text-gray-500"
          style={{ fontSize: "12px", lineHeight: 1.5 }}
        >
          {review.comment}
        </p>
      </div>
    </motion.div>
  );
}

export function WallOfLove() {
  return (
    <section className="py-16 bg-[#FDF7EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#FEF3C7] rounded-full px-4 py-2 mb-4">
            <Heart size={14} className="text-[#E8612C]" fill="#E8612C" />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#92400E",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Variation 1 — Wall of Love
            </span>
          </div>
          <h2
            className="text-[#1C0A00]"
            style={{ fontSize: "36px", fontWeight: 800, lineHeight: 1.2 }}
          >
            Real People. Real Results. ❤️
          </h2>
          <p
            className="mt-2 text-gray-500 max-w-xl mx-auto"
            style={{ fontSize: "15px" }}
          >
            Over <strong className="text-[#D97706]">2,847</strong> verified
            customers can't stop raving about Chocolate Salvation.
          </p>
        </div>

        {/* Summary strip */}
        <div className="grid grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
          {[
            { value: "4.8", label: "Average Rating", emoji: "⭐" },
            { value: "2,847", label: "Total Reviews", emoji: "💬" },
            { value: "89%", label: "Would Buy Again", emoji: "🔁" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-xl p-4 text-center shadow-sm"
            >
              <div style={{ fontSize: "22px" }}>{s.emoji}</div>
              <div
                className="text-[#1C0A00]"
                style={{ fontSize: "22px", fontWeight: 800 }}
              >
                {s.value}
              </div>
              <div className="text-gray-400" style={{ fontSize: "11px" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>

        {/* Load more — static */}
        <div className="text-center mt-8">
          <div
            className="inline-flex items-center gap-2 bg-white border-2 border-[#D97706] text-[#D97706] rounded-full px-8 py-3 cursor-default"
            style={{ fontWeight: 700, fontSize: "14px" }}
          >
            Load More Reviews
          </div>
        </div>
      </div>
    </section>
  );
}
