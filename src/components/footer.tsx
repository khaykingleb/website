/**
 * Footer component.
 *
 * @returns The Footer component.
 */
export const Footer = () => {
  const startYear = 2024;
  const currentYear = new Date().getFullYear();
  const yearLabel =
    startYear === currentYear
      ? `${currentYear}`
      : `${startYear}–${currentYear}`;

  return (
    <footer
      className={`relative z-10 py-6 text-center text-xs text-base-content/40`}
    >
      <span>© {yearLabel}, Gleb Khaykin</span>
    </footer>
  );
};
