import AboutSection from "@/components/about/AboutSection";
import PageContainer from "@/components/layout/PageContainer";

export const metadata = {
  title: "About",
  description:
    "Learn about Sam Chen's background, education, experience, and research focus in microelectronics and ECE.",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <AboutSection />
    </PageContainer>
  );
}
