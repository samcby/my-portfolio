import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="rule border-t bg-[var(--surface-bg)]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
        <Link href="/" aria-label="Sam Chen portfolio home" className="flex"><Logo /></Link>
        <p className="quiet text-[0.8125rem]">&copy; {new Date().getFullYear()} Sam Chen. All rights reserved.</p>
      </div>
    </footer>
  );
}
