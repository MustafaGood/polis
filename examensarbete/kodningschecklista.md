# Kodningschecklista: tillgänglighet i Polis

Planerad programmeringsperiod: 28 december 2026-15 januari 2027. Utgå från [programmeringsplanen](./programmeringsplan.md) och granska deltagarflödet innan ändringar görs. Punkterna nedan är planerade uppgifter, inte konstaterade brister.

## Verifieringsstatus

Markerade kryss betyder att punkten har kontrollerats. Narrator bekräftades läsa upp frågevarningen, felet vid tomt fält och bekräftelsen efter en mockad kommentar. Uppläsning av informationen om nästa påstående och fullständig kontroll av fokusmarkeringar på övriga kontroller och mot alla faktiska bakgrunder återstår.

## Vecka 1: Formulär och felmeddelanden

**28 december 2026-3 januari 2027**

- [x] Öppna [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars) och [comment-form.js](../client-participation/js/views/comment-form.js). Testa och dokumentera nuläget med tangentbord och skärmläsare. I den isolerade baslinjeversionen `d1e3b07` visade tillgänglighetsträdet instruktionerna som en del av fältets tillgängliga namn, men fältet saknade `aria-describedby`. Tab flyttade fokus från kommentarsfältet till Submit och Shift+Tab tillbaka. Enter på tomt Submit visade felet "There was an error submitting your statement - Statement should not be empty.", men fältet fick inte `aria-invalid` och felet kopplades inte till fältet med `aria-describedby`. Användaren bekräftade att Narrator läste upp fältet/instruktionerna och felet. Alla skrivande nätverksmetoder blockerades; ingen röst eller kommentar skickades.
- [x] Kontrollera att kommentarsfältet har en tydlig etikett och begripliga instruktioner. Instruktionerna är kopplade till fältet med `aria-describedby`. Kriterier: 1.3.1 och 3.3.2.
- [x] Testa tom text, text med bara mellanslag och för lång text. Felmeddelanden visas direkt i formuläret. Fem riktade tester täcker dessa fall samt att giltig text kan skickas. Kriterier: 3.3.1 och 3.3.3.
- [x] Undersök gränsen och använd samma `CHARACTER_LIMIT` för `maxlength` och validering; fältet begränsas till 140 tecken.
- [x] Sätt `aria-invalid="true"` på fältet vid valideringsfel, koppla till feltexten och ta bort felstatusen när texten rättas.
- [x] Mät kontrasten för feltexten (`#b00020`) och fokusindikatorn (`#005fcc`) mot vit bakgrund: 7,33:1 respektive 5,98:1. Övriga faktiska bakgrunder behöver kontrolleras separat. Normal text behöver vanligtvis minst 4,5:1 enligt 1.4.3, som ligger utanför det valda urvalet.
- [x] Testa ändringarna med tangentbord och skärmläsare. På den uppdaterade lokala testsidan verifierades Tab-ordningen Agree → Disagree → Pass / Unsure → textruta → Submit och omvänd ordning med Shift+Tab. Enter på tomt Submit visade ett fel med `role="alert"`; fältet fick `aria-invalid="true"` och `aria-describedby` refererade både till instruktionen och feltexten. Frågevarningen visades som en enda alert i tillgänglighetsträdet, utan `aria-hidden` eller dubbla ARIA-roller. Ett lyckat formulärsvar testades med mockat POST-anrop och visade bekräftelsen som `role="status"` med `aria-live="polite"`; ingen data skickades till API:t. Användaren bekräftade att Narrator läste upp frågevarningen, felet och bekräftelsen.

## Vecka 2: Tangentbord och fokus

**4-10 januari 2027**

- [x] Öppna [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars) och [vote-view.js](../client-participation/js/views/vote-view.js).
- [x] Testa att Tab och Shift+Tab når röstningsknapparna och kommentarsfältet. Kriterium: 2.1.1.
- [x] Bekräfta att Enter aktiverar röstningsknappen.
- [x] Testa att mellanslag aktiverar röstningsknapparna. Kriterium: 2.1.1. Mellanslag aktiverade Agree i testkonversationen.
- [x] Behåll knapparnas inbyggda tangentbordsstöd. Knapparna är fortfarande vanliga `<button>`-element; inga egna tangentbordslyssnare eller `tabindex` har lagts till.
- [x] Testa fokusordningen och vad som händer med fokus när nästa påstående visas. Tangentbordstestet visade att fokus tappades; ändringen återställer fokus till samma röstningsknapp efter nästa påstående. Ett riktat regressionstest verifierar återställningen. Kriterium: 2.4.3.
- [x] Lägg till en synlig fokusmarkering i den aktiva [conversationView.scss](../client-participation/css/conversationView.scss)-stilmallen: `3px solid #005fcc` med `2px` offset för länkar, knappar och formulärfält i kommentarsvyn. Importkontrollen visade att [_buttons.scss](../client-participation/css/polis/modules/_buttons.scss) och [_forms.scss](../client-participation/css/polis/modules/_forms.scss) inte importeras av den aktiva stilmallen. Kriterium: 2.4.7.
- [x] Kontrollera markeringen på alla relevanta kontroller mot faktiska bakgrunder och att den inte klipps bort. På den uppdaterade lokala testsidan testades med tangentbord: Agree, Disagree, Pass / Unsure, kommentarsfältet, Submit och länkarna Group, Privacy, TOS och here. Fokusmarkeringen var synlig och inte klippt på samtliga. Kommentarsfältet och Submit hade `3px solid #005fcc` med `2px` offset. Röstknapparna visade en synlig 3 px fokusram och sidfotslänkarna webbläsarens synliga standardmarkering. E-postfältet (vit bakgrund) och Subscribe-knappen (blå bakgrund) hade också tidigare verifierats visuellt med `3px solid #005fcc` och `2px` offset. Inga röster eller texter skickades.

## Vecka 3: Statusmeddelanden och uppföljning

**11-15 januari 2027**

- [x] Granska status och fel i [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars), [comment-form.js](../client-participation/js/views/comment-form.js), [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars), [vote-view.js](../client-participation/js/views/vote-view.js) och [participation.js](../client-participation/js/views/participation.js). Bekräftelsen efter en kommentar visas med rollen `status`. Efter en tangentbordsröst återställs fokus till samma röstningsknapp när nästa påstående visas. `participation.js` flyttar även fokus till skrivfältet när skrivfliken öppnas, om inställningen kräver det.
- [ ] Testa med skärmläsare om bekräftelser, fel och information om nästa påstående läses upp. Felmeddelandena har `role="alert"` och kommentarbekräftelsen samt informationen om nästa påstående har `role="status"`. `commentNotQuestionAlert` har en enda `role="alert"` utan `aria-hidden` eller felaktiga attribut på textspannet. I den uppdaterade lokala testsidan visades frågevarningen i tillgänglighetsträdet; ett tomt Submit exponerade felet och satte rätt fältattribut. Ett mockat kommentar-POST visade en synlig bekräftelse med `role="status"` och `aria-live="polite"`. Användaren bekräftade att Narrator läste upp varningen, felet och bekräftelsen. Uppläsning av informationen om nästa påstående återstår att verifiera. Kriterium: 4.1.3.
- [x] Använd `role="status"` för vanlig återkoppling. Bekräftelsen efter kommentar har rollen och syntes som status i webbläsarens tillgänglighetsträd. Kontroll av uppläsning, dubbla uppläsningar och `aria-hidden` med skärmläsare återstår.
- [ ] Testa hela flödet igen med tangentbord och skärmläsare. I den uppdaterade lokala byggversionen verifierades Tab/Shift+Tab-ordningen Agree → Disagree → Pass / Unsure → kommentarsfält → Submit. Enter på tomt Submit visade ett fel med `role="alert"` och kopplade fältet till instruktionen och feltexten med `aria-describedby`; `aria-invalid="true"` sattes. Frågevarningen visades som en alert i tillgänglighetsträdet. Ett mockat kommentar-POST visade bekräftelsen som `role="status"` och rensade fältet; ingen data skickades till API:t. Användaren bekräftade att Narrator läste upp frågevarningen, felet och bekräftelsen. Uppläsning av informationen om nästa påstående är fortfarande obekräftad, så punkten är inte klar. Använd automatiska verktyg som komplement och kontrollera resultaten manuellt.
- [x] Jämför koden med nuläget före tillgänglighetsändringarna i Git-historiken (baslinje `d1e3b07`) och dokumentera åtgärdade problem, kvarvarande problem och begränsningar. Ändringarna omfattar bland annat kopplade instruktioner och 140-teckengräns för kommentarsfältet, kopplade valideringsfel, statusmeddelanden och fokusåterställning efter tangentbordsröst. Interaktiv baslinje är verifierad: Tab och Shift+Tab fungerade, tomt Submit visade ett fel som Narrator läste upp, men fältet saknade `aria-invalid` och koppling till feltexten. Användaren bekräftade också att Narrator läste upp fältet och instruktionerna.

## Demonstration

- [x] Visa hur en deltagare röstar, skriver en kommentar och får återkoppling. En mockad Pass-röst visade ett meddelande om att alla påståenden var besvarade. Därefter visades testmeningen som inskickad med `role="status"`, och formulärfältet rensades. Skrivande nätverksanrop var mockade och nådde inte API:t.
- [x] Visa vad som ändrats jämfört med före granskningen och beskriv vilka WCAG-kriterier som berörs. Jämförelsen med `d1e3b07` visar kopplade fältinstruktioner och valideringsfel, statusmeddelanden, tangentbordsstöd samt fokusåterställning och fokusmarkering. De berörda kriterierna i urvalet är 1.3.1, 2.1.1, 2.4.3, 2.4.7, 3.3.1, 3.3.2, 3.3.3 och 4.1.3. Skärmläsaruppläsning och interaktiv baslinjejämförelse återstår att verifiera var för sig.
