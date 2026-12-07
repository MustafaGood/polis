# Programmeringsplan: tillgänglighet i Polis

## Syfte och avgränsning

Under perioden 28 december 2026–15 januari 2027 planerar jag cirka tre veckors programmering för att förbättra tillgängligheten i ett avgränsat deltagarflöde: rösta på ett påstående samt skriva och skicka en kommentar. Arbetet utgår från en granskning av WCAG 2.1 nivå AA och kriterierna 1.3.1, 2.1.1, 2.4.3, 2.4.7, 3.3.1, 3.3.2, 3.3.3 och 4.1.3. eID-inloggning ingår inte.

Före ändringarna dokumenterar jag teststeg och resultat i det valda flödet. Jag använder manuell granskning och automatiska verktyg som komplement. Observationerna avgör vilka ändringar som behövs; planen är inte en bedömning av att en viss brist redan är konstaterad.

## Vecka 1: Formulär och felmeddelanden

**28 december 2026–1 januari 2027**

- Granska `client-participation/js/templates/comment-form.handlebars` och `client-participation/js/views/comment-form.js`: kontrollera kommentarsfältets etikett, instruktioner och kopplingar till felmeddelanden.
- Förbättra vid behov fältets tillgängliga namn och beskrivning samt se till att relevanta instruktioner är begripliga innan kommentaren skickas. Kriterier: 1.3.1 och 3.3.2.
- Förbättra felmeddelanden för exempelvis tom eller för lång text så att felet identifieras och användaren får vägledning när en lösning är känd. Undersök skillnaden mellan fältets längdbegränsning och valideringen innan någon gräns ändras. Kriterier: 3.3.1 och 3.3.3.
- Testa med tangentbord och skärmläsare samt dokumentera resultaten före och efter ändringarna.

## Vecka 2: Tangentbord och fokus

**4–8 januari 2027**

- Granska röstningsknapparna i `client-participation/js/templates/vote-view.handlebars` och händelsehanteringen i `client-participation/js/views/vote-view.js`.
- Säkerställ att deltagaren kan navigera och aktivera relevanta kontroller med tangentbord och att fokusordningen är begriplig när flödet förändras. Kriterier: 2.1.1 och 2.4.3.
- Granska och förbättra vid behov fokusmarkeringar i `client-participation/css/conversationView.scss`, `client-participation/css/polis/modules/_buttons.scss` och `client-participation/css/polis/modules/_forms.scss`. Kontrollera att fokus syns mot de bakgrunder som används. Kriterium: 2.4.7.
- Testa röstning, kommentarsfält och formulär med Tab, Shift+Tab, Enter och mellanslag. Dokumentera vad som har ändrats och testats.

## Vecka 3: Statusmeddelanden och uppföljning

**11–15 januari 2027**

- Granska fokusförflyttning i `client-participation/js/views/participation.js` samt status- och felhantering i `client-participation/js/views/vote-view.js`, `client-participation/js/views/comment-form.js` och deras Handlebars-mallar.
- Förbättra vid behov återkoppling vid röstning och inskickade kommentarer så att relevanta statusmeddelanden kan uppfattas med skärmläsare utan att störa fokus. Kriterier: 2.4.3 och 4.1.3.
- Gör en uppföljande manuell granskning av de ändrade delarna med tangentbord och skärmläsare. Använd automatiska verktyg som komplement och kontrollera resultaten manuellt.
- Sammanställ vilka problem som åtgärdats, vilka som återstår och vilka begränsningar som gäller för resultatet.

## Demonstration

Jag ska visa deltagarflödet före och efter mina kodändringar: hur en deltagare röstar, skriver en kommentar och får återkoppling vid fel eller lyckad åtgärd. Jag ska beskriva vilka WCAG-kriterier ändringarna berör och vad den uppföljande granskningen visar.
