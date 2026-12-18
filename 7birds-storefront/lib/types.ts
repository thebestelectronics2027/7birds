export type CountryCode = "AE" | "US";

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string; altText?: string | null } | null;
  price: Money;
  category: string;
  badge?: string;
};

export type CartLine = {
  merchandiseId: string;
  title: string;
  handle: string;
  image?: string;
  price: Money;
  quantity: number;
};
