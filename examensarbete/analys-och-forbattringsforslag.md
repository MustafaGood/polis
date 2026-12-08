# Analys och förbättringsförslag

## Avgränsning och underlag

Analysen gäller det granskade flödet i den vanliga Polis-deltagarklienten: rösta på ett påstående samt skriva och skicka en kommentar. Den omfattar inte hela Polis, alpha-klienten eller eID-inloggning. Underlaget är den dokumenterade baslinjen `d1e3b07`, uppföljningen i [kodningschecklistan](./kodningschecklista.md), riktade tester och manuella kontroller med tangentbord och Narrator. Skärmläsaruppläsningen bekräftades av användaren; den har inte mätts automatiskt.

Bedömningarna nedan gäller de valda kriterierna och det testade flödet. De är inte ett påstående om att hela tjänsten uppfyller WCAG.

## Fynd, påverkan och åtgärder

| WCAG-kriterium | Nuläge och möjlig påverkan | Åtgärd och uppföljning |
|---|---|---|
| 1.3.1 Information och relationer | I baslinjen var kommentarsfältets instruktioner inte uttryckligen kopplade till fältet med `aria-describedby`. En skärmläsaranvändare kunde därför missa eller behöva leta efter instruktionerna. | Instruktionsområdet har ett ID som kopplas till fältet med `aria-describedby`. Fältbeskrivningen kontrollerades i tillgänglighetsträdet. |
| 2.1.1 Tangentbord | Röstningsknappar, kommentarsfält och Submit kunde användas med tangentbord. Inbyggda knappelement bevarar Enter- och mellanslagsstöd; ingen egen tangentbordshantering behövdes för själva aktiveringen. | Tab, Shift+Tab, Enter och mellanslag testades. De riktade regressionstesterna bekräftar att musröstning inte flyttar fokus och att fokus återställs efter tangentbordsröstning. |
| 2.4.3 Fokusordning | Efter en tangentbordsröst kunde fokus förloras när nästa påstående renderades. Det riskerade att lämna användaren osäker på var hen befann sig i flödet. | Fokus återställs till samma röstningsknapp efter att nästa påstående visats. Test och regressionstest verifierade beteendet. |
| 2.4.7 Synligt fokus | Fokusmarkering saknades eller var inte tillräckligt tydlig på kontroller i den granskade kommentarsvyn. Det kunde göra det svårt att se vilken kontroll som skulle aktiveras. | En tydlig fokusram lades till för relevanta länkar, knappar och fält. Markeringen kontrollerades visuellt mot de testade bakgrunderna och att den inte klipptes bort. |
| 3.3.1 Identifiering av fel | Baslinjens tomt-fel visades, men fältet fick inte `aria-invalid` och felet var inte kopplat till fältet. En användare kunde få svårt att hitta vilket fält som behövde rättas. | Tomt, blanksteg och för lång text ger formulärfel. Fältet får `aria-invalid="true"` och feltexten kopplas via `aria-describedby`; statusen tas bort när inmatningen rättas. |
| 3.3.2 Etiketter eller instruktioner | Fältet hade en synlig etikett, men instruktionernas samband med fältet var inte tillräckligt uttryckligt för hjälpmedel. | Etiketten finns kvar och instruktionerna kopplas till fältet. Hjälptexten beskriver att deltagaren skriver ett fristående inlägg. |
| 3.3.3 Förslag vid fel | Baslinjens längdgränser och formulärvalidering använde inte samma gemensamma gräns. En deltagare riskerade att möta inkonsekventa begränsningar eller få otillräcklig hjälp att rätta texten. | `CHARACTER_LIMIT` används för både `maxlength` och validering. Fel för längd och tom text visas nära formuläret och kan kopplas till fältet. |
| 4.1.3 Statusmeddelanden | Frågevarningen var dold för hjälpmedel med `aria-hidden`, och återkoppling om inskickad kommentar eller nästa påstående behövde verifieras som statusannonsering. | Frågevarningen exponeras som en enda alert. Kommentarbekräftelse och information om nästa påstående använder `role="status"`. Användaren bekräftade uppläsning med Narrator; dubbla uppläsningar testades inte separat. |

## Prioritering

1. **Fel och formulärrelationer** — högst prioritet eftersom otydligt fältinnehåll eller fel kan hindra deltagaren från att skicka en kommentar. Koppling av instruktioner, feltext och fältets ogiltiga status åtgärdar detta.
2. **Tangentbordsflöde och fokus** — hög prioritet eftersom fokusförlust efter röstning kan bryta deltagandet. Återställning av fokus och synlig fokusram gör nästa steg tydligare.
3. **Statusannonsering** — hög prioritet för deltagare som använder skärmläsare, eftersom röstning och inskickning annars kan sakna begriplig återkoppling. Statusroller infördes och uppläsning kontrollerades manuellt.

De tre områdena har åtgärdats inom den avgränsade klientdelen och verifierats enligt checklistan. Ingen av åtgärderna innebär en fullständig WCAG-certifiering.

## Begränsningar och fortsatt arbete

- Resultaten gäller en testkonversation och det valda flödet i den vanliga deltagarklienten.
- Testerna täcker inte alla webbläsare, skärmläsare, språk, teman eller enheter.
- Dubbla eller upprepade skärmläsarannonseringar har inte kontrollerats separat.
- Ingen fullständig tillgänglighetsgranskning av hela Polis eller alpha-klienten har gjorts.
- Nästa steg i examensarbetet är att stämma av prioriteringarna med handledaren och använda analysen i slutrapporten.

Se även [granskningsplanen](./granskningsplan.md), [de valda WCAG-kriterierna](./wcag-kriterier.md) och [programmeringsplanen](./programmeringsplan.md).
