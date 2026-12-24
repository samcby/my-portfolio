"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "./Logo";
import NavLink from "./NavLink";
import SocialLinks from "./SocialLinks";
import { useTheme } from "@/context/ThemeContext";

const links = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Projects", href: "/projects" },
  { title: "Hobbies", href: "/hobbies" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const navRef = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!navRef.current?.contains(event.target)) setOpen(false);
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    const screen = window.matchMedia("(min-width: 900px)");
    const close = () => setOpen(false);
    screen.addEventListener("change", close);
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      screen.removeEventListener("change", close);
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const navigation = links.map((link) => (
    <NavLink key={link.href} {...link} onClick={() => setOpen(false)} />
  ));
  const themeLabel = isDarkMode ? "Switch to light theme" : "Switch to dark theme";

  return (
    <nav ref={navRef} aria-label="Primary navigation" className="site-nav rule sticky top-0 z-40 border-b">
      <div className="wrap flex h-[var(--navbar-height)] items-center justify-between min-[900px]:grid min-[900px]:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Sam Chen portfolio home" className="flex justify-self-start" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <div className="hidden h-full gap-7 min-[900px]:flex lg:gap-10">
          {navigation}
        </div>
        <div className="flex items-center justify-self-end">
          <div className="hidden items-center min-[900px]:flex">
            <SocialLinks />
            <span className="mx-3 h-5 border-l rule" />
          </div>
          <button type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} className="icon-button bg-[var(--surface-bg)]">
            <SunIcon className="hidden size-[21px] dark:block" />
            <MoonIcon className="size-[21px] dark:hidden" />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="icon-button min-[900px]:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <XMarkIcon className="size-6" /> : <Bars3Icon className="size-6" />}
          </button>
        </div>
      </div>
      <div
        id="mobile-navigation"
        hidden={!open}
        className="rule absolute inset-x-0 top-full max-h-[calc(100dvh-var(--navbar-height))] overflow-y-auto border-y bg-[var(--page-bg)] shadow-md min-[900px]:hidden"
      >
        <div className="wrap py-3">
          {navigation}
          <div className="rule mt-3 flex border-t pt-3"><SocialLinks /></div>
        </div>
      </div>
    </nav>
  );
}
