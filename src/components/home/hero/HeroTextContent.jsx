import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

export default function HeroTextContent() {
  return (
    <div className="hero-intro relative z-10">
      <p className="eyebrow flex items-center gap-3">
        <span className="h-0.5 w-8 bg-current" />
        M.S. ECE at UCLA
      </p>
      <h1 className="mt-7 text-[clamp(3.75rem,10vw,7.25rem)] leading-[0.98] tracking-[-0.025em] md:text-[clamp(4rem,8vw,6.75rem)]">
        Sam Chen<span className="accent">.</span>
      </h1>
      <p className="mt-1 text-[clamp(1.125rem,1.95vw,1.625rem)] font-bold leading-snug tracking-[-0.035em]">
        IC Design &amp; Computer Architecture
      </p>
      <p className="muted mt-5 max-w-[32rem] leading-7 lg:text-[1.0625rem] lg:leading-[1.8]">
        I design circuits and build hardware accelerators. My research spans
        processor architecture, electronic design automation, and chip design
        from RTL to tape-out.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
        <Link href="/projects" className="action max-sm:gap-2 max-sm:px-3 max-sm:text-sm">
          View projects <ArrowRightIcon className="size-[18px]" strokeWidth={2} />
        </Link>
        <a
          href="/Bingyu%20Chen-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View resume PDF (opens in a new tab)"
          className="action secondary max-sm:gap-2 max-sm:px-3 max-sm:text-sm"
        >
          Resume <ArrowUpRightIcon className="size-[17px]" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
