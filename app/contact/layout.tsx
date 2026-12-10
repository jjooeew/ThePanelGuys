import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/contact",
  "Request a Cool Room or Freezer Quote",
  "Request a quote for commercial cool room construction, insulated panel installation, freezer enclosures, repairs or maintenance. Northland to Taupō.",
);

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
