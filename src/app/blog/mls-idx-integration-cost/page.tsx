import Link from 'next/link';
import GuideLayout, { GuideFaq, Src, guideMetadata } from '../../components/GuideLayout';

const SLUG = 'mls-idx-integration-cost';
export const metadata = guideMetadata(SLUG);

// Sources first checked 2026-09-29 and every figure re-checked against its page on 2026-10-09 and 2026-12-21.
const IDXB = 'https://www.idxbroker.com/compare-idx';
const SHOWCASE = 'https://showcaseidx.com/pricing/';
const BUDDY = 'https://www.buyingbuddy.com/pricing.php';
const REALTYNA = 'https://realtyna.com/mls-on-the-fly/';
const IHF = 'https://www.ihomefinder.com/platform-pricing/';
const STELLAR = 'https://www.stellarmls.com/data-delivery';
const ARMLS = 'https://armls.com/data-feeds-vendor-info';
const RECO = 'https://cdn.recolorado.com/files/data/Participant-Pricing-Schedule.pdf';
const MLSPIN = 'https://www.mlspin.com/resources/data-services';
const CREA = 'https://crea.vanillacommunity.com/discussion/73/ddf-r-technology-provider-pricing-tiers';
const TRESTLE = 'https://trestle-documentation.corelogic.com/data-pricing.html';
const MLSGRID = 'https://www.mlsgrid.com/faq';
const SIMPLYRETS = 'https://simplyrets.com/';
const REPLIERS = 'https://repliers.com/plans-and-pricing/';
const NAR_790 = 'https://www.nar.realtor/handbook-on-multiple-listing-policy/operational-issues-section-12-real-estate-transaction-standards-rets-policy-statement-790';
const RESO = 'https://www.reso.org/reso-web-api/';
const ARMLS_RETS = 'https://armls.com/rets-to-api';
const CLUTCH = 'https://clutch.co/developers/pricing';
// IDX fees by MLS: each figure read on the MLS's own page or document on 2026-12-21.
const BRIGHT_IDX = 'https://www.brightmls.com/products/idx';
const HAR_FORM = 'https://www.harconnect.com/wp-content/uploads/2024/10/2-Way-Third-Party-Services-Agreement-Blank.pdf';
const SDMLS = 'https://sdmls.com/nmsubscribers/data-access/';
const NTREIS = 'https://ntreis.net/dataaccess';
const FMLS_FEES = 'https://www.fmls.com/marketplace-pricing/';
const FMLS_INFO = 'https://fmls.com/marketplace-info';
const MRED = 'https://ww2.mredllc.com/data-delivery/idx-vow/';
const MARIS = 'https://marismls.com/news/headlines/press-release-mid-america-regional-information-systems-inc-introduces-broker-profit-sharing';

export default function Guide() {
  return (
    <GuideLayout slug={SLUG}>
      <h2>The short answer</h2>
      <p>
        MLS and IDX integration cost has four lines. These are published prices; each is sourced in the sections
        below.
      </p>
      <ul>
        <li><strong>IDX plugin or hosted IDX site:</strong> <Src href={BUDDY}>$49 per month</Src> to <Src href={IDXB}>$149 per month</Src>, which is $588 to $1,788 a year before setup and MLS pass-through fees.</li>
        <li><strong>MLS or board fee for your own feed:</strong> set by each board. A broker license runs from <Src href={ARMLS}>five free feeds</Src> (ARMLS) to <Src href={MLSPIN}>$100 per month</Src> (MLS PIN). A vendor product license runs from <Src href={MLSPIN}>$525 per month</Src> (MLS PIN) to <Src href={ARMLS}>$1,000 to $1,500 per product per month</Src> (ARMLS). See <a href="#idx-fees-by-mls">IDX fees by MLS</a>.</li>
        <li><strong>Feed platform:</strong> MLS Grid adds <Src href={MLSGRID}>no fee beyond your MLS&apos;s license fee</Src>. Trestle charges <Src href={TRESTLE}>$30 per month for broker data feeds</Src>.</li>
        <li><strong>Build:</strong> billed by the hour. Clutch reports <Src href={CLUTCH}>$25 to $49</Src> in India, <Src href={CLUTCH}>$50 to $99</Src> in the United States and <Src href={CLUTCH}>$100 to $149</Src> in Canada. There is no reliable fixed price.</li>
        <li><strong>Running it afterwards:</strong> the platform and MLS fees above recur every month or year. This guide puts no figure on maintenance work, because it depends on the number of boards and how fresh the data must be.</li>
      </ul>
      <p>
        <strong>A typical year:</strong> an agent or small brokerage using an IDX plugin pays about $588 to $1,788 at
        published prices, which is our arithmetic on the monthly plans. A brokerage or proptech company that puts MLS
        data into its own product pays the MLS license, often a feed platform, and the build, so its total depends on
        the boards and cannot be given as one range. To total the fees for your own setup, use the{' '}
        <Link href="/tools/mls-idx-cost-calculator">MLS and IDX cost calculator</Link>.
      </p>
      <p className="cp-note">Fees last checked: December 21, 2026.</p>

      <h2>MLS and IDX cost at a glance</h2>
      <p>
        Published prices, grouped by how each cost is billed. Each figure links to the page it comes from and is
        explained in the sections below. To total the fees for your own setup, use the{' '}
        <Link href="/tools/mls-idx-cost-calculator">MLS and IDX cost calculator</Link>.
      </p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>Cost</th><th>Billed</th><th>Published examples</th></tr></thead>
          <tbody>
            <tr><td>IDX plugin or hosted IDX site</td><td>Per month</td><td>From <Src href={BUDDY}>$49 per month</Src> (Buying Buddy) to <Src href={IDXB}>$149 per month</Src> (IDX Broker Elite)</td></tr>
            <tr><td>RESO Web API data vendor</td><td>Per month, per feed or connection</td><td>MLS Grid: <Src href={MLSGRID}>no fee beyond your MLS&apos;s license fee</Src>. Trestle: <Src href={TRESTLE}>$30 per month for broker data feeds</Src>. Repliers: <Src href={REPLIERS}>$199 to $399 per month</Src></td></tr>
            <tr><td>MLS license, broker use</td><td>Per month or per office per year</td><td>MLS PIN: <Src href={MLSPIN}>$100 per month</Src>. Stellar MLS: <Src href={STELLAR}>$450 per office per year</Src></td></tr>
            <tr><td>MLS license, vendor product</td><td>Per product, per month or per year</td><td>MLS PIN: <Src href={MLSPIN}>$525 per month</Src>. Stellar MLS: <Src href={STELLAR}>$7,500 per product per year</Src>. ARMLS: <Src href={ARMLS}>$1,000 to $1,500 per product per month</Src></td></tr>
            <tr><td>Custom development</td><td>Per hour</td><td>Market rates reported by Clutch: <Src href={CLUTCH}>$25 to $49</Src> (India), <Src href={CLUTCH}>$50 to $99</Src> (United States), <Src href={CLUTCH}>$100 to $149</Src> (Canada)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>First, which kind of data access do you need?</h2>
      <ul>
        <li><strong>IDX</strong> lets a broker display other brokers&apos; listings on a public website under the MLS&apos;s display rules. IDX vendors charge a subscription, and some MLSs add their own IDX fee (see the examples below).</li>
        <li><strong>VOW</strong> (virtual office website) is a registered-user site that can show more data under stricter rules, and it usually has its own fee.</li>
        <li><strong>Broker back-office</strong> feeds are for internal use such as CRMs, reporting and valuation.</li>
        <li><strong>Vendor or technology-provider</strong> licenses apply when a company sells a product built on MLS data to agents or brokers. These are typically the most expensive.</li>
      </ul>

      <h2>Option one: an IDX plugin or hosted IDX website</h2>
      <p>Published prices from IDX vendors&apos; own pricing pages:</p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>Vendor</th><th>Published price</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>IDX Broker</td><td><Src href={IDXB}>$60, $99 or $149 per month</Src> (Core, Engage, Elite)</td><td>All plans include a one-time setup fee; the amount isn&apos;t published</td></tr>
            <tr><td>Showcase IDX</td><td><Src href={SHOWCASE}>From $94.95 or $124.95 per month</Src></td><td><Src href={SHOWCASE}>No setup fee; MLS pass-through fees typically $0 to $33 per month</Src></td></tr>
            <tr><td>Buying Buddy</td><td><Src href={BUDDY}>$49 or $77 per month</Src></td><td>No setup fee</td></tr>
            <tr><td>Realtyna MLS On The Fly</td><td><Src href={REALTYNA}>$99 per month for Tier 1 MLSs, plus $850 one-time setup</Src></td><td>Other tiers depend on the MLS</td></tr>
            <tr><td>iHomefinder</td><td><Src href={IHF}>Plan prices not published</Src></td><td><Src href={IHF}>Extra MLS $25 per month (one-agent plan) or $50 per month (two or more agents)</Src></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        This route suits agents and brokerages whose main need is listings on a website. The trade-off is limited
        control: search, design and lead handling work the way the vendor built them, and the data stays inside the
        vendor&apos;s product. If you are weighing whether to move off a plugin, see{' '}
        <Link href="/blog/idx-vendor-vs-custom-build">IDX vendor or custom build: when to switch</Link>.
      </p>

      <h2>Option two: MLS data in your own product</h2>
      <h3>MLS data license fees</h3>
      <p>
        When the data goes into your own software, the MLS license is the first cost. There is no national price list:
        each board sets its own fees and rules. Some examples from published fee schedules:
      </p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>MLS</th><th>Use</th><th>Published fee</th></tr></thead>
          <tbody>
            <tr><td>Stellar MLS (Florida)</td><td>Broker back office; VOW</td><td><Src href={STELLAR}>$450 per office per year, capped at $7,500</Src> (each)</td></tr>
            <tr><td>Stellar MLS</td><td>Vendor product</td><td><Src href={STELLAR}>$7,500 per product per year, $2,500 for each additional product</Src></td></tr>
            <tr><td>ARMLS (Arizona)</td><td>Broker feeds</td><td><Src href={ARMLS}>Five free feeds per brokerage; additional feeds $150 per month each</Src></td></tr>
            <tr><td>ARMLS</td><td>Vendor product</td><td><Src href={ARMLS}>Typically $1,000 to $1,500 per product per month</Src></td></tr>
            <tr><td>REcolorado</td><td>IDX content</td><td><Src href={RECO}>$500 establishment fee, $150 per month</Src></td></tr>
            <tr><td>REcolorado</td><td>VOW or all content</td><td><Src href={RECO}>$1,500 establishment fee, $500 per month</Src></td></tr>
            <tr><td>MLS PIN (New England)</td><td>Broker</td><td><Src href={MLSPIN}>$100 per month</Src>, covering branch offices</td></tr>
            <tr><td>MLS PIN</td><td>Vendor</td><td><Src href={MLSPIN}>$525 per month</Src></td></tr>
            <tr><td>CREA DDF® (Canada)</td><td>New technology provider</td><td><Src href={CREA}>$1,500 onboarding fee</Src> (CAD), plus tiered feed fees</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        The same data can cost very different amounts depending on who licenses it and why. A brokerage using its own
        back-office feed at Stellar pays per office, while a company selling a product to agents pays a vendor fee.
        Confirm the category with each MLS before you build, because it also sets the display and refresh rules. Our guide
        on <Link href="/blog/how-to-get-mls-data-access">how to get MLS data access for your app</Link> walks through the
        licenses, broker sponsorship, agreements and approval steps.
      </p>

      <h2 id="idx-fees-by-mls">IDX fees by MLS</h2>
      <p>
        What nine MLSs publish about their own IDX and data fees, each read on the MLS&apos;s own page or document on
        December 21, 2026.
      </p>
      <div className="cp-table-wrap cp-table-wide">
        <table>
          <thead><tr><th>MLS</th><th>IDX or data fee</th><th>Who pays</th><th>Source</th><th>Checked</th></tr></thead>
          <tbody>
            <tr><td>Stellar MLS (MFRMLS)</td><td>Stellar&apos;s page gives no fee for an IDX feed. Broker back-office or VOW feed: $450 per office per year, capped at $7,500. Vendor product: $7,500 per product per year, $2,500 for each additional product.</td><td>Broker for office feeds; vendor for a vendor product</td><td><Src href={STELLAR}>Stellar MLS: data delivery</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>HAR (Houston)</td><td>IDX feed of active listings: $350 one-time setup and $500 a year. VOW feed: $500 setup and $1,200 a year. Per HAR agreement form, version 2022c; confirm current fee with HAR.</td><td>Broker</td><td><Src href={HAR_FORM}>HAR: data license agreement form</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>SDMLS (San Diego)</td><td>IDX Feed (API): $40 a month. Vendor Access Fee: $349 a month. IDX Client Access: $19 a month per agent or brokerage. Per-request fees are not published.</td><td>Vendor</td><td><Src href={SDMLS}>SDMLS: data access</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>ARMLS (Arizona)</td><td>Five free feeds per brokerage; additional feeds $150 a month each. Vendor product: typically $1,000 to $1,500 per product per month.</td><td>Broker or subscriber for extra feeds; vendor for a vendor product</td><td><Src href={ARMLS}>ARMLS: data feeds and vendor information</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>NTREIS (North Texas)</td><td>New vendor setup: $500 one-time. Then $36 per customer per month, capped at $2,400 a month. Broker Only feeds have no NTREIS fee. Trestle&apos;s platform fee is separate.</td><td>Vendor, paid through Trestle</td><td><Src href={NTREIS}>NTREIS: data access</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>FMLS (Georgia)</td><td>Third-party vendors: $250 application fee, then a monthly fee per subscribed FMLS member, $0 for the first two and $22 each for the third to tenth, falling by tier after that. Per FMLS schedule dated August 2019; confirm with FMLS.</td><td>Vendor. The application fee is waived for a member brokerage&apos;s own product</td><td><Src href={FMLS_FEES}>FMLS: vendor data access fee exhibit</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>MRED (Chicago)</td><td>Not published; confirm with the MLS. MRED sends IDX requests to MLS Grid.</td><td>Not stated</td><td><Src href={MRED}>MRED: IDX and VOW data delivery</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>MARIS (St. Louis)</td><td>Direct to Broker feed for IDX, VOW or back office: $100, $150 or $550 a month, by API requests per month. Vendor feed: $0 under 10,000 requests a month, then $200 to $1,000. Per MARIS release dated March 4, 2025; confirm current fee with MARIS.</td><td>Broker for a broker feed; vendor for a vendor feed</td><td><Src href={MARIS}>MARIS: tiered data feed release</Src></td><td>Dec 21, 2026</td></tr>
            <tr><td>Bright MLS (Mid-Atlantic)</td><td>IDX feed for an individual website or product: $10 a month, or $12.50 a month for two or more. Direct API pricing is not published.</td><td>Subscriber</td><td><Src href={BRIGHT_IDX}>Bright MLS: IDX</Src></td><td>Dec 21, 2026</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Most of these fees are charged to the vendor or the broker, not to the agent, and an IDX vendor&apos;s own
        subscription comes on top. HAR&apos;s figures are on an agreement form marked version 2022c, FMLS&apos;s schedule
        is dated 2019 and MARIS&apos;s table is from a 2025 release, so confirm those three with the MLS before you
        budget. The fee section of FMLS&apos;s vendor information page <Src href={FMLS_INFO}>states the application
        fee and the waiver</Src>.
      </p>

      <h2>MLS Grid and Trestle pricing, and other RESO Web API data vendors</h2>
      <p>
        Many MLSs deliver data through a platform or aggregator rather than directly. These add their own fees on top of
        the MLS license, or none at all:
      </p>
      <ul>
        <li><strong>Trestle (Cotality):</strong> <Src href={TRESTLE}>$30 per month for broker data feeds and $100 per month for other feeds</Src>. Technology providers pay <Src href={TRESTLE}>$100 to $175 per connection per month</Src> depending on volume, plus the MLS&apos;s own fees. Trestle says that connection fee <Src href={TRESTLE}>will increase 5% across all tiers from January 2027</Src>, to $105 to $183.</li>
        <li><strong>MLS Grid:</strong> <Src href={MLSGRID}>states that you only pay the license fee your MLS requires</Src>.</li>
        <li><strong>SimplyRETS:</strong> <Src href={SIMPLYRETS}>$49, $99 or $199 per month, plus a one-time $99 connection fee per feed</Src>.</li>
        <li><strong>Repliers:</strong> <Src href={REPLIERS}>free Preview plan, then $199, $299 or $399 per month</Src> for one MLS.</li>
      </ul>

      <h3>What does MLS Grid charge?</h3>
      <p>
        MLS Grid does not publish a price list of its own. Its FAQ says{' '}
        <Src href={MLSGRID}>you only pay the license fee required by your MLS, which MLS Grid collects on the MLS&apos;s behalf</Src>.
        So the cost of data through MLS Grid is whatever your MLS charges for your license type, under one license
        agreement and one feed for all participating MLSs you belong to. Ask your MLS for its fee schedule rather than
        looking for an MLS Grid price.
      </p>

      <h3>Is MLS or IDX data priced per user?</h3>
      <p>
        Not in any of the fee schedules cited here. The published fees are billed per month, per office, per product,
        or per feed or connection, not per user or per agent. The closest to per-agent pricing in this guide is
        iHomefinder&apos;s extra-MLS fee, which is{' '}
        <Src href={IHF}>$25 per month on the one-agent plan or $50 per month for two or more agents</Src>. Some MLSs do
        tier their vendor fees by the number of users; our guide on{' '}
        <Link href="/blog/how-to-get-mls-data-access">how to get MLS data access</Link> lists one. If a software vendor
        quotes you a per-user price, that is usually the vendor&apos;s own licensing, separate from what the MLS charges
        for data.
      </p>

      <h3>RETS is being retired</h3>
      <p>
        If you are quoted a RETS integration, ask about the RESO Web API instead. <Src href={NAR_790}>NAR MLS Policy Statement 7.90</Src> required
        REALTOR® association MLSs to implement the{' '}
        <Src href={NAR_790}>RESO Web API by June 30, 2016</Src>. RESO describes RETS as{' '}
        <Src href={RESO}>deprecated and no longer supported</Src>, and boards have been switching it off. ARMLS, for
        example, <Src href={ARMLS_RETS}>shut down RETS on December 15, 2023</Src>. New work should use the Web API; our guide to{' '}
        <Link href="/blog/reso-web-api-vs-rets">RESO Web API vs RETS</Link> covers what changes in a migration.
      </p>

      <h2>Development cost</h2>
      <p>
        Building your own search, website or data pipeline adds engineering time, and that is usually the largest cost.
        There is no reliable fixed price for &ldquo;an MLS integration&rdquo;, because the work depends on:
      </p>
      <ul>
        <li><strong>The number of MLS boards.</strong> Each has its own fields, status values and rules. Combining several means normalizing schemas and deduplicating properties listed on more than one board.</li>
        <li><strong>Freshness.</strong> Incremental sync with retries and error isolation costs more to build than a nightly import, and is usually required.</li>
        <li><strong>Search.</strong> Map search, auto-suggest and fast filtering across large datasets need a search index and caching, not just database queries.</li>
        <li><strong>What sits on top.</strong> IDX pages, a CRM, valuation or AI search each add their own scope.</li>
      </ul>
      <p>
        For a sense of market labor rates, Clutch reports that software development companies listed in India typically
        charge <Src href={CLUTCH}>$25 to $49 per hour</Src>, those in the United States{' '}
        <Src href={CLUTCH}>$50 to $99</Src>, and those in Canada <Src href={CLUTCH}>$100 to $149</Src> (<Src href={CLUTCH}>Clutch, updated September 21, 2026</Src>). Our guide to{' '}
        <Link href="/blog/cost-to-build-a-real-estate-platform">what it costs to build a real estate platform</Link>{' '}
        covers labor and infrastructure costs in more detail.
      </p>
      {/* TODO(owner): add Peregrine's own rate or typical MLS integration price here once supplied, labelled as Peregrine's rate. */}

      <h2>How the pieces fit together: an example</h2>
      <p>
        Our <Link href="/case-studies/w3re-ai-real-estate-platform">W3|re case study</Link> describes a brokerage that
        needed listings from four MLS systems (NTREIS, Stellar MLS, ARMLS and REcolorado) in one platform. That meant four
        MLS feeds, one pipeline to normalize and deduplicate the feeds, and a search layer on top, before
        any of the AI features were built. Our{' '}
        <Link href="/case-studies/scaling-real-estate-saas-platform">real estate SaaS case study</Link> shows the same
        pattern for agent IDX websites across US and Canadian boards.
      </p>

      <h2>Checklist before you budget</h2>
      <ol>
        <li>List every MLS board you need and ask each for its data license categories and fees.</li>
        <li>Decide whether the data is for IDX display, internal broker use, or a product you sell. The fee category depends on it.</li>
        <li>Ask whether each board delivers through the RESO Web API directly or through a vendor such as Trestle or MLS Grid, and what that vendor charges.</li>
        <li>Check each board&apos;s display, attribution and refresh rules, since they affect the design.</li>
        <li>Price development against the number of boards, the required freshness and the search features, not against &ldquo;one integration&rdquo;.</li>
      </ol>
      <GuideFaq slug={SLUG} items={[
  { question: 'How much does IDX cost per month?', answer: ['Published IDX plugin plans run from ', ['$49 per month', BUDDY], ' at Buying Buddy to ', ['$149 per month', IDXB], ' for IDX Broker\'s top plan. Some vendors add a one-time setup fee, and Showcase IDX notes ', ['MLS pass-through fees of typically $0 to $33 per month', SHOWCASE], '.'] },
  { question: 'How much does IDX cost per year?', answer: ['IDX plugins are billed monthly, so the yearly cost is twelve times the plan price: about $588 a year at ', ['$49 per month', BUDDY], ' and $1,788 a year at ', ['$149 per month', IDXB], ', before any setup or MLS pass-through fees. Those yearly figures are our arithmetic on the published monthly prices.'] },
  { question: 'What does MLS Grid charge?', answer: ['MLS Grid does not publish its own price list. Its FAQ says ', ['you only pay the license fee required by your MLS', MLSGRID], ', which MLS Grid collects on the MLS\'s behalf, so the cost is your MLS\'s fee for your license type.'] },
  { question: 'Is MLS data priced per user?', answer: ['Not in the fee schedules cited in this guide. They are billed per month, per office, per product, or per feed or connection. For example, Stellar MLS charges ', ['$450 per office per year', STELLAR], ' for broker back-office use, and Trestle charges ', ['$100 to $175 per connection per month', TRESTLE], ' for technology providers. Some MLSs outside this guide tier vendor fees by the number of users, so ask each board.'] },
  { question: 'What does an IDX plugin cost?', answer: ['Published plans include IDX Broker at ', ['$60, $99 or $149 per month', IDXB], ', Showcase IDX ', ['from $94.95 or $124.95 per month', SHOWCASE], ' and Buying Buddy at ', ['$49 or $77 per month', BUDDY], '. Some vendors also charge a one-time setup fee or pass MLS fees through.'] },
  { question: 'How much do MLSs charge for data feeds?', answer: ['It depends on the MLS and on how the data is used. Stellar MLS charges ', ['$450 per office per year for broker back-office use, capped at $7,500', STELLAR], ', and charges ', ['$7,500 per product per year for a vendor product', STELLAR], ', while ARMLS gives each brokerage ', ['five free feeds, with additional feeds at $150 per month each', ARMLS], '.'] },
  { question: 'Do RESO Web API data vendors add their own fees?', answer: ['Some do. Trestle charges ', ['$30 per month for broker data feeds and $100 per month for other feeds', TRESTLE], ' on top of MLS fees, while MLS Grid ', ['states that you only pay the license fee your MLS requires', MLSGRID], '.'] },
  { question: 'Should a new integration use RETS or the RESO Web API?', answer: ['The RESO Web API. RESO describes RETS as ', ['deprecated and no longer supported', RESO], ', and NAR policy required REALTOR® association MLSs to implement the ', ['RESO Web API by June 30, 2016', NAR_790], '.'] },
  { question: 'What does custom MLS integration development cost?', answer: ['There is no fixed price: it depends on the number of MLS boards, how current the data must be and the search features on top. For market labor rates, Clutch reports that software development companies in India typically charge ', ['$25 to $49 per hour', CLUTCH], ' and those in the United States ', ['$50 to $99 per hour', CLUTCH], '.'] },
]} />

      <p className="cp-note">
        Prices were taken from the vendors&apos; and MLSs&apos; public pages on September 29, 2026 and re-checked on
        October 9, 2026 and December 21, 2026. The IDX fees by MLS table was compiled on December 21, 2026. On that
        date Realtyna&apos;s page showed $425 beside its $850 setup figure. NAR&apos;s policy handbook pages required a
        member login when we re-checked, so the NAR statements here are as read on September 29. Fees change, and many
        MLSs publish different rates for brokers and vendors, so confirm current pricing with each provider.
      </p>
      <p>
        Planning an MLS or IDX project? See our <Link href="/services/mls-idx-integration">MLS &amp; IDX integration
        service</Link> or <Link href="/contact">talk to an engineer</Link>.
      </p>
    </GuideLayout>
  );
}
