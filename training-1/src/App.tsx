import { CatalogPage } from "./pages/CatalogPage";
import { ProductPage, type ProductTab } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";

function productTab(path: string): ProductTab {
  if (path.endsWith("/details")) return "details";
  if (path.endsWith("/specs")) return "specs";
  return "about";
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  if (path.startsWith("/product")) {
    return <ProductPage tab={productTab(path)} />;
  }

  if (path === "/cart/expanded") {
    return <CartPage expanded />;
  }

  if (path === "/cart") {
    return <CartPage />;
  }

  return <CatalogPage />;
}
