import { useState } from "react";
import { Header } from "../components/shop/Header";

const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const colors = [
  "#00c83c",
  "#f50606",
  "#f5d000",
  "#f57906",
  "#06b6d4",
  "#063ee8",
  "#7d06e8",
  "#f506a4",
  "#fff",
  "#000",
];
const sizes = [
  "XX-Small",
  "X-Small",
  "Small",
  "Medium",
  "Large",
  "X-Large",
  "XX-Large",
  "3X-Large",
  "4X-Large",
];
const styles = ["Casual", "Formal", "Party", "Gym"];

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <span className={open ? "filter-chevron open" : "filter-chevron"}>
      ›
    </span>
  );
}

export function FiltersPage() {
  const [selectedColor, setSelectedColor] = useState(5);
  const [selectedSize, setSelectedSize] = useState("Large");
  const [maxPrice, setMaxPrice] = useState(200);
  const [openSections, setOpenSections] = useState({
    price: true,
    colors: true,
    size: true,
    style: true,
  });

  const toggle = (key: keyof typeof openSections) =>
    setOpenSections(current => ({ ...current, [key]: !current[key] }));

  return (
    <div className="filters-page">
      <Header />
      <main className="filter-sheet" aria-label="Product filters">
        <div className="filter-title">
          <h1>Filters</h1>
          <a href="/" aria-label="Close filters">
            x
          </a>
        </div>

        <nav className="filter-links" aria-label="Product categories">
          {categories.map(category => (
            <a
              href={`/?category=${category.toLowerCase()}`}
              key={category}
            >
              <span>{category}</span>
              <Chevron />
            </a>
          ))}
        </nav>

        <section className="filter-block">
          <button
            className="filter-heading"
            onClick={() => toggle("price")}
          >
            <b>Price</b>
            <Chevron open={openSections.price} />
          </button>
          {openSections.price && (
            <div className="price-filter">
              <input
                type="range"
                min="50"
                max="200"
                value={maxPrice}
                onChange={event => setMaxPrice(Number(event.target.value))}
                aria-label="Maximum price"
              />
              <div>
                <span>$50</span>
                <span>${maxPrice}</span>
              </div>
            </div>
          )}
        </section>

        <section className="filter-block">
          <button
            className="filter-heading"
            onClick={() => toggle("colors")}
          >
            <b>Colors</b>
            <Chevron open={openSections.colors} />
          </button>
          {openSections.colors && (
            <div className="filter-colors">
              {colors.map((color, index) => (
                <button
                  key={color}
                  style={{ backgroundColor: color }}
                  className={selectedColor === index ? "active" : ""}
                  onClick={() => setSelectedColor(index)}
                  aria-label={`Select color ${index + 1}`}
                >
                  {selectedColor === index && "✓"}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="filter-block">
          <button
            className="filter-heading"
            onClick={() => toggle("size")}
          >
            <b>Size</b>
            <Chevron open={openSections.size} />
          </button>
          {openSections.size && (
            <div className="filter-sizes">
              {sizes.map(size => (
                <button
                  key={size}
                  className={selectedSize === size ? "active" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="filter-block dress-filter">
          <button
            className="filter-heading"
            onClick={() => toggle("style")}
          >
            <b>Dress Style</b>
            <Chevron open={openSections.style} />
          </button>
          {openSections.style && (
            <nav>
              {styles.map(style => (
                <a href={`/?style=${style.toLowerCase()}`} key={style}>
                  <span>{style}</span>
                  <Chevron />
                </a>
              ))}
            </nav>
          )}
        </section>

        <a
          className="apply-filter"
          href={`/?color=${selectedColor}&size=${encodeURIComponent(selectedSize)}&maxPrice=${maxPrice}`}
        >
          Apply Filter
        </a>
      </main>
    </div>
  );
}
