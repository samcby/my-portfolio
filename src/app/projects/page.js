import ProjectsSection from "@/components/projects/ProjectsSection";
import PageContainer from "@/components/layout/PageContainer";

export const metadata = {
  title: "Projects",
  description:
    "Explore Sam Chen's projects across IC design, EDA, embedded systems, and computer architecture.",
};

export default function ProjectPage() {
  return (
    <PageContainer>
      <ProjectsSection />
    </PageContainer>
  );
}
