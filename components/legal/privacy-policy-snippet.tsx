"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/** How long the "Copied" state stays visible, in milliseconds */
const COPIED_STATE_DURATION_MS = 2000;

export const PRIVACY_POLICY_TEXT_DE = `Webanalyse mit Trackspire
Wir nutzen auf [Ihre Website] den Webanalysedienst Trackspire von Luka Dev Studio, Inh. Luka Liebenthal, Koppenstraße 13, 31785 Hameln, Deutschland. Trackspire erfasst, welche Seiten aufgerufen werden, woher Besucher kommen (Referrer), Browser, Betriebssystem, Gerätetyp, Bildschirmgröße, Sprache, den ungefähren Standort (Land, Region, Stadt) sowie Ladezeiten. Es werden keine Cookies gesetzt und keine Kennungen auf Ihrem Endgerät gespeichert. Ihre IP-Adresse wird nur kurzfristig zur Verarbeitung der Anfrage und zur Standortbestimmung genutzt und nicht im Klartext gespeichert; zur Unterscheidung von Besuchern wird eine täglich wechselnde, pseudonyme Kennung gebildet. Die Daten werden auf Servern in Deutschland gespeichert. Anfragen an Trackspire laufen über das Content-Delivery-Netzwerk der Cloudflare, Inc. (USA), das die Verbindung einschließlich Ihrer IP-Adresse im nächstgelegenen Rechenzentrum entgegennimmt; die Übermittlung in Drittländer stützt sich auf das EU-US Data Privacy Framework und Standardvertragsklauseln. Zweck ist die statistische Auswertung und Verbesserung unseres Angebots. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Analyse der Nutzung unserer Website. Trackspire verarbeitet die Daten als Auftragsverarbeiter nach Art. 28 DSGVO in unserem Auftrag. Die Daten werden nach [Aufbewahrungsdauer] gelöscht. Sie können der Verarbeitung jederzeit widersprechen.`;

export const PRIVACY_POLICY_TEXT_EN = `Web analytics with Trackspire
On [your website] we use the web analytics service Trackspire, provided by Luka Dev Studio, owner Luka Liebenthal, Koppenstraße 13, 31785 Hameln, Germany. Trackspire records which pages are visited, where visitors come from (referrer), browser, operating system, device type, screen size, language, approximate location (country, region, city) and load times. No cookies are set and no identifiers are stored on your device. Your IP address is only used briefly to handle the request and determine the location and is not stored in plain text; to distinguish visitors, a pseudonymous identifier that changes daily is derived. The data is stored on servers in Germany. Requests to Trackspire pass through the content delivery network of Cloudflare, Inc. (USA), which receives the connection, including your IP address, in the nearest data centre; transfers to third countries are based on the EU-US Data Privacy Framework and standard contractual clauses. The purpose is statistical analysis and improvement of our website. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is analysing the use of our website. Trackspire processes the data on our behalf as a processor under Art. 28 GDPR. The data is deleted after [retention period]. You can object to this processing at any time.`;

interface PrivacyPolicySnippetProps {
  label: string;
  text: string;
}

export function PrivacyPolicySnippet({ label, text }: PrivacyPolicySnippetProps) {
  const [isCopied, setIsCopied] = useState(false);

  async function copyText(): Promise<void> {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), COPIED_STATE_DURATION_MS);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-foreground/10">
      <div className="flex items-center justify-between border-b border-foreground/10 bg-foreground/[0.03] px-4 py-2">
        <span className="font-mono text-xs text-foreground/80">{label}</span>
        <Button variant="ghost" size="sm" onClick={copyText} aria-label={`Copy ${label}`}>
          {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="whitespace-pre-wrap break-words p-4 font-mono text-xs leading-relaxed text-foreground/90">
        {text}
      </pre>
    </div>
  );
}
