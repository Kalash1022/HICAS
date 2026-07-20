export function Icon({ name }: { name: "search" | "cart" | "user" | "menu" | "close" | "mail" }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    cart: <>
      <path d="M2.5 3.5h2.2l2.15 9.85A2.1 2.1 0 0 0 8.9 15h7.75a2.1 2.1 0 0 0 2.05-1.65L20.2 7H5.45"/>
      <path d="M7.35 17.25h10.4"/>
      <circle cx="9" cy="20" r="1.35" fill="currentColor" stroke="none"/>
      <circle cx="17" cy="20" r="1.35" fill="currentColor" stroke="none"/>
    </>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></>, menu: <path d="M3 6h18M3 12h18M3 18h18"/>, close: <path d="m5 5 14 14M19 5 5 19"/>, mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</g></svg>;
}
