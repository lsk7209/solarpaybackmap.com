import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { sources } from "@/lib/solar-data";
import { createMetadata, DEFAULT_LASTMOD, getSiteUrl } from "@/lib/site";

export const metadata = createMetadata({
  title: "California Solar Payback and NEM 3.0",
  description:
    "California solar payback context, Worth-It Score drivers, and NEM 3.0 policy explanation for residential rooftop solar.",
  path: "/solar/california",
  keywords: ["California solar payback", "NEM 3.0 solar", "California solar policy", "solar Worth-It Score California", "residential solar California"],
});

export default function CaliforniaPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "California Solar Payback and NEM 3.0",
          url: `${siteUrl}/solar/california`,
          description:
            "California solar payback context with policy, rate, incentive, and export-credit considerations.",
          inLanguage: "en-US",
          isAccessibleForFree: true,
          dateModified: DEFAULT_LASTMOD,
          publisher: {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "Solar Payback Map",
            url: siteUrl,
          },
          reviewedBy: {
            "@type": "Organization",
            name: "Solar Payback Map Editorial",
            url: `${siteUrl}/authors/solarpaybackmap-editorial`,
          },
          publishingPrinciples: `${siteUrl}/editorial-policy`,
          license: `${siteUrl}/legal#attribution`,
          about: ["California solar payback", "NEM 3.0", "residential solar economics"],
          citation: sources.map((source) => source.url),
        }}
      />
      <section className="about-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "California solar", href: "/solar/california" }]} />
          <p className="eyebrow">State hub</p>
          <h1>California solar payback is still strong, but NEM 3.0 changed the math.</h1>
          <p className="lead">High retail rates and strong sun help. Reduced export credits mean self-consumption and batteries matter more than they used to.</p>
        </div>
      </section>
      <div className="wrap">
        <article className="prose">
          <dl className="california-solar-scope" aria-label="California solar payback scope summary">
            <div>
              <dt>State focus</dt>
              <dd>Screen California solar payback using retail-rate pressure, sun exposure, policy context, and export-credit risk.</dd>
            </div>
            <div>
              <dt>Policy factor</dt>
              <dd>NEM 3.0 reduces the value of exported production, so self-consumption and battery economics matter more.</dd>
            </div>
            <div>
              <dt>Best use</dt>
              <dd>Compare the state-level economics before running a quote-specific calculator scenario.</dd>
            </div>
            <div>
              <dt>Not included</dt>
              <dd>Roof shade, county-level precompute, installer pricing, financing terms, and household usage shape.</dd>
            </div>
          </dl>

          <h2>Key drivers</h2>
          <dl className="stat-grid" aria-label="California solar payback screening metrics">
            <div className="stat-card"><dt className="metric">82</dt><dd className="dlabel">Worth-It Score</dd></div>
            <div className="stat-card"><dt className="metric">8-12</dt><dd className="dlabel">payback years</dd></div>
            <div className="stat-card"><dt className="metric">31.8c</dt><dd className="dlabel">sample retail rate per kWh</dd></div>
            <div className="stat-card"><dt className="metric">NEM 3.0</dt><dd className="dlabel">policy context</dd></div>
          </dl>
          <h2>Policy note</h2>
          <p>NEM 3.0 credits exported power at lower, time-varying values than the former retail-credit structure. That can extend payback for systems that export heavily.</p>
          <h2>How to use the California snapshot</h2>
          <p>
            The Worth-It Score is a compact comparison signal assembled from the state row&apos;s rate, production, installed-cost, export-credit, and policy inputs. It is not a property assessment. The displayed 8-12 year payback band is a screening range for the state-level scenario, not a promise that every California roof will reach payback in that period. Shade, roof direction, annual usage, battery operation, financing, installer pricing, and utility territory can move the result substantially.
          </p>
          <p>
            The 31.8c figure is a sample retail-rate input in the site&apos;s state data. It should not be treated as a household bill, a guaranteed future rate, or a tariff for every utility. Before using the number in a quote discussion, compare it with the current bill and the utility material for the address. Also ask whether the proposal models self-consumption, export credits, fixed charges, battery losses, degradation, and any financing cost.
          </p>
          <p>
            NEM 3.0 is a policy label in this snapshot. The practical value of exported power can depend on the utility, the interconnection arrangement, the application or approval date, the system configuration, and the household&apos;s load shape. A policy label alone cannot answer whether a battery is worthwhile or whether a particular proposal will be approved. Use this page to identify questions, then verify current requirements and tariff language before making a financial decision.
          </p>
          <h2>What can change the result</h2>
          <ul>
            <li>Retail rate, fixed charges, and the utility territory used in the quote.</li>
            <li>Roof orientation, shade, weather, system losses, and the production estimate supplied by the installer.</li>
            <li>Installed cost, maintenance, replacement assumptions, financing rate, and contract terms.</li>
            <li>How much generation the household uses directly instead of exporting.</li>
            <li>Export-credit rules, interconnection requirements, and program details at the time of application.</li>
            <li>Tax-credit eligibility and the timing of any federal or local incentive.</li>
          </ul>
          <h2>Data and source review</h2>
          <p>
            The California row keeps separate fields for the retail-rate context, installed-cost context, representative production, export-credit factor, and policy label. That separation makes it possible to test a different assumption in the calculator instead of hiding every factor inside one score. The current page uses the same public source registry as the state rankings and methodology. Each source has a specific role, and none of the organizations below endorses Solar Payback Map.
          </p>
          <ul className="trust-link-list" aria-label="California solar public source links">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer noopener">
                  {source.name}
                </a>{" "}
                — {source.role}.
              </li>
            ))}
          </ul>
          <p>
            The source registry records review dates and the policy source explicitly asks readers to verify the current utility tariff. If a link or label is outdated, report the page and supporting source through the <Link href="/contact">contact page</Link>. For model boundaries, read the <Link href="/methodology">methodology</Link>; for privacy, advertising, and attribution details, read the <Link href="/legal">legal page</Link>.
          </p>
          <h2>Practical verification sequence</h2>
          <p>
            Before treating this snapshot as useful for a home, move from the broad state context to the address-specific evidence. Keep the latest electric bill, the utility name, the proposed system size, the installer production estimate, the export-credit explanation, and the financing offer together. The comparison is much easier when every number has a unit and a date.
          </p>
          <ol>
            <li>Confirm the utility territory and compare the quoted retail rate with the bill.</li>
            <li>Ask how the proposal models self-consumption, exported energy, fixed charges, and battery losses.</li>
            <li>Check whether the production estimate includes roof orientation, shade, weather, and system losses.</li>
            <li>Separate installed price, financing, tax assumptions, and local incentives before comparing payback.</li>
            <li>Run the same inputs in the <Link href="/calculator">calculator</Link> and test a conservative case.</li>
          </ol>
          <p>
            If the installer cannot explain one of those inputs, the missing explanation is more important than the displayed score. Use the public source links as a starting point, request the current utility or program document, and keep the page&apos;s source date in your notes. That process turns the state hub into a checklist for a better question rather than a substitute for a property review.
          </p>
          <p className="disclaimer">
            Source attribution and data-use notes are listed in the{" "}
            <Link href="/legal#attribution">Solar Payback Map attribution policy</Link>.
          </p>
          <nav aria-label="California solar next steps">
            <ul className="trust-link-list">
              <li><Link href="/rankings">Inspect the state rankings</Link></li>
              <li><Link href="/calculator">Run your own assumptions in the calculator</Link></li>
            </ul>
          </nav>
        </article>
      </div>
    </>
  );
}
