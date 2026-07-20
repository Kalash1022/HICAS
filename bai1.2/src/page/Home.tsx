import { useState } from "react";
import { products, type ProductData } from "../data/products";

const categories = ["♧ Clothing & Shoes", "▥ Entertainment", "♫ Music", "⚒ Sport & Lifestyle", "➶ Pets", "⚔ Kitchen Accessories", "♜ Travel Equipment", "♨ Growing & Garden", "ϟ Electrical Tools", "♞ Mother Care", "♻ Toys & Entertainment", "⌘ Vintage"];

function ShopkaHeader() {
  return <><header><div className="brand"><b>S</b><span>Shopka</span></div><nav>Sell on Shopka　 Register</nav><div className="search">⌕　 useless items on white background <i>×</i></div><a>Consumer Electronics</a><button>Sign in</button><button>My cart<sup>5</sup></button><div className="avatar">👨🏻</div></header><div className="categories">{categories.map((category, index) => <div className={index === 0 ? "active" : ""} key={category}>{category}</div>)}</div></>;
}

function Filter({ title, items }: { title: string; items: string[] }) {
  const [open, setOpen] = useState(true);
  return <section className="filter"><button type="button" className="filter-heading" aria-expanded={open} onClick={() => setOpen(value => !value)}><b>{title}</b><span className={`chevron ${open ? "up" : "down"}`}/></button>{open && items.map(item => <label key={item}><input type="checkbox"/> {item}</label>)}</section>;
}

function ShopkaSidebar() {
  const filters = ["Recommended", "Recently Added", "Expiring Soon", "Most Rated", "Price: Low → High", "Price: High → Low"];
  const years = ["1954", "1955", "1956", "1957", "1958", "1959", "1960", "1961", "1962-2020"];
  const [electronicsOpen, setElectronicsOpen] = useState(true);
  const [phonesOpen, setPhonesOpen] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [collapsedOpen, setCollapsedOpen] = useState(false);
  return <aside><button type="button" className="depart">≡　 Departments</button><div className="tree"><button type="button" className="tree-row root-row"><span className="side-arrow">▶</span><span>All Categories<small>Ecommerce patterns</small></span></button><button type="button" className="tree-row" aria-expanded={electronicsOpen} onClick={() => setElectronicsOpen(value => !value)}><span className={`chevron ${electronicsOpen ? "up" : "down"}`}/><span>Electronics</span></button>{electronicsOpen && <><button type="button" className="tree-row phone-row" aria-expanded={phonesOpen} onClick={() => setPhonesOpen(value => !value)}><span className={`chevron ${phonesOpen ? "up" : "down"}`}/><span>Cell Phones & Smartphones</span></button>{phonesOpen && <div className="phone-links"><button type="button">Cell Phone Accessories</button><button type="button">Cell Phone Gadgets</button><button type="button">Applications</button><button type="button">Smart Watches</button>{showMore && <><button type="button">Phone Cases</button><button type="button">Screen Protectors</button></>}<button type="button" className="tree-dropdown" aria-expanded={showMore} onClick={() => setShowMore(value => !value)}>{showMore ? "Show Less" : "Show More"}<span className={`chevron ${showMore ? "up" : "down"}`}/></button></div>}</>}<button type="button" className="tree-row"><span className="side-arrow">▶</span><span>Business & Industrial</span></button><button type="button" className="tree-row"><span className="side-arrow">▶</span><span>Computers<small>Tablets & Networking</small></span></button><button type="button" className="tree-row"><span className="side-arrow">▶</span><span>Consumer Electronics</span></button><button type="button" className="tree-row"><span className="side-arrow">▶</span><span>Home & Garden</span></button><button type="button" className="tree-row"><span className="side-arrow">▶</span><span>Collectibles</span></button><button type="button" className="expand-button">Expand</button></div><button type="button" className="collapse" aria-expanded={collapsedOpen} onClick={() => setCollapsedOpen(value => !value)}>Collapsed filters<span className={`chevron ${collapsedOpen ? "up" : "down"}`}/></button><Filter title="Expanded Filters" items={filters}/><Filter title="Year of manufacturing" items={years}/></aside>;
}

function ShopkaToolbar() {
  const [openedDropdown, setOpenedDropdown] = useState<string | null>(null);
  const [saleMode, setSaleMode] = useState("Auction");
  const [viewMode, setViewMode] = useState("grid");
  const toggleDropdown = (name: string) => setOpenedDropdown(current => current === name ? null : name);
  return <><div className="toolbar"><div><label>SORT BY</label><button type="button" className="select-control" aria-expanded={openedDropdown === "sort"} onClick={() => toggleDropdown("sort")}>Useless first<span className={`chevron ${openedDropdown === "sort" ? "up" : "down"}`}/></button><button type="button" className="select-control" aria-expanded={openedDropdown === "condition"} onClick={() => toggleDropdown("condition")}>Condition<span className={`chevron ${openedDropdown === "condition" ? "up" : "down"}`}/></button><button type="button" className="select-control delivery-select" aria-expanded={openedDropdown === "delivery"} onClick={() => toggleDropdown("delivery")}>Delivery options<span className={`chevron ${openedDropdown === "delivery" ? "up" : "down"}`}/></button></div><div>{["Show all", "Auction", "Buy now"].map(mode => <button type="button" className={saleMode === mode ? "selected" : ""} onClick={() => setSaleMode(mode)} key={mode}>{mode}</button>)}　<button type="button" aria-label="List view" className={viewMode === "list" ? "selected" : ""} onClick={() => setViewMode("list")}>▤</button><button type="button" aria-label="Grid view" className={viewMode === "grid" ? "selected" : ""} onClick={() => setViewMode("grid")}>▦</button></div></div><div className="related"><b>Related</b>{["worldwide shipping", "under $50", "kitten", "plastic plugs", "pucker shoes", "vintage typewriter"].map(tag => <button type="button" className="tag" key={tag}>{tag}</button>)}</div></>;
}

function RatingStars() {
  return <span className="rating-icons" aria-label="4.5 out of 5 stars">{[0, 1, 2, 3].map(star => <svg viewBox="0 0 16 16" aria-hidden="true" key={star}><path d="M8 2.15 9.72 5.64l3.85.56-2.79 2.72.66 3.83L8 10.94l-3.44 1.81.66-3.83L2.43 6.2l3.85-.56L8 2.15Z"/></svg>)}<svg className="half-star" viewBox="0 0 16 16" aria-hidden="true"><defs><linearGradient id="home-half-star"><stop offset="50%" stopColor="#FB8200"/><stop offset="50%" stopColor="#D5D5DC"/></linearGradient></defs><path d="M8 2.15 9.72 5.64l3.85.56-2.79 2.72.66 3.83L8 10.94l-3.44 1.81.66-3.83L2.43 6.2l3.85-.56L8 2.15Z" fill="url(#home-half-star)"/></svg></span>;
}

function ShopkaProduct({ product, index }: { product: ProductData; index: number }) {
  const [watching, setWatching] = useState(false);
  return <article className={index === 5 ? "hovered" : ""}><img src={`/assets/product-${index + 1}.png`} alt={product.name}/><div className="desc">{product.name}</div><div className="price">{product.price}{product.badge && <em>{product.badge}</em>}</div><div className="detail">{product.detail.split("\n").map(line => <span key={line}>{line}</span>)}</div><div className="bottom"><span className="stars"><RatingStars/><i>{product.rating}</i></span><button onClick={() => setWatching(!watching)}>{watching ? "♥" : "♡"} Watch</button></div></article>;
}

function ShopkaFeatures() {
  return <div className="features"><div><strong>☀</strong><b>Clear & Usable user flows</b><span>Let’s boost your marketplace</span></div><div><strong>✣</strong><b>Fine & Styled components</b><span>Speed up with Setproduct templates</span></div><div><strong>●</strong><b>Customizable & Reusable</b><span>Take our UX patterns and rebuild</span></div></div>;
}

export default function Home() {
  return <div className="shopka-page"><ShopkaHeader/><main><ShopkaSidebar/><div className="content"><div className="panel"><ShopkaToolbar/><div className="grid">{products.map((product, index) => <ShopkaProduct product={product} index={index} key={product.name}/>)}</div></div><ShopkaFeatures/></div></main></div>;
}
