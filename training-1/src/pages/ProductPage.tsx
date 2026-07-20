import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { ChartIcon, HeartIcon, MailIcon } from "../components/Icons";
import { QuantityInput } from "../components/QuantityInput";

export type ProductTab = "about" | "details" | "specs";

const tabs: Array<{ id: ProductTab; label: string; href: string }> = [
  { id: "about", label: "About Product", href: "/product/about" },
  { id: "details", label: "Details", href: "/product/details" },
  { id: "specs", label: "Specs", href: "/product/specs" },
];

const detailBullets = [
  "Intel Core i7-10700F",
  "Intel H410",
  "WHITE",
  "NVIDIA MSI GeForce RTX 2060 SUPER 8GB AERO ITX GDDR6",
  "SO-DIMM 16GB (16GB x 1) DDR4 2666MHz",
  "2 total slots (64GB Max)",
  "512GB (1 x 512GB) M.2 NVMe PCIe GEN3x4 SSD 2TB (2.5) 5400RPM",
  "Gaming Keyboard GK30 + Gaming Mouse GM11",
  "3.5 HDD (0/0), 2.5 HDD/SSD(1/0), M.2 (1/0)",
  "Intel WGI219Vethernet (10/100/1000M)",
  "AX200 (WIFI 6)+BT5.1",
  "PSU 330W",
  "Fan Cooler",
];

function ProductTabs({ active }: { active: ProductTab }) {
  return (
    <div className="product-tabs-bar">
      <div className="shell product-tabs-bar__inner">
        <nav className="product-tabs" aria-label="Product information">
          {tabs.map((tab) => <a className={active === tab.id ? "active" : ""} href={tab.href} key={tab.id}>{tab.label}</a>)}
        </nav>
        <div className="product-buy">
          <span>On Sale from <strong>$3,299.00</strong></span>
          <QuantityInput />
          <a className="primary-button product-buy__button" href="/cart">Add to Cart</a>
        </div>
      </div>
    </div>
  );
}

function ProductCopy({ tab }: { tab: ProductTab }) {
  if (tab === "details") {
    return <ul className="product-bullets">{detailBullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>;
  }
  if (tab === "specs") {
    return (
      <dl className="product-specs">
        <div><dt>CPU</dt><dd>N/A</dd></div>
        <div><dt>Featured</dt><dd>N/A</dd></div>
        <div><dt>I/O Ports</dt><dd>N/A</dd></div>
      </dl>
    );
  }
  return <p className="product-description">MSI MPG Trident 3 10SC-005AU Intel i7 10700F, 2060 SUPER, 16GB RAM, 512GB SSD, 2TB HDD, Windows 10 Home, Gaming Keyboard and Mouse 3 Years Warranty Gaming Desktop</p>;
}

export function ProductPage({ tab }: { tab: ProductTab }) {
  const isDetails = tab === "details";
  return (
    <div className={`page page--product page--product-${tab}`}>
      <Header />
      <ProductTabs active={tab} />
      <main className={isDetails ? "product-stage product-stage--tall" : "product-stage"}>
        <section className="product-info">
          <div className="product-info__inner">
            <Breadcrumb items={["Home", "Laptops", "MSI WS Series"]} />
            <h1>MSI MPG Trident 3</h1>
            <a className="review-link" href="#reviews">Be the first to review this product</a>
            <ProductCopy tab={tab} />
            {tab === "about" && <div className="product-colors"><button className="active" aria-label="Dark gray"/><button aria-label="Cream"/><button aria-label="Light gray"/></div>}
            <div className="product-contact"><strong>Have a Question?</strong> <a href="#contact">Contact Us</a><span>SKU D5515AI</span></div>
          </div>
          <button className="more-info">+ MORE INFORMATION</button>
        </section>
        <section className="product-gallery">
          <div className="gallery-actions"><button aria-label="Wishlist"><HeartIcon /></button><button aria-label="Compare"><ChartIcon /></button><button aria-label="Email"><MailIcon /></button></div>
          <div className="product-hero-frame"><div className="product-hero-crop"><img className="product-hero" src="/assets/product-desktop.png" alt="MSI MPG Trident 3 gaming desktop" /></div></div>
          <div className="zip-payment"><span className="zip-payment__logo"><img src="/assets/zip-icon.svg" alt=""/><img src="/assets/zip-text.svg" alt="Zip"/></span><span>own it now, up to 6 months<br/>interest free <u>learn more</u></span></div>
          <div className="gallery-dots"><span className="active"/><span/><span/></div>
        </section>
      </main>
    </div>
  );
}
