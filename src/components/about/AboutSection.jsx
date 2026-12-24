"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Education from "@/components/education/Education";
import TimelineDynamics from "@/components/experience/TimelineDynamics";
import AwardsSection from "./AwardsSection";

const tabs = [
  { id: "experience", title: "Experience", panel: TimelineDynamics },
  { id: "education", title: "Education", panel: Education },
  { id: "awards", title: "Awards", panel: AwardsSection },
];

export default function AboutSection() {
  const [tab, setTab] = useState("experience");

  function handleKeys(event, index) {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(tabs[next].id);
    document.getElementById(tabs[next].id + "-tab").focus();
  }

  return (
    <section id="about">
      <div className="grid items-start gap-6 md:grid-cols-[minmax(180px,25%)_1fr] md:gap-10 lg:gap-16">
        <Image
          src="/images/selfies.jpg"
          alt="Illustrated portrait of Sam Chen at UCLA"
          width={320}
          height={320}
          priority
          className="aspect-square w-32 rounded-xl object-cover md:w-full"
          sizes="(max-width: 767px) 128px, 296px"
        />
        <div className="muted max-w-[47rem] space-y-4 leading-7">
          <h1 className="page-heading pb-2 text-[var(--text-primary)]">About Me</h1>
          <p className="text-[1.0625rem] leading-relaxed text-[var(--text-primary)] sm:text-lg">
            I&apos;m <strong>Sam Chen</strong>, an IC design and computer architecture engineer
            pursuing an M.S. in Electrical and Computer Engineering at UCLA.
            I earned my B.E. in Microelectronics Science and Engineering and
            now live in Los Angeles after growing up in Guangzhou.
          </p>
          <p>
            My work spans analog and digital IC design, computer architecture, EDA,
            and hardware acceleration. I use Cadence Virtuoso, Genus, Innovus,
            Vivado, and gem5, along with Python, MATLAB, C++, SystemVerilog, and
            Verilog for research and implementation.
          </p>
          <p>
            I have conducted research with faculty at UCLA and SYSU and gained
            hands-on experience through internships at BTD and the Guangdong
            Greater Bay Area Institute of Integrated Circuit and System.
          </p>
          <p>
            Outside engineering, I enjoy playing piano, traveling, making photos
            and videos, watching movies, playing games, and volunteering with younger students.
          </p>
          <Link href="/hobbies" className="text-link">Explore my hobbies <ArrowRightIcon className="size-4" /></Link>
        </div>
      </div>
      <div role="tablist" aria-label="About Sam Chen" className="rule mt-[var(--section-space)] flex justify-between gap-3 border-b xs:justify-start xs:gap-10">
        {tabs.map(({ id, title }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={id + "-tab"}
            aria-controls={id + "-panel"}
            aria-selected={id === tab}
            tabIndex={id === tab ? 0 : -1}
            onKeyDown={(event) => handleKeys(event, index)}
            onClick={() => setTab(id)}
            className="tab-link sm:text-base"
          >
            {title}
          </button>
        ))}
      </div>
      {tabs.map(({ id, panel: Panel }) => (
        <div
          key={id}
          id={id + "-panel"}
          role="tabpanel"
          aria-labelledby={id + "-tab"}
          tabIndex={0}
          hidden={id !== tab}
          className="mt-[var(--block-gap)]"
        >
          {id === tab && <Panel />}
        </div>
      ))}
    </section>
  );
}
