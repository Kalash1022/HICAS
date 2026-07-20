export type ProductData = {
  name: string;
  price: string;
  detail: string;
  rating: string;
  badge?: string;
};

export const products: ProductData[] = [
  { name: "Vintage Typewriter to post awesome stories about UI design and webdev.", price: "$49.50", detail: "Eligible for Shipping To Mars or somewhere else", rating: "4.05" },
  { name: "Lee Pucker design. Leather botinki for handsome designers. Free shipping.", price: "$13.95", detail: "1258 bids, 359 watchers\n$5.95 for shipping", rating: "4.56" },
  { name: "Timesaving kitten to save months on development. Playful, cute, cheap!", price: "$128.99", detail: "Eligible for nothing :(", rating: "4.87" },
  { name: "Plastic useless plugs and tubes for high-fidelity prototyping. Fit & Eat!", price: "$12.48", detail: "Worldwide shitting available\nBuyers protection possible!", rating: "4.99", badge: "50% OFF" },
  { name: "Creativity stimulating lotion. Drink every morning to generate better ideas!", price: "$12.48", detail: "Worldwide shitting available\nBuyers protection possible!", rating: "4.99" },
  { name: "Prototyping items to create a lot if useless things...", price: "$128.99", detail: "Showcasing onHovered state", rating: "4.87" },
  { name: "John Von Ebalkin SPRING", price: "$13.95", detail: "1258 bids, 359 watchers\n$5.95 for shipping", rating: "4.56" },
  { name: "Envelope, Stripes, Pencil and etc. Purchase this kit today and feel OKAY", price: "$9.50", detail: "Eligible for Shipping To Mars or somewhere else", rating: "4.77" },
  { name: "Professional teadrinking set for every designer and developer", price: "$128.99", detail: "Eligible for nothing :(", rating: "4.87" },
  { name: "One string Bonsai description", price: "$11.68", detail: "Worldwide shifting available\nBuyers protection possible!", rating: "4.99" },
  { name: "Simply best item in town to shine bright with your Nine Inch Nails", price: "$1.25", detail: "Eligible for Shipping To Mars or somewhere else", rating: "4.77", badge: "Cool deal!" },
  { name: "KISTOCHKI & KRASIBO. Top cosmetics brand from Chelyabinsk is here!", price: "$23.25", detail: "1258 bids, 359 watchers\n$5.95 for shipping", rating: "4.56" },
];
