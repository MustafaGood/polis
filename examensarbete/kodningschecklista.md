# Kodningschecklista: tillgänglighet i Polis

Planerad programmeringsperiod: 28 december 2026–15 januari 2027. Utgå från [programmeringsplanen](./programmeringsplan.md) och granska deltagarflödet innan ändringar görs. Punkterna nedan är planerade uppgifter, inte konstaterade brister.

## Verifieringsstatus

Gröna kryss betyder att punkten har kontrollerats. Skärmläsartest och fullständig kontroll av fokus på övriga kontroller och bakgrunder återstår; markera inte dessa som klara förrän de faktiskt har testats.

## Vecka 1: Formulär och felmeddelanden

**28 december 2026–3 januari 2027**

- [ ] Öppna [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars) och [comment-form.js](../client-participation/js/views/comment-form.js). Testa och dokumentera nuläget med tangentbord och skärmläsare. På isolerad baslinje `d1e3b07` visade tillgänglighetsträdet instruktionerna som del av fältets tillgängliga namn, men de saknade `aria-describedby`. Visuellt bekräftades Tab från kommentarsfältet till Submit; Shift+Tab kunde inte verifieras tillförlitligt. Användaren uppgav att Narrator var igång men ingen uppläsning hördes, så skärmläsarutdata är obekräftad. Ingen röst eller kommentar skickades; testservern blockerade skrivmetoder till API:t. Baslinjetestet är därför delvis gjort och punkten inte klar.
- [x] Kontrollera att kommentarsfältet har en tydlig etikett och begripliga instruktioner. Instruktionerna är kopplade till fältet med `aria-describedby`. Kriterier: 1.3.1 och 3.3.2.
- [x] Testa tom text, text med bara mellanslag och för lång text. Inline-fel visas; fem riktade tester täcker dessa fall och att giltig text kan skickas. Kriterier: 3.3.1 och 3.3.3.
- [x] Undersök gränsen och använd samma `CHARACTER_LIMIT` för `maxlength` och validering; fältet begränsas till 140 tecken.
- [x] Sätt `aria-invalid="true"` på fältet vid valideringsfel, koppla till feltexten och ta bort felstatusen när texten rättas.
- [x] Mät kontrasten för feltexten (`#b00020`) och fokusindikatorn (`#005fcc`) mot vit bakgrund: 7,33:1 respektive 5,98:1. Övriga faktiska bakgrunder behöver kontrolleras separat. Normal text behöver vanligtvis minst 4,5:1 enligt 1.4.3, som ligger utanför det valda urvalet.
- [ ] Testa ändringarna med tangentbord och skärmläsare. En ny tabbkontroll nådde Agree → Disagree → Pass / Unsure → textruta → Submit, och Shift+Tab nådde kontrollerna bakåt. Tomt Submit visade felet med `role="alert"`; fältet fick `aria-invalid="true"` och `aria-describedby` refererade både instruktionen och feltexten. När text skrevs in försvann felet och `aria-invalid`; fältet återställdes efter testet. Ett separat försök att aktivera tomt Submit med Return/Enter efter Tab-fokus visade inget fel; orsaken är inte fastställd, så tangentbordsaktiveringen är obekräftad. Alla skrivande nätverksmetoder var mockade, och inga röster eller texter skickades till API:t. Narrator var igång enligt användaren när tabbning och feltest kördes, men uppläst innehåll kunde inte bekräftas. Interaktiv jämförelse före/efter återstår, så punkten är inte klar.

## Vecka 2: Tangentbord och fokus

**4–10 januari 2027**

- [x] Öppna [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars) och [vote-view.js](../client-participation/js/views/vote-view.js).
- [x] Testa att Tab och Shift+Tab når röstningsknapparna och kommentarsfältet. Kriterium: 2.1.1.
- [x] Bekräfta att Enter aktiverar röstningsknappen.
- [x] Testa att mellanslag aktiverar röstningsknapparna. Kriterium: 2.1.1. Mellanslag aktiverade Agree i testkonversationen.
- [x] Behåll knapparnas inbyggda tangentbordsstöd. Knapparna är fortfarande vanliga `<button>`-element; inga egna tangentbordslyssnare eller `tabindex` har lagts till.
- [x] Testa fokusordningen och vad som händer med fokus när nästa påstående visas. Tangentbordstestet visade att fokus tappades; ändringen återställer fokus till samma röstningsknapp efter nästa påstående. Ett riktat regressionstest verifierar återställningen. Kriterium: 2.4.3.
- [x] Lägg till en synlig fokusmarkering i den aktiva [conversationView.scss](../client-participation/css/conversationView.scss)-stilmallen: `3px solid #005fcc` med `2px` offset för länkar, knappar, fält och textfält i kommentarsvyn. Importkontrollen visade att [_buttons.scss](../client-participation/css/polis/modules/_buttons.scss) och [_forms.scss](../client-participation/css/polis/modules/_forms.scss) inte importeras av den aktiva stilmallen. Kriterium: 2.4.7.
- [ ] Kontrollera markeringen på alla relevanta kontroller mot faktiska bakgrunder och att den inte klipps bort. I den uppdaterade byggversionen har Tab-test och visuell kontroll bekräftat synlig 3 px fokusram utan klippning på Agree, Disagree, Pass / Unsure, kommentarsfältet och Submit på den vita testsidan. E-postfältet (vit bakgrund) och Subscribe-knappen (blå bakgrund) har nu också visuellt kontrollerats: `3px solid #005fcc` med `2px` offset var synlig och inte klippt i båda lägena. Övriga faktiska bakgrunder och visuella lägen återstår.

## Vecka 3: Statusmeddelanden och uppföljning

**11–15 januari 2027**

- [x] Granska status och fel i [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars), [comment-form.js](../client-participation/js/views/comment-form.js), [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars), [vote-view.js](../client-participation/js/views/vote-view.js) och [participation.js](../client-participation/js/views/participation.js). Kommentarbekräftelsen visas som `status`; efter en tangentbordsröst återställs fokus till samma röstningsknapp när nästa påstående visas. `participation.js` fokuserar även skrivfältet när skrivfliken öppnas och inställningen kräver det.
- [ ] Testa med skärmläsare om bekräftelser, fel och information om nästa påstående läses upp. Statisk kontroll visar befintliga `role="alert"` på felmeddelanden och `role="status"` på kommentarbekräftelse och nästa-påstående-information. Webbläsartestet visade att `commentNotQuestionAlert` blir visuellt synlig men behåller `aria-hidden="true"`; en tillgänglighetsrollsökning exponerade den inte. Den har `role="alert"` på både behållare och barn, och visning/döljning ändrar bara `display`. Detta verifierar inte uppläsning. Ingen ytterligare ARIA har lagts till. Narrator öppnades manuellt. En ny tabbning i testsidan flyttade fokus genom röstningsknapparna, textrutan och Submit, men faktisk uppläsning kunde inte verifieras. Kriterium: 4.1.3.
- [x] Använd `role="status"` för vanlig återkoppling. Bekräftelsen efter kommentar har rollen och syntes som status i webbläsarens tillgänglighetsträd. Kontroll av uppläsning, dubbla uppläsningar och `aria-hidden` med skärmläsare återstår.
- [ ] Testa hela flödet igen med tangentbord och skärmläsare. I testsidan verifierades tidigare Tab/Shift+Tab-ordningen Agree → Disagree → Pass / Unsure → kommentarsfält → Submit. Enter på Pass visade nästa mockade påstående och återställde fokus till Pass. En godkänd testkommentar skickades med Enter; bekräftelsen visades som `role="status"` och fältet rensades. Tomt Submit visade `role="alert"`, satte `aria-invalid` och kopplade feltexten via `aria-describedby`; inmatning rensade felstatusen. Vote- och comment-POST stoppades i webbläsaren och nådde inte API-servern. I den senaste tabbningen flyttades fokus genom Agree → Disagree → Pass / Unsure → textruta → Submit utan att aktivera knapparna; inga data skickades. Tillgänglighetsträdet granskades manuellt som komplement. Den gamla fliken visade först "undefined remaining statements"; efter omstart av utvecklingsservern med samtals-ID och öppning av en ny flik visas testpåståendet och räknaren stabilt, även efter 6 sekunder. Narrator öppnades, men uppläsning kunde inte bekräftas. Punkten är därför inte klar. Använd automatiska verktyg som komplement och kontrollera deras resultat manuellt.
- [x] Jämför koden med nuläget före tillgänglighetsändringarna i Git-historiken (baslinje `d1e3b07`) och dokumentera åtgärdade problem, kvarvarande problem och begränsningar. Ändringarna omfattar bland annat kopplade instruktioner och 140-teckengräns för kommentarsfältet, kopplade valideringsfel, statusmeddelanden och fokusåterställning efter tangentbordsröst. Interaktiv baslinje är delvis verifierad: Tab från fältet nådde Submit, men Shift+Tab och skärmläsaruppläsning återstår.

## Demonstration

- [x] Visa hur en deltagare röstar, skriver en kommentar och får återkoppling. En mockad Pass-röst visade meddelandet att alla påståenden var besvarade. En testmening visades sedan som skickad med `role="status"` och formulärfältet rensades. Skrivande nätverksanrop var mockade och nådde inte API:t.
- [x] Visa vad som ändrats jämfört med före granskningen och beskriv vilka WCAG-kriterier som berörs. Jämförelsen med `d1e3b07` visar kopplade fältinstruktioner och valideringsfel, statusmeddelanden, tangentbordsstöd samt fokusåterställning och fokusmarkering. Relevanta kriterier i urvalet: 1.3.1, 2.1.1, 2.4.3, 2.4.7, 3.3.1, 3.3.2, 3.3.3 och 4.1.3. Skärmläsaruppläsning och interaktiv baslinjejämförelse är fortfarande separata, ej verifierade moment.
