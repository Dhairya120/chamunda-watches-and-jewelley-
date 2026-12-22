import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Concierge & Contact",
  description:
    "Connect with Chamunda Watch & Jewellery concierge desk for custom chain gauges, showroom trade catalogs, and retail support.",
};

export default function ContactPage() {
  return <ContactClient />;
}
