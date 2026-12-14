import Image from "next/image";
import { FaGraduationCap, FaTrophy } from "react-icons/fa";

const awards = [
  {
    title: "Second-class Scholarship for Academic Excellence",
    category: "Academic Excellence",
    icon: FaTrophy,
  },
  {
    title: "Outstanding Undergraduate Thesis",
    category: "School Level",
    icon: FaGraduationCap,
  },
];

export default function AwardsSection() {
  return (
    <section className="grid items-start gap-7 lg:grid-cols-[16rem_1fr] lg:gap-16">
      <div className="flex items-center gap-4 lg:flex-col lg:items-start">
        <Image src="/images/sysu.jpg" alt="Sun Yat-sen University emblem" width={74} height={74} className="size-[74px] rounded-full bg-white object-contain" />
        <div>
          <h3 className="text-xl">Sun Yat-sen University</h3>
          <p className="quiet mt-1 text-sm">Honors and awards</p>
        </div>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2">
        {awards.map(({ title, category, icon: Icon }) => (
          <li key={title} className="rule rounded-xl border p-6">
            <p className="eyebrow flex items-center gap-3">
              <Icon aria-hidden="true" className="size-5 shrink-0" /> {category}
            </p>
            <h4 className="mt-5 text-xl leading-snug">{title}</h4>
          </li>
        ))}
      </ul>
    </section>
  );
}
