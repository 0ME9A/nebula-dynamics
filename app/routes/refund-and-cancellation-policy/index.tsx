import type { Route } from "./+types";
import { companyInfo } from "~/src/data/siteData";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LegalContactInfo from "~/src/components/LegalContactInfo";

export function meta({}: Route.MetaArgs) {
  return metadata.refundPolicy();
}

export default function RefundPolicy() {
  return (
    <Main>
      <Container
        as={"div"}
        className="py-0! sm:py-10! leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-lg [&_h2]:mt-8 [&_h2]:font-semibold [&_p]:pl-5 [&_p]:py-2 [&_ul]:pl-9"
      >
        <div className="py-10">
          <div>
            <h1 className="text-3xl md:text-7xl font-black font-title text-white uppercase italic tracking-tighter">
              Refund Protocol
            </h1>
            <p className="text-sm my-4 w-fit bg-accent/10 border border-accent/20 text-accent uppercase px-4 py-2">
              Last Updated: March 2026
            </p>
            <h2 className="text-2xl! font-title pb-2 font-black uppercase italic tracking-tighter text-white">
              Capital Stewardship & Tactical Reversal
            </h2>

            <p>
              At <strong>Nebula Dynamics</strong>, we value the trust and
              strategic investment of every mission partner and cadet. Your
              contributions help us continue our mission to engineering the
              future of space civilization. Since all mission funding is
              allocated towards technical R&D and orbital infrastructure, we
              follow a{" "}
              <strong className="text-accent">
                strict yet fair Refund Protocol
              </strong>{" "}
              to ensure absolute capital stewardship and agency accountability.
            </p>
          </div>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              1. General Protocol
            </h2>
            <p>
              All mission funding allocations made on{" "}
              <a
                href={`https://${companyInfo.website}`}
                className="underline text-accent"
              >
                {companyInfo.website}
              </a>{" "}
              are considered final and non-reversible, except in cases of:
            </p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>Duplicate allocation or accidental repeated downlink.</li>
              <li>
                Technical processing error leading to incorrect capital transit.
              </li>
              <li>Unauthorized uplink (verified by the payment node).</li>
            </ul>
            <p>
              Funds once received are immediately deployed to support active
              orbital missions and planetary defense initiatives.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              2. Allocation Cancellation
            </h2>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>
                Mission funding is processed in real-time and{" "}
                <strong>cannot be cancelled</strong> once the uplink is
                confirmed.
              </li>
              <li>
                If you made a tactical error or entered an incorrect amount,
                contact Command within{" "}
                <strong>3 orbital cycles (working days)</strong>.
              </li>
            </ul>
            <p className="pl-8 opacity-90 mt-4">
              📧 <strong>Comm-Link:</strong>{" "}
              <a
                href={`mailto:${companyInfo.email.accounts}`}
                className="underline text-accent"
              >
                {companyInfo.email.accounts}
              </a>
              <br />
              📞 <strong>Voice Node:</strong>{" "}
              <a
                href={`tel:+91${companyInfo.phone.primary.number}`}
                className="underline text-accent"
              >
                +91 {companyInfo.phone.primary.number}
              </a>
            </p>
            <p>
              Command will review the telemetry and assist with the resolution.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              3. Reversal Conditions
            </h2>
            <p>Refunds may be issued only under the following conditions:</p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>
                <strong>Duplicate Downlink:</strong> If a partner accidentally
                initiates the same capital transit twice.
              </li>
              <li>
                <strong>Telemetry Error:</strong> If the payment is processed
                incorrectly due to a technical glitch or network oscillation.
              </li>
              <li>
                <strong>Unauthorized Uplink:</strong> If a transit is found to
                be fraudulent or not initiated by the authorized cadet.
              </li>
            </ul>
            <p>
              All reversal requests must be verified and approved by the
              Agency’s <strong>Treasury and Administration Team</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              4. Reversal Timeline
            </h2>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>
                Reversals are initiated within{" "}
                <strong>7–10 orbital cycles</strong> after Command approval.
              </li>
              <li>
                Capital will be returned to the same financial node used during
                the initial downlink.
              </li>
              <li>
                External banking/node processing time may vary across regions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              5. Orbital Transit Charges
            </h2>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>
                Payment gateway fees and orbital taxes deducted by
                Razorpay/Stripe are <strong>non-refundable</strong>.
              </li>
              <li>
                Refund amount will be adjusted after appropriate overhead
                deductions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              6. Initiating a Reversal Request
            </h2>
            <p>
              Transmit an email to:{" "}
              <strong className="text-accent">
                {companyInfo.email.accounts}
              </strong>
            </p>
            <p>Include the following dossier:</p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>Full Protocol Name</li>
              <li>Date of Allocation</li>
              <li>Transaction ID / Uplink Reference</li>
              <li>Capital Amount</li>
              <li>Reason for Reversal Request</li>
            </ul>
            <p>Command will respond within 3–5 cycles.</p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              7. Payment Security & Encryption
            </h2>
            <p>
              All transits are securely processed via{" "}
              <strong>Razorpay and Stripe</strong>. We do not store or access
              your encrypted card, bank, or neural payment details.
            </p>
            <p>
              For failed or pending downlinks, please verify with your local
              financial hub or payment provider first.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              8. Protocol Updates
            </h2>
            <p>
              We may update this Refund Protocol at any time to reflect changing
              orbital regulations. The latest version will always be available
              on this node.
            </p>
          </section>

          <section className="space-y-4 pt-12">
            <h2 className="text-white! font-black uppercase italic tracking-tighter underline underline-offset-8 decoration-accent/20">
              9. Contact Command
            </h2>
            <LegalContactInfo mVariants={"accounts"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
