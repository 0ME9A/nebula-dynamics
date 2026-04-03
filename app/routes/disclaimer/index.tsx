import type { Route } from "./+types";
import { companyInfo } from "~/src/data/siteData";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LegalContactInfo from "~/src/components/LegalContactInfo";

export function meta({}: Route.MetaArgs) {
  return metadata.disclaimer();
}

export default function Disclaimer() {
  return (
    <Main>
      <Container
        as={"div"}
        className="py-0! sm:py-10! leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-lg [&_h2]:mt-8 [&_h2]:font-semibold [&_p]:pl-5 [&_p]:py-2 [&_ul]:pl-9"
      >
        <div className="py-10">
          <div className="[&_p]:pl-0!">
            <h1 className="text-3xl md:text-5xl font-light font-title text-primary">
              Disclaimer
            </h1>
            <p className="text-sm my-4 w-fit px-1">
              Last Updated: November 2025
            </p>
            <h2 className="text-2xl! font-title pb-2 font-semibold">
              General Information
            </h2>

            <p>
              The information provided on{" "}
              <a href={`https://${companyInfo.website}`} className="underline">
                {companyInfo.website}
              </a>{" "}
              is for general awareness and informational purposes only. While we
              strive for accuracy and relevance, Hands Of Faith Foundation makes
              no warranties about the completeness or reliability of any content
              on this website.
            </p>
          </div>

          <section>
            <h2>1. Non-Profit Nature</h2>
            <p>
              Hands Of Faith Foundation is a registered non-profit organization
              dedicated to human rights, social justice, and community
              empowerment. All information shared on this site is intended for
              awareness, education, and charitable purposes.
            </p>
            <p>
              Nothing on this website constitutes professional legal, financial,
              or medical advice. Visitors should seek independent guidance
              before relying on any information shared here.
            </p>
          </section>

          <section>
            <h2>2. Accuracy and Updates</h2>
            <p>
              While we aim to keep our content updated, we do not guarantee
              that:
            </p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>All information is always current or free of errors.</li>
              <li>
                The website will be uninterrupted or technically flawless.
              </li>
              <li>No omissions or inaccuracies will occur over time.</li>
            </ul>
            <p>
              We reserve the right to update, change, or remove content without
              prior notice.
            </p>
          </section>

          <section>
            <h2>3. External Links Disclaimer</h2>
            <p>
              Our website may contain links to third-party sites. Hands Of Faith
              Foundation is <strong>not responsible</strong> for the content,
              privacy practices, or reliability of external websites.
            </p>
            <p>
              Inclusion of a link does not imply endorsement. Visitors are
              encouraged to read the terms and privacy policies of external
              sites before interacting with them.
            </p>
          </section>

          <section>
            <h2>4. Donations and Payments</h2>
            <p>
              Donations made on our website are processed via secure, authorized
              third-party payment gateways such as Razorpay and Stripe.
            </p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>We do not store any card, UPI, or bank information.</li>
              <li>
                Payment-related issues are subject to the terms of the
                respective payment provider.
              </li>
              <li>
                We are not liable for delays, failures, or errors caused by
                external payment services.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. Limitation of Liability</h2>
            <p>
              Hands Of Faith Foundation, its employees, or partners shall not be
              liable for:
            </p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>Any direct or indirect damages arising from website use.</li>
              <li>Losses resulting from reliance on website content.</li>
              <li>Temporary unavailability or technical interruptions.</li>
            </ul>
            <p>Use of this website is entirely at your own risk.</p>
          </section>

          <section>
            <h2>6. Intellectual Property</h2>
            <p>
              Unless otherwise noted, all content — including text, images,
              graphics, and logos — belongs to Hands Of Faith Foundation.
              Unauthorized use, distribution, or reproduction is prohibited.
            </p>
          </section>

          <section>
            <h2>7. No Warranties</h2>
            <p>This website is provided “as is” without any warranties.</p>
            <ul className="list-disc space-y-2 opacity-90">
              <li>No guarantee of accuracy, reliability, or completeness.</li>
              <li>No promise of availability or uninterrupted service.</li>
              <li>No assurance of non-infringement of third-party rights.</li>
            </ul>
          </section>

          <section>
            <h2>8. Policy Modifications</h2>
            <p>
              This Disclaimer may be updated at any time without prior notice.
              Any changes will take effect immediately upon posting. Visitors
              are encouraged to review this page periodically.
            </p>
          </section>

          <section>
            <h2>9. Contact Us</h2>
            <LegalContactInfo mVariants={"legal"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
