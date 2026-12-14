import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="rule border-t">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-7">
        <Link href="/" aria-label="Sam Chen portfolio home" className="flex"><Logo /></Link>
        <p className="quiet text-sm">&copy; {new Date().getFullYear()} Sam Chen. All rights reserved.</p>
      </div>
    </footer>
  );
}
