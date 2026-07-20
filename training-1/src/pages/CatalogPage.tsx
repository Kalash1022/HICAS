import { useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { CartIcon, ChartIcon, ChevronDown, HeartIcon, MailIcon } from "../components/Icons";

type Product = {
  image: string;
  sku: string;
  name: string;
  oldPrice: string;
  price: string;
};

const products: Product[] = [
  {
    image: "/assets/catalog-creator-front.png",
    sku: "SKU D5515AI",
    name: "MSI CREATOR 17 A10SFS-240AU 17 UHD 4K HDR Thin Bezel Intel 10th Gen i7 10875H - RTX 2070 SUPER MAX Q - 16GB RAM - 1TB SSD NVME - Windows 10 PRO Laptop",
    oldPrice: "$499.00",
    price: "$499.00",
  },
  {
    image: "/assets/catalog-creator-back.png",
    sku: "SKU D5515AI",
    name: "MSI CREATOR 17 A10SFS-240AU 17 UHD 4K HDR Thin Bezel Intel 10th Gen i7 10875H - RTX 2070 SUPER MAX Q - 16GB RAM - 1TB SSD NVME - Windows 10 PRO Laptop",
    oldPrice: "$499.00",
    price: "$499.00",
  },
  {
    image: "/assets/catalog-creator-silver.png",
    sku: "SKU D5515AI",
    name: "MSI CREATOR 17 A10SFS-240AU 17 UHD 4K HDR Thin Bezel Intel 10th Gen i7 10875H - RTX 2070 SUPER MAX Q - 16GB RAM - 1TB SSD NVME - Windows 10 PRO Laptop",
    oldPrice: "$499.00",
    price: "$499.00",
  },
  {
    image: "/assets/catalog-gaming.png",
    sku: "SKU D5515AI",
    name: "MSI CREATOR 17 A10SFS-240AU 17 UHD 4K HDR Thin Bezel Intel 10th Gen i7 10875H - RTX 2070 SUPER MAX Q - 16GB RAM - 1TB SSD NVME - Windows 10 PRO Laptop",
    oldPrice: "$499.00",
    price: "$499.00",
  },
];

const priceFilters = [
  ["$0.00 - $1,000.00", "19"],
  ["$1,000.00 - $2,000.00", "21"],
  ["$2,000.00 - $3,000.00", "9"],
  ["$3,000.00 - $4,000.00", "6"],
  ["$4,000.00 - $5,000.00", "3"],
  ["$5,000.00 - $6,000.00", "1"],
  ["$6,000.00 - $7,000.00", "1"],
  ["$7,000.00 And Above", "1"],
];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="filter-group">
      <button className="filter-group__title" onClick={() => setOpen((value) => !value)}>
        <span>{title}</span><ChevronDown className={open ? "chevron chevron--open" : "chevron"} />
      </button>
      {open && children}
    </section>
  );
}

function FilterPanel() {
  return (
    <aside className="filters">
      <div className="filters__heading"><strong>Filters</strong><button className="outline-button outline-button--gray">Clear Filter</button></div>
      <FilterGroup title="Category">
        <div className="filter-options">
          <span>CUSTOM PCS <b>15</b></span>
          <span>MSI ALL-IN-ONE PCS <b>45</b></span>
          <span>HP/COMPAQ PCS <b>1</b></span>
        </div>
      </FilterGroup>
      <FilterGroup title="Price">
        <div className="filter-options">
          {priceFilters.map(([label, count]) => <span key={label}>{label}<b>{count}</b></span>)}
        </div>
      </FilterGroup>
      <FilterGroup title="Color">
        <div className="swatches"><button className="swatch swatch--black" aria-label="Black"/><button className="swatch swatch--red swatch--selected" aria-label="Red"/></div>
      </FilterGroup>
      <FilterGroup title="Filter Name">
        <button className="primary-button filters__apply">Apply Filters (2)</button>
      </FilterGroup>
    </aside>
  );
}

function Rating() {
  return <div className="rating"><span className="rating__stars">★★★★<span>★</span></span><span>Reviews (4)</span></div>;
}

function ProductCard({ product, featured }: { product: Product; featured?: boolean }) {
  return (
    <article className={featured ? "catalog-card catalog-card--featured" : "catalog-card"}>
      <div className="stock"><span>●</span> in stock</div>
      <div className="catalog-card__visual">
        <a href="/product/about"><img src={product.image} alt={product.name} /></a>
        <Rating />
      </div>
      <div className="catalog-card__main">
        <span className="sku">{product.sku}</span>
        <a href="/product/about" className="catalog-card__name">{product.name}</a>
        <div className="catalog-card__price"><s>{product.oldPrice}</s><strong>{product.price}</strong></div>
        <a className="outline-button add-cart" href="/cart"><CartIcon />Add To Cart</a>
      </div>
      <dl className="spec-mini">
        <div><dt>CPU</dt><dd>N/A</dd></div>
        <div><dt>Featured</dt><dd>N/A</dd></div>
        <div><dt>I/O Ports</dt><dd>N/A</dd></div>
      </dl>
      <div className="card-actions">
        <button aria-label="Email product"><MailIcon /></button>
        <button aria-label="Compare product"><ChartIcon /></button>
        <button aria-label="Add to wishlist"><HeartIcon /></button>
      </div>
    </article>
  );
}

export function CatalogPage() {
  const [filtersVisible, setFiltersVisible] = useState(false);
  return (
    <div className="page page--catalog">
      <Header />
      <main>
        <div className="shell catalog-shell">
          <img className="catalog-banner" src="/assets/catalog-banner.png" alt="ASUS TUF Gaming FX505" />
          <Breadcrumb items={["Home", "Laptops", "Everyday Use Notebooks", "MSI Prestige Series", "MSI WS Series"]} />
          <h1 className="catalog-title">MSI PS Series (20)</h1>
          <div className="catalog-layout">
            <div className={filtersVisible ? "catalog-sidebar catalog-sidebar--visible" : "catalog-sidebar"}>
              <FilterPanel />
            </div>
            <section className="catalog-results">
              <div className="catalog-toolbar">
                <span className="item-count">Items 1-35 of 61</span>
                <button className="mobile-filter-button" onClick={() => setFiltersVisible((value) => !value)}>Filters</button>
                <label>Sort By: <strong>Position</strong><ChevronDown /></label>
                <label>Show: <strong>35 per page</strong><ChevronDown /></label>
                <button className="view-toggle" aria-label="Grid view">▦</button>
                <button className="view-toggle view-toggle--active" aria-label="List view">☷</button>
              </div>
              <div className="filter-chips"><button>CUSTOM PCS <b>24</b> <span>×</span></button><button>HP/COMPAQ PCS <b>24</b> <span>×</span></button><button>Clear All</button></div>
              <div className="catalog-list">
                {products.map((product, index) => <ProductCard product={product} featured={index === 0} key={`${product.image}-${index}`} />)}
              </div>
              <nav className="pagination" aria-label="Pagination">
                <button>‹</button><button>1</button><button className="active">2</button><button>3</button><span>...</span><button>15</button><button>›</button>
              </nav>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
