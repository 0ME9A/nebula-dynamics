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
          <div className="[&_p]:pl-0!">
            <h1 className="text-3xl md:text-5xl font-light font-title text-primary">
              Terms of Use
            </h1>
            <p className="text-sm my-4 w-fit px-1">
              Last Updated: November 2025
            </p>

            <h2 className="text-2xl! font-title pb-2 font-semibold">
              Welcome to Hands Of Faith Foundation
            </h2>

            <p>
              Welcome to the official website of{" "}
              <strong>Hands Of Faith Foundation</strong> (
              <a
                href={`https://${companyInfo.website}`}
                target="_blank"
                className="underline"
              >
                {companyInfo.website}
              </a>
              ). By accessing or using this website, you agree to the Terms of
              Use outlined below. If you do not agree with any part of these
              terms, please discontinue use of our website.
            </p>
          </div>

          <section>
            <h2>1. General Information</h2>
            <p>
              This website is operated by Hands Of Faith Foundation, a
              registered non-profit organization (CIN:
              <strong> {companyInfo.cin}</strong>).
            </p>
            <p className="pl-8 opacity-90">
              <strong>Registered Office:</strong>{" "}
              {companyInfo.address.headOffice.fullAddress}
            </p>
            <p>
              References to “we”, “our”, or “us” refer to Hands Of Faith
              Foundation; “you” refers to the visitor, user, donor, or
              volunteer.
            </p>
          </section>

          <section>
            <h2>2. Use of the Website</h2>
            <ul className="list-disc opacity-90 space-y-2">
              <li>
                You agree to use this website only for lawful and ethical
                purposes.
              </li>
              <li>
                You shall not use this website to post, transmit, or share any
                harmful, offensive, or illegal content.
              </li>
              <li>
                You agree not to disrupt, damage, or interfere with the
                website’s functioning, servers, or connected networks.
              </li>
              <li>
                You must not attempt to access any restricted areas or
                administrative systems of this website without authorization.
              </li>
            </ul>
            <p className="italic">
              This site is intended solely for promoting social awareness,
              education, and charitable activities.
            </p>
          </section>

          <section>
            <h2>3. Donations and Payments</h2>
            <ul className="list-disc opacity-90 space-y-2">
              <li>
                All donations made through this website are processed securely
                via authorized third-party payment gateways (Razorpay and
                Stripe).
              </li>
              <li>
                The Foundation does not store any credit card, debit card, UPI,
                or banking information.
              </li>
              <li>
                Donations made voluntarily are non-refundable, except in cases
                of proven error or duplication (handled under our Refund
                Policy).
              </li>
              <li>
                Donors are advised to verify their details before making any
                contribution.
              </li>
              <li>
                Official receipts are provided for all confirmed donations.
              </li>
            </ul>
            <p className="italic">
              All funds are used strictly for social, educational, and community
              welfare activities.
            </p>
          </section>

          <section>
            <h2>4. Content & Intellectual Property</h2>
            <ul className="list-disc opacity-90 space-y-2">
              <li>
                All text, images, videos, graphics, and design elements are the
                property of Hands Of Faith Foundation unless otherwise stated.
              </li>
              <li>
                Unauthorized copying, reproduction, or modification of any
                content is prohibited without written permission.
              </li>
              <li>
                Content may be shared for educational or awareness purposes with
                proper credit.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. User Submissions</h2>
            <p>If you submit any content (message, testimonial, etc.):</p>
            <ul className="list-disc opacity-90 space-y-2">
              <li>
                You grant us the right to use it (with or without your name) for
                awareness, reporting, or publication purposes.
              </li>
              <li>
                You confirm that the content is original and does not violate
                any laws or rights.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party sites (such as
              partner NGOs, payment gateways, or media references). Hands Of
              Faith Foundation is not responsible for the content, privacy
              practices, or reliability of any external site. We recommend
              reviewing the policies of third-party websites before interacting
              or sharing information.
            </p>
          </section>

          <section>
            <h2>7. Privacy and Data Protection</h2>
            <p>
              All personal data is handled in accordance with our{" "}
              <a href="/privacy-policy" className="underline">
                Privacy Policy
              </a>
              . By using this website, you consent to data processing as
              outlined in that policy.
            </p>
          </section>

          <section>
            <h2>8. Limitation of Liability</h2>
            <ul className="list-disc opacity-90 space-y-2">
              <li>The website may not always be available or error-free.</li>
              <li>
                We are not liable for losses or damages resulting from use of
                the website.
              </li>
              <li>
                We are not responsible for indirect, incidental, or
                consequential damages.
              </li>
              <li>
                All activities, including donations and volunteering, are
                undertaken voluntarily.
              </li>
            </ul>
          </section>

          <section>
            <h2>9. Changes to These Terms</h2>
            <p>
              We may update these Terms of Use at any time. Changes will be
              reflected with a new “Last Updated” date. Continued use of this
              website indicates acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2>10. Governing Law</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes will
              fall under the jurisdiction of courts in Mathura, Uttar Pradesh.
            </p>
          </section>

          <section className="space-y-2">
            <h2>11. Contact Us</h2>
            <LegalContactInfo mVariants={"legal"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
