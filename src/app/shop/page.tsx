import type { Metadata } from "next";
import { ShopClient } from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop Collections",
  description:
    "Browse BIS 925 hallmarked diamond-cut sterling silver chains, hand-hammered kadas, sovereign watches, and direct wholesale lots.",
};

export default function ShopPage() {
  return <ShopClient />;
}
