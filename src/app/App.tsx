import { Navbar } from "./components/Navbar";
import { LiveProofBanner } from "./components/LiveProofBanner";
import { ProductHero } from "./components/ProductHero";
import { WallOfLove } from "./components/WallOfLove";
import { RatingDashboard } from "./components/RatingDashboard";
import { InstagramFeed } from "./components/InstagramFeed";
import { Footer } from "./components/Footer";

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="bg-[#FDF7EE] py-2 border-y border-[#E8D5B7]">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-[#9CA3AF]" style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          ✦ {label} ✦
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FDF7EE" }}>
      <Navbar />

      <LiveProofBanner />

      <ProductHero />

      <SectionDivider label="Customer Reviews & Social Proof — 4 Creative Variations" />

     
      <WallOfLove />

    
      <RatingDashboard />

      <InstagramFeed />


      {/* Footer */}
      <Footer />
    </div>
  );
}
