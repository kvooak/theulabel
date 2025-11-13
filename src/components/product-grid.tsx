import { type Product, ProductCard } from "@/components/product-card";

const products: Array<Product> = [
  {
    id: 1,
    name: "Cowl Neck Halter Top",
    price: 295_000,
    image: "/fashion-model-wearing-light-blue-cowl-neck-halter-.jpg",
    hoverImage: "/fashion-model-wearing-white-fitted-tank-dress.jpg",
    badge: null,
  },
  {
    id: 2,
    name: "Fitted Tank Dress",
    price: 325,
    image: "/fashion-model-wearing-white-fitted-tank-dress.jpg",
    hoverImage: "/fashion-model-wearing-white-fitted-tank-dress.jpg",
    badge: "Final Few",
  },
  {
    id: 3,
    name: "Button Front Cardigan",
    price: 395,
    image: "/fashion-model-wearing-black-button-front-cardigan.jpg",
    hoverImage: "/fashion-model-wearing-black-button-front-cardigan.jpg",
    badge: null,
  },
  {
    id: 4,
    name: "Strapless Midi Dress",
    price: 345,
    image: "/fashion-model-wearing-black-strapless-midi-dress.jpg",
    hoverImage: "/fashion-model-wearing-black-strapless-midi-dress.jpg",
    badge: null,
  },
  {
    id: 5,
    name: "Cowl Halter Top",
    price: 275,
    image: "/fashion-model-wearing-cream-cowl-halter-top-with-j.jpg",
    hoverImage: "/fashion-model-wearing-cream-cowl-halter-top-with-j.jpg",
    badge: null,
  },
  {
    id: 6,
    name: "Slim Fit Pants",
    price: 285,
    image: "/fashion-model-wearing-white-tshirt-with-black-slim.jpg",
    hoverImage: "/fashion-model-wearing-white-tshirt-with-black-slim.jpg",
    badge: "Final Few",
  },
];

export function ProductGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-border">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
