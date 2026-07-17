import type { Product } from "../../data/shop";

function ProductCard({ product }: { product: Product }) {
  const rating = Math.max(0, Math.min(5, Number(product.rating)));

  return <article className="product-card">
    <div className="product-image"><img src={product.image} alt={product.name}/></div>
    <h3>{product.name}</h3>
    <div className="rating" aria-label={`${rating} out of 5 stars`}>
      <span className="product-stars" aria-hidden="true">
        <span className="product-stars-empty">★★★★★</span>
        <span className="product-stars-fill" style={{ width: `${rating * 20}%` }}>★★★★★</span>
      </span>
      <span className="rating-value">{product.rating}/<em>5</em></span>
    </div>
    <div className="price">${product.price} {product.oldPrice && <del>${product.oldPrice}</del>} {product.discount && <small>{product.discount}</small>}</div>
  </article>;
}

export function ProductSection({ id, title, products }: { id: string; title: string; products: Product[] }) {
  return <section className="product-section shell" id={id}><h2>{title}</h2><div className="product-row">{products.map(product => <ProductCard key={product.name} product={product}/>)}</div><button className="outline-button">View All</button></section>;
}
