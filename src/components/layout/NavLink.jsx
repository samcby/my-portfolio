import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, title, onClick }) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={pathname === href ? "page" : undefined}
      className="nav-link"
    >
      {title}
    </Link>
  );
}
