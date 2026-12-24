import EmailSection from "@/components/contact/EmailSection";
import PageContainer from "@/components/layout/PageContainer";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Sam Chen for research, internship, and engineering collaboration opportunities.",
};

export default function ContactPage() {
  return (
    <PageContainer>
      <EmailSection />
    </PageContainer>
  );
}
