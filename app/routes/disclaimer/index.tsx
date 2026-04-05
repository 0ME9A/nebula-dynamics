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
          <div>
            <h1 className="text-3xl md:text-7xl font-black font-title text-white uppercase italic tracking-tighter">
              Mission Disclaimer
            </h1>
            <p className="text-sm my-4 w-fit bg-accent/10 border border-accent/20 text-accent uppercase px-4 py-2">
              Last Updated: March 2026
            </p>
            <h2 className="text-2xl! font-title pb-2 font-black uppercase italic tracking-tighter text-white">
              Operational Boundaries & Data Integrity
            </h2>

            <p>
              The information provided on our mission hub (
              <a
                href={`https://${companyInfo.website}`}
                className="underline text-accent"
              >
                {companyInfo.website}
              </a>
              ) is for general awareness and informational purposes only. While
              we strive for absolute precision and orbital relevance,{" "}
              <strong>Nebula Dynamics</strong> makes no warranties about the
              completeness or reliability of any technical dossier on this
              uplink.
            </p>
          </div>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              1. Agency Nature
            </h2>
            <p>
              Nebula Dynamics is a leading SpaceTech agency dedicated to
              satellite innovation, planetary defense, and cosmic empowerment.
              All intelligence shared on this site is intended for awareness,
              strategic education, and mission-critical purposes.
            </p>
            <p>
              Nothing on this uplink constitutes professional legal, financial,
              or interstellar navigation advice. Visitors should seek expert
              guidance before relying on any tactical data shared here.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              2. Precision and Telemetry Updates
            </h2>
            <p>
              While we aim to keep our telemetry updated, we do not guarantee
              that:
            </p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>
                All intelligence is always current or free of orbital errors.
              </li>
              <li>The uplink will be uninterrupted or technically flawless.</li>
              <li>No omissions or data discrepancies will occur over time.</li>
            </ul>
            <p>
              We reserve the right to update, change, or terminate mission
              content without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              3. External Uplinks Disclaimer
            </h2>
            <p>
              Our hub may contain links to third-party nodes. Nebula Dynamics is{" "}
              <strong>not responsible</strong> for the content, privacy
              protocols, or reliability of external hubs.
            </p>
            <p>
              Inclusion of an uplink does not imply endorsement. Cadets and
              partners are encouraged to read the terms and privacy protocols of
              external sites before interacting with them.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              4. Mission Funding and Capital Allocation
            </h2>
            <p>
              Capital allocations made on our hub are processed via secure,
              authorized third-party gateways such as Razorpay and Stripe.
            </p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>We do not store any credit, UPI, or banking telemetry.</li>
              <li>
                Funding-related issues are subject to the terms of the
                respective payment gateway.
              </li>
              <li>
                We are not liable for delays, failures, or errors caused by
                external financial nodes.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              5. Limitation of Liability
            </h2>
            <p>
              Nebula Dynamics, its mission commanders, or alliance partners
              shall not be liable for:
            </p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>Any direct or indirect damages arising from hub access.</li>
              <li>Losses resulting from reliance on tactical intelligence.</li>
              <li>Temporary unavailability or orbital interruptions.</li>
            </ul>
            <p>Use of this uplink is entirely at your own risk.</p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              6. Intellectual Property & Galactic Rights
            </h2>
            <p>
              Unless otherwise noted, all content—including technical specs,
              imagery, and Logos—belongs to Nebula Dynamics. Unauthorized use,
              distribution, or reproduction of agency assets is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              7. No Warranties
            </h2>
            <p>This hub is provided “as is” without any warranties.</p>
            <ul className="list-disc space-y-2 opacity-90 pl-8">
              <li>No guarantee of precision, reliability, or completeness.</li>
              <li>No promise of 100% availability or uninterrupted uplink.</li>
              <li>No assurance of non-infringement of orbital rights.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white! font-black uppercase italic tracking-tighter">
              8. Protocol Modifications
            </h2>
            <p>
              This Disclaimer may be updated at any time without prior notice.
              Any changes will take effect immediately upon posting to the
              uplink.
            </p>
          </section>

          <section className="space-y-4 pt-12">
            <h2 className="text-white! font-black uppercase italic tracking-tighter underline underline-offset-8 decoration-accent/20">
              9. Contact Command
            </h2>
            <LegalContactInfo mVariants={"legal"} />
          </section>
        </div>
      </Container>
    </Main>
  );
}
