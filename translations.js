/**
 * =========================================================
 * HOMANN-MEDICAL Internationalization (i18n) Engine
 * Designed by Scholz & Friese UI/UX Team
 * =========================================================
 */

const translations = {
  de: {
    // Meta & Document
    "meta.title": "Homann-Medical | Premium Pflaster-Hersteller & Private Label Lösungen",
    "meta.description": "HOMANN-MEDICAL ist Ihr zuverlässiger deutscher Partner für hochwertige Wundschnellverbände, Pflaster und medizinische Verbandstoffe. Seit über 80 Jahren Marktführer für Industrie, Handel und Private Label Lösungen. Made in Germany.",
    "meta.title_cert": "Zertifikate & Qualitätsmanagement | HOMANN-MEDICAL",
    "meta.description_cert": "Offizielle ISO 13485:2016 Zertifikate und MDR-Konformitätsnachweise der HOMANN-MEDICAL GmbH u. Co. KG. Höchste deutsche Qualität und Sicherheit.",
    "meta.title_wb": "Whistleblowing / Hinweisgeberschutz | HOMANN-MEDICAL",
    "meta.description_wb": "Vertrauliches Hinweisgebersystem nach dem Hinweisgeberschutzgesetz (HinSchG) der HOMANN-MEDICAL GmbH u. Co. KG sowie Hinweise auf die externe Meldestelle des Bundes.",

    // Header & Navigation
    "nav.home": "Startseite",
    "nav.strengths": "Vorteile",
    "nav.products": "Produkte",
    "nav.company": "Unternehmen",
    "nav.certificates": "Zertifikate",
    "nav.contact": "Kontakt",
    "nav.mobile_copyright": "© 2026 Homann-Medical",
    "header.cta": "Anfrage senden",
    "header.phone_label": "Telefonischer Direktkontakt: 05761-900760",

    // Hero Section
    "hero.eyebrow": "Made in Germany",
    "hero.title": "Medizinische Verbandstoffe in <span>Perfektion</span>.",
    "hero.desc": "Seit über 80 Jahren Ihr zuverlässiger Partner für hochwertige Pflaster, Wundschnellverbände und individuelle Private-Label-Konzepte. Entwickelt und produziert qualitätsgesichert am Standort Stolzenau.",
    "hero.cta_primary": "Jetzt Anfrage stellen",
    "hero.cta_secondary": "Direkt anrufen",
    "hero.badge_iso": "EN ISO 13485 zertifiziert",
    "hero.badge_mdr": "MDR Konform (EU 2017/745)",

    // Trust Bar
    "trust.iso": "EN ISO 13485 (Zertifiziert)",
    "trust.risk": "EN ISO 14971 (Risikomanagement)",
    "trust.mdr": "MDR 2017/745 Konform",
    "trust.germany": "Made in Germany",

    // Strengths Section
    "strengths.eyebrow": "Das macht uns aus",
    "strengths.title": "Zuverlässigkeit. Flexibilität. Erfahrung.",
    "strengths.desc": "Als inhabergeführtes Familienunternehmen bieten wir Ihnen von der Entwicklung bis zum Versand alles aus einer Hand.",
    "strengths.card1_title": "Echte Manufaktur",
    "strengths.card1_desc": "Wir steuern den gesamten Prozess am Standort Stolzenau: Vom Anmischen des Klebstoffs, über das Beschichten der Trägermaterialien bis hin zur Konfektionierung und Verpackung.",
    "strengths.card2_title": "Geprüfte Qualität",
    "strengths.card2_desc": "Ein lückenlos nach EN ISO 13485 zertifiziertes Qualitätsmanagementsystem und ein Risikomanagement nach EN ISO 14971 sichern die einwandfreie Qualität und Anwendersicherheit.",
    "strengths.card3_title": "Private Label Partner",
    "strengths.card3_desc": "Wir konzipieren und produzieren maßgeschneiderte Handelsmarken (Private Label) für führende Groß- und Einzelhandelsunternehmen sowie klinische Endkunden.",

    // Products Section
    "products.eyebrow": "Unsere Produktvielfalt",
    "products.title": "Pflaster & Wundschnellverbände",
    "products.desc": "Entdecken Sie unser breites Sortiment an hochqualitativen Verbandstoffen für jede Anforderung.",
    "products.tag_comfort": "Komfort",
    "products.tag_industry": "Industrie & Gastro",
    "products.tag_classic": "Klassiker",
    "products.tag_b2b_prod": "B2B Produktion",
    "products.tag_sensitive": "Sensibel",
    "products.tag_outdoor": "Outdoor & Arbeit",
    "products.tag_marketing": "B2B Marketing",
    "products.inquire_btn": "Jetzt anfragen",
    "products.prod1_title": "Air",
    "products.prod2_title": "Comfort",
    "products.prod3_title": "Detektierbar",
    "products.prod4_title": "Elastisch",
    "products.prod5_title": "Industrie- und Handelsmarken",
    "products.prod6_title": "Kinder",
    "products.prod7_title": "Sensitiv",
    "products.prod8_title": "Standard",
    "products.prod9_title": "Wasserabweisend",
    "products.prod10_title": "Werbung",

    "products.air_desc": "Hochflexible und atmungsaktive Pflaster mit einer angenehm anschmiegsamen Oberfläche für den effektiven und hygienischen Schutz kleiner Verletzungen.",
    "products.comfort_desc": "Sehr anschmiegsame Pflaster aus einem innovativen Trägermaterial für den effektiven und hygienischen Schutz kleiner Verletzungen.",
    "products.detectable_desc": "Pflaster mit einer speziellen detektierbaren Wundauflage zur sicheren und hygienischen Anwendung in der Lebensmittelindustrie und Gastronomie.",
    "products.elastic_desc": "Die Pflaster aus einem elastischen, robusten Gewebe und mit einem besonders gut klebenden Klebstoff eignen sich zur zuverlässigen Versorgung von kleinen Verletzungen.",
    "products.private_label_desc": "Langjährige Partnerships mit führenden Groß- und Einzelhandelsunternehmen. Wir setzen Ihre Konzepte und Verpackungswünsche exakt um.",
    "products.kids_desc": "Pflaster mit bunten Motiven für den effektiven und hygienischen Schutz kleiner Verletzungen, besonders für die Kleinen geeignet.",
    "products.sensitive_desc": "Anschmiegsame Vliespflaster für kleine Verletzungen jeglicher Art zur Anwendung auf besonders empfindlicher und sensibler Haut.",
    "products.standard_desc": "Der klassische Wundschnellverband aus robustem Gewebe und mit einem besonders gut klebenden Klebstoff bietet zuverlässigen Schutz.",
    "products.waterproof_desc": "Besonders wasser- und schmutzabweisende Pflaster aus einer widerstandsfähigen Polyethylenfolie für den Schutz kleiner Verletzungen.",
    "products.promo_desc": "Individuelle Verpackungen und Druckmotive für Ihre WERBUNG – das sympathische und nützliche Give-away für Ihre Marke.",

    "products.more_cta_title": "Individuelle Private Label Konzepte",
    "products.more_cta_desc": "Sie benötigen maßgeschneiderte Trägermaterialien, Sondergrößen oder eigene Marken-Verpackungen? Wir setzen Ihre Vorgaben exakt und MDR-konform um.",
    "products.more_cta_btn": "Private-Label Anfrage starten",

    // Company & Quality Section
    "company.eyebrow": "Über Homann-Medical",
    "company.title": "Tradition. Qualität.<br>Verantwortung.",
    "company.lead": "Die <strong>HOMANN-MEDICAL GmbH u. Co. KG</strong> blickt stolz auf eine über 80-jährige Unternehmensgeschichte zurück. Seit unserer Gründung agieren wir als traditionsreiches Familienunternehmen mit klarem Fokus auf erstklassige medizinische Verbandstoffe.",
    "company.p2": "Verantwortung für Umwelt, Soziales und Gesellschaft ist für uns kein Modewort, sondern gelebte Realität an unserem Heimatstandort Stolzenau. Von hier aus beliefern wir den nationalen sowie internationalen Markt mit zuverlässigen Qualitätsprodukten.",
    "company.caption_coating": "Materialbeschichtung",
    "company.caption_converting": "Endkonfektionierung",

    "quality.eyebrow": "Zertifizierte Sicherheit",
    "quality.title": "Strengstes Qualitätsmanagement nach MDR & ISO",
    "quality.desc": "Als Hersteller medizinischer Produkte unterliegen wir strengsten Qualitätsrichtlinien. Unser gesamter Produktions- und Vertriebsprozess ist nach den aktuellsten europäischen Normen zertifiziert. Das garantiert Ihnen und Ihren Kunden lückenlose Sicherheit und Konformität bei jedem einzelnen Verbandstoff.",
    "quality.stat1_label": "Jahre Erfahrung",
    "quality.stat2_label": "Made in Germany",
    "quality.stat3_label": "Konforme Prozesse",

    "quality.cert_title": "ISO 13485 Zertifikat",
    "quality.cert_desc": "Unser offizielles Qualitätsmanagementsystem für Medizinprodukte. Laden Sie das aktuelle Zertifikat als PDF-Dokument herunter.",
    "quality.cert_btn_de": "Zertifikat öffnen (DE)",
    "quality.cert_meta_de": "HOMANN-MEDICAL GmbH u. Co. KG • Deutsch",
    "quality.cert_btn_en": "Certificate (EN)",
    "quality.cert_more_link": "Mehr über Sicherheit & unsere Zertifikate",

    // Reviews Section
    "reviews.eyebrow": "Kundenstimmen",
    "reviews.title": "Was unsere Partner sagen",
    "reviews.card1_text": "„Die Zusammenarbeit mit HOMANN-MEDICAL sichert uns kontinuierlich höchste Produktqualität für unsere Kunden. Ein verlässlicher Partner in der Wundversorgung.“",
    "reviews.card1_author": "Führende Drogeriemarkt-Kette (Handelspartner)",
    "reviews.card2_text": "„Die individuell bedruckten Werbepflaster sind bei unseren Kunden ein großer Erfolg. Hochwertige Haptik, sauberer Druck und extrem nützlich.“",
    "reviews.card2_author": "Marketingleitung (Werbemittel-Kunde)",
    "reviews.card3_text": "„Hervorragende Qualität und extrem zuverlässige Lieferung. Die Private-Label-Pflaster übertreffen unsere Erwartungen. Ein echter Partner!“",
    "reviews.card3_author": "Großhändler für Medizinbedarf, Hamburg",

    // Contact Section & Form
    "contact.eyebrow": "Direktkontakt",
    "contact.title": "Nehmen Sie Kontakt auf",
    "contact.desc": "Fordern Sie unverbindlich Muster an, klären Sie technische Details oder fordern Sie Ihr individuelles Angebot an.",
    "contact.phone_title": "Telefonischer Kontakt",
    "contact.phone_desc": "Rufen Sie uns direkt an:",
    "contact.email_title": "E-Mail Anfrage",
    "contact.email_desc": "Senden Sie uns eine direkte Nachricht:",
    "contact.headquarters_title": "Unternehmenssitz",

    "contact.form_success": "Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns umgehend bei Ihnen.",
    "contact.form_name": "Ihr Name",
    "contact.form_name_placeholder": "Vor- und Nachname",
    "contact.form_company": "Firma / Institution",
    "contact.form_company_placeholder": "Name Ihres Unternehmens",
    "contact.form_email": "E-Mail-Adresse",
    "contact.form_email_placeholder": "name@firma.de",
    "contact.form_phone": "Telefonnummer",
    "contact.form_phone_placeholder": "Für eventuelle Rückfragen",
    "contact.form_product": "Interessiert an Produktkategorie",

    "contact.option_general": "Allgemeine Anfrage / Sonstiges",
    "contact.option_air": "Air (Atmungsaktiv)",
    "contact.option_comfort": "Comfort (Hautnah)",
    "contact.option_detektierbar": "Detektierbar (Lebensmittelindustrie)",
    "contact.option_elastisch": "Elastisch (Gelenk-Versorgung)",
    "contact.option_handel": "Industrie- und Handelsmarken (Private Label)",
    "contact.option_kinder": "Kinder (Bunte Motive)",
    "contact.option_sensitiv": "Sensitiv (Sanftes Vlies)",
    "contact.option_standard": "Standard (Klassischer Schutz)",
    "contact.option_wasser": "Wasserabweisend (PE-Folie)",
    "contact.option_werbung": "Werbung (Werbepflaster)",

    "contact.form_message": "Ihre Nachricht / Bestellanfrage",
    "contact.form_message_placeholder": "Bitte beschreiben Sie Ihren Bedarf (z.B. gewünschte Mengen, Abmessungen, Private-Label Details)...",
    "contact.form_privacy_text": "Ich habe die <a href=\"javascript:void(0);\" id=\"datenschutz-link\">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zu.",
    "contact.form_submit": "Anfrage jetzt senden",
    "contact.form_submitting": "Wird gesendet...",
    "contact.turnstile_alert": "Bitte bestätigen Sie den Spam-Schutz (Turnstile).",
    "contact.error_alert": "Fehler beim Senden: ",
    "contact.connection_error": "Verbindungsfehler: Die Anfrage konnte nicht gesendet werden.",

    // Footer
    "footer.about": "Seit über 80 Jahren Ihr zuverlässiger Partner für hochwertige Wundschnellverbände, medizinische Verbandstoffe und maßgeschneiderte Private Label Lösungen. Made in Germany.",
    "footer.nav_title": "Navigation",
    "footer.contact_title": "Kontakt",
    "footer.google_review": "Google Rezension",
    "footer.cert_title": "Zertifikate",
    "footer.badge_iso": "ISO 13485",
    "footer.badge_mdr": "MDR Konform",
    "footer.copyright": "© 2026 HOMANN-MEDICAL GmbH u. Co.KG. | by <a href=\"https://scholz-friese-webdesign.de/\" target=\"_blank\" style=\"text-decoration: underline; color: #64748B; transition: var(--transition-fast);\">Scholz &amp; Friese Webdesign</a>",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.barrierefreiheit": "Barrierefreiheit",
    "footer.whistleblowing": "Hinweisgeberschutz",

    // Whistleblowing Page
    "wb.eyebrow": "Compliance & Hinweisgeberschutz (HinSchG)",
    "wb.hero_title": "Whistleblowing & Hinweisgeberschutz",
    "wb.hero_desc": "Die Einführung von Meldestellen ist ein wesentlicher Bestandteil des Hinweisgeberschutzgesetzes. Diese Stellen dienen dazu, Rechtsverstöße zu identifizieren, zu untersuchen und zu ahnden.",
    "wb.intro_title": "Vertrauliches Meldesystem",
    "wb.intro_text": "Der Schutz von Hinweisgebern („Whistleblowern“) vor Benachteiligungen, die ihnen aufgrund ihrer Meldungen drohen könnten, ist dabei besonders wichtig. Diese Schutzmaßnahmen sollen verhindern, dass potenzielle Hinweisgeber abgeschreckt werden. Durch rechtzeitige Meldungen können Verstöße frühzeitig erkannt und Schäden für Unternehmen, Mitarbeitende und Geschäftspartner minimiert werden. Bitte beachten Sie, dass Verdachtsmomente und Anschuldigungen erhebliche Auswirkungen haben können. Daher bitten wir Sie, dieses Meldesystem mit der gebotenen Verantwortung und Sorgfalt zu nutzen.",
    "wb.form_success": "Vielen Dank. Ihre vertrauliche Meldung wurde sicher übermittelt und wird umgehend von der zuständigen Stelle geprüft.",
    "wb.ref_label": "Bearbeitungsnummer (bei bestehender Meldung)",
    "wb.ref_placeholder": "Optional – falls bereits vorhanden",
    "wb.name_label": "Name (freiwillig)",
    "wb.name_placeholder": "Optional – leer lassen für anonyme Meldung",
    "wb.email_label": "E-Mail-Adresse (für gesetzliche Status-Rückmeldung)",
    "wb.email_hint": "Um die gesetzlich erforderliche Kommunikation über den Status des Verfahrens sicherzustellen, benötigen wir eine E-Mail-Adresse. Diese muss keinen Rückschluss auf Ihre Person ermöglichen.",
    "wb.email_placeholder": "z.B. anonyme-adresse@anbieter.de",
    "wb.phone_label": "Telefonnummer (freiwillig)",
    "wb.phone_placeholder": "Optional – für eventuelle Rückfragen",
    "wb.country_label": "Land des Vorfalls",
    "wb.country_placeholder": "z.B. Deutschland",
    "wb.company_label": "Betroffenes Unternehmen",
    "wb.company_placeholder": "z.B. HOMANN-MEDICAL GmbH u. Co. KG",
    "wb.relation_label": "Wie stehen Sie zu unserem Unternehmen?",
    "wb.rel_placeholder": "Bitte auswählen...",
    "wb.rel_employee": "Mitarbeiter / Mitarbeiterin",
    "wb.rel_customer": "Kunde / Kundin",
    "wb.rel_supplier": "Lieferant oder Dienstleister",
    "wb.rel_other": "Andere Beziehung",
    "wb.rel_none": "Keine Angaben",
    "wb.guide_title": "Hilfreiche Leitfragen für Ihre Schilderung:",
    "wb.guide_1": "Wer war für den Verstoß verantwortlich?",
    "wb.guide_2": "Was genau ist geschehen?",
    "wb.guide_3": "Wo fand der Vorfall statt?",
    "wb.guide_4": "Wann hat er sich ereignet?",
    "wb.guide_5": "Wie kann der Verstoß nachgewiesen werden?",
    "wb.message_label": "Bitte schildern Sie den Vorfall so ausführlich wie möglich",
    "wb.message_placeholder": "Beschreiben Sie hier den Sachverhalt möglichst konkret. Sollten Dokumente oder Nachweise erforderlich sein, können diese im weiteren Verfahren sicher nachgereicht werden...",
    "wb.privacy_text": "Ich habe die <a href=\"javascript:void(0);\" id=\"datenschutz-link\">Datenschutzerklärung</a> gelesen und stimme der vertraulichen Verarbeitung meiner Angaben im Rahmen des HinSchG zu.",
    "wb.form_submit": "Meldung vertraulich absenden",
    "wb.ext_title": "Externe Meldestelle des Bundes (BfJ)",
    "wb.ext_desc": "Gemäß § 13 Abs. 2 Hinweisgeberschutzgesetz (HinSchG) haben Sie jederzeit das Recht, sich direkt an die offizielle externe Meldestelle des Bundes beim Bundesamt für Justiz zu wenden.",
    "wb.ext_btn": "Zum Portal des Bundesamts für Justiz ↗",
    "wb.post_title": "Vertraulicher Postweg",
    "wb.post_desc": "Für eine vollständig anonyme Meldung ohne digitale Übermittlung können Sie Ihr Anliegen auch jederzeit schriftlich per Post an unsere interne Meldestelle richten:",
    "wb.post_address": "<strong>HOMANN-MEDICAL GmbH u. Co. KG</strong><br>„Vertraulich – Interne Meldestelle“<br>Am Weserufer 39<br>31592 Stolzenau",

    // Certificates Page
    "cert.eyebrow": "Qualitätsmanagement & Compliance",
    "cert.hero_title": "Zertifizierte Sicherheit nach ISO 13485 & MDR",
    "cert.hero_desc": "Als spezialisierter deutscher Hersteller medizinischer Wundschnellverbände und Pflaster unterliegen alle unsere Prozesse am Standort Stolzenau den strengsten europäischen Qualitätsnormen. Hier finden Sie unsere offiziellen Zertifikate zur Einsicht und zum Download.",
    "cert.viewer_title": "ISO 13485:2016 Zertifikat (Dokumentenansicht)",
    "cert.viewer_sub": "HOMANN-MEDICAL GmbH u. Co. KG • Geltungsbereich: Entwicklung, Produktion & Vertrieb medizinischer Verbandstoffe",
    "cert.btn_pdf_de": "Zertifikat PDF (Deutsch)",
    "cert.btn_pdf_en": "Certificate PDF (English)",
    "cert.bar_title": "Zertifikat TÜV SÜD • ISO 13485:2016 (Dokumentenansicht)",
    "cert.btn_open_tab": "PDF in neuem Tab öffnen ↗",
    "cert.pillars_eyebrow": "Unsere Qualitätsgarantie",
    "cert.pillars_title": "Höchste Standards für Industrie, Handel & Klinik",
    "cert.pillars_desc": "Erfahren Sie mehr über die Säulen unseres nach ISO 13485 zertifizierten Managementsystems.",
    "cert.pillar1_title": "DIN EN ISO 13485",
    "cert.pillar1_desc": "Das globale Qualitätsmanagementsystem speziell für Medizinprodukte-Hersteller. Garantierte Beherrschung aller Produktions- und Entwicklungsprozesse sowie kontinuierliche Überwachung durch benannte Stellen.",
    "cert.pillar2_title": "MDR 2017/745 Konformität",
    "cert.pillar2_desc": "Erfüllung aller strengen Auflagen der europäischen Medizinprodukte-Verordnung (MDR). Inklusive UDI-Rückverfolgbarkeit, umfassender technischer Dokumentation und kontinuierlicher klinischer Bewertung.",
    "cert.pillar3_title": "ISO 14971 Risikomanagement",
    "cert.pillar3_desc": "Systematisches Risikomanagement über den gesamten Produktlebenszyklus hinweg. Jede Pflastertype und Fertigungsfolge wird detaillierten Risikoanalysen unterzogen.",
    "cert.pillar4_title": "Made in Germany",
    "cert.pillar4_desc": "Entwicklung, Konfektionierung, Beschichtung und Verpackung direkt am Standort Stolzenau. 100 % Chargenrückverfolgbarkeit für maximale Sicherheit bei Kunden und Partnern.",
    "cert.quote_title": "Verpflichtung der Geschäftsführung",
    "cert.quote_text": "„Die Qualität unserer Verbandstoffe schützt die Gesundheit von Menschen. Deshalb machen wir bei der Einhaltung internationaler Standards und Hygieneauflagen keine Kompromisse. Unsere Zertifizierung nach ISO 13485 ist Versprechen und Pflicht zugleich.“",
    "cert.quote_author": "Apotheker Klaus Homann & Ulrich Meier",
    "cert.quote_role": "Geschäftsführung HOMANN-MEDICAL GmbH u. Co. KG",

    // Modals
    "modal.close": "Schließen",
    "modal.impressum_title": "Impressum",
    "modal.datenschutz_title": "Datenschutzerklärung",
    "modal.barrierefreiheit_title": "Erklärung zur Barrierefreiheit",
    "modal.impressum_body": "<h3>Impressum</h3>\n        <h4>HOMANN-MEDICAL GmbH u. Co.KG</h4>\n        <p>Am Weserufer 39<br>31592 Stolzenau<br>Deutschland</p>\n        <p>Telefon: 05761/900760<br>Fax: 05761/3692<br>E-Mail: contact@homann-medical.de</p>\n        \n        <h4>Vertretungsberechtigte</h4>\n        <p>Apotheker Klaus Homann, Ulrich Meier</p>\n        \n        <h4>Registergericht &amp; Handelsregister</h4>\n        <p>Walsrode HRA 100257</p>\n        \n        <h4>Steuernummer &amp; Umsatzsteuer-Identifikationsnummer</h4>\n        <p>SteuerNr. 34/201/02501<br>USt.-IdNr. DE 116157260</p>\n        \n        <h4>Komplement\u00e4rin</h4>\n        <p>Friho-Handels-Gesellschaft mbH<br>31592 Stolzenau, Registergericht Walsrode HRB 100451</p>",
    "modal.datenschutz_body": "<h3>Datenschutzerkl\u00e4rung</h3>\n        <h4>1. Datenschutz auf einen Blick</h4>\n        <p>Die Betreiber dieser Website nehmen den Schutz Ihrer pers\u00f6nlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerkl\u00e4rung. Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie pers\u00f6nlich identifiziert werden k\u00f6nnen.</p>\n        \n        <h4>2. Verantwortliche Stelle</h4>\n        <p>Die verantwortliche Stelle f\u00fcr die Datenverarbeitung auf dieser Website ist:</p>\n        <p>HOMANN-MEDICAL GmbH u. Co.KG<br>Am Weserufer 39<br>31592 Stolzenau<br>Deutschland</p>\n        <p>Telefon: 05761/900760<br>E-Mail: contact@homann-medical.de</p>\n\n        <h4>3. Datenerfassung auf unserer Website</h4>\n        <h5>Server-Log-Dateien</h5>\n        <p>Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns \u00fcbermittelt. Dies sind: Browsertyp/Browserversion, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und die IP-Adresse. Diese Daten werden nicht mit anderen Datenquellen zusammengef\u00fchrt. Grundlage f\u00fcr die Datenverarbeitung ist Art. 6 Abs. 1 lit. f DS-GVO, der die Verarbeitung von Daten zur Erf\u00fcllung eines Vertrags oder vorvertraglicher Ma\u00dfnahmen gestattet.</p>\n\n        <h5>Cookies</h5>\n        <p>Unsere Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Die meisten der von uns verwendeten Cookies sind so genannte \u201eSession-Cookies\u201c. Sie werden nach Ende Ihres Besuchs automatisch gel\u00f6scht. Andere Cookies bleiben auf Ihrem Endger\u00e4t gespeichert, bis Sie diese l\u00f6schen.</p>\n        <p>Sie k\u00f6nnen Ihren Browser so einstellen, dass Sie \u00fcber das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies f\u00fcr bestimmte F\u00e4lle oder generell ausschlie\u00dfen sowie das automatische L\u00f6schen der Cookies beim Schlie\u00dfen des Browsers aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalit\u00e4t dieser Website eingeschr\u00e4nkt sein.</p>\n\n        <h5>Cloudflare Turnstile (Spam-Schutz)</h5>\n        <p>Wir nutzen auf unserer Website den Dienst Cloudflare Turnstile der Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107, USA. Dieser Dienst dient zur Unterscheidung, ob die Eingabe in unserem Kontaktformular durch eine nat\u00fcrliche Person oder missbr\u00e4uchlich durch maschinelle und automatisierte Verarbeitung erfolgt. Hierbei werden Ihre IP-Adresse sowie gegebenenfalls weitere f\u00fcr Turnstile erforderliche Daten an Cloudflare \u00fcbertragen. Die Datenverarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DS-GVO aus unserem berechtigten Interesse, unsere Website vor automatisiertem Spam und Angriffen zu sch\u00fctzen.</p>\n\n        <h4>4. Kontaktformular</h4>\n        <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und f\u00fcr den Fall von Anschlussfragen bei uns gespeichert. Diese Daten werden \u00fcber unseren technischen Dienstleister (Resend, Inc.) verschl\u00fcsselt \u00fcbertragen. Wir geben diese Daten nicht ohne Ihre Einwilligung an Dritte weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DS-GVO, sofern Ihre Anfrage mit der Erf\u00fcllung eines Vertrags zusammenh\u00e4ngt oder zur Durchf\u00fchrung vorvertraglicher Ma\u00dfnahmen erforderlich ist. In allen \u00fcbrigen F\u00e4llen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DS-GVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DS-GVO), sofern diese abgefragt wurde.</p>\n\n        <h4>5. Google Analytics</h4>\n        <p>Diese Website nutzt Funktionen des Webanalysedienstes Google Analytics. Anbieter ist die Google Ireland Limited (\u201eGoogle\u201c), Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics verwendet Cookies, die eine Analyse der Benutzung der Website durch Sie erm\u00f6glichen. Die durch den Cookie erzeugten Informationen \u00fcber Ihre Benutzung dieser Website werden in der Regel an einen Server von Google in den USA \u00fcbertragen und dort gespeichert.</p>\n        <p>Die Speicherung von Google-Analytics-Cookies und die Nutzung dieses Analyse-Tools erfolgen auf Grundlage von Art. 6 Abs. 1 lit. a DS-GVO (Einwilligung). Sie k\u00f6nnen Ihre Einwilligung jederzeit f\u00fcr die Zukunft widerrufen oder die Erfassung Ihrer Daten verhindern, indem Sie das unter dem folgenden Link verf\u00fcgbare Browser-Plugin herunterladen und installieren: <a href=\"https://tools.google.com/dlpage/gaoptout?hl=de\" target=\"_blank\" style=\"color: var(--color-accent-blue); text-decoration: underline;\">https://tools.google.com/dlpage/gaoptout</a>.</p>\n        <p>Wir haben auf dieser Website die Funktion IP-Anonymisierung aktiviert. Dadurch wird Ihre IP-Adresse von Google innerhalb von Mitgliedstaaten der Europ\u00e4ischen Union oder in anderen Vertragsstaaten des Abkommens \u00fcber den Europ\u00e4ischen Wirtschaftsraum vor der \u00dcbermittlung in die USA gek\u00fcrzt.</p>\n\n        <h4>6. Google Bewertungen</h4>\n        <p>Auf unserer Website ist ein Link und Ikon zur Abgabe und Anzeige von Google-Bewertungen eingebunden. Anbieter ist die Google Ireland Limited. Wenn Sie auf diese Links klicken, werden Sie auf die Server von Google weitergeleitet. Google erfasst dabei Ihre IP-Adresse und speichert diese gegebenenfalls. Die Verlinkung erfolgt auf Grundlage unseres berechtigten Interesses an einer ansprechenden Darstellung unserer Kundenmeinungen und unseres Serviceangebots (Art. 6 Abs. 1 lit. f DS-GVO).</p>\n\n        <h4>7. Ihre Rechte</h4>\n        <p>Sie haben jederzeit das Recht auf unentgeltliche Auskunft \u00fcber Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empf\u00e4nger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder L\u00f6schung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz k\u00f6nnen Sie sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden. Des Weiteren steht Ihnen ein Beschwerderecht bei der zust\u00e4ndigen Datenschutz-Aufsichtsbeh\u00f6rde zu.</p>",
    "modal.barrierefreiheit_body": "<h3>Erkl\u00e4rung zur Barrierefreiheit</h3>\n        <p><strong>Stand: 18. Juli 2026</strong><br><em>Zuletzt \u00fcberpr\u00fcft und aktualisiert am: 18. Juli 2026</em></p>\n        \n        <p>Die Betreiberin dieser Website (HOMANN-MEDICAL GmbH u. Co.KG, <a href=\"https://homan-madical.pages.dev\">homan-madical.pages.dev</a>) legt gro\u00dfen Wert auf eine m\u00f6glichst barrierefreie Zug\u00e4nglichkeit ihrer digitalen Inhalte.</p>\n        \n        <p>Diese Website wurde unter Ber\u00fccksichtigung aktueller Standards f\u00fcr digitale Barrierefreiheit gestaltet und wird kontinuierlich weiter optimiert. Rechtsgrundlagen f\u00fcr diese Erkl\u00e4rung sind das jeweilige Landesgleichstellungsgesetz, die Barrierefreie-Informationstechnik-Verordnung (BITV 2.0) sowie das Barrierefreiheitsst\u00e4rkungsgesetz (BFSG) in Umsetzung des European Accessibility Acts (EAA).</p>\n\n        <h4>1. Vereinbarkeit mit den Anforderungen</h4>\n        <p>Diese Website ist weitestgehend mit den Anforderungen der BITV 2.0 sowie der europ\u00e4ischen Norm EN 301 549 (entsprechend WCAG 2.1/2.2 - Konformit\u00e4tsstufe AA) vereinbar. Die Mehrheit der Funktionen und Inhalte ist bereits barrierefrei zug\u00e4nglich.</p>\n\n        <h4>2. Noch bestehende Einschr\u00e4nkungen</h4>\n        <p>Wir arbeiten stetig an der Verbesserung unseres digitalen Angebots. Einzelne, noch bestehende Einschr\u00e4nkungen betreffen zurzeit:</p>\n        <ul>\n          <li><strong>PDF-Dokumente:</strong> Das QM-Zertifikat ist als PDF eingebunden und unter Umst\u00e4nden nicht vollst\u00e4ndig f\u00fcr Screenreader optimiert. Bei Bedarf stellen wir die Inhalte barrierefrei bereit.</li>\n          <li><strong>Bilder-Slideshow:</strong> Die Hintergrund-Slideshow im Hero-Bereich dient rein dekorativen Zwecken. Kontraste und Helligkeitswerte sind softwareseitig abgedunkelt, um optimale Lesbarkeit des Vordergrundtextes sicherzustellen.</li>\n        </ul>\n\n        <h4>3. Erstellung dieser Erkl\u00e4rung</h4>\n        <p>Diese Erkl\u00e4rung zur Barrierefreiheit wurde am 18. Juli 2026 selbstst\u00e4ndig \u00fcberpr\u00fcft und aktualisiert.</p>\n\n        <h4>4. Feedback und Kontakt</h4>\n        <p>Sollten Ihnen Barrieren auf unserer Website auffallen oder Sie Hinweise zur Verbesserung der Zug\u00e4nglichkeit haben, freuen wir uns \u00fcber Ihre R\u00fcckmeldung. Bitte wenden Sie sich direkt an uns:</p>\n        <div class=\"contact-method\" style=\"margin-top: 15px; padding: 15px; background-color: var(--color-bg-soft); border-left: 4px solid var(--color-accent-teal); border-radius: 4px; display: block; width: auto;\">\n          <strong>HOMANN-MEDICAL GmbH u. Co.KG</strong><br>\n          Am Weserufer 39, 31592 Stolzenau<br>\n          E-Mail: <a href=\"mailto:contact@homann-medical.de\">contact@homann-medical.de</a><br>\n          Telefon: <a href=\"tel:05761900760\">05761 - 90 07 60</a>\n        </div>\n\n        <h4>5. Durchsetzungsverfahren</h4>\n        <p>Falls Sie innerhalb von sechs Wochen keine zufriedenstellende Antwort auf Ihre Anfrage zur Barrierefreiheit erhalten, k\u00f6nnen Sie sich an die zust\u00e4ndige Durchsetzungsstelle Ihres Bundeslandes wenden:</p>\n        <p>\n          <strong>Schlichtungsstelle nach dem Behindertengleichstellungsgesetz (BGG)</strong><br>\n          Gesch\u00e4ftsstelle der Schlichtungsstelle beim Beauftragten der Bundesregierung f\u00fcr die Belange von Menschen mit Behinderungen<br>\n          Mauerstra\u00dfe 53, 10117 Berlin<br>\n          E-Mail: <a href=\"mailto:info@schlichtungsstelle-bgg.de\">info@schlichtungsstelle-bgg.de</a><br>\n          Internet: <a href=\"https://www.schlichtungsstelle-bgg.de\" target=\"_blank\" style=\"color: var(--color-accent-blue); text-decoration: underline;\">www.schlichtungsstelle-bgg.de</a>\n        </p>"
  },

  en: {
    // Meta & Document
    "meta.title": "Homann-Medical | Premium Plaster Manufacturer & Private Label Solutions",
    "meta.description": "HOMANN-MEDICAL is your reliable German partner for premium adhesive bandages, plasters, and medical dressings. Market leader with over 80 years of excellence. Made in Germany.",
    "meta.title_cert": "Certificates & Quality Management | HOMANN-MEDICAL",
    "meta.description_cert": "Official ISO 13485:2016 certificates and MDR compliance documentation of HOMANN-MEDICAL GmbH u. Co. KG. German quality and certified safety.",
    "meta.title_wb": "Whistleblowing & Compliance Reporting | HOMANN-MEDICAL",
    "meta.description_wb": "Confidential whistleblowing reporting system under the German Whistleblower Protection Act (HinSchG) for HOMANN-MEDICAL GmbH u. Co. KG.",

    // Header & Navigation
    "nav.home": "Home",
    "nav.strengths": "Advantages",
    "nav.products": "Products",
    "nav.company": "Company",
    "nav.certificates": "Certificates",
    "nav.contact": "Contact",
    "nav.mobile_copyright": "© 2026 Homann-Medical",
    "header.cta": "Request Quote",
    "header.phone_label": "Direct Phone: +49 5761 900760",

    // Hero Section
    "hero.eyebrow": "Made in Germany",
    "hero.title": "Medical Dressings Crafted to <span>Perfection</span>.",
    "hero.desc": "For over 80 years, your trusted partner for high-grade plasters, adhesive bandages, and customized private-label concepts. Engineered and manufactured with certified quality assurance at our Stolzenau facility in Germany.",
    "hero.cta_primary": "Request a Quote Now",
    "hero.cta_secondary": "Call Directly",
    "hero.badge_iso": "EN ISO 13485 Certified",
    "hero.badge_mdr": "MDR Compliant (EU 2017/745)",

    // Trust Bar
    "trust.iso": "EN ISO 13485 (Certified)",
    "trust.risk": "EN ISO 14971 (Risk Management)",
    "trust.mdr": "MDR 2017/745 Compliant",
    "trust.germany": "Made in Germany",

    // Strengths Section
    "strengths.eyebrow": "What Sets Us Apart",
    "strengths.title": "Reliability. Flexibility. Experience.",
    "strengths.desc": "As an owner-managed family enterprise, we deliver everything from development and production to dispatch from a single source.",
    "strengths.card1_title": "True Manufacturing Excellence",
    "strengths.card1_desc": "We control the complete manufacturing process at our Stolzenau facility: from formulating adhesives and coating backing substrates to converting and final packaging.",
    "strengths.card2_title": "Certified Quality",
    "strengths.card2_desc": "A quality management system fully certified to EN ISO 13485 and risk management per EN ISO 14971 ensure consistent excellence and maximum patient safety.",
    "strengths.card3_title": "Private Label Partner",
    "strengths.card3_desc": "We design and manufacture tailored private label lines for leading retail chains, wholesalers, and clinical institutions worldwide.",

    // Products Section
    "products.eyebrow": "Our Product Portfolio",
    "products.title": "Plasters & Adhesive Bandages",
    "products.desc": "Discover our comprehensive range of high-grade medical dressings designed for every requirement.",
    "products.tag_comfort": "Comfort",
    "products.tag_industry": "Industry & Food",
    "products.tag_classic": "Classic",
    "products.tag_b2b_prod": "B2B Production",
    "products.tag_sensitive": "Sensitive",
    "products.tag_outdoor": "Outdoor & Work",
    "products.tag_marketing": "B2B Marketing",
    "products.inquire_btn": "Inquire Now",
    "products.prod1_title": "Air",
    "products.prod2_title": "Comfort",
    "products.prod3_title": "Detectable",
    "products.prod4_title": "Elastic",
    "products.prod5_title": "Private Label & Custom Brands",
    "products.prod6_title": "Children's Plasters",
    "products.prod7_title": "Sensitive",
    "products.prod8_title": "Standard",
    "products.prod9_title": "Water-Resistant",
    "products.prod10_title": "Promotional Plasters",

    "products.air_desc": "Highly flexible, breathable plasters with a soft touch finish for reliable, hygienic protection of minor wounds.",
    "products.comfort_desc": "Exceptionally supple plasters made of innovative substrate materials for comfortable, skin-friendly protection.",
    "products.detectable_desc": "Detectable plasters engineered with an integrated detection layer for safe, contamination-free use in food processing and catering.",
    "products.elastic_desc": "Plasters made from robust, elastic fabric with superior adhesive strength, ideal for flexible joint coverage and heavy-duty use.",
    "products.private_label_desc": "Long-standing partnerships with leading wholesale and retail corporations. We realize your brand concepts and packaging specifications with precision.",
    "products.kids_desc": "Colorful child-friendly plaster strips for gentle, reliable, and tear-free protection of minor cuts and scrapes for children.",
    "products.sensitive_desc": "Hypoallergenic, ultra-soft non-woven fleece plasters formulated specifically for delicate, sensitive skin.",
    "products.standard_desc": "The classic first-aid adhesive bandage made of durable woven fabric with high-tack adhesive for dependable daily protection.",
    "products.waterproof_desc": "Highly water- and dirt-repellent plasters made from durable polyethylene film for reliable protection in wet environments.",
    "products.promo_desc": "Customized packaging and bespoke imprint designs for your advertising – a sympathetic and practical promotional give-away for your brand.",

    "products.more_cta_title": "Bespoke Private Label Solutions",
    "products.more_cta_desc": "Need custom backing materials, special dimensions, or customized retail packaging? We implement your requirements with precision and full MDR compliance.",
    "products.more_cta_btn": "Start Private Label Inquiry",

    // Company & Quality Section
    "company.eyebrow": "About Homann-Medical",
    "company.title": "Tradition. Quality.<br>Responsibility.",
    "company.lead": "<strong>HOMANN-MEDICAL GmbH u. Co. KG</strong> proudly looks back on more than 80 years of company history. Since our founding, we have operated as a dedicated family enterprise focusing on first-class medical dressings.",
    "company.p2": "Environmental, social, and corporate responsibility is not just a buzzword for us, but living practice at our Stolzenau headquarters. From here, we supply national and international markets with dependable quality products.",
    "company.caption_coating": "Material Coating",
    "company.caption_converting": "Converting & Packaging",

    "quality.eyebrow": "Certified Safety",
    "quality.title": "Rigorous Quality Management per MDR & ISO",
    "quality.desc": "As a medical product manufacturer, we adhere to the strictest quality standards. Our entire production and distribution process is certified according to the latest European regulations, ensuring end-to-end safety and compliance for every single dressing.",
    "quality.stat1_label": "Years of Experience",
    "quality.stat2_label": "Made in Germany",
    "quality.stat3_label": "Compliant Processes",

    "quality.cert_title": "ISO 13485 Certificate",
    "quality.cert_desc": "Our official quality management system for medical devices. View and download our current certificate as a PDF document.",
    "quality.cert_btn_de": "Open Certificate (DE)",
    "quality.cert_meta_de": "HOMANN-MEDICAL GmbH u. Co. KG • German",
    "quality.cert_btn_en": "Open Certificate (EN)",
    "quality.cert_more_link": "More about safety & our certificates",

    // Reviews Section
    "reviews.eyebrow": "Client Testimonials",
    "reviews.title": "What Our Partners Say",
    "reviews.card1_text": "“Collaborating with HOMANN-MEDICAL consistently guarantees the highest product quality for our customers. A dependable, first-rate partner in wound care.”",
    "reviews.card1_author": "Leading Drugstore Chain (Retail Partner)",
    "reviews.card2_text": "“The custom-printed promotional plasters are an outstanding success with our clients. Superior tactile finish, sharp printing, and extremely useful.”",
    "reviews.card2_author": "Head of Marketing (Corporate Merchandise Client)",
    "reviews.card3_text": "“Exceptional product quality and remarkably reliable delivery. The private label plasters exceed our high expectations. A true partner!”",
    "reviews.card3_author": "Medical Supply Wholesaler, Hamburg",

    // Contact Section & Form
    "contact.eyebrow": "Direct Contact",
    "contact.title": "Get in Touch",
    "contact.desc": "Request samples without obligation, clarify technical specifications, or request your custom commercial quotation.",
    "contact.phone_title": "Phone Contact",
    "contact.phone_desc": "Call us directly:",
    "contact.email_title": "Email Inquiry",
    "contact.email_desc": "Send us a direct message:",
    "contact.headquarters_title": "Headquarters",

    "contact.form_success": "Thank you! Your inquiry has been sent successfully. We will get back to you promptly.",
    "contact.form_name": "Your Name",
    "contact.form_name_placeholder": "First and last name",
    "contact.form_company": "Company / Institution",
    "contact.form_company_placeholder": "Company name",
    "contact.form_email": "Email Address",
    "contact.form_email_placeholder": "name@company.com",
    "contact.form_phone": "Phone Number",
    "contact.form_phone_placeholder": "For callback questions",
    "contact.form_product": "Interested in Product Category",

    "contact.option_general": "General Inquiry / Other",
    "contact.option_air": "Air (Breathable)",
    "contact.option_comfort": "Comfort (Conforming)",
    "contact.option_detektierbar": "Detectable (Food Industry)",
    "contact.option_elastisch": "Elastic (Joints & High Motion)",
    "contact.option_handel": "Retail & Brand Partnerships (Private Label)",
    "contact.option_kinder": "Children (Colorful Motifs)",
    "contact.option_sensitiv": "Sensitive (Soft Fleece)",
    "contact.option_standard": "Standard (Classic Protection)",
    "contact.option_wasser": "Water-Repellent (PE Film)",
    "contact.option_werbung": "Promotional (Branded Plasters)",

    "contact.form_message": "Your Message / Order Inquiry",
    "contact.form_message_placeholder": "Please describe your requirements (e.g. estimated volumes, dimensions, private label specs)...",
    "contact.form_privacy_text": "I have read the <a href=\"javascript:void(0);\" id=\"datenschutz-link\">Privacy Policy</a> and consent to the processing of my data.",
    "contact.form_submit": "Send Inquiry Now",
    "contact.form_submitting": "Sending...",
    "contact.turnstile_alert": "Please complete the spam protection verification (Turnstile).",
    "contact.error_alert": "Submission error: ",
    "contact.connection_error": "Connection error: The inquiry could not be sent.",

    // Footer
    "footer.about": "For over 80 years, your dependable partner for premium adhesive bandages, medical dressings, and tailored private label solutions. Made in Germany.",
    "footer.nav_title": "Navigation",
    "footer.contact_title": "Contact",
    "footer.google_review": "Google Review",
    "footer.cert_title": "Certificates",
    "footer.badge_iso": "ISO 13485",
    "footer.badge_mdr": "MDR Compliant",
    "footer.copyright": "© 2026 HOMANN-MEDICAL GmbH u. Co.KG. | by <a href=\"https://scholz-friese-webdesign.de/\" target=\"_blank\" style=\"text-decoration: underline; color: #64748B; transition: var(--transition-fast);\">Scholz &amp; Friese Webdesign</a>",
    "footer.impressum": "Legal Notice",
    "footer.datenschutz": "Privacy Policy",
    "footer.barrierefreiheit": "Accessibility",
    "footer.whistleblowing": "Whistleblowing",

    // Whistleblowing Page
    "wb.eyebrow": "Compliance & Whistleblower Protection",
    "wb.hero_title": "Whistleblowing & Reporting Channel",
    "wb.hero_desc": "The establishment of reporting offices is an essential part of the Whistleblower Protection Act. These channels serve to identify, investigate, and address legal violations.",
    "wb.intro_title": "Confidential Reporting System",
    "wb.intro_text": "Protecting whistleblowers against retaliation they might face as a result of their reports is of utmost importance. These safeguards are designed to ensure potential whistleblowers are not deterred. Timely reporting allows violations to be identified early and minimizes harm to the company, employees, and business partners. Please keep in mind that suspicions and allegations can have serious consequences, so we ask that you use this reporting channel responsibly and with due care.",
    "wb.form_success": "Thank you. Your confidential report has been securely submitted and will be reviewed promptly by the responsible office.",
    "wb.ref_label": "Case Reference Number (for existing reports)",
    "wb.ref_placeholder": "Optional – if already available",
    "wb.name_label": "Name (optional)",
    "wb.name_placeholder": "Optional – leave blank for an anonymous report",
    "wb.email_label": "Email Address (for statutory status updates)",
    "wb.email_hint": "To ensure legally required communication regarding the status of the proceedings, we require an email address. It does not need to allow identification of your person.",
    "wb.email_placeholder": "e.g. anonymous-mailbox@provider.com",
    "wb.phone_label": "Phone Number (optional)",
    "wb.phone_placeholder": "Optional – for potential follow-up questions",
    "wb.country_label": "Country of Incident",
    "wb.country_placeholder": "e.g. Germany",
    "wb.company_label": "Company Concerned",
    "wb.company_placeholder": "e.g. HOMANN-MEDICAL GmbH u. Co. KG",
    "wb.relation_label": "What is your relationship to our company?",
    "wb.rel_placeholder": "Please select...",
    "wb.rel_employee": "Employee",
    "wb.rel_customer": "Customer",
    "wb.rel_supplier": "Supplier or Service Provider",
    "wb.rel_other": "Other Relationship",
    "wb.rel_none": "Prefer not to say",
    "wb.guide_title": "Helpful points to include in your report:",
    "wb.guide_1": "Who was responsible for the violation?",
    "wb.guide_2": "What exactly happened?",
    "wb.guide_3": "Where did the incident take place?",
    "wb.guide_4": "When did it occur?",
    "wb.guide_5": "How can the violation be substantiated or proven?",
    "wb.message_label": "Please describe the incident in as much detail as possible",
    "wb.message_placeholder": "Please describe the facts as specifically as possible. Supporting documents or evidence can be submitted securely during further proceedings if required...",
    "wb.privacy_text": "I have read the <a href=\"javascript:void(0);\" id=\"datenschutz-link\">Privacy Policy</a> and consent to the confidential processing of my report under the Whistleblower Protection Act.",
    "wb.form_submit": "Submit Confidential Report",
    "wb.ext_title": "Federal External Reporting Office (BfJ)",
    "wb.ext_desc": "Pursuant to Section 13 (2) of the German Whistleblower Protection Act (HinSchG), you have the right at any time to contact the official Federal External Reporting Office at the Federal Office of Justice directly.",
    "wb.ext_btn": "Visit Federal Office of Justice Portal ↗",
    "wb.post_title": "Confidential Postal Mail",
    "wb.post_desc": "For a completely anonymous report without digital transmission, you may also send your report by postal mail at any time to our internal reporting office:",
    "wb.post_address": "<strong>HOMANN-MEDICAL GmbH u. Co. KG</strong><br>“Confidential – Internal Reporting Office”<br>Am Weserufer 39<br>31592 Stolzenau, Germany",

    // Certificates Page
    "cert.eyebrow": "Quality Management & Compliance",
    "cert.hero_title": "Certified Safety per ISO 13485 & MDR",
    "cert.hero_desc": "As a specialized German manufacturer of medical adhesive bandages and plasters, all our processes at our Stolzenau facility comply with the highest European quality standards. View and download our official certificates below.",
    "cert.viewer_title": "ISO 13485:2016 Certificate (Document View)",
    "cert.viewer_sub": "HOMANN-MEDICAL GmbH u. Co. KG • Scope: Development, manufacture & distribution of medical dressings",
    "cert.btn_pdf_de": "Certificate PDF (German)",
    "cert.btn_pdf_en": "Certificate PDF (English)",
    "cert.bar_title": "TÜV SÜD Certificate • ISO 13485:2016 (Document View)",
    "cert.btn_open_tab": "Open PDF in new tab ↗",
    "cert.pillars_eyebrow": "Our Quality Guarantee",
    "cert.pillars_title": "Highest Standards for Industry, Retail & Healthcare",
    "cert.pillars_desc": "Discover more about the core pillars of our ISO 13485-certified quality management system.",
    "cert.pillar1_title": "DIN EN ISO 13485",
    "cert.pillar1_desc": "The global quality management system specifically for medical device manufacturers. Full mastery of all development and manufacturing procedures, continuously audited by notified bodies.",
    "cert.pillar2_title": "MDR 2017/745 Compliance",
    "cert.pillar2_desc": "Full compliance with the rigorous European Medical Device Regulation (MDR). Including UDI tracking, detailed technical documentation, and continuous clinical evaluation.",
    "cert.pillar3_title": "ISO 14971 Risk Management",
    "cert.pillar3_desc": "Systematic risk management throughout the entire product lifecycle. Every plaster type and production run is subjected to comprehensive risk assessments.",
    "cert.pillar4_title": "Made in Germany",
    "cert.pillar4_desc": "Development, coating, converting, and packaging on-site in Stolzenau. 100% batch traceability for ultimate reliability and security.",
    "cert.quote_title": "Management Commitment",
    "cert.quote_text": "“The quality of our medical dressings protects human health. We therefore make no compromises when adhering to international standards and hygiene regulations. Our ISO 13485 certification is both our promise and our obligation.”",
    "cert.quote_author": "Pharmacist Klaus Homann & Ulrich Meier",
    "cert.quote_role": "Managing Directors, HOMANN-MEDICAL GmbH u. Co. KG",

    // Modals
    "modal.close": "Close",
    "modal.impressum_title": "Legal Notice / Impressum",
    "modal.datenschutz_title": "Privacy Policy",
    "modal.barrierefreiheit_title": "Accessibility Statement",
    "modal.impressum_body": "<h3>Legal Notice (Impressum)</h3>\n<h4>HOMANN-MEDICAL GmbH u. Co.KG</h4>\n<p>Am Weserufer 39<br>31592 Stolzenau<br>Germany</p>\n<p>Phone: +49 5761 900760<br>Fax: +49 5761 3692<br>Email: contact@homann-medical.de</p>\n\n<h4>Authorized Representatives</h4>\n<p>Pharmacist Klaus Homann, Ulrich Meier (Managing Directors)</p>\n\n<h4>Registration Court &amp; Commercial Register</h4>\n<p>Walsrode District Court, HRA 100257</p>\n\n<h4>Tax Number &amp; VAT Identification Number</h4>\n<p>Tax No. 34/201/02501<br>VAT ID: DE 116157260</p>\n\n<h4>General Partner</h4>\n<p>Friho-Handels-Gesellschaft mbH<br>31592 Stolzenau, Registration Court Walsrode HRB 100451</p>",
    "modal.datenschutz_body": "<h3>Privacy Policy</h3>\n<h4>1. Privacy at a Glance</h4>\n<p>The operators of this website take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with statutory data protection regulations and this Privacy Policy. When you use this website, various pieces of personal data are collected. Personal data refers to data with which you can be personally identified.</p>\n\n<h4>2. Controller (Responsible Entity)</h4>\n<p>The controller responsible for data processing on this website is:</p>\n<p>HOMANN-MEDICAL GmbH u. Co.KG<br>Am Weserufer 39<br>31592 Stolzenau<br>Germany</p>\n<p>Phone: +49 5761 900760<br>Email: contact@homann-medical.de</p>\n\n<h4>3. Data Collection on Our Website</h4>\n<h5>Server Log Files</h5>\n<p>The provider of these pages automatically collects and stores information in server log files that your browser automatically transmits to us: browser type/version, operating system used, referrer URL, host name of the accessing computer, time of server request, and IP address. This data is not combined with other data sources. The basis for data processing is Art. 6(1)(f) GDPR, which permits processing for the performance of a contract or preliminary measures.</p>\n\n<h5>Cookies</h5>\n<p>Our website uses cookies in some places. Cookies do not harm your computer and do not contain viruses. They serve to make our offer more user-friendly, effective, and secure. Most cookies we use are \"session cookies\" which are automatically deleted after your visit. Other cookies remain stored on your end device until you delete them.</p>\n<p>You can configure your browser to inform you about the setting of cookies and only allow cookies on a case-by-case basis, exclude cookies for certain cases or in general, and enable the automatic deletion of cookies when closing the browser. Disabling cookies may limit the functionality of this website.</p>\n\n<h5>Cloudflare Turnstile (Spam Protection)</h5>\n<p>We use the Cloudflare Turnstile service provided by Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107, USA. This service distinguishes whether input into our contact form is submitted by a natural person or misused via automated processing. In doing so, your IP address and other data required by Turnstile are transmitted to Cloudflare. Processing is based on Art. 6(1)(f) GDPR out of our legitimate interest in safeguarding our website against spam and automated attacks.</p>\n\n<h4>4. Contact Form</h4>\n<p>If you send us inquiries via the contact form, your details from the form, including the contact details you provided, are stored to process the inquiry and in case of follow-up questions. This data is transmitted encrypted via our technical service provider (Resend, Inc.). We do not disclose this data without your consent. Data processing is based on Art. 6(1)(b) GDPR (contractual or pre-contractual measures) or Art. 6(1)(f) GDPR (legitimate interest in processing your inquiry effectively).</p>\n\n<h4>5. Google Analytics</h4>\n<p>This website uses functions of the web analytics service Google Analytics provided by Google Ireland Limited (\"Google\"), Gordon House, Barrow Street, Dublin 4, Ireland. Google Analytics uses cookies that enable an analysis of your website use. Information generated by the cookie is usually transmitted to a Google server in the USA and stored there.</p>\n<p>The storage of Google Analytics cookies and usage of this tool are based on Art. 6(1)(a) GDPR (consent). You can revoke your consent at any time or prevent data collection by installing the browser plugin available at: <a href=\"https://tools.google.com/dlpage/gaoptout?hl=en\" target=\"_blank\" style=\"color: var(--color-accent-blue); text-decoration: underline;\">https://tools.google.com/dlpage/gaoptout</a>.</p>\n<p>We have activated IP anonymization on this website so that your IP address is truncated within member states of the European Union or in other parties to the Agreement on the European Economic Area before transmission to the USA.</p>\n\n<h4>6. Google Reviews</h4>\n<p>A link and icon for submitting and viewing Google reviews is integrated on our website. Provider is Google Ireland Limited. Clicking these links forwards you to Google servers. Google records your IP address. This link is based on our legitimate interest in presenting customer feedback and services attractively (Art. 6(1)(f) GDPR).</p>\n\n<h4>7. Your Rights</h4>\n<p>You have the right at any time to receive free information about your stored personal data, its origin, recipients, and purpose of data processing, as well as a right to correction, blocking, or deletion of this data. For this purpose or for further privacy inquiries, you can contact us at any time using the address provided in the Legal Notice. You also have the right to lodge a complaint with the competent supervisory authority.</p>",
    "modal.barrierefreiheit_body": "<h3>Accessibility Statement</h3>\n<p><strong>Status: July 18, 2026</strong><br><em>Last reviewed and updated on: July 18, 2026</em></p>\n\n<p>The operator of this website (HOMANN-MEDICAL GmbH u. Co.KG, <a href=\"https://homan-madical.pages.dev\">homan-madical.pages.dev</a>) attaches great importance to ensuring maximum digital accessibility for all users.</p>\n\n<p>This website has been designed in accordance with contemporary digital accessibility standards and is continually optimized. Legal foundations include the relevant German state equality laws, the Accessible Information Technology Ordinance (BITV 2.0), and the German Accessibility Strengthening Act (BFSG) implementing the European Accessibility Act (EAA).</p>\n\n<h4>1. Compliance Status</h4>\n<p>This website is largely compliant with the requirements of BITV 2.0 and the European standard EN 301 549 (corresponding to WCAG 2.1/2.2 - Conformance Level AA). The majority of features and content are already fully accessible.</p>\n\n<h4>2. Current Known Limitations</h4>\n<p>We work continuously to improve our digital services. Individual remaining limitations currently include:</p>\n<ul>\n  <li><strong>PDF Documents:</strong> The QM certificate is embedded as a PDF and may not yet be fully screen-reader optimized. We gladly provide accessible alternatives upon request.</li>\n  <li><strong>Image Slideshow:</strong> The hero background slideshow serves purely decorative purposes. Software contrast dimming is applied to ensure optimal readability of foreground text.</li>\n</ul>\n\n<h4>3. Statement Preparation</h4>\n<p>This accessibility statement was reviewed and updated on July 18, 2026.</p>\n\n<h4>4. Feedback and Contact</h4>\n<p>If you notice any barriers on our website or wish to suggest improvements regarding accessibility, we look forward to your feedback. Please contact us directly:</p>\n<div class=\"contact-method\" style=\"margin-top: 15px; padding: 15px; background-color: var(--color-bg-soft); border-left: 4px solid var(--color-accent-teal); border-radius: 4px; display: block; width: auto;\">\n  <strong>HOMANN-MEDICAL GmbH u. Co.KG</strong><br>\n  Am Weserufer 39, 31592 Stolzenau<br>\n  Email: <a href=\"mailto:contact@homann-medical.de\">contact@homann-medical.de</a><br>\n  Phone: <a href=\"tel:05761900760\">+49 5761 900760</a>\n</div>\n\n<h4>5. Enforcement Procedure</h4>\n<p>If you do not receive a satisfactory response to your inquiry regarding accessibility within six weeks, you may contact the relevant federal enforcement body:</p>\n<p>\n  <strong>Conciliation Body under the German Act on Equal Opportunities for Persons with Disabilities (BGG)</strong><br>\n  Office of the Federal Government Commissioner for Matters relating to Persons with Disabilities<br>\n  Mauerstra\u00dfe 53, 10117 Berlin, Germany<br>\n  Email: <a href=\"mailto:info@schlichtungsstelle-bgg.de\">info@schlichtungsstelle-bgg.de</a><br>\n  Web: <a href=\"https://www.schlichtungsstelle-bgg.de\" target=\"_blank\" style=\"color: var(--color-accent-blue); text-decoration: underline;\">www.schlichtungsstelle-bgg.de</a>\n</p>"
  }
};

/**
 * Global Translation Controller
 */
window.HomannI18n = (function() {
  const STORAGE_KEY = 'homann_lang';
  let currentLang = 'de';

  function getSavedLanguage() {
    // 1. Check URL param '?lang='
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlLang = urlParams.get('lang');
      if (urlLang && (urlLang === 'de' || urlLang === 'en')) {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
    } catch (e) {}

    // 2. Check localStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'de' || stored === 'en') {
        return stored;
      }
    } catch (e) {}

    return 'de';
  }

  function setLanguage(lang, persist = true) {
    if (lang !== 'de' && lang !== 'en') lang = 'de';
    currentLang = lang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    }

    // Update HTML root lang attribute
    document.documentElement.lang = lang;

    // Translate page elements
    const dict = translations[lang] || translations.de;

    // Text & HTML content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<') && dict[key].includes('>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Titles
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) {
        el.title = dict[key];
      }
    });

    // Page Title & Meta Description
    const isCertPage = window.location.pathname.includes('zertifikate');
    const isWbPage = window.location.pathname.includes('whistleblowing');
    if (isCertPage) {
      if (dict['meta.title_cert']) document.title = dict['meta.title_cert'];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict['meta.description_cert']) {
        metaDesc.setAttribute('content', dict['meta.description_cert']);
      }
    } else if (isWbPage) {
      if (dict['meta.title_wb']) document.title = dict['meta.title_wb'];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict['meta.description_wb']) {
        metaDesc.setAttribute('content', dict['meta.description_wb']);
      }
    } else {
      if (dict['meta.title']) document.title = dict['meta.title'];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict['meta.description']) {
        metaDesc.setAttribute('content', dict['meta.description']);
      }
    }

    // Update switcher buttons UI state
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang-btn');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Re-bind modal triggers in case privacy links were re-rendered in innerHTML
    if (window.HomannRebindModals) {
      window.HomannRebindModals();
    }

    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  }

  function init() {
    const initialLang = getSavedLanguage();
    setLanguage(initialLang, false);

    // Bind click listeners on all language switcher buttons across DOM
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang-btn]');
      if (btn) {
        e.preventDefault();
        const selectedLang = btn.getAttribute('data-lang-btn');
        if (selectedLang && selectedLang !== currentLang) {
          setLanguage(selectedLang, true);
        }
      }
    });
  }

  function t(key) {
    const dict = translations[currentLang] || translations.de;
    return dict[key] !== undefined ? dict[key] : key;
  }

  return {
    init,
    setLanguage,
    getCurrentLanguage: () => currentLang,
    t
  };
})();

// Auto-run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.HomannI18n.init());
} else {
  window.HomannI18n.init();
}
