import HeroSection from "@/components/home/hero/HeroSection";
import HomeAboutPreview from "@/components/home/HomeAboutPreview";
import HomeContactPreview from "@/components/home/HomeContactPreview";
import ProjectsSection from "@/components/projects/ProjectsSection";

export const metadata = {
  title: "Home",
  description:
    "Landing page for Sam Chen's portfolio, featuring highlighted projects, background, and contact information.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="wrap">
        <ProjectsSection compact />
        <HomeAboutPreview />
        <HomeContactPreview />
      </div>
    </>
  );
}
