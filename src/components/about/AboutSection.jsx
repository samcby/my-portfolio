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
      <div className="grid items-start gap-7 md:grid-cols-[minmax(180px,27%)_1fr] lg:gap-14">
        <Image
          src="/images/selfies.jpg"
          alt="Illustrated portrait of Sam Chen at UCLA"
          width={320}
          height={320}
          priority
          className="aspect-square w-40 rounded-xl object-cover md:w-full"
          sizes="(max-width: 767px) 160px, 320px"
        />
        <div className="muted max-w-[47rem] space-y-4 leading-[1.8]">
          <p className="text-[1.1rem] leading-relaxed text-[var(--text-primary)] sm:text-xl">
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
      <div role="tablist" aria-label="About Sam Chen" className="rule mt-10 flex gap-5 border-b sm:mt-14 sm:gap-10">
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
            className="muted -mb-px border-b-2 border-transparent py-3 text-sm font-bold hover:text-[var(--accent)] aria-selected:border-[var(--accent)] aria-selected:text-[var(--accent)] sm:text-base"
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
          className="mt-9 sm:mt-12"
        >
          {id === tab && <Panel />}
        </div>
      ))}
    </section>
  );
}
