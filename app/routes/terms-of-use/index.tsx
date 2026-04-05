import type { Route } from "./+types";
import { companyInfo } from "~/src/data/siteData";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LegalContactInfo from "~/src/components/LegalContactInfo";

export function meta({}: Route.MetaArgs) {
  return metadata.termsOfUse();
}

export default function TermsOfUse() {
  return (
    <Main>
      <Container
        as={"div"}
        className="py-0! sm:py-10! leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-lg [&_h2]:mt-8 [&_h2]:font-semibold [&_p]:pl-5 [&_p]:py-2 [&_ul]:pl-9"
      >
        <div className="py-10">
          <div>
            <h1 className="text-3xl md:text-7xl font-black font-title text-white uppercase italic tracking-tighter">
              Orbital Access Protocols
            </h1>
            <p className="text-sm my-4 w-fit bg-accent/10 border border-accent/20 text-accent uppercase px-4 py-2">
              Last Updated: March 2026
            </p>

            <h2 className="text-2xl! font-title pb-2 font-black uppercase italic tracking-tighter text-white">
              Welcome to the Nebula Dynamics Command Hub
            </h2>

            <p>
              Welcome to the official mission hub of{" "}
              <strong>Nebula Dynamics</strong> (
              <a
                href={`https://${companyInfo.website}`}
                target="_blank"
                className="underline text-accent"
              >
                {companyInfo.website}
              </a>
              ). By accessing or using this uplink, you agree to the Orbital
              Access Protocols outlined below. If you do not agree with any part
              of these protocols, please terminate your connection to our
              uplink.
            </p>
          </div>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              1. General Information
            </h2>
            <p>
              This mission hub is operated by Nebula Dynamics, a registered
              SpaceTech agency (Registry ID:
              <strong> {companyInfo.registryId}</strong>).
            </p>
            <p className="pl-8 opacity-90">
              <strong>Registered Command Center:</strong>{" "}
              {companyInfo.address.headOffice.fullAddress}
            </p>
            <p>
              References to “we”, “our”, or “us” refer to Nebula Dynamics; “you”
              refers to the visitor, cadet, mission partner, or alliance member.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              2. Use of the Uplink
            </h2>
            <ul className="list-disc opacity-90 space-y-2 pl-8">
              <li>
                You agree to use this uplink only for lawful and ethical orbital
                purposes.
              </li>
              <li>
                You shall not use this uplink to post, transmit, or share any
                harmful, offensive, or illegal telemetry.
              </li>
              <li>
                You agree not to disrupt, damage, or interfere with the hub’s
                functioning, servers, or connected networks.
              </li>
              <li>
                You must not attempt to access any restricted sectors or
                administrative systems of this hub without explicit
                authorization.
              </li>
            </ul>
            <p className="italic text-accent mt-4">
              This site is intended solely for promoting space awareness,
              technical education, and mission-critical activities.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              3. Mission Funding and Capital Allocation
            </h2>
            <ul className="list-disc opacity-90 space-y-2 pl-8">
              <li>
                All capital allocations made through this uplink are processed
                securely via authorized third-party gateways (Razorpay and
                Stripe).
              </li>
              <li>
                Nebula Dynamics does not store any credit, debit, UPI, or
                banking telemetry.
              </li>
              <li>
                Mission funding made voluntarily is non-refundable, except in
                cases of proven technical error or duplication (handled under
                our Refund Protocol).
              </li>
              <li>
                Cadets and partners are advised to verify their data before
                making any capital contribution.
              </li>
              <li>
                Official mission certificates are provided for all confirmed
                allocations.
              </li>
            </ul>
            <p className="italic text-accent mt-4">
              All funds are used strictly for mission-critical, educational, and
              orbital sustainability activities.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              4. Content & Intellectual Property
            </h2>
            <ul className="list-disc opacity-90 space-y-2 pl-8">
              <li>
                All technical specs, imagery, satellite data, graphics, and
                design elements are the property of Nebula Dynamics unless
                otherwise stated.
              </li>
              <li>
                Unauthorized copying, reproduction, or modification of any
                agency dossier is prohibited without written permission.
              </li>
              <li>
                Content may be shared for educational or orbital awareness
                purposes with proper tactical credit.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              5. User Intelligence Submissions
            </h2>
            <p>
              If you submit any intelligence (briefings, mission logs, etc.):
            </p>
            <ul className="list-disc opacity-90 space-y-2 pl-8">
              <li>
                You grant us the right to process it (with or without your name)
                for awareness, reporting, or publication purposes.
              </li>
              <li>
                You confirm that the intelligence is original and does not
                violate any laws or orbital rights.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              6. Third-Party Uplinks
            </h2>
            <p>
              Our hub may contain links to third-party nodes (such as alliance
              partners, payment gateways, or aerospace references). Nebula
              Dynamics is not responsible for the content, privacy protocols, or
              reliability of any external node. We recommend reviewing the
              protocols of third-party websites before interacting or sharing
              sensitive data.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              7. Privacy and Data Protection
            </h2>
            <p>
              All personal telemetry is handled in accordance with our{" "}
              <a href="/privacy-policy" className="underline text-accent">
                Privacy Protocol
              </a>
              . By using this hub, you consent to data processing as outlined in
              that protocol.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              8. Limitation of Liability
            </h2>
            <ul className="list-disc opacity-90 space-y-2 pl-8">
              <li>The uplink may not always be available or error-free.</li>
              <li>
                We are not liable for losses or damages resulting from use of
                the hub nodes.
              </li>
              <li>
                We are not responsible for indirect, incidental, or
                consequential orbital damages.
              </li>
              <li>
                All activities, including funding and enlisting, are undertaken
                voluntarily with full understanding of risks.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              9. Protocol Updates
            </h2>
            <p>
              We may update these Access Protocols at any time. Changes will be
              reflected with a new “Last Updated” date. Continued use of this
              hub indicates acceptance of the updated protocols.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              10. Governing Law
            </h2>
            <p>
              These Protocols are governed by the laws of India and global
              aerospace conventions. Any disputes will fall under the
              jurisdiction of courts in Mathura, Uttar Pradesh.
            </p>
          </section>

          <section className="space-y-4 pt-12">
            <h2 className="text-white! font-black uppercase italic tracking-tighter underline underline-offset-8 decoration-accent/20">
              11. Contact Command
            </h2>
            <LegalContactInfo mVariants={"legal"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
