import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { createMetadata, createPageJsonLd, getSiteUrl } from "@/lib/site";
import { sources } from "@/lib/solar-data";

const title = "Solar Data Privacy, Disclaimer, and Attribution";
const description =
  "Solar Payback Map privacy policy, solar estimate disclaimer, and data attribution for public electricity, cost, policy, and solar production sources.";

export const metadata = createMetadata({
  title,
  description,
  path: "/legal",
  keywords: ["solar data privacy", "Solar Payback Map disclaimer", "solar estimate attribution", "advertising cookies", "public solar data"],
});

export default function LegalPage() {
  const siteUrl = getSiteUrl();
  const legalSections = [
    {
      name: "Privacy",
      href: "/legal#privacy",
      description: "How Solar Payback Map handles homeowner contact information, analytics, and configured scripts.",
    },
    {
      name: "Advertising and cookies",
      href: "/legal#advertising",
      description: "How AdSense Auto Ads, cookies, analytics, and editorial separation are handled.",
    },
    {
      name: "Disclaimer",
      href: "/legal#disclaimer",
      description: "Why Solar Payback Map estimates are general screening information, not professional advice.",
    },
    {
      name: "Data attribution",
      href: "/legal#attribution",
      description: "How public solar production, electricity, cost, and policy sources are attributed.",
    },
  ];

  return (
    <>
      <JsonLd
        data={createPageJsonLd({
          type: "WebPage",
          name: title,
          description,
          path: "/legal",
          about: ["solar data privacy", "advertising cookies", "solar estimate disclaimer", "data attribution"],
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Solar Payback Map legal sections",
          itemListElement: legalSections.map((section, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: section.name,
            description: section.description,
            url: `${siteUrl}${section.href}`,
          })),
        }}
      />
      <section className="about-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Legal", href: "/legal" }]} />
          <p className="eyebrow">Legal</p>
          <h1>Privacy, disclaimer, and data attribution.</h1>
          <p className="lead">Plain terms for a site that does not sell solar leads.</p>
        </div>
      </section>
      <div className="wrap">
        <article className="prose">
          <dl className="legal-policy-summary" aria-label="Solar Payback Map legal policy summary">
            <div>
              <dt>Privacy position</dt>
              <dd>Solar Payback Map does not collect homeowner quote leads for resale to installers.</dd>
            </div>
            <div>
              <dt>Advertising model</dt>
              <dd>AdSense Auto Ads may run only when configured, and no manual ad slots are inserted into articles.</dd>
            </div>
            <div>
              <dt>Estimate status</dt>
              <dd>Solar payback estimates are general screening information, not financial, tax, legal, or engineering advice.</dd>
            </div>
            <div>
              <dt>Data attribution</dt>
              <dd>Public electricity, cost, production, and policy sources are named for reader verification.</dd>
            </div>
          </dl>

          <h2>Legal sections</h2>
          <nav aria-label="Solar Payback Map legal sections">
            <ul className="legal-section-list">
              {legalSections.map((section) => (
                <li key={section.href}>
                  <Link href={section.href}>{section.name}</Link>
                  <dl className="legal-section-meta" aria-label={`${section.name} legal section scope`}>
                    <div>
                      <dt>Section scope</dt>
                      <dd>{section.description}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </nav>
          <h2 id="privacy">Privacy</h2>
          <p>Solar Payback Map does not collect homeowner contact information for resale to installers. Basic analytics and advertising scripts may run only when configured through environment variables.</p>
          <h2 id="advertising">Advertising and cookies</h2>
          <p>Solar Payback Map may use Google AdSense Auto Ads when an advertising client ID is configured. Advertising and analytics providers may use cookies or similar storage to measure visits, limit fraud, and personalize or contextualize ads according to their own policies. Solar Payback Map does not place manual ad slots inside articles.</p>
          <h2 id="disclaimer">Disclaimer</h2>
          <p>Solar Payback Map publishes general information, not financial, tax, legal, or engineering advice. Estimates are screening tools and should be checked against actual quotes and current local rules.</p>
          <h2 id="attribution">Data attribution</h2>
          <p>Source labels include NREL PVWatts, U.S. EIA electricity data, LBNL Tracking the Sun, and DSIRE policy references. Solar Payback Map is independent and is not endorsed by those organizations.</p>
          <h2>How to interpret a page</h2>
          <p>
            State rankings, the calculator, and editorial pages are built for early-stage comparison. A score, rate, cost assumption, or payback band is a compact way to expose the inputs used by the site; it is not a quote for a particular roof. The state row may use an average or representative value, while a household&apos;s utility, roof, usage pattern, financing, and equipment will be different. Read the assumptions and the source date before comparing two pages.
          </p>
          <p>
            The calculator is deliberately limited. It does not collect a homeowner&apos;s contact details for an installer marketplace, and it does not promise production, approval, savings, tax treatment, or a particular export-credit outcome. A displayed result should be checked against a utility tariff, an installer&apos;s production model, financing terms, and any current program rules that apply to the property. The public source links below are provided so a reader can perform that check independently.
          </p>
          <p>
            Policy labels such as net metering, net billing, or a named program are context for the model, not a substitute for the current utility document. Rules can depend on utility territory, application date, system size, interconnection status, and whether a battery or other equipment is included. When a page says to verify a current tariff, that is a real boundary of the data rather than a guarantee that the source will produce the same result as the site.
          </p>
          <h2>Source review and corrections</h2>
          <p>
            The editorial workflow keeps source roles separate: NREL is used for generation modeling, the U.S. Energy Information Administration for electricity-rate context, Lawrence Berkeley National Laboratory for installed-cost context, and DSIRE for state incentive and policy references. A source label describes the role it plays in the model; it does not mean that the source reviewed or approved Solar Payback Map. The site remains independent from the organizations named in its attribution.
          </p>
          <p>
            Source values are snapshots. If a public table changes, a utility publishes a new tariff, or a policy page moves, the displayed estimate may need a later review. Readers can report a broken link, an outdated label, or a calculation explanation through the <Link href="/contact">contact page</Link>. Include the page URL and the source that should be checked so the correction can be reproduced. Editorial updates should preserve the original boundary of the page and should not turn a general estimate into individualized advice.
          </p>
          <ul className="trust-link-list" aria-label="Solar Payback Map public source links">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer noopener">
                  {source.name}
                </a>{" "}
                — {source.role}.
              </li>
            ))}
          </ul>
          <h2>External services and reader choices</h2>
          <p>
            Analytics and advertising scripts are optional configuration points in the application. When enabled, a provider may set cookies or similar storage under its own policies. Solar Payback Map does not manually insert ad slots into articles and does not sell homeowner quote leads to installers. Readers who do not want to rely on an advertising or analytics explanation should review the relevant provider documentation and use the site only as general public information.
          </p>
          <p>
            Links to public sources and other websites take the reader outside Solar Payback Map. Check the destination address, publication date, and local applicability there. The presence of an external link is not a recommendation, partnership, or promise that the linked site will remain available. Questions about privacy, corrections, or the site&apos;s editorial boundary can be sent through the contact route listed above.
          </p>
          <h2>Reader checklist</h2>
          <ol>
            <li>Read the page&apos;s assumptions and source date.</li>
            <li>Compare the displayed rate and export-credit treatment with the current utility material.</li>
            <li>Test conservative production, cost, and financing scenarios rather than relying on one output.</li>
            <li>Ask a qualified installer, utility, tax professional, or other appropriate professional for property-specific questions.</li>
            <li>Report a broken source or factual correction with the page URL and supporting reference.</li>
          </ol>
          <h2>Where to go next</h2>
          <nav aria-label="Legal next steps">
            <ul className="trust-link-list">
              <li>
                <Link href="/contact">Contact Solar Payback Map about corrections or privacy questions</Link>
              </li>
              <li>
                <Link href="/editorial-policy">Review Solar Payback Map editorial standards</Link>
              </li>
              <li>
                <Link href="/methodology">Check the solar estimate methodology</Link>
              </li>
              <li>
                <Link href="/content-manifest">Browse the published content manifest</Link>
              </li>
            </ul>
          </nav>
        </article>
      </div>
    </>
  );
}
