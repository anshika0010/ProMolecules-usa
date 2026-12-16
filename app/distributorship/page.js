// app/distributorship/page.js
import { Anton } from "next/font/google";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import Messages from "@/lib/i18n/Messages";
import { getProductSummaries } from "@/lib/i18n/server";
import DistributorClient from "./DistributorClient";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata = getSEOMetadata("distributorship");

export default async function DistributorshipPage() {
  const jsonld = getJSONLD("distributorship");
  const products = await getProductSummaries();

  return (
    <div className={anton.variable}>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}
      <Messages ns={["distributor", "product"]}>
        <DistributorClient products={products} />
      </Messages>
    </div>
  );
}
