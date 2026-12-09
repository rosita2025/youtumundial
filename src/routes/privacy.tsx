import { createFileRoute } from "@tanstack/react-router";
import { StaticPage, Section } from "@/components/pages/StaticPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Youtumundial" },
      {
        name: "description",
        content:
          "How Youtumundial collects, uses, and protects your personal data when shopping in our store.",
      },
      { property: "og:title", content: "Privacy Policy — Youtumundial" },
      {
        property: "og:description",
        content: "How we treat and protect your personal data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      intro="This policy outlines how Youtumundial handles your personal information with care and transparency."
      updatedAt="December 9, 2026"
    >
      <Section heading="What data we collect">
        <p>
          To process an order we ask for: first and last name, email, phone, shipping address,
          city, postal code, and country. We also save your purchase details.
        </p>
        <p>
          Your card details <strong>do not pass through our servers</strong>: the payment is
          processed directly in the secure form of Stripe, our payment provider.
        </p>
        <p>
          If you subscribe to the newsletter, we save your email and your preference for receiving
          commercial communications.
        </p>
      </Section>

      <Section heading="How we use your data">
        <p>
          We use your data to: prepare and ship your order, calculate shipping,
          communicate the shipping status, synchronize the order with our dropshipping providers,
          answer inquiries, send you news if you accept the newsletter, and comply with
          accounting or legal obligations.
        </p>
      </Section>

      <Section heading="Who we share it with">
        <p>
          We share only what is essential with: the payment provider (Stripe), our store platform
          (Shopify), the dropshipping logistics provider (SUP Dropshipping), the
          transport companies in charge of delivery, and Taobao providers or partners in
          China who prepare the package. We do not sell or lease your data to third parties for
          advertising purposes.
        </p>
      </Section>

      <Section heading="Cookies">
        <p>
          We use technical cookies necessary for the cart and session to function. You can
          block them from your browser, although in that case some store functions may
          stop operating correctly.
        </p>
      </Section>

      <Section heading="Visit measurement and Whop advertising">
        <p>
          Lovable counts visits without identifying you and, if you accept analytics,
          measures clicks. Whop receives permitted page-view events, page and referrer URLs,
          advertising campaign parameters, and browser, device, and network information.
          Whop may use cookies or similar identifiers to measure visits and advertising
          performance, attribute results, and support advertising optimization.
          Whop's SDK also records page exits, time spent, browser fingerprints, and
          available advertising identifiers. We do not add lead or purchase events or
          send your name, email, phone number, or payment details to Whop.
        </p>
        <p>
          In the EU/EEA, UK, Switzerland, Canada, and when your region cannot be determined,
          Whop stays off until you accept advertising. Elsewhere it may run unless you
          refuse or your browser sends Global Privacy Control. In Canada outside Quebec,
          services controlled only through Google Consent Mode may run before a choice;
          Whop still waits for acceptance. Ad clicks and impressions on advertising
          platforms can be counted independently of these website choices.
        </p>
        <p>
          Use Cookie settings at the bottom of any page to change analytics and Whop
          advertising choices. Rejection blocks Whop everywhere. Withdrawal stops its
          tracking by refreshing pages where it was already loaded, including other open
          tabs. Later acceptance measures new visits, not previously blocked ones.
          Your choices, timestamps, and the notice version are stored on your device;
          acceptance lasts up to 365 days and rejection is asked again after 183 days,
          without automatically restarting tracking. Clearing browser storage removes
          these records. These controls cover Lovable analytics and this Whop installation;
          existing Meta Pixel and server-side Meta integration are not changed by this installation.
        </p>
      </Section>

      <Section heading="How long we keep it">
        <p>
          We keep the data of a purchase for as long as the commercial relationship lasts and during the period
          required by applicable regulations. Afterwards, they are deleted or anonymized.
        </p>
      </Section>

      <Section heading="Your rights">
        <p>
          You can ask us at any time to access, correct, or delete your personal data, as well
          as object to its use for commercial communications. Write to us at{" "}
          <a
            href="mailto:youtumundial@gmail.com"
            className="text-foreground underline underline-offset-4"
          >
            youtumundial@gmail.com
          </a>{" "}
          and we will respond within legal timeframes.
        </p>
      </Section>

      <Section heading="Security">
        <p>
          The site operates under an encrypted connection (HTTPS) and access to order information is
          restricted to personnel who need it to manage your purchase.
        </p>
      </Section>
    </StaticPage>
  );
}
