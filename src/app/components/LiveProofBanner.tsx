import { motion } from "motion/react";
import { Eye, TrendingUp } from "lucide-react";

export function LiveProofBanner() {
  return (
    <div className="bg-[#1C0A00] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-2.5 gap-4 flex-wrap">
        {/* Live indicator + message */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className="w-2 h-2 rounded-full bg-[#EF4444] inline-block"
                style={{ animation: "livepulse 1.5s infinite", boxShadow: "0 0 6px #EF4444" }}
              />
              <span className="text-white/60 uppercase tracking-widest" style={{ fontSize: "10px", fontWeight: 700 }}>
                LIVE
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <Eye size={14} style={{ color: "#EF4444" }} />
              <span style={{ fontSize: "12px", fontWeight: 500, color: "rgba(255,255,255,0.85)" }}>
                <span style={{ color: "#EF4444", fontWeight: 700 }}>127</span> people are viewing this right now
              </span>
            </motion.div>

            <span className="hidden sm:block h-4 w-px bg-white/20" />

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="hidden sm:flex items-center gap-2"
            >
              <TrendingUp size={14} style={{ color: "#16A34A" }} />
              <span style={{ fontSize: "12px", fontWeight: 500, color: "rgba(255,255,255,0.85)" }}>
                <span style={{ color: "#16A34A", fontWeight: 700 }}>341</span> orders placed today
              </span>
            </motion.div>
          </div>

          {/* Right side badges */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-white/5 rounded-full px-3 py-1">
              <span style={{ fontSize: "11px" }}>🚚</span>
              <span className="text-white/70" style={{ fontSize: "11px" }}>Free shipping ₹499+</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 rounded-full px-3 py-1">
              <span style={{ fontSize: "11px" }}>🔒</span>
              <span className="text-white/70" style={{ fontSize: "11px" }}>Secure checkout</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#D97706]/20 rounded-full px-3 py-1">
              <span style={{ fontSize: "11px" }}>⚡</span>
              <span className="text-[#D97706]" style={{ fontSize: "11px", fontWeight: 600 }}>Same day dispatch</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes livepulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}
