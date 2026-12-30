import Link from 'next/link';
import GuideLayout, { GuideFaq, Src, guideMetadata } from '../../components/GuideLayout';

const SLUG = 'investor-portal-security-checklist';
export const metadata = guideMetadata(SLUG);

// Every quoted source re-read 2026-12-30. ASVS requirement numbers are from version 5.0.0
// (tag v5.0.0 on GitHub). This page covers what a portal must have; what to ask a provider is in
// investor-portal-provider-security-questions. Case-study facts are as the case-study page states them.
const ASVS = 'https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/';
const ASVS_ABOUT = `${ASVS}0x03-What-is-the-ASVS.md`;
const ASVS_PROJECT = 'https://asvs.owasp.org/';
const ASVS_CERT = `${ASVS}0x04-Assessment_and_Certification.md`;
const V2 = `${ASVS}0x11-V2-Validation-and-Business-Logic.md`;
const V5 = `${ASVS}0x14-V5-File-Handling.md`;
const V6 = `${ASVS}0x15-V6-Authentication.md`;
const V7 = `${ASVS}0x16-V7-Session-Management.md`;
const V8 = `${ASVS}0x17-V8-Authorization.md`;
const V12 = `${ASVS}0x21-V12-Secure-Communication.md`;
const V14 = `${ASVS}0x23-V14-Data-Protection.md`;
const V16 = `${ASVS}0x25-V16-Security-Logging-and-Error-Handling.md`;
const TOP10 = 'https://top10.owasp.org/2025/';
const A01 = 'https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/';
const A07 = 'https://top10.owasp.org/2025/A07_2025-Authentication_Failures/';
const A09 = 'https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/';
const NIST_B = 'https://pages.nist.gov/800-63-4/sp800-63b.html';
const NIST_HOME = 'https://pages.nist.gov/800-63-4/';
const EDPB_TRANSFERS = 'https://www.edpb.europa.eu/sme/be-compliant/international-data-transfers_en';
const PROVIDER_QUESTIONS = '/blog/investor-portal-provider-security-questions';

export default function Guide() {
  return (
    <GuideLayout slug={SLUG}>
      <h2>What does a secure investor portal need?</h2>
      <p>A secure investor portal needs these twelve things. Each has a test in the <a href="#copy-checklist">table near the end</a>.</p>
      <ol style={{ listStyle: 'decimal' }}>
        <li><strong>Multi-factor sign-in</strong> for every account, including staff and administrators.</li>
        <li><strong>Access by entity, role and document</strong>, so each investor sees only their own funds and files.</li>
        <li><strong>Permission checks on the server</strong> for every record and file, not only in the interface.</li>
        <li><strong>Encryption</strong> in transit and at rest, backups included.</li>
        <li><strong>Short-lived download links</strong> and limits on bulk export.</li>
        <li><strong>Watermarks</strong> that name the investor on each viewed or downloaded copy.</li>
        <li><strong>An audit trail</strong> of every sign-in, view, download, permission change and admin action.</li>
        <li><strong>Logs nobody can edit</strong>, with a set retention period and an export you can run yourself.</li>
        <li><strong>Session limits</strong>, and access that ends at once when a person leaves.</li>
        <li><strong>A second approver</strong> for capital calls and changes to bank details.</li>
        <li><strong>A known data location</strong>, restores that have been tested, and deletion rules.</li>
        <li><strong>A penetration test</strong> before launch and after major changes.</li>
      </ol>
      <p>
        The list applies equally to a portal you buy and one you commission. If you are choosing a provider, use
        our <Link href={PROVIDER_QUESTIONS}>security questions to ask an investor portal provider</Link>. If you
        are not sure you need a portal yet, start with{' '}
        <Link href="/blog/investor-portal-vs-file-sharing">investor portal vs file sharing</Link>.
      </p>

      <h2 id="audit-features">What audit features does a secure investor portal need?</h2>
      <p>
        A secure investor portal needs an audit trail that records who opened, downloaded or changed what, when and
        from where, and that nobody can quietly alter. The features to require:
      </p>
      <ul className="cp-checklist">
        <li><strong>Document access:</strong> every view, download, export, signature and share, with the document ID and version.</li>
        <li><strong>Identity:</strong> the user, the entity they acted for, their role, and whether they acted as a delegate.</li>
        <li><strong>Time and place:</strong> a timestamp in UTC or with an offset, from synchronized clocks (<Src href={V16}>v5.0.0-16.2.2</Src>), plus IP address and device or session identifier.</li>
        <li><strong>Permission changes:</strong> who granted, changed or removed access, for whom, with the old and new value.</li>
        <li><strong>Sign-ins:</strong> <Src href={V16}>successful and unsuccessful attempts</Src> (v5.0.0-16.3.1), with an alert for unusual ones, such as <Src href={V6}>an unusual location or client</Src> (v5.0.0-6.3.5).</li>
        <li><strong>Refusals:</strong> blocked requests as well as allowed ones. The Top 10 advises: <Src href={A01}>log access control failures and alert admins when appropriate</Src>.</li>
        <li><strong>Administrator actions:</strong> role grants, delegation, account disablement, document replacement, and impersonation if the product has it.</li>
        <li><strong>Watermark ID:</strong> the identifier printed on any file that left the system.</li>
        <li><strong>Export:</strong> an extract by investor, document or date range that your team or auditor can run without an engineer.</li>
        <li><strong>Retention:</strong> a written period for keeping logs. ASVS asks for an inventory that states <Src href={V16}>for how long logs are kept</Src> (v5.0.0-16.1.1).</li>
        <li><strong>Tamper resistance:</strong> logs <Src href={V16}>protected from unauthorized access</Src> that cannot be modified (v5.0.0-16.4.2), sent <Src href={V16}>to a logically separate system</Src> so a breach of the portal does not reach them (v5.0.0-16.4.3).</li>
      </ul>
      <p>
        Keep passwords and session tokens out of the log itself (v5.0.0-16.2.5). An audit trail that leaks
        credentials becomes a second problem.
      </p>

      <h2>How do you prove who accessed which documents?</h2>
      <p>
        During fundraising the question is usually narrow: which prospective investors opened this version of the
        offering memorandum, and when? To answer it months later, the portal has to tie three records together: a
        named account, a specific document version, and a watermark ID on the copy that person received.
      </p>
      <p>
        That rules out shared logins and &ldquo;anyone with the link&rdquo; data rooms, because neither identifies a
        person. Give each prospect an individual account, log the view as well as the download, and keep every
        version of a document you replace. The report you want is one row per access: name, firm, document,
        version, time and watermark ID. It should come from the{' '}
        <a href="#audit-features">audit features above</a>, not from someone&apos;s inbox.
      </p>
      <p>
        One limit to state plainly: a log proves that an account opened a file, not that the person read it, or that
        nobody was looking over their shoulder.
      </p>

      <h2>How do you limit each investor to their own data?</h2>
      <p>
        Every other control depends on a written answer to &ldquo;who may see what&rdquo;. ASVS asks for this as
        documentation first: rules for{' '}
        <Src href={V8}>function-level and data-specific access based on consumer permissions and resource attributes</Src>{' '}
        (v5.0.0-8.1.1), and at Level 2 <Src href={V8}>field-level access restrictions, both read and write</Src>{' '}
        (v5.0.0-8.1.2).
      </p>
      <p>
        In an LP portal the unit of permission is the investing entity, not the person. One person may act for a
        fund commitment, a co-investment and an SPV, and one entity may have several people acting for it. Our{' '}
        <Link href="/case-studies/proptech-investor-portal">investor portal case study</Link> describes a model of
        this kind: six role types (LP, GP, Family Office Admin, Legal, Auditor, IR Team) with entity-level
        permissions covering fund, co-invest and SPV participation, enforced at the API level and not only in the
        interface. The table below is a starting point for writing your own; the role names are from that case
        study, and the cells are questions to settle, not a description of that system.
      </p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>Role</th><th>Scope to define</th><th>Decide explicitly</th></tr></thead>
          <tbody>
            <tr><td><strong>LP</strong></td><td>Own entities only: statements, tax documents, notices, capital account</td><td>Can one login hold several entities? Who approves adding one?</td></tr>
            <tr><td><strong>Family office admin</strong></td><td>Delegated access to named entities</td><td>Read-only or able to sign? Who grants and revokes the delegation, and is the LP told?</td></tr>
            <tr><td><strong>GP</strong></td><td>Funds and deals they manage</td><td>All investors in those funds, or aggregate figures only?</td></tr>
            <tr><td><strong>IR team</strong></td><td>Publish documents, manage investor records</td><td>Can one person both prepare and release a capital call, or does release need a second person?</td></tr>
            <tr><td><strong>Legal</strong></td><td>Offering and subscription documents</td><td>Access to investor tax documents: yes or no?</td></tr>
            <tr><td><strong>Auditor</strong></td><td>Read-only, time-limited, named funds</td><td>Expiry date set when the account is created; export allowed or view only?</td></tr>
          </tbody>
        </table>
      </div>

      <p>With the roles settled, five controls keep each investor inside their own boundary:</p>
      <ul className="cp-checklist">
        <li><strong>Entity scope:</strong> every query and file request is filtered by the entities the signed-in person may act for.</li>
        <li><strong>Document-level permission:</strong> being in a fund does not open every document in it. Side letters and tax forms need their own rule.</li>
        <li><strong>Watermarking:</strong> each copy carries the identity of the investor who opened it.</li>
        <li><strong>Link expiry:</strong> a download link stops working soon after it is issued, so a forwarded one is of little use.</li>
        <li><strong>MFA and single sign-on:</strong> a second factor for investors; SSO for your own staff, so leaving the firm also closes the portal.</li>
      </ul>

      <h2>Threats, controls and the standard behind each</h2>
      <p>
        The detailed version, for whoever builds or tests the portal.
        ASVS numbers are version 5.0.0; the level each requirement first applies at is in brackets.
      </p>
      <div className="cp-table-wrap cp-table-wide">
        <table>
          <thead><tr><th>Threat</th><th>Control</th><th>Standard</th><th>How to verify</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>An investor opens another investor&apos;s document by changing an ID in the URL</strong></td>
              <td>Every request for a record or file checks that this user has explicit permission to that item</td>
              <td><Src href={V8}>v5.0.0-8.2.2</Src> [L1]: data-specific access restricted to consumers with explicit permissions, to mitigate insecure direct object reference. The Top 10 lists <Src href={A01}>viewing someone else&apos;s account by providing its unique identifier</Src> as a common failure</td>
              <td>Log in as investor A, request investor B&apos;s document ID and statement ID directly. Expect a refusal and a log entry</td>
            </tr>
            <tr>
              <td><strong>Rules exist in the interface but not on the server</strong></td>
              <td>Authorization enforced in the API or service layer; default is deny</td>
              <td><Src href={V8}>v5.0.0-8.3.1</Src> [L1]: rules enforced at a trusted service layer, not client-side JavaScript. Top 10: <Src href={A01}>except for public resources, deny by default</Src></td>
              <td>Call each API route with a low-privilege token, ignoring the interface</td>
            </tr>
            <tr>
              <td><strong>A user sees a field they should not</strong> (another LP&apos;s commitment, a tax ID)</td>
              <td>Field-level rules; return only the fields the role needs</td>
              <td><Src href={V8}>v5.0.0-8.2.3</Src> [L2]: field-level access restricted to consumers with explicit permissions</td>
              <td>Compare the raw API response for each role against the access model</td>
            </tr>
            <tr>
              <td><strong>One client firm&apos;s data reaches another</strong> (a portal product serving several sponsors)</td>
              <td>Tenant identifier enforced on every query and every storage path; separate encryption keys or buckets where the risk warrants</td>
              <td><Src href={V8}>v5.0.0-8.4.1</Src> [L2]: multi-tenant applications use cross-tenant controls so operations never affect tenants the consumer has no permission to interact with</td>
              <td>Ask how tenant separation is enforced and tested; run the ID-swap test across two tenants</td>
            </tr>
            <tr>
              <td><strong>Account takeover with a reused or guessed password</strong></td>
              <td>Multi-factor authentication for every user; passwords checked against breached lists; rate limiting</td>
              <td><Src href={V6}>v5.0.0-6.3.3</Src> [L2]: multi-factor, or a combination of single-factor mechanisms, must be used. <Src href={V6}>v5.0.0-6.2.12</Src> [L2]: passwords checked against a set of breached passwords. Top 10: <Src href={A07}>missing or ineffective multi-factor authentication</Src></td>
              <td>Try to log in with a password only; try a known-breached password at sign-up</td>
            </tr>
            <tr>
              <td><strong>Password reset or lost-device recovery bypasses the second factor</strong></td>
              <td>Reset keeps MFA in force; no security questions</td>
              <td><Src href={V6}>v5.0.0-6.4.3</Src> [L2]: reset must not bypass enabled multi-factor mechanisms. <Src href={V6}>v5.0.0-6.4.2</Src> [L1]: no password hints or secret questions</td>
              <td>Walk through &ldquo;forgot password&rdquo; and &ldquo;lost my phone&rdquo; as a tester; note what the help desk will accept</td>
            </tr>
            <tr>
              <td><strong>A session left open on a shared or stolen device</strong></td>
              <td>Inactivity and absolute timeouts; server-side logout; users and admins can end sessions</td>
              <td><Src href={V7}>v5.0.0-7.3.1 and 7.3.2</Src> [L2]: inactivity timeout and absolute maximum session lifetime. <Src href={V7}>v5.0.0-7.4.1</Src> [L1]: no further use of a session after termination</td>
              <td>Log out, then replay the old session cookie against the API</td>
            </tr>
            <tr>
              <td><strong>Departed staff or a removed delegate keeps access</strong></td>
              <td>Disabling an account ends its sessions at once; permission changes apply immediately</td>
              <td><Src href={V7}>v5.0.0-7.4.2</Src> [L1]: terminate all active sessions when an account is disabled or deleted</td>
              <td>Disable a logged-in test account and watch its next request</td>
            </tr>
            <tr>
              <td><strong>A document link is forwarded</strong></td>
              <td>Downloads go through an authorization check; any direct storage link is short-lived and issued per request; nothing sensitive is cached</td>
              <td><Src href={V14}>v5.0.0-14.2.1</Src> [L1]: the URL and query string do not contain sensitive information such as a session token. <Src href={V14}>v5.0.0-14.3.2</Src> [L2]: anti-caching headers so sensitive data is not cached in browsers</td>
              <td>Copy a download link into a private browser window; note how long it works</td>
            </tr>
            <tr>
              <td><strong>A confidential document leaks and cannot be traced</strong></td>
              <td>Per-investor watermark applied at view or download; access logged with the same identifier</td>
              <td>No requirement in the standards cited here covers watermarking; it is a deterrent and a tracing aid, not access control</td>
              <td>Download the same file as two investors and compare; find both events in the log</td>
            </tr>
            <tr>
              <td><strong>Nobody can show who accessed what</strong></td>
              <td>Log every sign-in, refusal and sensitive-document access with who, what, when and where; keep logs where the application cannot alter them</td>
              <td><Src href={V16}>v5.0.0-16.2.1</Src> [L2]: each entry includes when, where, who, what. <Src href={V16}>v5.0.0-16.3.1 and 16.3.2</Src> [L2]: authentication operations and failed authorization attempts are logged. <Src href={V16}>v5.0.0-16.4.2</Src> [L2]: logs protected from unauthorized access and cannot be modified. Top 10: <Src href={A09}>an audit trail with integrity controls, such as append-only database tables</Src></td>
              <td>Ask for the log of one named document over one quarter; ask who can delete a log entry</td>
            </tr>
            <tr>
              <td><strong>A capital call or wire-detail change is released by one compromised account</strong></td>
              <td>Re-authentication before the action; a second person approves release</td>
              <td><Src href={V7}>v5.0.0-7.5.3</Src> [L3]: further authentication before highly sensitive transactions. <Src href={V2}>v5.0.0-2.3.5</Src> [L3]: high-value business logic flows require multi-user approval</td>
              <td>As a single IR user, try to change bank details and send a notice in one session</td>
            </tr>
            <tr>
              <td><strong>Bulk scraping through a valid account</strong></td>
              <td>Rate limits and alerts on unusual download volume; export is a permission, not a default</td>
              <td><Src href={V2}>v5.0.0-2.4.1</Src> [L2]: anti-automation controls against excessive calls that could lead to data exfiltration</td>
              <td>Script 500 document requests on a test account; see what is blocked and who is alerted</td>
            </tr>
            <tr>
              <td><strong>A malicious file is uploaded</strong> (signed subscription documents, KYC files)</td>
              <td>Allowed types and sizes enforced; content checked against extension; files scanned</td>
              <td><Src href={V5}>v5.0.0-5.2.2</Src> [L1]: extension and content validated. <Src href={V5}>v5.0.0-5.4.3</Src> [L2]: files from untrusted sources scanned by antivirus</td>
              <td>Upload a renamed executable and an oversized file</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Authentication and session settings to ask for</h2>
      <p>
        NIST SP 800-63B-4 gives concrete numbers. Its second assurance level, AAL2, requires{' '}
        <Src href={NIST_B}>proof of possession and control of two distinct authentication factors</Src>, which is
        the sensible floor for a portal holding tax documents and bank details.
      </p>
      <ul className="cp-checklist">
        <li>Multi-factor sign-in for every account, with <Src href={NIST_B}>at least one phishing-resistant option offered</Src>, as NIST requires of verifiers at AAL2.</li>
        <li>Email is not a second factor: NIST says <Src href={NIST_B}>email shall not be used for out-of-band authentication</Src>.</li>
        <li>SMS codes only alongside a stronger option. ASVS allows them only when <Src href={V6}>alternate stronger methods, such as time-based one-time passwords, are also offered</Src> (v5.0.0-6.6.1).</li>
        <li>Passwords that are one of two factors: <Src href={NIST_B}>a minimum of eight characters</Src>; passwords used alone, <Src href={NIST_B}>a minimum of 15</Src>.</li>
        <li>No composition rules and no forced periodic change: verifiers <Src href={NIST_B}>shall not impose other composition rules</Src> and <Src href={NIST_B}>shall not require subscribers to change passwords periodically</Src>, but must force a change on evidence of compromise.</li>
        <li>New passwords checked against <Src href={NIST_B}>a blocklist of commonly used, expected or compromised passwords</Src>.</li>
        <li>Password managers and paste allowed: verifiers <Src href={NIST_B}>shall allow the use of password managers and autofill</Src>.</li>
        <li>Session limits written down. NIST&apos;s AAL2 figures are <Src href={NIST_B}>an overall timeout of no more than 24 hours and an inactivity timeout of no more than 1 hour</Src>. ASVS asks that any deviation from NIST&apos;s re-authentication requirements <Src href={V7}>be documented with a justification</Src> (v5.0.0-7.1.1).</li>
        <li>Re-authentication before changing email, phone or MFA settings (<Src href={V7}>v5.0.0-7.5.1</Src>), and a way for users to <Src href={V7}>view and end their active sessions</Src> (v5.0.0-7.5.2).</li>
        <li>Single sign-on for your own staff, if you use it, with session lifetime and sign-out behavior documented (<Src href={V7}>v5.0.0-7.1.3</Src>).</li>
      </ul>

      <h2>Documents: storage, links, watermarks and export</h2>
      <ul className="cp-checklist">
        <li>Classify document types by sensitivity before building: ASVS asks that <Src href={V14}>all sensitive data be identified and classified into protection levels</Src> (v5.0.0-14.1.1), each with documented requirements for encryption, retention and logging (v5.0.0-14.1.2).</li>
        <li>Store files outside any public path, encrypted at rest, and serve them only after the permission check for that entity and document.</li>
        <li>If storage links are used, treat each as a password: issued per request, short-lived, never emailed. A signed link carries its own access, so its lifetime is the control.</li>
        <li>Notification emails say a document is ready and link to the login page. They do not attach the document.</li>
        <li>Watermark at the moment of access with the investor&apos;s identity, a timestamp and an ID that also appears in the audit log. The case study describes this arrangement: each document viewed or downloaded is watermarked with the investor&apos;s name, access timestamp and a unique tracking ID.</li>
        <li>Decide per document type whether download is allowed or view-only, and say plainly that view-only does not stop a screenshot.</li>
        <li>Make bulk export a separate permission with its own log entry and alert.</li>
        <li>Keep versions. A replaced K-1 or notice stays retrievable, with a record of who replaced it.</li>
        <li>Set retention: ASVS expects that <Src href={V14}>outdated or unnecessary sensitive data is deleted on a defined schedule</Src> (v5.0.0-14.2.7, Level 3). What you must keep, and for how long, is a question for counsel.</li>
      </ul>

      <h2>E-signature and capital call flows</h2>
      <ul className="cp-checklist">
        <li>The signer is authenticated in the portal before the signing session starts; the signing link is not usable by whoever holds the email.</li>
        <li>Steps cannot be skipped or replayed: ASVS requires that flows run <Src href={V2}>in the expected sequential step order and without skipping steps</Src> (v5.0.0-2.3.1).</li>
        <li>The signed file, its completion certificate and the signer&apos;s portal identity are stored together and logged.</li>
        <li>Callbacks from the e-signature provider are verified as coming from that provider before the portal marks anything as signed.</li>
        <li>A delegate&apos;s right to view is separate from a right to sign.</li>
        <li>Bank and wire details are never changed on the strength of an email. Changes need re-authentication and a second approver, and the investor is notified through a channel already on file.</li>
        <li>A capital call notice is released only after a second person approves it, and every recipient list is derived from the cap table, not typed.</li>
      </ul>
      <p>
        Whether a given electronic signature is valid for a given document in a given jurisdiction is a legal
        question. Ask counsel; this guide does not answer it.
      </p>

      <h2>Data residency, backups and retention</h2>
      <p>
        Private equity and real estate funds often have investors in several countries, so &ldquo;where is the
        data?&rdquo; needs an answer for four things, not one: documents, databases, backups and logs. Decide each of
        these before the portal holds real records:
      </p>
      <ul className="cp-checklist">
        <li><strong>Region:</strong> the country and hosting provider for each of the four, and whether you can choose it.</li>
        <li><strong>Remote access:</strong> whether support staff in another country can open the data. For investors&apos; personal data under the GDPR this matters: the European Data Protection Board counts it as a transfer when data is <Src href={EDPB_TRANSFERS}>made available to another organisation in a country outside the EEA</Src>.</li>
        <li><strong>Backups:</strong> how often they run, how long they are kept, and when a restore was last tested.</li>
        <li><strong>Retention:</strong> a period for each document type. Tax forms, side letters and marketing decks rarely share one.</li>
        <li><strong>Deletion:</strong> what happens to live copies, backups and logs when an investor exits or a document expires.</li>
        <li><strong>Export:</strong> a full copy of documents, investor records and logs in a usable format, tested once before you need it.</li>
      </ul>
      <p>
        Which location and retention rules bind your firm depends on how it is registered and where your investors
        are. That is a question for counsel.
      </p>

      <h2>How do you move years of LP reports into a new portal safely?</h2>
      <p>
        The risk in a migration is not losing a file. It is showing one investor another investor&apos;s K-1. Treat it
        as a permissions project that happens to involve files:
      </p>
      <ol style={{ listStyle: 'decimal' }}>
        <li><strong>Inventory.</strong> List every source: shared drives, email archives, the old portal, the fund administrator. Record document type, fund, period and investor for each file.</li>
        <li><strong>Map investors to entities.</strong> Settle name variants, closed entities and transferred interests first. A file with no confident owner goes into a review queue, never to a best guess.</li>
        <li><strong>Load without publishing.</strong> Import everything hidden from investors, and compare file counts and checksums with the source.</li>
        <li><strong>Check permissions.</strong> Sign in as a sample of investors from every fund and role, and confirm each one sees all of their own files and nobody else&apos;s.</li>
        <li><strong>Run in parallel.</strong> Keep the old system read-only for at least one reporting cycle, and send one quarter through the new portal while the old route still exists.</li>
        <li><strong>Sign off, then retire.</strong> Someone in investor relations approves each fund in writing. Only then do you invite investors, revoke old shared links and archive the source.</li>
      </ol>
      <p>
        For a sense of scale, our <Link href="/case-studies/proptech-investor-portal">investor portal case study</Link>{' '}
        covers a launch that migrated three years of historical documents and onboarded more than 280 investors.
      </p>

      <h2>Where certifications fit</h2>
      <p>
        A SOC 2 report or an ISO/IEC 27001 certificate describes how a provider runs its controls. It does not show
        that your fund&apos;s permissions are set up correctly, so you need the checks on this page either way. What
        each one covers, and what to ask for, is in our{' '}
        <Link href={PROVIDER_QUESTIONS}>provider security questions</Link>.
      </p>

      <h2>The standards this checklist uses</h2>
      <ul>
        <li>
          <strong>OWASP ASVS 5.0.0.</strong> The Application Security Verification Standard is a list of testable
          requirements; <Src href={ASVS_PROJECT}>the latest stable version is 5.0.0</Src>. It defines{' '}
          <Src href={ASVS_ABOUT}>three security verification levels</Src> and says of Level 2 that{' '}
          <Src href={ASVS_ABOUT}>most applications should be striving to achieve this level of security</Src>.
          Requirement numbers on this page use the form OWASP recommends, with the version in front, because{' '}
          <Src href={ASVS_PROJECT}>identifiers may change between versions of the standard</Src>.
        </li>
        <li>
          <strong>OWASP Top 10:2025.</strong> The <Src href={TOP10}>current list</Src> puts Broken Access Control
          first, and reports that <Src href={A01}>100% of the applications tested were found to have some form of broken access control</Src>.
          For a portal whose whole job is showing each investor only their own records, that is the risk to
          design around.
        </li>
        <li>
          <strong>NIST SP 800-63B-4.</strong> NIST&apos;s authentication guideline;{' '}
          <Src href={NIST_HOME}>the final version of Revision 4 was released in July 2025</Src>. It is written for
          US government systems, and is used here as a public benchmark, not as a rule that binds a private fund.
        </li>
      </ul>
      <p>
        These are design and verification references. Meeting a requirement in this checklist is not a
        certification: OWASP itself{' '}
        <Src href={ASVS_CERT}>does not certify any vendors, verifiers, or software</Src>, and advises caution about
        third-party claims of ASVS certification.
      </p>

      <h2 id="copy-checklist">Copy the checklist: control, reason and test</h2>
      <p>
        One row per item in the list at the top. Run the tests on a staging copy before launch, and again after any
        change to roles, storage or sign-in.
      </p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>Control</th><th>Why it matters</th><th>How to verify</th></tr></thead>
          <tbody>
            <tr><td><strong>Multi-factor sign-in</strong></td><td>A stolen password alone should not open an account</td><td>Password-only login is refused; reset and recovery still ask for the second factor</td></tr>
            <tr><td><strong>Access by entity, role and document</strong></td><td>One investor seeing another&apos;s records is the failure that matters most</td><td>Swap record and file IDs between two test investors, for every role and file route</td></tr>
            <tr><td><strong>Server-side permission checks</strong></td><td>Hiding a button does not protect the data behind it</td><td>Compare each role&apos;s raw API responses with the written access model</td></tr>
            <tr><td><strong>Encryption in transit and at rest</strong></td><td>Protects data on the network and on lost or copied storage</td><td>Plain HTTP is refused; ask for the storage and backup encryption settings</td></tr>
            <tr><td><strong>Short-lived links, export limits</strong></td><td>Links get forwarded; one valid account can copy a whole library</td><td>A copied link fails later in another browser; a scripted bulk download is throttled and raises an alert</td></tr>
            <tr><td><strong>Per-investor watermarks</strong></td><td>Makes a leaked copy traceable</td><td>Two investors&apos; copies of one file differ, and both appear in the log</td></tr>
            <tr><td><strong>Audit trail</strong></td><td>Answers &ldquo;who saw this?&rdquo; months later</td><td>Pull one document&apos;s history for one quarter without an engineer</td></tr>
            <tr><td><strong>Protected, exportable logs</strong></td><td>A log that can be edited proves little</td><td>Ask who can delete an entry; try it with an administrator account</td></tr>
            <tr><td><strong>Session limits and offboarding</strong></td><td>Old devices and former staff keep access otherwise</td><td>An old session cookie is rejected after logout, timeout and account disablement</td></tr>
            <tr><td><strong>Second approver</strong></td><td>One hijacked account should not be able to redirect a wire</td><td>One user cannot both change bank details and release a notice</td></tr>
            <tr><td><strong>Location, backups, deletion</strong></td><td>You cannot answer an investor&apos;s question about data you cannot place</td><td>Restore a backup and time it; get the hosting regions in writing</td></tr>
            <tr><td><strong>Penetration test</strong></td><td>Finds what your own team stopped seeing</td><td>Read the report&apos;s scope, date and retest results</td></tr>
          </tbody>
        </table>
      </div>

      <GuideFaq slug={SLUG} items={[
        { question: 'What audit features are necessary for secure investor portals?', answer: ['At minimum: a record of every document view and download, permission changes, successful and failed sign-ins, and administrator actions, each with who, what, when and where. The log also needs a written retention period, an export your team can run, and protection so that it ', ['cannot be modified', V16], '.'] },
        { question: 'How can access controls enforce investor-level security in fundraising portals?', answer: ['Tie permissions to the investing entity and the document, not to a shared folder, and check them on the server for every request. OWASP ASVS 5.0.0 asks that ', ['data-specific access is restricted to consumers with explicit permissions', V8], '. Add individual accounts for each prospect, expiring links and per-investor watermarks.'] },
        { question: 'How can an investor portal help prove who accessed which documents during fundraising?', answer: ['By linking a named account, a document version and a watermark ID in one log entry for each view or download. Avoid shared logins and open links, since neither identifies a person. The log shows that an account opened a file; it cannot show that someone read it.'] },
        { question: 'What security protocols are standard for investor-facing fund technology?', answer: ['TLS for every connection, where ASVS 5.0.0 names ', ['TLS 1.2 and TLS 1.3', V12], ' as current versions, encryption for stored files and backups, multi-factor authentication, and single sign-on for staff, usually over SAML or OpenID Connect. Those are the base layer. Permissions and logging decide whether one investor can see another’s data.'] },
        { question: 'What is the safest way to migrate years of LP reports into a new portal?', answer: ['Load the files hidden, map every file to an investing entity, and test as real investor roles before anyone is invited. Keep the old system read-only for at least one reporting cycle, and have investor relations sign off fund by fund. Files with no confident owner go to manual review.'] },
        { question: 'Does watermarking stop documents from leaking?', answer: ['No. A watermark does not prevent copying; it deters it and lets you trace a leaked copy to an account and an access event. It works only if the watermark ID is also in the audit log, and it is no substitute for the permission check that decides who can open the file.'] },
      ]} />

      <p className="cp-note">
        Last reviewed December 30, 2026, against the linked sources. Requirement numbers and quotations are from
        OWASP ASVS 5.0.0, the OWASP Top 10:2025 and NIST SP 800-63B-4. This is a design checklist, not legal advice
        and not a certification.
      </p>
      <p>
        Planning an investor portal? See our{' '}
        <Link href="/services/investor-portal-development">investor portal development service</Link> and the{' '}
        <Link href="/case-studies/proptech-investor-portal">case study</Link> behind it. Every project starts with
        a 30-minute technical discovery call with an engineer.
      </p>
    </GuideLayout>
  );
}
