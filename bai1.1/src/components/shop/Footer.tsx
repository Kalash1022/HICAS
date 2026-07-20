import { Icon } from "./Icons";

const groups = [
  ["COMPANY", "About", "Features", "Works", "Career"],
  ["HELP", "Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  ["FAQ", "Account", "Manage Deliveries", "Orders", "Payments"],
  ["RESOURCES", "Free eBooks", "Development Tutorial", "How to - Blog", "YouTube Playlist"],
];

const socials = [
  { label: "X / Twitter", path: <path d="M18.7 3H22l-7.2 8.2L23.3 21h-6.6l-5.2-6.8L5.6 21H2.3l7.7-8.8L1.8 3h6.8l4.7 6.2L18.7 3Zm-1.2 16h1.8L7.6 4.9h-2L17.5 19Z" /> },
  { label: "Facebook", path: <path d="M14 8h4V3.2c-.7-.1-3.1-.2-4.6-.2C10.3 3 8 4.9 8 8.5V12H4v5h4v7h5v-7h4.2l.8-5h-5V9c0-.7.3-1 1-1Z" /> },
  { label: "Instagram", path: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></> },
  { label: "GitHub", path: <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.7-1.3-2.2-.2-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.8 8.7c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.7 9.7 0 0 1 5.1 0C16.7 5.7 17.6 6 17.6 6c.6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1.1 2.8c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" /> },
];

const paymentMethods = [
  ["Visa", "/assets/payment-visa.png"],
  ["Mastercard", "/assets/payment-mastercard.png"],
  ["PayPal", "/assets/payment-paypal.png"],
  ["Apple Pay", "/assets/payment-apple-pay.png"],
  ["Google Pay", "/assets/payment-google-pay.png"],
];

export function Footer() {
  return <footer id="newsletter">
    <div className="newsletter shell"><h2>STAY UP TO DATE ABOUT OUR LATEST OFFERS</h2><form onSubmit={(event) => event.preventDefault()}><label><Icon name="mail"/><input type="email" placeholder="Enter your email address" aria-label="Email address"/></label><button type="submit">Subscribe to Newsletter</button></form></div>
    <div className="footer"><div className="footer-grid shell">
      <div className="footer-about"><a className="logo" href="#" aria-label="Shop.co home">SHOP.CO</a><p>We have clothes that suit your style and that you’re proud to wear. From women to men.</p><div className="socials">{socials.map(({label,path}) => <a href="#" aria-label={label} key={label}><svg viewBox="0 0 24 24" aria-hidden="true">{path}</svg></a>)}</div></div>
      {groups.map(([title,...links]) => <nav className="footer-group" aria-label={title} key={title}><h3>{title}</h3>{links.map(link => <a href="#" key={link}>{link}</a>)}</nav>)}
    </div><div className="copyright shell"><span>Shop.co © 2000–2026, All Rights Reserved</span><div className="payment-methods" aria-label="Accepted payment methods">{paymentMethods.map(([name, src]) => <img src={src} alt={name} key={name}/>)}</div></div></div>
  </footer>;
}
