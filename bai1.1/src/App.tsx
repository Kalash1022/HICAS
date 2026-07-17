import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ShopHomePage } from "./pages/ShopHomePage";
import { InsideOpenArtPage } from "./pages/InsideOpenArtPage";
import { FiltersPage } from "./pages/FiltersPage";
import { CartPage } from "./pages/CartPage";
export default function App() {
  const path = window.location.pathname;
  if (path === "/filters") return <FiltersPage />;
  if (path === "/product") return <ProductDetailPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/inside-open-art") return <InsideOpenArtPage />;
  return <ShopHomePage />;
}
