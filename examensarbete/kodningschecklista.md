# Kodningschecklista: tillgänglighet i Polis

Planerad programmeringsperiod: 28 december 2026–15 januari 2027. Utgå från [programmeringsplanen](./programmeringsplan.md) och granska deltagarflödet innan ändringar görs. Punkterna nedan är planerade uppgifter, inte konstaterade brister.

## Vecka 1: Formulär och felmeddelanden

**28 december 2026–3 januari 2027**

- [ ] Öppna [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars) och [comment-form.js](../client-participation/js/views/comment-form.js). Testa och dokumentera nuläget med tangentbord och skärmläsare.
- [ ] Kontrollera att kommentarsfältet har en tydlig etikett och begripliga instruktioner. Koppla vid behov instruktionerna till fältet med `aria-describedby`. Kriterier: 1.3.1 och 3.3.2.
- [ ] Testa tom text, text med bara mellanslag och för lång text. Felmeddelandet ska ange vad som är fel och, när det är möjligt, hur det kan rättas. Kriterier: 3.3.1 och 3.3.3.
- [ ] Undersök varför fältets `maxlength` är 400 medan valideringen använder 140. Fastställ den avsedda gränsen innan den ändras.
- [ ] Vid behov, sätt `aria-invalid="true"` på fältet när ett valideringsfel visas och koppla fältet till feltexten. Ta bort felstatusen när felet har rättats.
- [ ] Mät kontrasten på feltexterna mot deras faktiska bakgrund. Teckenräknaren har en inline-färg i mallen; ta bort den och använd CSS om färgen behöver ändras. Normal text behöver vanligtvis minst 4,5:1 enligt 1.4.3, som ligger utanför det valda urvalet.
- [ ] Testa ändringarna med tangentbord och skärmläsare. Dokumentera resultatet före och efter.

## Vecka 2: Tangentbord och fokus

**4–10 januari 2027**

- [ ] Öppna [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars) och [vote-view.js](../client-participation/js/views/vote-view.js).
- [ ] Testa att Tab och Shift+Tab når knapparna och att Enter och mellanslag aktiverar dem. Kriterium: 2.1.1.
- [ ] Behåll knapparnas inbyggda tangentbordsstöd. Lägg inte till `tabindex` eller tangentbordslyssnare om det inbyggda beteendet fungerar.
- [ ] Testa fokusordningen och vad som händer med fokus när nästa påstående visas. Undersök och ändra omrenderingen vid behov så att deltagaren kan fortsätta navigera. Kriterium: 2.4.3.
- [ ] Granska fokusmarkeringar i [conversationView.scss](../client-participation/css/conversationView.scss), [_buttons.scss](../client-participation/css/polis/modules/_buttons.scss) och [_forms.scss](../client-participation/css/polis/modules/_forms.scss). Lägg vid behov till tydlig `outline` eller en annan synlig markering. Kriterium: 2.4.7.
- [ ] Kontrollera markeringen mot faktiska bakgrunder och att den inte klipps bort. Dokumentera resultaten.

## Vecka 3: Statusmeddelanden och uppföljning

**11–15 januari 2027**

- [ ] Granska status och fel i [comment-form.handlebars](../client-participation/js/templates/comment-form.handlebars), [comment-form.js](../client-participation/js/views/comment-form.js), [vote-view.handlebars](../client-participation/js/templates/vote-view.handlebars) och [vote-view.js](../client-participation/js/views/vote-view.js). Granska även fokusförflyttningen i [participation.js](../client-participation/js/views/participation.js).
- [ ] Testa med skärmläsare om bekräftelser, fel och information om nästa påstående läses upp. Kontrollera befintliga `role="alert"` innan mer ARIA läggs till. Kriterium: 4.1.3.
- [ ] Om ett statusmeddelande inte läses upp, överväg en statusregion som finns i sidan innan texten uppdateras, exempelvis `role="status"` för vanlig återkoppling. Undvik dubbla uppläsningar och kontrollera att meddelandet inte döljs med `aria-hidden`.
- [ ] Testa hela flödet igen med tangentbord och skärmläsare. Använd automatiska verktyg som komplement och kontrollera deras resultat manuellt.
- [ ] Jämför med nuläget och dokumentera åtgärdade problem, kvarvarande problem och granskningens begränsningar.

## Demonstration

- [ ] Visa hur en deltagare röstar, skriver en kommentar och får återkoppling.
- [ ] Visa vad som ändrats jämfört med före granskningen och beskriv vilka WCAG-kriterier som berörs.
