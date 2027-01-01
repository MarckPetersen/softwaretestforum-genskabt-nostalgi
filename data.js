// Alt indhold på siden. Ret frit her: antal emner, indlæg og "seneste indlæg" regnes ud af sig selv.
// Alle brugere og indlæg er opdigtede.

const NU = '2008-08-16 21:14';

// id: [navn, medlem siden, by, signatur]
const BRUGERE = {
  1:  ['admin', '2008-05-01', 'Danmark', 'Husk at læse debatreglerne :)'],
  2:  ['Bugjægeren', '2008-05-08', 'Aarhus', 'Det er ikke en fejl, før den har et nummer.'],
  3:  ['TestTrine', '2008-05-09', 'København', 'Har du prøvet at taste minus én?'],
  4:  ['RegressionsRolf', '2008-05-14', 'Odense', 'Det virkede i går.'],
  5:  ['Kravspec_Karin', '2008-05-20', 'Aalborg', '"Systemet skal være brugervenligt" er ikke et krav.'],
  6:  ['SortBoks', '2008-05-27', 'Roskilde', ''],
  7:  ['ScriptSanne', '2008-06-02', 'København', 'Alt, jeg gør tre gange, bliver et script.'],
  8:  ['NulPointer', '2008-06-11', 'Lyngby', 'Udvikler. Kommer med fred.'],
  9:  ['Severity1', '2008-06-19', 'Kolding', 'ALT er kritisk.'],
  10: ['KaffeOgKaos', '2008-07-03', 'Vejle', ''],
  11: ['Nybegynderen', '2008-08-04', 'Esbjerg', '']
};

const KATEGORIER = [
  ['Introduktioner til hvordan man anvender dette forum', [1, 2, 3]],
  ['Software Test', [4, 5, 6, 7, 8]],
  ['Netværk og karriere', [9, 10, 11, 12]]
];

// id: [navn, beskrivelse, låst]
const FORA = {
  1:  ['Oprette en bruger profil og læse debatregler', 'Her kan du se hvordan man opretter en bruger profil, og hvilke regler der gælder for debatten.', 1],
  2:  ['Abonnere på nye indlæg på forummet', 'Hvordan du kan abonnere på nye indlæg, således at man får tilsendt en e-mail når der bliver skrevet nye indlæg på forummet.', 1],
  3:  ['Vis dit ansigt i debatten', 'Nu kan du få vist dit foto ud for dine kommentarer i forummet, så man kan sætte ansigt på dem du diskuterer og deler viden med.', 1],
  4:  ['Teknikker til test', 'Spørgsmål og svar til emner indenfor - Reviewteknikker, White Box, Black Box, Grey Box, testdesign, hvordan laver man testcases, m.m.'],
  5:  ['Test Automatisering', 'Hvad kan betale sig at automatisere, og hvem holder øje med scriptene bagefter?'],
  6:  ['Test Management', 'Testplaner, estimering, rapportering og kunsten at sige nej til en release.'],
  7:  ['Kvalitetssikring', 'Processer, krav, reviews og alt det der sker før testen går i gang.'],
  8:  ['Test værktøjer', 'Erfaringer med værktøjer til fejlrapportering, testcases og performance.'],
  9:  ['Kurser og certificering', 'Hvilke kurser er pengene værd? Del dine erfaringer og gode råd til eksamen.'],
  10: ['Job og karriere', 'Jobskifte, roller, titler og livet som tester.'],
  11: ['Konferencer og netværksmøder', 'Hvem tager afsted, og hvem holder oplæg?'],
  12: ['Kantinen', 'Alt det, der ikke passer ind andre steder.']
};

// id: [forum, titel, visninger, [[bruger, tidspunkt, tekst], ...]]
const EMNER = {
  1: [1, 'Sådan opretter du en profil', 412, [
    [1, '2008-05-01 19:40', 'Velkommen til Software Test Forum!\n\n1. Klik på "Register" øverst på siden.\n2. Læs og godkend reglerne.\n3. Udfyld brugernavn, e-mail og password.\n4. Vent på en mail om, at din profil er godkendt.\n\nDet sidste kan tage et døgns tid, da jeg godkender alle i hånden. Ja, det er manuel test :D']]],
  2: [1, 'Debatregler - læs inden du skriver', 388, [
    [1, '2008-05-01 20:05', 'Reglerne er få:\n\n- Hold en god tone. Vi kritiserer testcases, ikke testere.\n- Skriv ikke fortrolige ting om din arbejdsplads eller dine kunder.\n- Reklamer hører ikke hjemme i debatten.\n- Søg, før du spørger. Men spørg hellere en gang for meget end for lidt.\n\nGod debat!']]],
  3: [2, 'Få en e-mail når der er nye indlæg', 196, [
    [1, '2008-05-10 10:48', 'Åbn det emne, du vil følge, og klik på "Watch this topic for replies" nederst på siden. Så får du en mail, når nogen svarer.\n\nDu kan også sætte kryds i "Notify me when a reply is posted", når du selv skriver et indlæg.']]],
  4: [3, 'Sådan får du dit billede på forummet', 174, [
    [1, '2008-05-12 21:22', 'Gå ind under "Profile" og find "Avatar control panel". Billedet må højst være 80 x 80 pixels og fylde 6 KB.\n\nJa, 6 KB. Det er en fin øvelse i grænseværdier ;)']]],

  5: [4, 'Hvor mange testcases er nok til ét datofelt?', 231, [
    [3, '2008-08-11 09:12', 'Jeg sidder med et helt almindeligt datofelt. Indtil nu har jeg 34 testcases, og min projektleder kigger underligt på mig.\n\nHvor stopper I?'],
    [6, '2008-08-11 09:47', 'Del det op i ækvivalensklasser og tag grænserne. Gyldig dato, ugyldig dato, tomt felt, skudår, 31. i en måned med 30 dage. Så er du nede på 10-12 stykker.'],
    [9, '2008-08-11 10:03', '29. februar 1900. Den fanger dem hver gang. 1900 var ikke et skudår :twisted:'],
    [8, '2008-08-11 11:30', 'Som udvikler vil jeg gerne sige: Hvorfor taster I 31-02 i mit felt? Ingen brugere gør det.'],
    [3, '2008-08-11 11:34', 'NulPointer: Jeg fandt fem af dem i produktionsdatabasen i sidste uge :lol:'],
    [8, '2008-08-11 11:52', 'Jeg trækker spørgsmålet tilbage.']]],
  6: [4, 'Par-test: to testere, én skærm', 118, [
    [2, '2008-07-22 13:05', 'Vi har prøvet at sidde to og to foran samme maskine i en uge. Den ene kører musen, den anden stiller dumme spørgsmål.\n\nVi fandt flere fejl end på de to foregående uger. Andre der har prøvet?'],
    [10, '2008-07-22 14:18', 'Ja, og det bedste er de dumme spørgsmål. "Hvad sker der, hvis du trykker to gange?" er verdens mest undervurderede testteknik.'],
    [4, '2008-07-23 08:40', 'Hvordan får du det forbi projektlederen? Min ser kun to personer, der laver én persons arbejde.'],
    [2, '2008-07-23 09:02', 'Jeg viste ham fejllisten. Så spurgte han, om vi kunne sidde tre :D']]],
  7: [4, 'Er review overhovedet test?', 143, [
    [5, '2008-06-17 10:20', 'Vi havde en længere diskussion ved frokosten. Jeg mener, at et review af kravene er den billigste test, man kan lave. Mine kolleger siger, det ikke tæller, når der ikke er noget, der kører.\n\nHvad siger forummet?'],
    [6, '2008-06-17 11:08', 'Det er statisk test. Du har ret, de skylder kage.'],
    [5, '2008-06-17 11:15', 'Det printer jeg ud og hænger op :cool:']]],

  8: [5, 'Alle scripts røde efter ny knapfarve', 267, [
    [7, '2008-08-13 08:25', 'Nogen har flyttet "Gem"-knappen 20 pixels og gjort den grøn. 212 ud af 240 scripts fejlede i nat.\n\nSig til mig, at jeg ikke er alene :cry:'],
    [4, '2008-08-13 08:51', 'Du er ikke alene. Vi optog alt med koordinater i starten. Aldrig igen.'],
    [2, '2008-08-13 09:20', 'Giv alle felter et fast id, og læg opslagene ét sted. Så retter du én linje i stedet for 212. Det kræver bare, at udviklerne er med på den.'],
    [8, '2008-08-13 10:11', 'Det kan vi godt, hvis nogen fortæller os det. Jeg anede ikke, at I brugte id\'erne til noget.'],
    [7, '2008-08-13 10:16', 'Den bedste kommentar i hele tråden. Jeg går ned og taler med mine egne udviklere. Med kage.']]],
  9: [5, 'Hvornår kan automatisering betale sig?', 189, [
    [4, '2008-07-08 12:45', 'Min chef vil have "100% automatiseret test" inden jul. Jeg mangler gode argumenter for at starte mindre.'],
    [7, '2008-07-08 13:10', 'Spørg, hvor mange gange testen skal køres, og hvor tit skærmbilledet ændrer sig. Mange kørsler og få ændringer: automatisér. Omvendt: lad være.\n\nOg husk at regne vedligeholdelsen med. Det glemmer alle.'],
    [9, '2008-07-08 15:31', 'Spørg ham, hvilket jul.'],
    [4, '2008-07-09 08:05', 'Vi blev enige om login og de ti vigtigste forretningsgange. Tak for hjælpen!']]],

  10: [6, 'Testen bliver altid skåret ned til sidst', 304, [
    [10, '2008-08-14 15:20', 'Udviklingen er tre uger forsinket. Releasedatoen ligger fast. Gæt selv, hvem der skal hente de tre uger.\n\nHvad gør I?'],
    [5, '2008-08-14 15:44', 'Skriv ned, hvad der IKKE bliver testet, og hvad det kan betyde. Få en med ansvar til at skrive under. Det er utroligt, så ofte der pludselig er tid alligevel.'],
    [2, '2008-08-14 16:02', 'Enig. Test de vigtigste ting først, så du kan stoppe når som helst og stadig stå et godt sted.'],
    [9, '2008-08-14 16:30', 'ALT er vigtigst.'],
    [10, '2008-08-15 09:11', 'Opdatering: Listen blev sendt til styregruppen i går. I morges fik vi to uger mere :eek:']]],
  11: [6, 'Hvad står der i jeres testrapport?', 152, [
    [11, '2008-08-05 10:02', 'Jeg skal skrive min første testrapport. Skabelonen er på 23 sider. Læser nogen det?'],
    [5, '2008-08-05 10:30', 'Nej. Skriv første side først: Hvad har vi testet, hvad fandt vi, hvad mangler, og hvad anbefaler du. Resten er bilag.'],
    [6, '2008-08-05 11:14', 'Jeg skrev engang "Hvis du læser dette, giver jeg en øl" på side 14. Det er tre år siden. Ingen har henvendt sig.'],
    [11, '2008-08-05 11:20', ':lol: Tak, så starter jeg med side 1.']]],

  12: [7, '"Systemet skal være hurtigt"', 176, [
    [5, '2008-07-29 09:30', 'Ugens krav, ordret: "Systemet skal være hurtigt og nemt at bruge."\n\nHvordan tester I den slags?'],
    [3, '2008-07-29 09:52', 'Med et spørgsmål: "Hvor mange sekunder må det tage?" Bliv ved, til du får et tal.'],
    [8, '2008-07-29 10:25', 'Vi fik engang kravet "ingen fejl". Det blev godkendt uden kommentarer.'],
    [5, '2008-07-29 10:31', 'Godkendt uden kommentarer er også et testresultat :roll:']]],
  13: [7, 'Hvem må lukke en fejl?', 97, [
    [4, '2008-06-25 14:10', 'Hos os lukker udviklerne selv deres fejl. Jeg synes, det er skørt. Hvordan gør I?'],
    [2, '2008-06-25 14:36', 'Udvikleren sætter den til "rettet". Den, der fandt den, prøver igen og lukker. Ellers kommer den tilbage om natten.']]],

  14: [8, 'Fejlliste i regneark - hvornår er nok nok?', 208, [
    [10, '2008-08-06 11:15', 'Vores fejlliste er et regneark på fællesdrevet. I dag hedder det "Fejlliste_endelig_v7_RETTET_brug_denne.xls".\n\nEr det tid til et rigtigt værktøj?'],
    [3, '2008-08-06 11:22', 'Det var det ved v2.'],
    [7, '2008-08-06 12:40', 'Et gratis værktøj på en gammel pc under bordet er bedre end et regneark. Det vigtigste er, at hver fejl får et nummer, en ejer og en status.'],
    [10, '2008-08-06 13:03', 'Der er lige kommet en v8. Jeg finder en gammel pc.']]],

  15: [9, 'Foundation-eksamen på fredag - gode råd?', 245, [
    [11, '2008-08-12 19:30', 'Jeg skal op til ISTQB Foundation på fredag og er ret nervøs. Hvad ville I ønske, nogen havde fortalt jer?'],
    [6, '2008-08-12 20:04', 'Læs ordlisten en gang til. Halvdelen af spørgsmålene handler om at kende forskel på ord, du troede betød det samme.'],
    [3, '2008-08-12 20:41', 'Svar efter bogen og ikke efter, hvordan I gør på arbejdet. Det er to forskellige verdener :wink:'],
    [11, '2008-08-15 16:48', 'BESTÅET!!! Tusind tak alle sammen :D :D :D'],
    [1, '2008-08-15 17:20', 'Stort tillykke! Så må du snart finde et nyt brugernavn.']]],

  16: [10, 'Hvad svarer du, når familien spørger hvad du laver?', 321, [
    [3, '2008-07-15 20:15', 'Min svigermor tror, jeg spiller computerspil hele dagen. Jeg har opgivet at forklare det.\n\nHvad siger I?'],
    [10, '2008-07-15 20:42', '"Jeg ødelægger ting for penge."'],
    [5, '2008-07-15 21:10', '"Jeg stiller de spørgsmål, som alle andre havde håbet, ingen stillede."'],
    [2, '2008-07-16 08:02', 'Jeg siger, at jeg arbejder med IT. Så skal jeg bare reparere deres printer.']]],

  17: [11, 'Erfa-møde i september - hvem er med?', 134, [
    [1, '2008-08-10 20:30', 'Jeg vil gerne samle en lille flok til et uformelt møde om testautomatisering i september. Kaffe, to korte oplæg og masser af snak.\n\nSkriv her, hvis du har lyst til at være med eller holde et oplæg.'],
    [7, '2008-08-10 21:05', 'Jeg er med! Jeg kan fortælle om, hvordan man IKKE gør.'],
    [4, '2008-08-11 07:55', 'Kommer gerne fra Odense, hvis der er kage.']]],

  18: [12, 'Fejl fundet ude i virkeligheden', 356, [
    [6, '2008-07-31 12:10', 'Vi kan jo ikke lade være. Hvad har I fundet, når I havde fri?\n\nJeg starter: Parkeringsautomaten, der gav mig minus 20 minutter.'],
    [9, '2008-07-31 12:33', 'Elevator med to knapper til 3. sal. De gik ikke til samme etage.'],
    [3, '2008-08-01 09:14', 'En webshop, der lod mig købe 0 styk af en lampe. Fragten var 49 kr.'],
    [2, '2008-08-16 18:37', 'Bageren: "Tag nummer". Nummer 99 blev efterfulgt af nummer 00, og så stod vi fire mennesker og kiggede på hinanden. Klassisk grænseværdi :idea:']]]
};

// Artikler på forsiden: [titel, dato, tekst]
const ARTIKLER = {
  1: ['Fem tegn på at jeres testmiljø er ved at give op', '2008-08-12', ['Det starter altid småt. En test fejler, nogen kører den igen, og så går den godt. "Det er bare miljøet", siger man og hælder mere kaffe op.', 'Her er fem tegn, du skal tage alvorligt: Ingen ved, hvilken version der ligger på serveren. Testdata er fra forrige år. Kun én person kan genstarte databasen. Han er på ferie. Og hans efterfølger er dig.', 'Det bedste råd er også det kedeligste: Skriv ned, hvad der skal være på plads, og tjek listen, før du begynder at teste.']],
  2: ['Testcasen alle glemmer', '2008-08-05', ['Vi tester, at man kan oprette en kunde. Vi tester, at man kan rette en kunde. Men hvad sker der, når to personer retter den samme kunde på samme tid?', 'Prøv det i morgen tidlig. Find en kollega, tæl til tre, og tryk "Gem" samtidig. Det tager et minut, og I får sandsynligvis noget at tale om resten af dagen.']],
  3: ['God tone i fejlrapporten', '2008-07-24', ['"Det virker ikke" er ikke en fejlrapport. "Det virker SELVFØLGELIG ikke" er en værre en.', 'Skriv, hvad du gjorde, hvad du forventede, og hvad der skete. Tre linjer er nok. Udvikleren kan finde fejlen hurtigere, og I kan stadig spise frokost sammen.']]
};
const JOB = {
  4: ['Opdigtet job: Testmanager med god mavefornemmelse', '2008-08-14', ['Opdigtet jobopslag. Vi søger en testmanager, der kan holde hovedet koldt, når releasedatoen ikke kan flyttes, og kaffemaskinen heller ikke virker.', 'Du har erfaring med testplaner, mennesker og svære samtaler. Til gengæld tilbyder vi et skrivebord ved vinduet.']],
  5: ['Opdigtet job: Tester til system ingen tør røre', '2008-08-09', ['Opdigtet jobopslag. Systemet er fra 1987 og har det fint. Det er dem, der skal ændre i det, der har det skidt.', 'Vi leder efter en rolig og nysgerrig tester, der ikke er bange for sort skærm med grønne bogstaver.']]
};
const MOEDER = {
  6: ['Opdigtet møde: Kaffe og testautomatisering', '2008-08-10', ['Opdigtet arrangement. En uformel aften med to korte oplæg og god tid til snak. Læs mere i emnet "Erfa-møde i september" på forummet.']]
};

// Bloggen "Testerens dagbog": [titel, dato, afsnit]
const BLOG = [
  ['Om at stille det ekstra spørgsmål', '11. august 2008', ['I går sad jeg til et møde, hvor alle nikkede. Kravet var klart, løsningen var klar, og klokken var fem minutter i frokost.', 'Så spurgte jeg, hvad der sker, hvis kunden ikke har en adresse. Vi kom for sent til frokost. Men vi fandt også den fejl, der ellers var blevet fundet af kunden i november.', 'En testers vigtigste værktøj er stadig et spørgsmål, der begynder med "hvad nu hvis".']],
  ['Fejlen der ikke kunne genskabes', '28. juli 2008', ['Den kom kun om torsdagen. Jeg brugte to torsdage på at opdage det og en tredje på at blive troet.', 'Det viste sig, at en oprydning kørte hver torsdag klokken 14. Moralen er, at "kan ikke genskabes" bare betyder "vi har ikke kigget på kalenderen endnu".']]
];

// Opdigtede sponsorer på forsiden: [navn, slogan, logo (SVG-indhold, 64 x 64)]
const SPONSORER = [
  ['Grænseværdi Consult', 'Vi tester lige til kanten', '<rect x="4" y="4" width="56" height="56" rx="10" fill="#1f5f9e"/><path d="M14 46h36M14 46V16" stroke="#fff" stroke-width="3" fill="none"/><path d="M14 42h16V22h18" stroke="#ffa34f" stroke-width="5" fill="none"/>'],
  ['Kaffe & Krav A/S', 'Testledelse med varme i koppen', '<circle cx="32" cy="32" r="28" fill="#7a4a24"/><path d="M17 28h25v12a9 9 0 0 1-9 9h-7a9 9 0 0 1-9-9z" fill="#fff"/><path d="M42 31h3a5 5 0 0 1 0 11h-3" fill="none" stroke="#fff" stroke-width="3"/><path d="M22 36l5 5 9-9" fill="none" stroke="#46ac13" stroke-width="4"/><path d="M25 23c-3-4 3-5 0-9M34 23c-3-4 3-5 0-9" fill="none" stroke="#fff" stroke-width="2.5"/>'],
  ['Mariehønen Test ApS', 'Vi finder dem, før kunden gør', '<path d="M32 12v46M32 14l-7-8M32 14l7-8" stroke="#222" stroke-width="3" fill="none"/><circle cx="32" cy="18" r="9" fill="#222"/><ellipse cx="32" cy="38" rx="22" ry="21" fill="#c8201c"/><path d="M32 17v42" stroke="#222" stroke-width="3"/><g fill="#222"><circle cx="22" cy="31" r="4"/><circle cx="42" cy="31" r="4"/><circle cx="20" cy="44" r="4"/><circle cx="44" cy="44" r="4"/></g>'],
  ['Grøn Bjælke Gruppen', 'Automatisering, der består', '<rect x="4" y="12" width="56" height="40" rx="6" fill="#2b3a46"/><rect x="11" y="20" width="42" height="9" rx="2" fill="#46ac13"/><rect x="11" y="35" width="42" height="9" rx="2" fill="#46ac13"/><path d="M12 22h40M12 37h40" stroke="#a5e07f" stroke-width="2"/>']
];
