 "use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "./cart-context";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return <button className="button button-dark add-button" onClick={() => {
    add({ merchandiseId: product.id, title: product.title, handle: product.handle, image: product.featuredImage?.url, price: product.price });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }}>{added ? "ADDED TO BAG ✓" : "ADD TO BAG"} <span>↗</span></button>;
}
