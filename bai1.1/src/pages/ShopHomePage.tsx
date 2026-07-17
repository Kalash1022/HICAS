import { Footer } from "../components/shop/Footer";
import { Header } from "../components/shop/Header";
import { ProductSection } from "../components/shop/ProductSection";
import { arrivals, styles, topSelling } from "../data/shop";

const stats = [["200+","International Brands"],["2,000+","High-Quality Products"],["30,000+","Happy Customers"]];
const reviews = [
  ["Sarah M.", "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."],
  ["Alex K.", "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable."],
  ["James L.", "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection is diverse and on-point."],
];

export function ShopHomePage() {
  return <div className="shop-home" data-node-id="4356:7610">
    <Header/>
    <main>
      <section className="hero"><div className="hero-content shell"><div className="hero-copy"><h1>FIND CLOTHES THAT MATCHES YOUR STYLE</h1><p>Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p><a href="#arrivals">Shop Now</a><div className="stats">{stats.map(([number,label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div></div><div className="hero-image"><img src="/assets/hero.png" alt="Stylish couple wearing SHOP.CO clothing"/><i className="spark one">✦</i><i className="spark two">✦</i></div></div></section>
      <div className="brands" id="brands"><span>VERSACE</span><span>ZARA</span><span>GUCCI</span><span>PRADA</span><span>Calvin Klein</span></div>
      <ProductSection id="arrivals" title="NEW ARRIVALS" products={arrivals}/>
      <ProductSection id="sale" title="TOP SELLING" products={topSelling}/>
      <section className="dress shell"><h2>BROWSE BY DRESS STYLE</h2><div className="style-grid">{styles.map((style,index) => <article className={`style-card style-${index+1}`} key={style.name}><h3>{style.name}</h3><img src={style.image} alt={`${style.name} fashion`}/></article>)}</div></section>
      <section className="reviews"><div className="review-heading shell"><h2>OUR HAPPY CUSTOMERS</h2><span aria-label="Review navigation">← &nbsp; →</span></div><div className="review-row">{reviews.map(([name,text]) => <article key={name}><div className="stars">★★★★★</div><h3>{name} <b>✓</b></h3><p>“{text}”</p></article>)}</div></section>
    </main>
    <Footer/>
  </div>;
}
