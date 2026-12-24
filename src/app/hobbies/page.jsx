import PageContainer from "@/components/layout/PageContainer";
import PageTitle from "@/components/ui/PageTitle";
import Interest from "@/components/hobbies/Interest";
import { MapPinIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Hobbies",
  description:
    "A look at Sam Chen's interests beyond engineering, including music, videography, travel, games, movies, and volunteering.",
};

export default function HobbiesPage() {
  return (
    <PageContainer>
      <PageTitle title="Hobbies">
        <p className="quiet flex items-center gap-2 text-sm">
          <MapPinIcon className="size-[18px]" /> Los Angeles, California
        </p>
      </PageTitle>
      <Interest />
    </PageContainer>
  );
}
