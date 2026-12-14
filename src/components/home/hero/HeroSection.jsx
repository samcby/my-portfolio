import HeroModel from "./HeroModel";
import ChipIllustration from "./ChipIllustration";
import HeroTextContent from "./HeroTextContent";

export default function HeroSection() {
  return (
    <section className="rule border-b bg-gradient-to-r from-[var(--page-bg)] to-[var(--surface-bg)]">
      <div className="wrap grid items-center gap-5 pb-6 pt-12 sm:grid-cols-[1.05fr_1fr] sm:gap-2 sm:py-10 lg:py-11">
        <HeroTextContent />
        <HeroModel illustration={<ChipIllustration />} />
      </div>
    </section>
  );
}
