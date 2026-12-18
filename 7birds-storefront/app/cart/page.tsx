 "use client";

import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { useCurrency } from "@/components/currency-provider";

export default function CartPage() {
  const { lines, remove, count } = useCart();
  const { formatMoney } = useCurrency();
  return <section className="cart-page section-pad"><p className="eyebrow">7BIRDS / YOUR BAG</p><h1>Your bag<span>.</span></h1>
    {!count ? <div className="empty-cart"><p>Your bag is currently empty.</p><Link href="/collections/essentials" className="button button-dark">EXPLORE THE COLLECTION ↗</Link></div> :
      <div className="cart-lines">{lines.map((line) => <div className="cart-line" key={line.merchandiseId}><div><strong>{line.title}</strong><p>Qty: {line.quantity}</p></div><span>{formatMoney({ amount: (Number(line.price.amount) * line.quantity).toString(), currencyCode: line.price.currencyCode })}</span><button onClick={() => remove(line.merchandiseId)}>REMOVE</button></div>)}<p className="cart-demo-note">This starter cart is local to this browser session. Shopify cart and checkout connection is the next integration step.</p><button className="button button-dark" disabled>CHECKOUT — COMING IN INTEGRATION PHASE</button></div>}
  </section>;
}
