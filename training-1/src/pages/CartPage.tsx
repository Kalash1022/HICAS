import { useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { ChevronDown, CloseIcon, EditIcon } from "../components/Icons";
import { QuantityInput } from "../components/QuantityInput";

const cartItems = [
  { image: "/assets/cart-desktop.jpg", alt: "MSI MEG Trident X desktop package" },
  { image: "/assets/cart-laptop.png", alt: "MSI laptop" },
];

function CartItem({ image, alt }: { image: string; alt: string }) {
  return (
    <article className="cart-item">
      <img className="cart-item__image" src={image} alt={alt} />
      <p className="cart-item__name">MSI MEG Trident X 10SD-1012AU Intel i7 10700K, 2070 SUPER, 32GB RAM, 1TB SSD, Windows 10 Home, Gaming Keyboard and Mouse 3 Years Warranty</p>
      <strong className="cart-item__price" data-label="Price">$4,349.00</strong>
      <div className="cart-item__quantity" data-label="Qty"><QuantityInput /></div>
      <strong className="cart-item__subtotal" data-label="Subtotal">$13,047.00</strong>
      <div className="cart-item__actions"><button aria-label="Remove"><CloseIcon /></button><button aria-label="Edit"><EditIcon /></button></div>
    </article>
  );
}

function Field({ label, children, select }: { label: string; children?: React.ReactNode; select?: boolean }) {
  return <label className="summary-field"><span>{label}</span><div className={select ? "summary-control summary-control--select" : "summary-control"}>{children}{select && <ChevronDown />}</div></label>;
}

function CartSummary({ initiallyExpanded }: { initiallyExpanded: boolean }) {
  const [shippingOpen, setShippingOpen] = useState(initiallyExpanded);
  const [discountOpen, setDiscountOpen] = useState(initiallyExpanded);
  return (
    <aside className={initiallyExpanded ? "cart-summary cart-summary--expanded" : "cart-summary"}>
      <h2>Summary</h2>
      <button className="summary-toggle" onClick={() => setShippingOpen((value) => !value)}><span>Estimate Shipping and Tax</span><ChevronDown className={shippingOpen ? "chevron chevron--open" : "chevron"}/></button>
      <p className="summary-hint">Enter your destination to get a shipping estimate.</p>
      {shippingOpen && (
        <div className="shipping-form">
          <Field label="Country" select>Australia</Field>
          <Field label="State/Province" select>Please select a region, state or province</Field>
          <Field label="Zip/Postal Code"><input aria-label="Zip or postal code" /></Field>
          <fieldset className="shipping-rates">
            <div className="shipping-rate"><strong>Standard Rate</strong><label><input type="radio" name="rate" defaultChecked /><span>Price may vary depending on the item/destination. Shop Staff will contact you.</span><b>$21.00</b></label></div>
            <div className="shipping-rate"><strong>Pickup from store</strong><label><input type="radio" name="rate" /><span>1234 Street Address City Address, 1234</span><b>$0.00</b></label></div>
          </fieldset>
        </div>
      )}
      <button className="summary-toggle discount-toggle" onClick={() => setDiscountOpen((value) => !value)}><span>Apply Discount Code</span><ChevronDown className={discountOpen ? "chevron chevron--open" : "chevron"}/></button>
      {discountOpen && <div className="discount-form"><Field label="Enter discount code"><input placeholder="Enter Discount code" aria-label="Discount code" /></Field><button className="dark-button">Apply Discount</button></div>}
      <div className="summary-totals">
        <div><strong>Subtotal</strong><strong>$13,047.00</strong></div>
        <div><strong>Shipping</strong><strong>$21.00</strong></div>
        <p>(Standard Rate - Price may vary depending on the item/destination. Shop Staff will contact you.)</p>
        <div><strong>Tax</strong><strong>$1.91</strong></div>
        <div><strong>GST (10%)</strong><strong>$1.91</strong></div>
        <div className="order-total"><strong>Order Total</strong><strong>$13,068.00</strong></div>
      </div>
      <button className="primary-button checkout-button">Proceed to Checkout</button>
    </aside>
  );
}

export function CartPage({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className={expanded ? "page page--cart page--cart-expanded" : "page page--cart"}>
      <Header />
      <main className="shell cart-shell">
        <Breadcrumb items={["Home", "Login"]} />
        <h1>Shopping Cart</h1>
        <div className="cart-layout">
          <section className="cart-products">
            <div className="cart-head"><span>Item</span><span>Price</span><span>Qty</span><span>Subtotal</span><span /></div>
            {cartItems.map((item) => <CartItem {...item} key={item.image} />)}
            <div className="cart-buttons"><button className="outline-button outline-button--gray">Continue Shopping</button><button className="dark-button">Clear Shopping Cart</button><button className="dark-button">Update Shopping Cart</button></div>
          </section>
          <CartSummary initiallyExpanded={expanded} />
        </div>
      </main>
    </div>
  );
}
