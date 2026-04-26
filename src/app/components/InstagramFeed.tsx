import { motion } from "motion/react";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Star,
  BadgeCheck,
  Send,
  Instagram,
} from "lucide-react";
import { ImageWithFallback } from "./imagesF/ImageWithFallback";

const posts = [
  {
    id: 1,
    user: "priya.eats",
    name: "Priya Mehta",
    avatar: "PM",
    avatarColor: "#7C3AED",
    image:
      "https://images.unsplash.com/photo-1515013577215-7e2358592ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVhdGluZyUyMHBlYW51dCUyMGJ1dHRlciUyMHRvYXN0JTIwYnJlYWtmYXN0fGVufDF8fHx8MTc3NzE4NDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    caption:
      "Morning toast game is STRONG with @maskabutters Chocolate Salvation 🍫🥜 No sugar, all flavour. This is literally my breakfast every single day now.",
    hashtags: "#MaskaMoments #ChocolateSalvation #HealthyBreakfast",
    likes: 2847,
    comments: 142,
    time: "2 hours ago",
    rating: 5,
    verified: true,
    productTag: "Maska PB – Chocolate Salvation",
  },
  {
    id: 2,
    user: "fitlife.rohit",
    name: "Rohit Kumar",
    avatar: "RK",
    avatarColor: "#0369A1",
    image:
      "https://images.unsplash.com/photo-1646495003597-0234b81db84c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3b3JraW5nJTIwb3V0JTIwbXVzY2xlcyUyMGZpdG5lc3MlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzc3MTg0MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    caption:
      "6 months of Maska and my protein macros have never been better 💪 28g protein per 100g — that's not a supplement, that's a PB! 🚀",
    hashtags: "#MaskaMoments #Gains #ProteinDiet #GymLife",
    likes: 1923,
    comments: 98,
    time: "5 hours ago",
    rating: 5,
    verified: true,
    productTag: "Maska PB – 1kg",
  },
  {
    id: 3,
    user: "aakanksha.bowls",
    name: "Aakanksha Singh",
    avatar: "AS",
    avatarColor: "#B45309",
    image:
      "https://images.unsplash.com/photo-1623064260120-f35de45abfbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBwcm90ZWluJTIwc21vb3RoaWUlMjJib3dsJTIwaGVhbHRoeXxlbnwxfHx8fDE3NzcxODQwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption:
      "This smoothie bowl has changed my mornings forever 🌟 The secret ingredient? @maskabutters Chocolate Salvation. 2 tbsp and it becomes absolutely dreamy.",
    hashtags: "#MaskaMoments #SmoothieBowl #HealthyLiving",
    likes: 3541,
    comments: 213,
    time: "1 day ago",
    rating: 5,
    verified: false,
    productTag: "Maska PB – 400g",
  },
];

const sampleComments = [
  { user: "nikhil_09", text: "Where do I get this?? 😍", likes: 12 },
  {
    user: "health_queen_22",
    text: "The chocolate flavour is so real!! Not artificial at all",
    likes: 8,
  },
  {
    user: "maskabutters",
    text: "Thank you so much! 💛 Link in bio to order!",
    likes: 34,
    isBrand: true,
  },
];

function PostCard({ post, index }: { post: (typeof posts)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white border-2 border-[#D97706]"
            style={{
              backgroundColor: post.avatarColor,
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            {post.avatar}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span
                style={{ fontSize: "13px", fontWeight: 700, color: "#1C0A00" }}
              >
                @{post.user}
              </span>
              {post.verified && (
                <BadgeCheck
                  size={14}
                  className="text-[#3B82F6]"
                  fill="#3B82F6"
                  color="white"
                />
              )}
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={10}
                  fill={i <= post.rating ? "#F59E0B" : "none"}
                  stroke="#F59E0B"
                />
              ))}
              <span style={{ fontSize: "10px", color: "#9CA3AF" }}>
                {" "}
                · {post.time}
              </span>
            </div>
          </div>
        </div>
        <span
          className="text-gray-300"
          style={{ fontSize: "20px", lineHeight: 1 }}
        >
          ···
        </span>
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <ImageWithFallback
          src={post.image}
          alt={post.user}
          className="w-full h-full object-cover"
        />
        {/* Product tag */}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-2 shadow-sm">
          <div className="w-5 h-5 rounded bg-[#6B3A2A] flex items-center justify-center">
            <span style={{ fontSize: "10px" }}>🥜</span>
          </div>
          <span style={{ fontSize: "10px", fontWeight: 600, color: "#374151" }}>
            {post.productTag}
          </span>
        </div>
      </div>

      {/* Actions — static icons */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Heart size={22} className="text-gray-700" />
          <MessageCircle size={22} className="text-gray-700" />
          <Send size={20} className="text-gray-700" />
        </div>
        <Bookmark size={22} className="text-gray-700" />
      </div>

      {/* Likes */}
      <div className="px-4">
        <span style={{ fontSize: "13px", fontWeight: 700, color: "#1C0A00" }}>
          {post.likes.toLocaleString()} likes
        </span>
      </div>

      {/* Caption */}
      <div className="px-4 pt-1.5 pb-2">
        <span style={{ fontSize: "13px", fontWeight: 700, color: "#1C0A00" }}>
          @{post.user}{" "}
        </span>
        <span style={{ fontSize: "13px", color: "#374151" }}>
          {post.caption}
        </span>
        <br />
        <span style={{ fontSize: "12px", color: "#60A5FA" }}>
          {post.hashtags}
        </span>
      </div>

      {/* Comments preview count */}
      <div className="px-4 pb-2">
        <span className="text-gray-400" style={{ fontSize: "12px" }}>
          View all {post.comments} comments
        </span>
      </div>

      {/* Static comment thread */}
      <div className="px-4 pb-4 space-y-2 border-t border-gray-50 pt-3">
        {sampleComments.map((c, i) => (
          <div key={i} className="flex items-start gap-2">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0"
              style={{
                backgroundColor: c.isBrand ? "#D97706" : "#9CA3AF",
                fontSize: "8px",
                fontWeight: 700,
              }}
            >
              {c.user.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1">
              <span
                style={{ fontSize: "12px", fontWeight: 700, color: "#1C0A00" }}
              >
                {c.isBrand ? "✨ " : ""}
                {c.user}{" "}
              </span>
              <span style={{ fontSize: "12px", color: "#374151" }}>
                {c.text}
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <Heart size={10} className="text-gray-300" />
              <span style={{ fontSize: "9px", color: "#9CA3AF" }}>
                {c.likes}
              </span>
            </div>
          </div>
        ))}

        {/* Static comment input */}
        <div className="flex items-center gap-2 mt-3 border-t border-gray-50 pt-2">
          <div className="w-6 h-6 rounded-full bg-[#D97706] flex items-center justify-center">
            <span style={{ fontSize: "8px", fontWeight: 700, color: "white" }}>
              ME
            </span>
          </div>
          <span className="flex-1 text-gray-300" style={{ fontSize: "12px" }}>
            Add a comment...
          </span>
          <span
            className="text-[#D97706]"
            style={{ fontSize: "12px", fontWeight: 600 }}
          >
            Post
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function InstagramFeed() {
  return (
    <section className="py-16 bg-gradient-to-b from-[#FFF8F0] to-[#FDF7EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
            style={{
              background: "linear-gradient(135deg, #F97316, #DB2777, #7C3AED)",
            }}
          >
            <Instagram size={14} className="text-white" />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "white",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Variation 3 — #MaskaMoments
            </span>
          </div>
          <h2
            className="text-[#1C0A00]"
            style={{ fontSize: "36px", fontWeight: 800, lineHeight: 1.2 }}
          >
            Tag Us & Join the Movement 📸
          </h2>
          <p
            className="mt-2 text-gray-500 max-w-xl mx-auto"
            style={{ fontSize: "15px" }}
          >
            Thousands of Maska fans are sharing their moments. Use{" "}
            <strong className="text-[#D97706]">#MaskaMoments</strong> to be
            featured!
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <PostCard key={post.id} post={post} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <div
            className="inline-flex items-center gap-3 text-white rounded-2xl px-8 py-4"
            style={{ background: "linear-gradient(135deg, #F97316, #DB2777)" }}
          >
            <Instagram size={20} />
            <span style={{ fontWeight: 700, fontSize: "15px" }}>
              Follow @maskabutters on Instagram
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
