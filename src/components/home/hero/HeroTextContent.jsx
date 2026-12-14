import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

export default function HeroTextContent() {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3">
        <span className="h-0.5 w-7 bg-current" />
        M.S. ECE at UCLA
      </p>
      <h1 className="mt-5 text-[clamp(3.2rem,6.6vw,6rem)] leading-[1.04] tracking-[-0.067em]">
        Sam Chen<span className="accent">.</span>
      </h1>
      <p className="wordmark mt-4 text-[clamp(1.23rem,2.05vw,1.8rem)] font-medium leading-tight tracking-[-0.035em]">
        IC Design &amp; Computer Architecture
      </p>
      <p className="muted mt-5 max-w-[31rem] text-base leading-[1.75] lg:text-lg">
        I design circuits and build hardware accelerators. My research spans
        processor architecture, electronic design automation, and chip design
        from RTL to tape-out.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
        <Link href="/projects" className="action max-sm:px-3 max-sm:text-sm">
          View projects <ArrowRightIcon className="size-[18px]" strokeWidth={2} />
        </Link>
        <a
          href="/Bingyu%20Chen-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View resume PDF (opens in a new tab)"
          className="action secondary max-sm:px-3 max-sm:text-sm"
        >
          Resume <ArrowUpRightIcon className="size-[17px]" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
