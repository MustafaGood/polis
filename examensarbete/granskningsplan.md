# Granskningsplan: tillgänglighet i Polis

## Syfte

Jag ska undersöka om det är lätt att delta i en Polis-konversation med tangentbord och skärmläsare. Granskningen ska hjälpa mig att hitta problem, förbättra flödet och jämföra resultatet före och efter ändringarna.

## Det jag ska granska

Jag granskar den vanliga deltagarklienten: att rösta på ett påstående samt skriva och skicka en kommentar. Inloggning med eID och alpha-klienten ingår inte. Resultaten gäller bara det valda flödet, inte hela Polis.

Jag använder de åtta kriterier som beskrivs i [WCAG-kriterier](./wcag-kriterier.md). Punkterna i planen är sådant som ska undersökas, inte bekräftade problem.

## Före granskningen

- [x] Kontrollera att den lokala testmiljön fungerar.
- [x] Använd en testkonversation med testdata.
- [x] Skriv ner datum, branch, kodversion, webbläsare och vilka hjälpmedel som används.

### Uppgifter om testmiljön

Kontrollen gjordes 7 december 2026 i den vanliga Polis-deltagarklienten. Testsidan `http://127.0.0.1/4fb5d2tvyn` och API-anropet till `participationInit` svarade båda med HTTP 200. Testkonversationens rubrik är ”Test av tillgänglighet i deltagarflödet”.

Den lokala källkoden var på branchen `examensarbete-tillganglighet`, commit `61c594c`. Webbläsaren var Google Chrome 158.0.8127.108. Tangentbord användes vid de tidigare kontrollerna. Ingen skärmläsare användes, och versionen av klientkoden som serveras lokalt har inte verifierats mot den lokala commiten. Därför kan denna förkontroll inte räknas som en fullständig tillgänglighetsgranskning.

## Så ska jag granska flödet

1. **Tangentbord:** Använd Tab och Shift+Tab. Kontrollera ordning och synlig fokusmarkering. Testa Enter och mellanslag på röstningsknapparna.
2. **Formulär:** Kontrollera etikett och instruktioner. Testa tom text, bara mellanslag, för lång text och en giltig kommentar.
3. **Skärmläsare:** Lyssna på fältets namn och instruktioner samt på fel och bekräftelser. Kontrollera också vad som händer när nästa påstående visas.
4. **Automatiskt verktyg:** Kör en tillgänglighetskontroll som komplement. Undersök resultaten manuellt eftersom verktyget inte kan bedöma allt.
5. **Dokumentation:** Skriv ner varje test och vad som faktiskt hände. Koppla eventuella problem till relevanta kriterier.

## Mall för resultat

För varje test skriver jag:

- Vad jag testade och vilka steg jag följde.
- Vilken miljö och vilka hjälpmedel jag använde.
- Vad jag förväntade mig och vad som faktiskt hände.
- Vilket WCAG-kriterium som berörs och om mer undersökning behövs.
- Eventuellt förslag till förbättring.

## Uppföljning

Från 28 december 2026 till 15 januari 2027 arbetar jag enligt [programmeringsplanen](./programmeringsplan.md) och [kodningschecklistan](./kodningschecklista.md). Efter kodändringar testar jag samma delar igen och dokumenterar vad som förändrats och vad som återstår. Jag går igenom resultatet med handledaren Andreas Ohlsson.
