/** Hexagon mark used in the header and the favicon */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 28" width="26" height="28" fill="none" aria-hidden="true" className={className}>
      <path d="M13 1.5 24 7.75v12.5L13 26.5 2 20.25V7.75z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13 8v12M8 11v6M18 11v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
