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
    <section aria-labelledby="awards-institution" className="mx-auto w-full max-w-3xl">
      <div className="mb-6 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-2">
          <Image src="/images/sysu.jpg" alt="Sun Yat-sen University emblem" width={72} height={72} className="h-[72px] w-[72px] object-contain" />
        </div>
        <div>
          <h3 id="awards-institution" className="text-xl font-semibold text-[var(--text-primary)]">Sun Yat-sen University</h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Honors and awards</p>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {awards.map(({ title, category, icon: Icon }) => (
          <li key={title} className="relative overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--page-bg)] p-5 sm:p-6">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#268bd2]" />
            <div className="mb-5 flex items-center justify-between gap-3">
              <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-[#268bd2]" />
              <span className="rounded-full bg-[#268bd2]/10 px-3 py-1 text-xs font-medium text-[var(--text-primary)]">{category}</span>
            </div>
            <h4 className="text-lg font-semibold leading-7 text-[var(--text-primary)]">{title}</h4>
          </li>
        ))}
      </ul>
    </section>
  );
}
