import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const focusAreas = [
  {
    label: "Current",
    title: "MNIST CNN NPU tape-out",
    detail: "RTL-to-GDS implementation and verification in a TSMC 180 nm flow.",
  },
  {
    label: "Architecture",
    title: "Processors and accelerators",
    detail: "Out-of-order CPUs, gem5 studies, cache policies, and near-data processing.",
  },
  {
    label: "Research",
    title: "EDA and intelligent hardware",
    detail: "Machine learning for circuit design, verification, and hardware acceleration.",
  },
];

export default function HomeAboutPreview() {
  return (
    <section className="rule grid gap-10 border-t py-[var(--section-space)] md:grid-cols-2 lg:gap-20">
      <div>
        <p className="eyebrow mb-4">About me</p>
        <h2 className="section-title max-w-[23ch]">Building efficient computing systems from circuits to architecture.</h2>
        <p className="muted mt-5 leading-7">
          I&apos;m an IC designer, researcher, and hardware enthusiast pursuing
          an M.S. in Electrical and Computer Engineering at UCLA. I study how
          implementation choices affect system performance through FPGA
          prototypes, gem5 simulations, and chip tape-out.
        </p>
        <Link className="text-link mt-6" href="/about">
          Full background <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <dl className="divide-y divide-[var(--surface-border)]">
        {focusAreas.map((area) => (
          <div key={area.title} className="grid gap-2 py-6 first:pt-0 last:pb-0 lg:grid-cols-[8rem_1fr]">
            <dt className="eyebrow pt-1 text-[0.6875rem]">{area.label}</dt>
            <dd>
              <h3 className="text-lg">{area.title}</h3>
              <p className="muted mt-2 text-sm leading-6">{area.detail}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
