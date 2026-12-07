import type { Metadata } from "next";
export const metadata: Metadata = {
 title: "Strawberry Lemonade | Atlas Hydration",
 alternates: { canonical: "https://atlas-hydration.com/products/strawberry-lemonade" },
};
export default function FlavorPage() {
 return <main className="container" style={{ padding:"64px 20px 88px",textAlign:"center" }}>
  <h1>Strawberry Lemonade</h1><p style={{margin:"16px auto 24px"}}>This flavor is not currently available to order on our website. If you have an existing order or subscription, contact Atlas Support.</p><p><a href="mailto:support@atlas-hydration.com">Contact Atlas Support</a></p>
  <p><a className="btn btn--primary" href="/#products">Explore Grapefruit</a></p>
 </main>;
}
