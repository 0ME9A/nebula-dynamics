import type { Route } from "./+types";
import { companyInfo } from "~/src/data/siteData";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LegalContactInfo from "~/src/components/LegalContactInfo";

export function meta({}: Route.MetaArgs) {
  return metadata.refundAndCancellationPolicy();
}

export default function RefundPolicy() {
  return (
    <Main>
      <Container
        as={"div"}
        className="py-0! sm:py-10! leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-lg [&_h2]:mt-8 [&_h2]:font-semibold [&_p]:pl-5 [&_p]:py-2 [&_ul]:pl-9"
      >
        <div className="py-10">
          <div className="[&_p]:pl-0!">
            <h1 className="text-3xl md:text-5xl font-light font-title text-primary">
              Refund & Cancellation Policy
            </h1>
            <p className="text-sm my-4 w-fit px-1">
              Last Updated: November 2025
            </p>
            <h2 className="text-2xl! font-title pb-2 font-semibold">
              Our Commitment to Transparency
            </h2>

            <p>
              At <strong>Hands Of Faith Foundation</strong>, we value the trust
              and generosity of every donor and supporter. Your contributions
              help us continue our mission to defend human rights, empower women
              and youth, and promote equality. Since all donations are made
              voluntarily and used for charitable purposes, we follow a{" "}
              <strong>strict yet fair refund and cancellation policy</strong> to
              ensure transparency and accountability.
            </p>
          </div>

          <section>
            <h2>1. General Policy</h2>
            <p>
              All donations made on{" "}
              <a href={`https://${companyInfo.website}`} className="underline">
                {companyInfo.website}
              </a>{" "}
              are considered final and non-refundable, except in cases of:
            </p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>Duplicate donation or accidental repeated payment.</li>
              <li>Technical error leading to incorrect processing.</li>
              <li>
                Unauthorized transaction (verified by the payment provider).
              </li>
            </ul>
            <p>
              Donations once received will be used to support ongoing and
              planned social welfare activities.
            </p>
          </section>

          <section>
            <h2>2. Donation Cancellation</h2>
            <ul className="list-disc space-y-2 opacity-90">
              <li>
                Donations are processed instantly and{" "}
                <strong>cannot be cancelled</strong> once confirmed.
              </li>
              <li>
                If you made a mistake or entered an incorrect amount, contact us
                within <strong>3 working days</strong>.
              </li>
            </ul>
            <p className="pl-8 opacity-90 mt-2">
              📧 <strong>Email:</strong>{" "}
              <a
                href={`mailto:${companyInfo.email.accounts}`}
                className="underline"
              >
                {companyInfo.email.accounts}
              </a>
              <br />
              📞 <strong>Phone:</strong>{" "}
              <a
                href={`tel:+91${companyInfo.phone.primary.number}`}
                className="underline"
              >
                +91 {companyInfo.phone.primary.number}
              </a>
            </p>
            <p>Our team will review the request and assist you accordingly.</p>
          </section>

          <section>
            <h2>3. Refund Conditions</h2>
            <p>Refunds may be issued only under the following conditions:</p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>
                <strong>Duplicate Payment:</strong> If a donor accidentally
                makes the same payment twice.
              </li>
              <li>
                <strong>Transaction Error:</strong> If the payment is processed
                incorrectly due to a technical glitch or network issue.
              </li>
              <li>
                <strong>Unauthorized Charge:</strong> If a payment is found to
                be fraudulent or not initiated by the donor.
              </li>
            </ul>
            <p>
              All refund requests must be verified and approved by the
              Foundation’s <strong>Finance and Administration Team</strong>.
            </p>
          </section>

          <section>
            <h2>4. Refund Timeline</h2>
            <ul className="list-disc space-y-2 opacity-90">
              <li>
                Refunds are initiated within <strong>7–10 working days</strong>{" "}
                after approval.
              </li>
              <li>
                Amount will be returned to the same payment method used during
                donation.
              </li>
              <li>Bank or gateway processing time may vary.</li>
            </ul>
          </section>

          <section>
            <h2>5. Transaction Charges</h2>
            <ul className="list-disc space-y-2 opacity-90">
              <li>
                Payment gateway fees and taxes deducted by Razorpay/Stripe are{" "}
                <strong>non-refundable</strong>.
              </li>
              <li>
                Refund amount will be adjusted after appropriate deductions.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. How to Request a Refund</h2>
            <p>Send an email to: {companyInfo.email.accounts}</p>
            <p>Include the following:</p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>Full Name</li>
              <li>Date of Donation</li>
              <li>Transaction ID / Reference Number</li>
              <li>Donation Amount</li>
              <li>Reason for Refund Request</li>
            </ul>
            <p>Our team will respond within 3–5 business days.</p>
          </section>

          <section>
            <h2>7. Payment Gateway & Security</h2>
            <p>
              All payments are securely processed via{" "}
              <strong>Razorpay and Stripe</strong>. We do not store or access
              your card, bank, or UPI details.
            </p>
            <p>
              For failed or pending payments, please check with your bank or
              payment provider first.
            </p>
          </section>

          <section>
            <h2>8. Policy Updates</h2>
            <p>
              We may update this Refund & Cancellation Policy at any time. The
              latest version will always be available on this page with an
              updated “Last Updated” date.
            </p>
          </section>

          <section>
            <h2>9. Contact Us</h2>
            <LegalContactInfo mVariants={"accounts"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
