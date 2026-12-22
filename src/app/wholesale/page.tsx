import type { Metadata } from "next";
import { WholesaleClient } from "./WholesaleClient";

export const metadata: Metadata = {
  title: "Wholesale B2B Trade Program",
  description:
    "Partner directly with Chamunda Watch & Jewellery for sealed BIS 925 silver chains, GST billing, and up to 29% showroom trade margins.",
};

export default function WholesalePage() {
  return <WholesaleClient />;
}
