import { useEffect, useState } from "react";
import Product from "./page/Product";
import Home from "./page/Home";

export default function App() {
  const [route, setRoute] = useState(location.hash);

  useEffect(() => {
    const updateRoute = () => setRoute(location.hash);
    addEventListener("hashchange", updateRoute);
    return () => removeEventListener("hashchange", updateRoute);
  }, []);

  return route === "#/product" ? <Product /> : <Home />;
}
