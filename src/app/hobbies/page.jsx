import Interest from "@/components/hobbies/Interest";
import { MapPinIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Hobbies",
  description:
    "A look at Sam Chen's interests beyond engineering, including music, videography, travel, games, movies, and volunteering.",
};

export default function HobbiesPage() {
  return (
    <div className="wrap py-9 sm:py-12 lg:py-14">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3 sm:mb-9">
        <div>
          <h1 className="page-heading">Hobbies</h1>
          <p className="muted mt-3 sm:text-lg">A few things I make time for outside the lab.</p>
        </div>
        <p className="quiet flex items-center gap-2 text-sm sm:pb-1">
          <MapPinIcon className="size-[18px]" /> Los Angeles, California
        </p>
      </header>
      <Interest />
    </div>
  );
}
