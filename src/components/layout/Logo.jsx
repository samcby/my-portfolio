const Logo = ({ isFooter = false }) => (
  <span
    aria-hidden="true"
    className={`inline-flex items-center gap-2.5 text-[var(--text-primary)] ${
      isFooter ? "py-2" : "h-16 md:h-20"
    }`}
  >
    <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0 text-[#268bd2]" focusable="false">
      <rect x="9" y="9" width="22" height="22" rx="6" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 3v6m10-6v6M15 31v6m10-6v6M3 15h6m-6 10h6m22-10h6m-6 10h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25 15h-7a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
    <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-[-0.06em] md:text-3xl">
      Sam<span className="text-[#2aa198]">.</span>
    </span>
  </span>
);

export default Logo;
