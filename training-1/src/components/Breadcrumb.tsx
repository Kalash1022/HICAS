export function Breadcrumb({ items }: { items: string[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item}-${index}`}>
          {index > 0 && <span className="breadcrumb__separator">›</span>}
          <span className={index === items.length - 1 ? "breadcrumb__current" : ""}>{item}</span>
        </span>
      ))}
    </nav>
  );
}
