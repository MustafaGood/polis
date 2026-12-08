# Förberedelseplan inför programmeringsfasen

Programmeringsfasen är planerad till 28 december 2026–15 januari 2027. Planen nedan utgår från Windows, repots utvecklingskonfiguration och [kodningschecklistan](./kodningschecklista.md).

> **Status att stämma av:** checklistan på den här branchen visar för närvarande 22 av 22 punkter som klara. Kontrollera att den statusen stämmer med vad som faktiskt är gjort och stäm av med handledaren vad programmeringsfasen ska innehålla innan du planerar omarbete.

## 1. Förbered datorn

### Nödvändigt

- **Docker Desktop för Windows**, med WSL 2-motorn aktiverad. Docker Compose v2 ingår i Docker Desktop. Följ [Docker Docs för WSL 2](https://docs.docker.com/desktop/features/wsl/).
- **Git** för att hämta och kontrollera rätt branch.
- **Node.js 24 och npm 10 eller senare** för de lokala deltagarklienttesterna. Projektet rekommenderar [mise](https://mise.jdx.dev/getting-started.html) för Node-versionen.
- **Chrome eller Edge** för den manuella webbläsarkontrollen. DevTools och tillgänglighetsträdet finns redan inbyggda.
- **Skärmläsare:** Narrator ingår i Windows. Installera [NVDA](https://www.nvaccess.org/download/) om du vill kontrollera samma flöde med ytterligare en skärmläsare.

### Bra komplement

- [axe DevTools](https://www.deque.com/axe/devtools/extension/) som webbläsartillägg i Chrome, Edge eller Firefox för automatiska kontroller.
- [Accessibility Insights for Web](https://accessibilityinsights.io/downloads/) som tillägg för Chrome eller Edge för automatiska och vägledda manuella kontroller.
- Firefox har också en inbyggd [Accessibility Inspector](https://firefox-source-docs.mozilla.org/devtools-user/accessibility_inspector/); den kräver inget separat tillägg.

Automatiska verktyg hittar bara vissa typer av problem. Använd dem som komplement till tangentbords- och skärmläsartestning, och granska resultaten manuellt.

## 2. Kontrollera branch och arbetskatalog

Öppna PowerShell i repots rot:

```powershell
Set-Location C:\Users\musta\Desktop\Mustafa-polis\polis
git status --short --branch
git branch --show-current
```

Kontrollera att rätt branch är `examensarbete-tillganglighet` och att du vet vilka lokala ändringar som finns innan du uppdaterar eller byter branch. Skriv inte över en befintlig `.env`; den kan innehålla lokala inställningar.

Kontrollera Docker och Node:

```powershell
docker version
docker compose version
node --version
npm --version
```

Docker Desktop behöver vara startat. Node ska vara version 24 och npm minst version 10 enligt [deltagarklientens instruktioner](../client-participation/README.md).

## 3. Starta Polis lokalt med Docker

Första gången, skapa `.env` från exempelkonfigurationen **bara om filen saknas**:

```powershell
if (!(Test-Path .\.env)) { Copy-Item .\example.env .\.env }
```

Kontrollera att JWT-nycklar finns innan servern startas. Om de saknas, kör `make generate-jwt-keys` från WSL eller Git Bash i repots rot. Kommandot i repots [Makefile](../Makefile) lämnar befintliga privata nycklar orörda.

Starta utvecklingsstacken från PowerShell i repots rot:

```powershell
docker compose -f .\docker-compose.yml -f .\docker-compose.dev.yml --profile postgres --profile local-services up --build
```

Första bygget kan ta en stund. När det är klart, kontrollera containrarna i ett andra terminalfönster:

```powershell
Set-Location C:\Users\musta\Desktop\Mustafa-polis\polis
docker compose -f .\docker-compose.yml -f .\docker-compose.dev.yml --profile postgres --profile local-services ps
```

Öppna sedan `http://localhost:80/createuser` enligt repots [README](../README.md) och skapa/använd en lokal testkonversation. Använd testdata, inte produktionsdata.

Stoppa stacken med `Ctrl+C` i terminalen där den körs. Om den startades i bakgrunden, kör:

```powershell
docker compose -f .\docker-compose.yml -f .\docker-compose.dev.yml --profile postgres --profile local-services down
```

Använd inte `down -v` för vanlig avstängning; flaggan tar även bort databasvolymer. Efter ändringar i deltagarklientens frontend kan webbassets behöva byggas om:

```powershell
make rebuild-web
```

Kör Make-kommandon från WSL/Git Bash om `make` inte finns i PowerShell.

## 4. Förbered lokala tester

Från PowerShell:

```powershell
Set-Location C:\Users\musta\Desktop\Mustafa-polis\polis\client-participation
npm install
node --test .\tests\comment-form.test.js .\tests\vote-view-focus.test.js
npm run lint
npm run build:dev
```

`npm install` behövs när klientberoenden inte redan finns installerade. Börja med de två riktade testfilerna; de täcker kommentarsvalidering, status och fokusåterställning. Kör sedan lint och utvecklingsbygget efter kodändringar.

Använd en lokal testkonversation och mocka eller blockera skrivande röst-/kommentar-POST när du provar flödet. Bekräfta att inga anrop når ett riktigt API.

## 5. Manuell strategi för tangentbord och fokus

1. Öppna den lokala testkonversationen i en ny flik. Börja utan mus och notera webbläsare, branch och commit.
2. Tryck `Tab` från sidans början och skriv ner ordningen. Kontrollera bland annat Agree → Disagree → Pass / Unsure → kommentarsfält → Submit. Gå tillbaka med `Shift+Tab` och kontrollera att ordningen är begriplig även baklänges.
3. Vid varje stopp, kontrollera visuellt att fokusramen syns mot den faktiska bakgrunden och inte klipps. Testa även länkarna och relevanta formulärkontroller.
4. Aktivera röstningsknappar med `Enter` och mellanslag. Kontrollera att tangentbordsröstning återställer fokus till motsvarande knapp efter att nästa påstående visas; kontrollera att musklick inte stjäl eller flyttar tangentbordsfokus.
5. Testa tom kommentar, blanksteg, text över teckengränsen och giltig testtext. Kontrollera synlig feltext, `aria-invalid`, `aria-describedby`, att felet rensas vid rättning samt återkoppling vid lyckat testinskick.
6. Upprepa flödet med Narrator eller NVDA. Bekräfta vad som faktiskt läses upp för fältets namn/instruktioner, fel, frågevarning, kommentarbekräftelse och information om nästa påstående. Notera uppläsningen separat; anta inte att en roll i tillgänglighetsträdet automatiskt innebär att den läses upp.
7. Kör axe DevTools eller Accessibility Insights efter den manuella kontrollen. Undersök varje träff, avgör manuellt om den gäller och dokumentera även vad verktyget inte kan bedöma.

Spara observationer i [kodningschecklistan](./kodningschecklista.md) och håll isär bekräftade resultat, sådant som inte gick att testa och framtida förslag.

## Källor i repot

- [README: Docker och utvecklingsmiljö](../README.md)
- [Makefile: start-, rebuild- och JWT-nyckelkommandon](../Makefile)
- [Deltagarklientens Node-/npm-krav](../client-participation/README.md)
- [Kodningschecklistan](./kodningschecklista.md)
