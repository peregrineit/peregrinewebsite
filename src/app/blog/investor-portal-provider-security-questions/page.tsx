import Link from 'next/link';
import GuideLayout, { GuideFaq, Src, guideMetadata } from '../../components/GuideLayout';

const SLUG = 'investor-portal-provider-security-questions';
export const metadata = guideMetadata(SLUG);

// Every linked source was read on the owning body's own page on 2026-12-30. This page covers what to
// ask a provider; what the portal itself must have is in investor-portal-security-checklist.
// "What a good answer includes" and the red flags are our engineering judgment, not a standard.
const CHECKLIST = '/blog/investor-portal-security-checklist';
const AICPA_SOC = 'https://assets.ctfassets.net/rb9cdnjh59cm/2OWr20FBWBGf2572eJ6brI/37f88d1b7540ac77c58743cc880948b4/soc-overview-document.pdf';
const AICPA_TSC = 'https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022';
const IEC_27001 = 'https://webstore.iec.ch/en/publication/79694';
const IAF_MD26 = 'https://iaf.nu/iaf_system/uploads/documents/IAF_MD26_Issue_2_15012023.pdf';
const SIG = 'https://sharedassessments.org/about-sig/';
const CAIQ = 'https://cloudsecurityalliance.org/research/cloud-controls-matrix';
const CSF = 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf';
const ASVS = 'https://asvs.owasp.org/';
const PENTEST = 'https://csrc.nist.gov/pubs/sp/800/115/final';
const DISCLOSURE = 'https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html';
const REG_SP = 'https://www.ecfr.gov/current/title-17/section-248.30';
const REG_SP_RELEASE = 'https://www.federalregister.gov/documents/2024/06/03/2024-11116/regulation-s-p-privacy-of-consumer-financial-information-and-safeguarding-customer-information';
const EDPB_BREACH = 'https://www.edpb.europa.eu/sme/assess-the-risks/data-breaches_en';
const EDPB_PROCESSOR = 'https://www.edpb.europa.eu/sme/learn-the-basics/data-controller-or-data-processor_en';

type Question = { q: string; good: React.ReactNode; flag: string };
const groups: { heading: string; questions: Question[] }[] = [
  {
    heading: 'Independent assurance',
    questions: [
      {
        q: 'Do you have a SOC 2 report? Which type, and what period does it cover?',
        good: 'The report itself, shared under NDA: Type 2, with start and end dates, the audit firm’s name, and the categories examined.',
        flag: 'A badge on the website and no report, or a Type 1 presented as proof that controls work over time.',
      },
      {
        q: 'What exceptions did the auditor note, and what covers the months since the report ended?',
        good: 'A walk through each exception and its fix, the list of suppliers left out of the report’s scope, and a dated bridge letter for the gap.',
        flag: '“No findings”, with no offer to show you the section listing tests and results.',
      },
      {
        q: 'If you hold ISO/IEC 27001 certification, what is in scope?',
        good: 'A current certificate naming the certification body, a scope statement that covers the portal and the team running it, and the Statement of Applicability on request.',
        flag: 'The certificate belongs to the hosting company, or covers an office or product you are not buying.',
      },
    ],
  },
  {
    heading: 'Access control',
    questions: [
      {
        q: 'Is multi-factor authentication enforced for every user, and do you support our single sign-on?',
        good: 'Enforced by policy for investors, your staff and theirs, with an authenticator app or passkey available and SSO tested against your identity provider.',
        flag: 'MFA is “available” but optional, or SSO is only on the roadmap.',
      },
      {
        q: 'Can you show us that one investor cannot open another’s documents?',
        good: 'A live demonstration with two test investors, including a direct request for the other’s file, and a clear account of how permissions work per entity and per document.',
        flag: 'Permissions exist only at folder or fund level, or the demonstration is declined.',
      },
      {
        q: 'Which of your people can see our investors’ data, and how is that access removed?',
        good: 'Named roles, approval for each grant, time-limited production access, a log of its use, and removal on the day someone leaves.',
        flag: 'A shared administrator account, or nobody can say how many people have access.',
      },
    ],
  },
  {
    heading: 'Audit trail',
    questions: [
      {
        q: 'What do you log for each document, and for how long?',
        good: 'Views as well as downloads, tied to a person and a document version, with a retention period you can match to your own record-keeping rules.',
        flag: 'Only sign-ins are logged, or history disappears after a few weeks.',
      },
      {
        q: 'Can we export the logs ourselves, and who is able to alter one?',
        good: 'Self-service export, storage separate from the application, and no role that can edit or delete entries.',
        flag: 'Log extracts need a support ticket, or an administrator can clear them.',
      },
    ],
  },
  {
    heading: 'Data protection',
    questions: [
      {
        q: 'What is encrypted, and does that include backups and log files?',
        good: 'Current TLS on every connection, internal ones included, and encryption at rest for files, databases, backups and logs, described in writing.',
        flag: '“Bank-grade encryption”, with no protocol, scope or document behind it.',
      },
      {
        q: 'Who holds the encryption keys, and how are they rotated?',
        good: 'A managed key service, few named people with access, a rotation schedule, and an answer on whether keys are separate per client.',
        flag: 'Keys sit in the code or on the same server as the data.',
      },
      {
        q: 'When did you last restore from a backup, and how long did it take?',
        good: 'A date within the past year, a measured time, and what they changed afterwards.',
        flag: 'Backups run nightly, but nobody has restored one.',
      },
    ],
  },
  {
    heading: 'Data location and retention',
    questions: [
      {
        q: 'Where are our documents, databases, backups and logs stored, and from which countries can staff reach them?',
        good: 'A region and hosting provider for each, a list of support locations, and a contract term that you are told before either changes.',
        flag: '“In the cloud”, or an answer that leaves out backups and support access.',
      },
      {
        q: 'Which other companies handle our data?',
        good: 'A current list of subprocessors (hosting, email, e-signature, analytics), what each receives, and notice with a right to object when one is added.',
        flag: 'No list, or tracking scripts running on signed-in pages.',
      },
      {
        q: 'When we leave, what do we get back and when is your copy deleted?',
        good: 'Documents, investor records and audit logs in a documented format, a deletion date that includes backups, and written confirmation.',
        flag: 'PDFs only, an export fee revealed at exit, or no deletion date.',
      },
    ],
  },
  {
    heading: 'Application security',
    questions: [
      {
        q: 'Who carried out your last penetration test, when, and what did it cover?',
        good: <>An outside firm, a date within the past year, a scope that includes roles and file access, and proof that findings were retested. NIST&apos;s <Src href={PENTEST}>guide to security testing</Src> is a useful reference for what a planned test involves.</>,
        flag: 'An automated scan described as a penetration test.',
      },
      {
        q: 'How quickly do you patch vulnerable components?',
        good: 'Written time limits by severity, an inventory of third-party libraries, and a recent example with dates.',
        flag: 'Patching happens “with the next release”.',
      },
      {
        q: 'Which security standard do you build against, and how can an outsider report a flaw?',
        good: <>A named standard, such as <Src href={ASVS}>OWASP ASVS</Src> with its version and level, and a published contact for reports. OWASP advises organizations to <Src href={DISCLOSURE}>provide a clear method for researchers to securely report vulnerabilities</Src>.</>,
        flag: '“We follow best practices”, and no security contact anywhere.',
      },
    ],
  },
  {
    heading: 'Incident response',
    questions: [
      {
        q: 'How soon will you tell us about a breach, and what will you send?',
        good: 'A number of hours in the contract, counted from when they become aware, plus the accounts, documents and time range affected.',
        flag: '“Promptly”, or notice only once the investigation is finished.',
      },
      {
        q: 'Have you had an incident that affected customer data, and who would call us?',
        good: 'A direct answer, what changed as a result, and a named person with a deputy.',
        flag: 'Evasion. A past incident that was handled well is not a red flag; hiding one is.',
      },
    ],
  },
  {
    heading: 'Business continuity',
    questions: [
      {
        q: 'What uptime do you commit to, and what happens if you miss it?',
        good: 'A percentage in the contract, how it is measured, published history, and a remedy.',
        flag: 'A figure in the sales deck that is missing from the contract.',
      },
      {
        q: 'What are your recovery time and recovery point objectives, and when were they last tested?',
        good: 'How long recovery takes and how much recent data could be lost, both in hours, with the date of the last exercise.',
        flag: 'Objectives nobody has tested, or the terms draw a blank.',
      },
    ],
  },
  {
    heading: 'Contract',
    questions: [
      {
        q: 'Does the contract say we own the data and may audit how you protect it?',
        good: 'Plain ownership wording, no reuse of your data for other purposes without consent, and a right to reports and reasonable questions every year.',
        flag: 'Broad rights to “use customer data to improve services”.',
      },
      {
        q: 'What is your liability for a data breach, and what help do we get if we move?',
        good: 'A stated cap for breaches that your counsel has reviewed, insurance details, and transition help with a price agreed now.',
        flag: 'Breaches fall under a cap of a few months’ fees, or exit terms are “to be discussed”.',
      },
    ],
  },
  {
    heading: 'If the portal is custom-built',
    questions: [
      {
        q: 'Who owns the code, and when does ownership pass to us?',
        good: 'The contract names the owner, the moment of transfer, and any third-party or reused components with their licenses.',
        flag: 'You find out after launch that you have a license, not the code.',
      },
      {
        q: 'Whose accounts host it, and who holds the administrator credentials?',
        good: 'Hosting, domain and storage accounts in your firm’s name, with the developer’s access granted by you and removable by you.',
        flag: 'Everything runs in the developer’s own account.',
      },
      {
        q: 'Who patches it after launch, and how does handover work?',
        good: 'A support agreement with response times, a named owner for security updates, and documentation another team could work from.',
        flag: 'The contract ends on launch day and nobody owns the next security patch.',
      },
    ],
  },
];
// Question numbers run on across the groups.
const starts = groups.map((_, i) => 1 + groups.slice(0, i).reduce((n, g) => n + g.questions.length, 0));

const sheet: [string, string][] = [
  ['SOC 2 type, period and exceptions', 'Full report under NDA; bridge letter'],
  ['ISO/IEC 27001 scope', 'Certificate and Statement of Applicability'],
  ['MFA and SSO enforced', 'Policy screenshot; SSO test with your identity provider'],
  ['Investor separation', 'Live test with two investor accounts'],
  ['Provider staff access', 'List of roles; last access review'],
  ['Audit log content, retention, export', 'Sample export for one document'],
  ['Encryption and keys', 'Written description covering backups'],
  ['Restore test', 'Date and duration of the last one'],
  ['Data location and subprocessors', 'Region list; subprocessor list'],
  ['Penetration test', 'Summary with scope, date and retest'],
  ['Patching time limits', 'Policy; one recent example'],
  ['Breach notice', 'Contract clause, in hours'],
  ['Uptime and recovery objectives', 'Contract clause; date of last exercise'],
  ['Data ownership, liability, audit rights', 'Contract clauses, reviewed by counsel'],
  ['Exit: export and deletion', 'Sample export; deletion clause'],
  ['Custom build: code, hosting, support', 'Ownership clause; account list; support agreement'],
];

export default function Guide() {
  return (
    <GuideLayout slug={SLUG}>
      <h2>The ten questions that matter most</h2>
      <p>If you only have one call with an investor portal provider, ask these:</p>
      <ol style={{ listStyle: 'decimal' }}>
        <li>Can we read your latest SOC 2 Type 2 report, or whatever independent evidence you have?</li>
        <li>Will you show us, live, that one investor cannot open another&apos;s documents?</li>
        <li>Is multi-factor sign-in mandatory for everyone, including your own staff?</li>
        <li>Can we export a full access history for any document?</li>
        <li>Where is our data stored, backups included, and who can reach it?</li>
        <li>Who tested your application&apos;s security last, and when?</li>
        <li>How many hours after discovering a breach will you tell us?</li>
        <li>When did you last restore from a backup?</li>
        <li>Which other companies receive our investors&apos; data?</li>
        <li>What do we get back when we leave, and when do you delete the rest?</li>
      </ol>
      <p>
        The full list of 26 is below, with a good answer and a red flag for each. It is about judging a provider.
        For the features and controls the portal itself should have, use the{' '}
        <Link href={CHECKLIST}>investor portal security checklist</Link>.
      </p>

      <h2>How to use this list</h2>
      <ul>
        <li><strong>Send it before the demo.</strong> The demo can then focus on the weak spots.</li>
        <li><strong>Ask for evidence, not promises.</strong> A report, a clause, a screenshot or a live test counts. &ldquo;Yes, we do that&rdquo; does not.</li>
        <li><strong>Score every answer the same way.</strong> Two points for evidence, one for a specific answer without it, none for a vague one. Agree beforehand which questions are deal-breakers.</li>
        <li><strong>Accept a standard questionnaire if they have one.</strong> It saves time on both sides.</li>
      </ul>
      <p>
        Two you may be offered are the SIG, a vendor risk questionnaire{' '}
        <Src href={SIG}>created and updated by Shared Assessments</Src>, and the CAIQ from the Cloud Security
        Alliance, <Src href={CAIQ}>a set of yes/no questions for assessing cloud providers</Src>. Neither is about
        investor permissions, so keep the access and audit questions from this page.
      </p>

      <h2>The 26 questions, with good answers and red flags</h2>
      {groups.map((g, i) => (
        <section key={g.heading}>
          <h3>{g.heading}</h3>
          <ol start={starts[i]} style={{ listStyle: 'decimal', paddingLeft: 28 }}>
            {g.questions.map((x) => (
              <li key={x.q} style={{ marginBottom: 18 }}>
                <strong>{x.q}</strong>
                <br /><em>Good answer:</em> {x.good}
                <br /><em>Red flag:</em> {x.flag}
              </li>
            ))}
          </ol>
        </section>
      ))}

      <h2>SOC 2 and ISO 27001 in plain words</h2>
      <p>
        <strong>SOC 2</strong> is a report by an independent CPA on a provider&apos;s controls. It is measured
        against the AICPA&apos;s criteria for{' '}
        <Src href={AICPA_TSC}>security, availability, processing integrity, confidentiality and privacy</Src>. It is
        an opinion, not a certificate: the AICPA says a SOC examination{' '}
        <Src href={AICPA_SOC}>is not a &ldquo;certification&rdquo;</Src> and compares it to a financial statement audit.
      </p>
      <ul>
        <li><strong>Type 1</strong> looks at whether controls were <Src href={AICPA_SOC}>suitably designed at a point in time</Src>.</li>
        <li><strong>Type 2</strong> also looks at whether they <Src href={AICPA_SOC}>operated effectively throughout the period</Src>, and lists the auditor&apos;s tests and results. Type 2 tells you more.</li>
      </ul>
      <p>
        <strong>ISO/IEC 27001</strong> sets requirements for{' '}
        <Src href={IEC_27001}>establishing, implementing, maintaining and continually improving an information security management system</Src>.
        The current edition is from 2022, and certificates to the 2013 edition were due to{' '}
        <Src href={IAF_MD26}>expire or be withdrawn when the transition ended on October 31, 2025</Src>. An
        organization compares its controls with the standard&apos;s reference set and{' '}
        <Src href={IAF_MD26}>produces a Statement of Applicability</Src>. Read it next to the certificate&apos;s
        scope.
      </p>
      <p>
        <strong>What neither proves:</strong> that the portal is free of flaws, or that the product you are buying
        was in scope. Read the scope, and still run the two-investor test. The{' '}
        <Link href={CHECKLIST}>security checklist</Link> has a test for each control.
      </p>
      <p>
        You may also hear &ldquo;we follow NIST&rdquo;. The NIST Cybersecurity Framework 2.0 groups outcomes under{' '}
        <Src href={CSF}>six functions: Govern, Identify, Protect, Detect, Respond and Recover</Src>, and{' '}
        <Src href={CSF}>does not prescribe how outcomes should be achieved</Src>. Ask what following it produced.
      </p>

      <h2>Two rules that shape the breach and contract questions</h2>
      <p>
        <strong>SEC Regulation S-P (US).</strong> It applies to{' '}
        <Src href={REG_SP}>broker-dealers, investment companies, and investment advisers and transfer agents registered with the SEC or another appropriate regulatory agency</Src>.
        Their policies must be designed so that service providers report a breach of customer information systems{' '}
        <Src href={REG_SP}>as soon as possible, but no later than 72 hours after becoming aware</Src>. Affected
        individuals must generally be told{' '}
        <Src href={REG_SP}>as soon as practicable, but not later than 30 days</Src> after the firm becomes aware. The
        SEC&apos;s release says private funds relying on section 3(c)(1) or 3(c)(7){' '}
        <Src href={REG_SP_RELEASE}>are not themselves subject to the regulation</Src>, but the adviser running the
        fund may be.
      </p>
      <p>
        <strong>GDPR (EU).</strong> If it applies to your investors&apos; personal data, a provider acting as your
        processor must report a personal data breach to you{' '}
        <Src href={EDPB_BREACH}>without undue delay</Src>. You may then have to notify the authority{' '}
        <Src href={EDPB_BREACH}>within 72 hours</Src>. The contract has to cover, among other things,{' '}
        <Src href={EDPB_PROCESSOR}>authorization of further processors, audits, and deletion or return of the data</Src>.
      </p>
      <p>
        Ask counsel which of these apply to your firm, whether other privacy or record-keeping rules do, and what the
        provider contract must say as a result.
      </p>

      <h2>One-page question sheet</h2>
      <p>Copy this into a spreadsheet and add one column per provider.</p>
      <div className="cp-table-wrap">
        <table>
          <thead><tr><th>Question</th><th>Evidence to request</th><th>Pass or concern</th></tr></thead>
          <tbody>
            {sheet.map(([q, evidence]) => (
              <tr key={q}><td><strong>{q}</strong></td><td>{evidence}</td><td style={{ whiteSpace: 'nowrap' }}>☐ Pass<br />☐ Concern</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Off-the-shelf or custom-built: how the questions change</h2>
      <p>
        <strong>With an off-the-shelf portal</strong> you are judging a running company. Put most weight on
        independent reports, separation between client firms, uptime and exit terms. You cannot change how the
        product works, so a weak answer on permissions is final.
      </p>
      <p>
        <strong>With a custom-built portal</strong> there is no audit report on a system that does not exist yet.
        Weight shifts to how the team builds and tests, and who owns the code, hosting and security once the project
        ends. Patching, monitoring and penetration tests then need a budget line every year.
      </p>
      <p>
        Our comparison of{' '}
        <Link href="/blog/investor-portal-vs-file-sharing">file sharing, off-the-shelf and custom portals</Link>{' '}
        covers which situation calls for which.
      </p>

      <GuideFaq slug={SLUG} items={[
        { question: 'What security certifications or controls should I require from an investor portal provider?', answer: ['Ask for a SOC 2 Type 2 report or an ISO/IEC 27001 certificate whose scope includes the portal. Then require mandatory MFA, per-investor permissions, an exportable audit log, encryption that covers backups, a recent penetration test and a breach notice period in hours. A SOC 2 report ', ['is not a certification', AICPA_SOC], ', so read it instead of ticking a box.'] },
        { question: 'What should a firm ask about access controls and audit trails before selecting a portal?', answer: ['Ask to see two test investors, with one trying to open the other’s file. Then ask who on the provider’s side can see your data, what is logged for each document, how long logs are kept, whether you can export them yourself, and whether anyone can edit them.'] },
        { question: 'What security and data residency requirements should private equity investor portals meet?', answer: ['There is no single list; it depends on your registration and where your investors live. Ask for the storage region of documents, databases, backups and logs, the countries support staff work from, and notice before either changes. Where the GDPR applies, the provider contract must cover ', ['transfers of personal data outside the EEA', EDPB_PROCESSOR], '. Confirm the rest with counsel.'] },
        { question: 'How do I assess security, encryption and access controls in an investor reporting solution?', answer: ['Ask for three things: a written description of what is encrypted and who holds the keys, a live test of investor separation, and the summary of the latest penetration test.'] },
      ]} />

      <h2>How we approach these questions</h2>
      <p>
        When we build an investor portal, permissions, watermarking and the audit trail are designed before the first
        screen, and penetration testing comes before launch. The{' '}
        <Link href="/case-studies/proptech-investor-portal">investor portal case study</Link> shows that order on a
        real project, and the{' '}
        <Link href="/services/investor-portal-development">investor portal development</Link> page explains what the
        work includes. Send us your list; we expect to be asked the same questions.
      </p>

      <p className="cp-note">
        Last reviewed December 30, 2026, against the linked sources. Good answers and red flags are our engineering
        judgment. This guide is general information, not legal advice.
      </p>
    </GuideLayout>
  );
}
