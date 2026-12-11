import type { Metadata } from "next";
import { site, vattProduct } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";
import { isFilled, pageMetadata } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Terms (draft)",
  description: `Draft terms of use for the ${site.company} website.`,
  path: "/terms/",
});

export default function TermsPage() {
  const owner = isFilled(site.legal.entityName) ? site.legal.entityName : site.company;
  return (
    <LegalPage title="Terms of use">
      <p>
        These terms apply to your use of the {site.company} website at {site.url}, run by {owner}. By using the
        site you agree to them. The use of Sky Bridge is covered by the terms published on{" "}
        <a href={vattProduct.url}>{new URL(vattProduct.url).host}</a>.
      </p>

      <h2>Using this website</h2>
      <ul>
        <li>You may read, link to and share pages from this website.</li>
        <li>Do not attempt to disrupt the website, access it in ways that harm it, or misuse the contact form.</li>
      </ul>

      <h2>Content</h2>
      <p>
        We try to keep the information here accurate and current, but it is provided &ldquo;as is&rdquo;. Product
        details may change as the products develop. The {site.company} and Sky Bridge names and logos belong to {owner}.
      </p>

      <h2>Links to other sites</h2>
      <p>We are not responsible for the content of websites we link to that are run by others.</p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, {owner} is not liable for losses arising from your use of this website.
      </p>

      {isFilled(site.legal.governingLaw) && (
        <>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of {site.legal.governingLaw}.</p>
        </>
      )}

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
