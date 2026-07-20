import { useState } from "react";
import { products, type ProductData } from "../data/products";

function GalleryToolbar() {
  const [openedDropdown, setOpenedDropdown] = useState<string | null>(null);
  const [saleMode, setSaleMode] = useState("Auction");
  const [viewMode, setViewMode] = useState("grid");
  const toggleDropdown = (name: string) => setOpenedDropdown(current => current === name ? null : name);

  return <><div className="toolbar"><div><label>SORT BY</label><button type="button" className="select-control" aria-expanded={openedDropdown === "sort"} onClick={() => toggleDropdown("sort")}>Useless first<span className={`chevron ${openedDropdown === "sort" ? "up" : "down"}`}/></button><button type="button" className="select-control" aria-expanded={openedDropdown === "condition"} onClick={() => toggleDropdown("condition")}>Condition<span className={`chevron ${openedDropdown === "condition" ? "up" : "down"}`}/></button><button type="button" className="select-control delivery-select" aria-expanded={openedDropdown === "delivery"} onClick={() => toggleDropdown("delivery")}>Delivery options<span className={`chevron ${openedDropdown === "delivery" ? "up" : "down"}`}/></button></div><div>{["Show all", "Auction", "Buy now"].map(mode => <button type="button" className={saleMode === mode ? "selected" : ""} onClick={() => setSaleMode(mode)} key={mode}>{mode}</button>)}　<button type="button" aria-label="List view" className={viewMode === "list" ? "selected" : ""} onClick={() => setViewMode("list")}>▤</button><button type="button" aria-label="Grid view" className={viewMode === "grid" ? "selected" : ""} onClick={() => setViewMode("grid")}>▦</button></div></div><div className="related"><b>Related</b>{["worldwide shipping", "under $50", "kitten", "plastic plugs", "pucker shoes", "vintage typewriter"].map(tag => <button type="button" className="tag" key={tag}>{tag}</button>)}</div></>;
}

function RatingStars() {
  return <span className="rating-icons" aria-label="4.5 out of 5 stars">{[0, 1, 2, 3].map(star => <svg viewBox="0 0 16 16" aria-hidden="true" key={star}><path d="M8 2.15 9.72 5.64l3.85.56-2.79 2.72.66 3.83L8 10.94l-3.44 1.81.66-3.83L2.43 6.2l3.85-.56L8 2.15Z"/></svg>)}<svg className="half-star" viewBox="0 0 16 16" aria-hidden="true"><defs><linearGradient id="product-half-star"><stop offset="50%" stopColor="#FB8200"/><stop offset="50%" stopColor="#D5D5DC"/></linearGradient></defs><path d="M8 2.15 9.72 5.64l3.85.56-2.79 2.72.66 3.83L8 10.94l-3.44 1.81.66-3.83L2.43 6.2l3.85-.56L8 2.15Z" fill="url(#product-half-star)"/></svg></span>;
}

function GalleryProduct({ product, index }: { product: ProductData; index: number }) {
  const [watching, setWatching] = useState(false);
  return <article className={index === 5 ? "hovered" : ""}><img src={`/assets/product-${index + 1}.png`} alt={product.name}/><div className="desc">{product.name}</div><div className="price">{product.price}{product.badge && <em>{product.badge}</em>}</div><div className="detail">{product.detail.split("\n").map(line => <span key={line}>{line}</span>)}</div><div className="bottom"><span className="stars"><RatingStars/><i>{product.rating}</i></span><button onClick={() => setWatching(!watching)}>{watching ? "♥" : "♡"} Watch</button></div></article>;
}

function GalleryFeatures() {
  return <div className="features"><div><strong>☀</strong><b>Clear & Usable user flows</b><span>Let’s boost your marketplace</span></div><div><strong>✣</strong><b>Fine & Styled components</b><span>Speed up with Setproduct templates</span></div><div><strong>●</strong><b>Customizable & Reusable</b><span>Take our UX patterns and rebuild</span></div></div>;
}

export default function Product() {
  return <main className="gallery-page"><div className="content"><div className="panel"><GalleryToolbar/><div className="grid">{products.map((product, index) => <GalleryProduct product={product} index={index} key={product.name}/>)}</div></div><GalleryFeatures/></div></main>;
}
