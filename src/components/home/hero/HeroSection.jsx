import HeroModel from "./HeroModel";
import ChipIllustration from "./ChipIllustration";
import HeroTextContent from "./HeroTextContent";

export default function HeroSection() {
  return (
    <section className="hero rule overflow-hidden border-b">
      <div className="wrap grid items-center gap-5 pb-8 pt-12 md:grid-cols-[1.04fr_1fr] md:gap-4 md:py-10 lg:py-12">
        <HeroTextContent />
        <HeroModel illustration={<ChipIllustration />} />
      </div>
    </section>
  );
}
