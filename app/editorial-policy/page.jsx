import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { createMetadata, createPageJsonLd } from "@/lib/site";

const title = "Solar Payback Editorial Policy";
const description =
  "Solar payback editorial policy for Solar Payback Map, including source standards, review rules, independence, corrections, and advertising separation.";

export const metadata = createMetadata({
  title,
  description,
  path: "/editorial-policy",
  keywords: ["solar payback editorial policy", "Solar Payback Map source standards", "solar corrections policy", "advertising separation", "editorial independence"],
});

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd
        data={createPageJsonLd({
          type: "WebPage",
          name: title,
          description,
          path: "/editorial-policy",
          about: ["solar payback editorial standards", "source review", "advertising separation"],
        })}
      />
      <section className="about-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Editorial policy", href: "/editorial-policy" }]} />
          <p className="eyebrow">Editorial Policy</p>
          <h1>How Solar Payback Map reviews solar payback content before publication.</h1>
          <p className="lead">
            Solar Payback Map publishes solar payback explainers for homeowners who need conservative
            decision guidance before they trust a quote, incentive claim, or savings estimate.
          </p>
        </div>
      </section>
      <div className="wrap">
        <article className="prose">
          <dl className="editorial-policy-summary" aria-label="Solar Payback Map editorial policy summary">
            <div>
              <dt>Editorial independence</dt>
              <dd>No homeowner lead sales, installer referral payments, or ad influence over conclusions.</dd>
            </div>
            <div>
              <dt>Source basis</dt>
              <dd>Solar payback claims prioritize public data, tariff documents, incentive records, and regulator material.</dd>
            </div>
            <div>
              <dt>Update standard</dt>
              <dd>Material source, incentive, tariff, or policy changes trigger article-date and section reviews.</dd>
            </div>
            <div>
              <dt>Reader action</dt>
              <dd>Corrections should include the article URL, exact claim, changed public source, and affected assumption.</dd>
            </div>
          </dl>

          <h2>Independence</h2>
          <p>
            Solar Payback Map does not sell homeowner leads, operate an installer marketplace, or accept
            referral payments tied to a reader choosing solar. Advertising is separated from
            editorial decisions, and Auto Ads are not allowed to change our conclusions.
          </p>

          <h2>Source standards</h2>
          <p>
            Articles prioritize public primary sources such as NREL, EIA, LBNL, DSIRE, utility
            tariff documents, state policy pages, and regulator material. When a topic depends on a
            local rate plan or incentive rule, the article should name that uncertainty instead of
            presenting a single payback number as final.
          </p>
          <p>
            The editorial review notes whether a claim is based on production modeling, residential
            electricity prices, installed-cost research, incentive policy, or a utility tariff. Those
            categories are kept visible because a homeowner may need to challenge a quote assumption
            in a different place: production with site and shade details, bill savings with the
            electric rate plan, net cost with incentive eligibility, and export value with the local
            interconnection or tariff rule.
          </p>
          <ul className="source-list" aria-label="Solar Payback Map editorial source references">
            <li><a href="https://pvwatts.nrel.gov/" target="_blank" rel="noopener noreferrer external">NREL PVWatts for production-model context</a></li>
            <li><a href="https://www.eia.gov/electricity/" target="_blank" rel="noopener noreferrer external">U.S. EIA electricity data for rate context</a></li>
            <li><a href="https://emp.lbl.gov/tracking-the-sun" target="_blank" rel="noopener noreferrer external">LBNL Tracking the Sun for installed-cost context</a></li>
            <li><a href="https://www.dsireusa.org/" target="_blank" rel="noopener noreferrer external">DSIRE for incentive and policy references</a></li>
          </ul>

          <h2>Review process</h2>
          <ul className="review-process-list" aria-label="Editorial review process requirements">
            <li>Every publish-ready article must include a direct answer, internal links, external sources, and a homeowner next step.</li>
            <li>Solar payback claims are written as ranges or decision checks unless the source supports a fixed value.</li>
            <li>Policy, rate, incentive, battery, and finance articles receive FAQ checks for question-led search intent.</li>
            <li>Scheduled articles are visible only after their publication time and are added to sitemap and RSS feeds dynamically.</li>
          </ul>

          <h2>What an article should not imply</h2>
          <p>
            A source-backed article should distinguish a public average from a household fact, a policy description from an eligibility decision, and a model output from a financial recommendation. It should not imply that a named source has reviewed Solar Payback Map, that an advertiser can influence a conclusion, or that a payback band guarantees a return for a particular property. Where the evidence is incomplete, the article should say what is unknown and give the reader a practical verification step.
          </p>
          <p>
            The same rule applies to tools and rankings. A calculator can expose an equation, but it cannot perform a roof inspection or determine a tax position. A state ranking can organize public inputs, but it cannot choose a system size, installer, financing product, or utility tariff. Editorial pages therefore keep the assumptions, limits, source date, and next action close to the claim instead of hiding them in a generic footer.
          </p>
          <h3>Claim review questions</h3>
          <ol>
            <li>Can the reader identify the exact public source and the role it plays?</li>
            <li>Is the number dated, labeled as an average or scenario, and separated from a property-specific promise?</li>
            <li>Does the page explain which local or household facts could change the conclusion?</li>
            <li>Is there an internal next step and a clear correction path?</li>
            <li>Would the wording remain accurate if an advertiser or referral relationship changed?</li>
          </ol>
          <p>
            These questions are also used when refreshing older pages. A rewrite should preserve useful source context, remove unsupported certainty, and make the smallest correction needed to restore a traceable claim. Adding words without improving the evidence trail is not considered an editorial improvement.
          </p>
          <p>
            A finished review also checks the reader&apos;s next action. The page should make clear whether the reader needs a current tariff, a production document, a quote comparison, a tax-eligibility question, or a correction request. That distinction keeps a general educational page useful without turning it into a lead form or a personalized recommendation.
          </p>

          <h2>Corrections and updates</h2>
          <p>
            If a public source changes, an incentive expires, or a utility tariff materially changes
            the decision frame, Solar Payback Map updates the article date and revises the affected section.
            Readers can use the source list in each article to verify the public records behind the
            claim.
          </p>
          <h3>Correction request checklist</h3>
          <ul className="correction-checklist" aria-label="Editorial correction request details to include">
            <li>Include the article URL and the exact claim that may need review.</li>
            <li>Link the public source, tariff, incentive page, or regulator document that changed.</li>
            <li>Explain whether the issue affects a number, date, eligibility rule, policy summary, or quote-risk recommendation.</li>
          </ul>
          <p>
            Send correction and source-review requests through the{" "}
            <Link href="/contact">Solar Payback Map contact path</Link>. Material corrections update the
            article date and keep the source trail visible.
          </p>

          <h2>Where to go next</h2>
          <nav aria-label="Editorial policy next steps">
            <ul className="trust-link-list">
              <li><Link href="/methodology">Review the methodology</Link></li>
              <li><Link href="/about">Read the about page</Link></li>
              <li><Link href="/blog">Browse the solar payback journal</Link></li>
              <li><Link href="/legal#advertising">Read the advertising disclosure</Link></li>
            </ul>
          </nav>
        </article>
      </div>
    </>
  );
}
