import { useState } from "react";
import { Footer } from "../components/shop/Footer";
import { Header } from "../components/shop/Header";

const gallery = [
  ["/assets/product-detail-main.png", "Front view of olive One Life graphic T-shirt"],
  ["/assets/product-detail-back.png", "Back view of olive One Life graphic T-shirt"],
  ["/assets/product-detail-model.png", "Model wearing olive One Life graphic T-shirt"],
] as const;

const reviews = [
  ["Samantha D.", "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!", "August 14, 2023", 4.5],
  ["Alex M.", "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me!", "August 15, 2023", 5],
  ["Ethan R.", "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.", "August 16, 2023", 4.5],
  ["Olivia P.", "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.", "August 17, 2023", 5],
  ["Liam K.", "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.", "August 18, 2023", 4.5],
  ["Ava H.", "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.", "August 19, 2023", 4.5],
] as const;

const recommendations = [
  ["Polo with Contrast Trims", "/assets/recommend-blue.png", "$212", "$242", "-20%", "4.0"],
  ["Gradient Graphic T-shirt", "/assets/recommend-gradient.png", "$145", "", "", "3.5"],
  ["Polo with Tipping Details", "/assets/recommend-polo.png", "$180", "", "", "4.5"],
  ["Black Striped T-shirt", "/assets/recommend-striped.png", "$120", "$150", "-30%", "5.0"],
] as const;

function Stars({ value = 5 }: { value?: number }) {
  const rating = Math.max(0, Math.min(5, value));

  return <span className="pdp-stars" role="img" aria-label={`${rating} out of 5 stars`}>
    <span className="pdp-stars-empty" aria-hidden="true">★★★★★</span>
    <span className="pdp-stars-fill" style={{ width: `${rating * 20}%` }} aria-hidden="true">★★★★★</span>
  </span>;
}

function ExactStars({ value = 5 }: { value?: number }) {
  const rating = Math.max(0, Math.min(5, value));

  return <span className="exact-stars" role="img" aria-label={`${rating} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map(index => {
      const fill = Math.max(0, Math.min(1, rating - index)) * 100;
      return <span className="exact-star" aria-hidden="true" key={index}>
        <span className="exact-star-empty">{"\u2605"}</span>
        <span className="exact-star-fill" style={{ width: `${fill}%` }}>{"\u2605"}</span>
      </span>;
    })}
  </span>;
}

export function ProductDetailPage() {
  const [image, setImage] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);

  return <div className="product-detail-page">
    <Header />
    <main>
      <nav className="breadcrumbs shell" aria-label="Breadcrumb">Home <b>›</b> Shop <b>›</b> Men <b>›</b> <span>T-shirts</span></nav>
      <section className="pdp-hero shell">
        <div className="pdp-gallery">
          <div className="pdp-thumbs">{gallery.map(([src, alt], index) => <button className={image === index ? "active" : ""} onClick={() => setImage(index)} key={src}><img src={src} alt={alt}/></button>)}</div>
          <div className="pdp-main-image"><img src={gallery[image][0]} alt={gallery[image][1]}/></div>
        </div>
        <div className="pdp-info">
          <h1>ONE LIFE GRAPHIC T-SHIRT</h1>
          <div className="pdp-rating"><ExactStars value={4.5}/><span>4.5/<em>5</em></span></div>
          <div className="pdp-price">$260 <del>$300</del> <small>-40%</small></div>
          <p className="pdp-description">This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.</p>
          <div className="pdp-option"><span>Select Colors</span><div className="color-options">{["#4f4a31", "#314f4a", "#30344f"].map((item, index) => <button style={{background:item}} className={color === index ? "active" : ""} onClick={() => setColor(index)} aria-label={`Select color ${index + 1}`} key={item}>{color === index && "✓"}</button>)}</div></div>
          <div className="pdp-option"><span>Choose Size</span><div className="size-options">{["Small","Medium","Large","X-Large"].map(item => <button className={size === item ? "active" : ""} onClick={() => setSize(item)} key={item}>{item}</button>)}</div></div>
          <div className="cart-row"><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button></div><button className="add-cart">Add to Cart</button></div>
        </div>
      </section>

      <section className="pdp-reviews shell">
        <div className="review-tabs"><button>Product Details</button><button className="active">Rating &amp; Reviews</button><button>FAQs</button></div>
        <div className="reviews-toolbar"><h2>All Reviews <small>(451)</small></h2><div><button className="filter" aria-label="Filter reviews">☷</button><button className="latest">Latest⌄</button><button className="write-review">Write a Review</button></div></div>
        <div className="pdp-review-grid">{reviews.map(([name,text,date,rating]) => <article key={name}><div className="review-top"><ExactStars value={rating}/><button aria-label="More review options">•••</button></div><h3>{name} <b>✓</b></h3><p>“{text}”</p><time>Posted on {date}</time></article>)}</div>
        <button className="load-reviews">Load More Reviews</button>
      </section>

      <section className="recommendations shell"><h2>YOU MIGHT ALSO LIKE</h2><div className="recommend-row">{recommendations.map(([name,src,price,oldPrice,discount,rating]) => <article key={name}><div className="recommend-image"><img src={src} alt={name}/></div><h3>{name}</h3><div className="pdp-rating"><ExactStars value={Number(rating)}/><span>{rating}/<em>5</em></span></div><div className="recommend-price">{price} {oldPrice && <del>{oldPrice}</del>} {discount && <small>{discount}</small>}</div></article>)}</div></section>
    </main>
    <Footer />
  </div>;
}
