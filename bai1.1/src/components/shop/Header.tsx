import { Icon } from "./Icons";

export function Header() {
  return <>
    <div className="promo">Sign up and get 20% off to your first order. <a href="#newsletter">Sign Up Now</a><button aria-label="Close"><Icon name="close" /></button></div>
    <header className="header shell">
      <button className="mobile-menu" aria-label="Open menu"><Icon name="menu" /></button><a className="logo" href="/">SHOP.CO</a>
      <nav><a href="#arrivals">Shop <span aria-hidden="true">⌄</span></a><a href="#sale">On Sale</a><a href="#arrivals">New Arrivals</a><a href="#brands">Brands</a></nav>
      <label className="search"><Icon name="search"/><input aria-label="Search products" placeholder="Search for products..." /></label>
      <div className="header-actions"><button className="mobile-search" aria-label="Search"><Icon name="search"/></button><button aria-label="Cart" onClick={() => { window.location.href = "/cart"; }}><Icon name="cart"/></button><button aria-label="Account"><Icon name="user"/></button></div>
    </header>
  </>;
}
