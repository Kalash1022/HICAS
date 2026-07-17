export interface Product { name: string; price: number; oldPrice?: number; discount?: string; rating: string; image: string }

export const arrivals: Product[] = [
  { name: "T-shirt with Tape Details", price: 120, rating: "4.5", image: "/assets/product-1.png" },
  { name: "Skinny Fit Jeans", price: 240, oldPrice: 260, discount: "-20%", rating: "3.5", image: "/assets/product-2.png" },
  { name: "Checkered Shirt", price: 180, rating: "4.5", image: "/assets/product-3.png" },
  { name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, discount: "-30%", rating: "4.5", image: "/assets/product-4.png" },
];

export const topSelling: Product[] = [
  { name: "Vertical Striped Shirt", price: 212, oldPrice: 232, discount: "-20%", rating: "5.0", image: "/assets/product-5.png" },
  { name: "Courage Graphic T-shirt", price: 145, rating: "4.0", image: "/assets/product-6.png" },
  { name: "Loose Fit Bermuda Shorts", price: 80, rating: "3.0", image: "/assets/product-7.png" },
  { name: "Faded Skinny Jeans", price: 210, rating: "4.5", image: "/assets/product-8.png" },
];

export const styles = [
  { name: "Casual", image: "/assets/style-1.png" }, { name: "Formal", image: "/assets/style-2.png" },
  { name: "Party", image: "/assets/style-3.png" }, { name: "Gym", image: "/assets/style-4.png" },
];
