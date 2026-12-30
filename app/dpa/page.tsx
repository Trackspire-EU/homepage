import { LegalLayout } from "@/components/legal/legal-layout";
import {
  PRIVACY_POLICY_TEXT_DE,
  PRIVACY_POLICY_TEXT_EN,
  PrivacyPolicySnippet,
} from "@/components/legal/privacy-policy-snippet";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Processing Agreement (DPA)",
  description:
    "Data processing agreement under Art. 28 GDPR between Trackspire and its customers.",
  robots: { index: false },
};

export default function DpaPage() {
  return (
    <LegalLayout
      title="Data Processing Agreement (DPA)"
      lastUpdated="December 2026"
      lastUpdatedLabel="Last updated"
    >
      <div className="mb-8 rounded-lg border border-foreground/10 bg-foreground/[0.03] px-4 py-3">
        <p className="!mb-0 text-foreground">
          <strong>Using Trackspire on your site?</strong> You don’t need to publish this
          agreement.{" "}
          <a href="#privacy-policy-text">Copy our privacy policy text</a> for your own
          privacy policy instead.
        </p>
      </div>

      <p>
        Agreement on the processing of personal data on behalf of a controller under
        Art. 28(3) GDPR between the customer as controller (hereinafter the “Controller”)
        and Luka Dev Studio, owner Luka Liebenthal, Koppenstraße 13, 31785 Hameln, Germany
        (hereinafter the “Processor”).
      </p>

      <h2>1. Conclusion and scope</h2>
      <p>
        This agreement applies to all customers who use Trackspire on their own websites or
        apps and thereby have personal data of their visitors processed. It becomes part of
        the service agreement under the <a href="/terms">Terms of Service</a> upon
        registration or upon first embedding the tracking script or an SDK, and is concluded
        in electronic form (Art. 28(9) GDPR). On request, the Processor provides a version
        signed by the Processor; requests to{" "}
        <a href="mailto:info@luka-lta.dev">info@luka-lta.dev</a>.
      </p>
      <p>
        The term of this agreement corresponds to the term of the service agreement. In the
        event of conflicts between this agreement and the Terms of Service, this agreement
        prevails in matters of data protection.
      </p>

      <h2>2. Subject matter, nature and purpose of the processing</h2>
      <p>
        The Processor provides the Controller with the web analytics platform Trackspire. To
        this end, it collects usage data of the Controller’s visitors through the tracking
        script or SDK embedded by the Controller, stores it, processes it statistically and
        makes it available to the Controller in the dashboard, via API, via export and in
        reports. The sole purpose is reach and usage analysis for the Controller.
      </p>

      <h3>2.1 Categories of data subjects</h3>
      <ul>
        <li>Visitors to the Controller’s websites and users of the Controller’s apps</li>
        <li>
          Where the Controller transmits its own user identifiers: registered users of the
          Controller
        </li>
      </ul>

      <h3>2.2 Types of personal data</h3>
      <ul>
        <li>
          Page views: hostname, path, page title, referrer, channel and, if enabled by the
          Controller, URL parameters
        </li>
        <li>
          Device and browser data: browser and version, operating system and version, device
          type, screen size, language, time zone
        </li>
        <li>
          Approximate location (country, region, city, approximate coordinates), determined
          locally from the IP address
        </li>
        <li>
          IP address: used to process the request, to determine the location, to detect bots
          and to derive a daily rotating visitor identifier, and not stored in plain text. If
          IP collection is enabled for a website, only a hash created with a daily rotating
          salt is stored.
        </li>
        <li>Session and visitor identifiers (pseudonymous, rotating daily)</li>
        <li>Load times and Web Vitals (LCP, CLS, INP, FCP, TTFB)</li>
        <li>
          Interactions, if enabled by the Controller: clicks (including as a heatmap),
          outbound links, copy actions, form interactions
        </li>
        <li>
          Custom events and their properties, as well as user identifiers transmitted by the
          Controller itself
        </li>
        <li>For detected bots: user agent, ASN and technical characteristics of the request</li>
      </ul>
      <p>
        The Controller does not transmit special categories of personal data (Art. 9 GDPR)
        and does not transmit real names, email addresses or comparably directly identifying
        data in events, properties, URLs or user identifiers.
      </p>

      <h2>3. Instructions</h2>
      <p>
        The Processor processes the data only on documented instructions from the
        Controller, unless required to do so by Union or Member State law; in such a case,
        the Processor informs the Controller of that legal requirement before processing,
        unless that law prohibits such information. The instructions result from this
        agreement, the Terms of Service and the settings the Controller makes in the platform
        (e.g. tracking options, retention, deletion). The Controller issues further
        instructions in text form to{" "}
        <a href="mailto:info@luka-lta.dev">info@luka-lta.dev</a>.
      </p>
      <p>
        If the Processor considers an instruction to be unlawful, it informs the Controller
        without undue delay and may suspend its execution until it is confirmed or changed.
      </p>

      <h2>4. Obligations of the Processor</h2>
      <ul>
        <li>
          Persons with access to the data have committed themselves to confidentiality or are
          under an appropriate statutory obligation of confidentiality.
        </li>
        <li>
          The Processor takes the technical and organisational measures under Art. 32 GDPR set
          out in Annex 2. It may develop them further as long as the level of protection is
          not reduced.
        </li>
        <li>
          It assists the Controller in responding to requests from data subjects
          (Art. 12–23 GDPR). The platform provides a function for deleting individual
          visitors for this purpose. If a data subject contacts the Processor directly, the
          Processor forwards the request to the Controller.
        </li>
        <li>
          It assists the Controller in meeting the obligations under Art. 32–36 GDPR
          (security, notifications, data protection impact assessment, prior consultation).
        </li>
        <li>
          It notifies the Controller of personal data breaches without undue delay, where
          possible within 48 hours of becoming aware of them, with the information under
          Art. 33(3) GDPR insofar as it is available.
        </li>
        <li>
          The data is stored in the European Union. Processing in a third country, in
          particular by the sub-processors listed in Annex 1, only takes place if the
          requirements of Art. 44 et seq. GDPR are met.
        </li>
      </ul>

      <h2>5. Sub-processors</h2>
      <p>
        The Controller grants general authorisation to engage sub-processors. The
        sub-processors engaged at the time the agreement is concluded are listed in Annex 1
        and are deemed approved. The Processor informs the Controller by email at least 14
        days before engaging a new sub-processor or replacing an existing one. The Controller
        may object within this period for an important reason relating to data protection.
        If the parties cannot reach an agreement, the Controller may terminate the agreement
        for cause.
      </p>
      <p>
        The Processor imposes on each sub-processor by contract the same data protection
        obligations as set out in this agreement (Art. 28(4) GDPR).
      </p>

      <h2>6. Evidence and audits</h2>
      <p>
        On request, the Processor makes available to the Controller the information necessary
        to demonstrate compliance with this agreement. The Controller may carry out audits,
        including inspections, itself or through an auditor bound to confidentiality.
        Inspections must be announced with reasonable notice, as a rule 14 days, take place
        during normal business hours and must not disrupt operations disproportionately.
        Evidence is primarily provided through written information and documentation.
      </p>

      <h2>7. Obligations of the Controller</h2>
      <p>
        The Controller is responsible for the lawfulness of the processing, in particular for
        a valid legal basis, any consent that may be required (including under Section 25 of
        the German TDDDG) and for informing its visitors. It informs the Processor without
        undue delay if it detects errors or irregularities in the processing.
      </p>

      <h2>8. Deletion and return</h2>
      <p>
        During the term of the agreement, analytics data is stored for the retention period
        that applies to the booked plan and is then deleted automatically. The Controller can
        export data via the platform at any time and delete individual visitors or entire
        websites.
      </p>
      <p>
        After the agreement ends, the Processor deletes all data processed on behalf of the
        Controller within 90 days, unless Union or Member State law requires storage of the
        data. Until deletion, the Controller may request an export.
      </p>

      <h2>9. Liability</h2>
      <p>
        Liability is governed by Art. 82 GDPR. Otherwise, the liability provisions of the{" "}
        <a href="/terms">Terms of Service</a> apply.
      </p>

      <h2>10. Final provisions</h2>
      <p>
        The Processor announces changes to this agreement by email at least 30 days before
        they take effect; the procedure under Section 11 of the Terms of Service applies.
        Should any provision be invalid, the remainder of the agreement remains valid. German
        law applies.
      </p>

      <h2>Annex 1: Sub-processors</h2>
      <ul>
        <li>
          <strong>ZAP-Hosting GmbH &amp; Co. KG</strong> — server hosting of the API, the
          database and the processing of analytics data, as well as storage of backups
          (Germany)
        </li>
        <li>
          <strong>Functional Software, Inc. (Sentry)</strong> — error monitoring of the
          dashboard (technical error reports, stored in the provider’s EU region; without
          Session Replay and without forwarding console output; transfer to the USA based on
          the EU-US Data Privacy Framework and standard contractual clauses under
          Art. 46(2)(c) GDPR)
        </li>
        <li>
          <strong>Cloudflare, Inc.</strong> — content delivery network and DDoS protection
          in front of the API (api.trackspire.eu). Every tracking request, including the
          visitor’s IP address, user agent and event data, passes through Cloudflare, which
          terminates the TLS connection and forwards the request to the Processor’s servers.
          Requests are handled in the Cloudflare data centre closest to the visitor, which can
          be outside the EU. Transfer to the USA and other third countries based on the EU-US
          Data Privacy Framework and standard contractual clauses under Art. 46(2)(c) GDPR.
        </li>
        <li>
          <strong>Vercel Inc.</strong> — hosting and delivery of the dashboard
          (app.trackspire.eu), including publicly shared dashboards. Vercel processes
          connection data of dashboard users; analytics data is loaded by the dashboard
          directly from the API and not stored at Vercel. Transfer to the USA based on the
          EU-US Data Privacy Framework and standard contractual clauses under
          Art. 46(2)(c) GDPR.
        </li>
      </ul>
      <p>
        Location lookup uses a locally stored GeoLite2 database; no data is transmitted to
        MaxMind. Payment and email providers (Stripe, Resend) only process the Controller’s
        account data, not visitor data, and are described in the{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Annex 2: Technical and organisational measures</h2>

      <h3>Confidentiality</h3>
      <ul>
        <li>
          Servers in a data centre in Germany; physical access controlled by the hosting
          provider
        </li>
        <li>Administrative server access only for the Processor, via SSH key</li>
        <li>
          Access to the platform with a password (stored hashed), optional two-factor
          authentication (TOTP) and passkeys
        </li>
        <li>
          Roles and permissions per organisation; data of different customers is logically
          separated by organisation and website
        </li>
        <li>
          No cookies and no persistent storage of identifiers on visitors’ devices; IP
          addresses are not stored in plain text
        </li>
      </ul>

      <h3>Integrity</h3>
      <ul>
        <li>Transmission between browser, app, API and dashboard exclusively via TLS</li>
        <li>Administrative actions are recorded in audit logs</li>
      </ul>

      <h3>Availability and resilience</h3>
      <ul>
        <li>
          Monitoring of services, logs and errors with self-hosted tools (Grafana) on our own
          servers
        </li>
        <li>Buffering of incoming events in a queue during load peaks</li>
        <li>Regular backups at the hosting provider in Germany</li>
      </ul>

      <h3>Procedures for regular review</h3>
      <ul>
        <li>Access logs are deleted after 30 days at the latest</li>
        <li>Automatic deletion of analytics data after the retention period expires</li>
        <li>Review of these measures whenever the infrastructure changes</li>
      </ul>

      <h2 id="privacy-policy-text" className="scroll-mt-24">
        Privacy policy text for your website
      </h2>
      <p>
        This agreement applies automatically with the Terms of Service. You don’t need to
        publish it; keep it with your records (e.g. your record of processing activities).
        What belongs in your own privacy policy is a short section on Trackspire. Copy the
        text below and replace the placeholders in square brackets.
      </p>
      <div className="space-y-4">
        <PrivacyPolicySnippet label="Deutsch" text={PRIVACY_POLICY_TEXT_DE} />
        <PrivacyPolicySnippet label="English" text={PRIVACY_POLICY_TEXT_EN} />
      </div>
      <p className="mt-4">
        If you enable custom events, user IDs, heatmaps or IP collection, extend the text
        accordingly. Wenn Sie Custom Events, User-IDs, Heatmaps oder die IP-Erfassung
        aktivieren, ergänzen Sie den Text entsprechend.
      </p>
      <p>Not legal advice. / Kein Rechtsrat.</p>
    </LegalLayout>
  );
}
