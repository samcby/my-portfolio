import Link from "next/link";
import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { CONTACT_EMAIL } from "@/data/contact";

export default function HomeContactPreview() {
  return (
    <section className="rule flex flex-col justify-between gap-8 border-t py-[var(--section-space)] md:flex-row md:items-center">
      <div className="max-w-xl">
        <p className="eyebrow mb-4">Contact me</p>
        <h2 className="section-title">Have an interesting hardware problem?</h2>
        <p className="muted mt-4 leading-7">
          I&apos;m happy to discuss research collaborations and engineering internships
          in IC design, computer architecture, EDA, and hardware acceleration.
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-start gap-5 md:items-end">
        <Link href="/contact" className="action">
          Send a message <ArrowRightIcon className="size-4" />
        </Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
          <EnvelopeIcon className="size-5" /> {CONTACT_EMAIL}
        </a>
      </div>
    </section>
  );
}
