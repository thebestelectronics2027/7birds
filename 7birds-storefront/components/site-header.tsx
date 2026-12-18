"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { useCurrency } from "./currency-provider";

export function SiteHeader() {
  const { country, setCountry } = useCurrency();
  return (
    <>
      <div className="announcement">GOOD CLOTHES. HONEST PRICES. &nbsp;—&nbsp; QUALITY WITHOUT THE LABEL.</div>
      <header className="site-header">
        <button className="icon-button mobile-menu" aria-label="Open menu"><Menu size={20} /></button>
        <nav className="desktop-nav">
          <Link href="/collections/men">MEN</Link>
          <Link href="/collections/women">WOMEN</Link>
          <Link href="/collections/essentials">ESSENTIALS</Link>
          <Link href="/collections/active">ACTIVE</Link>
        </nav>
        <Link href="/" className="wordmark">7BIRDS</Link>
        <div className="header-actions">
          <label className="currency-select">
            <span className="sr-only">Currency</span>
            <select value={country} onChange={(e) => setCountry(e.target.value as "AE" | "US")} aria-label="Choose currency">
              <option value="AE">AED</option>
              <option value="US">USD</option>
            </select>
          </label>
          <button className="icon-button" aria-label="Search"><Search size={19} /></button>
          <Link className="icon-button account-link" href="/account" aria-label="Account"><UserRound size={19} /></Link>
          <Link className="icon-button" href="/cart" aria-label="Shopping bag"><ShoppingBag size={19} /></Link>
        </div>
      </header>
    </>
  );
}
