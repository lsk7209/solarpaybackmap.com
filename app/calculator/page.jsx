import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Calculator } from "@/components/Calculator";
import { JsonLd } from "@/components/JsonLd";
import { createMetadata, DEFAULT_LASTMOD, getSiteUrl } from "@/lib/site";
import { sources } from "@/lib/solar-data";

export const metadata = createMetadata({
  title: "Solar Payback Calculator",
  description:
    "Solar payback calculator for residential systems using system size, installed cost, electricity rate, production, and export-credit assumptions.",
  path: "/calculator",
  keywords: ["solar payback calculator", "residential solar calculator", "solar savings estimate", "solar system cost", "export credit assumptions"],
});

export default function CalculatorPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Solar Payback Calculator",
          url: `${siteUrl}/calculator`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          dateModified: DEFAULT_LASTMOD,
          softwareVersion: "1.0",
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
          description:
            "A residential solar payback calculator for system size, installed cost, electricity rate, production, and export-credit assumptions.",
          featureList: [
            "System size input",
            "Installed cost per watt input",
            "Electricity rate input",
            "Production estimate input",
            "Export-credit factor scenario",
            "Simple payback and 25-year net estimate",
          ],
        }}
      />
      <section className="about-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Calculator", href: "/calculator" }]} />
          <p className="eyebrow">Calculator</p>
          <h1>Run your own conservative solar payback scenario.</h1>
          <p className="lead">Adjust the assumptions before you spend time comparing quotes.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <dl className="calculator-page-summary" aria-label="Solar payback calculator scope summary">
            <div>
              <dt>Inputs used</dt>
              <dd>System size, installed cost, retail electricity rate, production estimate, and export-credit factor.</dd>
            </div>
            <div>
              <dt>Outputs shown</dt>
              <dd>Net cost after federal credit, annual savings, simple payback, and 25-year net estimate.</dd>
            </div>
            <div>
              <dt>Best use</dt>
              <dd>Screen quote assumptions before comparing installer proposals or state-level payback rankings.</dd>
            </div>
            <div>
              <dt>Not included</dt>
              <dd>Roof shade, financing terms, tax appetite, installer variance, panel selection, and battery sizing.</dd>
            </div>
          </dl>

          <h2 className="section-title">Solar payback calculator inputs</h2>
          <p className="section-sub section-sub-spaced">
            Use your bill and quote assumptions to test whether the payback still works outside the optimistic case.
          </p>
          <Calculator />
          <section className="prose" aria-labelledby="calculator-reading-guide">
            <h2 id="calculator-reading-guide">How to read this estimate</h2>
            <p>
              This calculator is a screening tool for comparing assumptions. It does not inspect your roof, read a utility bill, select an installer, or predict the exact production of a specific address. The result is useful when the same inputs are tested across several quotes, because it makes optimistic assumptions easier to see before you spend time on a proposal.
            </p>
            <p>
              The gross-cost screen starts with system size in kilowatts, converts that value to watts, and multiplies it by the installed cost per watt used by the selected scenario. The calculator then applies its displayed 30% federal-credit scenario to show a net-cost estimate. That scenario is not a finding that a household qualifies for a credit. Check current eligibility, timing, and tax guidance with the <a href="https://www.irs.gov/credits-deductions/residential-clean-energy-credit" target="_blank" rel="noreferrer noopener">Internal Revenue Service</a> and a qualified tax professional before relying on it.
            </p>
            <p>
              Annual savings combine the system size, an annual production estimate, the retail electricity rate, and the export-credit factor. A factor of 1.0 represents a full-retail scenario in the model; a lower factor represents a more conservative value for exported production. This is why two homes with the same system size can have different results. Household usage, the timing of consumption, utility fixed charges, demand charges, battery dispatch, shade, roof orientation, equipment degradation, financing, and installer pricing can all change the real outcome.
            </p>
            <p>
              Run at least three cases before treating a result as useful: a quote case using the installer&apos;s assumptions, a conservative case with higher cost and lower production, and a local-policy case with the export value you can actually verify. If the payback changes materially between those cases, the important next step is not a more precise decimal. It is to request the missing production, tariff, interconnection, and financing details from the installer or utility.
            </p>
            <p>
              The 25-year net figure is a model output rather than a promise of savings. It is intended for side-by-side screening and should be read with the estimate disclaimer. Do not use it by itself to decide whether to borrow money, sign a contract, claim a tax benefit, or assume that a policy will remain unchanged. The <Link href="/methodology">methodology page</Link> explains the model boundaries, while the <Link href="/editorial-policy">editorial policy</Link> explains how source dates and corrections are handled.
            </p>
            <h3>Public reference points</h3>
            <p>
              The site separates generation, rate, installed-cost, and policy inputs so readers can inspect the original public reference points. These links are starting points for verification, not endorsements of a quote or an installer.
            </p>
            <ul className="trust-link-list">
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
              Public source values have review dates and may not match a current utility tariff or a current installer quote. Recheck the local source, ask what date a quote uses, and send corrections through the <Link href="/contact">contact page</Link> when a source link, label, or calculation explanation needs attention.
            </p>
            <p>
              For a reproducible comparison, save the date, unit, and value for every input beside the calculator result. Record whether the number came from a bill, a proposal, a public table, or a policy document. When an installer changes one assumption, change only that input first so the effect is visible. This simple record prevents a favorable output from being compared with a different quote basis and makes later source updates easier to audit.
            </p>
          </section>
          <nav aria-label="Calculator next steps">
            <ul className="trust-link-list">
              <li><Link href="/methodology">Review the payback methodology</Link></li>
              <li><Link href="/rankings">Compare state Worth-It rankings</Link></li>
              <li><Link href="/blog/category/policy">Read policy payback articles</Link></li>
              <li><Link href="/legal#disclaimer">Read the estimate disclaimer</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
