import { site, vatt, vattProduct } from "@/config/site";
import { JsonLd } from "./ui";

/** SoftwareApplication entry for Sky Bridge. Only facts from config; no ratings or prices. */
export function VattAppJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: vatt.name,
        description: vatt.tagline,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: vatt.operatingSystem,
        url: vattProduct.url,
        ...(vattProduct.downloadUrl ? { downloadUrl: vattProduct.downloadUrl } : {}),
        publisher: { "@type": "Organization", name: site.company, url: site.url },
      }}
    />
  );
}
