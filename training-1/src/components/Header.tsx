import { useState } from "react";
import { CartIcon, MenuIcon, SearchIcon } from "./Icons";

const navItems = [
  "Laptops",
  "Desktop PCs",
  "Networking Devices",
  "Printers & Scanners",
  "PC Parts",
  "All Other Products",
  "Repairs",
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="shell topbar__inner">
          <span><span className="muted">Mon-Thu:</span>&nbsp; 9:00 AM - 5:30 PM <span className="tiny-chevron">⌄</span></span>
          <span className="showroom"><span className="muted">Visit our showroom in 1234 Street Adress City Address, 1234</span>&nbsp; <a href="#contact">Contact Us</a></span>
          <span>Call Us: (00) 1234 5678&nbsp;&nbsp;&nbsp; <b>f</b>&nbsp;&nbsp;<b>◎</b></span>
        </div>
      </div>
      <div className="navrow">
        <div className="shell navrow__inner">
          <a className="brand" href="/catalog" aria-label="Tech Online home">
            <img src="/assets/logo.svg" alt="Tech Online" />
          </a>
          <nav className={menuOpen ? "mainnav mainnav--open" : "mainnav"} aria-label="Primary navigation">
            {navItems.map((item) => <a href="/catalog" key={item}>{item}</a>)}
            <a className="deals-link" href="/catalog">Our Deals</a>
          </nav>
          <div className="nav-actions">
            <button className="icon-button" aria-label="Search"><SearchIcon /></button>
            <a className="icon-button cart-link" href="/cart" aria-label="Shopping cart"><CartIcon /><span className="cart-count">2</span></a>
            <img className="avatar" src="/assets/avatar.png" alt="Account" />
            <button className="icon-button menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation"><MenuIcon /></button>
          </div>
        </div>
      </div>
    </header>
  );
}
