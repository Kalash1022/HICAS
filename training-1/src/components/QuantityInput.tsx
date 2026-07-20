import { useState } from "react";

export function QuantityInput({ initial = 1 }: { initial?: number }) {
  const [quantity, setQuantity] = useState(initial);
  return (
    <div className="quantity" aria-label="Quantity selector">
      <span>{quantity}</span>
      <div className="quantity__controls">
        <button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity">⌃</button>
        <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">⌄</button>
      </div>
    </div>
  );
}
