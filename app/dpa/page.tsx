import { LegalLayout } from "@/components/legal/legal-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auftragsverarbeitungsvertrag (AVV) — Trackspire",
  description:
    "Auftragsverarbeitungsvertrag nach Art. 28 DSGVO zwischen Trackspire und seinen Kunden.",
  robots: { index: false },
};

export default function DpaPage() {
  return (
    <LegalLayout title="Auftragsverarbeitungsvertrag (AVV)" lastUpdated="Dezember 2026">
      <p>
        Vertrag zur Auftragsverarbeitung nach Art. 28 Abs. 3 DSGVO zwischen dem Kunden als
        Verantwortlichem (nachfolgend „Auftraggeber“) und Luka Dev Studio, Inh. Luka
        Liebenthal, Koppenstraße 13, 31785 Hameln (nachfolgend „Auftragnehmer“).
      </p>

      <h2>1. Abschluss und Geltung</h2>
      <p>
        Dieser Vertrag gilt für alle Kunden, die Trackspire auf eigenen Websites oder Apps
        einsetzen und dabei personenbezogene Daten ihrer Besucher verarbeiten lassen. Er
        wird mit der Registrierung bzw. mit der ersten Einbindung des Tracking-Scripts oder
        eines SDKs Bestandteil des Nutzungsvertrags nach den{" "}
        <a href="/terms">AGB</a> und in elektronischem Format geschlossen
        (Art. 28 Abs. 9 DSGVO). Auf Wunsch stellt der Auftragnehmer eine vom Auftragnehmer
        unterzeichnete Fassung zur Verfügung; Anfragen an{" "}
        <a href="mailto:info@luka-lta.dev">info@luka-lta.dev</a>.
      </p>
      <p>
        Die Laufzeit dieses Vertrags entspricht der Laufzeit des Nutzungsvertrags. Bei
        Widersprüchen zwischen diesem Vertrag und den AGB geht dieser Vertrag in Fragen
        des Datenschutzes vor.
      </p>

      <h2>2. Gegenstand, Art und Zweck der Verarbeitung</h2>
      <p>
        Der Auftragnehmer stellt dem Auftraggeber die Web-Analytics-Plattform Trackspire
        bereit. Dazu erhebt er über das vom Auftraggeber eingebundene Tracking-Script bzw.
        SDK Nutzungsdaten der Besucher des Auftraggebers, speichert sie, bereitet sie
        statistisch auf und stellt sie dem Auftraggeber im Dashboard, per API, per Export
        und in Berichten bereit. Zweck ist ausschließlich die Reichweiten- und
        Nutzungsanalyse für den Auftraggeber.
      </p>

      <h3>2.1 Kategorien betroffener Personen</h3>
      <ul>
        <li>Besucher der Websites und Nutzer der Apps des Auftraggebers</li>
        <li>
          Soweit der Auftraggeber eigene Nutzerkennungen übermittelt: registrierte Nutzer
          des Auftraggebers
        </li>
      </ul>

      <h3>2.2 Arten personenbezogener Daten</h3>
      <ul>
        <li>
          Seitenaufrufe: Hostname, Pfad, Seitentitel, Referrer, Kanal, auf Wunsch des
          Auftraggebers URL-Parameter
        </li>
        <li>
          Geräte- und Browserdaten: Browser und Version, Betriebssystem und Version,
          Gerätetyp, Bildschirmgröße, Sprache, Zeitzone
        </li>
        <li>
          Ungefährer Standort (Land, Region, Stadt, ungefähre Koordinaten), lokal aus der
          IP-Adresse ermittelt
        </li>
        <li>
          IP-Adresse: wird zur Verarbeitung der Anfrage, zur Standortbestimmung, zur
          Bot-Erkennung und zur Bildung einer täglich wechselnden Besucherkennung genutzt
          und nicht im Klartext gespeichert. Ist die IP-Erfassung für eine Website aktiv,
          wird nur ein mit einem täglich wechselnden Salt gebildeter Hashwert gespeichert.
        </li>
        <li>Sitzungs- und Besucherkennungen (pseudonym, täglich wechselnd)</li>
        <li>Ladezeiten und Web Vitals (LCP, CLS, INP, FCP, TTFB)</li>
        <li>
          Interaktionen, soweit vom Auftraggeber aktiviert: Klicks (auch als Heatmap),
          ausgehende Links, Kopieraktionen, Formularinteraktionen
        </li>
        <li>
          Benutzerdefinierte Ereignisse und deren Eigenschaften sowie Nutzerkennungen, die
          der Auftraggeber selbst übermittelt
        </li>
        <li>
          Bei erkannten Bots: User-Agent, ASN und technische Merkmale der Anfrage
        </li>
      </ul>
      <p>
        Der Auftraggeber übermittelt keine besonderen Kategorien personenbezogener Daten
        (Art. 9 DSGVO) und keine Klarnamen, E-Mail-Adressen oder vergleichbar direkt
        identifizierenden Daten in Ereignissen, Eigenschaften, URLs oder Nutzerkennungen.
      </p>

      <h2>3. Weisungen</h2>
      <p>
        Der Auftragnehmer verarbeitet die Daten nur auf dokumentierte Weisung des
        Auftraggebers, es sei denn, er ist nach dem Recht der Union oder eines
        Mitgliedstaats zur Verarbeitung verpflichtet; in diesem Fall teilt er dem
        Auftraggeber diese Anforderungen vor der Verarbeitung mit, sofern das Recht dies
        nicht verbietet. Die Weisungen ergeben sich aus diesem Vertrag, den AGB und den
        Einstellungen, die der Auftraggeber in der Plattform vornimmt (z. B.
        Tracking-Optionen, Aufbewahrung, Löschung). Weitere Weisungen erteilt der
        Auftraggeber in Textform an{" "}
        <a href="mailto:info@luka-lta.dev">info@luka-lta.dev</a>.
      </p>
      <p>
        Hält der Auftragnehmer eine Weisung für rechtswidrig, informiert er den
        Auftraggeber unverzüglich und darf die Ausführung bis zur Bestätigung oder
        Änderung aussetzen.
      </p>

      <h2>4. Pflichten des Auftragnehmers</h2>
      <ul>
        <li>
          Personen, die Zugang zu den Daten haben, sind zur Vertraulichkeit verpflichtet
          oder unterliegen einer gesetzlichen Verschwiegenheitspflicht.
        </li>
        <li>
          Der Auftragnehmer trifft die technischen und organisatorischen Maßnahmen nach
          Art. 32 DSGVO aus Anlage 2. Er darf sie weiterentwickeln, solange das
          Schutzniveau nicht unterschritten wird.
        </li>
        <li>
          Er unterstützt den Auftraggeber bei der Beantwortung von Anträgen betroffener
          Personen (Art. 12–23 DSGVO). Die Plattform bietet dafür eine Funktion zum
          Löschen einzelner Besucher. Wendet sich eine betroffene Person direkt an den
          Auftragnehmer, leitet er die Anfrage an den Auftraggeber weiter.
        </li>
        <li>
          Er unterstützt den Auftraggeber bei den Pflichten aus Art. 32–36 DSGVO
          (Sicherheit, Meldungen, Datenschutz-Folgenabschätzung, Konsultation).
        </li>
        <li>
          Verletzungen des Schutzes personenbezogener Daten meldet er dem Auftraggeber
          unverzüglich, möglichst innerhalb von 48 Stunden nach Kenntnis, mit den
          Angaben nach Art. 33 Abs. 3 DSGVO, soweit sie vorliegen.
        </li>
        <li>
          Die Daten werden in der Europäischen Union verarbeitet. Eine Verarbeitung in
          einem Drittland erfolgt nur, wenn die Voraussetzungen der Art. 44 ff. DSGVO
          erfüllt sind.
        </li>
      </ul>

      <h2>5. Unterauftragsverarbeiter</h2>
      <p>
        Der Auftraggeber erteilt die allgemeine Genehmigung, Unterauftragsverarbeiter
        einzusetzen. Die bei Vertragsschluss eingesetzten Unterauftragsverarbeiter sind in
        Anlage 1 aufgeführt und gelten als genehmigt. Der Auftragnehmer informiert den
        Auftraggeber mindestens 14 Tage vor dem Einsatz eines neuen oder dem Austausch
        eines bestehenden Unterauftragsverarbeiters per E-Mail. Der Auftraggeber kann
        innerhalb dieser Frist aus wichtigem datenschutzrechtlichem Grund widersprechen.
        Können sich die Parteien nicht einigen, kann der Auftraggeber den Vertrag
        außerordentlich kündigen.
      </p>
      <p>
        Der Auftragnehmer legt jedem Unterauftragsverarbeiter vertraglich dieselben
        Datenschutzpflichten auf, die sich aus diesem Vertrag ergeben (Art. 28 Abs. 4
        DSGVO).
      </p>

      <h2>6. Nachweise und Kontrollen</h2>
      <p>
        Der Auftragnehmer stellt dem Auftraggeber auf Anfrage die Informationen zur
        Verfügung, die zum Nachweis der Einhaltung dieses Vertrags erforderlich sind. Der
        Auftraggeber kann Überprüfungen, einschließlich Inspektionen, selbst oder durch
        einen zur Verschwiegenheit verpflichteten Prüfer durchführen. Inspektionen sind
        mit angemessener Frist, in der Regel 14 Tagen, anzukündigen, finden zu üblichen
        Geschäftszeiten statt und dürfen den Betrieb nicht unverhältnismäßig stören.
        Vorrangig erfolgt der Nachweis durch schriftliche Auskünfte und Dokumentation.
      </p>

      <h2>7. Pflichten des Auftraggebers</h2>
      <p>
        Der Auftraggeber ist für die Rechtmäßigkeit der Verarbeitung verantwortlich,
        insbesondere für eine tragfähige Rechtsgrundlage, gegebenenfalls erforderliche
        Einwilligungen (auch nach § 25 TDDDG) und die Information seiner Besucher. Er
        informiert den Auftragnehmer unverzüglich, wenn er Fehler oder Unregelmäßigkeiten
        bei der Verarbeitung feststellt.
      </p>

      <h2>8. Löschung und Rückgabe</h2>
      <p>
        Während der Vertragslaufzeit werden Analysedaten entsprechend der für den
        gebuchten Tarif geltenden Aufbewahrungsdauer gespeichert und danach automatisch
        gelöscht. Der Auftraggeber kann Daten jederzeit über die Plattform exportieren und
        einzelne Besucher oder ganze Websites löschen.
      </p>
      <p>
        Nach Vertragsende löscht der Auftragnehmer sämtliche im Auftrag verarbeiteten
        Daten innerhalb von 90 Tagen, sofern keine Pflicht zur Speicherung nach dem Recht
        der Union oder eines Mitgliedstaats besteht. Bis zur Löschung kann der
        Auftraggeber einen Export verlangen.
      </p>

      <h2>9. Haftung</h2>
      <p>
        Für die Haftung gilt Art. 82 DSGVO. Im Übrigen gelten die Haftungsregeln der{" "}
        <a href="/terms">AGB</a>.
      </p>

      <h2>10. Schlussbestimmungen</h2>
      <p>
        Änderungen dieses Vertrags teilt der Auftragnehmer mindestens 30 Tage vor
        Inkrafttreten per E-Mail mit; es gilt das Verfahren aus Ziffer 11 der AGB. Sollte
        eine Bestimmung unwirksam sein, bleibt der Vertrag im Übrigen wirksam. Es gilt
        deutsches Recht.
      </p>

      <h2>Anlage 1: Unterauftragsverarbeiter</h2>
      <ul>
        <li>
          <strong>ZAP-Hosting GmbH &amp; Co. KG</strong> — Server-Hosting der API, der
          Datenbank und der Verarbeitung der Analysedaten sowie Speicherung der Backups
          (Deutschland)
        </li>
        <li>
          <strong>Functional Software, Inc. (Sentry)</strong> — Fehlerüberwachung des
          Dashboards (technische Fehlerberichte, Speicherung in der EU-Region des
          Anbieters; ohne Session Replay und ohne Weiterleitung von Konsolenausgaben;
          Übermittlung in die USA auf Grundlage des EU-US Data Privacy Framework und von
          Standardvertragsklauseln nach Art. 46 Abs. 2 lit. c DSGVO)
        </li>
      </ul>
      <p>
        Die Standortbestimmung erfolgt mit einer lokal gespeicherten GeoLite2-Datenbank;
        an MaxMind werden keine Daten übermittelt. Zahlungs- und E-Mail-Dienstleister
        (Stripe, Resend) verarbeiten nur Kontodaten des Auftraggebers, keine Besucherdaten,
        und sind in der <a href="/privacy">Datenschutzerklärung</a> beschrieben.
      </p>

      <h2>Anlage 2: Technische und organisatorische Maßnahmen</h2>

      <h3>Vertraulichkeit</h3>
      <ul>
        <li>
          Server in einem Rechenzentrum in Deutschland; physischer Zutritt durch den
          Hosting-Anbieter geregelt
        </li>
        <li>
          Administrativer Serverzugang nur für den Auftragnehmer, per SSH-Schlüssel
        </li>
        <li>
          Zugang zur Plattform mit Passwort (gehasht gespeichert), optional
          Zwei-Faktor-Authentifizierung (TOTP) und Passkeys
        </li>
        <li>
          Rollen und Berechtigungen pro Organisation; Daten verschiedener Kunden sind
          logisch nach Organisation und Website getrennt
        </li>
        <li>
          Keine Cookies und keine dauerhafte Speicherung von Kennungen auf den Endgeräten
          der Besucher; IP-Adressen werden nicht im Klartext gespeichert
        </li>
      </ul>

      <h3>Integrität</h3>
      <ul>
        <li>Übertragung zwischen Browser, App, API und Dashboard ausschließlich per TLS</li>
        <li>Protokollierung von Verwaltungsaktionen in Audit-Logs</li>
      </ul>

      <h3>Verfügbarkeit und Belastbarkeit</h3>
      <ul>
        <li>
          Überwachung von Diensten, Logs und Fehlern mit selbst betriebenen Werkzeugen
          (Grafana) auf eigenen Servern
        </li>
        <li>Pufferung eingehender Ereignisse in einer Warteschlange bei Lastspitzen</li>
        <li>Regelmäßige Backups beim Hosting-Anbieter in Deutschland</li>
      </ul>

      <h3>Verfahren zur regelmäßigen Überprüfung</h3>
      <ul>
        <li>Zugriffslogs werden nach spätestens 30 Tagen gelöscht</li>
        <li>Automatische Löschung von Analysedaten nach Ablauf der Aufbewahrungsdauer</li>
        <li>Überprüfung dieser Maßnahmen bei Änderungen der Infrastruktur</li>
      </ul>
    </LegalLayout>
  );
}
