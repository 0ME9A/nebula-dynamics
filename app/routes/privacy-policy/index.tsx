import type { Route } from "./+types";
import { companyInfo } from "~/src/data/siteData";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LegalContactInfo from "~/src/components/LegalContactInfo";

export function meta({}: Route.MetaArgs) {
  return metadata.privacyPolicy();
}

export default function index() {
  return (
    <Main>
      <Container
        as={"div"}
        className="py-0! sm:py-10! leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-lg [&_h2]:mt-8 [&_h2]:font-semibold [&_p]:pl-5 [&_p]:py-2 [&_ul]:pl-9"
      >
        <div className="py-10">
          <div>
            <h1 className="text-3xl md:text-7xl font-black font-title text-white uppercase italic tracking-tighter">
              Privacy Protocol
            </h1>
            <p className="text-sm my-4 w-fit bg-accent/10 border border-accent/20 text-accent uppercase px-4 py-2">
              Last Updated: March 2026
            </p>
            <h2 className="text-2xl! font-title pb-2 font-black uppercase italic tracking-tighter text-white">
              Data Security & Mission Privacy
            </h2>
            <p>
              At <strong>Nebula Dynamics</strong> (“we”, “our”, or “us”), we
              value your trust and are committed to protecting your personal
              information. This Privacy Protocol explains how we collect, use,
              and safeguard your data when you interact with our website (
              {companyInfo.website}), participate in missions, allocate funding,
              or enlist with us. By using our services, you agree to the terms
              outlined in this Privacy Protocol.
            </p>
          </div>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              1. Information We Collect
            </h2>
            <p>
              We collect only the information necessary to provide our services.
            </p>

            <h3 className="mt-4 text-accent font-black uppercase tracking-widest text-xs">
              (a) Technical Dossier
            </h3>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Full Name</li>
              <li>Encrypted Email address</li>
              <li>Comm-Link (Phone number)</li>
              <li>Sector Coordinates (Mailing address)</li>
              <li>Funding amount (we do not store raw payment credentials)</li>
              <li>Organization or institution name (if applicable)</li>
            </ul>

            <h3 className="mt-4 text-accent font-black uppercase tracking-widest text-xs">
              (b) Non-Personal Telemetry
            </h3>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Browser type and version</li>
              <li>Device type and operating system</li>
              <li>Nodes visited and time spent on the uplink</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              2. Funding and Payment Security
            </h2>
            <p>
              Capital allocations are processed by secure third-party gateways
              such as Razorpay and Stripe. We do not store your mission funding
              credentials on our servers. All transactions are encrypted and
              handled through the payment provider’s secure systems in
              compliance with global aerospace security standards.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              3. How We Use Your Data
            </h2>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Process mission funding and issue digital certificates.</li>
              <li>
                Communicate important updates, mission briefs, and receipts.
              </li>
              <li>Respond to inquiries and tactical feedback.</li>
              <li>Maintain mission logs and capital reports.</li>
              <li>Improve uplink efficiency and mission crew experience.</li>
            </ul>
            <p className="mt-2 font-bold text-accent italic">
              We do not sell, rent, or trade your personal data with third
              parties.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              4. Data Sharing and Disclosure
            </h2>
            <p>We may share limited information only when:</p>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Required by space law, court order, or orbital authority.</li>
              <li>Necessary to process a payment via our verified partners.</li>
              <li>
                You provide explicit consent for alliance collaboration or
                recognition.
              </li>
            </ul>
            <p>
              All third-party partners are required to follow strict
              confidentiality and data protection protocols.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              5. Data Protection &amp; Security
            </h2>
            <p>
              We protect your privacy through multiple security layers,
              including:
            </p>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Quantum-resistant encryption on all uplink nodes.</li>
              <li>Secure access control to mission logs.</li>
              <li>Limited data retention and secure erasure practices.</li>
              <li>Regular audits of data security protocols.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              6. Communication Policy
            </h2>
            <p>
              By providing your contact details you agree to receive
              communications from Nebula Dynamics related to:
            </p>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Funding acknowledgments and telemetry receipts.</li>
              <li>Mission updates and cadet or event information.</li>
            </ul>
            <p className="mt-2">
              You can opt out anytime by emailing{" "}
              <strong>{companyInfo.email.primary}</strong> with the subject line
              “Terminate Subscription”.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              7. Cookies Policy
            </h2>
            <p>
              Our site may use cookies to enhance user experience, remember
              preferences, and collect anonymous telemetry data. You may disable
              cookies in your browser settings, but some nodes may not resolve
              properly if cookies are disabled.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              8. Data Retention
            </h2>
            <p>We retain personal information only as long as necessary to:</p>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>Comply with legal and orbital obligations</li>
              <li>Maintain funding and mission records</li>
              <li>Support communication and operational needs</li>
            </ul>
            <p className="mt-2 font-bold text-accent italic">
              After this period, data is securely erased from our systems.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              9. External Links
            </h2>
            <p>
              Our uplink may include links to alliance partners or external
              sites. We are not responsible for the privacy practices or content
              of those sites. Please review their privacy protocols before
              sharing sensitive data.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              10. Your Rights
            </h2>
            <p>As a user or partner, you have the right to:</p>
            <ul className="list-disc list-outside pl-8 space-y-2 opacity-90">
              <li>
                Access, correct, or request deletion of your personal dossier.
              </li>
              <li>Withdraw consent for communications at any time.</li>
              <li>
                File a grievance if you believe your data has been misused.
              </li>
            </ul>
            <p className="mt-4 p-6 bg-white/5 border border-white/10">
              To exercise these rights, email us at{" "}
              <strong className="text-accent underline">
                {companyInfo.email.privacy}
              </strong>
              . We aim to respond within 10 working cycles.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              11. Protocol Updates
            </h2>
            <p>
              This Privacy Protocol may be updated from time to time to reflect
              changes in our orbital operations or legal requirements. The
              updated version will always be posted on this node with a new
              “Last Updated” date.
            </p>
          </section>
          <section className="space-y-4 pt-12">
            <h2 className="text-white! font-black uppercase italic tracking-tighter underline underline-offset-8 decoration-accent/20">
              12. Contact Command
            </h2>
            <LegalContactInfo mVariants={"privacy"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
