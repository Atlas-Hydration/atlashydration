import type { Metadata } from "next";
export const metadata: Metadata = {
 title: "Grapefruit | Atlas Hydration",
 alternates: { canonical: "https://atlas-hydration.com/products/grapefruit" },
};
export default function FlavorPage() {
 return <main className="container" style={{ padding:"64px 20px 88px",textAlign:"center" }}>
  <h1>Grapefruit</h1><p style={{margin:"16px auto 24px"}}>A clean, refreshing twist on daily hydration. 16 sticks per pouch. Not yet available to order.</p><img src="/images/products/grapefruit/grapefruit-production-pouch.png" alt="Atlas Grapefruit Zest pouch" width={420} style={{width:"min(100%,420px)",margin:"0 auto 24px"}} />
  <p><a className="btn btn--primary" href="/#grapefruit-waitlist">Launch updates</a></p>
 </main>;
}
