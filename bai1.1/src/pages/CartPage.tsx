import { useMemo, useState } from "react";
import { Footer } from "../components/shop/Footer";
import { Header } from "../components/shop/Header";

type CartItem = {
  id: number;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
};

const initialItems: CartItem[] = [
  { id: 1, name: "Gradient Graphic T-shirt", size: "Large", color: "White", price: 145, quantity: 1, image: "/assets/recommend-gradient.png" },
  { id: 2, name: "Checkered Shirt", size: "Medium", color: "Red", price: 180, quantity: 1, image: "/assets/product-3.png" },
  { id: 3, name: "Skinny Fit Jeans", size: "Large", color: "Blue", price: 240, quantity: 1, image: "/assets/product-2.png" },
];

function TrashIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/></svg>;
}

export function CartPage() {
  const [items, setItems] = useState(initialItems);
  const [promo, setPromo] = useState("");

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const discount = Math.round(subtotal * .2);
  const delivery = items.length ? 15 : 0;
  const total = subtotal - discount + delivery;

  const changeQuantity = (id: number, amount: number) => setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  const removeItem = (id: number) => setItems(current => current.filter(item => item.id !== id));

  return <div className="cart-page">
    <Header />
    <main className="cart-main shell">
      <nav className="cart-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><b>Cart</b></nav>
      <h1>YOUR CART</h1>
      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {items.length === 0 && <p className="empty-cart">Your cart is empty.</p>}
          {items.map(item => <article className="cart-item" key={item.id}>
            <div className="cart-item-image"><img src={item.image} alt={item.name}/></div>
            <div className="cart-item-details"><h2>{item.name}</h2><p>Size: <span>{item.size}</span></p><p>Color: <span>{item.color}</span></p><strong>${item.price}</strong></div>
            <button className="remove-item" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><TrashIcon/></button>
            <div className="cart-quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button></div>
          </article>)}
        </section>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <dl><div><dt>Subtotal</dt><dd>${subtotal}</dd></div><div><dt>Discount (-20%)</dt><dd className="discount">-${discount}</dd></div><div><dt>Delivery Fee</dt><dd>${delivery}</dd></div></dl>
          <div className="order-total"><span>Total</span><strong>${total}</strong></div>
          <form className="promo-form" onSubmit={event => event.preventDefault()}><label><span aria-hidden="true">◇</span><input value={promo} onChange={event => setPromo(event.target.value)} placeholder="Add promo code" aria-label="Promo code"/></label><button type="submit">Apply</button></form>
          <button className="checkout-button">Go to Checkout <span>→</span></button>
        </aside>
      </div>
    </main>
    <Footer />
  </div>;
}
