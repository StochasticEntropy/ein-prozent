// GENERIERT von tools/build-bank.js – nicht von Hand bearbeiten.
// ---- alltag.js ----
(function () {
  const { seq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ---------- leicht / mittel ----------
    { id: 'a-zeiteinheiten', fam: 'zeiteinheiten-folge', cat: 'Zeit', type: 'choice',
      q: 'Was kommt als Nächstes?' + seq(['Sekunde', 'Minute', 'Stunde', 'Tag', '?']),
      opts: ['Woche', 'Monat', 'Jahr', 'Nacht'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Die Zeiteinheiten werden immer größer: Nach dem Tag kommt die Woche.' },
    { id: 'a-ampel', fam: 'ampel-phasen', cat: 'Logik', type: 'choice',
      q: 'Eine normale Verkehrsampel in Deutschland zeigt gerade Grün. Was leuchtet als Nächstes?',
      opts: ['Gelb', 'Rot', 'Rot und Gelb zusammen', 'Grün und Gelb zusammen'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Die Reihenfolge ist Rot → Rot-Gelb → Grün → Gelb → Rot. Nach Grün kommt Gelb allein.' },
    { id: 'a-abc-tiere', fam: 'abc-anfangsbuchstaben', cat: 'Logik', type: 'choice',
      q: 'Welches Tier setzt die Reihe fort?' + seq(['Affe', 'Bär', 'Chamäleon', 'Dachs', '?']),
      opts: ['Esel', 'Fuchs', 'Zebra', 'Igel'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Die Anfangsbuchstaben laufen durchs Alphabet: A, B, C, D – dann E wie Esel.' },
    { id: 'a-schulnoten', fam: 'schulnoten-folge', cat: 'Logik', type: 'choice',
      q: 'Was kommt als Nächstes?' + seq(['sehr gut', 'gut', 'befriedigend', '?']),
      opts: ['ausreichend', 'mangelhaft', 'ungenügend', 'durchschnittlich'], a: 0, r: [1, 0, 1, 0, 1],
      ex: 'Schulnoten 1 bis 6: sehr gut, gut, befriedigend, ausreichend, mangelhaft, ungenügend.' },
    { id: 'a-metamorphose', fam: 'entwicklung-schmetterling', cat: 'Logik', type: 'choice',
      q: 'Was kommt als Nächstes?' + seq(['Ei', 'Raupe', 'Puppe', '?']),
      opts: ['Schmetterling', 'Kokon', 'Larve', 'Nest'], a: 0, r: [1, 1, 0, 0, 1],
      ex: 'Aus dem Ei schlüpft die Raupe, sie verpuppt sich, und aus der Puppe schlüpft der Schmetterling.' },
    { id: 'a-notenwerte', fam: 'notenwerte-halbieren', cat: 'Logik', type: 'text',
      q: 'Welches Wort kommt als Nächstes?' + seq(['Ganze', 'Halbe', 'Viertel', '?']),
      a: 'ACHTEL', accept: ['ACHTELNOTE', 'ACHTELNOTEN'], contains: ['ACHTEL'], r: [1, 1, 0, 0, 1],
      ex: 'Jedes Mal wird halbiert – wie bei den Notenwerten: Ganze, Halbe, Viertel, Achtel.' },
    { id: 'a-frage-endwort', fam: 'selbstbezug-frage', cat: 'Logik', type: 'text',
      q: 'Mit welchem Wort endet diese Frage?',
      a: 'FRAGE', r: [1, 1, 0, 0, 0],
      ex: 'Einfach hinschauen: Das letzte Wort der Frage ist „Frage“.' },
    { id: 'a-monate-dreier', fam: 'monate-ueberspringen', cat: 'Zeit', type: 'text',
      q: 'Welcher Monat kommt als Nächstes?' + seq(['Januar', 'April', 'Juli', '?']),
      a: 'OKTOBER', r: [1, 1, 0, 1, 0],
      ex: 'Es geht immer drei Monate weiter – jeweils der erste Monat eines Quartals: Januar, April, Juli, Oktober.' },
    { id: 'a-tage-jeder-zweite', fam: 'wochentage-ueberspringen', cat: 'Zeit', type: 'text',
      q: 'Welcher Wochentag kommt als Nächstes?' + seq(['Montag', 'Mittwoch', 'Freitag', 'Sonntag', '?']),
      a: 'DIENSTAG', r: [1, 1, 1, 0, 0],
      ex: 'Immer ein Tag wird übersprungen. Nach Sonntag kommt Montag (übersprungen), dann Dienstag.' },
    { id: 'a-wortkette', fam: 'wortkette-endbuchstabe', cat: 'Logik', type: 'choice',
      q: 'Welches Wort setzt die Reihe fort?' + seq(['HUND', 'DACH', 'HASE', 'EIMER', '?']),
      opts: ['RABE', 'APFEL', 'ESEL', 'NASE'], a: 0, r: [1, 2, 0, 0, 0],
      ex: 'Jedes Wort beginnt mit dem letzten Buchstaben des vorigen: HunD – DacH – HasE – EimeR – Rabe.' },
    { id: 'a-dritter-j', fam: 'monate-anfangsbuchstabe-j', cat: 'Zeit', type: 'text',
      q: 'Welcher Monat ist im Jahr der <b>dritte</b>, dessen Name mit J beginnt?',
      a: 'JULI', r: [1, 1, 1, 0, 0],
      ex: 'Die J-Monate sind Januar, Juni und Juli – der dritte ist der Juli.' },
    { id: 'a-handschuh', fam: 'raetsel-schuh', cat: 'Logik', type: 'text',
      q: 'Welchen Schuh zieht man niemals über einen Fuß?',
      a: 'HANDSCHUH', accept: ['HANDSCHUHE', 'HEMMSCHUH', 'BREMSSCHUH'], r: [1, 2, 0, 0, 0],
      ex: 'Den Handschuh – er heißt Schuh, gehört aber an die Hand.' },
    { id: 'a-lang-klein', fam: 'namen-gegen-eigenschaft', cat: 'Logik', type: 'choice',
      q: 'Herr Lang ist klein. Herr Klein ist lang. Wer von beiden ist größer?',
      opts: ['Herr Klein', 'Herr Lang', 'Beide gleich', 'Kann man nicht wissen'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Die Namen sagen nichts: Herr Klein ist lang, also ist er der Größere.' },
    { id: 'a-datum-nie', fam: 'datum-gibt-es-nicht', cat: 'Zeit', type: 'choice',
      q: 'Welches Datum gibt es in keinem einzigen Jahr?',
      opts: ['31. Juni', '29. Februar', '31. Mai', '31. Oktober'], a: 0, r: [1, 1, 1, 0, 1],
      ex: 'Der Juni hat nur 30 Tage. Den 29. Februar gibt es immerhin in jedem Schaltjahr.' },
    { id: 'a-gleich-lang', fam: 'monatslaenge-ausreisser', cat: 'Zeit', type: 'choice',
      q: 'Drei dieser Monate sind gleich lang. Welcher nicht?',
      opts: ['Oktober', 'April', 'Juni', 'September'], a: 0, r: [1, 1, 1, 0, 1],
      ex: 'April, Juni und September haben je 30 Tage, der Oktober hat 31.' },

    // ---------- schwer ----------
    { id: 'a-richtung', fam: 'himmelsrichtung-abbiegen', cat: 'Logik', type: 'text',
      q: 'Du gehst nach Norden. Dann biegst du zweimal rechts ab und danach einmal links ab. In welche Himmelsrichtung gehst du jetzt?',
      a: 'OSTEN', accept: ['OST'], r: [2, 1, 0, 1, 0],
      ex: 'Norden → rechts → Osten → rechts → Süden → links → Osten.' },
    { id: 'a-nicht-kino', fam: 'doppelte-verneinung', cat: 'Logik', type: 'choice',
      q: 'Ole sagt die Wahrheit: „Es stimmt nicht, dass ich gestern nicht im Kino war.“ War Ole gestern im Kino?',
      opts: ['Ja', 'Nein', 'Kann man nicht wissen'], a: 0, noShuffle: true, r: [1, 2, 1, 0, 0],
      ex: 'Ole sagt: Die Behauptung „ich war nicht im Kino“ stimmt nicht. Also war er im Kino – zwei Verneinungen heben sich auf.' },
    { id: 'a-b-vokale', fam: 'vokal-reihenfolge', cat: 'Logik', type: 'choice',
      q: 'Welches Wort setzt die Reihe fort?' + seq(['BAD', 'BETT', 'BILD', 'BOOT', '?']),
      opts: ['BUCH', 'BAUM', 'BERG', 'BROT'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Nach dem B kommen die Vokale der Reihe nach: A, E, I, O – dann U wie BUCH.' },
    { id: 'a-name', fam: 'raetsel-besitz', cat: 'Logik', type: 'text',
      q: 'Es gehört dir ganz allein – trotzdem benutzen es andere viel öfter als du selbst. Was ist es?',
      a: 'NAME', accept: ['NAMEN', 'VORNAME', 'VORNAMEN', 'DEINNAME'], contains: ['NAME'], r: [1, 2, 1, 0, 0],
      ex: 'Dein Name: Er gehört dir, aber vor allem andere sprechen dich damit an.' },
    { id: 'a-gegenueber', fam: 'perspektive-links-rechts', cat: 'Logik', type: 'choice',
      q: 'Anna und Ben stehen sich gegenüber und schauen sich an. Anna streckt ihren <b>linken</b> Arm zur Seite. Auf welcher Seite ist dieser Arm – von Ben aus gesehen?',
      opts: ['Rechts', 'Links', 'Kommt darauf an'], a: 0, noShuffle: true, r: [1, 2, 2, 0, 0],
      ex: 'Wer sich gegenübersteht, hat links und rechts vertauscht: Annas links ist Bens rechts.' },
    { id: 'a-flunkern-schach', fam: 'wer-flunkert', cat: 'Logik', type: 'choice',
      q: 'Drei Kinder erzählen vom Wochenende. Mia: „Beim Fußball habe ich ein Kopfballtor geschossen.“ Lars: „Beim Schach hatte ich Schwarz und durfte anfangen.“ Ida: „Beim Tennis habe ich einen Satz 6:4 gewonnen.“ Wer flunkert?',
      opts: ['Lars', 'Mia', 'Ida'], a: 0, r: [2, 2, 1, 0, 1],
      ex: 'Beim Schach macht immer Weiß den ersten Zug. Wer Schwarz hat, darf nicht anfangen.' },
    { id: 'a-februar-gleich', fam: 'monat-gleicher-wochentag', cat: 'Zeit', type: 'choice',
      q: 'Welcher Monat kann am selben Wochentag beginnen und enden?',
      opts: ['Februar', 'Januar', 'April', 'Keiner'], a: 0, r: [2, 2, 2, 1, 0],
      ex: 'Erster und letzter Tag haben denselben Wochentag nur bei 29 Tagen (vom 1. zum 29. sind es 28 Tage = 4 Wochen) – 29 Tage hat nur der Februar im Schaltjahr.' },
    { id: 'a-buchseiten', fam: 'wer-flunkert', cat: 'Logik', type: 'choice',
      q: 'In einem normalen Buch ist Seite 1 eine rechte Seite. Drei Kinder haben je einen Geldschein darin versteckt. Ali: „Zwischen Seite 20 und 21.“ Bea: „Zwischen Seite 35 und 36.“ Cem: „Zwischen Seite 50 und 51.“ Wer flunkert?',
      opts: ['Bea', 'Ali', 'Cem'], a: 0, r: [2, 3, 2, 0, 0],
      ex: 'Ist Seite 1 rechts, stehen ungerade Seiten immer vorn auf einem Blatt und die nächste gerade Seite auf dessen Rückseite. 35 und 36 sind also dasselbe Blatt – dazwischen passt nichts. 20|21 und 50|51 liegen sich im aufgeschlagenen Buch gegenüber.' },
    { id: 'a-hahn-ei', fam: 'falsche-voraussetzung', cat: 'Logik', type: 'choice',
      q: 'Ein Hahn sitzt genau auf dem Dachfirst einer Scheune und legt ein Ei. Auf welche Seite rollt es?',
      opts: ['Hähne legen keine Eier', 'Nach links', 'Nach rechts', 'Es bleibt oben liegen'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Eier legen nur Hennen. Der Hahn legt gar keins.' },
    { id: 'a-dreisilbig', fam: 'autologisch', cat: 'Logik', type: 'choice',
      q: 'Welches dieser Wörter beschreibt sich selbst richtig?',
      opts: ['dreisilbig', 'einsilbig', 'zweisilbig', 'viersilbig'], a: 0, r: [2, 3, 1, 1, 0],
      ex: 'Alle vier Wörter haben drei Silben (drei-sil-big, ein-sil-big …). Nur „dreisilbig“ stimmt also für sich selbst.' },
    { id: 'a-beine', fam: 'tiere-nach-beinen', cat: 'Logik', type: 'choice',
      q: 'Welches Tier setzt die Reihe fort?' + seq(['Wurm', 'Huhn', 'Pferd', 'Käfer', '?']),
      opts: ['Spinne', 'Fisch', 'Vogel', 'Hund'], a: 0, r: [2, 3, 1, 1, 1],
      ex: 'Die Zahl der Beine steigt um zwei: Wurm 0, Huhn 2, Pferd 4, Käfer 6 – die Spinne hat 8.' },
    { id: 'a-witwe', fam: 'falsche-voraussetzung', cat: 'Logik', type: 'choice',
      q: 'Darf ein Mann in Deutschland die Schwester seiner Witwe heiraten?',
      opts: ['Ja, das ist erlaubt', 'Nein, das ist verboten', 'Nur mit Sondergenehmigung', 'Das geht nicht – er ist tot'], a: 3, r: [1, 3, 2, 0, 0],
      ex: 'Wer eine Witwe hinterlässt, ist gestorben. Ein Toter kann niemanden mehr heiraten.' },
    { id: 'a-eigelb', fam: 'grammatik-falle-inhalt', cat: 'Logik', type: 'choice',
      q: 'Welcher Satz ist richtig?',
      opts: ['„Das Eigelb ist weiß.“', '„Das Eigelb sind weiß.“', 'Beide', 'Keiner von beiden'], a: 3, noShuffle: true, r: [1, 2, 3, 0, 0],
      ex: 'Grammatisch passt „ist“ – aber Eigelb ist gelb, nicht weiß. Beide Sätze sind falsch.' },
    { id: 'a-doppelwort', fam: 'doppeltes-wort-uebersehen', cat: 'Logik', type: 'text',
      q: 'In diesem Satz ist genau ein Wort zu viel. Welches?<br><b>„Am Wochenende fahren wir mit dem dem Zug an die See.“</b>',
      a: 'DEM', r: [1, 2, 1, 0, 0],
      ex: '„dem“ steht zweimal hintereinander – das Auge überliest die Wiederholung leicht.' },
    { id: 'a-alphabet-rueck', fam: 'antwort-in-frage', cat: 'Logik', type: 'text',
      q: 'Du sagst das Alphabet rückwärts auf: Z, Y, X … Welcher Buchstabe kommt dabei direkt nach dem Buchstaben, den du direkt vor dem M sagst?',
      a: 'M', letters: true, r: [2, 2, 2, 0, 0],
      ex: 'Rückwärts sagst du … N, M, L … Direkt vor M sagst du N, und direkt nach N kommt wieder M.' },
    { id: 'a-satz-kette', fam: 'antwort-in-frage', cat: 'Logik', type: 'text',
      q: 'Welches Wort steht in diesem Satz direkt vor dem Wort, das direkt nach „Satz“ steht?',
      a: 'SATZ', r: [2, 2, 1, 0, 0],
      ex: 'Nach „Satz“ kommt „direkt“ – und direkt davor steht natürlich wieder „Satz“.' },
    { id: 'a-kompass', fam: 'initialen-kreislauf', cat: 'Logik', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['N', 'O', 'S', 'W', '?']),
      a: 'N', accept: ['NORDEN', 'NORD'], letters: true, r: [1, 3, 1, 0, 0],
      ex: 'Die Himmelsrichtungen im Uhrzeigersinn: Norden, Osten, Süden, Westen – und wieder Norden.' },
    { id: 'a-jahreszeiten-initialen', fam: 'initialen-kreislauf', cat: 'Zeit', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['F', 'S', 'H', '?']),
      a: 'W', accept: ['WINTER'], letters: true, r: [1, 2, 1, 0, 0],
      ex: 'Die Jahreszeiten: Frühling, Sommer, Herbst – dann Winter.' },
    { id: 'a-himmel-erde', fam: 'woertlich-nehmen', cat: 'Logik', type: 'text',
      q: 'Welches Wort mit drei Buchstaben steht zwischen Himmel und Erde?',
      a: 'UND', r: [1, 3, 1, 0, 0],
      ex: 'Wörtlich gelesen: In „Himmel und Erde“ steht zwischen den beiden Wörtern das Wort „und“.' },
    { id: 'a-tag-autofahrer', fam: 'raetsel-sicht-ohne-licht', cat: 'Logik', type: 'text',
      q: 'Ein Auto fährt ohne Licht auf einer Landstraße ohne Laternen, der Mond scheint nicht. Ein ganz in Schwarz gekleideter Mann überquert die Straße – der Fahrer sieht ihn und bremst rechtzeitig. Wie ist das möglich? (Ein Wort)',
      a: 'TAG', accept: ['TAGSÜBER', 'HELL', 'MITTAG', 'TAGESLICHT', 'HELLERTAG', 'HELLLICHTERTAG', 'SONNENSCHEIN', 'TAGHELL'], r: [1, 3, 1, 0, 0],
      ex: 'Es war heller Tag (die Sonne schien) – dann braucht man weder Scheinwerfer noch Mond.' },

    // ---------- sehr schwer ----------
    { id: 'a-kiwi', fam: 'anweisung-woertlich', cat: 'Logik', type: 'text',
      q: 'Streiche SECHS BUCHSTABEN – dann bleibt ein Obst übrig. Welches?<br><b>S K E C H S I B U C H W S T A B E I N</b>',
      a: 'KIWI', accept: ['KIWIS'], r: [2, 4, 2, 1, 0],
      ex: 'Nicht sechs Buchstaben streichen, sondern die Buchstaben von S-E-C-H-S B-U-C-H-S-T-A-B-E-N. Übrig bleiben K, I, W, I.' },
    { id: 'a-lese-esel', fam: 'rueckwaerts-tier-in-frage', cat: 'Logik', type: 'text',
      q: 'Ich lese dir jetzt eine Frage vor: Welches Wort hier ergibt rückwärts gelesen ein Tier?',
      a: 'LESE', r: [2, 3, 1, 2, 0],
      ex: '„lese“ rückwärts ist ESEL. Kein anderes Wort im Text wird rückwärts zu einem Tier.' },
    { id: 'a-fotografin', fam: 'raetsel-beruf-doppelsinn', cat: 'Logik', type: 'text',
      q: 'Eine Frau schießt ihren Mann, hält ihn eine Weile unter Wasser und hängt ihn danach zum Trocknen auf. Abends gehen beide fröhlich essen. Welchen Beruf hat die Frau?',
      a: 'FOTOGRAFIN', accept: ['FOTOGRAF', 'PHOTOGRAPHIN', 'FOTOGRAPHIN'], contains: ['FOTOGRAF', 'PHOTOGRAPH', 'FOTOGRAPH'], r: [2, 3, 1, 0, 1],
      ex: 'Sie schießt ein Foto von ihm, entwickelt es im Wasserbad und hängt den Abzug zum Trocknen auf.' },
    { id: 'a-mitte-i', fam: 'mitte-des-wortes', cat: 'Logik', type: 'text',
      q: 'Was steckt genau in der Mitte von Mainz, genau in der Mitte von Trier und genau in der Mitte vom Nil?',
      a: 'I', accept: ['DASI', 'BUCHSTABEI', 'DERBUCHSTABEI'], letters: true, r: [1, 3, 2, 0, 0],
      ex: 'Gemeint sind die Wörter: MA-I-NZ, TR-I-ER, N-I-L – in der Mitte steht jedes Mal ein I.' },
    { id: 'a-juni-kette', fam: 'kalender-alphabetisch', cat: 'Zeit', type: 'text',
      q: 'Ordne die zwölf Monatsnamen alphabetisch. Welcher steht dann direkt hinter dem Monat, der im Kalender auf den Juni folgt?',
      a: 'JUNI', r: [3, 2, 2, 1, 0],
      ex: 'Auf den Juni folgt der Juli. Alphabetisch: Januar, Juli, Juni – direkt hinter dem Juli steht also der Juni.' },
    { id: 'a-august', fam: 'monatslaenge-nachbar', cat: 'Zeit', type: 'text',
      q: 'Welcher Monat hat genau so viele Tage wie der Monat direkt vor ihm im selben Jahr?',
      a: 'AUGUST', r: [2, 2, 1, 1, 1],
      ex: 'Juli und August haben beide 31 Tage. Bei allen anderen Nachbarn im selben Jahr wechselt die Länge.' },
    { id: 'a-buchstabe-e', fam: 'raetsel-buchstabe', cat: 'Zeit', type: 'text',
      q: 'Ich stehe am Anfang jedes Endes, am Schluss jeder Woche und zweimal in jeder Sekunde – aber nie in einem Monat. Was bin ich?',
      a: 'E', accept: ['DASE', 'BUCHSTABEE', 'DERBUCHSTABEE'], letters: true, r: [2, 3, 1, 0, 0],
      ex: 'Der Buchstabe E: ENDE beginnt mit E, WOCHE endet mit E, SEKUNDE hat zwei E, MONAT hat keins.' },
    { id: 'a-vokal-fehlt', fam: 'selbstbezug-frage', cat: 'Logik', type: 'text',
      q: 'Welcher Vokal kommt in dieser Frage nicht vor?',
      a: 'U', accept: ['Ä', 'Ö', 'Ü', 'Y'], letters: true, r: [1, 3, 1, 1, 0],
      ex: 'In „Welcher Vokal kommt in dieser Frage nicht vor?“ stecken A, E, I und O – aber kein U.' },
    { id: 'a-falsch', fam: 'wort-meint-sich-selbst', cat: 'Logik', type: 'text',
      q: 'Welches Wort schreibt jeder Mensch falsch – sogar jemand, der nie einen Rechtschreibfehler macht?',
      a: 'FALSCH', r: [1, 3, 2, 0, 0],
      ex: 'Das Wort „falsch“: Richtig geschrieben wird es immer f-a-l-s-c-h – also „falsch“.' },
    { id: 'a-jedes-tier', fam: 'woertlich-nehmen', cat: 'Logik', type: 'choice',
      q: 'Welche Tiere können höher springen als ein Haus?',
      opts: ['Alle, die überhaupt springen können', 'Nur Flöhe', 'Nur Kängurus', 'Nur Heuschrecken'], a: 0, r: [1, 3, 2, 0, 0],
      ex: 'Ein Haus kann gar nicht springen. Jedes Tier, das springen kann, springt also höher als ein Haus.' },
  ]);
})();

// ---- alltag2a.js ----
(function () {
  const { seq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Tic-Tac-Toe-Stellung: Zeilen von oben, '.' = frei
  function svgTicTacToe(rows) {
    let s = '';
    for (const p of [70, 130]) {
      s += `<line class="ln" x1="${p}" y1="12" x2="${p}" y2="188"/>`;
      s += `<line class="ln" x1="12" y1="${p}" x2="188" y2="${p}"/>`;
    }
    rows.forEach((row, r) => [...row].forEach((ch, c) => {
      const x = 40 + 60 * c, y = 40 + 60 * r;
      if (ch === 'X') {
        s += `<line class="hand" x1="${x - 17}" y1="${y - 17}" x2="${x + 17}" y2="${y + 17}" stroke-width="7"/>`;
        s += `<line class="hand" x1="${x + 17}" y1="${y - 17}" x2="${x - 17}" y2="${y + 17}" stroke-width="7"/>`;
      } else if (ch === 'O') {
        s += `<circle class="ln" cx="${x}" cy="${y}" r="19" style="stroke-width:6"/>`;
      }
    }));
    return svg('0 0 200 200', s);
  }

  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'a2a-ampel-mitte', fam: 'ampel-lichter-anordnung', cat: 'Logik', type: 'choice',
      q: 'Eine normale Verkehrsampel hat drei Lichter senkrecht übereinander. Welche Farbe hat das <b>mittlere</b> Licht?',
      opts: ['Gelb', 'Rot', 'Grün'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Von oben nach unten: Rot, Gelb, Grün. Das mittlere Licht ist also Gelb.' },
    { id: 'a2a-noten-plus-minus', fam: 'noten-plus-minus', cat: 'Logik', type: 'choice',
      q: 'In der Schule ist die 1 die beste Note. Was ist besser: eine 2 minus oder eine 3 plus?',
      opts: ['Die 2 minus', 'Die 3 plus', 'Beide gleich gut'], a: 0, noShuffle: true, r: [1, 0, 1, 0, 0],
      ex: 'Die 2 minus ist eine schwache Zwei, die 3 plus eine starke Drei – aber auch eine schwache Zwei ist besser als jede Drei.' },
    { id: 'a2a-halbzeit-tore', fam: 'halbzeit-tore', cat: 'Logik', type: 'number',
      q: 'Beim Fußball führt die Heimmannschaft zur Halbzeit 1:0. Am Ende gewinnen die Gäste 2:1. Wie viele Tore fielen in der zweiten Halbzeit?',
      a: 2, r: [1, 0, 1, 1, 0],
      ex: 'Insgesamt fielen 3 Tore, eins davon schon vor der Pause. In der zweiten Halbzeit fielen also 2 – beide für die Gäste.' },
    { id: 'a2a-tictactoe', fam: 'tictactoe-gewinnzug', cat: 'Logik', type: 'number',
      q: 'Beim Tic-Tac-Toe gewinnt, wer drei eigene Zeichen in einer Reihe hat – waagerecht, senkrecht oder schräg. X ist am Zug. Auf wie vielen freien Feldern gewinnt X sofort?',
      svg: svgTicTacToe(['X.X', 'OX.', 'OO.']),
      a: 2, r: [1, 0, 1, 1, 0],
      ex: 'X gewinnt oben in der Mitte (obere Reihe) und unten rechts (Schräge von oben links). Das freie Feld rechts in der Mitte bringt keine Dreierreihe.' },
    { id: 'a2a-basketball', fam: 'basketball-punkte', cat: 'Logik', type: 'number',
      q: 'Beim Basketball zählt ein normaler Korb 2 Punkte, ein Wurf von weit draußen 3 Punkte und ein Freiwurf 1 Punkt. Ein Team trifft 5 normale Körbe, 2 Dreier und 3 Freiwürfe. Wie viele Punkte hat es?',
      a: 19, r: [1, 0, 0, 2, 0],
      ex: '5 × 2 = 10 Punkte, 2 × 3 = 6 Punkte und 3 × 1 = 3 Punkte – zusammen 19.' },
    { id: 'a2a-schulstunde', fam: 'schulstunde-45', cat: 'Zeit', type: 'number',
      q: 'Eine Schulstunde dauert 45 Minuten. Wie viele Schulstunden ergeben zusammen genau 3 Zeitstunden?',
      a: 4, r: [1, 0, 1, 1, 0],
      ex: '3 Stunden sind 180 Minuten, und 180 : 45 = 4.' },

    // ---------- mittel ----------
    { id: 'a2a-ampel-zyklus', fam: 'ampel-zyklus', cat: 'Zeit', type: 'choice',
      q: 'Eine Ampel wiederholt immer denselben Ablauf: 30 Sekunden Grün, 3 Sekunden Gelb, 45 Sekunden Rot, 2 Sekunden Rot und Gelb. Gerade ist sie auf Grün gesprungen. Was zeigt sie genau 100 Sekunden später?',
      opts: ['Grün', 'Gelb', 'Rot', 'Rot und Gelb'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Ein Durchlauf dauert 30 + 3 + 45 + 2 = 80 Sekunden. Nach 100 Sekunden läuft also schon seit 20 Sekunden die nächste Grünphase.' },
    { id: 'a2a-abpfiff', fam: 'spielzeit-mit-pause', cat: 'Zeit', type: 'choice',
      q: 'Ein Fußballspiel wird um 15:30 Uhr angepfiffen. Gespielt werden zweimal 45 Minuten, dazwischen liegt eine Halbzeitpause von 15 Minuten. Nachspielzeit gibt es nicht. Wann ist Abpfiff?',
      opts: ['17:15 Uhr', '17:00 Uhr', '17:30 Uhr', '16:45 Uhr'], a: 0, r: [2, 0, 1, 1, 0],
      ex: '45 + 15 + 45 = 105 Minuten, also 1 Stunde 45 Minuten nach 15:30 Uhr: Abpfiff ist um 17:15 Uhr.' },
    { id: 'a2a-eigentor', fam: 'eigentor-zaehlen', cat: 'Logik', type: 'choice',
      q: 'Beim Fußball trifft Mannschaft A zweimal ins gegnerische Tor. Mannschaft B trifft einmal ins gegnerische Tor und einmal ins eigene. Wie lautet das Endergebnis (A : B)?',
      opts: ['3:1', '2:2', '2:1', '3:2'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Ein Eigentor zählt für den Gegner. A hat also 2 + 1 = 3 Tore, B nur 1.' },
    { id: 'a2a-zwei-uhren', fam: 'zwei-uhren-falsch', cat: 'Zeit', type: 'choice',
      q: 'Die Kirchturmuhr geht 10 Minuten vor, deine Armbanduhr geht 5 Minuten nach. Gerade zeigt die Kirchturmuhr genau 12:00 Uhr. Was zeigt deine Armbanduhr?',
      opts: ['11:45 Uhr', '11:55 Uhr', '12:05 Uhr', '12:15 Uhr'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Wirklich ist es 10 Minuten früher als bei der Kirchturmuhr, also 11:50 Uhr. Deine Uhr zeigt noch 5 Minuten weniger: 11:45 Uhr.' },
    { id: 'a2a-schach-reihe', fam: 'schach-grundreihe', cat: 'Logik', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['T', 'S', 'L', 'D', 'K', 'L', 'S', '?']),
      a: 'T', letters: true, r: [1, 2, 0, 0, 1],
      ex: 'Das sind die Schachfiguren der Grundreihe: Turm, Springer, Läufer, Dame, König, Läufer, Springer – und zum Schluss wieder ein Turm. Bis auf Dame und König in der Mitte ist die Reihe spiegelbildlich.' },
    { id: 'a2a-puzzle-rand', fam: 'puzzle-randteile', cat: 'Logik', type: 'number',
      q: 'Ein rechteckiges Puzzle besteht aus 10 mal 10 Teilen. Wie viele Teile liegen am Rand, haben also mindestens eine gerade Kante?',
      a: 36, r: [1, 1, 2, 1, 0],
      ex: 'Innen liegen 8 × 8 = 64 Teile ohne gerade Kante, also gibt es 100 − 64 = 36 Randteile. Wer 4 × 10 = 40 rechnet, zählt die vier Ecken doppelt.' },
    { id: 'a2a-schere-stein-papier', fam: 'schere-stein-papier-drei', cat: 'Logik', type: 'number',
      q: 'Drei Kinder spielen gleichzeitig Schere, Stein, Papier – das ergibt 27 mögliche Kombinationen. Unentschieden ist es, wenn alle dasselbe zeigen oder wenn alle drei Zeichen vorkommen. Bei wie vielen der 27 Kombinationen ist es unentschieden?',
      a: 9, r: [2, 1, 1, 1, 0],
      ex: 'Alle gleich geht auf 3 Arten (dreimal Schere, Stein oder Papier). Alle verschieden geht auf 3 × 2 × 1 = 6 Arten. Zusammen 9.' },

    // ---------- schwer ----------
    { id: 'a2a-notenschnitt', fam: 'avg-needed', cat: 'Logik', type: 'number',
      q: 'Ina hatte in ihren bisherigen Klassenarbeiten genau den Notenschnitt 2,0 (alle Arbeiten zählen gleich). Dann schreibt sie eine 5, und ihr Schnitt liegt jetzt bei genau 2,5. Wie viele Arbeiten hat sie jetzt insgesamt geschrieben?',
      a: 6, r: [2, 2, 1, 1, 0],
      ex: 'Die 5 ist 3 Notenstufen schlechter als der alte Schnitt 2,0. Verteilt auf alle Arbeiten verschlechtert sie den Schnitt um 0,5 – das geht nur, wenn 3 : 0,5 = 6 Arbeiten mitzählen (5 bisherige plus die neue).' },
    { id: 'a2a-vorsprung', fam: 'vorsprung-kette', cat: 'Logik', type: 'number',
      q: 'Über 100 m ist Anna im Ziel, wenn Ben erst 90 m gelaufen ist, und Ben ist im Ziel, wenn Cem erst 90 m gelaufen ist. Jeder läuft stets gleichmäßig. Jetzt laufen Anna und Cem gegeneinander 100 m. Wie viele Meter fehlen Cem noch, wenn Anna im Ziel ist?',
      a: 19, r: [2, 2, 2, 1, 0],
      ex: 'Cem schafft immer 90 % von Bens Strecke, Ben 90 % von Annas. Während Anna 100 m läuft, kommt Cem auf 90 % von 90 m = 81 m – es fehlen 19 m, nicht 20.' },
    { id: 'a2a-datum-vertauscht', fam: 'datum-tag-monat-vertauscht', cat: 'Zeit', type: 'number',
      q: 'Lisa notiert Daten als Tag.Monat, Tom liest sie als Monat.Tag – aus Lisas 3.5. (3. Mai) wird für ihn der 5. März. An wie vielen Tagen eines Jahres ergibt Lisas Notiz für Tom ein gültiges, aber falsches Datum?',
      a: 132, r: [2, 2, 2, 1, 0],
      ex: 'Toms „Monat“ muss höchstens 12 sein, das klappt nur an den Tagen 1 bis 12 jedes Monats: 12 × 12 = 144. Bei den 12 Daten wie 7.7. liest er richtig, also 144 − 12 = 132.' },
    { id: 'a2a-sonntage-gerade', fam: 'sonntage-gerade-daten', cat: 'Zeit', type: 'text',
      q: 'In einem Monat fallen genau drei Sonntage auf ein gerades Datum. Auf welchen Wochentag fällt der 25. dieses Monats?',
      a: 'DIENSTAG', r: [3, 2, 1, 1, 0],
      ex: 'Die Sonntage wechseln zwischen geraden und ungeraden Daten, drei gerade gibt es also nur bei fünf Sonntagen, deren erster auf ein gerades Datum fällt. Fünf Sonntage hat ein Monat nur, wenn der erste spätestens am 3. ist – also sind es der 2., 9., 16., 23. und 30., und der 25. ist ein Dienstag.' },
    { id: 'a2a-rabatt-aufteilen', fam: 'rabatt-aufteilen', cat: 'Logik', type: 'number',
      q: 'Ein Laden zieht bei jedem Einkauf ab 50 € genau 10 € ab. Du willst 12 Bücher zu je 10 € kaufen und darfst sie beliebig auf mehrere Einkäufe verteilen. Wie viele Euro zahlst du mindestens?',
      a: 100, r: [2, 2, 1, 1, 0],
      ex: 'Jeder Rabatt braucht mindestens 5 Bücher, bei 12 Büchern sind also höchstens zwei Rabatte drin, etwa mit 6 + 6 Büchern. Das macht 120 − 20 = 100 €.' },
    { id: 'a2a-elfmeter', fam: 'elfmeter-frueh-entschieden', cat: 'Logik', type: 'number',
      q: 'Beim Elfmeterschießen schießen zwei Mannschaften abwechselnd, jede höchstens fünfmal. Es endet, sobald eine Mannschaft die andere auch mit allen restlichen Schüssen nicht mehr einholen kann. Nach wie vielen Schüssen insgesamt kann es frühestens vorbei sein?',
      a: 6, r: [2, 2, 1, 2, 0],
      ex: 'Trifft die erste Mannschaft dreimal und die zweite dreimal nicht, steht es 3:0 und die zweite hat nur noch 2 Schüsse – nach 6 Schüssen ist Schluss. Nach 5 Schüssen hätte sie noch 3 Schüsse zum Ausgleich.' },
    { id: 'a2a-rueckwaerts-uhr', fam: 'uhren-auseinander', cat: 'Zeit', type: 'number',
      q: 'Eine Zeigeruhr läuft genauso schnell wie eine normale – aber rückwärts. Um 12 Uhr zeigt sie die richtige Zeit. Nach wie vielen Stunden zeigt sie zum ersten Mal wieder die richtige Uhrzeit?',
      a: 6, r: [2, 2, 2, 1, 0],
      ex: 'Echte Zeit und Uhr entfernen sich gleich schnell in entgegengesetzter Richtung von der 12. Sie treffen sich nach je einem halben Umlauf bei der 6 – also nach 6 Stunden.' },

    // ---------- sehr schwer ----------
    { id: 'a2a-schalttag-2100', fam: 'schalttag-geburtstag', cat: 'Zeit', type: 'number',
      q: 'Mila wird am 29. Februar 2088 geboren. Wie alt wird sie an ihrem dritten echten Geburtstag, also am dritten 29. Februar nach ihrer Geburt?',
      a: 16, r: [2, 2, 3, 1, 1],
      ex: 'Die echten Geburtstage sind 2092 und 2096 – aber 2100 ist als volles Jahrhundert, das nicht durch 400 teilbar ist, kein Schaltjahr. Der dritte 29. Februar kommt erst 2104: Dann wird sie 16.' },
    { id: 'a2a-nim', fam: 'streichholz-nim', cat: 'Logik', type: 'number',
      q: 'Auf dem Tisch liegen 20 Streichhölzer. Ihr nehmt abwechselnd 1, 2 oder 3 Hölzer weg. Wer das letzte Holz nehmen muss, verliert. Du fängst an. Wie viele Hölzer musst du nehmen, um bei klugem Weiterspielen sicher zu gewinnen?',
      a: 3, r: [2, 3, 2, 1, 0],
      ex: 'Wer bei 17, 13, 9, 5 oder 1 Hölzern am Zug ist, verliert, denn der andere ergänzt jeden Zug auf 4. Also nimmst du 3 und lässt 17 liegen.' },
    { id: 'a2a-gruppe-sicher', fam: 'gruppe-sicher-weiter', cat: 'Logik', type: 'number',
      q: 'In einer Gruppe spielen vier Mannschaften jede einmal gegen jede. Ein Sieg bringt 3 Punkte, ein Unentschieden beiden je 1. Wie viele Punkte braucht eine Mannschaft mindestens, damit sicher höchstens eine andere gleich viele oder mehr hat?',
      a: 7, r: [3, 2, 2, 2, 0],
      ex: 'Mit 6 Punkten reicht es nicht: Drei Teams schlagen sich reihum und alle das vierte – dann haben drei je 6. Für dreimal 7 Punkte bräuchte man 21, die 6 Spiele bringen aber höchstens 18.' },
    { id: 'a2a-treppe', fam: 'treppe-schrittarten', cat: 'Logik', type: 'number',
      q: 'Eine Treppe hat 8 Stufen. Bei jedem Schritt nimmst du entweder eine oder zwei Stufen auf einmal. Auf wie viele verschiedene Arten kannst du die Treppe hinaufgehen?',
      a: 34, r: [3, 3, 1, 2, 0],
      ex: 'Auf Stufe n kommst du von Stufe n − 1 oder n − 2, also addieren sich jeweils die beiden vorigen Anzahlen: 1, 2, 3, 5, 8, 13, 21, 34.' },
    { id: 'a2a-gutschein', fam: 'gutschein-reihenfolge', cat: 'Logik', type: 'number',
      q: 'Ein Pullover ist um 20 % reduziert, und du hast zusätzlich einen 10-€-Gutschein. Die Kasse kann den Gutschein vor oder nach dem Rabatt abziehen. Um wie viele Euro unterscheiden sich die beiden Endpreise?',
      a: 2, r: [2, 3, 2, 1, 0],
      ex: 'Zieht die Kasse den Gutschein zuerst ab, gelten die 20 % Rabatt nicht mehr für diese 10 € – dir entgehen 20 % von 10 € = 2 €. Das gilt bei jedem Preis, solange der Gutschein voll angerechnet wird.' },
    { id: 'a2a-kalenderwuerfel', fam: 'kalenderwuerfel', cat: 'Logik', type: 'number',
      q: 'Ein Tischkalender zeigt mit zwei Würfeln jeden Tag von 01 bis 31. Auf jeder der zwölf Seiten steht eine Ziffer, die 6 kann umgedreht auch als 9 dienen. Wie viele Ziffern kommen auf beiden Würfeln vor – auf dem einen und auch auf dem anderen?',
      a: 3, r: [3, 3, 1, 2, 0],
      ex: 'Stünde die 0 nur auf einem Würfel, bräuchte der andere für 01 bis 09 die Ziffern 1 bis 8 (die 9 ist die umgedrehte 6) – 8 Ziffern auf nur 6 Seiten. Also hat jeder Würfel eine 0 und wegen 11 und 22 auch je eine 1 und eine 2; die übrigen 6 Seiten reichen genau für 3, 4, 5, 6, 7 und 8 – doppelt stehen nur 0, 1 und 2.' },
  ]);
})();

// ---- alltag2b.js ----
(function () {
  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'a2b-huhn-waage', fam: 'gewicht-bein-hochziehen', cat: 'Logik', type: 'number',
      q: 'Ein Huhn steht mit beiden Beinen auf einer Waage, sie zeigt 2 kg. Dann zieht es ein Bein hoch und steht nur noch auf dem anderen. Wie viele Kilogramm zeigt die Waage jetzt?',
      a: 2, r: [1, 0, 1, 0, 0],
      ex: 'Das Huhn wird nicht leichter, nur weil es auf einem Bein steht. Die Waage zeigt weiter 2 kg.' },
    { id: 'a2b-zug-rueckwaerts', fam: 'sitz-gegen-fahrtrichtung', cat: 'Logik', type: 'text',
      q: 'Du sitzt in einem Zug, der genau nach Westen fährt. Dein Platz ist entgegen der Fahrtrichtung, und du schaust geradeaus. In welche Himmelsrichtung schaust du?',
      a: 'OSTEN', accept: ['OST', 'OSTWÄRTS'], r: [1, 1, 0, 0, 0],
      ex: 'Wer entgegen der Fahrtrichtung sitzt, schaut nach hinten – also genau entgegengesetzt zu Westen: nach Osten.' },
    { id: 'a2b-flasche', fam: 'comb', cat: 'Logik', type: 'text',
      q: 'Was hat einen Hals, aber keinen Kopf – und oft steckt ein Korken darin?',
      a: 'FLASCHE', accept: ['FLASCHEN', 'KARAFFE'], contains: ['FLASCHE'], r: [1, 1, 0, 0, 0],
      ex: 'Die Flasche: Ihr schmaler oberer Teil heißt Flaschenhals, darin steckt oft ein Korken – einen Kopf wie ein Lebewesen hat sie nicht.' },
    { id: 'a2b-rechte-hand', fam: 'eigene-hand-dreht-mit', cat: 'Logik', type: 'choice',
      q: 'Du hebst deine rechte Hand. Dann drehst du dich um, sodass du in die Gegenrichtung schaust. Welche Hand hältst du jetzt hoch?',
      opts: ['Die rechte', 'Die linke', 'Je nach Blickrichtung'], a: 0, noShuffle: true, r: [0, 1, 1, 0, 0],
      ex: 'Deine Hände drehen sich mit dir mit. Die erhobene Hand bleibt deine rechte – egal, wohin du schaust.' },
    { id: 'a2b-milch', fam: 'milchfarbe-fell', cat: 'Logik', type: 'choice',
      q: 'Auf einer Weide stehen drei schwarze und zwei braune Kühe. Welche Farbe hat die Milch der schwarzen Kühe?',
      opts: ['Weiß', 'Schwarz', 'Grau', 'Braun'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Kuhmilch ist immer weiß – ganz egal, welche Farbe das Fell der Kuh hat.' },
    { id: 'a2b-parkbank', fam: 'einschlafen-bleibt-sitzen', cat: 'Logik', type: 'number',
      q: 'Auf einer Parkbank sitzen fünf Leute. Zwei von ihnen schlafen ein. Wie viele Leute sitzen jetzt auf der Bank?',
      a: 5, r: [1, 0, 1, 0, 0],
      ex: 'Wer einschläft, sitzt trotzdem weiter auf der Bank. Es sind immer noch fünf Leute.' },

    // ---------- mittel ----------
    { id: 'a2b-weihnachten-sommer', fam: 'weihnachten-suedhalbkugel', cat: 'Logik', type: 'choice',
      q: 'In Australien ist im Dezember Sommer und im Juni Winter. In welchem Monat feiern die meisten Menschen dort Weihnachten?',
      opts: ['Im Dezember', 'Im Juni', 'Im Juli', 'Im Januar'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Weihnachten hängt am Datum, nicht an der Jahreszeit: Auch in Australien feiert man am 24./25. Dezember – eben im Sommer.' },
    { id: 'a2b-monat-28', fam: 'jeder-monat-hat-28', cat: 'Logik', type: 'number',
      q: 'Wie viele Monate eines Jahres haben einen 28. Tag?',
      a: 12, r: [1, 1, 2, 0, 0],
      ex: 'Jeder Monat hat mindestens 28 Tage, also gibt es in allen 12 Monaten einen 28. Der Februar hört nur meistens genau dort auf.' },
    { id: 'a2b-streichholz', fam: 'streichholz-zuerst', cat: 'Logik', type: 'text',
      q: 'Du hast nur ein einziges Streichholz und kommst in eine kalte, dunkle Hütte. Dort stehen eine Kerze, eine Öllampe und ein Kaminofen. Was zündest du zuerst an?',
      a: 'STREICHHOLZ', accept: ['ZÜNDHOLZ'], contains: ['STREICHHOLZ', 'ZÜNDHOLZ'], r: [1, 2, 1, 0, 0],
      ex: 'Bevor du Kerze, Lampe oder Ofen anzünden kannst, musst du zuerst das Streichholz anzünden.' },
    { id: 'a2b-glatze', fam: 'glatze-regen', cat: 'Logik', type: 'text',
      q: 'Herr Kern läuft ohne Schirm, Hut oder Kapuze durch einen heftigen Regenguss. Seine Kleidung wird klatschnass, aber kein einziges Haar auf seinem Kopf. Warum? (Ein Wort)',
      a: 'GLATZE', accept: ['GLATZKOPF', 'KAHLKOPF', 'KAHL', 'HAARLOS', 'KEINEHAARE'], contains: ['GLATZ', 'KAHL', 'HAARLOS', 'KEINEHAARE'], r: [1, 2, 1, 0, 0],
      ex: 'Herr Kern hat eine Glatze: Auf seinem Kopf gibt es gar kein Haar, das nass werden könnte.' },
    { id: 'a2b-stadionrunde', fam: 'runde-zurueck-am-start', cat: 'Logik', type: 'number',
      q: 'Eine Läuferin startet an der Startlinie einer 400-m-Bahn und läuft genau eine Runde. Wie viele Meter ist sie danach von ihrem Startpunkt entfernt?',
      a: 0, r: [1, 2, 2, 0, 0],
      ex: 'Nach genau einer Runde steht sie wieder an ihrem Startpunkt. Gelaufen ist sie 400 m, entfernt ist sie 0 m.' },
    { id: 'a2b-letzten-ueberholen', fam: 'race', cat: 'Logik', type: 'choice',
      q: 'Bei einem Lauf quer durch die Stadt (ohne Runden) überholst du die Person, die gerade auf dem letzten Platz liegt. Auf welchem Platz bist du danach?',
      opts: ['Das geht gar nicht', 'Auf dem vorletzten', 'Auf dem letzten', 'Kommt auf die Teilnehmerzahl an'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Hinter der Person auf dem letzten Platz ist niemand. Du kannst also gar nicht von hinten kommen und sie überholen.' },
    { id: 'a2b-everest', fam: 'vermessen-aendert-nichts', cat: 'Logik', type: 'choice',
      q: 'Welcher Berg war der höchste der Erde, bevor man den Mount Everest vermessen und als höchsten Berg erkannt hatte?',
      opts: ['Der Mount Everest', 'Der K2', 'Der Mont Blanc', 'Der Kilimandscharo'], a: 0, r: [1, 2, 2, 0, 0],
      ex: 'Ein Berg wird nicht höher, nur weil man ihn vermessen hat. Der Mount Everest war schon vorher der höchste – man wusste es nur noch nicht.' },

    // ---------- schwer ----------
    { id: 'a2b-treffpunkt', fam: 'treffpunkt-gleich-weit', cat: 'Logik', type: 'choice',
      q: 'Lea radelt mit 25 km/h von Bonn nach Köln. Zur selben Zeit geht Tom auf demselben Weg mit 5 km/h von Köln nach Bonn. Wer von beiden ist näher an Köln, wenn sie sich treffen?',
      opts: ['Beide sind gleich weit entfernt', 'Lea', 'Tom', 'Kommt auf die Strecke an'], a: 0, r: [1, 2, 3, 0, 0],
      ex: 'Wenn sie sich treffen, stehen beide an derselben Stelle – also gleich weit von Köln entfernt. Das Tempo bestimmt nur, wo diese Stelle liegt.' },
    { id: 'a2b-keine-zwillinge', fam: 'keine-zwillinge', cat: 'Logik', type: 'text',
      q: 'Paula und Pia wurden von derselben Mutter am selben Tag geboren, nur wenige Minuten nacheinander. Trotzdem sind die beiden keine Zwillinge. Wie ist das möglich? (Ein Wort)',
      a: 'DRILLINGE', accept: ['DRILLING', 'VIERLINGE', 'MEHRLINGE'], contains: ['DRILLING', 'VIERLING', 'FÜNFLING', 'MEHRLING'], r: [1, 3, 2, 0, 0],
      ex: 'Sie sind zwei von Drillingen (oder sogar Vierlingen): Bei drei Kindern aus einer Geburt spricht man nicht mehr von Zwillingen.' },
    { id: 'a2b-kaese-wiegen', fam: 'was-wiegt-sie', cat: 'Logik', type: 'text',
      q: 'Frau Berg verkauft auf dem Wochenmarkt Käse. Sie ist 1,68 m groß, 45 Jahre alt und trägt Schuhgröße 39. Was wiegt sie?',
      a: 'KÄSE', contains: ['KÄSE'], r: [1, 3, 2, 0, 0],
      ex: '„Was wiegt sie?“ kann man zweifach verstehen. Wie schwer sie selbst ist, lässt sich aus Größe, Alter und Schuhgröße gar nicht bestimmen. Gemeint ist, was sie an ihrem Stand auf die Waage legt: Käse.' },
    { id: 'a2b-wanderin', fam: 'auf-und-ab-treffpunkt', cat: 'Logik', type: 'number',
      q: 'Eine Wanderin steigt an einem Tag von 8 bis 16 Uhr auf einen Berg, am nächsten Tag von 8 bis 12 Uhr denselben Weg hinab – Tempo und Pausen beliebig. Wie viele Stellen des Weges gibt es mindestens, an denen sie an beiden Tagen zur selben Uhrzeit ist?',
      a: 1, r: [2, 3, 2, 0, 0],
      ex: 'Stell dir beide Tage gleichzeitig vor: Eine Wanderin geht hinauf, eine kommt herunter. Auf demselben Weg treffen sie sich irgendwo – an dieser Stelle ist sie an beiden Tagen zur selben Uhrzeit. Mehr als eine solche Stelle ist nicht garantiert.' },
    { id: 'a2b-mitternacht-72', fam: 'mitternacht-72-stunden', cat: 'Logik', type: 'number',
      q: 'In Hamburg ist es genau Mitternacht, und es regnet. Ab dem kommenden Morgen ist eine Woche lang wolkenloser Himmel vorhergesagt – und das trifft auch ein. Wie viel Prozent beträgt die Chance, dass genau 72 Stunden nach jetzt in Hamburg die Sonne scheint?',
      a: 0, r: [2, 2, 3, 0, 0],
      ex: '72 Stunden später ist es in Hamburg wieder mitten in der Nacht (auch bei einer Zeitumstellung höchstens eine Stunde daneben) – und nachts scheint dort keine Sonne, auch bei wolkenlosem Himmel nicht.' },

    // ---------- sehr schwer ----------
    { id: 'a2b-strickleiter', fam: 'boot-steigt-mit-flut', cat: 'Logik', type: 'number',
      q: 'Ein Boot schwimmt im Hafen. An seiner Seite hängt eine Strickleiter, deren unterste 3 Sprossen unter Wasser sind. Die Sprossen liegen 25 cm auseinander. Bei Flut steigt das Wasser um 1 m. Wie viele Sprossen sind dann unter Wasser?',
      a: 3, r: [2, 3, 3, 1, 0],
      ex: 'Das Boot schwimmt und hebt sich mit dem Wasser – die Leiter steigt mit. Es bleiben 3 Sprossen unter Wasser, nicht 3 + 4 = 7.' },
    { id: 'a2b-hut-im-fluss', fam: 'hut-im-fluss', cat: 'Logik', type: 'number',
      q: 'Ein Ruderer fährt flussaufwärts. Unbemerkt fällt sein Hut ins Wasser und treibt mit der Strömung davon. 10 Minuten später bemerkt er es, wendet sofort und rudert gleich kräftig flussabwärts. Nach wie vielen Minuten erreicht er den Hut?',
      a: 10, r: [2, 3, 2, 1, 0],
      ex: 'Die Strömung trägt Boot und Hut gleich mit. Vom Wasser aus gesehen liegt der Hut still, und das Boot entfernt sich 10 Minuten lang und kommt gleich schnell zurück – also wieder 10 Minuten.' },
    { id: 'a2b-muenze-v-chr', fam: 'v-chr-aufschrift', cat: 'Logik', type: 'number',
      q: 'Ein Händler bietet eine Münze an, auf der „37 v. Chr.“ eingeprägt ist – angeblich wurde sie genau in diesem Jahr geprägt. Wie viele echte Münzen, die im Jahr 37 vor Christus mit genau dieser Aufschrift geprägt wurden, kann es höchstens geben?',
      a: 0, r: [2, 3, 2, 0, 1],
      ex: 'Im Jahr 37 vor Christus konnte niemand wissen, dass man später ab Christi Geburt zählen würde. Eine Münze mit „v. Chr.“ kann damals nicht geprägt worden sein – es gibt also keine einzige echte.' },
    { id: 'a2b-busfahrer', fam: 'busfahrer-zaehlt-mit', cat: 'Logik', type: 'number',
      q: 'Du fährst einen Bus, der ohne Fahrgäste losfährt. Erste Haltestelle: 9 steigen ein. Zweite: 4 aus, 6 ein. Dritte: 7 aus, 2 ein. Vierte: 3 aus, 5 ein. Wie viele Menschen sind jetzt im Bus?',
      a: 9, r: [2, 2, 3, 2, 0],
      ex: 'Es sind 9 − 4 + 6 − 7 + 2 − 3 + 5 = 8 Fahrgäste – und dazu du selbst als Fahrer. Im Bus sind also 9 Menschen.' },
    { id: 'a2b-haus-nordpol', fam: 'haus-am-nordpol', cat: 'Logik', type: 'text',
      q: 'Jemand baut ein Haus mit vier Wänden und in jeder Wand ein Fenster – alle vier Fenster zeigen nach Süden. Da läuft ein Bär am Haus vorbei. Welche Farbe hat sein Fell?',
      a: 'WEISS', accept: ['WEIß', 'FARBLOS', 'TRANSPARENT'], contains: ['WEISS'], r: [2, 3, 2, 0, 1],
      ex: 'Nur am Nordpol zeigt jede Richtung nach Süden. Ein Bär so weit im Norden kann nur ein Eisbär sein – sein Fell sieht weiß aus (die einzelnen Haare sind eigentlich farblos).' },
    { id: 'a2b-seil-masten', fam: 'seil-durchhang', cat: 'Logik', type: 'number',
      q: 'Ein 20 m langes Seil ist an den Spitzen zweier 15 m hoher Masten befestigt. Sein tiefster Punkt hängt 5 m über dem Boden. Wie viele Meter stehen die beiden Masten auseinander?',
      a: 0, r: [2, 3, 2, 1, 0],
      ex: 'Das Seil hängt 10 m durch: 10 m hinunter und 10 m wieder hinauf verbrauchen schon alle 20 m – das geht nur senkrecht. Die Masten (als dünne Stangen gedacht) stehen also direkt aneinander, 0 m auseinander.' },
  ]);
})();

// ---- bilder.js ----
// Bilderrätsel (Kategorie „Bilder“) – alle Grafiken werden hier als SVG erzeugt.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const ln = (x1, y1, x2, y2, extra = '') => `<line class="ln" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra ? ' ' + extra : ''}/>`;
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const lnPoly = (arr) => `<polygon class="ln" points="${pts(arr)}"/>`;
  const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const ABCD = (xs, y) => xs.map((x, i) => tx(x, y, 'ABCD'[i], 16)).join('');

  // Sieben-Segment-Ziffer (Segmente a–g), leuchtend in Gold, aus dunkel angedeutet
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function segDigit(x, y, w, h, d, { off = true, color = GOLD, sw = 6 } = {}) {
    const g = 4, hh = h / 2;
    const S = {
      a: [x + g, y, x + w - g, y], b: [x + w, y + g, x + w, y + hh - g], c: [x + w, y + hh + g, x + w, y + h - g],
      d: [x + g, y + h, x + w - g, y + h], e: [x, y + hh + g, x, y + h - g], f: [x, y + g, x, y + hh - g], g: [x + g, y + hh, x + w - g, y + hh],
    };
    let s = '';
    for (const k of 'abcdefg') {
      const on = SEG[d].includes(k);
      if (!on && !off) continue;
      const [x1, y1, x2, y2] = S[k];
      s += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${on ? color : 'rgba(255,255,255,.08)'}" stroke-width="${sw}" stroke-linecap="round"/>`;
    }
    return s;
  }

  // Streichholz
  function stick(x1, y1, x2, y2) {
    return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#f4d58d" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="${f1(x2)}" cy="${f1(y2)}" r="4.2" fill="#ef4444"/>`;
  }
  // Streichholz-Ziffer (Segmente als Hölzer)
  function stickDigit(x, y, w, h, d) {
    const g = 5, hh = h / 2;
    const S = {
      a: [x + g, y, x + w - g, y], b: [x + w, y + g, x + w, y + hh - g], c: [x + w, y + hh + g, x + w, y + h - g],
      d: [x + g, y + h, x + w - g, y + h], e: [x, y + hh + g, x, y + h - g], f: [x, y + g, x, y + hh - g], g: [x + g, y + hh, x + w - g, y + hh],
    };
    return [...SEG[d]].map(k => stick(...S[k])).join('');
  }

  // Isometrische Würfel: Betrachter schaut von (+x,+y,+z)
  function isoCubes(list, { ox = 150, oy = 60, c = 26, top = '#a5f3fc', left = '#22d3ee', right = '#0e7490', stroke = '#0a0d24' } = {}) {
    const a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    const P = (x, y, z) => [ox + (x - y) * a, oy + (x + y) * b - z * c];
    const sorted = [...list].sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]) || p[2] - q[2]);
    let s = '';
    for (const cube of sorted) {
      const [x, y, z, col] = cube;
      const T = col && col.top || top, L = col && col.left || left, R = col && col.right || right;
      s += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${T}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"`);
      s += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], `fill="${R}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"`);
      s += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${L}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"`);
    }
    return { s, P };
  }

  // Ein einzelner Würfel mit Zahlen auf oben / links / rechts
  function isoNumberCube(ox, oy, c, t, l, r) {
    const { s, P } = isoCubes([[0, 0, 0]], { ox, oy, c, top: '#ede9fe', left: '#c4b5fd', right: '#a78bfa' });
    const mid = (arr) => [arr.reduce((u, p) => u + p[0], 0) / arr.length, arr.reduce((u, p) => u + p[1], 0) / arr.length];
    const T = mid([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]);
    const R = mid([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)]);
    const L = mid([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)]);
    const num = ([x, y], n) => `<text x="${f1(x)}" y="${f1(y + 7)}" text-anchor="middle" font-size="20" font-weight="800" fill="${DARK}">${n}</text>`;
    return s + num(T, t) + num(L, l) + num(R, r);
  }

  // Würfelaugen auf einem Quadrat
  function pips(x, y, size, n, fill = DARK) {
    const q = size / 4, cx = x + size / 2, cy = y + size / 2;
    const P = { tl: [x + q, y + q], tr: [x + 3 * q, y + q], ml: [x + q, cy], mr: [x + 3 * q, cy], bl: [x + q, y + 3 * q], br: [x + 3 * q, y + 3 * q], c: [cx, cy] };
    const L = { 1: ['c'], 2: ['tr', 'bl'], 3: ['tr', 'c', 'bl'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] }[n];
    return L.map(k => `<circle cx="${f1(P[k][0])}" cy="${f1(P[k][1])}" r="${f1(size / 11)}" fill="${fill}"/>`).join('');
  }

  // Balkenwaage mit Gegenständen links und rechts
  function balance(cx, cy, left, right, w = 110) {
    const item = (kind, x, y) => kind === 'T'
      ? poly([[x, y - 18], [x + 10, y], [x - 10, y]], `fill="${GOLD}"`)
      : kind === 'Q' ? `<rect x="${x - 9}" y="${y - 18}" width="18" height="18" fill="${PINK}"/>`
        : `<circle cx="${x}" cy="${y - 9}" r="9" fill="${CYAN}"/>`;
    const drop = 64, half = 44;
    let s = ln(cx, cy, cx, cy + drop + 14) + ln(cx - 22, cy + drop + 14, cx + 22, cy + drop + 14) + ln(cx - w / 2, cy, cx + w / 2, cy);
    s += `<circle cx="${cx}" cy="${cy}" r="4" class="accent"/>`;
    for (const [side, items] of [[-1, left], [1, right]]) {
      const px = cx + side * w / 2;
      s += `<path d="M ${px - half} ${cy + drop} L ${px} ${cy} L ${px + half} ${cy + drop}" fill="none" stroke="#b9bde8" stroke-width="1.5"/>`;
      s += ln(px - half, cy + drop, px + half, cy + drop);
      const n = items.length, gap = 21;
      items.forEach((k, i) => { s += item(k, px + (i - (n - 1) / 2) * gap, cy + drop - 2); });
    }
    return s;
  }

  // Analoguhr in klein
  function miniClock(cx, cy, r, h, m, { minute = true, numbers = false } = {}) {
    let s = `<circle class="ln face" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, r1 = i % 3 ? r * 0.86 : r * 0.76;
      s += `<line class="ln" x1="${f1(cx + r1 * Math.sin(a))}" y1="${f1(cy - r1 * Math.cos(a))}" x2="${f1(cx + r * 0.97 * Math.sin(a))}" y2="${f1(cy - r * 0.97 * Math.cos(a))}" stroke-width="2"/>`;
      if (numbers) s += tx(cx + r * 0.6 * Math.sin(a), cy - r * 0.6 * Math.cos(a) + 5, i === 0 ? 12 : i, r * 0.17);
    }
    const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    s += `<line class="hand" x1="${cx}" y1="${cy}" x2="${f1(cx + r * 0.5 * Math.sin(ha))}" y2="${f1(cy - r * 0.5 * Math.cos(ha))}" stroke-width="${f1(r / 9)}"/>`;
    if (minute) s += `<line class="hand" x1="${cx}" y1="${cy}" x2="${f1(cx + r * 0.78 * Math.sin(ma))}" y2="${f1(cy - r * 0.78 * Math.cos(ma))}" stroke-width="${f1(r / 16)}"/>`;
    s += `<circle class="accent" cx="${cx}" cy="${cy}" r="${f1(r / 14)}"/>`;
    return s;
  }

  const arrowDefs = `<defs><marker id="bah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>`;
  const arrow = (d) => `<path d="${d}" fill="none" stroke="${GOLD}" stroke-width="3.5" marker-end="url(#bah)"/>`;

  // ---------- Grafiken ----------

  // E: pinke Kreise zählen
  function svgPinkCircles() {
    const items = [
      ['c', PINK], ['q', CYAN], ['c', CYAN], ['t', PINK], ['c', PINK], ['q', PINK],
      ['t', GOLD], ['c', PINK], ['c', GOLD], ['q', PINK], ['c', CYAN], ['t', CYAN],
      ['c', PINK], ['q', GOLD],
    ];
    let s = '';
    items.forEach(([k, col], i) => {
      const x = 28 + (i % 7) * 40, y = 40 + Math.floor(i / 7) * 60 + (i % 2) * 10;
      if (k === 'c') s += `<circle cx="${x}" cy="${y}" r="14" fill="${col}"/>`;
      else if (k === 'q') s += `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" fill="${col}"/>`;
      else s += poly([[x, y - 15], [x + 15, y + 12], [x - 15, y + 12]], `fill="${col}"`);
    });
    return svg('0 0 300 140', s);
  }

  // E: Ecken aller Formen zusammen
  function svgCornerSum() {
    let s = '';
    s += poly(ngon(45, 70, 34, 3), `fill="${PINK}"`);
    s += `<rect x="92" y="42" width="56" height="56" fill="${CYAN}"/>`;
    s += poly(ngon(198, 72, 34, 5), `fill="${GOLD}"`);
    s += `<circle cx="268" cy="72" r="26" fill="${VIOLET}"/>`;
    return svg('0 0 300 130', s);
  }


  // E: Spiegelbild einer Fahne
  function svgMirrorFlag() {
    const flag = (x, y, t) => `<g transform="translate(${x},${y}) ${t}"><line x1="0" y1="-24" x2="0" y2="24" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>` +
      `<polygon points="0,-24 26,-14 0,-4" fill="${PINK}"/></g>`;
    let s = flag(120, 44, '') + `<line x1="170" y1="12" x2="170" y2="78" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    const opts = ['rotate(180)', '', 'scale(-1,1)', 'scale(1,-1)'];
    opts.forEach((t, i) => { s += flag(45 + i * 70, 134, t) + tx(45 + i * 70, 186, 'ABCD'[i]); });
    return svg('0 0 290 196', s);
  }

  // E: einfache Waage
  function svgBalance1() {
    return svg('0 0 260 110', balance(130, 14, ['T'], ['K', 'K'], 160));
  }

  // E: Würfelaugen addieren
  function svgDiceSum() {
    let s = '';
    [3, 5, 6].forEach((n, i) => {
      const x = 22 + i * 92;
      s += `<rect x="${x}" y="22" width="74" height="74" rx="12" fill="#f8f7ff" stroke="#c7c3f5" stroke-width="2"/>`;
      s += pips(x, 22, 74, n);
    });
    return svg('0 0 300 118', s);
  }

  // E: Kreis in Achtel, 2 gefärbt
  function svgPie() {
    const cx = 100, cy = 95, r = 80;
    let s = '';
    for (let i = 0; i < 8; i++) {
      const a1 = (i * 45 - 90) * Math.PI / 180, a2 = ((i + 1) * 45 - 90) * Math.PI / 180;
      const fill = (i === 1 || i === 4) ? GOLD : 'rgba(255,255,255,.05)';
      s += `<path d="M ${cx} ${cy} L ${f1(cx + r * Math.cos(a1))} ${f1(cy + r * Math.sin(a1))} A ${r} ${r} 0 0 1 ${f1(cx + r * Math.cos(a2))} ${f1(cy + r * Math.sin(a2))} Z" fill="${fill}" stroke="${WHITE}" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    return svg('0 0 200 190', s);
  }

  // E: Pfeilfolge
  function svgArrowTurn() {
    let s = '';
    const rots = [0, 90, 180, null];
    rots.forEach((r, i) => {
      const x = 12 + i * 70;
      s += `<rect class="cell" x="${x}" y="14" width="58" height="58" rx="8"/>`;
      if (r === null) s += tx(x + 29, 54, '?', 30);
      else s += `<g transform="translate(${x + 29},43) rotate(${r})"><path d="M -18 0 H 10" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><polygon points="20,0 6,-11 6,11" fill="${GOLD}"/></g>`;
    });
    return svg('0 0 292 86', s);
  }

  // E: Streichhölzer, drei Quadrate in einer Reihe
  function svgStickRow() {
    let s = '';
    const x0 = 30, y0 = 30, L = 70;
    for (let i = 0; i < 3; i++) {
      s += stick(x0 + i * L + 6, y0, x0 + (i + 1) * L - 6, y0);
      s += stick(x0 + i * L + 6, y0 + L, x0 + (i + 1) * L - 6, y0 + L);
    }
    for (let i = 0; i <= 3; i++) s += stick(x0 + i * L, y0 + L - 6, x0 + i * L, y0 + 6);
    return svg('0 0 270 130', s);
  }

  // E: Farbfolge
  function svgColorSeq() {
    const cols = [PINK, CYAN, CYAN, GOLD, PINK, CYAN, CYAN, GOLD, PINK];
    let s = cols.map((c, i) => `<circle cx="${18 + i * 29}" cy="30" r="11" fill="${c}"/>`).join('');
    s += tx(18 + 9 * 29, 38, '?', 24);
    return svg('0 0 300 60', s);
  }

  // E: Puzzleteil
  function svgPuzzle() {
    // Platte mit Aussparung (Stufe) – Aussparung: Breite 3, Höhe 2, mit Treppe
    const u = 16;
    const plate = [[0, 0], [10, 0], [10, 6], [7, 6], [7, 4], [5, 4], [5, 2], [3, 2], [3, 6], [0, 6]];
    // Aussparung = Fläche zwischen x 3..7, y 2..6 minus Stufe: Zellen (3..5,2..6) und (5..7,4..6)
    const piece = [[0, 0], [2, 0], [2, 2], [4, 2], [4, 4], [0, 4]];          // passt
    const wrong1 = [[0, 2], [2, 2], [2, 0], [4, 0], [4, 4], [0, 4]];          // spiegelverkehrt
    const wrong2 = [[0, 0], [2, 0], [2, 1], [4, 1], [4, 4], [0, 4]];          // Stufe zu flach
    const wrong3 = [[0, 0], [3, 0], [3, 2], [4, 2], [4, 4], [0, 4]];          // Stufe zu breit
    const P = (arr, ox, oy, k = u) => arr.map(([x, y]) => [ox + x * k, oy + y * k]);
    let s = poly(P(plate, 72, 8), `fill="${VIOLET}" stroke="${WHITE}" stroke-width="2"`);
    const opts = [wrong1, wrong3, piece, wrong2];
    opts.forEach((o, i) => {
      const ox = 8 + i * 76, oy = 118;
      s += poly(P(o, ox, oy), `fill="${GOLD}" stroke="${WHITE}" stroke-width="2"`);
      s += tx(ox + 32, oy + 86, 'ABCD'[i]);
    });
    return svg('0 0 310 214', s);
  }

  // E: Felder im 4×4-Raster
  function svgFillGrid() {
    const on = ['0,0', '0,2', '1,1', '1,2', '1,3', '2,0', '2,3', '3,1', '3,2'];
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = 30 + c * 36, y = 12 + r * 36;
      s += `<rect x="${x}" y="${y}" width="36" height="36" fill="${on.includes(r + ',' + c) ? PINK : 'none'}" stroke="${WHITE}" stroke-width="2.5"/>`;
    }
    return svg('0 0 204 172', s);
  }

  // M: drei Kreise
  function svgVenn() {
    const C = [[110, 82], [170, 82], [140, 134]];
    return svg('0 0 280 200', C.map(([x, y]) => `<circle class="ln" cx="${x}" cy="${y}" r="56"/>`).join(''));
  }

  // M: vier Schnitte durch eine Pizza
  // Endpunkte liegen auf dem Kreis (Mittelpunkt 100/100, Radius 84); alle Kreuzungen innen, gut getrennt
  const chordSegs = () => [[137.3, 24.8, 74.7, 180.1], [108.2, 16.4, 161.8, 156.9], [31.1, 148.1, 172.6, 57.7], [181.2, 121.5, 19, 122.4]];
  function svgPizza() {
    let s = `<circle cx="100" cy="100" r="84" fill="rgba(255,201,64,.14)" stroke="${GOLD}" stroke-width="3"/>`;
    for (const [x1, y1, x2, y2] of chordSegs()) s += ln(x1, y1, x2, y2);
    return svg('0 0 200 200', s);
  }

  // M: drei Ansichten desselben Würfels
  function svgCubeViews() {
    return svg('0 12 300 104', isoNumberCube(52, 66, 42, 1, 2, 3) + isoNumberCube(150, 66, 42, 1, 5, 6) + isoNumberCube(248, 66, 42, 2, 6, 4));
  }

  // M: Würfelnetz „Treppe“
  function svgStairNet() {
    const cells = [[0, 0, 3], [1, 0, 6], [1, 1, 1], [2, 1, 5], [2, 2, 2], [3, 2, 4]];
    const c = 44, x0 = 14, y0 = 10;
    let s = '';
    for (const [col, row, n] of cells) {
      const x = x0 + col * c, y = y0 + row * c;
      s += `<rect class="cell" x="${x}" y="${y}" width="${c}" height="${c}"/>` + tx(x + c / 2, y + c / 2 + 8, n, 22);
    }
    return svg('0 0 204 152', s);
  }

  // M: zwei Waagen
  function svgBalance2() {
    return svg('0 0 280 200', balance(140, 12, ['T'], ['K', 'K', 'K'], 170) + balance(140, 108, ['Q'], ['T', 'K'], 170));
  }

  // M: Riemenscheiben, offen / gekreuzt / offen
  function svgBelts() {
    const X = [34, 98, 196, 260], y = 70, r = 22;
    let s = '';
    // Riemen zuerst (hinter den Scheiben)
    const belt = (d) => `<path d="${d}" fill="none" stroke="${PINK}" stroke-width="3"/>`;
    s += belt(`M ${X[0]} ${y - r} L ${X[1]} ${y - r} M ${X[0]} ${y + r} L ${X[1]} ${y + r}`);
    // gekreuzt: innere Tangenten
    const d = X[2] - X[1], sinA = 2 * r / d, cosA = Math.sqrt(1 - sinA * sinA);
    const t1 = [X[1] + r * sinA, y - r * cosA], t2 = [X[2] - r * sinA, y + r * cosA];
    const t3 = [X[1] + r * sinA, y + r * cosA], t4 = [X[2] - r * sinA, y - r * cosA];
    s += belt(`M ${f1(t1[0])} ${f1(t1[1])} L ${f1(t2[0])} ${f1(t2[1])} M ${f1(t3[0])} ${f1(t3[1])} L ${f1(t4[0])} ${f1(t4[1])}`);
    s += belt(`M ${X[2]} ${y - r} L ${X[3]} ${y - r} M ${X[2]} ${y + r} L ${X[3]} ${y + r}`);
    X.forEach((x, i) => {
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#c4b5fd" stroke="${PINK}" stroke-width="3"/>`;
      s += `<circle cx="${x}" cy="${y}" r="5" fill="#ede9fe"/>`;
      s += tx(x, y + r + 26, 'ABCD'[i], 16);
    });
    s += arrow(`M ${X[0] - 22} ${y - 36} A 32 32 0 0 1 ${X[0] + 22} ${y - 36}`);
    return svg('0 0 296 130', arrowDefs + s);
  }

  // M: Uhr nur mit Stundenzeiger
  function svgHourOnly() {
    return svg('0 0 200 200', miniClock(100, 100, 86, 2, 30, { minute: false, numbers: true }));
  }

  // M: Uhrenfolge
  function svgClockSeq() {
    let s = '';
    [[1, 0], [2, 15], [3, 30]].forEach(([h, m], i) => { s += miniClock(42 + i * 72, 44, 34, h, m); });
    s += tx(42 + 3 * 72, 56, '?', 34);
    return svg('0 0 300 90', s);
  }

  // M: 3×3-Matrix mit Formen und Anzahlen
  function shapeGlyph(kind, x, y, sz, col) {
    if (kind === 'K') return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(sz / 2)}" fill="${col}"/>`;
    if (kind === 'Q') return `<rect x="${f1(x - sz / 2)}" y="${f1(y - sz / 2)}" width="${sz}" height="${sz}" fill="${col}"/>`;
    return poly([[x, y - sz / 2 - 1], [x + sz / 2 + 1, y + sz / 2], [x - sz / 2 - 1, y + sz / 2]], `fill="${col}"`);
  }
  function groupCell(kind, n, x, y, w, col) {
    const sz = 14, gap = 19;
    let s = '';
    for (let i = 0; i < n; i++) s += shapeGlyph(kind, x + w / 2 + (i - (n - 1) / 2) * gap, y + w / 2, sz, col);
    return s;
  }
  function svgMatrix() {
    const M = [[['K', 1], ['Q', 2], ['D', 3]], [['Q', 3], ['D', 1], ['K', 2]], [['D', 2], ['K', 3], null]];
    const w = 64, x0 = 58, y0 = 6;
    let s = '';
    M.forEach((row, r) => row.forEach((cell, c) => {
      const x = x0 + c * w, y = y0 + r * w;
      s += `<rect class="cell" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
      s += cell ? groupCell(cell[0], cell[1], x, y, w, CYAN) : tx(x + w / 2, y + w / 2 + 11, '?', 30);
    }));
    const opts = [['Q', 2], ['D', 1], ['Q', 1], ['K', 1]];
    opts.forEach(([k, n], i) => {
      const x = 8 + i * 72, y = 208;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="6" fill="rgba(255,255,255,.05)" stroke="${VIOLET}" stroke-width="2"/>`;
      s += groupCell(k, n, x, y, w, GOLD) + tx(x + w / 2, y + w + 20, 'ABCD'[i]);
    });
    return svg('0 0 300 300', s);
  }

  // M: Punkte und Ecken
  function svgDotsSides() {
    const items = [[4, 5], [3, 4], [6, 5], [5, 6]]; // [Ecken, Punkte]
    let s = '';
    items.forEach(([n, k], i) => {
      const cx = 38 + i * 72, cy = 52;
      s += poly(ngon(cx, cy, 32, n, n === 4 ? -45 : -90), `fill="none" stroke="${CYAN}" stroke-width="3" stroke-linejoin="round"`);
      const rr = k === 1 ? 0 : n === 3 ? 7 : 10;
      for (let j = 0; j < k; j++) {
        const a = (j * 360 / k - 90) * Math.PI / 180;
        s += `<circle cx="${f1(cx + rr * Math.cos(a))}" cy="${f1(cy + (n === 3 ? 2 : 3) + rr * Math.sin(a))}" r="3.2" fill="${GOLD}"/>`;
      }
      s += tx(cx, 112, 'ABCD'[i]);
    });
    return svg('0 0 290 122', s);
  }

  // M: Kreis, Quadrat, Dreieck mit Zahlen
  function svgSets() {
    let s = '';
    s += `<circle cx="100" cy="100" r="76" fill="none" stroke="${PINK}" stroke-width="3"/>`;
    s += `<rect x="130" y="30" width="120" height="120" fill="none" stroke="${CYAN}" stroke-width="3"/>`;
    s += poly([[60, 210], [285, 210], [175, 95]], `fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"`);
    const N = [[62, 80, 2], [70, 145, 8], [150, 68, 5], [222, 62, 3], [232, 120, 1], [152, 135, 9], [195, 132, 6], [185, 188, 7]];
    s += N.map(([x, y, n]) => tx(x, y + 7, n, 20)).join('');
    return svg('0 0 300 220', s);
  }

  // M: Raster drehen
  function svgRotateGrid() {
    const base = [[0, 0], [0, 1], [1, 2], [2, 0]]; // [Zeile, Spalte]
    const cw = ([r, c]) => [c, 2 - r], ccw = ([r, c]) => [2 - c, r], half = ([r, c]) => [2 - r, 2 - c], mir = ([r, c]) => [r, 2 - c];
    const draw = (cells, x0, y0, k, col) => {
      let s = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const on = cells.some(([a, b]) => a === r && b === c);
        s += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="${on ? col : 'none'}" stroke="${WHITE}" stroke-width="2"/>`;
      }
      return s;
    };
    let s = draw(base, 96, 8, 22, PINK);
    s += arrow(`M 184 20 A 18 18 0 1 1 182 52`) + tx(222, 46, '90°', 15);
    const opts = [ccw, mir, cw, half].map(f => base.map(f));
    opts.forEach((cells, i) => { s += draw(cells, 10 + i * 72, 100, 18, CYAN) + tx(37 + i * 72, 176, 'ABCD'[i]); });
    return svg('0 0 300 186', arrowDefs + s);
  }

  // M: Farb-Sudoku
  function svgColorSudoku() {
    const C = { P: PINK, C: CYAN, G: GOLD, W: WHITE };
    const grid = ['PCGW', 'G?.C', 'CP.G', '.GC.'];
    let s = '';
    grid.forEach((row, r) => [...row].forEach((ch, c) => {
      const x = 30 + c * 36, y = 8 + r * 36;
      s += `<rect x="${x}" y="${y}" width="36" height="36" fill="none" stroke="#6b6fa8" stroke-width="2"/>`;
      if (C[ch]) s += `<circle cx="${x + 18}" cy="${y + 18}" r="12" fill="${C[ch]}"/>`;
      if (ch === '?') s += tx(x + 18, y + 27, '?', 24);
    }));
    return svg('0 0 204 160', s);
  }

  // M: fünf Geraden – Kreuzungspunkte
  function svgCrossings() {
    // fünf Geraden durch Punkte eines (unregelmäßigen) Sterns, über die Spitzen hinaus verlängert
    const angs = [-84, -10, 62, 128, 200], V = angs.map(a => [130 + 100 * Math.cos(a * Math.PI / 180), 104 + 86 * Math.sin(a * Math.PI / 180)]);
    let s = '';
    for (let i = 0; i < 5; i++) {
      const [x1, y1] = V[i], [x2, y2] = V[(i + 2) % 5], L = Math.hypot(x2 - x1, y2 - y1), e = 16 / L;
      s += ln(x1 - (x2 - x1) * e, y1 - (y2 - y1) * e, x2 + (x2 - x1) * e, y2 + (y2 - y1) * e);
    }
    return svg('0 0 260 210', s);
  }

  // M: Pfeil-Labyrinth
  function svgArrowMaze() {
    const A = { R: 0, D: 90, L: 180, U: 270 };
    const grid = ['RDLD', 'URRD', 'LUDL', 'ZLLU'];
    let s = '';
    grid.forEach((row, r) => [...row].forEach((ch, c) => {
      const x = 22 + c * 40, y = 6 + r * 40;
      s += `<rect class="cell" x="${x}" y="${y}" width="40" height="40"/>`;
      if (ch === 'Z') s += tx(x + 20, y + 28, 'Z', 22);
      else s += `<g transform="translate(${x + 20},${y + 20}) rotate(${A[ch]})"><path d="M -11 0 H 6" stroke="${WHITE}" stroke-width="3.5" stroke-linecap="round"/><polygon points="13,0 4,-7 4,7" fill="${WHITE}"/></g>`;
      if (r === 0 && c === 0) s += `<rect x="${x + 2}" y="${y + 2}" width="36" height="36" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
    }));
    return svg('0 0 204 172', s);
  }

  // M: zwei Folien übereinander
  function svgSheets() {
    const A = [0, 2, 4, 6, 8], B = [1, 4, 7];
    const sheet = (dots, x0, col) => {
      let s = `<rect x="${x0}" y="12" width="96" height="96" rx="6" fill="rgba(255,255,255,.04)" stroke="${WHITE}" stroke-width="2"/>`;
      for (let i = 1; i < 3; i++) s += `<line x1="${x0 + i * 32}" y1="12" x2="${x0 + i * 32}" y2="108" stroke="#6b6fa8" stroke-width="1.5"/><line x1="${x0}" y1="${12 + i * 32}" x2="${x0 + 96}" y2="${12 + i * 32}" stroke="#6b6fa8" stroke-width="1.5"/>`;
      for (const k of dots) s += `<circle cx="${x0 + (k % 3) * 32 + 16}" cy="${12 + Math.floor(k / 3) * 32 + 16}" r="9" fill="${col}"/>`;
      return s;
    };
    return svg('0 0 280 120', sheet(A, 18, PINK) + tx(140, 68, '+', 30) + sheet(B, 166, CYAN));
  }

  // M: wachsende Figur
  function svgGrowL() {
    let s = '';
    const fig = (n, x0, y0) => {
      let t = '';
      for (let i = 0; i < n; i++) t += `<rect x="${x0}" y="${y0 - (i + 1) * 16}" width="16" height="16" fill="${CYAN}" stroke="#0a0d24" stroke-width="1.5"/>`;
      for (let i = 1; i < n; i++) t += `<rect x="${x0 + i * 16}" y="${y0 - 16}" width="16" height="16" fill="${CYAN}" stroke="#0a0d24" stroke-width="1.5"/>`;
      return t;
    };
    s += fig(1, 22, 84) + fig(2, 70, 84) + fig(3, 140, 84) + fig(4, 222, 84);
    [1, 2, 3, 4].forEach((n, i) => { s += tx([30, 86, 164, 254][i], 108, n + '.', 14); });
    return svg('0 0 300 116', s);
  }


  // M: Welche Figur ist spiegelsymmetrisch?
  function svgSymmetry() {
    let s = '';
    const fill = `fill="${GOLD}"`;
    // A Parallelogramm
    s += poly([[18, 80], [44, 30], [80, 30], [54, 80]], fill);
    // B Herz (symmetrisch)
    s += `<path d="M 122 46 C 122 28 98 26 98 46 C 98 62 114 72 122 82 C 130 72 146 62 146 46 C 146 26 122 28 122 46 Z" ${fill}/>`;
    // C Stufe (L mit ungleichen Schenkeln)
    s += poly([[170, 30], [192, 30], [192, 60], [210, 60], [210, 82], [170, 82]], fill);
    // D Pfeil mit einseitigem Widerhaken
    s += poly([[238, 82], [238, 46], [222, 46], [248, 24], [248, 82]], fill);
    s += ABCD([49, 122, 189, 248], 108);
    return svg('0 0 290 118', s);
  }


  // H: Dreiecke im Quadrat (Diagonalen + Mittellinien)
  function svgSquareTri() {
    const a = 20, b = 180, m = 100;
    return svg('0 0 200 200', lnPoly([[a, a], [b, a], [b, b], [a, b]]) + ln(a, a, b, b) + ln(b, a, a, b) + ln(m, a, m, b) + ln(a, m, b, m));
  }


  // H: Würfelpyramide 3×3 / 2×2 / 1
  function svgCubePyramid() {
    const L = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) L.push([x, y, 0]);
    for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) L.push([x, y, 1]);
    L.push([0, 0, 2]);
    return svg('0 0 220 200', isoCubes(L, { ox: 110, oy: 100, c: 30 }).s);
  }

  // H: Wege im Gitter
  function svgPaths(W, H, blocked = null) {
    const k = 44, x0 = 30, y0 = 18;
    const X = (i) => x0 + i * k, Y = (j) => y0 + (H - j) * k; // j nach oben
        let s = '';
    for (let j = 0; j <= H; j++) for (let i = 0; i < W; i++) s += ln(X(i), Y(j), X(i + 1), Y(j));
    for (let i = 0; i <= W; i++) for (let j = 0; j < H; j++) s += ln(X(i), Y(j), X(i), Y(j + 1));
    s += `<circle cx="${X(0)}" cy="${Y(0)}" r="7" fill="${PINK}"/>` + tx(X(0) - 16, Y(0) + 20, 'A', 16);
    s += `<circle cx="${X(W)}" cy="${Y(H)}" r="7" fill="${GOLD}"/>` + tx(X(W) + 16, Y(H) - 8, 'B', 16);
    if (blocked) {
      const [bx, by] = [X(blocked[0]), Y(blocked[1])];
      s += `<circle cx="${bx}" cy="${by}" r="11" fill="#ef4444"/><path d="M ${bx - 5} ${by - 5} L ${bx + 5} ${by + 5} M ${bx + 5} ${by - 5} L ${bx - 5} ${by + 5}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
    }
    return svg(`0 0 ${x0 * 2 + W * k} ${y0 + 30 + H * k}`, s);
  }

  // H: Treppen-Umfang
  function svgStairPerimeter() {
    const u = 34, ox = 40, oy = 160;
    const P = [[0, 0], [6, 0], [6, 1.5], [4.5, 1.5], [4.5, 2.5], [3, 2.5], [3, 3.2], [1.5, 3.2], [1.5, 4], [0, 4]];
    let s = poly(P.map(([x, y]) => [ox + x * u, oy - y * u]), `fill="rgba(34,211,238,.15)" stroke="${CYAN}" stroke-width="3" stroke-linejoin="round"`);
    s += tx(ox + 3 * u, oy + 24, '6 cm', 16) + tx(ox - 22, oy - 2 * u + 6, '4 cm', 16, `transform="rotate(-90 ${ox - 22} ${oy - 2 * u})"`);
    return svg('0 0 280 196', s);
  }

  // H: Dreieck im Rechteck
  function svgHalfTri() {
    const x0 = 30, y0 = 20, w = 220, h = 130;
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${WHITE}" stroke-width="3"/>`;
    s += poly([[x0, y0 + h], [x0 + w, y0 + h], [x0 + w * 0.27, y0]], `fill="${PINK}" stroke="${PINK}" stroke-width="2" stroke-linejoin="round"`);
    return svg('0 0 280 170', s);
  }

  // H: Digitaluhr auf dem Kopf
  function svgDigital() {
    let s = `<rect x="10" y="14" width="280" height="112" rx="14" fill="#05071a" stroke="#3b3f74" stroke-width="2"/>`;
    const X = [32, 92, 172, 232];
    [1, 0, 5, 1].forEach((d, i) => { s += segDigit(X[i], 32, 38, 76, d); });
    s += `<circle cx="150" cy="56" r="4.5" fill="${GOLD}"/><circle cx="150" cy="86" r="4.5" fill="${GOLD}"/>`;
    return svg('0 0 300 140', s);
  }

  // H: Streichholz-Gleichung 5 + 7 = 2
  function svgMatchEq() {
    const w = 34, h = 70, y = 20;
    let s = stickDigit(14, y, w, h, 5);
    s += stick(70, y + h / 2, 102, y + h / 2) + stick(86, y + h / 2 + 16, 86, y + h / 2 - 16);
    s += stickDigit(120, y, w, h, 7);
    s += stick(172, y + h / 2 - 8, 204, y + h / 2 - 8) + stick(172, y + h / 2 + 8, 204, y + h / 2 + 8);
    s += stickDigit(222, y, w, h, 2);
    return svg('0 0 272 110', s);
  }

  // H: Papier zweimal falten, einmal lochen
  function svgFold() {
    const paper = `fill="rgba(243,244,255,.15)" stroke="${WHITE}" stroke-width="2.5"`;
    let s = `<rect x="14" y="20" width="80" height="80" ${paper}/>`;
    s += `<line x1="54" y1="20" x2="54" y2="100" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4"/>`;
    s += arrow('M 100 60 L 124 60');
    s += `<rect x="134" y="20" width="40" height="80" ${paper}/>`;
    s += `<line x1="134" y1="60" x2="174" y2="60" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4"/>`;
    s += arrow('M 180 60 L 204 60');
    s += `<rect x="214" y="40" width="40" height="40" ${paper}/>`;
    s += `<circle cx="230" cy="62" r="6" fill="#0a0d24" stroke="${PINK}" stroke-width="2.5"/>`;
    s += tx(54, 124, '1', 14) + tx(154, 124, '2', 14) + tx(234, 124, '3', 14);
    return svg('0 0 270 134', arrowDefs + s);
  }



  // H: Welche Figur in einem Zug?
  function svgOneStroke() {
    const k = 26;
    const fig = (ox, oy, edges) => edges.map(([a, b, c, d]) => ln(ox + a * k, oy + b * k, ox + c * k, oy + d * k)).join('');
    const sqDiag = [[0, 0, 2, 0], [2, 0, 2, 2], [2, 2, 0, 2], [0, 2, 0, 0], [0, 0, 2, 2], [2, 0, 0, 2]];
    const twoSqDiag = [[0, 0.5, 2, 0.5], [0, 1.5, 2, 1.5], [0, 0.5, 0, 1.5], [1, 0.5, 1, 1.5], [2, 0.5, 2, 1.5], [0, 0.5, 1, 1.5]];
    const sqMid = [[0, 0, 2, 0], [2, 0, 2, 2], [2, 2, 0, 2], [0, 2, 0, 0], [1, 0, 1, 2], [0, 1, 2, 1]];
    const threeSq = [[0, 0.67, 2, 0.67], [0, 1.33, 2, 1.33], [0, 0.67, 0, 1.33], [0.67, 0.67, 0.67, 1.33], [1.33, 0.67, 1.33, 1.33], [2, 0.67, 2, 1.33]];
    let s = fig(12, 12, sqDiag) + fig(84, 12, twoSqDiag) + fig(156, 12, sqMid) + fig(228, 12, threeSq);
    s += ABCD([38, 110, 182, 254], 92);
    return svg('0 0 292 102', s);
  }



  // H: Springer auf 4×4
  function svgKnight() {
    const k = 40, x0 = 20, y0 = 8;
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="${(r + c) % 2 ? 'rgba(167,139,250,.35)' : 'rgba(243,244,255,.10)'}" stroke="#6b6fa8" stroke-width="1.5"/>`;
    s += tx(x0 + k / 2, y0 + 3 * k + 29, 'S', 24) + tx(x0 + 3.5 * k, y0 + 3 * k + 29, 'Z', 24);
    for (let i = 0; i < 4; i++) s += tx(x0 + i * k + k / 2, y0 + 4 * k + 16, 'abcd'[i], 12, 'fill-opacity=".6"') + tx(x0 - 10, y0 + (3 - i) * k + k / 2 + 4, i + 1, 12, 'fill-opacity=".6"');
    return svg('0 0 200 192', s);
  }

  // H: Würfel rollt
  function svgDiceRoll() {
    const k = 40, x0 = 14, y0 = 10, W = 5, H = 3;
    let s = '';
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) s += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="none" stroke="#6b6fa8" stroke-width="1.5"/>`;
    const C = (c, r) => [x0 + c * k + k / 2, y0 + r * k + k / 2];
    // Start (0,2) → (1,2) → (2,2) → (2,1) → (3,1)
    const path = [C(0, 2), C(1, 2), C(2, 2), C(2, 1), C(3, 1)];
    s += `<polyline points="${pts(path.slice(0, -1))} ${f1(path[4][0] - 12)},${f1(path[4][1])}" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#bah)"/>`;
    // Startwürfel
    const sx = x0 + 3, sy = y0 + 2 * k + 3, w = k - 6;
    s += `<rect x="${sx}" y="${sy}" width="${w}" height="${w}" rx="5" fill="#f8f7ff"/>`;
    s += `<text x="${sx + w / 2}" y="${sy + w / 2 + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="${DARK}">1</text>`;
    return svg('0 0 228 150', arrowDefs + s);
  }

  // V: Punktgitter 4×4
  function svgDotGrid() {
    let s = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += `<circle cx="${40 + i * 40}" cy="${30 + j * 40}" r="6" fill="${GOLD}"/>`;
    return svg('0 0 200 180', s);
  }

  // V: Münze rollt um Münze
  function svgCoins() {
    let s = `<circle cx="100" cy="100" r="88" fill="none" stroke="${VIOLET}" stroke-width="2" stroke-dasharray="6 6"/>`;
    s += `<circle cx="100" cy="100" r="44" fill="#c0c4d6" stroke="#8b90a8" stroke-width="3"/>`;
    s += `<circle cx="188" cy="100" r="44" fill="${GOLD}" stroke="#c98a0b" stroke-width="3"/>`;
    s += `<path d="M 188 72 L 188 124 M 188 72 L 178 86 M 188 72 L 198 86" stroke="${DARK}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    s += arrow('M 214 156 A 100 100 0 0 1 150 196');
    return svg('0 0 250 210', arrowDefs + s);
  }

  // V: zwei Quadrate, Ecke im Mittelpunkt
  function svgOverlap() {
    let s = `<rect x="20" y="40" width="120" height="120" fill="${CYAN}" fill-opacity=".55" stroke="${CYAN}" stroke-width="2.5"/>`;
    s += `<g transform="translate(80,100) rotate(28)"><rect x="0" y="0" width="120" height="120" fill="${GOLD}" fill-opacity=".55" stroke="${GOLD}" stroke-width="2.5"/></g>`;
    s += `<circle cx="80" cy="100" r="4" fill="${WHITE}"/>`;
    return svg('0 0 230 272', s);
  }

  // V: Brett ohne zwei Ecken
  function svgDomino() {
    const k = 40, x0 = 20, y0 = 8;
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      if ((r === 0 && c === 0) || (r === 3 && c === 3)) continue;
      s += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="rgba(34,211,238,.15)" stroke="${CYAN}" stroke-width="2.5"/>`;
    }
    return svg('0 0 200 176', s);
  }

  // V: Fünfeck mit allen Diagonalen
  function svgPentagonStar() {
    const V = ngon(100, 104, 90, 5);
    let s = lnPoly(V);
    for (let i = 0; i < 5; i++) s += ln(...V[i], ...V[(i + 2) % 5]);
    return svg('0 0 200 196', s);
  }

  // V: Würfel fehlen zum 3×3×3
  function svgMissingCubes() {
    const h = [[3, 3, 2], [3, 2, 1], [2, 1, 1]];
    const L = [];
    h.forEach((row, x) => row.forEach((n, y) => { for (let z = 0; z < n; z++) L.push([x, y, z]); }));
    return svg('0 0 220 220', isoCubes(L, { ox: 110, oy: 110, c: 34 }).s);
  }

  // V: Dreiecksgitter Seitenlänge 3
  function svgTriGrid() {
    const A = [140, 16], B = [20, 224], C = [260, 224];
    const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    let s = lnPoly([A, B, C]);
    for (const t of [1 / 3, 2 / 3]) {
      s += ln(...lerp(A, B, t), ...lerp(A, C, t));        // waagrecht
      s += ln(...lerp(B, A, t), ...lerp(B, C, t));        // parallel zu AC
      s += ln(...lerp(C, A, t), ...lerp(C, B, t));        // parallel zu AB
    }
    return svg('0 0 280 240', s);
  }

  // V: 3×3-Streichholzgitter
  function svgStickGrid() {
    const L = 52, x0 = 26, y0 = 14;
    let s = '';
    for (let r = 0; r <= 3; r++) for (let c = 0; c < 3; c++) s += stick(x0 + c * L + 6, y0 + r * L, x0 + (c + 1) * L - 6, y0 + r * L);
    for (let r = 0; r < 3; r++) for (let c = 0; c <= 3; c++) s += stick(x0 + c * L, y0 + (r + 1) * L - 6, x0 + c * L, y0 + r * L + 6);
    return svg('0 0 208 184', s);
  }


  // E: Welche Figur ist in vier gleiche Teile geteilt?
  function svgEqualParts() {
    const st = `fill="rgba(34,211,238,.15)" stroke="${CYAN}" stroke-width="2.5"`;
    let s = '';
    // A: Kreis, Schnitt durch einen Punkt neben der Mitte
    s += `<circle cx="38" cy="50" r="30" ${st}/>` + ln(8, 58, 68, 58) + ln(46, 20, 46, 80);
    // B: Quadrat mit beiden Diagonalen
    s += `<rect x="84" y="20" width="60" height="60" ${st}/>` + ln(84, 20, 144, 80) + ln(144, 20, 84, 80);
    // C: Rechteck, Streifen deutlich ungleich
    s += `<rect x="160" y="26" width="56" height="48" ${st}/>` + ln(170, 26, 170, 74) + ln(180, 26, 180, 74) + ln(194, 26, 194, 74);
    // D: Dreieck, ungleich geteilt
    s += poly([[262, 20], [292, 80], [232, 80]], st) + ln(262, 20, 262, 80) + ln(247, 50, 277, 50);
    s += ABCD([38, 114, 188, 262], 104);
    return svg('0 0 300 112', s);
  }

  // M: Formenfolge (Ecken wachsen, gefüllt/leer im Wechsel)
  function svgShapeSeq() {
    const f = (n, cx, cy, r, filled) => poly(ngon(cx, cy, r, n, n === 4 ? -45 : -90), filled ? `fill="${PINK}"` : `fill="none" stroke="${PINK}" stroke-width="3" stroke-linejoin="round"`);
    let s = '';
    [[3, true], [4, false], [5, true], [6, false]].forEach(([n, fl], i) => { s += f(n, 34 + i * 62, 40, 24, fl); });
    s += tx(34 + 4 * 62, 50, '?', 30);
    const opts = [[7, false], [6, true], [7, true], [8, true]];
    opts.forEach(([n, fl], i) => {
      const cx = 42 + i * 72;
      s += `<rect x="${cx - 32}" y="88" width="64" height="64" rx="6" fill="rgba(255,255,255,.04)" stroke="${VIOLET}" stroke-width="2"/>`;
      s += f(n, cx, 120, 24, fl) + tx(cx, 176, 'ABCD'[i]);
    });
    return svg('0 0 300 186', s);
  }

  // M: Linien verfolgen
  function svgTangle() {
    const top = [40, 100, 160, 220], bot = [40, 100, 160, 220];
    const map = [2, 0, 3, 1]; // A→3, B→1, C→4, D→2
    const mids = [210, 20, 60, 120]; // so gewählt, dass alle Kreuzungen klar getrennt sind
    let s = '';
    top.forEach((x, i) => {
      const xe = bot[map[i]];
      s += `<path d="M ${x} 30 L ${x} 48 L ${mids[i]} 100 L ${xe} 152 L ${xe} 170" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += tx(x, 22, 'ABCD'[i], 16);
      s += tx(bot[i], 192, i + 1, 16);
    });
    return svg('0 0 260 200', s);
  }

  // M: Spiegeln und ergänzen
  function svgMirrorFill() {
    const k = 26, x0 = 30, y0 = 10, C = 7, R = 4;
    const on = ['0,1', '1,0', '1,2', '2,1', '0,3', '2,3'];
    let s = '';
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      s += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="${on.includes(r + ',' + c) ? CYAN : 'none'}" stroke="#6b6fa8" stroke-width="1.5"/>`;
    }
    s += `<line x1="${x0 + 3.5 * k}" y1="${y0 - 6}" x2="${x0 + 3.5 * k}" y2="${y0 + R * k + 6}" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    return svg('0 0 242 126', s);
  }

  // M: Blätter übereinander
  function svgPaperStack() {
    const rect = (x, y, w, h, col) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" stroke="#0a0d24" stroke-width="3"/>`;
    let s = '';
    s += rect(20, 16, 120, 84, VIOLET);   // ganz unten
    s += rect(96, 52, 120, 80, GOLD);
    s += rect(48, 84, 104, 70, PINK);
    s += rect(168, 20, 100, 72, CYAN);
    return svg('0 0 290 170', s);
  }

  // H: Linien-Matrix (Überlagerung, gleiche Linien verschwinden)
  function svgXorMatrix() {
    const seg = { H: [0, 0.5, 1, 0.5], V: [0.5, 0, 0.5, 1], D: [0, 0, 1, 1], E: [1, 0, 0, 1] };
    const cell = (x, y, w, set, col = WHITE, frame = 'cell') => {
      let t = frame === 'cell' ? `<rect class="cell" x="${x}" y="${y}" width="${w}" height="${w}"/>`
        : `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="6" fill="rgba(255,255,255,.04)" stroke="${VIOLET}" stroke-width="2"/>`;
      const p = 9;
      for (const k of set) { const [a, b, c, d] = seg[k]; t += `<line x1="${x + p + a * (w - 2 * p)}" y1="${y + p + b * (w - 2 * p)}" x2="${x + p + c * (w - 2 * p)}" y2="${y + p + d * (w - 2 * p)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`; }
      return t;
    };
    const M = [['HD', 'HV', 'DV'], ['EHV', 'HD', 'EVD'], ['DV', 'DEH', null]];
    const w = 58, x0 = 63, y0 = 6;
    let s = '';
    M.forEach((row, r) => row.forEach((set, c) => {
      const x = x0 + c * w, y = y0 + r * w;
      s += set === null ? `<rect class="cell" x="${x}" y="${y}" width="${w}" height="${w}"/>` + tx(x + w / 2, y + w / 2 + 11, '?', 30) : cell(x, y, w, set);
    }));
    const opts = ['DVEH', 'D', 'VEH', 'VE'];
    opts.forEach((set, i) => { const x = 14 + i * 70; s += cell(x, 196, w, set, GOLD, 'opt') + tx(x + w / 2, 274, 'ABCD'[i]); });
    return svg('0 0 296 284', s);
  }

  QUIZ_ADD([
    // ================= leicht =================
    { id: 'b-pink-kreise', fam: 'farbe-und-form-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Wie viele <b>pinke Kreise</b> siehst du?', svg: svgPinkCircles(),
      a: 4, r: [1, 0, 1, 1, 0], ex: 'Pink sind auch Quadrate und ein Dreieck – pinke Kreise gibt es genau vier.' },
    { id: 'b-ecken-summe', fam: 'ecken-summe', cat: 'Bilder', type: 'number',
      q: 'Wie viele Ecken haben alle Formen zusammen?', svg: svgCornerSum(),
      a: 12, r: [1, 0, 1, 1, 0], ex: 'Dreieck 3 + Quadrat 4 + Fünfeck 5 + Kreis 0 = 12.' },
    { id: 'b-spiegel-fahne', fam: 'spiegelbild', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Bild zeigt die Fahne so, wie sie im Spiegel (gestrichelte Linie) erscheint?', svg: svgMirrorFlag(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 0, 0, 0],
      ex: 'Ein senkrechter Spiegel vertauscht links und rechts: Der Wimpel bleibt oben, zeigt aber nach links.' },
    { id: 'b-waage-einfach', fam: 'waage', cat: 'Bilder', type: 'number',
      q: 'Die Waage ist im Gleichgewicht. Wie viele Kreise wiegen so viel wie <b>drei</b> Dreiecke?', svg: svgBalance1(),
      a: 6, r: [1, 0, 0, 1, 0], ex: 'Ein Dreieck wiegt so viel wie zwei Kreise, drei Dreiecke also wie 6 Kreise.' },
    { id: 'b-augen-summe', fam: 'augen-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Augen zeigen die drei Würfel zusammen?', svg: svgDiceSum(),
      a: 14, r: [1, 0, 0, 1, 0], ex: '3 + 5 + 6 = 14.' },
    { id: 'b-torte-prozent', fam: 'anteil-kreis', cat: 'Bilder', type: 'number',
      q: 'Wie viel Prozent der Scheibe sind gelb gefärbt?', svg: svgPie(),
      a: 25, r: [1, 0, 0, 1, 1], ex: 'Die Scheibe hat 8 gleiche Stücke, 2 davon sind gelb: 2/8 = 1/4 = 25 %.' },
    { id: 'b-pfeil-dreht', fam: 'drehfolge-pfeil', cat: 'Bilder', type: 'choice',
      q: 'Wohin zeigt der Pfeil im letzten Feld?', svg: svgArrowTurn(),
      opts: ['Nach oben', 'Nach rechts', 'Nach unten', 'Nach links'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Der Pfeil dreht sich jedes Mal um eine Vierteldrehung im Uhrzeigersinn: rechts, unten, links – dann oben.' },
    { id: 'b-hoelzer-reihe', fam: 'hoelzer-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Streichhölzer liegen hier?', svg: svgStickRow(),
      a: 10, r: [1, 0, 1, 1, 0], ex: 'Oben 3, unten 3 und 4 senkrechte Hölzer – die inneren gehören zu zwei Quadraten, liegen aber nur einmal da: 10.' },
    { id: 'b-farbfolge', fam: 'farbfolge', cat: 'Bilder', type: 'choice',
      q: 'Welche Farbe hat der nächste Kreis?', svg: svgColorSeq(),
      opts: ['Türkis', 'Pink', 'Gelb'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Das Muster pink – türkis – türkis – gelb wiederholt sich. Nach Pink kommt Türkis.' },
    { id: 'b-puzzleteil', fam: 'puzzleteil', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches gelbe Teil füllt die Lücke in der lila Platte genau aus (ohne es zu drehen)?', svg: svgPuzzle(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 1, 0, 0],
      ex: 'Die Lücke ist links doppelt so tief wie rechts, beide Hälften sind gleich breit – genau wie Teil C. A ist spiegelverkehrt, B links zu breit, D rechts zu hoch.' },
    { id: 'b-felder-fehlen', fam: 'felder-fehlen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Felder müssen noch gefärbt werden, damit das ganze Feld pink ist?', svg: svgFillGrid(),
      a: 7, r: [1, 0, 0, 1, 0], ex: 'Das Feld hat 4 × 4 = 16 Kästchen, 9 sind gefärbt: 16 − 9 = 7.' },

    { id: 'b-gleiche-teile', fam: 'gleiche-teile', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Figur ist in vier <b>gleich große</b> Teile geteilt?', svg: svgEqualParts(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 0, 1, 0, 0],
      ex: 'Die beiden Diagonalen teilen das Quadrat in vier gleiche Dreiecke. Beim Rechteck sind die Streifen unterschiedlich breit, beim Kreis liegt der Schnittpunkt neben der Mitte, und beim Dreieck sind die oberen Teile kleiner als die unteren.' },

    // ================= mittel =================
    { id: 'b-drei-kreise', fam: 'flaechen-zaehlen', cat: 'Bilder', type: 'number',
      q: 'In wie viele einzelne Flächen teilen die drei Kreise das Innere?', svg: svgVenn(),
      a: 7, r: [1, 1, 1, 1, 0], ex: 'Drei Flächen gehören nur zu einem Kreis, drei zu genau zwei Kreisen und eine in der Mitte zu allen drei: 7.' },
    { id: 'b-wuerfel-ansichten', fam: 'wuerfel-ansichten', cat: 'Bilder', type: 'number',
      q: 'Das ist dreimal derselbe Würfel. Welche Zahl liegt der 1 gegenüber?', svg: svgCubeViews(),
      a: 4, r: [2, 1, 1, 1, 0], ex: 'Neben der 1 sieht man 2, 3, 5 und 6. Übrig bleibt die 4 – sie muss gegenüber liegen.' },
    { id: 'b-netz-treppe', fam: 'wuerfelnetz-treppe', cat: 'Bilder', type: 'number',
      q: 'Das Netz wird zu einem Würfel gefaltet. Welche Zahl liegt dann der 1 gegenüber?', svg: svgStairNet(),
      a: 4, r: [2, 2, 1, 1, 0], ex: 'Bei diesem Treppennetz liegen sich Felder gegenüber, zwischen denen in der Kette genau zwei andere liegen: 3–5, 6–2 und 1–4.' },
    { id: 'b-zwei-waagen', fam: 'waage', cat: 'Bilder', type: 'number',
      q: 'Beide Waagen sind im Gleichgewicht. Wie viele Kreise wiegen ein Quadrat und ein Dreieck <b>zusammen</b>?', svg: svgBalance2(),
      a: 7, r: [2, 1, 0, 2, 0], ex: 'Dreieck = 3 Kreise, Quadrat = Dreieck + Kreis = 4 Kreise. Zusammen 7.' },
    { id: 'b-riemen', fam: 'riemen-kreuz', cat: 'Bilder', type: 'choice',
      q: 'Rad A dreht sich im Uhrzeigersinn. Wie dreht sich Rad D?', svg: svgBelts(),
      opts: ['Gegen den Uhrzeigersinn', 'Im Uhrzeigersinn', 'Gar nicht'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Ein offener Riemen behält die Richtung bei, ein gekreuzter kehrt sie um: A rechts, B rechts, C links, D links.' },
    { id: 'b-nur-stundenzeiger', fam: 'nur-stundenzeiger', cat: 'Bilder', type: 'choice',
      q: 'Bei dieser Uhr fehlt der Minutenzeiger. Wie spät ist es?', svg: svgHourOnly(),
      opts: ['Halb drei', 'Viertel nach zwei', 'Halb vier', 'Zwei Uhr'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Der Stundenzeiger steht genau zwischen 2 und 3 – die halbe Stunde ist vorbei: 2:30 Uhr, also halb drei.' },
    { id: 'b-uhrenfolge', fam: 'uhren-folge', cat: 'Bilder', type: 'choice',
      q: 'Welche Uhrzeit zeigt die nächste Uhr?', svg: svgClockSeq(),
      opts: ['4:45', '4:30', '5:45', '4:00'], a: 0, r: [2, 1, 0, 1, 0],
      ex: 'Von Uhr zu Uhr kommen 1 Stunde und 15 Minuten dazu: 1:00, 2:15, 3:30, 4:45.' },
    { id: 'b-matrix-formen', fam: 'matrix-3x3', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Feld gehört an die Stelle des Fragezeichens?', svg: svgMatrix(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 1, 1, 1, 0],
      ex: 'In jeder Zeile und Spalte kommen Kreis, Quadrat und Dreieck sowie die Anzahlen 1, 2, 3 je einmal vor. Es fehlt ein einzelnes Quadrat.' },
    { id: 'b-punkte-ecken', fam: 'punkte-ecken', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Figur passt nicht zu den anderen?', svg: svgDotsSides(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 2, 1, 1, 0],
      ex: 'Sonst gilt: ein Punkt mehr als die Figur Ecken hat (Viereck 5, Dreieck 4, Fünfeck 6). Das Sechseck hat aber nur 5 Punkte.' },
    { id: 'b-mengen-zahlen', fam: 'mengen-bild', cat: 'Bilder', type: 'number',
      q: 'Addiere alle Zahlen, die im Quadrat liegen, aber <b>weder</b> im Kreis <b>noch</b> im Dreieck.', svg: svgSets(),
      a: 4, r: [2, 1, 1, 1, 0], ex: 'Nur die 3 und die 1 liegen allein im Quadrat: 3 + 1 = 4. Die 5, 9 und 6 liegen zusätzlich im Kreis oder Dreieck.' },
    { id: 'b-raster-drehen', fam: 'drehen-raster', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das pinke Muster wird um 90° im Uhrzeigersinn gedreht. Wie sieht es dann aus?', svg: svgRotateGrid(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 1, 2, 0, 0],
      ex: 'Bei einer Vierteldrehung nach rechts wird die obere Zeile zur rechten Spalte. Nur C passt; A ist nach links gedreht, B gespiegelt, D halb gedreht.' },
    { id: 'b-farb-sudoku', fam: 'farb-sudoku', cat: 'Bilder', type: 'choice',
      q: 'In jeder Zeile und jeder Spalte kommt jede der vier Farben genau einmal vor. Welche Farbe gehört zum Fragezeichen?', svg: svgColorSudoku(),
      opts: ['Weiß', 'Pink', 'Türkis', 'Gelb'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'In der Spalte des Fragezeichens stehen schon Türkis, Pink und Gelb – es fehlt nur noch Weiß.' },
    { id: 'b-kreuzungen', fam: 'schnittpunkte', cat: 'Bilder', type: 'number',
      q: 'An wie vielen Punkten kreuzen sich die Linien?', svg: svgCrossings(),
      a: 10, r: [1, 1, 1, 2, 0], ex: '5 Kreuzungen im Inneren und 5 an den Sternspitzen – dort kreuzen sich die Linien ebenfalls: 10. (Jede Linie trifft jede andere genau einmal.)' },
    { id: 'b-pfeil-labyrinth', fam: 'pfeil-labyrinth', cat: 'Bilder', type: 'number',
      q: 'Starte im gelb umrandeten Feld und gehe immer ein Feld in Pfeilrichtung. Wie viele Schritte brauchst du bis Z?', svg: svgArrowMaze(),
      a: 9, r: [1, 0, 1, 2, 0], ex: 'Rechts, runter, rechts, rechts, runter, links, runter, links, links – 9 Schritte bis Z.' },
    { id: 'b-folien', fam: 'folien', cat: 'Bilder', type: 'number',
      q: 'Die beiden durchsichtigen Folien werden genau übereinandergelegt. Wie viele Felder bleiben dann ohne Punkt?', svg: svgSheets(),
      a: 2, r: [2, 1, 1, 1, 0], ex: 'Links sind die Ecken und die Mitte belegt, rechts die mittlere Spalte. Frei bleiben nur das linke und das rechte Feld der mittleren Zeile.' },
    { id: 'b-wachsende-figur', fam: 'wachsende-figur', cat: 'Bilder', type: 'number',
      q: 'Die Figur wächst immer weiter. Aus wie vielen Kästchen besteht die <b>10.</b> Figur?', svg: svgGrowL(),
      a: 19, r: [2, 1, 1, 1, 0], ex: 'Jede Figur hat 2 Kästchen mehr: 1, 3, 5, 7 … Die 10. hat 2 · 10 − 1 = 19.' },
    { id: 'b-symmetrisch', fam: 'symmetrie-erkennen', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Figur ist spiegelsymmetrisch?', svg: svgSymmetry(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 1, 1, 0, 0],
      ex: 'Das Herz lässt sich an der senkrechten Mittellinie spiegeln. Das Parallelogramm passt nur nach einer halben Drehung auf sich – gespiegelt nicht. Die Stufe hat ungleiche Schenkel, und Figur D hat nur auf einer Seite eine Spitze.' },

    { id: 'b-formenfolge', fam: 'formenfolge', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Figur setzt die Reihe fort?', svg: svgShapeSeq(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 1, 1, 0, 0],
      ex: 'Jede Figur hat eine Ecke mehr (3, 4, 5, 6 – also 7), und gefüllt und leer wechseln sich ab: Das Siebeneck ist gefüllt.' },
    { id: 'b-linien-verfolgen', fam: 'linien-verfolgen', cat: 'Bilder', type: 'number',
      q: 'Folge der Linie, die bei A beginnt. Bei welcher Zahl kommt sie unten an?', svg: svgTangle(),
      a: 3, r: [1, 0, 1, 2, 0], ex: 'Die Linie von A läuft erst weit nach rechts, dann zurück zur Mitte und endet bei 3 – unterwegs kreuzt sie viermal andere Linien.' },
    { id: 'b-spiegeln-ergaenzen', fam: 'spiegeln-ergaenzen', cat: 'Bilder', type: 'number',
      q: 'Das Muster wird an der gestrichelten Linie gespiegelt und ergänzt. Wie viele Kästchen sind danach insgesamt gefärbt?', svg: svgMirrorFill(),
      a: 10, r: [2, 1, 1, 1, 0], ex: 'Die 4 Kästchen links kommen rechts noch einmal dazu (8). Die 2 Kästchen auf der Spiegelachse bleiben, wo sie sind: 10.' },
    { id: 'b-blaetter-stapel', fam: 'stapel-reihenfolge', cat: 'Bilder', type: 'choice',
      q: 'Vier Blätter liegen übereinander. Welches liegt an <b>zweiter</b> Stelle von unten?', svg: svgPaperStack(),
      opts: ['Gelb', 'Lila', 'Pink', 'Türkis'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Lila wird von Gelb und Pink verdeckt – es liegt ganz unten. Gelb liegt auf Lila, wird aber selbst von Pink und Türkis verdeckt.' },

    // ================= schwer =================
    { id: 'b-dreiecke-quadrat', fam: 'dreiecke-quadrat', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgSquareTri(),
      a: 16, r: [2, 1, 2, 2, 0], ex: '8 kleine Dreiecke, 4 aus je zwei kleinen (an den Seiten) und 4 große aus je vier kleinen (halbe Quadrate): 16.' },
    { id: 'b-wuerfel-pyramide', fam: 'wuerfel-stapel', cat: 'Bilder', type: 'number',
      q: 'Der Stapel ist innen ganz gefüllt. Aus wie vielen Würfeln besteht er?', svg: svgCubePyramid(),
      a: 14, r: [2, 1, 2, 2, 0], ex: 'Unten 3 × 3 = 9, darüber 2 × 2 = 4, oben 1: 14 – auch die verdeckten Würfel tragen den Stapel.' },
    { id: 'b-wege-gitter', fam: 'wege-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Du gehst auf den Linien von A nach B, immer nur nach rechts oder nach oben. Wie viele verschiedene Wege gibt es?', svg: svgPaths(3, 2),
      a: 10, r: [2, 2, 1, 2, 0], ex: 'Jeder Weg besteht aus 3 Schritten rechts und 2 nach oben. Die 2 Hochschritte kann man auf 10 Arten unter die 5 Schritte verteilen.' },
    { id: 'b-umfang-treppe', fam: 'umfang-treppe', cat: 'Bilder', type: 'number',
      q: 'Alle Ecken der Figur sind rechte Winkel. Wie viele Zentimeter ist ihr Umfang lang?', svg: svgStairPerimeter(),
      a: 20, r: [2, 2, 1, 1, 1], ex: 'Die Stufen nach oben ergeben zusammen 4 cm, die nach links zusammen 6 cm – wie beim Rechteck: 2 · (6 + 4) = 20 cm.' },
    { id: 'b-dreieck-im-rechteck', fam: 'flaechenanteil', cat: 'Bilder', type: 'number',
      q: 'Wie viel Prozent des Rechtecks sind pink gefärbt?', svg: svgHalfTri(),
      a: 50, r: [1, 2, 2, 0, 1], ex: 'Das Dreieck hat die ganze Breite als Grundseite und die ganze Höhe – egal wo die Spitze oben sitzt, ist es halb so groß wie das Rechteck.' },
    { id: 'b-digital-kopfstand', fam: 'kopfstand-digital', cat: 'Bilder', type: 'number',
      q: 'Du stellst die Digitaluhr auf den Kopf. Welche Uhrzeit liest du dann? (Vier Ziffern ohne Doppelpunkt eingeben.)', svg: svgDigital(),
      a: 1501, r: [2, 2, 1, 1, 0], ex: 'Auf dem Kopf kehrt sich die Reihenfolge um, und 1, 5 und 0 sehen gedreht genauso aus: 15:01.' },
    { id: 'b-streichholz-gleichung', fam: 'streichholz-gleichung', cat: 'Bilder', type: 'number',
      q: 'Lege genau <b>ein</b> Streichholz um, damit die Rechnung stimmt. Welche Zahl steht dann ganz vorn?', svg: svgMatchEq(),
      a: 9, r: [2, 2, 1, 1, 0], ex: 'Das senkrechte Holz des Pluszeichens wandert an die 5 und macht daraus eine 9: 9 − 7 = 2.' },
    { id: 'b-papier-lochen', fam: 'papier-falten', cat: 'Bilder', type: 'number',
      q: 'Ein Blatt wird zweimal gefaltet und dann einmal durchgelocht. Wie viele Löcher hat es, wenn man es wieder auffaltet?', svg: svgFold(),
      a: 4, r: [2, 1, 2, 1, 0], ex: 'Nach zwei Faltungen liegen 4 Lagen übereinander – das eine Loch geht durch alle vier.' },
    { id: 'b-ein-strich', fam: 'ein-strich', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Figur kannst du in einem Zug zeichnen, ohne abzusetzen und ohne eine Linie doppelt zu ziehen?', svg: svgOneStroke(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 2, 1, 1, 0],
      ex: 'Das geht nur, wenn höchstens zwei Punkte eine ungerade Zahl von Linien haben. Bei B sind es genau zwei, bei A, C und D jeweils vier.' },
    { id: 'b-pizza-schnitte', fam: 'flaechen-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Die Pizza wird mit vier geraden Schnitten geteilt. Wie viele Stücke entstehen?', svg: svgPizza(),
      a: 11, r: [2, 1, 1, 2, 0], ex: 'Jeder Schnitt kreuzt alle früheren und bringt so ein Stück mehr als er Kreuzungen hat: 1 + 1 + 2 + 3 + 4 = 11.' },
    { id: 'b-springer', fam: 'springer', cat: 'Bilder', type: 'number',
      q: 'Ein Springer zieht immer zwei Felder geradeaus und dann eins zur Seite. Wie viele Züge braucht er mindestens von S nach Z?', svg: svgKnight(),
      a: 5, r: [3, 1, 2, 2, 0], ex: 'Zum Beispiel a1 → b3 → c1 → d3 → b2 → d1. Auf dem kleinen Brett gibt es keinen kürzeren Weg – der Rand schneidet alle Abkürzungen ab: 5 Züge.' },
    { id: 'b-wuerfel-rollen', fam: 'wuerfel-rollen', cat: 'Bilder', type: 'number',
      q: 'Ein Spielwürfel (Gegenseiten ergeben 7) liegt mit der 1 oben, der 3 rechts und der 2 zum unteren Bildrand. Er kippt Feld für Feld über seine Kanten entlang des Pfeils. Welche Zahl liegt am Ende oben?', svg: svgDiceRoll(),
      a: 3, r: [3, 1, 1, 2, 0], ex: 'Nach rechts kippen holt die linke Seite nach oben: 4. Nochmal rechts: 6 (die alte Unterseite). Nach oben im Bild kippen holt die vordere 2 nach oben. Zuletzt rechts: die 3, die inzwischen links liegt.' },

    { id: 'b-linien-matrix', fam: 'linien-matrix', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Feld gehört an die Stelle des Fragezeichens?', svg: svgXorMatrix(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 2, 1, 1, 0],
      ex: 'Legt man die ersten beiden Felder einer Zeile übereinander, verschwinden Linien, die in beiden vorkommen – der Rest ergibt das dritte Feld. Unten bleiben senkrechte, waagrechte und die steigende Diagonale.' },

    // ================= sehr schwer =================
    { id: 'b-punkt-quadrate', fam: 'punkt-quadrate', cat: 'Bilder', type: 'number',
      q: 'Wie viele Quadrate kann man zeichnen, deren vier Ecken alle auf Punkten liegen? (Schräge zählen mit.)', svg: svgDotGrid(),
      a: 20, r: [3, 2, 2, 2, 0], ex: 'Gerade: 9 + 4 + 1 = 14. Schräg: 4 kleine (in je 2 × 2 Kästchen) und 2 große (in 3 × 3) = 6. Zusammen 20.' },
    { id: 'b-muenze-rollt', fam: 'muenze-rollt', cat: 'Bilder', type: 'number',
      q: 'Die gelbe Münze rollt ohne zu rutschen einmal ganz um die gleich große graue herum, bis sie wieder am Start ist. Wie oft hat sie sich dabei um sich selbst gedreht?', svg: svgCoins(),
      a: 2, r: [1, 3, 3, 0, 0], ex: 'Abrollen allein gäbe eine Umdrehung, dazu kommt eine weitere, weil sie dabei selbst einmal im Kreis herumfährt: 2.' },
    { id: 'b-quadrat-ueberlapp', fam: 'ueberlappung', cat: 'Bilder', type: 'number',
      q: 'Beide Quadrate sind gleich groß. Eine Ecke des gelben liegt genau im Mittelpunkt des blauen. Wie viel Prozent des blauen Quadrats werden überdeckt?', svg: svgOverlap(),
      a: 25, r: [2, 3, 2, 0, 1], ex: 'Die beiden Kanten durch den Mittelpunkt schneiden ein Viertel heraus – beim Drehen kommt auf einer Seite so viel dazu, wie auf der anderen wegfällt: 25 %.' },
    { id: 'b-domino-brett', fam: 'domino', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dominosteine (je genau zwei Felder groß) kann man höchstens auf das Brett legen, ohne Überlappung und ohne Überstand?', svg: svgDomino(),
      a: 6, r: [2, 3, 3, 1, 0], ex: 'Färbt man das Brett wie ein Schachbrett, fehlen zwei Felder derselben Farbe: 8 der einen, 6 der anderen. Jeder Stein deckt beide Farben – also höchstens 6. Und 6 Steine lassen sich auch tatsächlich legen.' },
    { id: 'b-fuenfeck-dreiecke', fam: 'dreiecke-stern', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgPentagonStar(),
      a: 35, r: [3, 2, 2, 2, 0], ex: 'Nach Größe sortiert: 5 Sternzacken, 5 stumpfe Dreiecke am Rand, 10 aus Zacke plus stumpfem Dreieck, 10 noch größere und 5 ganz große aus einer Fünfeckseite und der gegenüberliegenden Ecke: 35.' },
    { id: 'b-wuerfel-fehlen', fam: 'wuerfel-stapel', cat: 'Bilder', type: 'number',
      q: 'Jeder Würfel liegt auf dem Boden oder auf einem anderen Würfel. Wie viele Würfel fehlen noch zu einem vollen 3 × 3 × 3-Würfel?', svg: svgMissingCubes(),
      a: 9, r: [2, 2, 2, 2, 0], ex: 'Säulenhöhen von hinten nach vorn: 3, 3, 2 / 3, 2, 1 / 2, 1, 1 = 18 Würfel. 27 − 18 = 9.' },
    { id: 'b-dreiecksgitter', fam: 'dreiecke-gitter', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgTriGrid(),
      a: 13, r: [2, 2, 2, 2, 0], ex: '9 kleine (6 aufrechte, 3 auf dem Kopf), 3 mittlere aus je vier kleinen und das große: 13.' },
    { id: 'b-hoelzer-weg', fam: 'hoelzer-wegnehmen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Streichhölzer musst du mindestens wegnehmen, damit kein einziges Quadrat (egal welcher Größe) übrig bleibt?', svg: svgStickGrid(),
      a: 6, r: [3, 2, 2, 2, 0], ex: 'Die 9 kleinen Quadrate brauchen mindestens 5 Hölzer (ein inneres Holz trifft höchstens zwei). Mit 5 bleibt immer ein Quadrat stehen; mit 6 geht es, z. B. mit 4 inneren und 2 äußeren Hölzern.' },
    { id: 'b-wege-baustelle', fam: 'wege-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Du gehst auf den Linien von A nach B, immer nur nach rechts oder oben. Durch den roten Kreuzungspunkt darfst du nicht. Wie viele verschiedene Wege gibt es?', svg: svgPaths(3, 3, [1, 1]),
      a: 8, r: [3, 2, 1, 2, 0], ex: 'Ohne Sperre gäbe es 20 Wege. Durch den gesperrten Punkt führen 2 · 6 = 12 davon. Übrig bleiben 8.' },
  ]);
})();

// ---- bilder2a.js ----
// Paket bilder2a – Zählen im Bild: Dreiecke, Quadrate, Rechtecke, Schnittpunkte, Ecken, Flächen,
// Würfel in Stapeln, Linienzüge. Alle Grafiken werden hier als SVG erzeugt.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const ln = (x1, y1, x2, y2, extra = '') => `<line class="ln" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra ? ' ' + extra : ''}/>`;
  const line = (x1, y1, x2, y2, col, w = 3, cap = 'round') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="${cap}"/>`;
  const tx = (x, y, t, size = 16) => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const lnPoly = (arr) => `<polygon class="ln" points="${pts(arr)}"/>`;
  const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

  // Isometrie: Betrachter schaut von (+x,+y,+z); sichtbar sind oben (+z), rechts (+x) und links (+y).
  const isoP = (ox, oy, c) => {
    const a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    return (x, y, z) => [ox + (x - y) * a, oy + (x + y) * b - z * c];
  };
  function isoCubes(list, { ox = 110, oy = 100, c = 30, top = '#a5f3fc', left = '#22d3ee', right = '#0e7490', stroke = '#0a0d24' } = {}) {
    const P = isoP(ox, oy, c);
    const sorted = [...list].sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]) || p[2] - q[2]);
    const st = `stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"`;
    let s = '';
    for (const [x, y, z] of sorted) {
      s += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${top}" ${st}`);
      s += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], `fill="${right}" ${st}`);
      s += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${left}" ${st}`);
    }
    return { s, P };
  }

  // ---------- Grafiken ----------

  // L: vier Kreise in einer Kette
  function svgKreiskette() {
    const cols = [CYAN, PINK, GOLD, VIOLET];
    return svg('0 0 262 120', [45, 102, 159, 216].map((x, i) =>
      `<circle cx="${x}" cy="60" r="36" fill="none" stroke="${cols[i]}" stroke-width="3.5"/>`).join(''));
  }

  // L: liegendes Dreiecksprisma, verdeckte Kanten gestrichelt
  function svgPrisma() {
    const h = 86.6, d = [80, -45];
    const F1 = [30, 160], F2 = [130, 160], F3 = [80, 160 - h];
    const [B1, B2, B3] = [F1, F2, F3].map(([x, y]) => [x + d[0], y + d[1]]);
    let s = poly([F2, F3, B3, B2], `fill="rgba(34,211,238,.28)"`) + poly([F1, F2, F3], `fill="rgba(255,122,182,.30)"`);
    const dash = `stroke="${WHITE}" stroke-width="2.5" stroke-dasharray="7 6"`;
    s += `<line x1="${B1[0]}" y1="${B1[1]}" x2="${B2[0]}" y2="${B2[1]}" ${dash}/><line x1="${B1[0]}" y1="${B1[1]}" x2="${f1(B3[0])}" y2="${f1(B3[1])}" ${dash}/><line x1="${F1[0]}" y1="${F1[1]}" x2="${B1[0]}" y2="${B1[1]}" ${dash}/>`;
    for (const [p, q] of [[F1, F2], [F2, F3], [F3, F1], [F2, B2], [F3, B3], [B2, B3]]) s += ln(...p, ...q);
    return svg('0 0 240 180', s);
  }

  // L: vier Würfel – drei in einer Reihe, einer auf dem hinteren
  function svgWuerfelT() {
    return svg('0 0 220 160', isoCubes([[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1]], { ox: 90, oy: 80, c: 34 }).s);
  }

  // L: Pluszeichen
  function svgKreuz() {
    return svg('0 0 200 180', poly([[75, 15], [125, 15], [125, 65], [175, 65], [175, 115], [125, 115], [125, 165], [75, 165], [75, 115], [25, 115], [25, 65], [75, 65]],
      `fill="${CYAN}" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"`));
  }

  // L: Diagonale durch ein 4 × 3-Gitter
  function svgDiagGitter() {
    const k = 44, x0 = 20, y0 = 14, W = 4, H = 3;
    let s = '';
    for (let i = 0; i <= W; i++) s += ln(x0 + i * k, y0, x0 + i * k, y0 + H * k);
    for (let j = 0; j <= H; j++) s += ln(x0, y0 + j * k, x0 + W * k, y0 + j * k);
    s += line(x0, y0 + H * k, x0 + W * k, y0, GOLD, 4);
    return svg('0 0 216 160', s);
  }

  // M: Hexagramm aus zwei Dreiecken
  function svgHexagramm() {
    return svg('0 0 220 210', lnPoly(ngon(110, 105, 94, 3, -90)) + lnPoly(ngon(110, 105, 94, 3, 90)));
  }

  // M: drei ineinander gesetzte Quadrate (jeweils durch die Seitenmitten)
  function svgQuadratImQuadrat() {
    return svg('0 0 200 200', lnPoly([[20, 20], [180, 20], [180, 180], [20, 180]]) +
      lnPoly([[100, 20], [180, 100], [100, 180], [20, 100]]) + lnPoly([[60, 60], [140, 60], [140, 140], [60, 140]]));
  }

  // M: Haus vom Nikolaus
  function svgNikolaus() {
    const a = 40, b = 160, t = 80, u = 200;
    return svg('0 0 200 214', lnPoly([[a, t], [b, t], [b, u], [a, u]]) + ln(a, t, b, u) + ln(b, t, a, u) + ln(a, t, 100, 18) + ln(100, 18, b, t));
  }

  // M: Gitter (#) mit zwei Diagonalen
  function svgGitterDiagonalen() {
    let s = ln(80, 20, 80, 200) + ln(140, 20, 140, 200) + ln(20, 80, 200, 80) + ln(20, 140, 200, 140);
    s += line(20, 20, 200, 200, GOLD, 3.5) + line(200, 20, 20, 200, GOLD, 3.5);
    return svg('0 0 220 220', s);
  }

  // M: 2 × 2-Gitter mit Raute durch die Seitenmitten
  function svgRauteImGitter() {
    let s = lnPoly([[20, 20], [180, 20], [180, 180], [20, 180]]) + ln(100, 20, 100, 180) + ln(20, 100, 180, 100);
    s += lnPoly([[100, 20], [180, 100], [100, 180], [20, 100]]);
    return svg('0 0 200 200', s);
  }

  // M: Siebenstern aus einer einzigen geschlossenen Linie
  function svgSiebenstern() {
    const V = ngon(110, 110, 96, 7);
    const order = [0, 2, 4, 6, 1, 3, 5].map(i => V[i]);
    return svg('0 0 220 214', `<polygon points="${pts(order)}" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/>`);
  }

  // S: L-förmiger Körper
  function svgLKoerper() {
    const P = isoP(70, 125, 36);
    const st = `stroke="#0a0d24" stroke-width="2" stroke-linejoin="round"`;
    let s = '';
    s += poly([[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]].map(([x, z]) => P(x, 1, z)), `fill="#22d3ee" ${st}`); // vorn (L)
    s += poly([P(1, 0, 1), P(3, 0, 1), P(3, 1, 1), P(1, 1, 1)], `fill="#a5f3fc" ${st}`);   // Fuß oben
    s += poly([P(0, 0, 3), P(1, 0, 3), P(1, 1, 3), P(0, 1, 3)], `fill="#a5f3fc" ${st}`);   // Säule oben
    s += poly([P(3, 0, 0), P(3, 1, 0), P(3, 1, 1), P(3, 0, 1)], `fill="#0e7490" ${st}`);   // rechts unten
    s += poly([P(1, 0, 1), P(1, 1, 1), P(1, 1, 3), P(1, 0, 3)], `fill="#0e7490" ${st}`);   // rechts oben
    return svg('0 0 210 210', s);
  }

  // S: Würfel mit abgesägter Ecke (Schrägbild), verdeckte Kanten gestrichelt
  function svgEckeAb() {
    // x nach rechts, y nach hinten (schräg nach rechts oben), z nach oben
    const P = (x, y, z) => [28 + 110 * x + 60 * y, 186 - 110 * z - 44 * y], t = 0.4;
    const st = `stroke="${WHITE}" stroke-width="2.5" stroke-linejoin="round"`;
    const A = P(1 - t, 0, 1), B = P(1, t, 1), C = P(1, 0, 1 - t);
    const dash = (p, q) => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="7 6"/>`;
    let s = '';
    s += poly([P(0, 0, 1), A, B, P(1, 1, 1), P(0, 1, 1)], `fill="rgba(165,243,252,.30)" ${st}`);   // oben
    s += poly([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), B, C], `fill="rgba(14,116,144,.55)" ${st}`);   // rechts
    s += dash(P(0, 1, 0), P(1, 1, 0)) + dash(P(0, 1, 0), P(0, 0, 0)) + dash(P(0, 1, 0), P(0, 1, 1));
    s += poly([P(0, 0, 0), P(1, 0, 0), C, A, P(0, 0, 1)], `fill="rgba(34,211,238,.30)" ${st}`);   // vorn
    s += poly([A, B, C], `fill="${GOLD}" ${st}`);
    return svg('0 0 210 200', s);
  }

  // S: Turm aus drei Spielwürfeln
  function svgWuerfelturm() {
    const c = 50, P = isoP(80, 165, c);
    const st = `stroke="#9b97d6" stroke-width="1.6" stroke-linejoin="round"`;
    const L = { 1: [[.5, .5]], 2: [[.75, .25], [.25, .75]], 3: [[.75, .25], [.5, .5], [.25, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]],
      5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .25], [.75, .25], [.25, .5], [.75, .5], [.25, .75], [.75, .75]] };
    const pipsOn = (map, n) => L[n].map(([u, v]) => { const [x, y] = map(u, v); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.3" fill="${DARK}"/>`; }).join('');
    // je Würfel: [oben, rechts (+x), links (+y)] – Augenzahlen eines echten Würfels
    const dice = [[null, 3, 2], [null, 4, 6], [5, 1, 3]];
    let s = '';
    dice.forEach(([tp, rt, lf], z) => {
      s += poly([P(0, 0, z + 1), P(1, 0, z + 1), P(1, 1, z + 1), P(0, 1, z + 1)], `fill="#f8f7ff" ${st}`);
      s += poly([P(1, 0, z), P(1, 1, z), P(1, 1, z + 1), P(1, 0, z + 1)], `fill="#c9c6f2" ${st}`);
      s += poly([P(0, 1, z), P(1, 1, z), P(1, 1, z + 1), P(0, 1, z + 1)], `fill="#e4e2fb" ${st}`);
      if (tp) s += pipsOn((u, v) => P(u, v, z + 1), tp);
      s += pipsOn((u, v) => P(1, u, z + 1 - v), rt) + pipsOn((u, v) => P(u, 1, z + 1 - v), lf);
    });
    s += line(4, 216, 156, 216, '#6b6fa8', 3);
    return svg('0 0 160 222', s);
  }

  // S: Quader aus 3 × 3 × 2 Würfeln, rot angemalt
  function svgBemalt() {
    const L = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 2; z++) L.push([x, y, z]);
    return svg('0 0 220 180', isoCubes(L, { ox: 110, oy: 82, c: 30, top: '#fca5a5', left: '#ef4444', right: '#a61b1b', stroke: '#2a0b0b' }).s);
  }

  // S: zwei gleich große Quadrate, eines um 45° gedreht
  function svgAchtstern() {
    const c = 110, h = 65, r = h * Math.SQRT2;
    return svg('0 0 220 220', poly([[c - h, c - h], [c + h, c - h], [c + h, c + h], [c - h, c + h]], `fill="rgba(34,211,238,.25)" stroke="${CYAN}" stroke-width="3" stroke-linejoin="round"`) +
      poly([[c, c - r], [c + r, c], [c, c + r], [c - r, c]], `fill="rgba(255,122,182,.25)" stroke="${PINK}" stroke-width="3" stroke-linejoin="round"`));
  }

  // S: Sechseck mit den drei langen Diagonalen
  function svgSechseckDrei() {
    const V = ngon(110, 100, 95, 6, 0);
    return svg('0 0 220 200', lnPoly(V) + ln(...V[0], ...V[3]) + ln(...V[1], ...V[4]) + ln(...V[2], ...V[5]));
  }

  // S: drei gleich große Quadrate, schräg versetzt
  function svgQuadratKette() {
    const sq = (x, y) => lnPoly([[x, y], [x + 100, y], [x + 100, y + 100], [x, y + 100]]);
    return svg('0 0 240 240', sq(20, 20) + sq(70, 70) + sq(120, 120));
  }

  // V: regelmäßiges Sechseck mit allen Diagonalen
  function svgSechseckAlle() {
    const V = ngon(115, 105, 100, 6, 0);
    let s = lnPoly(V);
    for (let i = 0; i < 6; i++) for (let j = i + 2; j < 6; j++) if (!(i === 0 && j === 5)) s += line(...V[i], ...V[j], GOLD, 2.2);
    return svg('0 0 230 210', s);
  }

  // V: 3 × 3 × 3-Würfel mit drei Tunneln
  function svgTunnel() {
    const L = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) if ((x === 1) + (y === 1) + (z === 1) < 2) L.push([x, y, z]);
    return svg('0 0 220 200', isoCubes(L, { ox: 110, oy: 98, c: 30 }).s);
  }

  // V: Kantengerüst aus kleinen Würfeln (4 je Kante)
  function svgKantenmodell() {
    const L = [], n = 4, e = (v) => v === 0 || v === n - 1;
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) if (e(x) + e(y) + e(z) >= 2) L.push([x, y, z]);
    return svg('0 0 220 210', isoCubes(L, { ox: 110, oy: 104, c: 24, top: '#fde68a', left: '#fbbf24', right: '#b45309', stroke: '#2a1a05' }).s);
  }

  // V: Dreieck mit den drei Seitenhalbierenden
  function svgSeitenhalbierende() {
    const A = [110, 14], B = [14, 190], C = [206, 190], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return svg('0 0 220 204', lnPoly([A, B, C]) + ln(...A, ...m(B, C)) + ln(...B, ...m(A, C)) + ln(...C, ...m(A, B)));
  }

  // V: Bild aus farbigen Rechteckfeldern
  function svgFelderbild() {
    const u = 40, o = 10, X = (v) => o + v * u;
    const R = [[0, 0, 2, 2, PINK], [2, 0, 4, 2, '#1d2350'], [4, 0, 6, 1, GOLD], [4, 1, 6, 2, CYAN], [0, 2, 1, 4, GOLD], [1, 2, 2, 4, '#1d2350'], [2, 2, 6, 4, VIOLET]];
    let s = R.map(([x1, y1, x2, y2, col]) => `<rect x="${X(x1)}" y="${X(y1)}" width="${(x2 - x1) * u}" height="${(y2 - y1) * u}" fill="${col}"/>`).join('');
    const W = (x1, y1, x2, y2) => line(X(x1), X(y1), X(x2), X(y2), WHITE, 5, 'square');
    s += W(0, 0, 6, 0) + W(0, 4, 6, 4) + W(0, 0, 0, 4) + W(6, 0, 6, 4) + W(2, 0, 2, 4) + W(0, 2, 6, 2) + W(4, 0, 4, 2) + W(4, 1, 6, 1) + W(1, 2, 1, 4);
    return svg('0 0 260 180', s);
  }

  // V: 3 × 3-Gitter
  function svgGitter3() {
    let s = '';
    for (let i = 0; i <= 3; i++) s += ln(25 + i * 50, 25, 25 + i * 50, 175) + ln(25, 25 + i * 50, 175, 25 + i * 50);
    return svg('0 0 200 200', s);
  }

  QUIZ_ADD([
    // ================= leicht =================
    { id: 'b2a-kreiskette', fam: 'kreiskette-schnittpunkte', cat: 'Bilder', type: 'number',
      q: 'An wie vielen Punkten schneiden sich die Kreislinien?', svg: svgKreiskette(),
      a: 6, r: [1, 0, 0, 1, 0], ex: 'Jeder Kreis überlappt nur seine direkten Nachbarn, und zwei überlappende Kreise schneiden sich in genau 2 Punkten: 3 Nachbarpaare × 2 = 6.' },
    { id: 'b2a-prisma-kanten', fam: 'koerper-kanten', cat: 'Bilder', type: 'number',
      q: 'Wie viele Kanten hat dieser Körper? Die gestrichelten Linien sind verdeckte Kanten.', svg: svgPrisma(),
      a: 9, r: [1, 0, 1, 1, 0], ex: 'Jede der beiden Dreiecksflächen hat 3 Kanten, dazu kommen die 3 Kanten, die die beiden Dreiecke Ecke für Ecke verbinden: 3 + 3 + 3 = 9.' },
    { id: 'b2a-wuerfel-seiten', fam: 'sichtbare-wuerfelflaechen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Würfelseiten kannst du auf dem Bild sehen?', svg: svgWuerfelT(),
      a: 9, r: [1, 0, 1, 1, 0], ex: 'Vorn links sieht man 4 Seiten (eine je Würfel), oben 3 (der linke untere Würfel ist oben bedeckt) und rechts 2 (die anderen liegen aneinander): 4 + 3 + 2 = 9.' },
    { id: 'b2a-kreuz-ecken', fam: 'umriss-ecken', cat: 'Bilder', type: 'number',
      q: 'Wie viele Ecken hat diese Figur? Nach innen zeigende Ecken zählen mit.', svg: svgKreuz(),
      a: 12, r: [1, 0, 0, 1, 0], ex: 'Jeder der 4 Arme hat 2 äußere Ecken (8), dazu kommen die 4 nach innen zeigenden Ecken zwischen den Armen: 12.' },
    { id: 'b2a-diagonale-gitter', fam: 'diagonale-durch-gitter', cat: 'Bilder', type: 'number',
      q: 'Durch wie viele Kästchen läuft die gelbe Linie?', svg: svgDiagGitter(),
      a: 6, r: [1, 0, 1, 1, 0], ex: 'Die Linie trifft nie genau eine Gitterecke. Sie beginnt in einem Kästchen und wechselt 3-mal nach rechts und 2-mal nach oben in ein neues: 1 + 3 + 2 = 6.' },

    // ================= mittel =================
    { id: 'b2a-hexagramm', fam: 'dreiecke-hexagramm', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgHexagramm(),
      a: 8, r: [1, 1, 2, 1, 0], ex: 'Die 2 großen Dreiecke, aus denen der Stern besteht, und seine 6 kleinen Zacken: 2 + 6 = 8. Das Sechseck in der Mitte ist kein Dreieck.' },
    { id: 'b2a-quadrat-im-quadrat', fam: 'quadrat-im-quadrat', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgQuadratImQuadrat(),
      a: 8, r: [1, 1, 1, 1, 0], ex: 'Das gedrehte Quadrat schneidet vom äußeren 4 Ecken ab, das innerste vom gedrehten noch einmal 4: 4 + 4 = 8.' },
    { id: 'b2a-nikolaus-dreiecke', fam: 'nikolaus-dreiecke', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke stecken im „Haus vom Nikolaus“?', svg: svgNikolaus(),
      a: 9, r: [2, 1, 1, 2, 0], ex: '4 kleine Dreiecke um den Kreuzungspunkt, 4 große, die jeweils ein halbes Quadrat bilden, und das Dach: 4 + 4 + 1 = 9.' },
    { id: 'b2a-gitter-diagonalen', fam: 'schnittpunkte', cat: 'Bilder', type: 'number',
      q: 'An wie vielen Punkten treffen sich mindestens zwei Linien?', svg: svgGitterDiagonalen(),
      a: 5, r: [1, 1, 2, 1, 0], ex: 'Die gelben Linien treffen die weißen nur in den 4 Kreuzungen des Gitters – dort laufen jeweils drei Linien durch einen Punkt. Dazu kommt die Mitte, wo sich die beiden gelben kreuzen: 4 + 1 = 5.' },
    { id: 'b2a-raute-quadrate', fam: 'grid-3', cat: 'Bilder', type: 'number',
      q: 'Wie viele Quadrate siehst du?', svg: svgRauteImGitter(),
      a: 6, r: [1, 1, 2, 1, 0], ex: '4 kleine und 1 großes Quadrat – und die auf der Spitze stehende Figur: Sie hat 4 gleich lange Seiten und rechte Winkel, ist also auch ein Quadrat: 6.' },
    { id: 'b2a-siebenstern', fam: 'linienzug-kreuzungen', cat: 'Bilder', type: 'number',
      q: 'Der Stern ist eine einzige geschlossene Linie. An wie vielen Stellen kreuzt sie sich selbst?', svg: svgSiebenstern(),
      a: 7, r: [1, 1, 1, 1, 0], ex: 'Die Kreuzungen sind die 7 Ecken des kleinen Siebenecks in der Mitte. An den 7 Zacken knickt die Linie nur ab, dort kreuzt sie nichts.' },

    // ================= schwer =================
    { id: 'b2a-l-koerper', fam: 'koerper-flaechen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Flächen hat dieser Körper? Zähle auch die, die du nicht sehen kannst.', svg: svgLKoerper(),
      a: 8, r: [2, 1, 2, 1, 0], ex: 'Vorn und hinten je eine L-förmige Fläche, dazu ringsum 6 Rechtecke – eines für jede der 6 Seiten des L: 2 + 6 = 8.' },
    { id: 'b2a-ecke-abgesaegt', fam: 'wuerfel-ecke-abgesaegt', cat: 'Bilder', type: 'number',
      q: 'Von diesem Würfel wurde eine Ecke gerade abgesägt (gelbe Schnittfläche). Wie viele Ecken hat der Körper jetzt?', svg: svgEckeAb(),
      a: 10, r: [2, 1, 2, 1, 0], ex: 'Der Würfel hatte 8 Ecken. Eine fällt weg, aber die dreieckige Schnittfläche bringt 3 neue: 8 − 1 + 3 = 10.' },
    { id: 'b2a-wuerfelturm', fam: 'verdeckte-augen-turm', cat: 'Bilder', type: 'number',
      q: 'Drei Spielwürfel stehen als Turm auf dem Tisch. Gegenüberliegende Seiten ergeben immer 7. Wie viele Augen haben die 5 Seiten, die aufeinander oder auf dem Tisch liegen, zusammen?', svg: svgWuerfelturm(),
      a: 16, r: [2, 2, 1, 2, 0], ex: 'Unter der 5 oben liegt die 2. Beim mittleren und beim unteren Würfel sind jeweils Ober- und Unterseite verdeckt, das sind je 7 Augen: 2 + 7 + 7 = 16.' },
    { id: 'b2a-bemalter-quader', fam: 'bemalter-quader', cat: 'Bilder', type: 'number',
      q: 'Der Quader aus 18 kleinen Würfeln wird rundherum rot angemalt, auch unten. Dann nimmt man ihn auseinander. Wie viele kleine Würfel haben genau zwei rote Seiten?', svg: svgBemalt(),
      a: 8, r: [2, 2, 1, 2, 0], ex: 'Jeder Würfel liegt ganz oben oder ganz unten, hat also schon eine rote Seite. Genau eine weitere haben in jeder Schicht die 4 Würfel in der Mitte der Außenkanten (die Eckwürfel haben drei): 4 + 4 = 8.' },
    { id: 'b2a-zwei-quadrate-umriss', fam: 'umriss-ecken', cat: 'Bilder', type: 'number',
      q: 'Du schneidest die beiden übereinanderliegenden Quadrate als ein Stück entlang ihres äußeren Rands aus. Wie viele Ecken hat das Stück? Nach innen zeigende Ecken zählen mit.', svg: svgAchtstern(),
      a: 16, r: [2, 1, 2, 2, 0], ex: 'Beide Quadrate ragen mit je 4 Spitzen heraus (8 Ecken), und zwischen zwei benachbarten Spitzen liegt jeweils eine nach innen zeigende Ecke (8): 16.' },
    { id: 'b2a-sechseck-vierecke', fam: 'vierecke-im-sechseck', cat: 'Bilder', type: 'number',
      q: 'Wie viele Vierecke siehst du?', svg: svgSechseckDrei(),
      a: 12, r: [2, 2, 2, 1, 0], ex: '6 Rauten aus je zwei benachbarten Dreiecken und 6 Trapeze aus je drei – jede der 3 langen Diagonalen teilt das Sechseck in 2 solche Hälften: 6 + 6 = 12.' },
    { id: 'b2a-quadrat-kette', fam: 'quadrate-ueberlappt', cat: 'Bilder', type: 'number',
      q: 'Wie viele Quadrate siehst du?', svg: svgQuadratKette(),
      a: 7, r: [2, 2, 2, 1, 0], ex: 'Die 3 großen Quadrate. Dazu teilen die Seiten des ersten und des letzten Quadrats das mittlere in 4 kleine Quadrate: 3 + 4 = 7.' },

    // ================= sehr schwer =================
    { id: 'b2a-sechseck-diagonalen', fam: 'diagonalen-schnittpunkte', cat: 'Bilder', type: 'number',
      q: 'Im regelmäßigen Sechseck sind alle Diagonalen eingezeichnet. An wie vielen Punkten <b>im Inneren</b> kreuzen sich Linien?', svg: svgSechseckAlle(),
      a: 13, r: [3, 2, 2, 2, 0], ex: '6 Punkte, an denen sich zwei kurze Diagonalen kreuzen, 6, an denen eine lange eine kurze kreuzt, und die Mitte, durch die alle 3 langen gehen – dort fallen 3 Kreuzungen in einen Punkt zusammen: 6 + 6 + 1 = 13.' },
    { id: 'b2a-wuerfel-tunnel', fam: 'wuerfel-tunnel', cat: 'Bilder', type: 'number',
      q: 'Der Würfel bestand aus 27 kleinen Würfeln. Von der Mitte jeder Seite führt ein Tunnel, einen Würfel breit, geradewegs bis zur Gegenseite. Aus wie vielen kleinen Würfeln besteht der Rest?', svg: svgTunnel(),
      a: 20, r: [2, 2, 3, 2, 0], ex: 'Es sind 3 Tunnel (jeder verbindet zwei Gegenseiten) zu je 3 Würfeln, aber alle drei laufen durch denselben Würfel in der Mitte. Es fehlen also 9 − 2 = 7 Würfel: 27 − 7 = 20.' },
    { id: 'b2a-kantengeruest', fam: 'wuerfel-kantengeruest', cat: 'Bilder', type: 'number',
      q: 'Entlang der 12 Kanten eines großen Würfels sind kleine Würfel aufgereiht, jede Kante ist vier kleine Würfel lang (die Eckwürfel mitgezählt). Aus wie vielen kleinen Würfeln besteht das Gerüst?', svg: svgKantenmodell(),
      a: 32, r: [2, 2, 2, 2, 0], ex: 'Die 8 Eckwürfel gehören zu je drei Kanten. Außer den beiden Eckwürfeln hat jede Kante noch 2 eigene Würfel: 8 + 12 × 2 = 32.' },
    { id: 'b2a-seitenhalbierende', fam: 'dreiecke-seitenhalbierende', cat: 'Bilder', type: 'number',
      q: 'Wie viele Dreiecke siehst du?', svg: svgSeitenhalbierende(),
      a: 16, r: [3, 2, 2, 2, 0], ex: '6 kleine Dreiecke, 3 aus je zwei kleinen mit der Spitze im Kreuzungspunkt der drei Linien, 6 halbe Dreiecke (jede der 3 Linien halbiert das große) und das große selbst: 6 + 3 + 6 + 1 = 16.' },
    { id: 'b2a-felderbild', fam: 'rects-2', cat: 'Bilder', type: 'number',
      q: 'Wie viele Rechtecke siehst du? (Quadrate zählen mit.)', svg: svgFelderbild(),
      a: 17, r: [3, 2, 2, 2, 0], ex: 'In der oberen Hälfte (4 Senkrechte) gibt es 6, in der unteren (4 Senkrechte) 6, über die ganze Höhe (3 durchgehende Senkrechte) 3, dazu die 2 kleinen Felder oben rechts: 6 + 6 + 3 + 2 = 17.' },
    { id: 'b2a-gitter-zuege', fam: 'ein-strich', cat: 'Bilder', type: 'number',
      q: 'Wie viele Züge ohne Absetzen brauchst du mindestens, um dieses Gitter nachzuzeichnen? Keine Linie darf doppelt gezogen werden, abbiegen ist an jedem Punkt erlaubt.', svg: svgGitter3(),
      a: 4, r: [2, 3, 2, 2, 0], ex: 'Wer durch einen Punkt hindurchzieht, verbraucht dort zwei Linienstücke – eins hinein, eins hinaus. An den 8 Randpunkten ohne die Ecken gehen aber drei Stücke ab, eins bleibt übrig: Dort muss ein Zug beginnen oder enden. Jeder Zug hat nur 2 Enden, also braucht man mindestens 8 : 2 = 4 Züge – und 4 reichen auch.' },
  ]);
})();

// ---- bilder2b.js ----
// Bilder 2b (Präfix b2b-): Drehen, Spiegeln, Falten, Würfelnetze, Ansichten von oben/vorn.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240',
    SOFT = '#b9bde8', GRID = '#6b6fa8', CYANF = 'rgba(34,211,238,.18)';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const ttx = (x, y, t, size, fill) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" style="font-family: Arial, Helvetica, sans-serif">${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const line = (x1, y1, x2, y2, extra) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" ${extra}/>`;
  const rect = (x, y, w, h, extra) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${extra}/>`;
  const box = (x, y, w, h) => rect(x, y, w, h, `rx="8" fill="rgba(255,255,255,.05)" stroke="${VIOLET}" stroke-width="2"`);
  const DASH = `stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 6"`;
  const arrowDefs = `<defs><marker id="b2bah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>`;
  const arrow = (d, col = GOLD) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" marker-end="url(#b2bah)"/>`;
  const star = (cx, cy, r, fill = GOLD) => poly(Array.from({ length: 10 }, (_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.45 : r;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  }), `fill="${fill}"`);
  // F-Form (ohne Schrift), Ursprung oben links, 28 × 40
  const F_PTS = [[0, 0], [28, 0], [28, 8], [8, 8], [8, 16], [20, 16], [20, 23], [8, 23], [8, 40], [0, 40]];
  const fShape = (cx, cy, tf, fill) => `<g transform="translate(${cx} ${cy}) ${tf}"><g transform="translate(-14 -20)">${poly(F_PTS, `fill="${fill}"`)}</g></g>`;

  // ---------- leicht ----------

  // Draufsicht: Quadrat mit beiden Diagonalen und Spitze in der Mitte
  function svgDraufsicht() {
    let s = rect(50, 20, 130, 130, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += line(50, 20, 180, 150, `stroke="${CYAN}" stroke-width="3"`) + line(180, 20, 50, 150, `stroke="${CYAN}" stroke-width="3"`);
    s += `<circle cx="115" cy="85" r="5" fill="${GOLD}"/>`;
    s += tx(115, 176, 'Blick von oben', 14);
    return svg('0 0 230 186', s);
  }

  // Falten: linke Hälfte klappt auf die rechte
  function svgFaltenStern() {
    const c = 46, x0 = 20, y0 = 40;
    let s = '';
    const nums = { '2,0': 1, '3,0': 2, '2,1': 3, '3,1': 4, '2,2': 5, '3,2': 6 };
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
      s += rect(x0 + k * c, y0 + r * c, c, c, `fill="${CYANF}" stroke="${CYAN}" stroke-width="2.5"`);
      const n = nums[k + ',' + r];
      if (n) s += tx(x0 + k * c + c / 2, y0 + r * c + c / 2 + 8, n, 22);
    }
    s += star(x0 + 1.5 * c, y0 + 1.5 * c, 16);
    s += line(x0 + 2 * c, y0 - 8, x0 + 2 * c, y0 + 3 * c + 8, DASH);
    s += arrow(`M ${x0 + 0.6 * c} ${y0 - 6} Q ${x0 + 2 * c} ${y0 - 44} ${x0 + 3.3 * c} ${y0 - 8}`);
    return svg('0 0 224 186', arrowDefs + s);
  }

  // Halbes M an der Spiegelachse
  function svgHalbM() {
    let s = line(110, 8, 110, 162, DASH);
    s += `<polyline points="45,145 45,25 110,112" fill="none" stroke="${PINK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    return svg('0 0 220 170', s);
  }

  // Gefaltetes Quadrat, Knick links
  function svgFaltMass() {
    let s = rect(60, 20, 120, 120, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += line(60, 20, 60, 140, `stroke="${GOLD}" stroke-width="7" stroke-linecap="round"`);
    s += tx(36, 84, 'Knick', 13, `transform="rotate(-90 36 84)"`);
    s += line(60, 156, 180, 156, `stroke="${SOFT}" stroke-width="2"`) + line(60, 150, 60, 162, `stroke="${SOFT}" stroke-width="2"`) + line(180, 150, 180, 162, `stroke="${SOFT}" stroke-width="2"`);
    s += tx(120, 178, '10 cm', 15);
    return svg('0 0 220 186', s);
  }

  // Pfeil über dem See
  function svgPfeilSee() {
    let s = rect(10, 100, 220, 80, `fill="rgba(34,211,238,.16)"`);
    s += `<path d="M 10 100 Q 37 92 65 100 T 120 100 T 175 100 T 230 100" fill="none" stroke="${CYAN}" stroke-width="3"/>`;
    s += line(85, 86, 150, 28, `stroke="${PINK}" stroke-width="8" stroke-linecap="round"`);
    s += poly([[160, 19], [133, 27], [152, 48]], `fill="${PINK}"`);
    s += tx(120, 152, '?', 34, `fill-opacity="0.8"`);
    return svg('0 0 240 186', s);
  }

  // N mit Drehpfeil
  function svgNDreh() {
    let s = `<polyline points="55,140 55,40 115,140 115,40" fill="none" stroke="${PINK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += arrow('M 150 40 A 62 62 0 0 1 172 118');
    s += tx(190, 76, '¼', 20);
    return svg('0 0 220 170', arrowDefs + s);
  }

  // ---------- mittel ----------

  // Quadrat kippt dreimal nach rechts
  function svgKippen() {
    const g = 130, a = 56, x0 = 14;
    let s = line(6, g, 254, g, `stroke="${SOFT}" stroke-width="3"`);
    s += rect(x0, g - a, a, a, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += `<circle cx="${x0 + 11}" cy="${g - a + 11}" r="6" fill="${GOLD}"/>`;
    for (let i = 1; i <= 3; i++) {
      s += rect(x0 + i * a, g - a, a, a, `fill="none" stroke="${GRID}" stroke-width="2" stroke-dasharray="5 5"`);
      s += tx(x0 + i * a + a / 2, g + 20, i + '.', 13);
    }
    s += tx(x0 + 3 * a + a / 2, g - a / 2 + 9, '?', 26);
    s += arrow(`M ${x0 + 30} ${g - a - 12} Q ${x0 + 2 * a} ${g - a - 52} ${x0 + 3 * a + 20} ${g - a - 12}`);
    return svg('0 0 260 160', arrowDefs + s);
  }

  // Zeiger mit 135°-Schritt
  function svgZeiger() {
    const cx = 110, cy = 100, r = 72;
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${CYANF}" stroke="${CYAN}" stroke-width="3"/>`;
    for (let i = 0; i < 8; i++) {
      const al = i * Math.PI / 4;
      s += line(cx + (r - 12) * Math.sin(al), cy - (r - 12) * Math.cos(al), cx + r * Math.sin(al), cy - r * Math.cos(al), `stroke="${WHITE}" stroke-width="3"`);
    }
    s += line(cx, cy, cx, cy - r + 20, `stroke="${GOLD}" stroke-width="7" stroke-linecap="round"`);
    s += poly([[cx, cy - r + 8], [cx - 9, cy - r + 24], [cx + 9, cy - r + 24]], `fill="${GOLD}"`);
    s += `<circle cx="${cx}" cy="${cy}" r="7" fill="${GOLD}"/>`;
    const p = (deg, rr) => [cx + rr * Math.sin(deg * Math.PI / 180), cy - rr * Math.cos(deg * Math.PI / 180)];
    const [ax, ay] = p(10, 38), [bx, by] = p(130, 38);
    s += arrow(`M ${f1(ax)} ${f1(ay)} A 38 38 0 0 1 ${f1(bx)} ${f1(by)}`, PINK);
    s += tx(cx + 30, cy + 8, '135°', 14);
    return svg('0 0 220 186', `<defs><marker id="b2bahp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${PINK}"/></marker></defs>` + s.replace('url(#b2bah)', 'url(#b2bahp)'));
  }

  // Rechteck
  function svgRechteck() {
    return svg('0 0 240 150', rect(30, 30, 180, 90, `class="shape c1"`));
  }

  // Karte mit Nordpfeil nach unten
  function svgKarte() {
    let s = rect(14, 12, 252, 166, `rx="10" fill="rgba(52,211,153,.12)" stroke="${VIOLET}" stroke-width="2"`);
    s += `<path d="M 14 60 Q 110 80 266 50 M 90 12 Q 100 100 70 178 M 180 12 Q 200 110 230 178" fill="none" stroke="${GRID}" stroke-width="5"/>`;
    s += `<circle cx="140" cy="100" r="9" fill="${PINK}"/>` + tx(140, 130, 'du', 15);
    s += star(55, 100, 18);
    // Nordpfeil nach unten
    s += line(236, 26, 236, 66, `stroke="${WHITE}" stroke-width="4"`) + poly([[236, 82], [226, 62], [246, 62]], `fill="${WHITE}"`);
    s += tx(236, 104, 'N', 20);
    return svg('0 0 280 190', s);
  }

  // Drei Ansichten: Kreis, Quadrat, Quadrat
  function svgDreiAnsichten() {
    let s = '';
    ['von oben', 'von vorn', 'von der Seite'].forEach((t, i) => {
      const x = 8 + i * 92;
      s += box(x, 8, 84, 100) + tx(x + 42, 126, t, 13);
      if (i === 0) s += `<circle cx="${x + 42}" cy="58" r="30" fill="${CYAN}"/>`;
      else s += rect(x + 12, 28, 60, 60, `fill="${CYAN}"`);
    });
    return svg('0 0 284 136', s);
  }

  // Stempel: Gummiseite und vier Abdrücke
  function svgStempel() {
    let s = rect(100, 6, 90, 90, `rx="12" fill="#3b3f63" stroke="${SOFT}" stroke-width="3"`);
    s += fShape(145, 51, 'scale(-1 1) scale(1.4)', '#d9dcf5');
    s += tx(145, 114, 'Gummi von unten', 13);
    const opts = ['', 'scale(-1 1)', 'rotate(180) scale(-1 1)', 'rotate(90) scale(-1 1)'];
    opts.forEach((tf, i) => {
      const x = 8 + i * 70;
      s += box(x, 128, 62, 70) + fShape(x + 31, 163, tf, PINK) + tx(x + 31, 220, 'ABCD'[i], 16);
    });
    return svg('0 0 290 228', s);
  }

  // Schräge Gläser mit Wasser
  function clip(polyPts, nx, ny, c) { // behält Punkte mit nx*x + ny*y >= c
    const out = [];
    for (let i = 0; i < polyPts.length; i++) {
      const P = polyPts[i], Q = polyPts[(i + 1) % polyPts.length];
      const dp = nx * P[0] + ny * P[1] - c, dq = nx * Q[0] + ny * Q[1] - c;
      if (dp >= 0) out.push(P);
      if ((dp >= 0) !== (dq >= 0)) { const t = dp / (dp - dq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function svgGlaeser() {
    const tilt = 28 * Math.PI / 180, surf = [0, 28, -28, 58];
    let s = '';
    surf.forEach((deg, i) => {
      const bx = 8 + i * 70, cx = bx + 31, cy = 82;
      s += box(bx, 8, 62, 150);
      const rot = ([x, y]) => [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)];
      const glass = [[-16, -42], [16, -42], [16, 42], [-16, 42]].map(rot);
      // Wasser: alles unterhalb der Linie durch die Glasmitte mit Neigung deg
      const a = deg * Math.PI / 180, nx = -Math.sin(a), ny = Math.cos(a);
      const water = clip(glass, nx, ny, nx * cx + ny * cy);
      s += poly(water, `fill="${CYAN}" fill-opacity="0.75"`);
      const [p0, p1, p2, p3] = glass;
      s += `<polyline points="${pts([p0, p3, p2, p1])}" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>`;
      s += tx(cx, 178, 'ABCD'[i], 16);
    });
    return svg('0 0 290 188', s);
  }

  // ---------- schwer ----------

  // 7-Segment-Ziffern
  const SEG = { a: [[3, 0], [27, 0]], b: [[30, 3], [30, 27]], c: [[30, 33], [30, 57]], d: [[3, 60], [27, 60]], e: [[0, 33], [0, 57]], f: [[0, 3], [0, 27]], g: [[3, 30], [27, 30]] };
  const DIG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function seg7(x, y, d) {
    return [...DIG[d]].map(k => { const [[x1, y1], [x2, y2]] = SEG[k]; return line(x + x1, y + y1, x + x2, y + y2, `stroke="${CYAN}" stroke-width="7" stroke-linecap="round"`); }).join('');
  }
  function svgDigitalSpiegel() {
    let s = rect(10, 10, 260, 140, `rx="16" fill="rgba(167,139,250,.14)" stroke="${SOFT}" stroke-width="5"`);
    s += line(30, 30, 60, 22, `stroke="${WHITE}" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"`);
    let d = seg7(40, 50, 1) + seg7(86, 50, 2) + seg7(164, 50, 1) + seg7(210, 50, 5);
    d += `<circle cx="140" cy="66" r="5" fill="${CYAN}"/><circle cx="140" cy="94" r="5" fill="${CYAN}"/>`;
    s += `<g transform="translate(280 0) scale(-1 1)">${d}</g>`;
    s += tx(140, 172, 'Spiegel', 14);
    return svg('0 0 280 182', s);
  }

  // 3 × 3-Buchstabenfeld mit Drehpfeil
  function svgGitterDrehen() {
    const L = ['R', 'E', 'H', 'H', 'A', 'U', 'O', 'R', 'T'], c = 50, x0 = 20, y0 = 20;
    let s = '';
    // Pfeil und „¼“ vor den Karten: sonst färbt die Regel „rect.card ~ .tx“ das ¼ dunkel wie Kartentext
    s += arrow('M 196 30 A 70 70 0 0 1 214 130');
    s += tx(244, 86, '¼', 20);
    L.forEach((ch, i) => {
      const x = x0 + (i % 3) * c, y = y0 + Math.floor(i / 3) * c;
      s += rect(x + 3, y + 3, c - 6, c - 6, `rx="6" class="card"`) + `<text x="${x + c / 2}" y="${y + c / 2 + 10}" text-anchor="middle" font-size="28" font-weight="800" fill="${DARK}">${ch}</text>`;
    });
    return svg('0 0 262 190', arrowDefs + s);
  }

  // Netz einer Dreieckspyramide
  function svgTetraeder() {
    const A = [130, 14], B = [20, 204.5], C = [240, 204.5];
    const m = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    const AB = m(A, B), AC = m(A, C), BC = m(B, C);
    let s = poly([A, B, C], `fill="${CYANF}" stroke="${CYAN}" stroke-width="3.5" stroke-linejoin="round"`);
    s += poly([AB, AC, BC], `fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 6"`);
    return svg('0 0 260 216', s);
  }

  // Windrad mit sechs Flügeln: pink, pink, türkis …
  function svgWindrad() {
    const cx = 120, cy = 105, cols = [PINK, PINK, CYAN, PINK, PINK, CYAN];
    let s = '';
    cols.forEach((col, i) => {
      const a = (-90 + i * 60) * Math.PI / 180, b = a + 42 * Math.PI / 180;
      s += poly([[cx, cy], [cx + 88 * Math.cos(a), cy + 88 * Math.sin(a)], [cx + 58 * Math.cos(b), cy + 58 * Math.sin(b)]], `fill="${col}" stroke="${DARK}" stroke-width="2" stroke-linejoin="round"`);
    });
    s += `<circle cx="${cx}" cy="${cy}" r="9" fill="${GOLD}"/>`;
    return svg('0 0 240 210', s);
  }

  // Original und sechs Kandidaten (2 nur gedreht, 4 gespiegelt)
  const POLY = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2]];
  const pnorm = (c) => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
  const prot = (c) => pnorm(c.map(([x, y]) => [-y, x]));
  const pmir = (c) => pnorm(c.map(([x, y]) => [-x, y]));
  const prots = (c, n) => { let r = c; for (let i = 0; i < n; i++) r = prot(r); return r; };
  // A: gespiegelt · B: ¼ gedreht · C: gespiegelt+¼ · D: gespiegelt+½ · E: ½ gedreht · F: gespiegelt+¾
  const NG_OPTS = [pmir(POLY), prots(POLY, 1), prots(pmir(POLY), 1), prots(pmir(POLY), 2), prots(POLY, 2), prots(pmir(POLY), 3)];
  function polyo(cells, cx, cy, k, fill) {
    const w = Math.max(...cells.map(p => p[0])) + 1, h = Math.max(...cells.map(p => p[1])) + 1;
    return cells.map(([x, y]) => rect(cx - w * k / 2 + x * k, cy - h * k / 2 + y * k, k, k, `fill="${fill}" stroke="${DARK}" stroke-width="2"`)).join('');
  }
  function svgNurGedreht() {
    let s = box(105, 6, 80, 80) + polyo(POLY, 145, 46, 20, GOLD);
    NG_OPTS.forEach((c, i) => {
      const x = 8 + (i % 3) * 92, y = 100 + Math.floor(i / 3) * 96;
      s += box(x, y, 84, 88) + polyo(c, x + 42, y + 50, 18, CYAN) + tx(x + 12, y + 17, 'ABCDEF'[i], 13);
    });
    return svg('0 0 284 296', s);
  }

  // Drei Schritte mit dem F
  function svgKette() {
    let s = box(6, 20, 64, 80) + fShape(38, 60, 'scale(1.2)', PINK);
    const steps = ['¼ drehen', 'spiegeln', '¼ drehen'];
    steps.forEach((t, i) => {
      const x = 76 + i * 64;
      s += arrow(`M ${x} 60 L ${x + 50} 60`) + tx(x + 25, 44, t, 12);
    });
    s += tx(284, 72, '?', 34);
    // senkrechte Spiegelachse als Symbol
    s += line(141, 70, 141, 92, `stroke="${WHITE}" stroke-width="2" stroke-dasharray="3 3"`);
    return svg('0 0 304 116', arrowDefs + s);
  }

  // Wortschilder
  const WOERTER = ['OTTO', 'ANNA', 'TAT', 'EBBE', 'RADAR', 'AHA', 'HUT', 'MAMA'];
  function svgWoerter() {
    let s = '';
    WOERTER.forEach((w, i) => {
      const x = 10 + (i % 2) * 136, y = 8 + Math.floor(i / 2) * 50;
      s += rect(x, y, 126, 42, `rx="8" class="card"`) + ttx(x + 63, y + 31, w, 26, DARK);
    });
    return svg('0 0 272 210', s);
  }

  // ---------- sehr schwer ----------

  // Streifen mit 8 Feldern
  function svgStreifen8() {
    const c = 32, x0 = 12, y0 = 70;
    let s = '';
    for (let i = 0; i < 8; i++) s += rect(x0 + i * c, y0, c, 44, `fill="${CYANF}" stroke="${CYAN}" stroke-width="2.5"`) + tx(x0 + i * c + c / 2, y0 + 30, i + 1, 20);
    s += line(x0 + 4 * c, y0 - 10, x0 + 4 * c, y0 + 54, DASH);
    s += arrow(`M ${x0 + 7 * c} ${y0 - 8} Q ${x0 + 4 * c} ${y0 - 64} ${x0 + 1.2 * c} ${y0 - 10}`);
    return svg('0 0 280 126', arrowDefs + s);
  }

  // Würfelnetz (1-3-2) mit Punkt an einer Ecke
  const NETZ_ECKE = [[0, 0, 4], [0, 1, 2], [1, 1, 6], [2, 1, 1], [2, 2, 5], [3, 2, 3]];
  const NETZ_LAGE = [[0, 0, 3], [1, 0, 1], [1, 1, 5], [2, 1, 2], [3, 1, 6], [3, 2, 4]];
  function svgNetz(cells, dot) {
    const c = 52, x0 = 22, y0 = 14;
    let s = '';
    cells.forEach(([x, y, n]) => { s += rect(x0 + x * c, y0 + y * c, c, c, `rx="3" class="cell"`) + tx(x0 + x * c + c / 2, y0 + y * c + c / 2 + 9, n, 26); });
    if (dot) s += `<circle cx="${x0 + dot[0] * c}" cy="${y0 + dot[1] * c}" r="8" fill="${GOLD}" stroke="${DARK}" stroke-width="2"/>`;
    return svg('0 0 252 186', s);
  }

  // Ansichten von vorn und von rechts
  function svgAnsichtenMax() {
    const k = 26;
    let s = '';
    const view = (x0, hs, label) => {
      let o = line(x0 - 6, 140, x0 + 3 * k + 6, 140, `stroke="${SOFT}" stroke-width="3"`);
      hs.forEach((h, i) => { for (let j = 0; j < h; j++) o += rect(x0 + i * k, 140 - (j + 1) * k, k, k, `fill="${CYAN}" stroke="${DARK}" stroke-width="2"`); });
      return o + tx(x0 + 1.5 * k, 164, label, 14);
    };
    s += view(26, [3, 1, 2], 'von vorn') + view(166, [2, 3, 1], 'von rechts');
    return svg('0 0 280 174', s);
  }

  // Gefaltetes Bündel (dreimal gefaltet) mit zwei Schnitten
  function svgBuendel() {
    // Lagen von unten nach oben (Abschnitt-Nummern 0..7) und Knickseiten aus der Faltung berechnet
    const N = 8, xL = 70, xR = 230, yB = 150, gap = 15;
    const fold = (x) => { let u = x; for (const h of [1 / 2, 1 / 4, 1 / 8]) if (u > h) u = 2 * h - u; return u; };
    const level = {}; [0, 7, 4, 3, 2, 5, 6, 1].forEach((seg, lv) => { level[seg] = lv; });
    const y = (seg) => yB - level[seg] * gap;
    let s = '';
    for (let i = 0; i < N; i++) s += line(xL, y(i), xR, y(i), `stroke="${CYAN}" stroke-width="4" stroke-linecap="round"`);
    for (let i = 0; i < N - 1; i++) {
      const left = fold((i + 1) / N) < 1 / 16;
      const y1 = y(i), y2 = y(i + 1), r = Math.abs(y1 - y2) / 2, x = left ? xL : xR;
      s += `<path d="M ${x} ${y1} A ${r} ${r} 0 0 ${(left ? (y1 > y2 ? 1 : 0) : (y1 > y2 ? 0 : 1))} ${x} ${y2}" fill="none" stroke="${CYAN}" stroke-width="4"/>`;
    }
    for (const xc of [115, 185]) s += line(xc, 20, xc, 170, `stroke="${PINK}" stroke-width="3" stroke-dasharray="7 5"`);
    s += tx(150, 18, 'zwei Schnitte', 13);
    return svg('0 0 300 186', s);
  }

  QUIZ_ADD([
    // ================= leicht =================
    { id: 'b2b-draufsicht-pyramide', fam: 'koerper-aus-ansicht', cat: 'Bilder', type: 'choice',
      q: 'So sieht ein Körper genau von oben aus. Die Linien sind Kanten. Welcher Körper kann es sein?', svg: svgDraufsicht(),
      opts: ['Eine Pyramide', 'Ein Würfel', 'Ein Kegel', 'Ein Zylinder'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Von oben sieht man das Grundquadrat und vier Kanten zur Spitze in der Mitte. Ein Würfel zeigt oben keine Diagonalen, Kegel und Zylinder sind rund.' },
    { id: 'b2b-falten-stern', fam: 'falten-feld-treffen', cat: 'Bilder', type: 'number',
      q: 'Das Blatt wird an der gestrichelten Linie gefaltet: Die linke Hälfte klappt auf die rechte. Auf welcher Zahl liegt der Stern dann?', svg: svgFaltenStern(),
      a: 3, r: [1, 1, 0, 0, 0],
      ex: 'Der Stern liegt direkt links neben der Faltlinie in der mittleren Zeile. Beim Umklappen landet er direkt rechts daneben – auf der 3.' },
    { id: 'b2b-halbes-m', fam: 'spiegeln-ergaenzen', cat: 'Bilder', type: 'text', letters: true,
      q: 'Die Figur wird an der gestrichelten Linie gespiegelt und so ergänzt. Welcher Großbuchstabe entsteht?', svg: svgHalbM(),
      a: 'M', r: [1, 1, 0, 0, 0],
      ex: 'Der senkrechte Strich und die Schräge zur Mitte bekommen rechts ihr Spiegelbild: zwei Striche außen, in der Mitte ein V – ein M.' },
    { id: 'b2b-falten-mass', fam: 'falten-masse', cat: 'Bilder', type: 'number',
      q: 'Ein Rechteck wurde einmal genau in der Mitte gefaltet. Jetzt ist es ein Quadrat mit 10 cm Seitenlänge. Wie viele Zentimeter ist die lange Seite des Rechtecks lang?', svg: svgFaltMass(),
      a: 20, r: [1, 0, 0, 1, 0],
      ex: 'Das Falten in der Mitte halbiert die lange Seite. Aufgefaltet ist sie also doppelt so lang wie die Quadratseite: 2 · 10 cm = 20 cm.' },
    { id: 'b2b-pfeil-see', fam: 'spiegelbild', cat: 'Bilder', type: 'choice',
      q: 'Der Pfeil spiegelt sich im ruhigen See. Wohin zeigt der Pfeil im Spiegelbild?', svg: svgPfeilSee(),
      opts: ['Nach rechts unten', 'Nach rechts oben', 'Nach links unten', 'Nach links oben'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Eine Wasserfläche vertauscht oben und unten, links und rechts bleiben. Aus „nach rechts oben“ wird „nach rechts unten“.' },
    { id: 'b2b-n-vierteldrehung', fam: 'buchstabe-drehen', cat: 'Bilder', type: 'text', letters: true,
      q: 'Das N wird eine Vierteldrehung im Uhrzeigersinn gedreht. Welcher Großbuchstabe ist dann zu sehen?', svg: svgNDreh(),
      a: 'Z', r: [1, 1, 0, 0, 0],
      ex: 'Die beiden senkrechten Striche werden waagrecht – oben und unten. Der Schrägstrich kippt mit und läuft jetzt von rechts oben nach links unten: Aus dem N wird ein Z.' },

    // ================= mittel =================
    { id: 'b2b-quadrat-kippen', fam: 'quadrat-kippen', cat: 'Bilder', type: 'choice',
      q: 'Das Quadrat kippt dreimal nach rechts, jedes Mal über seine rechte untere Ecke. Wo ist der gelbe Punkt danach?', svg: svgKippen(),
      opts: ['Unten links', 'Oben links', 'Oben rechts', 'Unten rechts'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Jedes Kippen ist eine Vierteldrehung im Uhrzeigersinn: Der Punkt wandert von oben links nach oben rechts, dann nach unten rechts und zuletzt nach unten links.' },
    { id: 'b2b-zeiger-klicks', fam: 'zeiger-klicks-135', cat: 'Bilder', type: 'number',
      q: 'Der Zeiger zeigt nach oben. Bei jedem Klick dreht er sich um 135° im Uhrzeigersinn weiter. Nach wie vielen Klicks zeigt er zum ersten Mal wieder nach oben?', svg: svgZeiger(),
      a: 8, r: [2, 1, 1, 1, 1],
      ex: 'Er braucht ein Vielfaches von 360°, das auch eines von 135° ist. Das kleinste ist 1080° = 3 volle Drehungen, also 1080 : 135 = 8 Klicks.' },
    { id: 'b2b-rechteck-achsen', fam: 'spiegelachsen-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Wie viele Spiegelachsen hat dieses Rechteck?', svg: svgRechteck(),
      a: 2, r: [1, 1, 2, 0, 1],
      ex: 'Nur die senkrechte und die waagrechte Mittellinie. Klappt man an einer Diagonale, landen die Ecken nicht aufeinander – das klappt nur beim Quadrat.' },
    { id: 'b2b-karte-verkehrt', fam: 'karte-verdreht', cat: 'Bilder', type: 'choice',
      q: 'Auf dieser Karte zeigt der Nordpfeil nach unten. In welcher Himmelsrichtung liegt der Stern von dir aus?', svg: svgKarte(),
      opts: ['Osten', 'Westen', 'Norden', 'Süden'], a: 0, r: [2, 1, 2, 0, 0],
      ex: 'Die Karte steht auf dem Kopf: Norden ist unten, Süden oben – und Osten deshalb links. Der Stern links von dir liegt im Osten.' },
    { id: 'b2b-drei-ansichten', fam: 'koerper-aus-ansicht', cat: 'Bilder', type: 'choice',
      q: 'Ein Körper sieht von oben wie ein Kreis aus, von vorn und von der Seite wie ein Quadrat. Welcher Körper ist es?', svg: svgDreiAnsichten(),
      opts: ['Ein Zylinder', 'Ein Würfel', 'Ein Kegel', 'Eine Kugel'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Ein Würfel wäre auch von oben eckig, Kugel und Kegel wären von vorn rund oder spitz. Ein Zylinder, der so hoch wie breit ist, passt: oben rund, von vorn und von der Seite quadratisch.' },
    { id: 'b2b-stempel', fam: 'stempel-abdruck', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Oben siehst du die Gummiseite eines Stempels, von unten betrachtet. Welcher Abdruck kann damit auf dem Papier entstehen?', svg: svgStempel(),
      opts: ['A', 'B', 'C', 'D'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Beim Stempeln wird das Bild gespiegelt: Ein spiegelverkehrtes F auf dem Gummi druckt ein richtiges F (A). B, C und D bleiben spiegelverkehrt.' },
    { id: 'b2b-wasserglas', fam: 'wasser-bleibt-waagrecht', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein halb volles Glas Wasser wird schräg gehalten und ruhig festgehalten. Welches Bild zeigt das Wasser richtig?', svg: svgGlaeser(),
      opts: ['A', 'B', 'C', 'D'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Die Wasseroberfläche bleibt immer waagrecht, egal wie das Glas gekippt ist – nur bei A. Bei B liegt sie parallel zum schrägen Glasboden, bei C und D ist sie in andere Richtungen geneigt.' },

    // ================= schwer =================
    { id: 'b2b-gitter-drehen', fam: 'gitter-drehen-lesen', cat: 'Bilder', type: 'text',
      q: 'Das Buchstabenfeld wird eine Vierteldrehung im Uhrzeigersinn gedreht. Welches Wort steht danach in der obersten Reihe, von links nach rechts gelesen?', svg: svgGitterDrehen(),
      a: 'OHR', r: [2, 1, 2, 1, 0],
      ex: 'Bei der Drehung nach rechts wird die linke Spalte zur obersten Reihe – das untere Feld landet ganz links: O, H, R. REH stand vorher oben, HUT käme bei einer Drehung gegen den Uhrzeigersinn.' },
    { id: 'b2b-tetraeder-kanten', fam: 'tetraeder-netz', cat: 'Bilder', type: 'number',
      q: 'Das große Dreieck wird an den gestrichelten Linien gefaltet, bis sich die drei Ecken oben treffen. Wie viele Kanten hat der entstandene Körper?', svg: svgTetraeder(),
      a: 6, r: [2, 1, 2, 1, 0],
      ex: 'Es entsteht eine Dreieckspyramide mit 4 Flächen und 6 Kanten: die 3 Faltlinien und 3 Kanten, an denen je zwei der 6 Randstücke aufeinandertreffen.' },
    { id: 'b2b-windrad', fam: 'drehwinkel-minimal', cat: 'Bilder', type: 'number',
      q: 'Um wie viel Grad musst du das Windrad mindestens drehen, damit es mit allen Farben wieder genau gleich aussieht?', svg: svgWindrad(),
      a: 180, r: [2, 1, 2, 1, 1],
      ex: 'Die Flügel stehen alle 60°, aber die Farbfolge pink, pink, türkis kommt ringsum nur zweimal vor. Erst nach drei Flügeln, also 180°, passt alles wieder.' },
    { id: 'b2b-nur-gedreht', fam: 'shapes-f', cat: 'Bilder', type: 'number',
      q: 'Wie viele der sechs türkisen Figuren sind dieselbe wie die gelbe oben – nur gedreht, nicht gespiegelt?', svg: svgNurGedreht(),
      a: 2, r: [2, 1, 2, 2, 0],
      ex: 'Nur B (Vierteldrehung) und E (halbe Drehung). A, C, D und F sind Spiegelbilder: Dreht man sie so, dass die Öffnung wie oben nach rechts zeigt, liegt der lange Arm unten statt oben.' },
    { id: 'b2b-drehen-spiegeln', fam: 'drehen-spiegeln-kette', cat: 'Bilder', type: 'choice',
      q: 'Eine Figur wird eine Vierteldrehung im Uhrzeigersinn gedreht, dann links und rechts gespiegelt, dann wieder eine Vierteldrehung im Uhrzeigersinn gedreht. Welcher einzelne Schritt hätte dasselbe ergeben?', svg: svgKette(),
      opts: ['Links und rechts spiegeln', 'Oben und unten spiegeln', 'Eine halbe Drehung', 'Gar keiner – sie ist wieder wie vorher'], a: 0, r: [2, 2, 2, 1, 0],
      ex: 'Prüf es mit zwei Pfeilen: Ein Pfeil nach oben wird zu rechts, links und wieder oben. Ein Pfeil nach rechts wird zu unten, unten und dann links. Oben bleibt, rechts wird links – das ist Spiegeln links–rechts.' },
    { id: 'b2b-spiegel-woerter', fam: 'spiegelwort', cat: 'Bilder', type: 'number',
      q: 'Jedes Schild wird in einen Spiegel gehalten, der links und rechts vertauscht. Bei wie vielen Schildern sieht das Spiegelbild genauso aus wie das Schild?', svg: svgWoerter(),
      a: 3, r: [2, 2, 2, 2, 0],
      ex: 'Das Wort muss rückwärts gleich sein und nur aus spiegelgleichen Buchstaben bestehen: OTTO, TAT und AHA. ANNA, EBBE und RADAR scheitern an N, E, B, R und D; HUT und MAMA lauten rückwärts anders.' },

    // ================= sehr schwer =================
    { id: 'b2b-streifen-stapel', fam: 'streifen-falten-stapel', cat: 'Bilder', type: 'number',
      q: 'Der Streifen wird dreimal gefaltet. Jedes Mal klappt die rechte Hälfte genau auf die linke. Welche Nummer hat das Feld, das danach ganz oben liegt?', svg: svgStreifen8(),
      a: 2, r: [3, 2, 2, 2, 0],
      ex: 'Stapel von unten nach oben: nach dem 1. Falten 1-8, dann 1-8-5-4, nach dem 3. Falten 1-8-5-4-3-6-7-2. Die 2 kommt als Letztes obendrauf.' },
    { id: 'b2b-netz-ecke', fam: 'wuerfelnetz-ecke-summe', cat: 'Bilder', type: 'number',
      q: 'Das Netz wird zu einem Würfel gefaltet. An der Ecke mit dem gelben Punkt treffen sich dann drei Flächen. Wie groß ist die Summe ihrer drei Zahlen?', svg: svgNetz(NETZ_ECKE, [0, 0]),
      a: 8, r: [3, 2, 2, 2, 0],
      ex: 'Mit der 6 vorn liegen 2 links, 1 rechts, 4 oben, 5 unten und 3 hinten. Der Punkt ist die Ecke oben rechts hinten: 4 + 1 + 3 = 8.' },
    { id: 'b2b-ansichten-max', fam: 'ansichten-wuerfelzahl', cat: 'Bilder', type: 'number',
      q: 'Ein Bau aus gleich großen Würfeln steht auf einem 3 × 3-Feld. Jeder Würfel liegt auf dem Tisch oder auf einem anderen. Das sind die Ansichten von vorn und von rechts. Aus höchstens wie vielen Würfeln besteht der Bau?', svg: svgAnsichtenMax(),
      a: 14, r: [3, 2, 2, 2, 0],
      ex: 'Auf jedes Feld passt höchstens die kleinere der beiden Höhen aus seiner Spalte (vorn: 3, 1, 2) und seiner Reihe (rechts: 2, 3, 1). Mit diesen Höhen stimmen beide Ansichten, und die Summe ist 5 + 6 + 3 = 14.' },
    { id: 'b2b-streifen-schnitt', fam: 'streifen-schneiden', cat: 'Bilder', type: 'number',
      q: 'Ein langer Papierstreifen wird dreimal hintereinander in der Mitte gefaltet. Dann wird das Bündel an zwei Stellen quer durchgeschnitten. In wie viele Stücke zerfällt der Streifen?', svg: svgBuendel(),
      a: 17, r: [3, 2, 2, 2, 0],
      ex: 'Dreimal Falten ergibt 8 Lagen. Jeder Schnitt trennt alle 8, das sind 16 Schnittstellen im Streifen – und 16 Schnitte zerlegen einen Streifen in 17 Stücke.' },
    { id: 'b2b-netz-lage', fam: 'wuerfelnetz-lage', cat: 'Bilder', type: 'number',
      q: 'Das Netz wird zu einem Würfel gefaltet, die Zahlen außen. Er wird so hingestellt, dass die 3 oben liegt und die 5 nach vorn zeigt. Welche Zahl siehst du rechts?', svg: svgNetz(NETZ_LAGE),
      a: 1, r: [3, 2, 2, 2, 0],
      ex: 'Mit der 2 vorn liegen 5 links, 6 rechts, 1 oben, 3 hinten und 4 unten. Dreht man die 5 nach vorn, wandert die 3 nach links; kippt man sie dann nach oben, landet die 1 rechts.' },
  ]);
})();

// ---- bilder2c.js ----
// Bilderrätsel, Paket 2c (Kategorie „Bilder“): Muster, Matrizen, Bildfolgen, Formenlogik, Bild-Gleichungen.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', DARK = '#1a1240', TILE = '#161b48';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const ln = (x1, y1, x2, y2, extra = '') => `<line class="ln" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra ? ' ' + extra : ''}/>`;
  const box = (x, y, w, h, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${TILE}" stroke="rgba(255,255,255,.35)" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`;
  const qbox = (x, y, w, h) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="none" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="6 4"/>` + tx(x + w / 2, y + h / 2 + 10, '?', 28);
  const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const starPts = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.45 : r;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
  // Zeichen: star | circle | tri | sq | pent | hex
  function sym(kind, cx, cy, r, fill, extra = '') {
    const e = extra ? ' ' + extra : '';
    if (kind === 'star') return `<polygon points="${pts(starPts(cx, cy + r * 0.06, r * 1.05))}" fill="${fill}"${e}/>`;
    if (kind === 'circle') return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.82)}" fill="${fill}"${e}/>`;
    if (kind === 'tri') return `<polygon points="${pts(ngon(cx, cy + r * 0.18, r * 1.02, 3))}" fill="${fill}"${e}/>`;
    if (kind === 'sq') return `<rect x="${f1(cx - r * 0.74)}" y="${f1(cy - r * 0.74)}" width="${f1(r * 1.48)}" height="${f1(r * 1.48)}" fill="${fill}"${e}/>`;
    if (kind === 'pent') return `<polygon points="${pts(ngon(cx, cy + r * 0.06, r * 0.92, 5))}" fill="${fill}"${e}/>`;
    if (kind === 'hex') return `<polygon points="${pts(ngon(cx, cy, r * 0.9, 6))}" fill="${fill}"${e}/>`;
    return '';
  }
  const SC = { star: GOLD, circle: CYAN, tri: PINK };
  // Würfelaugen auf einem Quadrat
  function pips(x, y, size, n, fill = DARK) {
    const q = size / 4, cx = x + size / 2, cy = y + size / 2;
    const P = { tl: [x + q, y + q], tr: [x + 3 * q, y + q], ml: [x + q, cy], mr: [x + 3 * q, cy], bl: [x + q, y + 3 * q], br: [x + 3 * q, y + 3 * q], c: [cx, cy] };
    const L = { 1: ['c'], 2: ['tr', 'bl'], 3: ['tr', 'c', 'bl'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] }[n] || [];
    return L.map(k => `<circle cx="${f1(P[k][0])}" cy="${f1(P[k][1])}" r="${f1(size / 10)}" fill="${fill}"/>`).join('');
  }
  // Pfeil vom Mittelpunkt, Winkel im Uhrzeigersinn ab „oben“
  function needle(cx, cy, len, deg, col, w = 5, head = 11, hw = 7) {
    const a = deg * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a);
    const tipX = cx + len * ux, tipY = cy + len * uy, bx = cx + (len - head) * ux, by = cy + (len - head) * uy;
    return `<line x1="${cx}" y1="${cy}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<polygon points="${pts([[tipX, tipY], [bx - hw * uy, by + hw * ux], [bx + hw * uy, by - hw * ux]])}" fill="${col}"/>`;
  }
  // Streichholz
  function stick(x1, y1, x2, y2) {
    return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#f4d58d" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="${f1(x2)}" cy="${f1(y2)}" r="3.4" fill="#ef4444"/>`;
  }

  // ---------- Grafiken ----------

  // E: Fliesenmuster mit Lücke – je vier Viertelkreise bilden einen Kreis
  function svgKachel() {
    const T = 40, ox = 60, oy = 8, R = 34;
    const quarter = (x, y, corner, col) => {
      const right = corner === 'TR' || corner === 'BR', bottom = corner === 'BL' || corner === 'BR';
      const cx = right ? x + T : x, cy = bottom ? y + T : y, sx = right ? -1 : 1, sy = bottom ? -1 : 1;
      return `<path d="M ${cx} ${cy} L ${cx + sx * R} ${cy} A ${R} ${R} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * R} Z" fill="${col}"/>`;
    };
    const tile = (x, y, corner, col) => `<rect x="${x}" y="${y}" width="${T}" height="${T}" fill="${TILE}" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/>` + quarter(x, y, corner, col);
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = ox + c * T, y = oy + r * T;
      if (r === 2 && c === 1) { s += `<rect x="${x + 2}" y="${y + 2}" width="${T - 4}" height="${T - 4}" fill="none" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>` + tx(x + T / 2, y + T / 2 + 8, '?', 22); continue; }
      const corner = [['BR', 'BL'], ['TR', 'TL']][r % 2][c % 2];
      const col = (Math.floor(r / 2) + Math.floor(c / 2)) % 2 ? CYAN : PINK;
      s += tile(x, y, corner, col);
    }
    const opts = [['BR', CYAN], ['BL', PINK], ['BL', CYAN], ['TR', CYAN]];
    opts.forEach(([cn, col], i) => { const x = 22 + i * 64; s += tile(x, 190, cn, col) + tx(x + T / 2, 254, 'ABCD'[i]); });
    return svg('0 0 280 262', s);
  }

  // E: drei Zeichen rücken weiter
  function svgSymRot() {
    const frames = [['star', 'circle', 'tri'], ['tri', 'star', 'circle'], ['circle', 'tri', 'star']];
    const opts = [['star', 'tri', 'circle'], ['circle', 'star', 'tri'], ['star', 'circle', 'tri'], ['tri', 'circle', 'star']];
    let s = '';
    frames.forEach((f, i) => {
      const y = 6 + i * 50;
      s += box(8, y, 138, 42);
      f.forEach((k, j) => { s += sym(k, 40 + j * 37, y + 21, 14, SC[k]); });
    });
    s += qbox(8, 156, 138, 42);
    opts.forEach((f, i) => {
      const y = 6 + i * 50;
      s += box(166, y, 128, 42) + tx(182, y + 27, 'ABCD'[i], 16);
      f.forEach((k, j) => { s += sym(k, 214 + j * 30, y + 21, 11, SC[k]); });
    });
    return svg('0 0 300 206', s);
  }

  // E: Dominofolge
  function svgDomino() {
    const dom = (x, y, w, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${2 * w}" rx="6" fill="#f8f7ff" stroke="#c7c3f5" stroke-width="2"/>` +
      `<line x1="${x + 5}" y1="${y + w}" x2="${x + w - 5}" y2="${y + w}" stroke="${DARK}" stroke-width="2"/>` + pips(x, y, w, a) + pips(x, y + w, w, b);
    let s = '';
    [[1, 6], [2, 5], [3, 4], [4, 3]].forEach(([a, b], i) => { s += dom(14 + i * 56, 8, 36, a, b); });
    s += qbox(238, 8, 36, 72);
    [[5, 3], [2, 5], [5, 2], [4, 2]].forEach(([a, b], i) => { const x = 28 + i * 66; s += dom(x, 104, 36, a, b) + tx(x + 18, 202, 'ABCD'[i]); });
    return svg('0 0 290 210', s);
  }

  // E: Streifenmuster mit einem Fehler
  function svgMusterFehler() {
    const C = 36, ox = 60, oy = 8, cols = [PINK, CYAN, GOLD];
    const labels = { '0,3': 'A', '3,1': 'B', '1,1': 'C', '4,4': 'D' };
    let s = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      let col = cols[(r + c) % 3];
      if (r === 3 && c === 1) col = GOLD; // Fehler (richtig wäre Türkis)
      s += `<rect x="${ox + c * C}" y="${oy + r * C}" width="${C}" height="${C}" fill="${col}" stroke="${DARK}" stroke-width="2"/>`;
      const L = labels[r + ',' + c];
      if (L) s += `<text x="${ox + c * C + C / 2}" y="${oy + r * C + C / 2 + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="${DARK}">${L}</text>`;
    }
    return svg('0 0 300 196', s);
  }

  // E: Zeile bestimmt die Form, Spalte die Farbe
  function svgZeileSpalte() {
    const C = 56, ox = 66, oy = 6, shapes = ['circle', 'sq', 'tri'], cols = [PINK, CYAN, GOLD];
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const x = ox + c * C, y = oy + r * C;
      if (r === 2 && c === 2) { s += qbox(x + 3, y + 3, C - 6, C - 6); continue; }
      s += `<rect class="cell" x="${x}" y="${y}" width="${C}" height="${C}"/>` + sym(shapes[r], x + C / 2, y + C / 2, 19, cols[c]);
    }
    const opts = [['tri', PINK], ['sq', GOLD], ['tri', CYAN], ['tri', GOLD]];
    opts.forEach(([k, col], i) => { const x = 18 + i * 66; s += box(x, 186, 50, 50) + sym(k, x + 25, 211, 17, col) + tx(x + 25, 258, 'ABCD'[i]); });
    return svg('0 0 300 266', s);
  }

  // E: Zeichen zählen und Werte addieren (4 Sterne, 3 Kreise, 5 Dreiecke)
  function svgSymbolwerte() {
    const order = ['tri', 'star', 'circle', 'tri', 'star', 'tri', 'circle', 'tri', 'star', 'circle', 'tri', 'star'];
    let s = '';
    order.forEach((k, i) => {
      const x = 34 + (i % 6) * 46 + (Math.floor(i / 6) % 2) * 0, y = 34 + Math.floor(i / 6) * 58 + (i % 2) * 12;
      s += sym(k, x, y, 17, SC[k]);
    });
    return svg('0 0 300 150', s);
  }

  // M: Analogie – innen und außen tauschen
  function svgAnalogie() {
    const fig = (x, y, outer, oc, inner, ic) => box(x, y, 62, 62) + sym(outer, x + 31, y + 31, 26, oc) +
      sym(inner, x + 31, y + 33, 10, ic, `stroke="${DARK}" stroke-width="2"`);
    const arr = (x, y) => `<line x1="${x}" y1="${y}" x2="${x + 12}" y2="${y}" stroke="${WHITE}" stroke-width="3"/><polygon points="${x + 18},${y} ${x + 10},${y - 6} ${x + 10},${y + 6}" fill="${WHITE}"/>`;
    let s = fig(4, 8, 'circle', PINK, 'sq', CYAN) + arr(70, 39) + fig(92, 8, 'sq', CYAN, 'circle', PINK);
    s += `<line x1="164" y1="12" x2="164" y2="66" stroke="rgba(255,255,255,.3)" stroke-width="2"/>`;
    s += fig(172, 8, 'tri', GOLD, 'circle', PINK) + arr(238, 39) + qbox(260, 8, 36, 62);
    const opts = [['circle', GOLD, 'tri', PINK], ['circle', PINK, 'tri', GOLD], ['tri', PINK, 'circle', GOLD], ['circle', CYAN, 'tri', GOLD]];
    opts.forEach((o, i) => { const x = 14 + i * 72; s += fig(x, 100, ...o) + tx(x + 31, 184, 'ABCD'[i]); });
    return svg('0 0 300 192', s);
  }

  // M: Punkte-Matrix – links + Mitte = rechts
  function svgPunkteMatrix() {
    const C = 62, ox = 57, oy = 6, M = [[1, 4, 5], [3, 3, 6], [2, 5, null]];
    let s = '';
    M.forEach((row, r) => row.forEach((n, c) => {
      const x = ox + c * C, y = oy + r * C;
      if (n === null) { s += qbox(x + 4, y + 4, C - 8, C - 8); return; }
      s += `<rect class="cell" x="${x}" y="${y}" width="${C}" height="${C}"/>` + pips(x + 4, y + 4, C - 8, n, WHITE);
    }));
    return svg('0 0 300 198', s);
  }

  // M: Kreis, Quadrat, Dreieck – wo gibt es Kreis ∩ Dreieck ohne Quadrat?
  const OVL = {
    A: { c: [24, 30, 17], s: [18, 16, 38], t: [[46, 8], [66, 56], [26, 56]] },
    B: { c: [44, 44, 17], s: [8, 8, 34], t: [[22, 20], [64, 62], [14, 62]] },
    C: { c: [20, 22, 14], s: [18, 30, 34], t: [[54, 8], [66, 62], [38, 62]] },
    D: { c: [46, 26, 17], s: [10, 14, 40], t: [[24, 6], [42, 60], [4, 60]] },
  };
  function svgUeberlapp() {
    let s = '';
    'ABCD'.split('').forEach((k, i) => {
      const p = OVL[k], ox = 2 + i * 76, oy = 4;
      s += `<g transform="translate(${ox},${oy})">` + box(-2, -2, 72, 72) +
        `<rect x="${p.s[0]}" y="${p.s[1]}" width="${p.s[2]}" height="${p.s[2]}" fill="rgba(34,211,238,.18)" stroke="${CYAN}" stroke-width="2.5"/>` +
        `<circle cx="${p.c[0]}" cy="${p.c[1]}" r="${p.c[2]}" fill="rgba(255,122,182,.18)" stroke="${PINK}" stroke-width="2.5"/>` +
        `<polygon points="${pts(p.t)}" fill="rgba(255,201,64,.16)" stroke="${GOLD}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
      s += tx(ox + 34, 96, k);
    });
    return svg('0 0 300 104', s);
  }

  // Gleichungszeile aus Zeichen und Text
  function eqRow(y, items, h = 18) {
    // items: ['star'] | ['txt', '+'] …  – gleichmäßig von links
    let s = '', x = 14;
    for (const it of items) {
      if (it[0] === 'txt') { s += tx(x + 12, y + 8, it[1], 24); x += 26; }
      else if (it[0] === 'num') { s += tx(x + 20, y + 9, it[1], 26); x += 42; }
      else { s += sym(it[0], x + h, y, h, SC[it[0]]); x += 2 * h + 8; }
    }
    return s;
  }

  // M: drei Paarsummen
  function svgPaarsummen() {
    const rows = [[['star'], ['txt', '+'], ['circle'], ['txt', '='], ['num', 14]],
      [['circle'], ['txt', '+'], ['tri'], ['txt', '='], ['num', 11]],
      [['star'], ['txt', '+'], ['tri'], ['txt', '='], ['num', 13]]];
    return svg('0 0 210 156', rows.map((r, i) => eqRow(28 + i * 50, r)).join(''));
  }

  // M: Punkt springt um ein Quadrat (8 Plätze, im Uhrzeigersinn ab oben links)
  const RING8 = [[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.5, 1], [0, 1], [0, 0.5]];
  function ringFrame(x, y, w, pos) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>`;
    RING8.forEach(([u, v], i) => { s += `<circle cx="${f1(x + u * w)}" cy="${f1(y + v * w)}" r="${i === pos ? 8 : 4}" fill="${i === pos ? PINK : '#3a3f72'}"/>`; });
    return s;
  }
  function svgPunktWandert() {
    let s = '';
    [0, 1, 3, 6].forEach((p, i) => { const x = 18 + i * 72; s += ringFrame(x, 14, 44, p) + tx(x + 22, 84, i + 1, 14, 'opacity=".7"'); });
    [1, 2, 4, 7].forEach((p, i) => { const x = 18 + i * 72; s += box(x - 12, 104, 68, 68) + ringFrame(x, 116, 44, p) + tx(x + 22, 194, 'ABCD'[i]); });
    return svg('0 0 300 202', s);
  }

  // M: zwei Pfeile – einer passt nicht
  function svgFehlerFolge() {
    // beide Pfeile gleich lang mit schmaler Spitze, damit sie sich bei 45° Abstand nicht überdecken
    const gold = [0, 90, 180, 270, 0], pink = [90, 45, 0, 225, 270]; // richtig wäre bei C (Index 3) 315°
    let s = '';
    for (let i = 0; i < 5; i++) {
      const x = 2 + i * 60, cx = x + 28, cy = 34;
      s += box(x, 6, 56, 56) + needle(cx, cy, 25, gold[i], GOLD, 4, 8, 4.5) + needle(cx, cy, 25, pink[i], PINK, 4, 8, 4.5) + `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${WHITE}"/>`;
      s += tx(cx, 84, i === 0 ? 'Start' : 'ABCD'[i - 1], i === 0 ? 12 : 16);
    }
    return svg('0 0 300 92', s);
  }

  // M: Perlenkette
  function svgPerlen() {
    const pat = [PINK, PINK, CYAN, GOLD, CYAN];
    let s = `<line x1="6" y1="28" x2="270" y2="28" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`;
    for (let i = 0; i < 12; i++) s += `<circle cx="${16 + i * 21}" cy="28" r="9" fill="${pat[i % 5]}"/>`;
    s += tx(284, 34, '…', 20);
    return svg('0 0 300 54', s);
  }

  // H: Ecken je Zeile und Spalte
  function svgEckenMatrix() {
    const C = 58, ox = 63, oy = 4, M = [['tri', 'pent', 'sq'], ['hex', 'tri', 'tri'], ['tri', null, 'pent']];
    let s = '';
    M.forEach((row, r) => row.forEach((k, c) => {
      const x = ox + c * C, y = oy + r * C;
      if (k === null) { s += qbox(x + 4, y + 4, C - 8, C - 8); return; }
      s += `<rect class="cell" x="${x}" y="${y}" width="${C}" height="${C}"/>` + sym(k, x + C / 2, y + C / 2, 21, GOLD);
    }));
    ['sq', 'tri', 'pent', 'hex'].forEach((k, i) => { const x = 18 + i * 68; s += box(x, 188, 52, 52) + sym(k, x + 26, 214, 18, GOLD) + tx(x + 26, 262, 'ABCD'[i]); });
    return svg('0 0 300 270', s);
  }

  // H: Spirale aus Zeichen
  function svgSpirale() {
    const N = 5, C = 40, ox = 50, oy = 4, cyc = ['star', 'circle', 'tri'];
    const order = []; { let t = 0, b = N - 1, l = 0, r = N - 1;
      while (t <= b && l <= r) {
        for (let c = l; c <= r; c++) order.push([t, c]); t++;
        for (let rr = t; rr <= b; rr++) order.push([rr, r]); r--;
        if (t <= b) { for (let c = r; c >= l; c--) order.push([b, c]); b--; }
        if (l <= r) { for (let rr = b; rr >= t; rr--) order.push([rr, l]); l++; }
      } }
    let s = '';
    order.forEach(([r, c], i) => {
      const x = ox + c * C, y = oy + r * C;
      if (r === 2 && c === 2) { s += `<rect class="cell" x="${x}" y="${y}" width="${C}" height="${C}"/>` + tx(x + C / 2, y + C / 2 + 9, '?', 26); return; }
      const k = cyc[i % 3];
      s += `<rect class="cell" x="${x}" y="${y}" width="${C}" height="${C}"/>` + sym(k, x + C / 2, y + C / 2, 13, SC[k]);
    });
    return svg('0 0 300 208', s);
  }

  // H: Formen als Rechenbefehle (Kreis ×2, Quadrat +3, innen zuerst)
  function nested(cx, cy, kinds, num) {
    // kinds: von außen nach innen, z. B. ['circle', 'sq']
    let s = '', size = 27, prev = null;
    kinds.forEach((k) => {
      if (prev) size *= prev === 'circle' ? (k === 'sq' ? 0.66 : 0.72) : (k === 'circle' ? 0.84 : 0.72);
      s += k === 'circle' ? `<circle cx="${cx}" cy="${cy}" r="${f1(size)}" fill="none" stroke="${PINK}" stroke-width="3"/>`
        : `<rect x="${f1(cx - size)}" y="${f1(cy - size)}" width="${f1(2 * size)}" height="${f1(2 * size)}" fill="none" stroke="${CYAN}" stroke-width="3"/>`;
      prev = k;
    });
    return s + tx(cx, cy + 6, num, 17);
  }
  function svgRechen() {
    const rows = [[['circle'], 4, 8], [['sq'], 4, 7], [['circle', 'sq'], 2, 10], [['circle', 'circle', 'sq'], 1, '?']];
    let s = '';
    rows.forEach(([k, n, v], i) => { const y = 34 + i * 66; s += nested(64, y, k, n) + tx(132, y + 9, '=', 26) + tx(184, y + 10, v, 28); });
    return svg('0 0 236 266', s);
  }

  // H: Dreieck mit Löchern, Schritt 1 bis 4
  function svgSierpinski() {
    const tri = (A, B, C, d, out) => {
      if (d === 0) { out.push(`<polygon points="${pts([A, B, C])}" fill="${PINK}"/>`); return; }
      const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      tri(A, m(A, B), m(A, C), d - 1, out); tri(m(A, B), B, m(B, C), d - 1, out); tri(m(A, C), m(B, C), C, d - 1, out);
    };
    let s = '';
    [0, 1, 2, 3].forEach((d, i) => {
      const ox = 14 + (i % 2) * 150, oy = 8 + Math.floor(i / 2) * 128, w = 122, h = 106;
      const out = []; tri([ox + w / 2, oy], [ox, oy + h], [ox + w, oy + h], d, out);
      s += out.join('') + tx(ox + w / 2, oy + h + 18, i + 1, 14, 'opacity=".75"');
    });
    return svg('0 0 300 262', s);
  }

  // H: zwei Punkte auf einem Ring mit 8 Plätzen
  function svgWanderer() {
    const P = [0, 1, 2], T = [5, 3, 1];
    let s = '';
    for (let i = 0; i < 3; i++) {
      const cx = 52 + i * 98, cy = 50, R = 34;
      s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>`;
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4, x = cx + R * Math.sin(a), y = cy - R * Math.cos(a);
        s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="4" fill="#3a3f72"/>`;
        if (P[i] === k) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${PINK}"/>`;
        if (T[i] === k) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${CYAN}"/>`;
      }
      s += tx(cx, 112, `Bild ${i + 1}`, 14);
    }
    return svg('0 0 300 120', s);
  }

  // H: Vielecke mit allen Diagonalen (Seiten weiß, Diagonalen pink)
  function svgDiagonalen() {
    let s = '';
    [3, 4, 5, 6].forEach((n, i) => {
      const P = ngon(40 + i * 73, 48, 30, n, n === 4 ? -135 : -90);
      for (let a = 0; a < n; a++) for (let b = a + 2; b < n; b++) {
        if (a === 0 && b === n - 1) continue; // Nachbarn: das ist eine Seite
        s += `<line x1="${f1(P[a][0])}" y1="${f1(P[a][1])}" x2="${f1(P[b][0])}" y2="${f1(P[b][1])}" stroke="${PINK}" stroke-width="2.4"/>`;
      }
      s += `<polygon points="${pts(P)}" fill="none" stroke="${WHITE}" stroke-width="2.4" stroke-linejoin="round"/>`;
      P.forEach(([x, y]) => { s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.5" fill="${GOLD}"/>`; });
    });
    return svg('0 0 300 92', s);
  }

  // H: Treppe aus Streichhölzern, 1 bis 3 Stufen
  function svgTreppe() {
    const L = 22, g = 3;
    const stair = (x0, yb, n) => {
      const E = new Set(); let s = '';
      for (let c = 0; c < n; c++) for (let h = 0; h <= c; h++) {
        E.add(`h,${c},${h}`); E.add(`h,${c},${h + 1}`); E.add(`v,${c},${h}`); E.add(`v,${c + 1},${h}`);
      }
      for (const e of E) {
        const [t, a, b] = e.split(','), i = +a, j = +b;
        if (t === 'h') s += stick(x0 + i * L + g, yb - j * L, x0 + (i + 1) * L - g, yb - j * L);
        else s += stick(x0 + i * L, yb - j * L - g, x0 + i * L, yb - (j + 1) * L + g);
      }
      return s;
    };
    let s = stair(14, 84, 1) + stair(62, 84, 2) + stair(140, 84, 3);
    s += tx(25, 106, '1', 14) + tx(84, 106, '2', 14) + tx(173, 106, '3', 14);
    s += tx(262, 70, '…', 26);
    return svg('0 0 300 114', s);
  }

  // S: Lampenreihe (Zweiersystem)
  function svgLampen() {
    let s = '';
    for (let n = 1; n <= 5; n++) {
      const y = 22 + (n - 1) * 42;
      s += tx(34, y + 6, `Bild ${n}`, 13, 'opacity=".75"');
      for (let k = 0; k < 4; k++) {
        const on = (n >> (3 - k)) & 1, x = 98 + k * 40;
        s += on ? `<circle cx="${x}" cy="${y}" r="15" fill="${GOLD}" opacity=".25"/><circle cx="${x}" cy="${y}" r="12" fill="${GOLD}"/>`
          : `<circle cx="${x}" cy="${y}" r="12" fill="#262b5c" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>`;
      }
    }
    return svg('0 0 250 214', s);
  }

  // S: Siebensegment-Negativ – es leuchtet, was der Ziffer fehlt
  const SEG = { 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc' };
  function negDigit(x, y, w, h, d) {
    const gp = 4, hh = h / 2;
    const S = {
      a: [x + gp, y, x + w - gp, y], b: [x + w, y + gp, x + w, y + hh - gp], c: [x + w, y + hh + gp, x + w, y + h - gp],
      d: [x + gp, y + h, x + w - gp, y + h], e: [x, y + hh + gp, x, y + h - gp], f: [x, y + gp, x, y + hh - gp], g: [x + gp, y + hh, x + w - gp, y + hh],
    };
    let s = '';
    for (const k of 'abcdefg') {
      const lit = !SEG[d].includes(k), [x1, y1, x2, y2] = S[k];
      s += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${lit ? GOLD : 'rgba(255,255,255,.2)'}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return s;
  }
  function svgSegment() {
    let s = '';
    [1, 2, 3, 4].forEach((d, i) => { const x = 8 + i * 58; s += box(x, 6, 50, 84) + negDigit(x + 12, 18, 26, 60, d); });
    s += qbox(240, 6, 50, 84);
    return svg('0 0 300 96', s);
  }

  // S: Ballon-Gleichung – Anzahl der Ballons beachten
  function bunch(cx, y, n) {
    const xs = n === 3 ? [-12, 0, 12] : n === 2 ? [-7, 7] : [0];
    const ys = n === 3 ? [4, -6, 4] : [0, 0];
    let s = '';
    xs.forEach((dx, i) => { s += `<line x1="${cx + dx}" y1="${y + ys[i] + 9}" x2="${cx}" y2="${y + 26}" stroke="rgba(255,255,255,.7)" stroke-width="1.4"/>`; });
    xs.forEach((dx, i) => { s += `<ellipse cx="${cx + dx}" cy="${y + ys[i]}" rx="7.5" ry="9.5" fill="${PINK}" stroke="${DARK}" stroke-width="1.5"/>`; });
    return s;
  }
  function svgBallon() {
    let s = '';
    const T = (x, y, t) => tx(x, y + 8, t, 24);
    // Zeile 1: B3 + B3 + B3 = 18
    let y = 18;
    s += bunch(30, y, 3) + T(62, y + 4, '+') + bunch(94, y, 3) + T(126, y + 4, '+') + bunch(158, y, 3) + T(192, y + 4, '=') + tx(232, y + 13, 18, 26);
    // Zeile 2: B3 + ★ + ★ = 16
    y = 72;
    s += bunch(30, y, 3) + T(62, y + 4, '+') + sym('star', 94, y + 4, 15, GOLD) + T(126, y + 4, '+') + sym('star', 158, y + 4, 15, GOLD) + T(192, y + 4, '=') + tx(232, y + 13, 16, 26);
    // Zeile 3: B2 + ★ × B3 = ?
    y = 126;
    s += bunch(30, y, 2) + T(62, y + 4, '+') + sym('star', 94, y + 4, 15, GOLD) + T(126, y + 4, '×') + bunch(158, y, 3) + T(192, y + 4, '=') + tx(232, y + 13, '?', 26);
    return svg('0 0 260 168', s);
  }

  // S: Mobile mit Hebelarmen
  function svgMobile() {
    const u = 30, P = 180, yTop = 34, yLow = 96;
    const dots = (x0, n, y) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * u}" cy="${y}" r="3.5" fill="${GOLD}"/>`).join('');
    let s = `<line x1="${P}" y1="4" x2="${P}" y2="${yTop}" stroke="${WHITE}" stroke-width="2"/>`;
    // obere Stange: links 3 Einheiten (Unterstange), rechts 2 Einheiten (Stern)
    s += `<line x1="${P - 3 * u}" y1="${yTop}" x2="${P + 2 * u}" y2="${yTop}" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>` + dots(P - 3 * u, 6, yTop);
    s += `<circle cx="${P}" cy="${yTop}" r="5" fill="${WHITE}"/>`;
    s += `<line x1="${P + 2 * u}" y1="${yTop}" x2="${P + 2 * u}" y2="${yTop + 34}" stroke="${WHITE}" stroke-width="1.6"/>` + sym('star', P + 2 * u, yTop + 52, 18, GOLD);
    // untere Stange hängt bei P − 3u: links 2 Einheiten Kreis, rechts 3 Einheiten Dreieck
    const Q = P - 3 * u;
    s += `<line x1="${Q}" y1="${yTop}" x2="${Q}" y2="${yLow}" stroke="${WHITE}" stroke-width="1.6"/>`;
    s += `<line x1="${Q - 2 * u}" y1="${yLow}" x2="${Q + 3 * u}" y2="${yLow}" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>` + dots(Q - 2 * u, 6, yLow);
    s += `<circle cx="${Q}" cy="${yLow}" r="5" fill="${WHITE}"/>`;
    s += `<line x1="${Q - 2 * u}" y1="${yLow}" x2="${Q - 2 * u}" y2="${yLow + 30}" stroke="${WHITE}" stroke-width="1.6"/>` + sym('circle', Q - 2 * u, yLow + 46, 19, CYAN);
    s += tx(Q - 2 * u, yLow + 52, '6 g', 13, `fill="${DARK}" style="fill:${DARK}"`);
    s += `<line x1="${Q + 3 * u}" y1="${yLow}" x2="${Q + 3 * u}" y2="${yLow + 30}" stroke="${WHITE}" stroke-width="1.6"/>` + sym('tri', Q + 3 * u, yLow + 48, 19, PINK);
    return svg('0 0 280 170', s);
  }

  // S: Sechseck-Fliese aus 6 Dreiecken
  function hexTile(cx, cy, R, bits) {
    const V = ngon(cx, cy, R, 6, -90);
    let s = '';
    for (let i = 0; i < 6; i++) {
      const a = V[i], b = V[(i + 1) % 6];
      s += `<polygon points="${pts([[cx, cy], a, b])}" fill="${bits[i] ? PINK : CYAN}" stroke="${DARK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    return s;
  }
  function svgFliesen() {
    const A = [1, 1, 0, 1, 0, 0], B = [0, 1, 1, 0, 1, 0]; // B = A um 60° gedreht
    let s = hexTile(70, 56, 46, A) + tx(150, 66, '=', 30) + hexTile(230, 56, 46, B);
    s += tx(150, 122, 'gleiche Fliese, nur gedreht', 13, 'opacity=".75"');
    return svg('0 0 300 130', s);
  }

  // S: Spiegelachse mit möglichst wenig neuen Feldern
  function svgSymmetrie() {
    const on = ['0,0', '0,1', '0,2', '0,3', '1,0', '1,2', '2,0'], C = 44, ox = 62, oy = 6;
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      s += `<rect x="${ox + c * C}" y="${oy + r * C}" width="${C}" height="${C}" fill="${on.includes(r + ',' + c) ? PINK : '#f3f4ff'}" stroke="${DARK}" stroke-width="2.5"/>`;
    }
    return svg('0 0 300 188', s);
  }

  QUIZ_ADD([
    // ================= leicht =================
    { id: 'b2c-kachel-luecke', fam: 'kachel-luecke', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Fliese gehört in die Lücke?', svg: svgKachel(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 0, 0, 0],
      ex: 'Je vier Fliesen bilden einen Kreis, pink und türkis wechseln schachbrettartig. In die Lücke gehört ein türkiser Viertelkreis mit Ecke unten links: C.' },
    { id: 'b2c-symbole-rotieren', fam: 'symbole-rotieren', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Reihe gehört an die Stelle des Fragezeichens?', svg: svgSymRot(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 0, 0, 0],
      ex: 'Von Reihe zu Reihe rückt jedes Zeichen einen Platz nach rechts, das rechte springt nach vorn. Nach drei Schritten steht wieder Stern, Kreis, Dreieck da.' },
    { id: 'b2c-domino-folge', fam: 'domino-folge', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welcher Dominostein setzt die Reihe fort?', svg: svgDomino(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 0, 0, 0],
      ex: 'Oben kommt jedes Mal ein Auge dazu (1, 2, 3, 4 – also 5), unten fällt eins weg (6, 5, 4, 3 – also 2).' },
    { id: 'b2c-muster-fehler', fam: 'fehler-im-muster', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'In genau einem der markierten Felder stimmt das Muster nicht. In welchem?', svg: svgMusterFehler(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 1, 0, 0, 0],
      ex: 'Die Farben laufen in schrägen Streifen pink – türkis – gelb. Im Feld B müsste Türkis stehen, es ist aber gelb.' },
    { id: 'b2c-matrix-zeile-spalte', fam: 'matrix-3x3', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Feld gehört an die Stelle des Fragezeichens?', svg: svgZeileSpalte(),
      opts: ['A', 'B', 'C', 'D'], a: 3, r: [1, 1, 0, 0, 0],
      ex: 'Jede Zeile hat ihre Form (Kreis, Quadrat, Dreieck), jede Spalte ihre Farbe (pink, türkis, gelb). Unten rechts fehlt also ein gelbes Dreieck.' },
    { id: 'b2c-symbolwerte', fam: 'symbolwerte-zaehlen', cat: 'Bilder', type: 'number',
      q: 'Ein Stern ist 3 wert, ein Kreis 2 und ein Dreieck 1. Wie viel sind alle Zeichen im Bild zusammen wert?', svg: svgSymbolwerte(),
      a: 23, r: [1, 0, 0, 2, 0],
      ex: '4 Sterne × 3 = 12, 3 Kreise × 2 = 6 und 5 Dreiecke × 1 = 5. Zusammen 23.' },

    // ================= mittel =================
    { id: 'b2c-formen-analogie', fam: 'formen-analogie', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Links wird aus dem ersten Bild das zweite. Was wird nach derselben Regel aus dem gelben Dreieck?', svg: svgAnalogie(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 1, 1, 0, 0],
      ex: 'Außen- und Innenform tauschen die Plätze, jede behält dabei ihre Farbe. Also wird der pinke Kreis groß und das gelbe Dreieck klein.' },
    { id: 'b2c-punkte-addieren', fam: 'matrix-punkte-summe', cat: 'Bilder', type: 'number',
      q: 'Wie viele Punkte gehören in das leere Feld?', svg: svgPunkteMatrix(),
      a: 7, r: [2, 1, 0, 1, 0],
      ex: 'In jeder Zeile ergeben die Punkte links und in der Mitte zusammen die Punkte rechts: 1 + 4 = 5, 3 + 3 = 6, also 2 + 5 = 7.' },
    { id: 'b2c-ueberlapp-bereich', fam: 'mengen-bild', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'In welchem Bild gibt es eine Stelle, die im Kreis <b>und</b> im Dreieck liegt, aber <b>nicht</b> im Quadrat?', svg: svgUeberlapp(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 1, 1, 0, 0],
      ex: 'Nur in B ragt die Überlappung von Kreis und Dreieck unten rechts aus dem Quadrat heraus. In A und D liegt sie ganz im Quadrat, in C berühren sich Kreis und Dreieck gar nicht.' },
    { id: 'b2c-symbol-paarsummen', fam: 'symbol-paarsummen', cat: 'Bilder', type: 'number',
      q: 'Gleiche Zeichen haben gleiche Werte. Welchen Wert hat der Kreis?', svg: svgPaarsummen(),
      a: 6, r: [2, 1, 0, 2, 0],
      ex: 'Alle drei Zeilen zusammen enthalten jedes Zeichen zweimal: 14 + 11 + 13 = 38, also sind Stern, Kreis und Dreieck zusammen 19. Ohne Stern + Dreieck (13) bleibt für den Kreis 6.' },
    { id: 'b2c-punkt-wandert', fam: 'punkt-wandert', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Der Punkt wandert nach einer Regel um das Quadrat. Wo steht er im nächsten Bild?', svg: svgPunktWandert(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 1, 1, 1, 0],
      ex: 'Der Punkt springt im Uhrzeigersinn erst 1, dann 2, dann 3 Plätze weiter – jetzt also 4: von unten links über links Mitte, oben links und oben Mitte nach oben rechts.' },
    { id: 'b2c-fehler-in-folge', fam: 'fehler-im-muster', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein Bild hält sich nicht an die Regel der Reihe. Welches?', svg: svgFehlerFolge(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 1, 1, 1, 0],
      ex: 'Der gelbe Pfeil dreht sich jedes Mal eine Vierteldrehung im Uhrzeigersinn, der pinke eine Achteldrehung gegen den Uhrzeigersinn. In C müsste der pinke Pfeil nach links oben zeigen, nicht nach links unten.' },
    { id: 'b2c-perlen-periode', fam: 'farbfolge', cat: 'Bilder', type: 'number',
      q: 'Die Perlenkette geht immer nach demselben Muster weiter. Wie viele der ersten 52 Perlen sind pink?', svg: svgPerlen(),
      a: 22, r: [2, 1, 1, 2, 0],
      ex: 'Pink, pink, türkis, gelb, türkis wiederholt sich alle 5 Perlen. 50 Perlen sind 10 Durchgänge mit je 2 pinken = 20, und die Perlen 51 und 52 sind wieder pink: 22.' },

    // ================= schwer =================
    { id: 'b2c-ecken-zeilensumme', fam: 'ecken-zeilensumme', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Form gehört an die Stelle des Fragezeichens?', svg: svgEckenMatrix(),
      opts: ['A', 'B', 'C', 'D'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'In jeder Zeile und jeder Spalte haben die Formen zusammen 12 Ecken, z. B. 3 + 5 + 4 und 6 + 3 + 3. Unten fehlen 12 − 3 − 5 = 4 Ecken: ein Quadrat.' },
    { id: 'b2c-symbol-spirale', fam: 'symbol-spirale', cat: 'Bilder', type: 'choice',
      q: 'Welches Zeichen gehört in die Mitte?', svg: svgSpirale(),
      opts: ['Stern', 'Kreis', 'Dreieck'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'Lies das Feld als Spirale: Oben links beginnend geht es im Uhrzeigersinn nach innen, immer Stern, Kreis, Dreieck. Das 25. Feld, die Mitte, ist wieder ein Stern.' },
    { id: 'b2c-formen-rechenbefehle', fam: 'formen-rechenbefehle', cat: 'Bilder', type: 'number',
      q: 'Jede Form verändert die Zahl, die in ihr steht, immer auf dieselbe Weise. Welche Zahl ergibt das letzte Bild?', svg: svgRechen(),
      a: 16, r: [3, 2, 1, 2, 0],
      ex: 'Der Kreis verdoppelt, das Quadrat zählt 3 dazu – und zuerst wirkt die innerste Form (Zeile 3: 2 + 3 = 5, verdoppelt 10). Unten: 1 + 3 = 4, verdoppelt 8, noch einmal verdoppelt 16.' },
    { id: 'b2c-zwei-wanderer', fam: 'zwei-wanderer', cat: 'Bilder', type: 'number',
      q: 'Beide Punkte springen von Bild zu Bild immer gleich weit, jeder in seine Richtung. In welchem Bild stehen sie zum ersten Mal auf demselben Platz?', svg: svgWanderer(),
      a: 8, r: [3, 1, 1, 2, 0],
      ex: 'Pink springt 1 Platz im Uhrzeigersinn, Türkis 2 Plätze dagegen. Im Uhrzeigersinn gezählt liegt Türkis zuerst 5 Plätze vor Pink, danach 2, 7, 4, 1, 6, 3 – und in Bild 8 sind es 0 Plätze: beide stehen links oben.' },
    { id: 'b2c-zehneck-diagonalen', fam: 'vieleck-diagonalen', cat: 'Bilder', type: 'number',
      q: 'Pink eingezeichnet sind alle Diagonalen – Linien zwischen zwei Ecken, die nicht nebeneinanderliegen. Wie viele Diagonalen hat ein Vieleck mit 10 Ecken?', svg: svgDiagonalen(),
      a: 35, r: [3, 1, 1, 2, 1],
      ex: 'Von jeder der 10 Ecken gehen Diagonalen zu allen anderen außer den beiden Nachbarn: 7. Jede Diagonale hat zwei Enden, also 10 × 7 : 2 = 35. Die Bilder zeigen 0, 2, 5, 9 – weiter geht es mit 14, 20, 27, 35.' },
    { id: 'b2c-sierpinski-loecher', fam: 'sierpinski-loecher', cat: 'Bilder', type: 'number',
      q: 'Die Figur entsteht Schritt für Schritt nach derselben Regel. Wie viele dreieckige Löcher (große und kleine zusammen) hat sie im 5. Schritt?', svg: svgSierpinski(),
      a: 40, r: [3, 2, 1, 2, 0],
      ex: 'In jedem Schritt bekommt jedes volle pinke Dreieck in der Mitte ein Loch, und es bleiben dreimal so viele volle Dreiecke. Die Löcher: 0, 1, 1 + 3 = 4, 4 + 9 = 13 und im 5. Schritt 13 + 27 = 40.' },
    { id: 'b2c-hoelzer-treppe', fam: 'wachsende-figur', cat: 'Bilder', type: 'number',
      q: 'Die Treppe aus Streichhölzern bekommt immer eine Stufe mehr. Wie viele Streichhölzer braucht die Treppe mit 10 Stufen?', svg: svgTreppe(),
      a: 130, r: [3, 1, 1, 2, 0],
      ex: 'Die Treppen brauchen 4, 10 und 18 Hölzer – jede neue Stufe kostet 2 mehr als die vorige (+6, +8, +10 …). Für 10 Stufen: 4 + 6 + 8 + … + 22 = 130.' },

    // ================= sehr schwer =================
    { id: 'b2c-binaer-lampen', fam: 'lampen-code', cat: 'Bilder', type: 'number',
      q: 'Die Lampenreihe folgt einer festen Regel. Im wievielten Bild leuchten zum ersten Mal alle vier Lampen?', svg: svgLampen(),
      a: 15, r: [2, 3, 1, 2, 1],
      ex: 'Die Lampen zählen im Zweiersystem: Die rechte steht für 1, die nächsten für 2, 4 und 8. Bild 5 = 4 + 1. Alle vier leuchten erst bei 8 + 4 + 2 + 1 = 15.' },
    { id: 'b2c-segment-negativ', fam: 'segment-negativ', cat: 'Bilder', type: 'number',
      q: 'Wie viele Striche leuchten in der nächsten Anzeige?', svg: svgSegment(),
      a: 2, r: [2, 4, 1, 1, 0],
      ex: 'Die dunklen Striche zeigen die Ziffern 1, 2, 3, 4 – es leuchtet jeweils der Rest. Als Nächstes kommt die 5. Ihr fehlen nur die Striche rechts oben und links unten, also leuchten 2.' },
    { id: 'b2c-ballon-gleichung', fam: 'fruit-eq', cat: 'Bilder', type: 'number',
      q: 'Gleiche Zeichen haben gleiche Werte, und jeder einzelne Ballon zählt gleich viel. Welche Zahl gehört an die Stelle des Fragezeichens?', svg: svgBallon(),
      a: 34, r: [3, 1, 3, 2, 0],
      ex: 'Drei Ballons sind 6 wert (18 : 3), ein Ballon also 2, und ein Stern 5 ((16 − 6) : 2). Unten hängen nur 2 Ballons (4), und Punkt vor Strich: 4 + 5 × 6 = 34.' },
    { id: 'b2c-mobile', fam: 'mobile-hebel', cat: 'Bilder', type: 'number',
      q: 'Das Mobile hängt im Gleichgewicht. Stangen und Fäden wiegen nichts, die Punkte auf den Stangen haben gleiche Abstände. Der Kreis wiegt 6 g. Wie viele Gramm wiegt der Stern?', svg: svgMobile(),
      a: 15, r: [3, 2, 2, 2, 1],
      ex: 'Im Gleichgewicht ist Gewicht mal Abstand auf beiden Seiten gleich. Unten: 6 g × 2 = Dreieck × 3, das Dreieck wiegt 4 g, beide zusammen 10 g. Oben: 10 g × 3 = Stern × 2, also 15 g.' },
    { id: 'b2c-fliesen-drehgleich', fam: 'fliesen-drehgleich', cat: 'Bilder', type: 'number',
      q: 'Jede Fliese besteht aus sechs Dreiecken: genau drei pinkfarbenen und drei türkisfarbenen. Fliesen, die durch Drehen gleich aussehen, zählen als eine; umdrehen geht nicht. Wie viele verschiedene Fliesen gibt es?', svg: svgFliesen(),
      a: 4, r: [2, 2, 2, 1, 0],
      ex: 'Zähle rundherum, wie viele türkisfarbene Dreiecke zwischen je zwei pinkfarbenen liegen: 3, 0, 0 (alle pinkfarbenen nebeneinander), 1, 1, 1 (abwechselnd) oder 2, 1, 0 – das letzte rechts- oder linksherum, und diese Spiegelbilder werden durch Drehen nicht gleich. Andere Aufteilungen der 3 gibt es nicht, also 1 + 1 + 2 = 4.' },
    { id: 'b2c-symmetrie-minimal', fam: 'symmetrie-minimal', cat: 'Bilder', type: 'number',
      q: 'Wie viele weiße Felder musst du mindestens pink färben, damit das ganze Quadrat spiegelsymmetrisch ist?', svg: svgSymmetrie(),
      a: 2, r: [3, 2, 2, 2, 0],
      ex: 'Mögliche Spiegelachsen sind die Mittellinien und die Diagonalen. Senkrecht bräuchte es 3 Felder, waagrecht 5, an der Diagonale von rechts oben nach links unten 5 – an der Diagonale von links oben nach rechts unten nur 2: das Feld links unten und das Feld in Zeile 3, Spalte 2.' },
  ]);
})();

// ---- bildlogik.js ----
// Bildlogik (Kategorie „Bilder“, Präfix p-) – Antworten sind Buchstaben/Optionen oder Wörter, keine Zahlen.
(function () {
  const { svg, gearPath } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240',
    GREEN = '#34d399', BROWN = '#c08457', RED = '#ff4d6d', SOFT = '#b9bde8';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const ln = (x1, y1, x2, y2, extra = '') => `<line class="ln" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra ? ' ' + extra : ''}/>`;
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}"${extra.includes('text-anchor') ? '' : ' text-anchor="middle"'} font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const path = (d, extra) => `<path d="${d}" ${extra}/>`;
  const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const box = (x, y, w, h) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="rgba(255,255,255,.05)" stroke="${VIOLET}" stroke-width="2"/>`;
  const L = 'ABCDEFGH';

  // ---------- Piktogramme ----------
  function iconTree(cx, cy, s = 1) {
    return `<rect x="${f1(cx - 7 * s)}" y="${f1(cy + 4 * s)}" width="${f1(14 * s)}" height="${f1(34 * s)}" fill="${BROWN}"/>` +
      `<circle cx="${f1(cx)}" cy="${f1(cy - 18 * s)}" r="${f1(24 * s)}" fill="${GREEN}"/>` +
      `<circle cx="${f1(cx - 20 * s)}" cy="${f1(cy)}" r="${f1(16 * s)}" fill="${GREEN}"/>` +
      `<circle cx="${f1(cx + 20 * s)}" cy="${f1(cy)}" r="${f1(16 * s)}" fill="${GREEN}"/>`;
  }
  function iconHouse(cx, cy, s = 1) {
    return `<rect x="${f1(cx - 26 * s)}" y="${f1(cy - 6 * s)}" width="${f1(52 * s)}" height="${f1(44 * s)}" fill="${CYAN}"/>` +
      poly([[cx - 34 * s, cy - 4 * s], [cx, cy - 36 * s], [cx + 34 * s, cy - 4 * s]], `fill="${PINK}"`) +
      `<rect x="${f1(cx - 7 * s)}" y="${f1(cy + 14 * s)}" width="${f1(14 * s)}" height="${f1(24 * s)}" fill="${DARK}"/>` +
      `<rect x="${f1(cx + 10 * s)}" y="${f1(cy + 2 * s)}" width="${f1(10 * s)}" height="${f1(10 * s)}" fill="${DARK}"/>`;
  }
  function iconFish(cx, cy, s = 1) {
    return poly([[cx + 20 * s, cy], [cx + 42 * s, cy - 16 * s], [cx + 42 * s, cy + 16 * s]], `fill="${GOLD}"`) +
      `<ellipse cx="${f1(cx - 4 * s)}" cy="${f1(cy)}" rx="${f1(30 * s)}" ry="${f1(17 * s)}" fill="${GOLD}"/>` +
      `<circle cx="${f1(cx - 20 * s)}" cy="${f1(cy - 4 * s)}" r="${f1(3.5 * s)}" fill="${DARK}"/>` +
      path(`M ${f1(cx - 2 * s)} ${f1(cy - 12 * s)} Q ${f1(cx + 6 * s)} ${f1(cy)} ${f1(cx - 2 * s)} ${f1(cy + 12 * s)}`, `fill="none" stroke="${DARK}" stroke-width="2"`);
  }
  function iconClock(cx, cy, r = 30) {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${WHITE}" stroke="${VIOLET}" stroke-width="4"/>`;
    for (let i = 0; i < 12; i += 3) {
      const a = i * Math.PI / 6;
      s += `<line x1="${f1(cx + r * 0.72 * Math.sin(a))}" y1="${f1(cy - r * 0.72 * Math.cos(a))}" x2="${f1(cx + r * 0.88 * Math.sin(a))}" y2="${f1(cy - r * 0.88 * Math.cos(a))}" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`;
    }
    s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${f1(cy - r * 0.62)}" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<line x1="${cx}" y1="${cy}" x2="${f1(cx + r * 0.42)}" y2="${f1(cy + r * 0.1)}" stroke="${DARK}" stroke-width="4.5" stroke-linecap="round"/>`;
    return s + `<circle cx="${cx}" cy="${cy}" r="3" fill="${PINK}"/>`;
  }
  function iconHand(cx, cy, s = 1) {
    const sk = `fill="#f5c9a0" stroke="${BROWN}" stroke-width="1.5"`;
    let o = `<rect x="${f1(cx - 18 * s)}" y="${f1(cy - 6 * s)}" width="${f1(36 * s)}" height="${f1(34 * s)}" rx="${f1(9 * s)}" ${sk}/>`;
    [[-15, 30], [-5, 36], [5, 38], [15, 32]].forEach(([dx, h]) => {
      o += `<rect x="${f1(cx + (dx - 4.5) * s)}" y="${f1(cy - (h - 4) * s)}" width="${f1(9 * s)}" height="${f1(h * s)}" rx="${f1(4.5 * s)}" ${sk}/>`;
    });
    o += `<rect x="${f1(cx - 24 * s)}" y="${f1(cy - 2 * s)}" width="${f1(10 * s)}" height="${f1(26 * s)}" rx="${f1(5 * s)}" transform="rotate(-32 ${f1(cx - 18 * s)} ${f1(cy + 22 * s)})" ${sk}/>`;
    o += `<rect x="${f1(cx - 17 * s)}" y="${f1(cy - 2 * s)}" width="${f1(34 * s)}" height="${f1(28 * s)}" rx="${f1(8 * s)}" fill="#f5c9a0"/>`;
    return o;
  }
  function iconEgg(cx, cy, s = 1) {
    return path(`M ${f1(cx)} ${f1(cy - 30 * s)} C ${f1(cx + 22 * s)} ${f1(cy - 30 * s)} ${f1(cx + 26 * s)} ${f1(cy + 26 * s)} ${f1(cx)} ${f1(cy + 26 * s)} C ${f1(cx - 26 * s)} ${f1(cy + 26 * s)} ${f1(cx - 22 * s)} ${f1(cy - 30 * s)} ${f1(cx)} ${f1(cy - 30 * s)} Z`, `fill="#fff4dc" stroke="${BROWN}" stroke-width="2"`);
  }
  function iconRing(cx, cy, s = 1) {
    return `<circle cx="${cx}" cy="${f1(cy + 8 * s)}" r="${f1(20 * s)}" fill="none" stroke="${GOLD}" stroke-width="${f1(6 * s)}"/>` +
      poly([[cx, cy - 26 * s], [cx + 11 * s, cy - 16 * s], [cx, cy - 6 * s], [cx - 11 * s, cy - 16 * s]], `fill="${CYAN}" stroke="${WHITE}" stroke-width="1.5"`);
  }

  // ---------- Grafiken: leicht/mittel ----------

  // Baum + Haus
  function svgBaumHaus() {
    return svg('0 0 280 120', iconTree(70, 54, 1.05) + tx(140, 72, '+', 40) + iconHouse(210, 62, 1.15));
  }

  // Schattenlängen: alle Schatten so lang wie der Pfahl hoch ist – außer einem
  function svgSchatten() {
    const g = 150;
    const sy = 30; // Sonne hoch links: Schatten ≈ 0,6 × Pfahlhöhe entspricht etwa 60° Sonnenhöhe
    let s = `<rect x="8" y="${g}" width="284" height="10" fill="rgba(255,255,255,.06)"/><circle cx="30" cy="${sy}" r="14" fill="${GOLD}"/>`;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      s += `<line x1="${f1(30 + 18 * Math.cos(a))}" y1="${f1(sy + 18 * Math.sin(a))}" x2="${f1(30 + 25 * Math.cos(a))}" y2="${f1(sy + 25 * Math.sin(a))}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
    }
    const posts = [[60, 50, 30], [126, 90, 20], [192, 70, 42], [250, 34, 20]]; // Schatten = 0,6 × Höhe, nur B zu kurz
    posts.forEach(([x, h, sl], i) => {
      s += poly([[x + 6, g], [x + 6 + sl, g], [x + 6 + sl, g + 7], [x + 6, g + 7]], `fill="#5a5296"`);
      s += `<rect x="${x - 6}" y="${g - h}" width="12" height="${h}" fill="${CYAN}"/>`;
      s += tx(x, g + 30, L[i]);
    });
    s += ln(8, g, 292, g, 'stroke-width="2"');
    return svg('0 0 300 186', s);
  }

  // Roboter und Schattenrisse
  function robot(cx, cy, { antL = true, armRUp = true, armLUp = false, fill = null } = {}) {
    const c = (k) => fill || k;
    let s = '';
    const ax = antL ? cx - 11 : cx + 11;
    s += `<line x1="${ax}" y1="${cy - 34}" x2="${ax}" y2="${cy - 46}" stroke="${c(SOFT)}" stroke-width="3"/><circle cx="${ax}" cy="${cy - 48}" r="4.5" fill="${c(PINK)}"/>`;
    s += `<rect x="${cx - 16}" y="${cy - 36}" width="32" height="24" rx="4" fill="${c(CYAN)}"/>`;
    if (!fill) s += `<circle cx="${cx - 7}" cy="${cy - 25}" r="3.5" fill="${DARK}"/><circle cx="${cx + 7}" cy="${cy - 25}" r="3.5" fill="${DARK}"/>`;
    s += `<rect x="${cx - 20}" y="${cy - 10}" width="40" height="34" rx="4" fill="${c(VIOLET)}"/>`;
    const arm = (side, up) => up
      ? `<rect x="${side < 0 ? cx - 29 : cx + 21}" y="${cy - 52}" width="8" height="46" rx="4" fill="${c(GOLD)}"/>`
      : `<rect x="${side < 0 ? cx - 29 : cx + 21}" y="${cy - 8}" width="8" height="30" rx="4" fill="${c(GOLD)}"/>`;
    s += arm(-1, armLUp) + arm(1, armRUp);
    s += `<rect x="${cx - 15}" y="${cy + 24}" width="9" height="18" fill="${c(SOFT)}"/><rect x="${cx + 6}" y="${cy + 24}" width="9" height="18" fill="${c(SOFT)}"/>`;
    return s;
  }
  function svgSilhouette() {
    let s = robot(150, 62);
    const opts = [
      { antL: false, armRUp: false, armLUp: true },  // gespiegelt
      { antL: true, armRUp: true, armLUp: false },   // richtig
      { antL: true, armRUp: false, armLUp: true },   // falscher Arm
      { antL: false, armRUp: true, armLUp: false },  // Antenne falsch
    ];
    opts.forEach((o, i) => {
      const cx = 40 + i * 73;
      s += robot(cx, 176, { ...o, fill: '#6d63c9' }) + tx(cx, 244, L[i]);
    });
    return svg('0 0 300 254', s);
  }

  // Ecken werden der Reihe nach abgeschnitten
  function cutSquare(cx, cy, k, col, sz = 46) {
    const h = sz / 2, c = 14;
    const corners = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]];
    const p = [];
    corners.forEach(([x, y], i) => {
      if (!k.includes(i)) { p.push([x, y]); return; }
      const prev = corners[(i + 3) % 4], next = corners[(i + 1) % 4];
      const toward = (a, b) => [a[0] + Math.sign(b[0] - a[0]) * c, a[1] + Math.sign(b[1] - a[1]) * c];
      p.push(toward([x, y], prev), toward([x, y], next));
    });
    return poly(p, `fill="${col}"`);
  }
  function svgEckenFolge() {
    let s = '';
    const seq = [[[], PINK], [[0], CYAN], [[0, 1], PINK], [[0, 1, 2], CYAN]];
    seq.forEach(([k, col], i) => { s += cutSquare(34 + i * 58, 36, k, col); });
    s += tx(34 + 4 * 58, 48, '?', 34);
    const opts = [[[0, 1, 2, 3], CYAN], [[0, 1, 3], PINK], [[0, 1, 2, 3], PINK], [[], PINK]];
    opts.forEach(([k, col], i) => {
      const cx = 40 + i * 73;
      s += box(cx - 32, 84, 64, 64) + cutSquare(cx, 116, k, col) + tx(cx, 172, L[i]);
    });
    return svg('0 0 300 182', s);
  }

  // Würfelnetze
  const NETS_KEIN = [
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]],
    [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]],
    [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], // kein Würfel: beide Klappen landen oben
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
  ];
  function svgNetze() {
    let s = '';
    const c = 22;
    NETS_KEIN.forEach((net, i) => {
      const bx = (i % 2) * 150, by = Math.floor(i / 2) * 104;
      const w = (Math.max(...net.map(p => p[0])) + 1) * c, h = (Math.max(...net.map(p => p[1])) + 1) * c;
      const ox = bx + 22 + (108 - w) / 2, oy = by + 8 + (70 - h) / 2;
      net.forEach(([x, y]) => { s += `<rect class="cell" x="${ox + x * c}" y="${oy + y * c}" width="${c}" height="${c}"/>`; });
      s += tx(bx + 4, by + 30, L[i], 18, 'text-anchor="start"');
    });
    return svg('0 0 300 200', s);
  }

  // Zahnräder unterschiedlicher Größe
  function svgZahnradSchnell() {
    const G = [[60, 92, 38, 16], [120, 72, 16, 7], [169, 98, 28, 12], [218, 64, 20, 8]];
    let s = '';
    G.forEach(([x, y, r, t], i) => { s += gearPath(x, y, r, t, i * 0.2); });
    const lab = [[60, 152], [120, 40], [169, 150], [252, 40]];
    lab.forEach(([x, y], i) => { s += tx(x, y, L[i], 18); });
    return svg('0 0 280 166', s);
  }

  // 3×3: Viertelkreis wandert im Uhrzeigersinn
  function quarter(x, y, w, corner, col) {
    const C = [[x, y], [x + w, y], [x + w, y + w], [x, y + w]][corner];
    const r = w * 0.55;
    const dx = corner === 0 || corner === 3 ? 1 : -1, dy = corner < 2 ? 1 : -1;
    const sweep = (dx * dy > 0) ? 1 : 0;
    return path(`M ${C[0]} ${C[1]} L ${C[0] + dx * r} ${C[1]} A ${r} ${r} 0 0 ${sweep} ${C[0]} ${C[1] + dy * r} Z`, `fill="${col}"`);
  }
  function svgMatrixDrehen() {
    const w = 60, x0 = 60, y0 = 6, cols = [PINK, CYAN, GOLD];
    const start = [0, 1, 2];
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const x = x0 + c * w, y = y0 + r * w;
      s += `<rect class="cell" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
      if (r === 2 && c === 2) s += tx(x + w / 2, y + w / 2 + 11, '?', 30);
      else s += quarter(x + 6, y + 6, w - 12, (start[r] + c) % 4, cols[r]);
    }
    const opts = [[1, GOLD], [3, GOLD], [0, CYAN], [0, GOLD]];
    opts.forEach(([k, col], i) => {
      const x = 12 + i * 72, y = 198;
      s += box(x, y, w, w) + quarter(x + 6, y + 6, w - 12, k, col) + tx(x + w / 2, y + w + 20, L[i]);
    });
    return svg('0 0 300 284', s);
  }

  // Schilder am See (ohne Spiegelbild)
  function svgSeeWoerter() {
    const W = ['ECHO', 'KINO', 'HOSE', 'CHOR'];
    let s = `<rect x="0" y="92" width="300" height="58" fill="rgba(34,211,238,.18)"/>`;
    for (let i = 0; i < 6; i++) s += path(`M ${20 + i * 46} ${112 + (i % 2) * 18} q 8 -5 16 0 t 16 0`, `fill="none" stroke="${CYAN}" stroke-width="2" opacity=".6"`);
    W.forEach((w, i) => {
      const cx = 40 + i * 73;
      s += `<rect x="${cx - 3}" y="56" width="6" height="36" fill="${BROWN}"/>`;
      s += `<rect x="${cx - 33}" y="22" width="66" height="34" rx="5" fill="${WHITE}"/>`;
      s += `<text x="${cx}" y="47" text-anchor="middle" font-size="20" font-weight="800" fill="${DARK}" font-family="sans-serif">${w}</text>`;
    });
    return svg('0 0 300 150', s);
  }

  // Fisch, F = T
  function svgFischTisch() {
    return svg('0 0 240 120', iconFish(96, 46, 1.2) + tx(110, 108, 'F = T', 26));
  }

  // Welche Figur sieht auf dem Kopf genauso aus?
  function svgKopfstand() {
    let s = '';
    const cx = [40, 113, 186, 259], cy = 52;
    s += path(`M ${cx[0]} ${cy + 26} L ${cx[0] - 26} ${cy - 2} A 13 13 0 0 1 ${cx[0]} ${cy - 18} A 13 13 0 0 1 ${cx[0] + 26} ${cy - 2} Z`, `fill="${PINK}"`);
    s += path(`M ${cx[1] + 15.3} ${cy - 25.8} A 30 30 0 1 0 ${cx[1] + 15.3} ${cy + 25.8} A 26 26 0 1 1 ${cx[1] + 15.3} ${cy - 25.8} Z`, `fill="${GOLD}"`);
    s += poly([[cx[2] - 27, cy - 18], [cx[2] + 9, cy - 18], [cx[2] + 9, cy], [cx[2] + 27, cy], [cx[2] + 27, cy + 18], [cx[2] - 9, cy + 18], [cx[2] - 9, cy], [cx[2] - 27, cy]], `fill="${CYAN}"`);
    s += poly([[cx[3], cy - 30], [cx[3] + 24, cy - 4], [cx[3] + 9, cy - 4], [cx[3] + 9, cy + 28], [cx[3] - 9, cy + 28], [cx[3] - 9, cy - 4], [cx[3] - 24, cy - 4]], `fill="${GREEN}"`);
    cx.forEach((x, i) => { s += tx(x, 112, L[i]); });
    return svg('0 0 300 122', s);
  }

  // ---------- Grafiken: schwer ----------

  // Isometrische Würfel (Betrachter von +x,+y,+z; rechte Seite = +x, linke Seite = +y)
  function isoCubes(list, { ox = 150, oy = 60, c = 26, top = '#a5f3fc', left = '#22d3ee', right = '#0e7490', stroke = '#0a0d24' } = {}) {
    const a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    const P = (x, y, z) => [ox + (x - y) * a, oy + (x + y) * b - z * c];
    const sorted = [...list].sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]) || p[2] - q[2]);
    let s = '';
    for (const [x, y, z, col] of sorted) {
      const T = col ? col[0] : top, Lc = col ? col[1] : left, R = col ? col[2] : right;
      const st = `stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"`;
      s += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${T}" ${st}`);
      s += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], `fill="${R}" ${st}`);
      s += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], `fill="${Lc}" ${st}`);
    }
    return s;
  }
  // zentriert einen Würfelbau auf (cx, cy)
  function isoAt(list, cx, cy, c, opt = {}) {
    const a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    const xs = [], ys = [];
    for (const [x, y, z] of list) for (const [dx, dy, dz] of [[0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 0], [1, 0, 0], [0, 1, 0], [1, 1, 1]]) {
      xs.push((x + dx - y - dy) * a); ys.push((x + dx + y + dy) * b - (z + dz) * c);
    }
    const ox = cx - (Math.min(...xs) + Math.max(...xs)) / 2, oy = cy - (Math.min(...ys) + Math.max(...ys)) / 2;
    return isoCubes(list, { ...opt, ox, oy, c });
  }
  const norm3 = (cs) => { const m = [0, 1, 2].map(k => Math.min(...cs.map(p => p[k]))); return cs.map(p => p.map((v, k) => v - m[k])); };
  const rotZ = (cs, n) => { let r = cs; for (let i = 0; i < n; i++) r = r.map(([x, y, z]) => [y, -x, z]); return norm3(r); };
  const mirX = (cs) => norm3(cs.map(([x, y, z]) => [-x, y, z]));

  // 3D-Bau: gedreht oder gespiegelt?
  // Turm aus drei Würfeln + L-förmige Reihe; in jeder gezeigten Lage ist jeder Würfel sichtbar (z-Buffer geprüft)
  const BAU = [[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 0], [2, 0, 0], [2, 1, 0]];
  const BAU_OPTS = [mirX(rotZ(BAU, 2)), mirX(BAU), mirX(rotZ(BAU, 3)), rotZ(BAU, 1)]; // nur D ist echt gedreht (Vierteldrehung)
  function svgBau3D() {
    let s = isoAt(BAU, 150, 58, 19);
    BAU_OPTS.forEach((cs, i) => {
      const bx = 6 + i * 74;
      s += box(bx, 118, 68, 84) + isoAt(cs, bx + 34, 160, 13) + tx(bx + 34, 224, L[i]);
    });
    return svg('0 0 304 234', s);
  }

  // Farbiges Würfelnetz (Kreuz) und vier Würfel
  const NETZ_FARBEN = [[1, 0, PINK], [1, 1, CYAN], [1, 2, GOLD], [1, 3, GREEN], [0, 1, WHITE], [2, 1, VIOLET]];
  const FARBWUERFEL = [[PINK, CYAN, VIOLET], [CYAN, PINK, GOLD], [WHITE, PINK, CYAN], [VIOLET, CYAN, PINK]]; // [oben, links, rechts] – bunte Seite außen: nur A möglich (B: Gegenseiten, C/D: spiegelverkehrt)
  function svgFarbNetz() {
    let s = '';
    const c = 30, x0 = 10, y0 = 14;
    for (const [x, y, col] of NETZ_FARBEN) s += `<rect x="${x0 + x * c}" y="${y0 + y * c}" width="${c}" height="${c}" fill="${col}" stroke="#0a0d24" stroke-width="2"/>`;
    FARBWUERFEL.forEach(([t, l, r], i) => {
      const cx = 140 + (i % 2) * 80, cy = 12 + Math.floor(i / 2) * 76;
      s += isoAt([[0, 0, 0, [t, l, r]]], cx + 34, cy + 36, 30) + tx(cx - 4, cy + 30, L[i], 18);
    });
    return svg('0 0 300 164', s);
  }

  // Labyrinth 8 × 8: Zellcode 1 = Wand rechts, 2 = Wand unten (verifiziert per Breitensuche)
  const MAZE = '2100322102323221321032012221011301223123302222312310203122232223';
  const MAZE_ENT = [[2, 0, 'N'], [7, 2, 'E'], [5, 7, 'S'], [0, 5, 'W']];
  function svgLabyrinth() {
    const c = 26, ox = 46, oy = 30, n = 8;
    let s = '';
    const W = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${CYAN}" stroke-width="3" stroke-linecap="round"/>`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const v = +MAZE[y * n + x], X = ox + x * c, Y = oy + y * c;
      const ent = (side) => MAZE_ENT.some(e => e[0] === x && e[1] === y && e[2] === side);
      if (v & 1 && !ent('E')) s += W(X + c, Y, X + c, Y + c);
      if (v & 2 && !ent('S')) s += W(X, Y + c, X + c, Y + c);
      if (y === 0 && !ent('N')) s += W(X, Y, X + c, Y);
      if (x === 0 && !ent('W')) s += W(X, Y, X, Y + c);
    }
    // Ziel (Stern) in Zelle 3,3
    s += poly(Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 4.5 : 10; return [ox + 3.5 * c + r * Math.cos(a), oy + 3.5 * c + r * Math.sin(a)]; }), `fill="${GOLD}"`);
    const lab = [[ox + 2.5 * c, oy - 12], [ox + 8 * c + 14, oy + 2.5 * c + 6], [ox + 5.5 * c, oy + 8 * c + 22], [ox - 14, oy + 5.5 * c + 6]];
    lab.forEach(([x, y], i) => { s += tx(x, y, L[i], 18); });
    return svg('0 0 300 270', s);
  }

  // Eimer an Zahnrädern
  function svgEimer() {
    const X = [40, 96, 152, 208], y = 56, r = 26;
    const side = [1, -1, -1, -1]; // Seil rechts (+1) oder links (−1) an der Trommel
    let s = '';
    X.forEach((x, i) => { s += gearPath(x, y, r, 11, i % 2 ? Math.PI / 11 : 0); });
    X.forEach((x, i) => {
      const rx = x + side[i] * 15;
      s += `<line x1="${rx}" y1="${y}" x2="${rx}" y2="${150}" stroke="${WHITE}" stroke-width="3"/>`;
      s += `<circle cx="${x}" cy="${y}" r="15" fill="#6d28d9" stroke="${WHITE}" stroke-width="2"/>`;
      s += path(`M ${rx - 11} 150 L ${rx + 11} 150 L ${rx + 8} 174 L ${rx - 8} 174 Z`, `fill="${GOLD}"`) + path(`M ${rx - 11} 150 Q ${rx} 139 ${rx + 11} 150`, `fill="none" stroke="${GOLD}" stroke-width="2"`);
      s += tx(rx, 198, L[i], 18);
    });
    const ad = `<defs><marker id="p-ah1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>`;
    s += path(`M ${X[0] - 26} ${y - 34} A 40 40 0 0 1 ${X[0] + 26} ${y - 34}`, `fill="none" stroke="${GOLD}" stroke-width="3.5" marker-end="url(#p-ah1)"`);
    return svg('0 0 250 210', ad + s);
  }

  // Ringe: an jeder Kreuzung liegt einer oben, der untere hat dort eine Lücke
  function ringArcs(cx, cy, R, gaps, col, half = 0.3) {
    // Kreis als Bögen zwischen den Lücken (gaps = Winkel in rad)
    const g = [...gaps].map(a => (a + 2 * Math.PI) % (2 * Math.PI)).sort((p, q) => p - q);
    if (!g.length) return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${col}" stroke-width="7"/>`;
    let d = '';
    g.forEach((a, i) => {
      const s0 = a + half, e0 = (i + 1 < g.length ? g[i + 1] : g[0] + 2 * Math.PI) - half;
      const large = e0 - s0 > Math.PI ? 1 : 0;
      d += `M ${f1(cx + R * Math.cos(s0))} ${f1(cy + R * Math.sin(s0))} A ${R} ${R} 0 ${large} 1 ${f1(cx + R * Math.cos(e0))} ${f1(cy + R * Math.sin(e0))} `;
    });
    return path(d, `fill="none" stroke="${col}" stroke-width="7" stroke-linecap="butt"`);
  }
  function svgRinge() {
    const R = 32, d = 50, y = 62, cols = [PINK, CYAN, GOLD, GREEN, VIOLET];
    const X = cols.map((_, i) => 50 + i * d);
    // je Paar (i,i+1): wer liegt oben an der oberen bzw. unteren Kreuzung (0 = linker Ring, 1 = rechter Ring)
    const over = [[0, 1], [1, 0], [0, 0], [0, 1]]; // C–D: C liegt an beiden Stellen oben → nicht verhakt
    const gaps = X.map(() => []);
    const h = Math.sqrt(R * R - (d / 2) ** 2);
    over.forEach(([top, bot], i) => {
      [[top, -h], [bot, h]].forEach(([w, dy]) => {
        const k = i + 1 - w; // der untere Ring bekommt die Lücke
        gaps[k].push(Math.atan2(dy, (X[i] + d / 2) - X[k]));
      });
    });
    let s = '';
    X.forEach((x, i) => { s += ringArcs(x, y, R, gaps[i], cols[i]) + tx(x, y + R + 30, L[i], 18); });
    return svg('0 0 300 128', s);
  }

  // Schnur mit drei Kreuzungen (Kleeblatt-Form, aufgeschnitten)
  function knotCurve() {
    const P = [];
    const d = 0.32, n = 260;
    for (let i = 0; i <= n; i++) {
      const t = Math.PI + d + (2 * Math.PI - 2 * d) * i / n;
      P.push([Math.sin(t) + 2 * Math.sin(2 * t), -(Math.cos(t) - 2 * Math.cos(2 * t))]);
    }
    const ext = (a, b) => { const dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy); return [a[0] + dx / l * 0.9, a[1] + dy / l * 0.9]; };
    P.unshift(ext(P[0], P[3])); P.push(ext(P[P.length - 1], P[P.length - 4]));
    return P;
  }
  function knotCrossings(P) {
    const X = [];
    for (let i = 0; i < P.length - 1; i++) for (let j = i + 2; j < P.length - 1; j++) {
      const [a, b] = [P[i], P[i + 1]], [c, e] = [P[j], P[j + 1]];
      const den = (b[0] - a[0]) * (e[1] - c[1]) - (b[1] - a[1]) * (e[0] - c[0]);
      if (Math.abs(den) < 1e-12) continue;
      const t = ((c[0] - a[0]) * (e[1] - c[1]) - (c[1] - a[1]) * (e[0] - c[0])) / den;
      const u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
      if (t >= 0 && t < 1 && u >= 0 && u < 1) X.push([i, j]);
    }
    return X;
  }
  // pattern: je Kreuzung (sortiert nach erstem Durchlauf) true = beim ersten Durchlauf oben; der untere Strang bekommt eine Lücke
  function svgKnotCell(ox, oy, sc, pattern, col) {
    const P = knotCurve().map(([x, y]) => [ox + x * sc, oy + y * sc]);
    const X = knotCrossings(P).sort((p, q) => p[0] - q[0]);
    const skip = new Set();
    X.forEach(([i, j], k) => { const u = pattern[k] ? j : i; for (let m = u - 3; m <= u + 4; m++) skip.add(m); });
    let d = '', pen = false;
    P.forEach((p, m) => {
      if (skip.has(m)) { pen = false; return; }
      d += `${pen ? 'L' : 'M'} ${f1(p[0])} ${f1(p[1])} `; pen = true;
    });
    return path(d, `fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`);
  }
  function svgKnoten() {
    // Durchläufe entlang der Schnur: Kreuzung 1,2,3,1,2,3 – abwechselnd über/unter ⇔ pattern [true,false,true]
    const pats = [[true, false, true], [true, true, false], [false, true, true], [true, true, true]];
    let s = '';
    pats.forEach((p, i) => {
      const cx = 78 + (i % 2) * 148, cy = 64 + Math.floor(i / 2) * 128;
      s += svgKnotCell(cx, cy, 15.5, p, [PINK, CYAN, GOLD, GREEN][i]) + tx(cx - 66, cy - 40, L[i], 18);
    });
    return svg('0 0 300 254', s);
  }

  // Papier zweimal falten, dann schneiden
  function paper(x, y, w, h, holes = '') {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${WHITE}"/>` + holes;
  }
  function unfolded(x, y, s, { center = true, corners = false, notchLR = [true, true], notchTB = false }) {
    // Blatt s×s; Kerben = Dreiecke
    const B = DARK, q = s / 4, k = s * 0.1;
    let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${WHITE}"/>`;
    if (center) o += `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.12}" fill="${B}"/>`;
    if (corners) for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + s, y, -1, 1], [x, y + s, 1, -1], [x + s, y + s, -1, -1]]) {
      const r = s * 0.12;
      o += path(`M ${cx} ${cy} L ${cx + sx * r} ${cy} A ${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * r} Z`, `fill="${B}"`);
    }
    for (const yy of [y + q, y + 3 * q]) {
      if (notchLR[1]) o += poly([[x + s, yy - k], [x + s - k * 1.3, yy], [x + s, yy + k]], `fill="${B}"`);
      if (notchLR[0]) o += poly([[x, yy - k], [x + k * 1.3, yy], [x, yy + k]], `fill="${B}"`);
    }
    if (notchTB) for (const xx of [x + q, x + 3 * q]) {
      o += poly([[xx - k, y], [xx, y + k * 1.3], [xx + k, y]], `fill="${B}"`) + poly([[xx - k, y + s], [xx, y + s - k * 1.3], [xx + k, y + s]], `fill="${B}"`);
    }
    return o;
  }
  function svgPapier() {
    const ad = `<defs><marker id="p-ah2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>`;
    let s = ad;
    // 1: senkrecht falten (links auf rechts)
    s += paper(14, 24, 70, 70) + `<line x1="49" y1="20" x2="49" y2="98" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += path('M 26 50 Q 49 28 72 50', `fill="none" stroke="${GOLD}" stroke-width="3" marker-end="url(#p-ah2)"`);
    // 2: waagrecht falten (oben auf unten)
    s += paper(124, 24, 35, 70) + `<line x1="120" y1="59" x2="163" y2="59" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += path('M 168 36 Q 184 59 168 82', `fill="none" stroke="${GOLD}" stroke-width="3" marker-end="url(#p-ah2)"`);
    // 3: schneiden (Faltkanten: links und oben)
    const x = 214, y = 42, w = 35;
    s += paper(x, y, w, w) + path(`M ${x} ${y} L ${x + 8.4} ${y} A 8.4 8.4 0 0 1 ${x} ${y + 8.4} Z`, `fill="${DARK}"`);
    s += poly([[x + w, y + 17.5 - 7], [x + w - 9, y + 17.5], [x + w, y + 17.5 + 7]], `fill="${DARK}"`);
    s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + w}" stroke="${PINK}" stroke-width="2.5"/><line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${PINK}" stroke-width="2.5"/>`;
    s += tx(49, 116, '1', 14) + tx(141, 116, '2', 14) + tx(231, 116, '3', 14);
    const opts = [
      { center: true, notchLR: [false, true] },
      { center: true, notchLR: [true, true] },
      { center: false, corners: true, notchLR: [true, true] },
      { center: true, notchLR: [false, false], notchTB: true },
    ];
    opts.forEach((o, i) => { const ox = 12 + i * 72; s += unfolded(ox, 134, 60, o) + tx(ox + 30, 218, L[i]); });
    return svg('0 0 300 228', s);
  }

  // Hand (H → W) + Uhr
  function svgWandUhr() {
    return svg('0 0 300 130', iconHand(62, 52, 1.1) + tx(62, 120, 'H = W', 22) + tx(150, 66, '+', 40) + iconClock(232, 60, 36));
  }

  // Nur das Spiegelbild des Schildes ist zu sehen
  function svgSeeSchild() {
    let s = `<rect x="0" y="0" width="300" height="34" fill="#1f6f4a"/>`;
    s += `<rect x="0" y="34" width="300" height="146" fill="rgba(34,211,238,.22)"/>`;
    s += `<rect x="96" y="0" width="7" height="34" fill="${BROWN}"/><rect x="197" y="0" width="7" height="34" fill="${BROWN}"/>`;
    s += `<rect x="96" y="34" width="7" height="44" fill="${BROWN}" opacity=".75"/><rect x="197" y="34" width="7" height="44" fill="${BROWN}" opacity=".75"/>`;
    s += `<g opacity=".85"><rect x="40" y="78" width="220" height="62" rx="6" fill="${WHITE}"/>`;
    s += `<text x="150" y="-94" transform="scale(1,-1)" text-anchor="middle" font-size="38" font-weight="800" fill="${DARK}" font-family="sans-serif">FREIBAD</text></g>`;
    for (let i = 0; i < 7; i++) s += path(`M ${12 + (i % 3) * 100 + (i > 2 ? 40 : 0)} ${56 + i * 17} q 10 -5 20 0 t 20 0 t 20 0`, `fill="none" stroke="${CYAN}" stroke-width="2" opacity=".55"`);
    return svg('0 0 300 180', s);
  }

  // Bau von vorn
  // kein Würfel darf genau hinter einem anderen liegen (isometrisch fällt (x+1,y+1,z+1) auf (x,y,z)) – sonst zeigt das Bild einen zu wenig
  const VORN = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 2, 0], [0, 0, 1], [0, 0, 2], [2, 0, 1], [1, 2, 0], [1, 2, 1], [2, 2, 0]];
  function gridView(x, y, cells, c = 14) {
    return cells.map(([u, v]) => `<rect x="${x + u * c}" y="${y - (v + 1) * c}" width="${c}" height="${c}" fill="${CYAN}" stroke="#0a0d24" stroke-width="1.5"/>`).join('');
  }
  function svgVorn() {
    let s = isoAt(VORN, 160, 90, 22);
    // Pfeil „vorn“ zeigt auf die linke (+y) Seite
    s += path('M 46 150 L 78 130', `fill="none" stroke="${GOLD}" stroke-width="3.5" marker-end="url(#p-ah3)"`) + tx(40, 170, 'vorn', 15);
    s = `<defs><marker id="p-ah3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>` + s;
    const views = {
      front: (() => { const m = {}; VORN.forEach(([x, , z]) => { m[x + ',' + z] = [x, z]; }); return Object.values(m); })(),
      side: (() => { const m = {}; VORN.forEach(([, y, z]) => { m[(2 - y) + ',' + z] = [2 - y, z]; }); return Object.values(m); })(),
      top: (() => { const m = {}; VORN.forEach(([x, y]) => { m[x + ',' + (2 - y)] = [x, 2 - y]; }); return Object.values(m); })(),
    };
    const mirror = views.front.map(([u, v]) => [2 - u, v]);
    [views.side, mirror, views.top, views.front].forEach((cells, i) => {
      const bx = 10 + i * 72;
      s += box(bx, 186, 64, 64) + gridView(bx + 11, 186 + 53, cells) + tx(bx + 32, 272, L[i]);
    });
    return svg('0 0 300 282', s);
  }


  // ---------- Grafiken: sehr schwer ----------

  // Buchstabe + Spiegelbild aneinandergesetzt (Striche in Einheitskoordinaten)
  const STROKES = {
    K: [[0, 0, 0, 1], [1, 0, 0, 0.5], [0, 0.5, 1, 1]],
    L: [[0, 0, 0, 1], [0, 1, 1, 1]],
    M: [[0, 1, 0, 0], [0, 0, 0.5, 0.6], [0.5, 0.6, 1, 0], [1, 0, 1, 1]],
    N: [[0, 1, 0, 0], [0, 0, 1, 1], [1, 1, 1, 0]],
  };
  function mirrorGlyph(x, y, w, h, ch) {
    let s = '';
    for (const [x1, y1, x2, y2] of STROKES[ch]) {
      for (const m of [false, true]) {
        const X = (u) => x + (m ? 2 - u : u) * w;
        s += `<line x1="${f1(X(x1))}" y1="${f1(y + y1 * h)}" x2="${f1(X(x2))}" y2="${f1(y + y2 * h)}" stroke="${GOLD}" stroke-width="4.5" stroke-linecap="round"/>`;
      }
    }
    return s;
  }
  function svgSpiegelBuchstaben() {
    let s = '';
    ['K', 'L', 'M', 'N'].forEach((ch, i) => {
      const x = 6 + i * 58;
      s += `<rect class="cell" x="${x}" y="8" width="52" height="60" rx="6"/>` + mirrorGlyph(x + 9, 20, 17, 36, ch);
    });
    s += `<rect class="cell" x="${6 + 4 * 58}" y="8" width="52" height="60" rx="6"/>` + tx(6 + 4 * 58 + 26, 50, '?', 30);
    return svg('0 0 300 76', s);
  }

  // Schattenschrift: nur die Schatten von Blockbuchstaben sind gezeichnet
  const BLOCK = {
    L: ['X..', 'X..', 'X..', 'X..', 'XXX'], I: ['X', 'X', 'X', 'X', 'X'], C: ['XXX', 'X..', 'X..', 'X..', 'XXX'],
    H: ['X.X', 'X.X', 'XXX', 'X.X', 'X.X'], T: ['XXX', '.X.', '.X.', '.X.', '.X.'],
  };
  function svgSchattenschrift() {
    const u = 14, d = 6, x0 = 32, y0 = 22;
    let cells = [], x = 0;
    for (const ch of 'LICHT') {
      BLOCK[ch].forEach((row, r) => [...row].forEach((v, c) => { if (v === 'X') cells.push([x + c, r]); }));
      x += BLOCK[ch][0].length + 1;
    }
    const rect = ([c, r], off, fill) => `<rect x="${x0 + c * u + off}" y="${y0 + r * u + off}" width="${u + 0.6}" height="${u + 0.6}" fill="${fill}"/>`;
    let s = `<defs><mask id="p-mk-licht"><rect x="0" y="0" width="300" height="120" fill="#fff"/>${cells.map(p => rect(p, 0, '#000')).join('')}</mask></defs>`;
    s += `<g mask="url(#p-mk-licht)">${cells.map(p => rect(p, d, '#8b80d9')).join('')}</g>`;
    return svg('0 0 300 112', s);
  }

  // Anfangsbuchstaben der Bilder
  function svgAnfangsbilder() {
    let s = '';
    const xs = [32, 90, 150, 210, 268];
    s += poly([[xs[0] + 13, 50], [xs[0] + 27, 40], [xs[0] + 27, 60]], `fill="${CYAN}"`) + `<ellipse cx="${xs[0] - 3}" cy="50" rx="19" ry="11" fill="${CYAN}"/><circle cx="${xs[0] - 13}" cy="47" r="2.5" fill="${DARK}"/>`;
    s += iconEgg(xs[1], 52, 0.8) + iconClock(xs[2], 50, 24) + iconEgg(xs[3], 52, 0.8) + iconRing(xs[4], 52, 0.9);
    return svg('0 0 300 96', s);
  }

  // Innen oder außen? Rand eines spiralförmigen Gebiets (eine einzige geschlossene Linie)
  const SPIRALE = ['XXXXXXXXX', '........X', 'XXXXXXX.X', 'X.....X.X', 'X.XXX.X.X', 'X.X...X.X', 'X.XXXXX.X', 'X.......X', 'XXXXXXXXX'];
  const SPIRALE_PUNKTE = [[4, 4, 'A'], [2, 5, 'B'], [6, 5, 'C'], [3, 5, 'D'], [8, 5, 'E'], [4, 2, 'F']];
  function svgInnenAussen() {
    const c = 27, ox = 28, oy = 6, H = SPIRALE.length, W = SPIRALE[0].length;
    const inR = (x, y) => y >= 0 && y < H && x >= 0 && x < W && SPIRALE[y][x] === 'X';
    let s = '';
    for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) {
      if (x < W && inR(x, y) !== inR(x, y - 1)) s += ln(ox + x * c, oy + y * c, ox + (x + 1) * c, oy + y * c);
      if (y < H && inR(x, y) !== inR(x - 1, y)) s += ln(ox + x * c, oy + y * c, ox + x * c, oy + (y + 1) * c);
    }
    // Beschriftung in Richtung einer Nachbarzelle ohne Linie dazwischen, damit kein Buchstabe eine Linie berührt
    const labelAt = (x, y) => {
      const free = (dx, dy) => inR(x, y) === inR(x + dx, y + dy);
      if (free(1, 0)) return [8, 4.3, 'start'];
      if (free(-1, 0)) return [-8, 4.3, 'end'];
      if (free(0, 1)) return [0, 17, 'middle'];
      return [0, -8, 'middle'];
    };
    SPIRALE_PUNKTE.forEach(([x, y, l]) => {
      const px = ox + x * c + c / 2, py = oy + y * c + c / 2, [dx, dy, anchor] = labelAt(x, y);
      s += `<circle cx="${px}" cy="${py}" r="4" fill="${PINK}"/>` + tx(px + dx, py + dy, l, 12, `text-anchor="${anchor}"`);
    });
    return svg('0 0 300 256', s);
  }

  // Draufsicht: Türme bilden einen Buchstaben
  const TUERME = [[0, 0, 3], [0, 1, 2], [0, 2, 3], [0, 3, 2], [0, 4, 3], [1, 0, 1], [2, 0, 1], [1, 2, 1], [2, 2, 1], [1, 4, 1], [2, 4, 1]];
  function svgDraufsicht() {
    const cubes = [];
    for (const [x, y, h] of TUERME) for (let z = 0; z < h; z++) cubes.push([x, y, z]);
    const c = 20, a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    const ox = 150 - (3 - 5) * a / 2, oy = 150 - (3 + 5) * b / 2;
    const P = (x, y) => [ox + (x - y) * a, oy + (x + y) * b];
    let s = '';
    for (let x = 0; x < 3; x++) for (let y = 0; y < 5; y++) s += poly([P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)], `fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)" stroke-width="1"`);
    s += isoCubes(cubes, { ox, oy, c, top: '#fde68a', left: '#ffc940', right: '#b7791f' });
    // Leserichtung: Pfeil neben dem Bau, parallel zum langen Balken, zeigt zur Oberkante des Buchstabens
    const [ax1, ay1] = P(3.75, 3.6), [ax2, ay2] = P(3.75, 0.9);
    s += `<defs><marker id="p-ah5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${PINK}"/></marker></defs>`;
    s += `<line x1="${f1(ax1)}" y1="${f1(ay1)}" x2="${f1(ax2)}" y2="${f1(ay2)}" stroke="${PINK}" stroke-width="3.5" stroke-linecap="round" marker-end="url(#p-ah5)"/>`;
    const [lx, ly] = P(4.1, 0.1);
    s += `<text class="tx" x="${f1(lx)}" y="${f1(ly + 5)}" text-anchor="start" font-size="15" font-weight="700" fill="${PINK}" style="fill:${PINK}">oben</text>`;
    return svg('0 0 300 230', s);
  }

  // Becher und Röhren
  function cup(cx, top, label, water = 0) {
    const w1 = 56, w2 = 44, h = 50;
    let s = '';
    if (water) s += poly([[cx - w2 / 2 - (w1 - w2) / 2 * water, top + h * (1 - water)], [cx + w2 / 2 + (w1 - w2) / 2 * water, top + h * (1 - water)], [cx + w2 / 2, top + h], [cx - w2 / 2, top + h]], `fill="rgba(34,211,238,.55)"`);
    s += `<polyline points="${pts([[cx - w1 / 2, top], [cx - w2 / 2, top + h], [cx + w2 / 2, top + h], [cx + w1 / 2, top]])}" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>`;
    return s + tx(cx, top + 36, label, 18);
  }
  function svgBecher() {
    const pipe = (d) => path(d, `fill="none" stroke="${VIOLET}" stroke-width="6" stroke-linejoin="round"`);
    let s = '';
    // Hahn über A
    s += `<rect x="128" y="0" width="34" height="9" rx="3" fill="${SOFT}"/><rect x="152" y="0" width="10" height="16" rx="3" fill="${SOFT}"/>`;
    s += `<line x1="157" y1="18" x2="157" y2="44" stroke="${CYAN}" stroke-width="3" stroke-dasharray="4 4"/>`;
    // Röhren (Seitenröhre beginnt an der Becherwand in der jeweiligen Höhe)
    s += pipe('M 125.6 35 H 60 V 104');      // A links, hoch → B
    s += pipe('M 172.7 57 H 240 V 104');     // A rechts, tief → C
    s += pipe('M 240 154 V 196');            // C Boden → F (verschlossen)
    s += pipe('M 216.4 118 H 150 V 196');    // C links, Mitte → E
    s += pipe('M 60 154 V 196');             // B Boden → D
    s += `<rect x="229" y="166" width="22" height="10" rx="2" fill="${RED}"/>`;
    s += cup(150, 22, 'A', 0.15) + cup(60, 104, 'B') + cup(240, 104, 'C') + cup(60, 196, 'D') + cup(150, 196, 'E') + cup(240, 196, 'F');
    return svg('0 0 300 254', s);
  }

  // Laser und beidseitige Spiegel
  const LASER = ['.\\...', '\\\\\\..', '.\\\\/.', '.....', '\\\\/..'];
  function svgLaser() {
    const c = 40, ox = 52, oy = 34;
    let s = '';
    for (let i = 0; i <= 5; i++) s += `<line x1="${ox}" y1="${oy + i * c}" x2="${ox + 5 * c}" y2="${oy + i * c}" stroke="rgba(255,255,255,.18)" stroke-width="1"/><line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + 5 * c}" stroke="rgba(255,255,255,.18)" stroke-width="1"/>`;
    LASER.forEach((row, y) => [...row].forEach((ch, x) => {
      const X = ox + x * c, Y = oy + y * c, m = 7;
      if (ch === '/') s += `<line x1="${X + m}" y1="${Y + c - m}" x2="${X + c - m}" y2="${Y + m}" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>`;
      if (ch === '\\') s += `<line x1="${X + m}" y1="${Y + m}" x2="${X + c - m}" y2="${Y + c - m}" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>`;
    }));
    // Laser kommt von links in Zeile 3
    s += `<rect x="2" y="${oy + 2.5 * c - 8}" width="24" height="16" rx="4" fill="${RED}"/><line x1="26" y1="${oy + 2.5 * c}" x2="${ox + 12}" y2="${oy + 2.5 * c}" stroke="${RED}" stroke-width="3"/>`;
    // alle Randausgänge beschriftet (im Uhrzeigersinn ab rechts oben), außer dem Eingang
    const T = [];
    for (let i = 0; i < 5; i++) T.push([ox + 5 * c + 14, oy + (i + 0.5) * c + 5]);
    for (let i = 4; i >= 0; i--) T.push([ox + (i + 0.5) * c, oy + 5 * c + 20]);
    for (let i = 4; i >= 0; i--) if (i !== 2) T.push([ox - 13, oy + (i + 0.5) * c + 5]);
    for (let i = 0; i < 5; i++) T.push([ox + (i + 0.5) * c, oy - 10]);
    T.forEach(([x, y], i) => { s += tx(x, y, 'ABCDEFGHIJKLMNOPQRS'[i], 15); });
    return svg('0 0 300 270', s);
  }

  // Sternvielecke: einer besteht aus zwei getrennten Linien
  function star(cx, cy, r, n, k, col) {
    const V = ngon(cx, cy, r, n);
    let s = '';
    for (let i = 0; i < n; i++) { const [a, b] = [V[i], V[(i + k) % n]]; s += `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`; }
    return s;
  }
  function svgSterne() {
    let s = '';
    [[7, 3], [10, 4], [9, 2], [8, 3]].forEach(([n, k], i) => { const cx = 40 + i * 73; s += star(cx, 44, 32, n, k, CYAN) + tx(cx, 100, L[i]); });
    return svg('0 0 300 110', s);
  }

  // Zahnräder mit Buchstabenscheibe
  function svgZahnradBuchstabe() {
    const A = [66, 104, 50, 15], B = [147, 104, 27, 8], D = [222, 104, 40, 12];
    let s = gearPath(A[0], A[1], A[2], A[3], 0) + gearPath(B[0], B[1], B[2], B[3], Math.PI / 8) + gearPath(D[0], D[1], D[2], D[3], Math.PI / 12);
    const letters = ['K', 'T', 'R', 'N', 'S', 'P', 'M', 'H'];
    letters.forEach((l, i) => {
      const a = i * Math.PI / 4;
      s += `<text x="${f1(D[0] + 25 * Math.sin(a))}" y="${f1(D[1] - 25 * Math.cos(a) + 5)}" text-anchor="middle" font-size="13" font-weight="800" fill="${DARK}" font-family="sans-serif">${l}</text>`;
    });
    s += `<circle cx="${D[0]}" cy="${D[1]}" r="6" fill="#8b5cf6"/>`;
    s += poly([[D[0] - 8, D[1] - 66], [D[0] + 8, D[1] - 66], [D[0], D[1] - 52]], `fill="${RED}"`);
    s += `<text x="${A[0]}" y="${A[1] + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${DARK}" font-family="sans-serif">A</text><text x="${B[0]}" y="${B[1] + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="${DARK}" font-family="sans-serif">B</text>`;
    s += tx(A[0], 186, '15 Zähne', 13) + tx(B[0], 186, '8 Zähne', 13) + tx(D[0], 186, '12 Zähne', 13);
    const ad = `<defs><marker id="p-ah4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${GOLD}"/></marker></defs>`;
    s += path(`M ${A[0] - 40} ${A[1] - 62} A 66 66 0 0 1 ${A[0] + 40} ${A[1] - 62}`, `fill="none" stroke="${GOLD}" stroke-width="3.5" marker-end="url(#p-ah4)"`);
    return svg('0 0 280 196', ad + s);
  }

  // Kugelbahn mit Kippweichen
  const WEICHEN = [0, 1, 0, 1, 1, 1, 0]; // 0 = nach links, 1 = nach rechts (oben, Mitte l/r, unten 1–4)
  function svgKugelbahn() {
    const bx = (i) => 21 + i * 36.9, Y = [44, 92, 140], yb = 176;
    const nx = (lvl, k) => { const span = 8 / (1 << lvl); return (bx(k * span) + bx(k * span + span - 1)) / 2; };
    let s = '';
    const lane = (x1, y1, x2, y2) => `<line x1="${f1(x1)}" y1="${y1}" x2="${f1(x2)}" y2="${y2}" stroke="rgba(185,189,232,.55)" stroke-width="3"/>`;
    for (let lvl = 0; lvl < 3; lvl++) for (let k = 0; k < (1 << lvl); k++) {
      const x = nx(lvl, k), y = Y[lvl];
      for (const d of [0, 1]) {
        const [x2, y2] = lvl < 2 ? [nx(lvl + 1, 2 * k + d), Y[lvl + 1]] : [bx(2 * k + d), yb];
        s += lane(x, y, x2, y2);
      }
    }
    for (let i = 0; i < 8; i++) s += `<rect x="${f1(bx(i) - 15)}" y="${yb}" width="30" height="30" rx="4" fill="rgba(255,255,255,.06)" stroke="${VIOLET}" stroke-width="2"/>` + tx(bx(i), yb + 22, L[i], 15);
    let n = 0;
    for (let lvl = 0; lvl < 3; lvl++) for (let k = 0; k < (1 << lvl); k++, n++) {
      const x = nx(lvl, k), y = Y[lvl], dir = WEICHEN[n] ? 1 : -1;
      s += `<line x1="${f1(x - dir * 11)}" y1="${y - 11}" x2="${f1(x + dir * 13)}" y2="${y + 11}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${y}" r="3.5" fill="${DARK}"/>`;
    }
    [1, 2, 3].forEach((b, i) => { const x = 150 - i * 26; s += `<circle cx="${x}" cy="13" r="10" fill="${PINK}"/>` + `<text x="${x}" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="${DARK}" font-family="sans-serif">${b}</text>`; });
    s += `<line x1="${f1(nx(0, 0))}" y1="22" x2="${f1(nx(0, 0))}" y2="${Y[0] - 12}" stroke="rgba(185,189,232,.55)" stroke-width="3"/>`;
    return svg('0 0 300 212', s);
  }

  // ---------- Fragen ----------
  QUIZ_ADD([
    // ===== leicht / mittel =====
    { id: 'p-baumhaus', fam: 'rebus-kompositum', cat: 'Bilder', type: 'text',
      q: 'Welches Wort zeigen die beiden Bilder zusammen?', svg: svgBaumHaus(),
      a: 'BAUMHAUS', r: [1, 1, 0, 0, 0], ex: 'Baum + Haus = Baumhaus.' },
    { id: 'p-schatten-laenge', fam: 'schatten-laenge', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Die Sonne scheint auf vier Pfähle. Welcher Schatten kann so nicht stimmen?', svg: svgSchatten(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 1, 1, 0, 0],
      ex: 'Bei gleichem Sonnenstand gilt: Je höher der Pfahl, desto länger der Schatten. Nur der höchste Pfahl B wirft hier einen viel zu kurzen Schatten.' },
    { id: 'p-silhouette', fam: 'silhouette', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welcher Schattenriss gehört zu dem Roboter oben?', svg: svgSilhouette(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 1, 1, 0, 0],
      ex: 'Antenne links, der Arm rechts im Bild oben – das passt nur bei B. A ist spiegelverkehrt, bei C ist der falsche Arm oben, bei D sitzt die Antenne rechts.' },
    { id: 'p-ecken-folge', fam: 'ecken-abschneiden', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Feld setzt die Reihe fort?', svg: svgEckenFolge(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 1, 0, 0],
      ex: 'Im Uhrzeigersinn wird jedes Mal eine Ecke mehr abgeschnitten, und die Farbe wechselt pink – türkis. Als Nächstes: alle vier Ecken weg, pink.' },
    { id: 'p-netz-kein-wuerfel', fam: 'netz-kein-wuerfel', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Drei dieser Netze lassen sich zu einem Würfel falten. Welches nicht?', svg: svgNetze(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 1, 1, 1, 0],
      ex: 'Bei C bilden die vier Felder unten den Rundum-Streifen. Beide oberen Felder klappen dann auf dieselbe Deckelseite – eine Seite bleibt offen.' },
    { id: 'p-zahnrad-schnell', fam: 'zahnrad-tempo', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Die Zahnräder greifen ineinander und drehen sich. Welches dreht sich am schnellsten?', svg: svgZahnradSchnell(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [1, 1, 1, 0, 0],
      ex: 'Am Rand laufen alle Zähne gleich schnell vorbei. Das kleinste Rad (B) braucht dafür die meisten Umdrehungen.' },
    { id: 'p-matrix-viertel', fam: 'matrix-drehen', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches Feld gehört an die Stelle des Fragezeichens?', svg: svgMatrixDrehen(),
      opts: ['A', 'B', 'C', 'D'], a: 3, r: [2, 1, 1, 0, 0],
      ex: 'Von Feld zu Feld wandert der Viertelkreis eine Ecke im Uhrzeigersinn weiter, jede Zeile hat ihre Farbe. Unten: rechts unten, links unten, links oben – in Gold.' },
    { id: 'p-see-woerter', fam: 'wasser-spiegel', cat: 'Bilder', type: 'choice',
      q: 'Die Schilder spiegeln sich gleich im ruhigen See. Bei welchem Wort sieht das Spiegelbild genauso aus wie das Schild?', svg: svgSeeWoerter(),
      opts: ['ECHO', 'KINO', 'HOSE', 'CHOR'], a: 0, r: [2, 2, 1, 0, 0],
      ex: 'Im Wasser stehen die Buchstaben auf dem Kopf, aber die Reihenfolge bleibt. E, C, H und O sind oben und unten gleich. N, S und R werden verdreht.' },
    { id: 'p-fisch-tisch', fam: 'rebus-tausch', cat: 'Bilder', type: 'text',
      q: 'Welches Wort ergibt dieses Bilderrätsel?', svg: svgFischTisch(),
      a: 'TISCH', r: [1, 2, 0, 0, 0], ex: 'Im FISCH wird das F durch ein T ersetzt: TISCH.' },
    { id: 'p-kopfstand-form', fam: 'symmetrie-erkennen', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Du drehst das Handy einmal auf den Kopf. Welche Figur sieht danach genauso aus wie vorher?', svg: svgKopfstand(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 2, 0, 0],
      ex: 'Auf dem Kopf ändern sich Herz (Spitze oben), Mond (öffnet links) und Pfeil (zeigt abwärts). Nur die Treppenform C bleibt bei einer halben Drehung gleich.' },
    // ===== schwer =====
    { id: 'p-bau-gedreht', fam: 'bau-drehen-spiegeln', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welcher der vier Würfelbauten ist derselbe wie oben – nur auf dem Tisch gedreht?', svg: svgBau3D(),
      opts: ['A', 'B', 'C', 'D'], a: 3, r: [2, 2, 1, 1, 0],
      ex: 'D ist der Bau, um eine Vierteldrehung gedreht. Geht man vom Turm aus die Dreierreihe entlang, knickt der letzte Würfel nach rechts ab – so auch bei D. Bei A, B und C knickt er nach links ab: Das sind Spiegelbilder, durch Drehen allein bekommt man sie nicht.' },
    { id: 'p-farbwuerfel', fam: 'farbnetz-wuerfel', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das bunte Netz wird zu einem Würfel gefaltet, die bunte Seite kommt nach außen. Welcher Würfel kann daraus entstehen?', svg: svgFarbNetz(),
      opts: ['A', 'B', 'C', 'D'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'Gegenüber: Pink–Gelb (B raus), Türkis–Grün, Weiß–Lila. Gefaltet: Türkis vorn, Pink oben, Lila rechts (A). C und D sind spiegelverkehrt (bunt innen).' },
    { id: 'p-labyrinth', fam: 'labyrinth-eingang', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Durch welchen Eingang kommst du zum Stern in der Mitte?', svg: svgLabyrinth(),
      opts: ['A', 'B', 'C', 'D'], a: 3, r: [2, 1, 1, 1, 0],
      ex: 'Nur der Weg von D (links) führt bis zum Stern. Von A, B und C aus landet man in abgeschlossenen Bereichen. Tipp: Man kann auch rückwärts vom Stern aus suchen.' },
    { id: 'p-eimer-hoch', fam: 'zahnrad-eimer', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das erste Zahnrad dreht sich in Pfeilrichtung. Jeder Eimer hängt an einem Seil, das auf die Achse seines Rads gewickelt ist. Welcher Eimer wird hochgezogen?', svg: svgEimer(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [2, 2, 1, 1, 0],
      ex: 'Die Räder drehen abwechselnd rechts- und linksherum. Ein Seil wird aufgewickelt, wenn seine Seite der Achse nach oben läuft: beim 3. Rad (rechtsherum) ist das die linke Seite – dort hängt C. Alle anderen Seile werden abgewickelt.' },
    { id: 'p-ringe', fam: 'ringe-verhakt', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Fünf Ringe liegen auf dem Tisch. Du hebst Ring A hoch. Welche Ringe hängen dann daran?', svg: svgRinge(),
      opts: ['Nur B', 'B und C', 'B, C und D', 'Alle vier'], a: 1, r: [2, 1, 2, 1, 0],
      ex: 'Zwei Ringe sind nur verhakt, wenn einer an einer Kreuzung oben und an der anderen unten liegt. C liegt an beiden Kreuzungen über D – die beiden sind gar nicht verbunden.' },
    { id: 'p-knoten', fam: 'knoten-ziehen', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Du ziehst jede Schnur an beiden Enden kräftig auseinander. Bei welcher bleibt ein Knoten übrig?', svg: svgKnoten(),
      opts: ['A', 'B', 'C', 'D'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'Bei nur drei Kreuzungen bleibt ein Knoten nur, wenn die Schnur entlang ihres Weges immer abwechselnd oben und unten durchläuft. Das ist nur bei A so – bei den anderen läuft sie zweimal hintereinander oben drüber, die Schlingen rutschen heraus.' },
    { id: 'p-papier-schnitt', fam: 'papier-falten', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein Blatt wird zweimal gefaltet, dann wird an der Faltecke und am Rand geschnitten (3). Wie sieht es aufgefaltet aus?', svg: svgPapier(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 2, 1, 1, 0],
      ex: 'Die Ecke mit beiden Faltkanten ist die Blattmitte: Aus dem Viertelkreis wird ein Loch in der Mitte. Die Kerbe am offenen Rand wird zweimal gespiegelt – vier Kerben, links und rechts.' },
    { id: 'p-wanduhr', fam: 'rebus-tausch-kompositum', cat: 'Bilder', type: 'text',
      q: 'Welches Wort ergibt dieses Bilderrätsel?', svg: svgWandUhr(),
      a: 'WANDUHR', r: [2, 2, 1, 0, 0], ex: 'HAND mit W statt H wird WAND – dazu die UHR: WANDUHR.' },
    { id: 'p-see-schild', fam: 'wasser-spiegel', cat: 'Bilder', type: 'text',
      q: 'Das Schild am Ufer ist hier abgeschnitten – du siehst nur sein Spiegelbild im See. Was steht auf dem Schild?', svg: svgSeeSchild(),
      a: 'FREIBAD', r: [1, 1, 1, 0, 0], ex: 'Im Wasser steht die Schrift auf dem Kopf, die Reihenfolge der Buchstaben bleibt aber: FREIBAD.' },
    { id: 'p-vorderansicht', fam: 'wuerfelbau-ansicht', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Wie sieht der Würfelbau von vorn aus, also aus Pfeilrichtung?', svg: svgVorn(),
      opts: ['A', 'B', 'C', 'D'], a: 3, r: [2, 2, 1, 1, 0],
      ex: 'Von vorn sieht man links den Turm aus drei Würfeln, daneben zwei Spalten mit je zwei Würfeln: D. A ist die Ansicht von rechts, B spiegelverkehrt, C die Ansicht von oben.' },
    // ===== sehr schwer =====
    { id: 'p-spiegel-buchstaben', fam: 'buchstabe-mit-spiegelbild', cat: 'Bilder', type: 'text', letters: true,
      q: 'Welcher Buchstabe steckt im nächsten Bild?', svg: svgSpiegelBuchstaben(),
      a: 'O', r: [2, 4, 1, 0, 0],
      ex: 'Jedes Bild ist ein Buchstabe, an den rechts sein Spiegelbild angesetzt ist: K, L, M, N – als Nächstes kommt O.' },
    { id: 'p-schattenschrift', fam: 'schattenschrift', cat: 'Bilder', type: 'text',
      q: 'Welches Wort ist hier zu sehen?', svg: svgSchattenschrift(),
      a: 'LICHT', r: [1, 2, 1, 0, 0],
      ex: 'Gezeichnet sind nur die Schatten von unsichtbaren Blockbuchstaben – die Lücken darüber bilden das Wort LICHT.' },
    { id: 'p-anfangsbilder', fam: 'bilder-anfangsbuchstaben', cat: 'Bilder', type: 'text',
      q: 'Welches Wort verstecken diese Bilder?', svg: svgAnfangsbilder(),
      a: 'FEUER', r: [2, 2, 1, 0, 0],
      ex: 'Die Anfangsbuchstaben: Fisch, Ei, Uhr, Ei, Ring – FEUER.' },
    { id: 'p-innen-aussen', fam: 'innen-aussen', cat: 'Bilder', type: 'text', letters: true,
      q: 'Die weiße Linie ist eine einzige geschlossene Linie. Fünf Punkte liegen innerhalb, einer außerhalb. Welcher liegt außerhalb?', svg: svgInnenAussen(),
      a: 'D', r: [2, 2, 1, 2, 0],
      ex: 'Vom Rand aus wechselt man bei jedem Überqueren einer Linie zwischen außen und innen. D liegt im Gang, der von links oben als Außenbereich hineinführt – alle anderen Punkte liegen im Innern des spiralförmigen Bandes.' },
    { id: 'p-draufsicht-buchstabe', fam: 'wuerfelbau-ansicht', cat: 'Bilder', type: 'text', letters: true,
      q: 'Von oben betrachtet bilden die Würfeltürme einen Großbuchstaben – der Pfeil zeigt, wo bei ihm oben ist. Welcher Buchstabe ist es? (Kein Turm ist verdeckt.)', svg: svgDraufsicht(),
      a: 'E', r: [2, 2, 1, 1, 0],
      ex: 'Von oben zählt nur, welche Bodenfelder belegt sind, nicht die Höhe: ein langer Balken in Pfeilrichtung, links davon, mit drei Armen nach rechts – oben, in der Mitte und unten. Das ist ein E.' },
    { id: 'p-becher', fam: 'becher-roehren', cat: 'Bilder', type: 'text', letters: true,
      q: 'Wasser läuft langsam in Becher A. Der rote Stopfen ist zu. Welcher Becher ist als Erster bis zum Rand voll?', svg: svgBecher(),
      a: 'E', r: [3, 2, 2, 1, 0],
      ex: 'A läuft über das tiefere rechte Rohr nach C ab, bevor es das linke Rohr erreicht – B und D bleiben leer. In C ist das Bodenrohr verstopft, also steigt das Wasser bis zum Seitenrohr und fließt nach E. E hat keinen Abfluss und wird als Erster voll.' },
    { id: 'p-laser', fam: 'laser-spiegel', cat: 'Bilder', type: 'text', letters: true,
      q: 'Der Laserstrahl wird von den Spiegeln abgelenkt (sie spiegeln auf beiden Seiten). Bei welchem Buchstaben verlässt er das Feld?', svg: svgLaser(),
      a: 'O', r: [2, 2, 2, 2, 0],
      ex: 'Rechts, runter, rechts, hoch, links – dann trifft er den ersten Spiegel noch einmal von hinten und läuft nach oben, links und oben hinaus bei O. Wer den Spiegel nur als einseitig ansieht, landet woanders.' },
    { id: 'p-sterne', fam: 'sternlinien', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Drei Sterne bestehen aus einer einzigen geschlossenen Zickzacklinie. Einer besteht aus zwei getrennten Linien. Welcher?', svg: svgSterne(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 2, 1, 2, 0],
      ex: 'B (zehn Spitzen, immer vier weiter verbunden) sind zwei übereinanderliegende Fünfsterne. Bei den anderen kommt man beim Nachfahren erst nach allen Spitzen wieder am Start an.' },
    { id: 'p-zahnrad-buchstabe', fam: 'zahnrad-buchstabe', cat: 'Bilder', type: 'text', letters: true,
      q: 'Rad A dreht sich genau einmal ganz herum, in Pfeilrichtung. Welcher Buchstabe des rechten Rads steht danach unter dem roten Zeiger?', svg: svgZahnradBuchstabe(),
      a: 'M', r: [3, 2, 1, 2, 1],
      ex: 'A schiebt 15 Zähne weiter, das rechte Rad (12 Zähne) dreht sich also 1¼-mal – über das Zwischenrad B in dieselbe Richtung wie A, im Uhrzeigersinn. Die Viertelumdrehung bringt den Buchstaben von links (M) nach oben.' },
    { id: 'p-kugelbahn', fam: 'kugelbahn-weichen', cat: 'Bilder', type: 'text', letters: true,
      q: 'Drei Kugeln rollen nacheinander hinein. Jede Weiche lenkt eine Kugel zu ihrem tiefer liegenden Ende und klappt danach auf die andere Seite um. In welches Fach fällt die dritte Kugel?', svg: svgKugelbahn(),
      a: 'B', r: [3, 2, 1, 2, 0],
      ex: 'Kugel 1: links, rechts, rechts → D. Kugel 2: oben jetzt rechts, dann links, rechts → F. Kugel 3: oben wieder links, die Weiche darunter ist inzwischen links tiefer, die unterste rechts → B.' },
  ]);
})();

// ---- bildlogik2.js ----
// Bildlogik 2 (Kategorie „Bilder“, Präfix p2-) – räumliches und mechanisches Denken:
// Zahnräder, Riemen, Waagen, Wege und Labyrinthe, Wasser/Gefäße, Schatten, Schnitte.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240',
    GREEN = '#34d399', BROWN = '#c08457', RED = '#ff4d6d', SOFT = '#b9bde8', GEARF = '#c4b5fd', GEARS = '#8b5cf6';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const line = (x1, y1, x2, y2, col = WHITE, w = 3, extra = '') =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra ? ' ' + extra : ''}/>`;
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const txd = (x, y, t, size = 16) => `<text class="tx inv" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const circ = (cx, cy, r, extra) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" ${extra}/>`;
  const L = 'ABCDEFGH';
  // Pfeilspitze an (x, y), zeigt in Richtung ang (Bogenmaß)
  const head = (x, y, ang, s = 11, col = GOLD) => poly([
    [x + s * Math.cos(ang), y + s * Math.sin(ang)],
    [x + s * 0.7 * Math.cos(ang + 2.4), y + s * 0.7 * Math.sin(ang + 2.4)],
    [x + s * 0.7 * Math.cos(ang - 2.4), y + s * 0.7 * Math.sin(ang - 2.4)]], `fill="${col}"`);
  // Bogenpfeil um (cx, cy) von Winkel a0 nach a1 (Grad, Bildschirm: wachsend = im Uhrzeigersinn)
  function arcArrow(cx, cy, r, a0, a1, col = GOLD) {
    const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    const cw = a1 > a0, large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    const a = a1 * Math.PI / 180, tang = cw ? a + Math.PI / 2 : a - Math.PI / 2;
    return `<path d="M ${f1(x0)} ${f1(y0)} A ${r} ${r} 0 ${large} ${cw ? 1 : 0} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>` +
      head(x1, y1, tang, 12, col);
  }
  // Zahnrad mit eigener Farbe (Zahnmitte bei phase + 0.5 Schritt, Lückenmitte bei phase + 2.5 Schritt)
  function gear(cx, cy, r, teeth, phase = 0, fill = GEARF, stroke = GEARS, hub = true) {
    const p = [];
    for (let i = 0; i < teeth * 4; i++) {
      const a = i * Math.PI * 2 / (teeth * 4) + phase;
      const rr = (i % 4 < 2) ? r + 7 : r - 3;
      p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    return poly(p, `fill="${fill}" stroke="${stroke}" stroke-width="2"`) + (hub ? circ(cx, cy, Math.max(5, r * 0.3), `fill="#ede9fe"`) : '');
  }
  const gapAt = (teeth, ang) => ang - 2.5 * Math.PI * 2 / (teeth * 4);   // Phase: Lücke zeigt in Richtung ang
  const toothAt = (teeth, ang) => ang - 0.5 * Math.PI * 2 / (teeth * 4); // Phase: Zahn zeigt in Richtung ang

  // ===================== leicht =====================

  // Wasserrad: Wasser fällt links auf die Schaufeln
  function svgWasserrad() {
    const cx = 165, cy = 116, R = 56;
    let s = `<rect x="24" y="190" width="262" height="14" rx="3" fill="${CYAN}" opacity=".35"/>`;
    s += line(cx, cy, cx - 46, 196, SOFT, 5) + line(cx, cy, cx + 46, 196, SOFT, 5);
    for (let k = 0; k < 8; k++) {
      const a = (13 + k * 45) * Math.PI / 180, c = Math.cos(a), si = Math.sin(a), px = -si, py = c;
      s += line(cx, cy, cx + R * c, cy + R * si, SOFT, 3);
      const r0 = R - 2, r1 = R + 20, w = 7;
      s += poly([[cx + r0 * c + w * px, cy + r0 * si + w * py], [cx + r1 * c + w * px, cy + r1 * si + w * py],
        [cx + r1 * c - w * px, cy + r1 * si - w * py], [cx + r0 * c - w * px, cy + r0 * si - w * py]], `fill="${GOLD}"`);
    }
    s += circ(cx, cy, R, `fill="none" stroke="${VIOLET}" stroke-width="5"`) + circ(cx, cy, 9, `fill="${WHITE}"`);
    // Rohr und Wasserstrahl (links von der Achse)
    s += `<rect x="14" y="12" width="118" height="18" rx="4" fill="${BROWN}"/>`;
    s += `<rect x="117" y="30" width="13" height="26" fill="${CYAN}"/>`;
    s += circ(112, 62, 3, `fill="${CYAN}"`) + circ(134, 64, 2.5, `fill="${CYAN}"`);
    return svg('0 0 300 210', s);
  }

  // Zahnstange über einem Zahnrad, Pfeil unten nach rechts (= gegen den Uhrzeigersinn)
  function svgZahnstange() {
    const cx = 150, cy = 122, r = 40, T = 12, pitch = 2 * Math.PI * r / T;
    let s = `<rect x="14" y="36" width="272" height="30" rx="3" fill="${BROWN}"/>`;
    for (let k = -6; k <= 6; k++) {
      const x = cx + k * pitch;
      if (x < 20 || x > 280) continue;
      s += poly([[x - 6, 65], [x + 6, 65], [x + 3.5, 84], [x - 3.5, 84]], `fill="${BROWN}"`);
    }
    s += gear(cx, cy, r, T, gapAt(T, -Math.PI / 2));
    s += arcArrow(cx, cy, 62, 150, 30);
    return svg('0 0 300 200', s);
  }

  // Zwei Balkenwaagen
  function balance(cx, tilt, left, right) {
    const py = 52, half = 48, t = tilt * Math.PI / 180;
    const lx = cx - half * Math.cos(t), ly = py + half * Math.sin(t), rx = cx + half * Math.cos(t), ry = py - half * Math.sin(t);
    let s = poly([[cx - 26, 152], [cx + 26, 152], [cx, 132]], `fill="${SOFT}"`) + line(cx, 140, cx, py, SOFT, 5);
    s += line(lx, ly, rx, ry, WHITE, 5) + circ(cx, py, 5, `fill="${GOLD}"`);
    [[lx, ly, left], [rx, ry, right]].forEach(([x, y, shape]) => {
      const pan = y + 46;
      s += line(x, y, x - 18, pan, SOFT, 2) + line(x, y, x + 18, pan, SOFT, 2);
      s += `<path d="M ${f1(x - 23)} ${f1(pan)} Q ${f1(x)} ${f1(pan + 13)} ${f1(x + 23)} ${f1(pan)} Z" fill="${SOFT}"/>`;
      if (shape === 'kreis') s += circ(x, pan - 13, 13, `fill="${PINK}"`);
      if (shape === 'quadrat') s += `<rect x="${f1(x - 13)}" y="${f1(pan - 26)}" width="26" height="26" fill="${CYAN}"/>`;
      if (shape === 'dreieck') s += poly([[x - 15, pan], [x + 15, pan], [x, pan - 27]], `fill="${GOLD}"`);
    });
    return s;
  }
  function svgWaagen() {
    return svg('0 0 300 160', balance(72, 12, 'kreis', 'quadrat') + balance(228, -12, 'kreis', 'dreieck'));
  }

  // Sonne und Schatten in vier Bildern
  function sunScene(x0, sunX, sunY, dir, len) {
    let s = `<rect x="${x0}" y="6" width="66" height="104" rx="8" fill="rgba(255,255,255,.05)" stroke="${VIOLET}" stroke-width="2"/>`;
    s += `<rect x="${x0 + 2}" y="80" width="62" height="24" fill="#4f8a55"/>`;
    const bx = x0 + 33;
    s += poly([[bx, 82], [bx + dir * len, 82], [bx + dir * len + dir * 3, 90], [bx + 1 * dir, 90]], `fill="#173a1f"`);
    s += `<rect x="${bx - 3}" y="56" width="6" height="28" fill="${BROWN}"/>` + circ(bx, 48, 13, `fill="${GREEN}"`);
    s += circ(sunX, sunY, 7, `fill="${GOLD}"`);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      s += line(sunX + 10 * Math.cos(a), sunY + 10 * Math.sin(a), sunX + 14 * Math.cos(a), sunY + 14 * Math.sin(a), GOLD, 2);
    }
    return s;
  }
  function svgSonne() {
    const xs = [6, 79, 152, 225];
    let s = sunScene(xs[0], xs[0] + 52, 24, 1, 26) + sunScene(xs[1], xs[1] + 14, 24, -1, 26) +
      sunScene(xs[2], xs[2] + 14, 24, 1, 26) + sunScene(xs[3], xs[3] + 14, 30, -1, 22);
    xs.forEach((x, i) => { s += tx(x + 33, 130, L[i]); });
    return svg('0 0 300 138', s);
  }

  // Roboter auf einem 4×4-Feld mit Pfeil-Befehlen
  function arrowGlyph(x, y, dir) {
    const a = { u: -Math.PI / 2, d: Math.PI / 2, l: Math.PI, r: 0 }[dir], c = Math.cos(a), si = Math.sin(a);
    return line(x - 9 * c, y - 9 * si, x + 4 * c, y + 4 * si, GOLD, 4) + head(x + 3 * c, y + 3 * si, a, 10);
  }
  function svgRoboter() {
    const grid = ['LFRM', 'HKBT', 'DPWG', '*NSZ'], c = 46, x0 = 58, y0 = 6;
    let s = '';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
      const x = x0 + k * c, y = y0 + r * c;
      s += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="rgba(34,211,238,.10)" stroke="${CYAN}" stroke-width="2"/>`;
      const ch = grid[r][k];
      if (ch === '*') {
        const st = [];
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 7 : 16; st.push([x + c / 2 + rr * Math.cos(a), y + c / 2 + rr * Math.sin(a)]); }
        s += poly(st, `fill="${GOLD}"`);
      } else s += tx(x + c / 2, y + c / 2 + 8, ch, 22);
    }
    'urruuld'.split('').forEach((d, i) => { s += arrowGlyph(48 + i * 34, 218, d); });
    return svg('0 0 300 236', s);
  }

  // Großes und kleines Zahnrad
  function svgUebersetzung() {
    let s = gear(100, 92, 60, 24, gapAt(24, 0)) + gear(184, 92, 20, 8, toothAt(8, Math.PI));
    s += tx(100, 186, '24 Zähne', 15) + tx(184, 140, '8 Zähne', 15);
    return svg('0 0 260 196', s);
  }

  // ===================== mittel =====================

  // Teekanne mit Ausguss, vier Höhenlinien
  function svgTeekanne() {
    let s = `<path d="M 80 70 L 200 70 Q 222 122 206 178 Q 140 194 74 178 Q 58 122 80 70 Z" fill="#6d63c9" stroke="${WHITE}" stroke-width="2"/>`;
    s += poly([[204, 124], [242, 104], [258, 104], [210, 166]], `fill="#6d63c9"`) +
      `<path d="M 204 124 L 242 104 M 258 104 L 210 166" fill="none" stroke="${WHITE}" stroke-width="2"/>` + `<ellipse cx="250" cy="104" rx="8" ry="2.5" fill="#0a0d24" stroke="${WHITE}" stroke-width="1.5"/>`;
    s += `<path d="M 92 70 Q 140 40 188 70 Z" fill="#8b80e0" stroke="${WHITE}" stroke-width="2"/>` + circ(140, 50, 6, `fill="#8b80e0" stroke="${WHITE}" stroke-width="2"`);
    s += `<path d="M 74 92 C 26 92 26 162 70 160" fill="none" stroke="#6d63c9" stroke-width="9" stroke-linecap="round"/>`;
    [[70, 'A'], [86, 'B'], [104, 'C'], [140, 'D']].forEach(([y, l]) => {
      s += line(34, y, 284, y, GOLD, 2, 'stroke-dasharray="6 5"') + tx(18, y + 6, l, 16);
    });
    return svg('0 0 300 200', s);
  }

  // Zahnrad-Netz (Baum aus sieben Rädern)
  function svgZahnradNetz() {
    const G = [['A', 140, 112, 10], ['B', 84.2, 112, 8], ['C', 195.8, 112, 8], ['D', 60.6, 61.4, 10], ['E', 62.7, 158, 8], ['F', 219.4, 61.4, 10], ['G', 270, 85, 8]];
    let s = '';
    G.forEach(([n, x, y, t], i) => { s += gear(x, y, t * 16 / (2 * Math.PI), t, i * 0.37); });
    G.forEach(([n, x, y]) => { s += txd(x, y + 6, n, 15); });
    s += arcArrow(140, 112, 44, 236, 304);
    return svg('0 0 300 192', s);
  }

  // Würfel mit Schnitt durch zwei gegenüberliegende Kanten
  function cubePts(x0 = 70, y0 = 80, a = 100, dx = 50, dy = -40) {
    return { f00: [x0, y0], f10: [x0 + a, y0], f11: [x0 + a, y0 + a], f01: [x0, y0 + a],
      b00: [x0 + dx, y0 + dy], b10: [x0 + a + dx, y0 + dy], b11: [x0 + a + dx, y0 + a + dy], b01: [x0 + dx, y0 + a + dy] };
  }
  function cubeFrame(P) {
    const E = (a, b, dash) => line(P[a][0], P[a][1], P[b][0], P[b][1], WHITE, 2.5, dash ? 'stroke-dasharray="6 5" opacity=".7"' : '');
    let s = poly([P.f00, P.f10, P.f11, P.f01], `fill="rgba(34,211,238,.12)"`) + poly([P.f00, P.f10, P.b10, P.b00], `fill="rgba(34,211,238,.18)"`) +
      poly([P.f10, P.b10, P.b11, P.f11], `fill="rgba(34,211,238,.08)"`);
    s += E('b00', 'b01', 1) + E('b01', 'b11', 1) + E('f01', 'b01', 1);
    return { s, E };
  }
  function svgDiagonal() {
    const P = cubePts();
    const { s: base, E } = cubeFrame(P);
    let s = base + poly([P.f00, P.f10, P.b11, P.b01], `fill="${GOLD}" opacity=".5" stroke="${GOLD}" stroke-width="2"`);
    [['f00', 'f10'], ['f10', 'f11'], ['f11', 'f01'], ['f01', 'f00'], ['f00', 'b00'], ['f10', 'b10'], ['f11', 'b11'], ['b00', 'b10'], ['b10', 'b11']].forEach(([a, b]) => { s += E(a, b); });
    return svg('0 0 290 200', s);
  }

  // Wippe mit Klötzen
  function svgWippe() {
    let s = line(10, 172, 290, 172, SOFT, 2) + poly([[150, 128], [128, 172], [172, 172]], `fill="${SOFT}"`);
    s += `<rect x="14" y="118" width="272" height="10" rx="3" fill="${BROWN}"/>`;
    for (let d = 1; d <= 4; d++) {
      [150 - 32 * d, 150 + 32 * d].forEach((x) => { s += line(x, 128, x, 136, WHITE, 2) + tx(x, 152, String(d), 13); });
    }
    for (let i = 0; i < 4; i++) s += `<rect x="43" y="${94 - i * 24}" width="22" height="22" rx="2" fill="${CYAN}" stroke="${DARK}" stroke-width="1.5"/>`;
    s += `<rect x="203" y="70" width="22" height="46" rx="3" fill="none" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>` + tx(214, 100, '?', 22);
    return svg('0 0 300 180', s);
  }

  // Labyrinth 5×5 mit einer Schleife
  const MAZE_OPEN = [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 2, 1], [2, 1, 3, 1], [3, 1, 4, 1], [4, 1, 4, 2], [4, 2, 4, 3], [3, 3, 4, 3], [3, 2, 3, 3], [2, 2, 3, 2],
    [1, 2, 2, 2], [1, 2, 1, 3], [1, 3, 2, 3], [2, 3, 2, 4], [2, 4, 3, 4], [3, 4, 4, 4], [1, 4, 2, 4], [0, 4, 1, 4], [0, 3, 0, 4], [0, 2, 0, 3],
    [0, 1, 0, 2], [4, 0, 4, 1], [3, 0, 4, 0], [2, 0, 3, 0], [3, 1, 3, 2]];
  function svgLabyrinth() {
    const N = 5, c = 44, x0 = 40, y0 = 8;
    const open = new Set(MAZE_OPEN.map(([a, b, cc, d]) => [a, b, cc, d].join()));
    const isOpen = (a, b, cc, d) => open.has([a, b, cc, d].join()) || open.has([cc, d, a, b].join());
    let s = `<rect x="${x0}" y="${y0}" width="${N * c}" height="${N * c}" fill="rgba(34,211,238,.08)"/>`;
    s += tx(x0 + c / 2, y0 + c / 2 + 8, 'S', 22) + tx(x0 + 4.5 * c, y0 + 4.5 * c + 8, 'Z', 22, `fill="${GOLD}"`);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (x < N - 1 && !isOpen(x, y, x + 1, y)) s += line(x0 + (x + 1) * c, y0 + y * c, x0 + (x + 1) * c, y0 + (y + 1) * c, WHITE, 4);
      if (y < N - 1 && !isOpen(x, y, x, y + 1)) s += line(x0 + x * c, y0 + (y + 1) * c, x0 + (x + 1) * c, y0 + (y + 1) * c, WHITE, 4);
    }
    s += `<rect x="${x0}" y="${y0}" width="${N * c}" height="${N * c}" fill="none" stroke="${WHITE}" stroke-width="5"/>`;
    return svg('0 0 300 236', s);
  }

  // Gefäß und vier Füllkurven
  function svgFuellkurve() {
    let s = `<path d="M 45 40 L 45 110 L 20 110 L 20 180 L 100 180 L 100 110 L 75 110 L 75 40" fill="rgba(34,211,238,.12)" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<rect x="56" y="8" width="8" height="40" fill="${CYAN}"/>`;
    const curves = [[[0, 0], [1, 1]], [[0, 0], [0.25, 0.5], [1, 1]], [[0, 0], [0.75, 0.5], [1, 1]], [[0, 0], [0.4, 0.3], [0.6, 0.7], [1, 1]]];
    curves.forEach((cv, i) => {
      const gx = 136 + (i % 2) * 82, gy = 14 + Math.floor(i / 2) * 96;
      s += line(gx, gy, gx, gy + 66, WHITE, 2) + line(gx, gy + 66, gx + 68, gy + 66, WHITE, 2);
      s += head(gx, gy - 2, -Math.PI / 2, 7, WHITE) + head(gx + 70, gy + 66, 0, 7, WHITE);
      s += `<polyline points="${pts(cv.map(([t, h]) => [gx + 2 + 60 * t, gy + 66 - 60 * h]))}" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>`;
      s += tx(gx - 12, gy + 14, L[i], 15);
    });
    return svg('0 0 300 200', s);
  }

  // Lampe und Schatten dreier Pfähle
  function svgLampe() {
    const g = 170, lamp = [110, 30];
    let s = `<rect x="6" y="${g}" width="288" height="14" fill="#8f94c4"/>`;
    [[60, 40], [180, 50], [250, 30]].forEach(([x, h]) => {
      const tip = lamp[0] + (x - lamp[0]) * (g - lamp[1]) / ((g - h) - lamp[1]);
      s += poly([[x, g], [tip, g], [tip, g + 8], [x, g + 8]], `fill="#05061a"`);
      s += `<rect x="${x - 4}" y="${g - h}" width="8" height="${h}" fill="${CYAN}"/>`;
    });
    [[60, 50], [110, 30], [160, 40], [220, 20]].forEach(([x, y], i) => {
      s += `<rect x="${x - 4}" y="${y - 13}" width="8" height="6" fill="${SOFT}"/>` + circ(x, y, 7, `fill="${GOLD}"`) + tx(x + 16, y + 6, L[i], 15);
    });
    return svg('0 0 300 190', s);
  }

  // ===================== schwer =====================

  // Riemen um sechs Räder, zwei davon von außen angedrückt
  function beltPath(P) {
    // P: [{x, y, r, s}] in Laufrichtung (im Uhrzeigersinn); s = +1: Rad innerhalb der Schlaufe, -1: außerhalb
    const n = P.length, seg = [];
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n], Dx = b.x - a.x, Dy = b.y - a.y, D = Math.hypot(Dx, Dy);
      const ra = a.s * a.r, rb = b.s * b.r, phi = Math.atan2(Dy, Dx), al = Math.acos((rb - ra) / D);
      let best = null;
      for (const psi of [phi + al, phi - al]) {
        const nx = Math.cos(psi), ny = Math.sin(psi), dx = ny, dy = -nx;
        if (Dx * dx + Dy * dy > 0) best = { nx, ny };
      }
      seg.push({ p1: [a.x - ra * best.nx, a.y - ra * best.ny], p2: [b.x - rb * best.nx, b.y - rb * best.ny] });
    }
    let d = `M ${f1(seg[0].p1[0])} ${f1(seg[0].p1[1])}`;
    for (let i = 0; i < n; i++) {
      const sg = seg[i], nxt = seg[(i + 1) % n], c = P[(i + 1) % n];
      d += ` L ${f1(sg.p2[0])} ${f1(sg.p2[1])}`;
      const a0 = Math.atan2(sg.p2[1] - c.y, sg.p2[0] - c.x), a1 = Math.atan2(nxt.p1[1] - c.y, nxt.p1[0] - c.x);
      let sweep = c.s > 0 ? a1 - a0 : a0 - a1;
      while (sweep < 0) sweep += 2 * Math.PI;
      d += ` A ${c.r} ${c.r} 0 ${sweep > Math.PI ? 1 : 0} ${c.s > 0 ? 1 : 0} ${f1(nxt.p1[0])} ${f1(nxt.p1[1])}`;
    }
    return d + ' Z';
  }
  function svgRiemen() {
    const P = [{ n: 'A', x: 62, y: 62, r: 28, s: 1 }, { n: 'E', x: 150, y: 58, r: 15, s: -1 }, { n: 'B', x: 236, y: 54, r: 22, s: 1 },
      { n: 'F', x: 258, y: 112, r: 14, s: -1 }, { n: 'C', x: 236, y: 172, r: 26, s: 1 }, { n: 'D', x: 76, y: 170, r: 22, s: 1 }];
    let s = '';
    P.forEach((p) => { s += circ(p.x, p.y, p.r, `fill="${GEARF}" stroke="${GEARS}" stroke-width="2"`); });
    s += `<path d="${beltPath(P)}" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"/>`;
    P.forEach((p) => { s += txd(p.x, p.y + 6, p.n, p.r > 18 ? 17 : 14); });
    s += arcArrow(62, 62, 42, 5, 95);
    return svg('0 0 300 206', s);
  }

  // Flaschenzug mit fester und loser Rolle
  function svgFlaschenzug() {
    let s = `<rect x="30" y="8" width="240" height="12" fill="${SOFT}"/>`;
    for (let x = 36; x < 270; x += 14) s += line(x, 8, x + 8, 0, SOFT, 2);
    s += line(166, 20, 166, 50, SOFT, 4) + line(130, 130, 130, 166, SOFT, 4);
    s += circ(166, 50, 18, `fill="${GEARF}" stroke="${GEARS}" stroke-width="2"`) + circ(166, 50, 4, `fill="${DARK}"`);
    s += circ(130, 130, 18, `fill="${GEARF}" stroke="${GEARS}" stroke-width="2"`) + circ(130, 130, 4, `fill="${DARK}"`);
    s += `<path d="M 112 20 L 112 130 A 18 18 0 0 0 148 130 L 148 50 A 18 18 0 0 1 184 50 L 184 164" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`;
    s += `<rect x="102" y="166" width="56" height="38" rx="4" fill="${BROWN}"/>` + txd(130, 191, 'Last', 15);
    s += line(206, 120, 206, 168, PINK, 4) + head(206, 170, Math.PI / 2, 12, PINK) + tx(236, 150, 'ziehen', 13);
    return svg('0 0 300 212', s);
  }

  // Würfel mit abgeschnittener Ecke (Dreieck als Schnittfläche)
  function svgEckschnitt() {
    const P = cubePts();
    const { s: base, E } = cubeFrame(P);
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    let s = base;
    [['f00', 'f10'], ['f10', 'f11'], ['f11', 'f01'], ['f01', 'f00'], ['f00', 'b00'], ['f10', 'b10'], ['f11', 'b11'], ['b00', 'b10'], ['b10', 'b11']].forEach(([a, b]) => { s += E(a, b); });
    s += poly([mix(P.f10, P.f00, 0.45), mix(P.f10, P.f11, 0.45), mix(P.f10, P.b10, 0.6)], `fill="${GOLD}" opacity=".75" stroke="${GOLD}" stroke-width="2"`);
    return svg('0 0 290 200', s);
  }

  // Holzwürfel aus 3 × 3 × 3 kleinen Würfeln (isometrisch)
  function svgWuerfel27() {
    const n = 3, u = 36, cx = 150, cy = 116;
    const P = (x, y, z) => [cx + (x - y) * 0.866 * u, cy + (x + y) * 0.5 * u - z * u];
    const quad = (a, b, c, d, fill) => poly([a, b, c, d], `fill="${fill}" stroke="${DARK}" stroke-width="2"`);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      s += quad(P(i, j, n), P(i + 1, j, n), P(i + 1, j + 1, n), P(i, j + 1, n), '#e0a873');
      s += quad(P(n, i, j), P(n, i + 1, j), P(n, i + 1, j + 1), P(n, i, j + 1), '#a96f3e');
      s += quad(P(i, n, j), P(i + 1, n, j), P(i + 1, n, j + 1), P(i, n, j + 1), BROWN);
    }
    return svg('0 0 300 232', s);
  }

  // Laterne, Mann und Schatten
  function svgLaterne() {
    const g = 170, m = 22, px = 40, mx = px + 6 * m, top = g - 5 * m, head = g - 2 * m, tip = mx + 4 * m;
    let s = `<rect x="6" y="${g}" width="288" height="10" fill="#8f94c4"/>`;
    s += poly([[mx, g], [tip, g], [tip, g + 6], [mx, g + 6]], `fill="#05061a"`);
    s += line(px + 10, top, tip, g, GOLD, 1.5, 'stroke-dasharray="5 4" opacity=".8"');
    s += `<rect x="${px - 4}" y="${top}" width="8" height="${5 * m}" fill="${SOFT}"/>` + `<rect x="${px - 2}" y="${top - 4}" width="16" height="6" fill="${SOFT}"/>` + circ(px + 10, top + 5, 7, `fill="${GOLD}"`);
    s += circ(mx, head + 7, 7, `fill="${PINK}"`) + `<rect x="${mx - 6}" y="${head + 14}" width="12" height="${2 * m - 14}" rx="4" fill="${PINK}"/>`;
    s += line(px, g + 22, mx, g + 22, WHITE, 1.5) + line(px, g + 16, px, g + 28, WHITE, 1.5) + line(mx, g + 16, mx, g + 28, WHITE, 1.5) + tx((px + mx) / 2, g + 40, '6 m', 14);
    s += tx(px - 20, top + 2.5 * m + 5, '5 m', 13) + tx(mx - 22, head + m + 5, '2 m', 13);
    return svg('0 0 300 214', s);
  }

  // Schachtel 12 × 3 × 2 cm mit Ecken A und B
  function svgSchachtel() {
    const k = 16, x0 = 44, yb = 150, h = 2 * k, w = 12 * k, dx = 3 * k * 0.8, dy = -3 * k * 0.62;
    const f00 = [x0, yb - h], f10 = [x0 + w, yb - h], f11 = [x0 + w, yb], f01 = [x0, yb];
    const b00 = [f00[0] + dx, f00[1] + dy], b10 = [f10[0] + dx, f10[1] + dy], b11 = [f11[0] + dx, f11[1] + dy];
    let s = poly([f00, f10, b10, b00], `fill="#e0a873"`) + poly([f10, b10, b11, f11], `fill="#a96f3e"`) + poly([f00, f10, f11, f01], `fill="${BROWN}"`);
    [[f00, f10], [f10, f11], [f11, f01], [f01, f00], [f00, b00], [b00, b10], [b10, f10], [b10, b11], [b11, f11]].forEach(([a, b]) => { s += line(a[0], a[1], b[0], b[1], DARK, 2); });
    s += circ(f01[0], f01[1], 6, `fill="${PINK}"`) + tx(f01[0] - 2, f01[1] + 24, 'A', 16);
    s += circ(b10[0], b10[1], 6, `fill="${GOLD}"`) + tx(b10[0] + 2, b10[1] - 12, 'B', 16);
    s += tx(x0 + w / 2, yb + 26, '12 cm', 14) + tx(x0 + w + dx / 2 + 20, yb + dy / 2 + 8, '3 cm', 13) + tx(x0 - 22, yb - h / 2 + 5, '2 cm', 13);
    return svg('0 0 300 186', s);
  }

  // Straßennetz mit Einbahnstraßen
  const ONEWAY = [['00', '01', 1], ['01', '02', 0], ['02', '03', -1], ['10', '11', -1], ['11', '12', 1], ['12', '13', 0], ['20', '21', 1], ['21', '22', 1],
    ['22', '23', -1], ['00', '10', -1], ['10', '20', -1], ['01', '11', 1], ['11', '21', -1], ['02', '12', -1], ['12', '22', 0], ['03', '13', 1], ['13', '23', 1]];
  function svgEinbahn() {
    const pos = (k) => [40 + (+k[1]) * 73, 30 + (+k[0]) * 70];
    let s = '';
    ONEWAY.forEach(([a, b]) => { const [x1, y1] = pos(a), [x2, y2] = pos(b); s += line(x1, y1, x2, y2, '#5b58a0', 12); });
    ONEWAY.forEach(([a, b, d]) => {
      if (!d) return;
      const [x1, y1] = pos(d > 0 ? a : b), [x2, y2] = pos(d > 0 ? b : a);
      s += head((x1 + x2) / 2 - 4 * Math.sign(x2 - x1), (y1 + y2) / 2 - 4 * Math.sign(y2 - y1), Math.atan2(y2 - y1, x2 - x1), 13, GOLD);
    });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const [x, y] = pos(`${r}${c}`);
      s += r + c === 0 ? circ(x, y, 13, `fill="${PINK}"`) + txd(x, y + 6, 'S', 16) : circ(x, y, 8, `fill="${WHITE}"`);
    }
    return svg('0 0 300 200', s);
  }

  // Straßenkarte mit Kilometern
  const ROUTE_POS = { A: [30, 100], B: [105, 35], C: [105, 165], D: [195, 35], E: [195, 165], F: [270, 100] };
  const ROUTE_EDGES = [['A', 'B', 7], ['A', 'C', 4], ['B', 'C', 2], ['B', 'D', 6], ['C', 'E', 9], ['D', 'E', 2], ['D', 'F', 5], ['E', 'F', 3], ['C', 'D', 10]];
  function svgRoute() {
    let s = '';
    ROUTE_EDGES.forEach(([a, b]) => { const [x1, y1] = ROUTE_POS[a], [x2, y2] = ROUTE_POS[b]; s += line(x1, y1, x2, y2, SOFT, 4); });
    ROUTE_EDGES.forEach(([a, b, w]) => {
      const [x1, y1] = ROUTE_POS[a], [x2, y2] = ROUTE_POS[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      s += `<rect x="${f1(mx - 12)}" y="${f1(my - 11)}" width="24" height="22" rx="5" fill="#0a0d24" stroke="${GOLD}" stroke-width="1.5"/>` + tx(mx, my + 6, String(w), 15, `fill="${GOLD}"`);
    });
    Object.entries(ROUTE_POS).forEach(([k, [x, y]]) => { s += circ(x, y, 15, `fill="${CYAN}"`) + txd(x, y + 6, k, 16); });
    return svg('0 0 300 200', s);
  }

  // ===================== sehr schwer =====================

  // Brett auf zwei Rollen
  function svgRollen() {
    let s = `<rect x="6" y="172" width="288" height="12" fill="#3a3f75"/>`;
    [100, 200].forEach((x) => {
      s += circ(x, 150, 22, `fill="${BROWN}" stroke="#8a5a34" stroke-width="2"`) + circ(x, 150, 13, `fill="none" stroke="#8a5a34" stroke-width="2"`) + circ(x, 150, 4, `fill="#8a5a34"`);
    });
    s += `<rect x="50" y="118" width="210" height="10" rx="2" fill="${GOLD}"/>`;
    s += line(120, 98, 186, 98, PINK, 4) + head(190, 98, 0, 13, PINK);
    return svg('0 0 300 190', s);
  }

  // Zahnräder mit gemeinsamer Achse (B und C)
  function svgAchse() {
    const bx = 150, by = 100, a = 40 * Math.PI / 180, dx = bx + 64 * Math.cos(a), dy = by + 64 * Math.sin(a);
    let s = gear(66, by, 20, 10, toothAt(10, 0)) + gear(bx, by, 60, 30, gapAt(30, Math.PI), '#7c6fd6', '#5b4fc0', false);
    // Schatten: C und D liegen sichtbar vor B
    s += gear(bx + 3, by + 4, 20, 10, toothAt(10, a), 'rgba(0,0,0,.45)', 'none', false);
    s += gear(bx, by, 20, 10, toothAt(10, a), '#5eead4', '#0f9d8a', false) + circ(bx, by, 6, `fill="${DARK}"`);
    s += gear(dx + 4, dy + 5, 40, 20, gapAt(20, a + Math.PI), 'rgba(0,0,0,.45)', 'none', false);
    s += gear(dx, dy, 40, 20, gapAt(20, a + Math.PI), '#5eead4', '#0f9d8a');
    s += txd(66, by + 6, 'A', 15) + tx(bx - 34, by - 26, 'B', 17) + txd(bx, by - 7, 'C', 12) + txd(dx, dy + 6, 'D', 17);
    return svg('0 0 270 204', s);
  }

  // Zwei Krüge (7 l und 4 l)
  function jug(x, w, h, label) {
    const yb = 186, yt = yb - h;
    return `<path d="M ${x} ${yt} L ${x + w} ${yt} L ${x + w} ${yb} L ${x} ${yb} Z" fill="rgba(34,211,238,.12)" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M ${x + w} ${yt + 14} C ${x + w + 26} ${yt + 14} ${x + w + 26} ${yt + 54} ${x + w} ${yt + 54}" fill="none" stroke="${WHITE}" stroke-width="4"/>` +
      poly([[x - 2, yt], [x - 14, yt - 8], [x + 8, yt]], `fill="${WHITE}"`) + tx(x + w / 2, yb - h / 2 + 8, label, 22);
  }
  function svgKruege() {
    let s = jug(60, 70, 140, '7 l') + jug(180, 56, 84, '4 l');
    s += `<rect x="8" y="16" width="40" height="12" rx="3" fill="${SOFT}"/>` + `<rect x="36" y="16" width="12" height="24" rx="3" fill="${SOFT}"/>` + circ(42, 48, 3, `fill="${CYAN}"`);
    return svg('0 0 280 196', s);
  }

  // Rutsch-Labyrinth 6×6
  const SLIDE_BLOCKS = [[1, 2], [2, 3], [3, 0], [0, 3], [5, 4], [5, 5]];
  function svgRutsch() {
    const N = 6, c = 36, x0 = 42, y0 = 6;
    let s = '';
    for (let r = 0; r < N; r++) for (let k = 0; k < N; k++) s += `<rect x="${x0 + k * c}" y="${y0 + r * c}" width="${c}" height="${c}" fill="rgba(34,211,238,.08)" stroke="${CYAN}" stroke-width="1.5"/>`;
    SLIDE_BLOCKS.forEach(([x, y]) => { s += `<rect x="${x0 + x * c + 3}" y="${y0 + y * c + 3}" width="${c - 6}" height="${c - 6}" rx="5" fill="${BROWN}"/>`; });
    s += circ(x0 + 3.5 * c, y0 + 2.5 * c, 12, `fill="#000" stroke="${GOLD}" stroke-width="3"`);
    s += circ(x0 + 0.5 * c, y0 + 5.5 * c, 12, `fill="${PINK}"`);
    return svg('0 0 300 228', s);
  }

  // Würfel mit abgesägten Ecken
  function svgAbgesaegt() {
    const t = 0.2, V = [];
    for (let x = 0; x <= 1; x++) for (let y = 0; y <= 1; y++) for (let z = 0; z <= 1; z++) V.push([x, y, z]);
    const cut = (v, axis) => { const p = v.slice(); p[axis] = v[axis] === 0 ? t : 1 - t; return p; };
    const faces = [];
    // sechs Achtecke
    for (let axis = 0; axis < 3; axis++) for (const val of [0, 1]) {
      const o = [0, 1, 2].filter((k) => k !== axis), cyc = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, w]) => { const p = [0, 0, 0]; p[axis] = val; p[o[0]] = u; p[o[1]] = w; return p; });
      const f = [];
      cyc.forEach((c, i) => {
        const prev = cyc[(i + 3) % 4], next = cyc[(i + 1) % 4];
        const ax = (q) => [0, 1, 2].find((k) => q[k] !== c[k]);
        f.push(cut(c, ax(prev)), cut(c, ax(next)));
      });
      faces.push({ f, kind: axis * 2 + val });
    }
    // acht Dreiecke
    V.forEach((v) => faces.push({ f: [cut(v, 0), cut(v, 1), cut(v, 2)], kind: 'tri' }));
    const u = 104, proj = ([x, y, z]) => [145 + (x - y) * 0.866 * u, 96 + (x + y) * 0.5 * u - z * u];
    const view = [1, 1, 1];
    const fill = { 1: '#17738a', 3: '#1f8fa8', 5: '#3cc4dc', tri: GOLD };
    let s = '';
    faces.forEach(({ f, kind }) => {
      // Normale nach außen
      const c = [0, 1, 2].map((k) => f.reduce((a, p) => a + p[k], 0) / f.length);
      const u = [0, 1, 2].map((k) => f[1][k] - f[0][k]), w = [0, 1, 2].map((k) => f[2][k] - f[0][k]);
      let nrm = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      if (nrm[0] * (c[0] - 0.5) + nrm[1] * (c[1] - 0.5) + nrm[2] * (c[2] - 0.5) < 0) nrm = nrm.map((q) => -q);
      if (nrm[0] * view[0] + nrm[1] * view[1] + nrm[2] * view[2] <= 1e-9) return;
      s += poly(f.map(proj), `fill="${fill[kind] || '#1f8fa8'}" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"`);
    });
    return svg('0 0 290 214', s);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 'p2-wasserrad', fam: 'wasserrad', cat: 'Bilder', type: 'choice',
      q: 'Das Wasser fällt von oben auf die Schaufeln des Rads. In welche Richtung dreht sich das Rad?', svg: svgWasserrad(),
      opts: ['Gegen den Uhrzeigersinn', 'Im Uhrzeigersinn'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Das Wasser trifft die Schaufeln links von der Achse und drückt diese Seite nach unten. Links abwärts heißt: gegen den Uhrzeigersinn.' },
    { id: 'p2-zahnstange', fam: 'zahnstange-richtung', cat: 'Bilder', type: 'choice',
      q: 'Das Zahnrad dreht sich in Pfeilrichtung. In welche Richtung bewegt sich die Zahnstange darüber?', svg: svgZahnstange(),
      opts: ['Nach links', 'Nach rechts'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Der Pfeil zeigt unten nach rechts – das Rad dreht gegen den Uhrzeigersinn. Oben, wo die Zahnstange greift, laufen die Zähne nach links und nehmen sie mit.' },
    { id: 'p2-waagen-leichteste', fam: 'tallest', cat: 'Bilder', type: 'choice',
      q: 'Welche Form ist am leichtesten?', svg: svgWaagen(),
      opts: ['Das Quadrat', 'Der Kreis', 'Das Dreieck', 'Kann man nicht wissen'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Die schwerere Seite sinkt nach unten: Der Kreis ist schwerer als das Quadrat, das Dreieck schwerer als der Kreis. Also ist das Quadrat am leichtesten.' },
    { id: 'p2-schatten-sonne', fam: 'schatten-richtung', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'In welchem Bild kann der Schatten des Baums so stimmen?', svg: svgSonne(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 0, 0, 0],
      ex: 'Ein Schatten fällt immer von der Sonne weg. Nur in C steht die Sonne links und der Schatten liegt rechts; in A, B und D fällt er zur Sonne hin.' },
    { id: 'p2-roboter-pfeile', fam: 'pfeil-befehle', cat: 'Bilder', type: 'text', letters: true,
      q: 'Der Roboter startet auf dem Stern und fährt die Pfeile unten der Reihe nach ab – jeder Pfeil bedeutet ein Feld weiter. Auf welchem Buchstaben bleibt er stehen?', svg: svgRoboter(),
      a: 'K', r: [2, 0, 0, 1, 0],
      ex: 'Vom Stern: hoch auf D, rechts auf P und W, hoch auf B und R, links auf F, runter auf K.' },
    { id: 'p2-zahnrad-uebersetzung', fam: 'zahnrad-tempo', cat: 'Bilder', type: 'number',
      q: 'Das große Zahnrad dreht sich genau einmal ganz herum. Wie oft dreht sich dabei das kleine?', svg: svgUebersetzung(),
      a: 3, r: [1, 1, 0, 1, 0],
      ex: 'Bei einer Umdrehung schiebt das große Rad 24 Zähne weiter. Das kleine hat 8 Zähne, dreht sich also 24 : 8 = 3-mal.' },

    // ===== mittel =====
    { id: 'p2-teekanne', fam: 'teekanne-fuellhoehe', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Bis zu welcher Linie kannst du diese Kanne höchstens mit Wasser füllen, ohne dass etwas herausläuft?', svg: svgTeekanne(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 1, 2, 0, 0],
      ex: 'Kanne und Ausguss sind unten verbunden, das Wasser steht in beiden gleich hoch. Ab Höhe der Ausgussöffnung (C) läuft es heraus – höher geht nicht.' },
    { id: 'p2-zahnrad-netz', fam: 'gears-chain', cat: 'Bilder', type: 'number',
      q: 'Rad A dreht sich im Uhrzeigersinn, alle Räder greifen dort ineinander, wo sie sich berühren. Wie viele der sieben Räder drehen sich im Uhrzeigersinn? (A zählt mit.)', svg: svgZahnradNetz(),
      a: 4, r: [2, 1, 1, 1, 0],
      ex: 'Zwei Räder, die ineinandergreifen, drehen sich gegenläufig. B und C laufen also gegen den Uhrzeigersinn, D, E und F wieder mit, G gegen. Im Uhrzeigersinn: A, D, E und F.' },
    { id: 'p2-diagonalschnitt', fam: 'wuerfel-querschnitt', cat: 'Bilder', type: 'choice',
      q: 'Ein Holzwürfel wird entlang der gelben Fläche durchgesägt, also durch zwei gegenüberliegende Kanten. Welche Form hat die Schnittfläche?', svg: svgDiagonal(),
      opts: ['Ein Rechteck, das kein Quadrat ist', 'Ein Quadrat', 'Eine Raute mit schiefen Winkeln', 'Ein Dreieck'], a: 0, r: [1, 1, 2, 0, 1],
      ex: 'Zwei Seiten der Fläche sind Würfelkanten, die beiden anderen sind Diagonalen von Würfelseiten – und die sind länger als eine Kante. Alle Ecken sind rechte Winkel: ein Rechteck, aber kein Quadrat.' },
    { id: 'p2-wippe', fam: 'hebel-wippe', cat: 'Bilder', type: 'number',
      q: 'Alle Klötze wiegen gleich viel, das leere Brett ist im Gleichgewicht. Wie viele Klötze müssen auf das Feld mit dem Fragezeichen, damit die Wippe waagerecht bleibt?', svg: svgWippe(),
      a: 6, r: [1, 1, 1, 1, 1],
      ex: 'Gewicht mal Abstand muss auf beiden Seiten gleich sein: links 4 Klötze × Abstand 3 = 12, rechts also 6 Klötze × Abstand 2 = 12.' },
    { id: 'p2-labyrinth-kurz', fam: 'labyrinth-eingang', cat: 'Bilder', type: 'number',
      q: 'Du gehst von S nach Z, immer von Feld zu Nachbarfeld, nicht durch Wände. Wie viele Schritte brauchst du mindestens?', svg: svgLabyrinth(),
      a: 12, r: [2, 0, 1, 2, 0],
      ex: 'Der kürzeste Weg: rechts, runter, 2 × rechts, runter, 2 × links, runter, rechts, runter, 2 × rechts – 12 Schritte. Der Umweg ein Stück die rechte Spalte hinunter und wieder zurück hat 16.' },
    { id: 'p2-fuellkurve', fam: 'fuellkurve', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'In das Gefäß links läuft gleichmäßig Wasser. Welche Kurve zeigt, wie hoch das Wasser mit der Zeit steht (nach rechts die Zeit, nach oben die Höhe)?', svg: svgFuellkurve(),
      opts: ['A', 'B', 'C', 'D'], a: 2, r: [1, 2, 1, 0, 1],
      ex: 'Unten ist das Gefäß breit, das Wasser steigt langsam – die Kurve ist flach. Ab der halben Höhe wird es schmal, das Wasser steigt schnell – die Kurve wird steil. Das ist C.' },
    { id: 'p2-schatten-lampe', fam: 'schatten-lampe', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Nur eine der vier Lampen ist an. Welche wirft diese Schatten der drei Pfähle?', svg: svgLampe(),
      opts: ['A', 'B', 'C', 'D'], a: 1, r: [2, 1, 1, 0, 0],
      ex: 'Verlängert man jeweils die Linie vom Schattenende über die Pfahlspitze, treffen sich alle drei bei Lampe B. Unter A hätte der linke Pfahl gar keinen Schatten, bei C wäre sein Schatten viel länger, bei D fiele der mittlere nach links.' },

    // ===== schwer =====
    { id: 'p2-riemen-schlange', fam: 'riemen-kreuz', cat: 'Bilder', type: 'number',
      q: 'Rad A treibt den Riemen an und dreht sich im Uhrzeigersinn. Wie viele der anderen Räder drehen sich gegen den Uhrzeigersinn?', svg: svgRiemen(),
      a: 2, r: [2, 2, 1, 1, 0],
      ex: 'Räder innerhalb der Riemenschlaufe drehen sich wie A. E und F liegen außen, der Riemen läuft nur an ihrer Innenseite vorbei – sie drehen sich andersherum.' },
    { id: 'p2-flaschenzug', fam: 'flaschenzug', cat: 'Bilder', type: 'number',
      q: 'Das Seil ist links oben an der Decke festgebunden. Du ziehst das freie Ende 60 cm nach unten. Um wie viele Zentimeter steigt die Last?', svg: svgFlaschenzug(),
      a: 30, r: [1, 2, 2, 0, 1],
      ex: 'Die Last hängt an der losen Rolle, und die hängt in zwei Seilstücken. Die 60 cm Seil verteilen sich auf beide Stücke – jedes wird nur 30 cm kürzer.' },
    { id: 'p2-wuerfel-siebeneck', fam: 'wuerfel-querschnitt', cat: 'Bilder', type: 'choice',
      q: 'Ein Würfel wird mit einem einzigen geraden Schnitt geteilt. Schneidet man eine Ecke ab, ist die Schnittfläche ein Dreieck. Welche Form kann die Schnittfläche nie haben?', svg: svgEckschnitt(),
      opts: ['Ein Siebeneck', 'Ein Fünfeck', 'Ein Sechseck', 'Ein Rechteck'], a: 0, r: [2, 2, 2, 0, 1],
      ex: 'Jede Kante der Schnittfläche liegt auf einer anderen Würfelseite – und der Würfel hat nur sechs. Mehr als ein Sechseck geht also nicht; Fünf- und Sechsecke entstehen bei schrägen Schnitten.' },
    { id: 'p2-wuerfel-27-schnitte', fam: 'wuerfel-schnitte-minimum', cat: 'Bilder', type: 'number',
      q: 'Der Holzwürfel soll in die 27 kleinen Würfel zersägt werden. Nach jedem geraden Schnitt darfst du die Teile beliebig umstapeln und mehrere auf einmal durchsägen. Wie viele Schnitte brauchst du mindestens?', svg: svgWuerfel27(),
      a: 6, r: [2, 2, 2, 1, 0],
      ex: 'Der kleine Würfel ganz in der Mitte hat sechs Seiten, die alle erst durch Schnitte entstehen – und jeder Schnitt erzeugt an ihm höchstens eine. Also braucht man 6, und 6 reichen auch ohne Umstapeln.' },
    { id: 'p2-laterne-schatten', fam: 'schatten-strahlensatz', cat: 'Bilder', type: 'number',
      q: 'Die Lampe der Laterne hängt 5 m hoch. Ein 2 m großer Mann steht 6 m von der Laterne entfernt. Wie viele Meter lang ist sein Schatten?', svg: svgLaterne(),
      a: 4, r: [2, 2, 1, 1, 1],
      ex: 'Der Lichtstrahl über den Kopf sinkt auf den 6 m bis zum Mann um 3 m (von 5 m auf 2 m), also 1 m auf je 2 m. Für die letzten 2 m bis zum Boden braucht er noch 4 m – so lang ist der Schatten.' },
    { id: 'p2-einbahn', fam: 'einbahn-erreichbar', cat: 'Bilder', type: 'number',
      q: 'Straßen mit Pfeil sind Einbahnstraßen, die übrigen darf man in beide Richtungen fahren. Wie viele der anderen elf Kreuzungen kannst du von S aus erreichen?', svg: svgEinbahn(),
      a: 8, r: [3, 1, 1, 2, 0],
      ex: 'Die Kreuzung rechts oben und die linke untere haben nur Straßen, die von ihnen wegführen. Die zweite von links unten erreicht man nur von dieser linken unteren aus – also auch nicht. Alle anderen 8 sind erreichbar.' },
    { id: 'p2-kuerzeste-route', fam: 'kuerzeste-route', cat: 'Bilder', type: 'number',
      q: 'Die Zahlen geben die Länge der Straßen in Kilometern an. Wie viele Kilometer ist der kürzeste Weg von A nach F?', svg: svgRoute(),
      a: 16, r: [2, 1, 2, 2, 0],
      ex: 'Am kürzesten ist A–C–E–F mit 4 + 9 + 3 = 16 km. Der Weg oben herum A–B–D–F hat 18 km, auch der Umweg A–C–B–D–F hat noch 17 km.' },

    // ===== sehr schwer =====
    { id: 'p2-rollen-brett', fam: 'rollen-brett', cat: 'Bilder', type: 'number',
      q: 'Ein Brett liegt auf zwei runden Stämmen mit je 50 cm Umfang. Du schiebst das Brett, und die Stämme machen, ohne zu rutschen, genau eine Umdrehung. Um wie viele Zentimeter hat sich das Brett über den Boden bewegt?', svg: svgRollen(),
      a: 100, r: [2, 3, 3, 1, 0],
      ex: 'Bei einer Umdrehung rollen die Stämme 50 cm über den Boden. Zugleich rollt das Brett 50 cm über die Stämme hinweg – gegenüber dem Boden sind das zusammen 100 cm.' },
    { id: 'p2-zahnrad-achse', fam: 'zahnrad-gemeinsame-achse', cat: 'Bilder', type: 'number',
      q: 'A und C haben 10 Zähne, B hat 30, D hat 20. A greift in B. C sitzt vor B fest auf derselben Achse und dreht sich mit; D greift nur in C. A dreht sich 12-mal ganz herum. Wie oft dreht sich D?', svg: svgAchse(),
      a: 2, r: [3, 2, 2, 2, 0],
      ex: 'A schiebt 120 Zähne weiter, B (30 Zähne) dreht sich also 4-mal – und C mit ihm. C schiebt 4 × 10 = 40 Zähne weiter, D (20 Zähne) dreht sich 2-mal.' },
    { id: 'p2-umfuellen', fam: 'umfuellen', cat: 'Bilder', type: 'number',
      q: 'Du hast einen 7-Liter- und einen 4-Liter-Krug ohne Markierungen und einen Wasserhahn. Jedes Vollmachen, Ausleeren und Umgießen zählt als ein Schritt. Wie viele Schritte brauchst du mindestens, bis in einem Krug genau 5 Liter sind?', svg: svgKruege(),
      a: 8, r: [3, 2, 2, 2, 0],
      ex: 'Mit dem kleinen Krug anfangen: 4 füllen, in den großen; 4 füllen, den großen auffüllen (1 bleibt); großen leeren; die 1 hinübergießen; 4 füllen, dazugießen – 5 Liter nach 8 Schritten. Wer immer vom großen in den kleinen Krug gießt, braucht 12.' },
    { id: 'p2-rutsch-labyrinth', fam: 'rutsch-labyrinth', cat: 'Bilder', type: 'number',
      q: 'Du kippst das Brett, die pinke Kugel rollt dann geradeaus, bis ein Stein oder der Rand sie stoppt. Rollt sie über das Loch, fällt sie hinein. Wie oft musst du mindestens kippen?', svg: svgRutsch(),
      a: 6, r: [3, 2, 2, 2, 0],
      ex: 'Rechts, hoch, rechts, runter, links bis vor den Stein, dann hoch ins Loch – 6-mal kippen. Ins Loch kommt sie nur von unten (links, rechts oder über dem Loch hält sie nie an), und dort steht sie frühestens nach 5-mal Kippen.' },
    { id: 'p2-wuerfel-abgesaegt', fam: 'wuerfel-ecke-abgesaegt', cat: 'Bilder', type: 'number',
      q: 'Von einem Holzwürfel wird an allen acht Ecken ein kleines Stück gerade abgesägt, wie im Bild. Wie viele Kanten hat der neue Körper?', svg: svgAbgesaegt(),
      a: 36, r: [2, 2, 2, 2, 1],
      ex: 'Die 12 alten Kanten bleiben, nur kürzer. Jede abgesägte Ecke bringt ein Dreieck mit 3 neuen Kanten dazu: 12 + 8 × 3 = 36.' },
    { id: 'p2-ameise-schachtel', fam: 'ameise-oberflaeche', cat: 'Bilder', type: 'number',
      q: 'Eine Ameise krabbelt außen auf der geschlossenen Schachtel (12 cm lang, 3 cm tief, 2 cm hoch) von Ecke A zur gegenüberliegenden Ecke B. Wie viele Zentimeter ist ihr kürzester Weg lang?', svg: svgSchachtel(),
      a: 13, r: [2, 3, 2, 2, 1],
      ex: 'Klappt man Vorderseite und Deckel flach auf, entsteht ein Rechteck von 12 cm × 5 cm. Der kürzeste Weg ist seine Diagonale: 5² + 12² = 13². Über die Kanten wären es 17 cm.' },
  ]);
})();

// ---- logik.js ----
(function () {
  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'l-shelf', fam: 'links-rechts-kette', cat: 'Logik', type: 'choice',
      q: 'Auf einem Regal stehen drei Bücher. Das rote steht links vom blauen, das grüne steht rechts vom blauen. Welches Buch steht in der Mitte?',
      opts: ['Das blaue', 'Das rote', 'Das grüne', 'Kann man nicht wissen'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Rot – Blau – Grün: Das blaue steht zwischen den beiden anderen.' },
    { id: 'l-vor-nach', fam: 'vor-nach-zieleinlauf', cat: 'Logik', type: 'choice',
      q: 'Bei einem Wettlauf kommt Mia vor Ole ins Ziel, aber nach Pia. Wer gewinnt von den dreien?',
      opts: ['Pia', 'Mia', 'Ole', 'Kann man nicht wissen'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Pia ist vor Mia, Mia vor Ole – also Pia, Mia, Ole.' },
    { id: 'l-nasse-strasse', fam: 'modus-tollens', cat: 'Logik', type: 'choice',
      q: 'Wenn es regnet, wird die Straße nass. Die Straße ist trocken. Was folgt daraus?',
      opts: ['Es regnet nicht', 'Es regnet', 'Es hat gestern geregnet', 'Nichts'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Würde es regnen, wäre die Straße nass. Sie ist es nicht – also regnet es nicht.' },
    { id: 'l-pizza', fam: 'gerecht-teilen-stuecke', cat: 'Logik', type: 'number',
      q: 'Drei Freunde teilen sich zwei Pizzen gerecht. Jede Pizza ist in 6 Stücke geschnitten. Wie viele Stücke bekommt jeder?',
      a: 4, r: [1, 0, 0, 1, 0], ex: '2 × 6 = 12 Stücke, geteilt durch 3 = 4.' },
    { id: 'l-cousine', fam: 'verwandt-cousine', cat: 'Logik', type: 'choice',
      q: 'Der Bruder meines Vaters hat eine Tochter. Was ist sie für mich?',
      opts: ['Meine Cousine', 'Meine Nichte', 'Meine Tante', 'Meine Schwester'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Der Bruder des Vaters ist der Onkel – seine Tochter ist die Cousine.' },
    { id: 'l-urgross', fam: 'verwandt-vorfahrenkette', cat: 'Logik', type: 'choice',
      q: 'Wer ist die Mutter vom Vater meiner Mutter?',
      opts: ['Meine Urgroßmutter', 'Meine Großmutter', 'Meine Tante', 'Meine Großtante'], a: 0, r: [2, 0, 0, 1, 0],
      ex: 'Der Vater meiner Mutter ist mein Großvater – seine Mutter ist meine Urgroßmutter.' },
    { id: 'l-enkel', fam: 'verwandt-geschwister-enkel', cat: 'Logik', type: 'choice',
      q: 'Tim und Lena sind Geschwister mit denselben Eltern. Lena ist die Enkelin von Oma Berg. Was ist Tim für Oma Berg?',
      opts: ['Ihr Enkel', 'Ihr Sohn', 'Ihr Neffe', 'Ihr Urenkel'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Geschwister haben dieselben Großeltern – Tim ist also auch ihr Enkel.' },
    { id: 'l-bello', fam: 'gueltiger-schluss-einzelfall', cat: 'Logik', type: 'choice',
      q: 'Alle Hunde in diesem Park tragen ein Halsband. Bello ist ein Hund in diesem Park. Was stimmt <b>sicher</b>?',
      opts: ['Bello trägt ein Halsband', 'Bello ist angeleint', 'Alle Tiere im Park tragen ein Halsband', 'Nichts davon'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Bello gehört zu „alle Hunde in diesem Park“ – also trägt er ein Halsband.' },
    { id: 'l-farben', fam: 'ausschluss-drei-farben', cat: 'Logik', type: 'choice',
      q: 'Anna, Ben und Cem tragen je eine andere Farbe: Rot, Blau oder Grün. Anna trägt nicht Rot. Ben trägt weder Rot noch Blau. Welche Farbe trägt Cem?',
      opts: ['Rot', 'Blau', 'Grün', 'Kann man nicht wissen'], a: 0, r: [2, 0, 0, 1, 0],
      ex: 'Ben bleibt nur Grün. Anna trägt nicht Rot, also Blau. Für Cem bleibt Rot.' },
    { id: 'l-schalter-7', fam: 'schalter-umschalten', cat: 'Logik', type: 'choice',
      q: 'Eine Lampe mit normalem Kippschalter ist aus. Du betätigst den Schalter genau 7-mal. Ist die Lampe danach an oder aus?',
      opts: ['An', 'Aus', 'Kommt auf den Schalter an'], a: 0, r: [1, 0, 0, 1, 0],
      ex: 'Jedes Umlegen wechselt den Zustand: an, aus, an, aus … Nach einer ungeraden Zahl (7) ist sie an.' },
    { id: 'l-bank', fam: 'sitzreihe-bank', cat: 'Logik', type: 'choice',
      q: 'Ali, Bea, Cem und Dora sitzen nebeneinander auf einer Bank. Ali sitzt ganz links. Bea sitzt nicht neben Ali. Cem sitzt direkt rechts neben Bea. Wer sitzt neben Ali?',
      opts: ['Dora', 'Bea', 'Cem', 'Kann man nicht wissen'], a: 0, r: [2, 0, 0, 1, 0],
      ex: 'Bea kann nur auf Platz 3 sitzen (rechts von ihr muss Cem Platz haben). Für Platz 2 neben Ali bleibt Dora.' },
    { id: 'l-aufzug', fam: 'aufrunden-fahrten', cat: 'Logik', type: 'number',
      q: 'Ein Aufzug fasst 4 Personen. 13 Personen wollen nach oben, der Aufzug fährt jedes Mal leer wieder herunter. Wie oft muss er mindestens nach oben fahren?',
      a: 4, r: [1, 0, 1, 1, 0], ex: 'Drei volle Fahrten bringen 12 Personen hoch – für die 13. braucht es eine vierte.' },
    { id: 'l-mehrheit', fam: 'mehrheit-stimmen', cat: 'Logik', type: 'number',
      q: 'Neun Personen stimmen ab, jede hat eine Stimme. Ein Vorschlag braucht die Mehrheit aller neun Stimmen. Wie viele Ja-Stimmen braucht er mindestens?',
      a: 5, r: [1, 0, 0, 1, 0], ex: 'Mehrheit heißt mehr als die Hälfte von 9 – also mindestens 5.' },
    { id: 'l-kuchen-halb', fam: 'halbieren-stuecke', cat: 'Logik', type: 'number',
      q: 'Ein Kuchen wird einmal in zwei Hälften geschnitten. Danach wird nur eine der Hälften noch einmal halbiert. Wie viele Stücke gibt es jetzt?',
      a: 3, r: [1, 0, 1, 1, 0], ex: 'Eine Hälfte bleibt ganz, die andere wird zu zwei Vierteln: 1 + 2 = 3.' },
    { id: 'l-treppe', fam: 'stockwerk-stufen', cat: 'Logik', type: 'number',
      q: 'Lisa wohnt im 4. Stock. Zwischen zwei Stockwerken liegen jeweils 18 Stufen. Wie viele Stufen steigt sie vom Erdgeschoss bis zu ihrer Wohnung?',
      a: 72, r: [1, 0, 1, 1, 0], ex: 'Vom Erdgeschoss in den 4. Stock sind es 4 Treppen: 4 × 18 = 72.' },

    // ---------- mittel ----------
    { id: 'l-aelteste-offen', fam: 'reihenfolge-unbestimmt', cat: 'Logik', type: 'choice',
      q: 'Paul ist älter als Eva. Kim ist ebenfalls älter als Eva. Wer ist von den dreien am ältesten?',
      opts: ['Kann man nicht wissen', 'Paul', 'Kim', 'Eva'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Wir wissen nur, dass Eva die Jüngste ist. Ob Paul oder Kim älter ist, steht nirgends.' },
    { id: 'l-monate-13', fam: 'schubfach-monate', cat: 'Logik', type: 'number',
      q: 'Wie viele Menschen müssen mindestens in einem Raum sein, damit <b>sicher</b> zwei von ihnen im selben Monat Geburtstag haben?',
      a: 13, r: [1, 1, 1, 0, 0], ex: '12 Menschen könnten in 12 verschiedenen Monaten Geburtstag haben. Der 13. muss einen Monat doppelt belegen.' },
    { id: 'l-ritter-ja', fam: 'ritter-selbstauskunft', cat: 'Logik', type: 'choice',
      q: 'Auf einer Insel sagen Ritter immer die Wahrheit, Schurken lügen immer. Du fragst einen Bewohner: „Bist du ein Ritter?“ Was antwortet er?',
      opts: ['Sicher „Ja“', 'Sicher „Nein“', 'Ritter „Ja“, Schurke „Nein“', 'Kann man nicht sagen'], a: 0, r: [1, 2, 2, 0, 0],
      ex: 'Ein Ritter sagt wahrheitsgemäß „Ja“. Ein Schurke lügt – und sagt ebenfalls „Ja“.' },
    { id: 'l-hund-katze-klasse', fam: 'mengen-ueberschneidung', cat: 'Logik', type: 'number',
      q: 'In einer Klasse mit 20 Kindern hat jedes Kind einen Hund, eine Katze oder beides. 12 Kinder haben einen Hund, 10 eine Katze. Wie viele haben beides?',
      a: 2, r: [1, 1, 1, 1, 0], ex: '12 + 10 = 22 – das sind 2 mehr als 20 Kinder. Diese 2 wurden doppelt gezählt.' },
    { id: 'l-muenze-serie', fam: 'spielerfehlschluss', cat: 'Logik', type: 'choice',
      q: 'Eine faire Münze ist fünfmal hintereinander auf „Kopf“ gefallen. Was ist beim sechsten Wurf wahrscheinlicher?',
      opts: ['Beides gleich wahrscheinlich', '„Zahl“', '„Kopf“'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Die Münze hat kein Gedächtnis – jeder Wurf ist wieder 50 : 50.' },
    { id: 'l-gerade-groesser3', fam: 'wuerfel-ereignis-vergleich', cat: 'Logik', type: 'choice',
      q: 'Du würfelst einmal mit einem normalen Würfel. Was ist wahrscheinlicher: eine gerade Zahl oder eine Zahl größer als 3?',
      opts: ['Beides gleich wahrscheinlich', 'Eine gerade Zahl', 'Eine Zahl größer als 3'], a: 0, r: [1, 1, 1, 1, 0],
      ex: 'Gerade: 2, 4, 6. Größer als 3: 4, 5, 6. Beides sind je drei von sechs Zahlen.' },
    { id: 'l-rosen-welken', fam: 'ungueltiger-schluss-einige', cat: 'Logik', type: 'choice',
      q: 'Alle Rosen sind Blumen. Einige Blumen welken schnell. Was folgt <b>sicher</b>?',
      opts: ['Nichts davon folgt sicher', 'Einige Rosen welken schnell', 'Alle Rosen welken schnell', 'Keine Rose welkt schnell'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Die schnell welkenden Blumen könnten lauter andere Blumen sein – über Rosen sagt das nichts.' },
    { id: 'l-fieber', fam: 'bejahung-des-nachsatzes', cat: 'Logik', type: 'choice',
      q: 'Wenn Ben Fieber hat, bleibt er zu Hause. Heute ist Ben zu Hause. Was folgt <b>sicher</b>?',
      opts: ['Nichts davon folgt sicher', 'Ben hat Fieber', 'Ben hat kein Fieber', 'Ben ist krank'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Die Regel sagt nur: Fieber → zu Hause. Ben kann auch aus anderen Gründen zu Hause sein.' },
    { id: 'l-grossonkel', fam: 'verwandt-grossonkel', cat: 'Logik', type: 'choice',
      q: 'Lea ist die Tochter von Ina. Ina ist die Tochter von Ute. Rolf ist Utes Bruder. Was ist Rolf für Lea?',
      opts: ['Ihr Großonkel', 'Ihr Onkel', 'Ihr Großvater', 'Ihr Cousin'], a: 0, r: [2, 0, 0, 1, 1],
      ex: 'Ute ist Leas Großmutter. Der Bruder der Großmutter ist der Großonkel.' },
    { id: 'l-augensumme', fam: 'zwei-wuerfel-summe', cat: 'Logik', type: 'number',
      q: 'Du würfelst mit zwei normalen Würfeln und addierst die Augen. Welche Summe kommt am häufigsten vor?',
      a: 7, r: [1, 1, 1, 1, 0], ex: '7 geht auf sechs Arten (1+6, 2+5, 3+4 und umgekehrt) – jede andere Summe auf weniger.' },
    { id: 'l-laden-montag', fam: 'regelkette-wochentag', cat: 'Logik', type: 'choice',
      q: 'Der Laden hat montags geschlossen. Lea kauft nur ein, wenn der Laden offen ist. Lea war heute dort einkaufen. Was folgt <b>sicher</b>?',
      opts: ['Heute ist nicht Montag', 'Heute ist Dienstag', 'Morgen ist Montag', 'Nichts'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Lea war einkaufen → der Laden war offen → es ist nicht Montag. Welcher andere Tag, bleibt offen.' },
    { id: 'l-tante-schwester', fam: 'verwandt-tante-ausschluss', cat: 'Logik', type: 'choice',
      q: 'Lisa ist Toms leibliche Tante (nicht angeheiratet). Toms Vater hat keine Geschwister. Was ist Lisa für Toms Mutter?',
      opts: ['Ihre Schwester', 'Ihre Schwägerin', 'Ihre Cousine', 'Ihre Tante'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Eine leibliche Tante ist die Schwester eines Elternteils. Der Vater ist Einzelkind – also ist Lisa die Schwester der Mutter.' },
    { id: 'l-eier', fam: 'gleichzeitig-statt-nacheinander', cat: 'Logik', type: 'number',
      q: 'Ein Ei ist nach 6 Minuten im kochenden Wasser hart. Wie viele Minuten brauchen 3 Eier, die gemeinsam im selben Topf kochen?',
      a: 6, r: [1, 1, 2, 0, 0], ex: 'Die Eier kochen gleichzeitig – jedes braucht 6 Minuten, alle zusammen also auch.' },
    { id: 'l-chirurgin', fam: 'rollenannahme', cat: 'Logik', type: 'choice',
      q: 'Ein Junge wird nach einem Sportunfall ins Krankenhaus gebracht. Sein Vater wartet draußen. Im OP sagt die Ärztin: „Ich kann ihn nicht operieren – er ist mein Sohn.“ Wie ist das möglich?',
      opts: ['Die Ärztin ist seine Mutter', 'Er ist adoptiert', 'Der Vater lügt', 'Sie verwechselt ihn'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Ganz einfach: Die Ärztin ist die Mutter des Jungen.' },
    { id: 'l-drei-muenzen', fam: 'muenzen-ausgaenge-zaehlen', cat: 'Logik', type: 'number',
      q: 'Du wirfst drei Münzen. Es gibt 8 mögliche Ausgänge (z. B. Kopf-Zahl-Kopf). Bei wie vielen davon zeigen <b>genau zwei</b> Münzen Kopf?',
      a: 3, r: [2, 1, 1, 1, 0], ex: 'Die eine Zahl-Münze kann die erste, zweite oder dritte sein: KKZ, KZK, ZKK.' },
    { id: 'l-seiten-lesen', fam: 'inklusiv-zaehlen', cat: 'Logik', type: 'number',
      q: 'Du liest heute ein Buch von Seite 12 bis einschließlich Seite 20. Wie viele Seiten hast du gelesen?',
      a: 9, r: [1, 1, 2, 1, 0], ex: '20 − 12 = 8 zählt nur die Abstände. Beide Endseiten mitgezählt sind es 9 Seiten.' },
    { id: 'l-fuenf-schwestern', fam: 'gemeinsamer-bruder', cat: 'Logik', type: 'number',
      q: 'In einer Familie gibt es fünf Schwestern. Jede von ihnen hat genau einen Bruder. Wie viele Kinder hat die Familie?',
      a: 6, r: [1, 1, 2, 1, 0], ex: 'Alle fünf haben denselben Bruder: 5 Mädchen + 1 Junge = 6 Kinder.' },
    { id: 'l-zieleinlauf-5', fam: 'platzierung-fuenf', cat: 'Logik', type: 'choice',
      q: 'Udo, Vera, Will, Xenia und Yusuf laufen um die Wette. Will ist Letzter. Vera kommt direkt nach Udo. Xenia ist vor Udo, aber nicht Erste. Wer gewinnt?',
      opts: ['Yusuf', 'Xenia', 'Udo', 'Vera'], a: 0, r: [2, 1, 0, 1, 0],
      ex: 'Udo und Vera brauchen zwei Plätze hintereinander vor Will. Xenia ist vor Udo, aber nicht Erste → Xenia 2, Udo 3, Vera 4. Platz 1: Yusuf.' },
    { id: 'l-haustiere', fam: 'raster-alter-tier', cat: 'Logik', type: 'choice',
      q: 'Ali, Bea und Cleo sind 7, 8 und 9 Jahre alt und haben je ein anderes Tier: Hund, Katze, Fisch. Ali ist 7 und hat keinen Hund. Das Kind mit der Katze ist älter als Bea. Wer hat die Katze?',
      opts: ['Cleo', 'Bea', 'Ali', 'Kann man nicht wissen'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Die Katze gehört jemandem, der älter als Bea ist – nicht Ali (7), nicht Bea. Also Cleo, und Bea ist 8.' },

    // ---------- schwer ----------
    { id: 'l-handschuhe', fam: 'schubfach-links-rechts', cat: 'Logik', type: 'number',
      q: 'In einer Kiste liegen 10 Paar gleiche schwarze Handschuhe, jedes Paar aus einem linken und einem rechten. Wie viele musst du im Dunkeln mindestens ziehen, um <b>sicher</b> ein tragbares Paar zu haben?',
      a: 11, r: [1, 2, 2, 0, 0], ex: 'Im Pech ziehst du zuerst alle 10 linken. Der 11. Handschuh ist dann sicher ein rechter.' },
    { id: 'l-jede-farbe', fam: 'schlimmster-fall-jede-farbe', cat: 'Logik', type: 'number',
      q: 'In einem Beutel liegen 5 rote, 7 blaue und 9 grüne Kugeln. Wie viele musst du blind mindestens ziehen, um <b>sicher</b> von jeder Farbe eine zu haben?',
      a: 17, r: [2, 2, 2, 1, 0], ex: 'Im schlimmsten Fall ziehst du zuerst alle 9 grünen und 7 blauen. Erst die 17. Kugel ist sicher rot.' },
    { id: 'l-faehre', fam: 'faehrmann-rueckfahrt', cat: 'Logik', type: 'number',
      q: 'Ein Fährmann kann außer sich selbst 2 Personen mitnehmen. 6 Personen wollen übersetzen, nur er kann rudern. Wie viele Fahrten braucht er mindestens (hin und zurück zählen einzeln)?',
      a: 5, r: [2, 1, 2, 1, 0], ex: 'Hin (2 drüben), zurück, hin (4), zurück, hin (6). Nach der letzten Fahrt muss er nicht mehr zurück: 5.' },
    { id: 'l-beide-luegner', fam: 'luegner-wir-beide', cat: 'Logik', type: 'choice',
      q: 'Jeder sagt immer die Wahrheit oder lügt immer. A sagt: „B und ich sind beide Lügner.“ Was stimmt?',
      opts: ['A lügt, B sagt die Wahrheit', 'Beide lügen', 'A sagt die Wahrheit, B lügt', 'Beide sagen die Wahrheit'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'Wäre A ehrlich, wäre er ein Lügner – Widerspruch. Also lügt A, und „beide lügen“ ist falsch: B ist ehrlich.' },
    { id: 'l-tee-kaffee', fam: 'mengen-ueberschneidung', cat: 'Logik', type: 'number',
      q: 'In einem Büro trinken 70 % der Leute Kaffee und 60 % Tee. Wie viel Prozent trinken <b>mindestens</b> beides?',
      a: 30, r: [2, 2, 1, 1, 0], ex: '70 % + 60 % = 130 %. Mehr als 100 % gibt es nicht – mindestens 30 % werden doppelt gezählt.' },
    { id: 'l-waage-9', fam: 'waage-schwere-kugel', cat: 'Logik', type: 'number',
      q: 'Von 9 gleich aussehenden Kugeln ist genau eine etwas schwerer. Wie oft musst du mit einer Balkenwaage (ohne Gewichte) mindestens wiegen, um sie <b>sicher</b> zu finden?',
      a: 2, r: [2, 2, 2, 0, 0], ex: 'Drei Gruppen à 3: Eine Wägung zeigt die schwere Gruppe. Von deren 3 Kugeln legst du je eine auf jede Seite – fertig.' },
    { id: 'l-zwei-muenzen', fam: 'kombination-vs-gleiche', cat: 'Logik', type: 'choice',
      q: 'Du wirfst zwei Münzen. Was ist wahrscheinlicher?',
      opts: ['Einmal Kopf und einmal Zahl', 'Zweimal Kopf', 'Beides gleich wahrscheinlich'], a: 0, r: [2, 2, 2, 0, 0],
      ex: 'Die Ausgänge sind KK, KZ, ZK, ZZ. „Je einmal“ trifft zwei davon, „zweimal Kopf“ nur einen.' },
    { id: 'l-drei-brueder', fam: 'genau-ein-luegner', cat: 'Logik', type: 'choice',
      q: 'Von drei Brüdern lügt genau einer, die anderen sagen die Wahrheit. A: „B ist der Lügner.“ B: „Ich bin nicht der Lügner.“ C: „A ist der Lügner.“ Wer lügt?',
      opts: ['A', 'B', 'C', 'Kann man nicht sagen'], a: 0, r: [2, 1, 1, 2, 0],
      ex: 'Lügt B, wäre Cs Aussage falsch – zwei Lügner. Lügt C, wäre As Aussage falsch – auch zwei. Nur „A lügt“ passt.' },
    { id: 'l-runder-tisch', fam: 'luegner-im-kreis', cat: 'Logik', type: 'number',
      q: 'Sechs Leute sitzen an einem runden Tisch. Jeder sagt immer die Wahrheit oder lügt immer. Jeder sagt: „Mein rechter Nachbar lügt.“ Wie viele Lügner sitzen am Tisch?',
      a: 3, r: [2, 2, 1, 1, 0], ex: 'Ehrliche haben einen Lügner rechts, Lügner einen Ehrlichen. Es geht also abwechselnd: 3 und 3.' },
    { id: 'l-mindestens-eine-6', fam: 'zwei-wuerfel-mindestens', cat: 'Logik', type: 'number',
      q: 'Zwei Würfel (ein roter, ein blauer) ergeben 36 mögliche Würfe. Bei wie vielen davon ist <b>mindestens eine</b> Sechs dabei?',
      a: 11, r: [2, 1, 2, 1, 0], ex: '6 Würfe mit roter Sechs plus 6 mit blauer Sechs – aber 6-6 wurde doppelt gezählt: 11.' },
    { id: 'l-kerzen', fam: 'was-bleibt-uebrig', cat: 'Logik', type: 'number',
      q: 'In einem Raum brennen 10 Kerzen. Ein Windstoß löscht 3 davon, niemand zündet sie wieder an. Die übrigen brennen weiter, bis sie ganz heruntergebrannt sind. Wie viele Kerzen bleiben am Ende übrig?',
      a: 3, r: [1, 2, 2, 0, 0], ex: 'Die 7 brennenden Kerzen verbrennen vollständig. Übrig bleiben nur die 3 gelöschten.' },
    { id: 'l-wer-kommt', fam: 'kontraposition-kette', cat: 'Logik', type: 'choice',
      q: 'Wenn Ina kommt, kommt auch Jo. Wenn Jo kommt, kommt Kai nicht. Kai kommt. Wer kommt <b>sicher nicht</b>?',
      opts: ['Jo und Ina', 'Nur Jo', 'Nur Ina', 'Niemand'], a: 0, r: [2, 1, 2, 0, 0],
      ex: 'Kai kommt, also kommt Jo nicht. Käme Ina, käme Jo mit – also kommt auch Ina nicht.' },
    { id: 'l-klasse-25', fam: 'schubfach-monate', cat: 'Logik', type: 'choice',
      q: 'In einer Klasse sind 25 Kinder. Was stimmt <b>sicher</b>?',
      opts: ['Mindestens drei haben im selben Monat Geburtstag', 'Mindestens vier haben im selben Monat Geburtstag', 'Zwei haben am selben Tag Geburtstag', 'Mindestens eins hat im Januar Geburtstag'], a: 0,
      r: [2, 2, 1, 1, 0], ex: 'Mit je 2 pro Monat sind erst 24 Kinder verteilt – das 25. macht einen Monat dreifach. Mehr ist nicht garantiert.' },
    { id: 'l-ahnen', fam: 'vorfahren-zaehlen', cat: 'Logik', type: 'number',
      q: 'Ich habe vier Großeltern. Wie viele Großeltern haben meine vier Großeltern zusammen, wenn es keine gemeinsamen Vorfahren gibt?',
      a: 16, r: [2, 1, 2, 1, 0], ex: 'Jeder meiner 4 Großeltern hat selbst 4 Großeltern: 4 × 4 = 16 (meine Ururgroßeltern).' },
    { id: 'l-fuenf-saetze', fam: 'selbstbezug-saetze', cat: 'Logik', type: 'number',
      q: 'Auf einem Zettel stehen fünf Sätze. Satz 1: „Genau 1 Satz hier ist falsch.“ Satz 2: „Genau 2 Sätze hier sind falsch.“ … Satz 5: „Genau 5 Sätze hier sind falsch.“ Welcher Satz ist wahr? (Nummer)',
      a: 4, r: [2, 3, 1, 1, 0], ex: 'Die Sätze widersprechen sich, höchstens einer ist wahr. Keiner geht nicht (dann wäre Satz 5 wahr). Also ist genau einer wahr, 4 sind falsch – das sagt Satz 4.' },
    { id: 'l-bonbons', fam: 'maximum-bei-verschieden', cat: 'Logik', type: 'number',
      q: 'Fünf Kinder bekommen zusammen 20 Bonbons. Jedes Kind bekommt mindestens eines, und keine zwei bekommen gleich viele. Wie viele Bonbons kann das Kind mit den meisten <b>höchstens</b> haben?',
      a: 10, r: [2, 2, 1, 1, 0], ex: 'Die anderen vier bekommen so wenig wie möglich: 1 + 2 + 3 + 4 = 10. Es bleiben 10.' },
    { id: 'l-quadrat-tisch', fam: 'blickrichtung-links-rechts', cat: 'Logik', type: 'choice',
      q: 'Anna, Bernd, Clara und Dieter sitzen an einem quadratischen Tisch, je einer pro Seite, alle schauen zur Mitte. Anna sitzt Bernd gegenüber. Clara sitzt links von Anna. Wer sitzt rechts von Bernd?',
      opts: ['Clara', 'Dieter', 'Anna', 'Kann man nicht wissen'], a: 0, r: [2, 2, 2, 1, 0],
      ex: 'Bernd schaut Anna an, also in die Gegenrichtung. Was für Anna links ist, ist für Bernd rechts – dort sitzt Clara.' },
    { id: 'l-wohnort', fam: 'raster-stadt-verkehr', cat: 'Logik', type: 'choice',
      q: 'Ina, Jule und Kim wohnen in Bonn, Kiel und Ulm und fahren Rad, Bus oder Bahn – jede anders. Wer in Kiel wohnt, fährt Bus. Ina fährt weder Bus noch Rad. Jule wohnt nicht in Kiel. Wer fährt Rad?',
      opts: ['Jule', 'Kim', 'Ina', 'Kann man nicht wissen'], a: 0, r: [3, 1, 1, 1, 0],
      ex: 'Ina fährt Bahn, wohnt also nicht in Kiel. Jule auch nicht – Kim wohnt in Kiel und fährt Bus. Für Jule bleibt das Rad.' },

    // ---------- sehr schwer ----------
    { id: 'l-lampen-100', fam: 'teiler-umschalten', cat: 'Logik', type: 'number',
      q: '100 Lampen sind aus. Person 1 schaltet jede Lampe um, Person 2 jede zweite, Person 3 jede dritte – und so weiter bis Person 100. Wie viele Lampen brennen am Ende?',
      a: 10, r: [3, 3, 1, 2, 0], ex: 'Lampe n wird so oft umgeschaltet, wie n Teiler hat. Ungerade viele Teiler haben nur Quadratzahlen: 1, 4, 9 … 100 – das sind 10.' },
    { id: 'l-doppel-ko', fam: 'turnier-spiele', cat: 'Logik', type: 'number',
      q: 'Bei einem Turnier mit 20 Spielern scheidet aus, wer zum zweiten Mal verliert. Gespielt wird, bis nur noch einer übrig ist. Wie viele Spiele gibt es <b>höchstens</b>?',
      a: 39, r: [2, 3, 2, 1, 0], ex: 'Jedes Spiel erzeugt genau eine Niederlage. 19 Ausgeschiedene haben je 2, der Sieger höchstens 1: 38 + 1 = 39.' },
    { id: 'l-broetchen', fam: 'fairer-anteil', cat: 'Logik', type: 'number',
      q: 'Anna bringt 3 Brötchen mit, Ben 5. Die beiden teilen alle 8 mit Cem, jeder isst gleich viel. Cem zahlt dafür 8 €. Wie viele Euro stehen Anna fairerweise zu?',
      a: 1, r: [3, 3, 3, 1, 0], ex: 'Jeder isst 8/3 Brötchen. Anna gibt Cem nur 3 − 8/3 = 1/3 ab, Ben 7/3. Die 8 € teilen sich also 1 : 7 – Anna bekommt 1 €.' },
    { id: 'l-waage-27', fam: 'waage-schwere-kugel', cat: 'Logik', type: 'number',
      q: 'Unter gleich aussehenden Kugeln ist genau eine schwerer. Du hast 3 Wägungen mit einer Balkenwaage ohne Gewichte. Wie viele Kugeln dürfen es <b>höchstens</b> sein, damit du die schwere sicher findest?',
      a: 27, r: [3, 3, 1, 1, 0], ex: 'Jede Wägung hat 3 Ausgänge (links, rechts, gleich) und drittelt die Kandidaten: 3 × 3 × 3 = 27.' },
    { id: 'l-gewichtssteine', fam: 'gewichte-beide-schalen', cat: 'Logik', type: 'number',
      q: 'Mit einer Balkenwaage willst du jede ganze Kilozahl von 1 bis 40 abwiegen. Gewichtsstücke dürfen auf <b>beide</b> Schalen. Wie viele Gewichtsstücke brauchst du mindestens?',
      a: 4, r: [3, 3, 1, 1, 1], ex: '1, 3, 9 und 27 kg reichen (z. B. 2 = 3 − 1). Drei Stücke können höchstens 13 verschiedene positive Werte ergeben.' },
    { id: 'l-hund-katze-maus', fam: 'flussueberquerung', cat: 'Logik', type: 'number',
      q: 'Ein Bauer will Hund, Katze und Maus über einen Fluss bringen; ins Boot passt neben ihm nur ein Tier. Allein gelassen jagt der Hund die Katze und die Katze die Maus. Wie viele Überfahrten braucht er mindestens?',
      a: 7, r: [3, 2, 1, 2, 0], ex: 'Katze rüber, leer zurück, Hund rüber, Katze zurück, Maus rüber, leer zurück, Katze rüber: 7 Fahrten.' },
    { id: 'l-bruecke', fam: 'bruecke-taschenlampe', cat: 'Logik', type: 'number',
      q: 'Vier Personen müssen nachts über eine Brücke: höchstens zwei gleichzeitig, mit der einzigen Taschenlampe. Allein brauchen sie 1, 3, 6 und 8 Minuten, zu zweit zählt das langsamere Tempo. Wie viele Minuten brauchen alle mindestens?',
      a: 18, r: [3, 3, 2, 2, 0], ex: '1+3 rüber (3), 1 zurück (1), 6+8 rüber (8), 3 zurück (3), 1+3 rüber (3) = 18. Die beiden Langsamen gehen zusammen.' },
    { id: 'l-ein-ehrlicher', fam: 'je-zwei-ein-luegner', cat: 'Logik', type: 'number',
      q: 'Ein Verein hat 30 Mitglieder. Mindestens eines sagt immer die Wahrheit. Von je zwei beliebigen Mitgliedern lügt mindestens eines. Wie viele Mitglieder sagen immer die Wahrheit?',
      a: 1, r: [2, 3, 2, 0, 0], ex: 'Gäbe es zwei Ehrliche, wäre dieses Paar ohne Lügner. Also höchstens einer – und mindestens einer ist vorgegeben.' },
    { id: 'l-drei-schalter', fam: 'schalter-waerme', cat: 'Logik', type: 'number',
      q: 'Im Keller sind drei Schalter, einer davon gehört zu einer alten Glühbirne auf dem Dachboden. Du darfst die Schalter beliebig betätigen. Wie oft musst du mindestens hochgehen, um sicher zu wissen, welcher es ist?',
      a: 1, r: [2, 3, 2, 0, 0], ex: 'Schalter 1 lange an, dann aus, Schalter 2 an, hochgehen: Brennt sie → 2. Aus, aber warm → 1. Aus und kalt → 3.' },
    { id: 'l-ameisen', fam: 'zusammenstoss-tauschen', cat: 'Logik', type: 'number',
      q: 'Auf einem 100 cm langen Stab krabbeln 7 Ameisen mit je 1 cm pro Sekunde in beliebige Richtungen. Treffen sich zwei, kehren beide um. Am Ende fallen sie herunter. Nach spätestens wie vielen Sekunden sind sicher alle unten?',
      a: 100, r: [2, 3, 2, 0, 0], ex: 'Zwei Ameisen, die umkehren, sehen aus wie zwei, die aneinander vorbeilaufen. Jede „Spur“ läuft also geradeaus – höchstens 100 cm.' },
    { id: 'l-muenzhaufen', fam: 'umdrehen-im-dunkeln', cat: 'Logik', type: 'number',
      q: 'Im Dunkeln liegen 20 Münzen, genau 7 zeigen Kopf. Du sollst sie in zwei Haufen mit gleich vielen Kopf-Münzen teilen und darfst Münzen umdrehen. Wie viele Münzen muss der kleinere Haufen haben?',
      a: 7, r: [2, 3, 2, 1, 0], ex: 'Nimm 7 beliebige Münzen und drehe alle um. Lagen darin x Köpfe, sind es danach 7 − x – genau so viele wie im anderen Haufen.' },
  ]);
})();

// ---- logik2a.js ----
// Logik-Paket 2a (Präfix l2a-): Verwandtschaft, Wahrheit und Lüge, Aussagenlogik,
// Schlussfolgerungen (alle/einige/kein), Wer-war-es-Rätsel.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Vier Schatzkisten mit Schildern (Kiste 1 ganz links).
  function chests(signs) {
    const xs = [40, 113, 187, 260];
    let body = '';
    xs.forEach((cx, i) => {
      body += `<line class="ln" x1="${cx}" y1="50" x2="${cx}" y2="78"/>`;
      body += `<rect class="shape c3" x="${cx - 28}" y="92" width="56" height="38" rx="4"/>`;
      body += `<path class="shape c3" d="M${cx - 28} 92 Q${cx} 70 ${cx + 28} 92 Z"/>`;
      body += `<line class="ln" x1="${cx - 28}" y1="104" x2="${cx + 28}" y2="104"/>`;
      body += `<text class="tx" x="${cx}" y="158" text-anchor="middle" font-size="20" font-weight="700">${i + 1}</text>`;
    });
    xs.forEach((cx, i) => {
      body += `<rect class="card" x="${cx - 34}" y="6" width="68" height="44" rx="6"/>`;
      body += `<text class="tx" x="${cx}" y="25" text-anchor="middle" font-size="14" font-weight="700">${signs[i][0]}</text>`;
      body += `<text class="tx" x="${cx}" y="43" text-anchor="middle" font-size="14" font-weight="700">${signs[i][1]}</text>`;
    });
    return svg('0 0 300 168', body);
  }

  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'l2a-luegnerin-hausaufgaben', fam: 'immer-luegner-aussage', cat: 'Logik', type: 'choice',
      q: 'Lena lügt immer. Sie sagt: „Ich muss heute keine Hausaufgaben machen.“ Muss Lena heute Hausaufgaben machen?',
      opts: ['Ja', 'Nein', 'Kann man nicht wissen'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Was Lena sagt, ist immer falsch. Das Gegenteil von „keine Hausaufgaben“ stimmt: Sie muss welche machen.' },
    { id: 'l2a-eis-oder-kuchen', fam: 'oder-ausschluss', cat: 'Logik', type: 'choice',
      q: 'Tim sagt die Wahrheit: „Zum Nachtisch nehme ich Eis oder Kuchen – mindestens eins von beiden.“ Kuchen nimmt er nicht. Was folgt sicher?',
      opts: ['Er nimmt Eis', 'Er nimmt gar nichts', 'Er nimmt beides', 'Nichts folgt sicher'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Mindestens eins von beiden nimmt er. Fällt der Kuchen weg, bleibt nur das Eis.' },
    { id: 'l2a-joghurt-weg', fam: 'wer-war-es-ausschluss', cat: 'Logik', type: 'choice',
      q: 'Heute Mittag ist ein Joghurt aus dem Kühlschrank verschwunden. Nur Oma, Lisa oder Tom kommen dafür infrage. Oma und Tom waren mittags nicht zu Hause. Wer hat den Joghurt genommen?',
      opts: ['Lisa', 'Oma', 'Tom', 'Kann man nicht wissen'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Oma und Tom scheiden aus, weil sie mittags weg waren. Von den drei Verdächtigen bleibt nur Lisa.' },
    { id: 'l2a-gelber-vogel', fam: 'gueltiger-schluss-einzelfall', cat: 'Logik', type: 'choice',
      q: 'Kein Vogel in diesem Käfig ist gelb. Der Vogel Pip ist gelb. Was stimmt <b>sicher</b>?',
      opts: ['Pip sitzt nicht in diesem Käfig', 'Pip sitzt in diesem Käfig', 'Im Käfig sitzen gar keine Vögel', 'Nichts davon'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Säße Pip im Käfig, gäbe es dort einen gelben Vogel. Das ist ausgeschlossen – also sitzt Pip woanders.' },
    { id: 'l2a-stiefbruder', fam: 'verwandt-stiefgeschwister', cat: 'Logik', type: 'choice',
      q: 'Noras Mutter heiratet Leos Vater. Nora und Leo haben keinen Elternteil gemeinsam. Was ist Leo jetzt für Nora?',
      opts: ['Ihr Stiefbruder', 'Ihr Halbbruder', 'Ihr Cousin', 'Ihr Schwager'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Leos Vater ist jetzt Noras Stiefvater, Leo also ihr Stiefbruder. Ein Halbbruder hätte mit ihr einen Elternteil gemeinsam.' },
    { id: 'l2a-schwaegerin', fam: 'verwandt-schwaegerin', cat: 'Logik', type: 'choice',
      q: 'Lisa ist mit Paul verheiratet. Mara ist Pauls Schwester. Was ist Mara für Lisa?',
      opts: ['Ihre Schwägerin', 'Ihre Cousine', 'Ihre Schwiegermutter', 'Ihre Nichte'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Die Schwester des Ehemanns ist die Schwägerin.' },

    // ---------- mittel ----------
    { id: 'l2a-einzige-tochter', fam: 'photo', cat: 'Logik', type: 'choice',
      q: 'Ich bin eine Frau. Die einzige Tochter meiner Mutter hat einen Sohn namens Ben. Was bin ich für Ben?',
      opts: ['Seine Mutter', 'Seine Tante', 'Seine Großmutter', 'Seine Cousine'], a: 0, r: [2, 1, 2, 0, 0],
      ex: 'Als Frau bin ich selbst eine Tochter meiner Mutter – und zwar die einzige. Ben ist also mein Sohn.' },
    { id: 'l2a-alle-luegen', fam: 'wer-war-es-alle-luegen', cat: 'Logik', type: 'choice',
      q: 'Genau eines der drei Kinder hat die Vase zerbrochen. Alle drei lügen. Ali sagt: „Bea war es.“ Bea sagt: „Ali war es.“ Cem sagt: „Ali war es.“ Wer war es?',
      opts: ['Cem', 'Ali', 'Bea', 'Kann man nicht sagen'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Alis Lüge schließt Bea aus, Beas Lüge schließt Ali aus. Übrig bleibt Cem.' },
    { id: 'l2a-gleicher-typ', fam: 'ritter-gleicher-typ', cat: 'Logik', type: 'choice',
      q: 'Auf einer Insel sagen Ritter immer die Wahrheit, Schurken lügen immer. A sagt: „B ist ein Schurke.“ B sagt: „A und ich sind beide Ritter oder beide Schurken.“ Was sind die beiden?',
      opts: ['A ist Ritter, B ist Schurke', 'A ist Schurke, B ist Ritter', 'Beide sind Ritter', 'Beide sind Schurken'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Wäre A ein Schurke, wäre B in Wahrheit ein Ritter – dann müsste Bs Satz stimmen, doch die beiden wären verschieden. Also ist A ein Ritter und B ein Schurke; Bs Satz ist tatsächlich gelogen.' },
    { id: 'l2a-hund-und-katze', fam: 'verneinung-und', cat: 'Logik', type: 'choice',
      q: 'Ole lügt immer. Er sagt: „Ich habe einen Hund und eine Katze.“ Was stimmt <b>sicher</b>?',
      opts: ['Er hat höchstens eines der beiden Tiere', 'Er hat weder Hund noch Katze', 'Er hat einen Hund, aber keine Katze', 'Er hat eine Katze, aber keinen Hund'], a: 0, r: [1, 2, 2, 0, 0],
      ex: 'Falsch ist der Satz schon, wenn nur eines der Tiere fehlt. Sicher ist also nur: Beide zusammen hat er nicht.' },
    { id: 'l2a-tante-tim', fam: 'verwandt-tante-ausschluss', cat: 'Logik', type: 'choice',
      q: 'Opa Karl hat genau eine Tochter: Annas Mutter. Tim ist Karls Enkel und Annas Cousin. Was ist Annas Mutter für Tim?',
      opts: ['Seine Tante', 'Seine Mutter', 'Seine Großmutter', 'Seine Cousine'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Als Annas Cousin ist Tim nicht ihr Bruder, also stammt er von einem Sohn Karls ab. Annas Mutter ist die Schwester von Tims Vater – seine Tante.' },
    { id: 'l2a-entweder-oder', fam: 'kontraposition-kette', cat: 'Logik', type: 'choice',
      q: 'Zum Ausflug fährt entweder Ida oder Jan mit – nicht beide. Wenn Jan mitfährt, fährt auch Kim mit. Kim bleibt zu Hause. Wer von Ida und Jan fährt mit?',
      opts: ['Nur Ida', 'Nur Jan', 'Beide', 'Keiner von beiden'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Ohne Kim kann Jan nicht dabei sein. Weil genau einer der beiden mitfährt, ist es Ida.' },
    { id: 'l2a-ein-luegner-taeter', fam: 'genau-ein-luegner', cat: 'Logik', type: 'choice',
      q: 'Genau einer von dreien hat den Ball durchs Fenster geschossen. Genau einer der drei lügt. Ali: „Ich war es.“ Bea: „Ali war es nicht.“ Cem: „Bea war es.“ Wer war es?',
      opts: ['Bea', 'Ali', 'Cem', 'Kann man nicht sagen'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Ali und Bea widersprechen sich, einer von ihnen ist der Lügner. Also sagt Cem die Wahrheit: Bea war es.' },

    // ---------- schwer ----------
    { id: 'l2a-nie-bei-regen', fam: 'verneinung-des-vordersatzes', cat: 'Logik', type: 'choice',
      q: 'Es stimmt: Opa geht nie spazieren, wenn es regnet. Heute regnet es nicht. Was folgt <b>sicher</b>?',
      opts: ['Nichts davon folgt sicher', 'Opa geht heute spazieren', 'Opa bleibt heute zu Hause', 'Gestern hat es geregnet'], a: 0, r: [2, 2, 2, 0, 0],
      ex: 'Die Regel sagt nur, was bei Regen passiert. Bei trockenem Wetter kann Opa spazieren gehen oder auch zu Hause bleiben.' },
    { id: 'l2a-wobbel', fam: 'syllogismus-kein-einige', cat: 'Logik', type: 'choice',
      q: 'Auf dem Planeten Zork gilt: Kein Wobbel ist blau. Einige blaue Wesen können fliegen. Was folgt <b>sicher</b>?',
      opts: ['Einige fliegende Wesen sind keine Wobbel', 'Kein Wobbel kann fliegen', 'Einige Wobbel können fliegen', 'Nichts davon folgt sicher'], a: 0, r: [2, 2, 2, 0, 0],
      ex: 'Die blauen Flieger sind keine Wobbel, weil kein Wobbel blau ist. Ob nicht blaue Wobbel fliegen, bleibt offen.' },
    { id: 'l2a-schatzkisten', fam: 'schatzkisten-schilder', cat: 'Logik', type: 'number',
      q: 'Nur in einer Kiste liegt ein Schatz, und nur ein Schild sagt die Wahrheit. „Weiter links/rechts“ heißt: in irgendeiner Kiste links/rechts davon. „Neben mir“ heißt: in einer direkt benachbarten Kiste. In welcher Kiste liegt der Schatz?',
      svg: chests([['Weiter', 'links!'], ['Weiter', 'rechts!'], ['Neben', 'mir!'], ['Nicht', 'hier!']]),
      a: 1, r: [2, 2, 1, 2, 0],
      ex: 'Liegt der Schatz in Kiste 2, 3 oder 4, stimmen jeweils zwei Schilder. Nur bei Kiste 1 stimmt allein „Nicht hier!“ – links von Kiste 1 gibt es nichts.' },
    { id: 'l2a-schwester-schwieger', fam: 'verwandt-schwieger-ruecklauf', cat: 'Logik', type: 'text',
      q: 'Ein Mann sagt über eine Frau: „Ihr Vater ist der einzige Sohn der Schwiegermutter meiner Mutter.“ Seine Eltern sind miteinander verheiratet, andere Ehen gab es nicht. Was ist die Frau für den Mann?',
      a: 'SCHWESTER', accept: ['HALBSCHWESTER', 'SEINESCHWESTER', 'SEINEHALBSCHWESTER'], r: [3, 1, 2, 2, 0],
      ex: 'Die Schwiegermutter seiner Mutter ist die Mutter seines Vaters. Ihr einziger Sohn ist sein Vater – die Frau hat also denselben Vater: Sie ist seine Schwester. Hat sie eine andere Mutter, ist sie seine Halbschwester – auch das zählt als richtig.' },
    { id: 'l2a-dora', fam: 'wer-war-es-ein-ehrlicher', cat: 'Logik', type: 'text',
      q: 'Einer der vier hat den Kuchen genascht. Nur einer von ihnen sagt die Wahrheit. Ali: „Dora lügt.“ Bea: „Cem war es.“ Cem: „Dora war es nicht.“ Dora: „Bea war es.“ Wer hat genascht?',
      a: 'DORA', r: [3, 2, 1, 2, 0],
      ex: 'Lügt Ali, sagt Dora die Wahrheit – dann war es Bea, und Cem sagt auch die Wahrheit: zu viele Ehrliche. Also ist Ali der Ehrliche, alle anderen lügen: Dora war es.' },
    { id: 'l2a-abwechselnd', fam: 'abwechselnd-luegner', cat: 'Logik', type: 'number',
      q: 'Lisa sagt abwechselnd die Wahrheit und eine Lüge – womit sie anfängt, weißt du nicht. Sie sagt nacheinander: „Ich habe keinen Bruder.“ „Ich habe genau drei Geschwister.“ „Ich habe mehr Brüder als Schwestern.“ Wie viele Schwestern hat Lisa?',
      a: 2, r: [3, 2, 1, 2, 0],
      ex: 'Wer abwechselnd lügt, sagt mit Satz 1 und 3 beide Male die Wahrheit oder beide Male nicht – beide wahr geht nicht (kein Bruder, aber mehr Brüder als Schwestern). Also stimmt nur Satz 2: drei Geschwister, mindestens ein Bruder, nicht mehr Brüder als Schwestern – 1 Bruder und 2 Schwestern.' },

    // ---------- sehr schwer ----------
    { id: 'l2a-reihe-luegner', fam: 'luegner-reihe-dahinter', cat: 'Logik', type: 'number',
      q: 'Zehn Leute stehen hintereinander in einer Schlange. Jeder sagt immer die Wahrheit oder lügt immer. Jeder sagt: „Irgendwo hinter mir steht mindestens ein Lügner.“ Wie viele Lügner stehen in der Schlange?',
      a: 1, r: [2, 3, 2, 1, 0],
      ex: 'Hinter dem Letzten steht niemand – seine Aussage ist falsch, er lügt. Damit haben alle neun vor ihm recht: genau ein Lügner.' },
    { id: 'l2a-mindestens-k', fam: 'selbstbezug-saetze', cat: 'Logik', type: 'number',
      q: 'Zehn Leute, jeder lügt immer oder sagt immer die Wahrheit. Der 1. sagt: „Mindestens einer von uns lügt.“ Der 2.: „Mindestens zwei von uns lügen.“ … Der 10.: „Mindestens zehn von uns lügen.“ Wie viele von ihnen lügen?',
      a: 5, r: [3, 3, 1, 2, 0],
      ex: 'Lügen L Leute, haben genau die Personen 1 bis L recht, die übrigen 10 − L lügen. Also 10 − L = L, das heißt L = 5.' },
    { id: 'l2a-stirnklecks', fam: 'stirnklecks-schweigen', cat: 'Logik', type: 'number',
      q: 'Drei kluge, ehrliche Kinder sehen die Stirn der anderen, nicht die eigene. Die Lehrerin sagt: „Mindestens eines von euch hat einen Klecks auf der Stirn.“ Zweimal fragt sie: „Weiß jemand, ob er selbst einen hat?“ Beide Male schweigen alle. Wie viele Kleckse gibt es?',
      a: 3, r: [3, 3, 1, 2, 0],
      ex: 'Bei einem Klecks wüsste dessen Träger es sofort, bei zwei wüssten es beide nach dem ersten Schweigen. Erst bei drei schweigen alle auch beim zweiten Mal.' },
    { id: 'l2a-waechter', fam: 'zwei-waechter-frage', cat: 'Logik', type: 'text',
      q: 'Zwei Türen, nur eine führt ins Freie. Von zwei Wächtern lügt einer immer, der andere nie – du weißt nicht, wer. Du fragst einen: „Welche Tür würde mir der andere als Ausgang zeigen?“ Er zeigt auf die linke. Welche Tür führt ins Freie? (links/rechts)',
      a: 'RECHTS', accept: ['RECHTE', 'DIERECHTE'], r: [2, 3, 2, 1, 0],
      ex: 'Egal, wen du fragst: Die Antwort läuft genau einmal über den Lügner und ist deshalb immer falsch. Der Ausgang ist also die rechte Tür.' },
    { id: 'l2a-wochenende', fam: 'wochentag-luegner', cat: 'Logik', type: 'text',
      q: 'Ida lügt nur samstags und sonntags, Udo lügt nur freitags. An allen anderen Tagen sagen beide die Wahrheit. Heute sagen beide: „Gestern habe ich gelogen.“ Welcher Wochentag ist heute?',
      a: 'SAMSTAG', accept: ['SONNABEND'], r: [3, 2, 2, 2, 0],
      ex: 'Für Ida passt der Satz nur montags (ehrlich nach Lügentag) und samstags (lügt nach ehrlichem Tag), für Udo nur freitags und samstags. Für beide zugleich passt nur der Samstag.' },
  ]);
})();

// ---- logik2b.js ----
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Drei Bände im Regal, Buchrücken zum Betrachter, Band 1 links
  function svgShelf() {
    let s = '<line class="ln" x1="30" y1="170" x2="250" y2="170"/>';
    [1, 2, 3].forEach((n, i) => {
      const x = 70 + i * 50;
      s += `<rect class="cell" x="${x}" y="40" width="44" height="128" rx="3"/>`;
      s += `<line class="ln" x1="${x + 4}" y1="62" x2="${x + 40}" y2="62"/>`;
      s += `<line class="ln" x1="${x + 4}" y1="146" x2="${x + 40}" y2="146"/>`;
      s += `<text class="tx" x="${x + 22}" y="114" text-anchor="middle" font-size="30" font-weight="bold">${n}</text>`;
    });
    return svg('0 0 280 190', s);
  }

  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'l2b-namen-abc', fam: 'namen-alphabetisch', cat: 'Logik', type: 'text',
      q: 'Ordne diese Namen alphabetisch: Otto, Ida, Emil, Ute, Anna. Welcher Name steht dann an dritter Stelle?',
      a: 'IDA', r: [1, 0, 0, 1, 0],
      ex: 'Alphabetisch geordnet: Anna, Emil, Ida, Otto, Ute – an dritter Stelle steht Ida.' },
    { id: 'l2b-vordraengeln', fam: 'vordraengeln-schlange', cat: 'Logik', type: 'number',
      q: 'An der Kasse steht eine Person vor dir und zwei hinter dir. Dann drängelt sich jemand direkt vor dich. Wie viele Personen stehen jetzt vor dir?',
      a: 2, r: [1, 0, 0, 1, 0],
      ex: 'Zu der einen Person vor dir kommt der Drängler hinzu: 1 + 1 = 2. Die Leute hinter dir spielen keine Rolle.' },
    { id: 'l2b-vorletzter', fam: 'vorletzter-platz', cat: 'Logik', type: 'number',
      q: 'Zehn Kinder laufen um die Wette, keine zwei kommen gleichzeitig ins Ziel. Jonas wird Vorletzter. Auf welchem Platz landet er?',
      a: 9, r: [1, 0, 1, 0, 0],
      ex: 'Der Letzte belegt Platz 10, der Vorletzte steht direkt davor: Platz 9.' },
    { id: 'l2b-ko-sieger', fam: 'ko-sieger-spiele', cat: 'Logik', type: 'number',
      q: 'Bei einem Tennisturnier mit 16 Spielern scheidet aus, wer ein Spiel verliert. Spielfrei hat niemand, jede Runde halbiert das Feld. Wie viele Spiele bestreitet der Turniersieger?',
      a: 4, r: [2, 0, 0, 1, 0],
      ex: '16 → 8 → 4 → 2 → 1: Das sind vier Runden, und der Sieger spielt in jeder genau einmal.' },
    { id: 'l2b-turm', fam: 'turm-stapelfolge', cat: 'Logik', type: 'choice',
      q: 'Vier Bauklötze bilden einen Turm. Der rote liegt ganz unten, der grüne ganz oben, und der blaue liegt direkt auf dem gelben. Welcher Klotz liegt direkt auf dem roten?',
      opts: ['Der gelbe', 'Der blaue', 'Der grüne', 'Kann man nicht wissen'], a: 0, r: [2, 0, 0, 1, 0],
      ex: 'Für Gelb und Blau bleiben die beiden mittleren Plätze. Da Blau auf Gelb liegt, ist Gelb direkt über Rot.' },

    // ---------- mittel ----------
    { id: 'l2b-ueberholen', fam: 'ueberholen-protokoll', cat: 'Logik', type: 'text',
      q: 'Bei einem Lauf liegen die Läuferinnen in dieser Reihenfolge: Ada, Bea, Cleo, Dana, Eva. Dann überholt Dana zwei Läuferinnen, danach Eva eine. Ada fällt ganz ans Ende zurück, zuletzt überholt Bea eine. Wer liegt jetzt auf Platz 2?',
      a: 'DANA', r: [3, 0, 0, 2, 0],
      ex: 'Ada, Dana, Bea, Cleo, Eva → Ada, Dana, Bea, Eva, Cleo → Dana, Bea, Eva, Cleo, Ada → Bea, Dana, Eva, Cleo, Ada. Auf Platz 2 liegt Dana.' },
    { id: 'l2b-podest-zaehlen', fam: 'podest-verteilen', cat: 'Logik', type: 'number',
      q: 'Fünf Läuferinnen treten zu einem Rennen an, Gleichstand gibt es nicht. Wie viele verschiedene Möglichkeiten gibt es, Gold, Silber und Bronze zu verteilen?',
      a: 60, r: [2, 1, 1, 1, 0],
      ex: 'Für Gold kommen 5 infrage, für Silber danach noch 4, für Bronze noch 3: 5 × 4 × 3 = 60.' },
    { id: 'l2b-vor-hinter', fam: 'vor-hinter-verhaeltnis', cat: 'Logik', type: 'number',
      q: 'Bei einem Lauf mit 22 Teilnehmern kommt Mia so ins Ziel, dass doppelt so viele Läufer hinter ihr sind wie vor ihr. Gleichstand gibt es nicht. Welchen Platz belegt Mia?',
      a: 8, r: [2, 1, 1, 1, 0],
      ex: 'Außer Mia gibt es 21 Läufer: 7 vor ihr und 14 hinter ihr. Mit 7 Läufern vor sich ist sie Achte.' },
    { id: 'l2b-gleich-viele-siege', fam: 'rundenturnier-gleiche-siege', cat: 'Logik', type: 'number',
      q: 'Fünf Spielerinnen tragen ein Tischtennisturnier aus: Jede spielt genau einmal gegen jede andere, Unentschieden gibt es nicht. Am Ende haben alle gleich viele Siege. Wie viele Siege hat jede?',
      a: 2, r: [2, 1, 0, 1, 0],
      ex: 'Es gibt 10 Spiele (5 × 4 : 2) und damit genau 10 Siege. Gleichmäßig auf 5 Spielerinnen verteilt, sind das 2 für jede.' },
    { id: 'l2b-spieltage', fam: 'liga-spieltage', cat: 'Logik', type: 'number',
      q: 'In einer Liga mit sechs Mannschaften spielt jede gegen jede andere zweimal: ein Hin- und ein Rückspiel. An jedem Spieltag hat jede Mannschaft genau ein Spiel. Wie viele Spieltage hat die Saison?',
      a: 10, r: [2, 1, 1, 1, 0],
      ex: 'Jede Mannschaft hat 5 Gegner und spielt gegen jeden zweimal, also 10 Spiele. Bei einem Spiel pro Spieltag sind das 10 Spieltage.' },
    { id: 'l2b-kino-mitte', fam: 'sitzreihe-bank', cat: 'Logik', type: 'choice',
      q: 'Anna, Ben, Cem, Dora und Emil sitzen im Kino auf fünf Plätzen nebeneinander. Ben sitzt direkt neben Emil, Cem direkt neben Dora. Anna sitzt nicht an einem der beiden Enden. Wer sitzt in der Mitte?',
      opts: ['Anna', 'Ben', 'Dora', 'Kann man nicht wissen'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'Säße Anna auf Platz 2 oder 4, bliebe ein einzelner Randplatz übrig, den keines der beiden Paare füllen kann. Also sitzt Anna in der Mitte, die Paare links und rechts von ihr.' },
    { id: 'l2b-kreis-gegenueber', fam: 'kreis-gegenueber-anzahl', cat: 'Logik', type: 'number',
      q: 'Kinder stehen in gleichen Abständen im Kreis und sind reihum durchnummeriert: 1, 2, 3 und so weiter. Kind 7 steht Kind 18 genau gegenüber. Wie viele Kinder stehen im Kreis?',
      a: 22, r: [2, 1, 1, 1, 0],
      ex: 'Von 7 bis 18 sind es 11 Schritte – das ist der halbe Kreis. Der ganze Kreis hat also 22 Kinder.' },

    // ---------- schwer ----------
    { id: 'l2b-nachbartausch', fam: 'nachbartausch-sortieren', cat: 'Logik', type: 'number',
      q: 'Fünf Bände stehen in der Reihenfolge 2 – 5 – 1 – 4 – 3 im Regal. Du darfst immer nur zwei benachbarte Bände vertauschen. Wie viele Vertauschungen brauchst du mindestens, bis sie als 1 – 2 – 3 – 4 – 5 dastehen?',
      a: 5, r: [2, 2, 1, 2, 0],
      ex: 'Falsch herum stehen die Paare 2/1, 5/1, 5/4, 5/3 und 4/3. Jede Vertauschung benachbarter Bände behebt höchstens eines davon – also mindestens 5, und 5 reichen auch.' },
    { id: 'l2b-sieger-luegt', fam: 'sieger-luegt', cat: 'Logik', type: 'text',
      q: 'Vier Kinder sind um die Wette gelaufen, ohne Gleichstand. Nur wer gewonnen hat, lügt – die anderen sagen die Wahrheit. Ali: „Ich wurde Dritter.“ Bea: „Ich wurde Vierte.“ Cem: „Ich war vor Ali.“ Dora: „Ich wurde Dritte.“ Wer hat gewonnen?',
      a: 'DORA', r: [3, 2, 1, 2, 0],
      ex: 'Ali und Dora können nicht beide Dritte sein, also lügt einer von ihnen. Wäre Ali Sieger, könnte Cem nicht vor ihm sein – also hat Dora gewonnen (Dora, Cem, Ali, Bea).' },
    { id: 'l2b-zwillinge', fam: 'nicht-nebeneinander-bank', cat: 'Logik', type: 'number',
      q: 'Fünf Kinder setzen sich nebeneinander auf eine Bank. Zwei davon sind Zwillinge, die auf keinen Fall Sitznachbarn sein wollen. Wie viele verschiedene Sitzordnungen gibt es?',
      a: 72, r: [2, 2, 1, 2, 0],
      ex: 'Ohne Bedingung gibt es 5 × 4 × 3 × 2 × 1 = 120 Ordnungen. Mit den Zwillingen nebeneinander sind es 4 Platzpaare × 2 Reihenfolgen × 6 für die anderen = 48 – bleiben 72.' },
    { id: 'l2b-tisch-abstand', fam: 'kreis-kein-nachbar', cat: 'Logik', type: 'number',
      q: 'An einem runden Tisch stehen 9 Stühle in gleichen Abständen. Gäste setzen sich so, dass niemand direkt neben einem anderen Gast sitzt. Wie viele Gäste passen höchstens an den Tisch?',
      a: 4, r: [2, 2, 2, 1, 0],
      ex: 'Jeder Gast braucht rechts von sich einen freien Stuhl, also 2 Stühle pro Gast. 9 Stühle reichen damit nur für 4 – bei 5 säßen im geschlossenen Kreis zwei nebeneinander.' },
    { id: 'l2b-abzaehlen', fam: 'abzaehlen-im-kreis', cat: 'Logik', type: 'number',
      q: 'Zehn Kinder stehen im Kreis, nummeriert von 1 bis 10. Reihum wird abgezählt: Kind 1 bleibt, Kind 2 scheidet aus, Kind 3 bleibt, Kind 4 scheidet aus … Es geht immer weiter im Kreis, Ausgeschiedene werden übersprungen. Welches Kind bleibt als letztes übrig?',
      a: 5, r: [3, 1, 1, 2, 0],
      ex: 'Zuerst scheiden 2, 4, 6, 8 und 10 aus. Dann bleibt 1, 3 fällt, 5 bleibt, 7 fällt, 9 bleibt, 1 fällt, 5 bleibt, 9 fällt – übrig ist Kind 5.' },
    { id: 'l2b-teilordnung', fam: 'teilordnung-zieleinlauf', cat: 'Logik', type: 'number',
      q: 'Fünf Läufer kommen nacheinander ins Ziel, Gleichstand gibt es nicht. Bekannt ist nur: Anna war vor Ben, und Ben war vor Cem. Wie viele verschiedene Zieleinläufe sind damit möglich?',
      a: 20, r: [2, 2, 1, 2, 0],
      ex: 'Ohne Wissen gäbe es 120 Reihenfolgen. Anna, Ben und Cem können in 6 Reihenfolgen untereinander ankommen, nur eine davon passt: 120 : 6 = 20.' },
    { id: 'l2b-reihe-nachbar', fam: 'reihe-zwangsnachbar', cat: 'Logik', type: 'number',
      q: 'In einer Reihe stehen 10 Stühle. Wie viele Personen müssen sich mindestens hinsetzen, damit jeder, der danach dazukommt, direkt neben jemandem sitzen muss?',
      a: 4, r: [2, 2, 1, 1, 0],
      ex: 'Jede Person deckt höchstens drei Stühle ab: ihren eigenen und die beiden daneben. Drei Personen schaffen also höchstens 9 Stühle; 4 reichen, z. B. auf den Stühlen 2, 5, 8 und 10.' },

    // ---------- sehr schwer ----------
    { id: 'l2b-zweitschwerste', fam: 'zweitschwerste-finden', cat: 'Logik', type: 'number',
      q: 'Acht Kugeln sind alle verschieden schwer. Bei jeder Wägung vergleichst du zwei Kugeln auf einer Balkenwaage. Wie viele Wägungen brauchst du mindestens, um in jedem Fall die schwerste und die zweitschwerste Kugel zu kennen?',
      a: 9, r: [3, 3, 2, 2, 0],
      ex: 'Im K.-o.-System steht die schwerste nach 7 Wägungen fest. Die zweitschwerste kann nur von ihr geschlagen worden sein, ist also eine der 3 Kugeln, die direkt gegen die schwerste verloren haben – 2 weitere Wägungen entscheiden: 7 + 2 = 9. Mit 8 geht es nicht in jedem Fall: Jede Kugel außer der schwersten muss einmal verlieren (7 Wägungen), und im ungünstigsten Fall hat die schwerste dabei 3 Kugeln direkt geschlagen, von denen 2 noch ein zweites Mal verlieren müssen.' },
    { id: 'l2b-sortieren-waage', fam: 'sortieren-mit-waage', cat: 'Logik', type: 'number',
      q: 'Vier Gewichte sind alle verschieden schwer. Bei jeder Wägung vergleichst du zwei davon auf einer Balkenwaage. Wie viele Wägungen brauchst du mindestens, um in jedem Fall ihre genaue Reihenfolge vom leichtesten bis zum schwersten zu kennen?',
      a: 5, r: [3, 2, 2, 2, 0],
      ex: 'Es gibt 24 mögliche Reihenfolgen, und 4 Wägungen können höchstens 16 Fälle unterscheiden. Mit 5 klappt es: A mit B und C mit D wiegen, die beiden schwereren vergleichen, dann das übrige Gewicht mit höchstens zwei Wägungen einsortieren.' },
    { id: 'l2b-gleichstand', fam: 'zieleinlauf-gleichstand', cat: 'Logik', type: 'number',
      q: 'Drei Läuferinnen kommen ins Ziel. Gleichstand ist möglich – zu zweit oder sogar zu dritt; wer gleichzeitig ankommt, teilt sich den Platz. Wie viele verschiedene Zieleinläufe gibt es?',
      a: 13, r: [3, 2, 2, 2, 0],
      ex: '6 Reihenfolgen ohne Gleichstand, 6 mit genau zwei Gleichzeitigen (3 mögliche Paare, jeweils vor oder hinter der Dritten) und 1, wenn alle gleichzeitig ankommen: 6 + 6 + 1 = 13.' },
    { id: 'l2b-buecherwurm', fam: 'buecherwurm-regal', cat: 'Logik', type: 'number',
      q: 'Drei gewöhnliche Bände stehen im Regal, von links nach rechts Band 1, 2, 3, die Buchrücken zu dir. Jeder Seitenblock ist 30 mm dick, jeder Deckel 2 mm. Ein Wurm bohrt sich geradewegs von der ersten Seite von Band 1 bis zur letzten von Band 3. Wie viele Millimeter frisst er?',
      svg: svgShelf(), a: 38, r: [2, 3, 3, 1, 0],
      ex: 'Steht ein Buch aufrecht mit dem Rücken zu dir, liegt seine erste Seite rechts und seine letzte links. Der Wurm frisst also nur den vorderen Deckel von Band 1, ganz Band 2 (2 + 30 + 2 = 34) und den hinteren Deckel von Band 3: 2 + 34 + 2 = 38.' },
    { id: 'l2b-alter-platz', fam: 'keiner-am-alten-platz', cat: 'Logik', type: 'number',
      q: 'Vier Kinder sitzen nebeneinander auf vier Stühlen. Sie stehen auf und setzen sich neu hin – so, dass keines wieder auf seinem alten Stuhl sitzt. Wie viele verschiedene neue Sitzordnungen sind möglich?',
      a: 9, r: [3, 2, 2, 2, 0],
      ex: 'Kind k saß vorher auf Stuhl k. Kind 1 hat 3 Stühle zur Wahl, etwa Stuhl 2. Setzt sich Kind 2 dann auf Stuhl 1, müssen Kind 3 und 4 tauschen; nimmt Kind 2 Stuhl 3 oder 4, ist der Rest jeweils festgelegt. Das sind 3 Möglichkeiten. Wählt Kind 1 Stuhl 3 oder 4, gibt es ebenso je 3: 3 × 3 = 9.' },
    { id: 'l2b-kreis-nachbarn', fam: 'kreis-nachbarn-zaehlen', cat: 'Logik', type: 'number',
      q: 'Fünf Freunde setzen sich an einen runden Tisch. Zwei Sitzordnungen gelten als gleich, wenn jeder wieder dieselben beiden Nachbarn hat – egal auf welcher Seite. Wie viele verschiedene Sitzordnungen gibt es?',
      a: 12, r: [3, 2, 2, 2, 0],
      ex: 'Setzt man einen Freund fest hin, lassen sich die anderen vier auf 4 × 3 × 2 × 1 = 24 Arten verteilen. Jede Ordnung und ihr Spiegelbild haben dieselben Nachbarn: 24 : 2 = 12.' },
  ]);
})();

// ---- logik2c.js ----
(function () {
  // Paket logik2c: Denkfallen vom CRT-Typ, Wahrscheinlichkeits-Intuition,
  // Schubfachprinzip, Mengen und Überschneidungen, Grenzfälle.
  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'l2c-oder-hund', fam: 'oder-ausschluss', cat: 'Logik', type: 'choice',
      q: 'Jeder Hund in unserer Straße ist braun oder klein (oder beides). Bello ist ein Hund aus unserer Straße und nicht braun. Was folgt <b>sicher</b>?',
      opts: ['Bello ist klein', 'Bello ist groß', 'Bello ist schwarz', 'Nichts davon'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Ist ein Hund aus der Straße nicht braun, muss die andere Bedingung zutreffen – Bello ist also klein. Seine Farbe kennt man nicht.' },
    { id: 'l2c-sechs-wuerfe', fam: 'sechs-wuerfe-keine-garantie', cat: 'Logik', type: 'choice',
      q: 'Bei einem normalen Würfel ist die Chance auf eine Sechs 1 von 6 (also 1/6). Du würfelst genau sechsmal. Ist dann sicher mindestens eine Sechs dabei?',
      opts: ['Nein, es kann auch keine fallen', 'Ja, ganz sicher', 'Ja, sogar genau eine'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Jeder Wurf ist unabhängig – sechsmal keine Sechs ist durchaus möglich (Chance etwa 1 von 3: (5/6)⁶ ≈ 33 %). Mindestens eine Sechs ist nur wahrscheinlich, nicht sicher.' },
    { id: 'l2c-quadrat-rechteck', fam: 'teilmenge-quadrat-rechteck', cat: 'Logik', type: 'choice',
      q: 'Ein Rechteck ist ein Viereck mit vier rechten Winkeln. Welche Aussage stimmt?',
      opts: ['Jedes Quadrat ist ein Rechteck', 'Jedes Rechteck ist ein Quadrat', 'Kein Quadrat ist ein Rechteck', 'Quadrat und Rechteck sind dasselbe'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Ein Quadrat hat vier rechte Winkel, ist also ein Rechteck – eins mit vier gleich langen Seiten. Umgekehrt gilt das nicht.' },
    { id: 'l2c-keine-aepfel', fam: 'komplement-zaehlen', cat: 'Logik', type: 'number',
      q: 'In einem Korb liegen nur Äpfel und Birnen. 7 der Früchte sind keine Äpfel, 5 der Früchte sind keine Birnen. Wie viele Früchte liegen im Korb?',
      a: 12, r: [1, 1, 0, 1, 0],
      ex: 'Was kein Apfel ist, ist eine Birne: 7 Birnen. Was keine Birne ist, ist ein Apfel: 5 Äpfel. Zusammen 12.' },
    { id: 'l2c-beide-sorten', fam: 'schlimmster-fall-jede-farbe', cat: 'Logik', type: 'choice',
      q: 'In einer Tüte sind 3 Äpfel und 3 Birnen. Du nimmst blind 4 Früchte heraus. Was ist <b>sicher</b>?',
      opts: ['Du hast beide Sorten', 'Du hast mindestens 2 Äpfel', 'Du hast genau 2 Birnen', 'Nichts davon'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Höchstens 3 der 4 Früchte sind Äpfel und höchstens 3 Birnen – also hast du sicher beide Sorten. Anderes ist unsicher, etwa bei 1 Apfel und 3 Birnen.' },
    { id: 'l2c-eintritt', fam: 'altersgrenze-stichtag', cat: 'Logik', type: 'choice',
      q: 'Kinder unter 6 Jahren zahlen im Zoo keinen Eintritt. Lena feiert morgen ihren 6. Geburtstag. Muss sie heute Eintritt zahlen?',
      opts: ['Nein', 'Ja', 'Kann man nicht wissen'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Heute ist Lena noch 5 Jahre alt, also unter 6 – sie zahlt nichts. 6 Jahre alt ist sie erst ab morgen.' },

    // ---------- mittel ----------
    { id: 'l2c-leere-regel', fam: 'leere-bedingung', cat: 'Logik', type: 'choice',
      q: 'Im Bus gilt: „Wer hier isst, zahlt 5 € Strafe.“ Heute hat niemand im Bus gegessen, und niemand hat Strafe gezahlt. Wurde die Regel heute gebrochen?',
      opts: ['Nein', 'Ja', 'Kann man nicht wissen'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Die Regel verlangt nur etwas von Leuten, die im Bus essen. Gab es keine, hat auch niemand gegen sie verstoßen.' },
    { id: 'l2c-lotto', fam: 'lotto-muster', cat: 'Logik', type: 'choice',
      q: 'Beim Lotto „6 aus 49“ werden 6 der 49 Kugeln zufällig gezogen. Was ist wahrscheinlicher – dass genau 1, 2, 3, 4, 5, 6 gezogen werden oder genau 3, 11, 17, 28, 35, 42?',
      opts: ['Beides gleich wahrscheinlich', '3, 11, 17, 28, 35, 42', '1, 2, 3, 4, 5, 6'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Jede bestimmte Kombination aus sechs Zahlen hat genau dieselbe Chance. Die Reihe 1 bis 6 wirkt nur weniger zufällig.' },
    { id: 'l2c-loch', fam: 'leeres-loch', cat: 'Logik', type: 'number',
      q: 'Ein Gärtner hebt ein Loch aus, das 2 m lang, 2 m breit und 1 m tief ist. Wie viele Kubikmeter Erde sind jetzt noch in dem Loch?',
      a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Die 2 × 2 × 1 = 4 m³ Erde hat der Gärtner herausgeholt – im ausgehobenen Loch ist jetzt keine Erde mehr.' },
    { id: 'l2c-null-gerade', fam: 'null-gerade', cat: 'Logik', type: 'choice',
      q: 'Ist die Zahl 0 gerade, ungerade oder keins von beidem?',
      opts: ['Gerade', 'Ungerade', 'Keins von beidem'], a: 0, r: [1, 1, 2, 0, 1],
      ex: 'Gerade heißt: ohne Rest durch 2 teilbar. 0 : 2 = 0 ohne Rest – außerdem liegt die 0 zwischen den ungeraden Zahlen −1 und 1.' },
    { id: 'l2c-sprachen', fam: 'mindest-vereinigung', cat: 'Logik', type: 'number',
      q: 'In einer Gruppe sprechen 20 Personen Französisch und 15 Personen Spanisch. Jede Person der Gruppe spricht mindestens eine der beiden Sprachen. Wie viele Personen hat die Gruppe <b>mindestens</b>?',
      a: 20, r: [1, 1, 2, 1, 0],
      ex: 'Am wenigsten sind es, wenn alle 15 Spanischsprecher auch Französisch sprechen – dann besteht die Gruppe nur aus den 20.' },
    { id: 'l2c-teich', fam: 'fence', cat: 'Logik', type: 'number',
      q: 'Ein geschlossener runder Zaun um einen Teich ist 30 m lang. Alle 3 m steht ein Pfosten. Wie viele Pfosten braucht man?',
      a: 10, r: [1, 1, 1, 1, 0],
      ex: 'Der Zaun ist geschlossen: Der letzte Abschnitt endet wieder am ersten Pfosten. 30 : 3 = 10 Abschnitte, also 10 Pfosten – nicht 11.' },
    { id: 'l2c-prozentpunkte', fam: 'prozentpunkte', cat: 'Logik', type: 'number',
      q: 'Der Zinssatz einer Bank steigt von 2 % auf 3 %. Um wie viel Prozent ist der Zinssatz gestiegen?',
      a: 50, r: [1, 1, 2, 1, 0],
      ex: 'Er steigt um 1 Prozentpunkt. Gemessen am alten Wert von 2 % ist das die Hälfte – eine Steigerung um 50 %.' },

    // ---------- schwer ----------
    { id: 'l2c-hennen', fam: 'widgets', cat: 'Logik', type: 'number',
      q: 'Anderthalb Hennen legen in anderthalb Tagen anderthalb Eier. Wie viele Eier legen 3 Hennen in 3 Tagen, wenn alle Hennen gleich fleißig sind?',
      a: 6, r: [2, 1, 3, 1, 0],
      ex: 'Doppelt so viele Hennen legen doppelt so viele Eier, doppelt so viele Tage verdoppeln das noch einmal: 1,5 × 2 × 2 = 6.' },
    { id: 'l2c-summe-elf', fam: 'schubfach-summenpaare', cat: 'Logik', type: 'number',
      q: 'Du wählst verschiedene Zahlen von 1 bis 10. Wie viele musst du mindestens wählen, damit <b>sicher</b> zwei darunter sind, die zusammen 11 ergeben?',
      a: 6, r: [2, 2, 2, 1, 0],
      ex: 'Es gibt 5 Paare mit Summe 11: 1+10, 2+9, 3+8, 4+7, 5+6. Mit 5 Zahlen kannst du aus jedem Paar eine nehmen – die sechste vervollständigt sicher ein Paar.' },
    { id: 'l2c-fliege', fam: 'fliege-pendelt', cat: 'Logik', type: 'number',
      q: 'Zwei Radfahrer sind 30 km voneinander entfernt und fahren mit je 15 km/h aufeinander zu. Eine Fliege fliegt mit 40 km/h ständig zwischen ihnen hin und her, bis sie sich treffen. Wie viele Kilometer fliegt sie insgesamt?',
      a: 40, r: [2, 2, 2, 1, 0],
      ex: 'Die Radfahrer kommen sich mit 30 km/h näher und treffen sich nach genau einer Stunde. So lange fliegt die Fliege mit 40 km/h – also 40 km.' },
    { id: 'l2c-wein-wasser', fam: 'wein-wasser-tausch', cat: 'Logik', type: 'choice',
      q: 'Ein Glas Wein und ein Glas Wasser sind gleich voll. Du gibst einen Löffel Wein ins Wasser, rührst um und gibst einen gleich vollen Löffel der Mischung zurück. Was ist jetzt mehr: Wein im Wasserglas oder Wasser im Weinglas?',
      opts: ['Beides gleich viel', 'Wein im Wasserglas', 'Wasser im Weinglas', 'Kommt auf die Löffelgröße an'], a: 0, r: [2, 2, 3, 0, 0],
      ex: 'Am Ende ist in beiden Gläsern wieder genauso viel wie vorher. So viel Wein, wie ins Wasserglas gewandert ist, fehlt im Weinglas – und genau diese Lücke füllt Wasser.' },
    { id: 'l2c-karten-rot', fam: 'zwei-seiten-karten', cat: 'Logik', type: 'choice',
      q: 'In einem Beutel sind drei Karten: eine beidseitig rot, eine beidseitig weiß, eine mit einer roten und einer weißen Seite. Du ziehst blind eine und legst sie zufällig hin. Oben ist Rot. Wie wahrscheinlich ist die Unterseite auch rot?',
      opts: ['Zwei Drittel', 'Die Hälfte', 'Ein Drittel', 'Drei Viertel'], a: 0, r: [2, 2, 3, 0, 0],
      ex: 'Oben kann jede der drei roten Seiten liegen, alle gleich wahrscheinlich. Zwei davon gehören zur beidseitig roten Karte, nur eine zur rot-weißen.' },
    { id: 'l2c-mantel', fam: 'mantel-zufall', cat: 'Logik', type: 'number',
      q: '10 Gäste geben ihre Mäntel an der Garderobe ab. Beim Gehen werden die 10 Mäntel rein zufällig an die 10 Gäste verteilt, jeder bekommt einen. Wie viele Gäste bekommen im Durchschnitt ihren eigenen Mantel?',
      a: 1, r: [2, 2, 2, 1, 0],
      ex: 'Jeder Gast bekommt mit einer Chance von 1 von 10 (1/10) seinen eigenen Mantel. Bei 10 Gästen sind das im Schnitt 10 × 1/10 = 1. Auch wenn die Mäntel voneinander abhängen – für den Durchschnitt darf man die Einzelchancen einfach addieren.' },

    // ---------- sehr schwer ----------
    { id: 'l2c-gurken', fam: 'wasseranteil-trocknen', cat: 'Logik', type: 'number',
      q: '100 kg frische Gurken bestehen zu 99 % aus Wasser. Nach einigen Tagen in der Sonne ist Wasser verdunstet, jetzt bestehen sie nur noch zu 98 % aus Wasser. Wie viele Kilogramm wiegen die Gurken jetzt?',
      a: 50, r: [2, 3, 3, 1, 0],
      ex: 'Die Trockenmasse bleibt 1 kg. Vorher war sie 1 % des Gewichts, jetzt sind es 2 % – die Gurken wiegen also nur noch 50 kg.' },
    { id: 'l2c-erste-sechs', fam: 'erste-sechs-haeufigst', cat: 'Logik', type: 'number',
      q: 'Du würfelst mit einem normalen Würfel so lange, bis die erste Sechs fällt, und zählst die Würfe. Welche Anzahl von Würfen ist dabei am wahrscheinlichsten?',
      a: 1, r: [2, 3, 3, 0, 0],
      ex: 'Schon beim ersten Wurf klappt es mit der Chance 1/6. Für jede größere Anzahl müssen zusätzlich alle Würfe davor danebengehen – das macht sie immer unwahrscheinlicher.' },
    { id: 'l2c-teilbar', fam: 'schubfach-teiler', cat: 'Logik', type: 'number',
      q: 'Du wählst verschiedene Zahlen von 1 bis 20. Wie viele musst du mindestens wählen, damit <b>sicher</b> eine der gewählten Zahlen durch eine andere gewählte teilbar ist?',
      a: 11, r: [3, 3, 2, 2, 0],
      ex: 'Die zehn Zahlen 11 bis 20 teilen sich gegenseitig nicht. Halbiert man jede Zahl, bis sie ungerade ist, gibt es nur 10 Ergebnisse (1, 3 … 19) – bei 11 Zahlen landen zwei beim selben, und die kleinere teilt die größere.' },
    { id: 'l2c-test-positiv', fam: 'basisrate-test', cat: 'Logik', type: 'number',
      q: 'Von 1000 Menschen haben 10 eine Krankheit. Ein Test erkennt jeden Kranken, schlägt aber auch bei jedem zehnten Gesunden an. Bei Ben, einem der 1000, schlägt er an. Wie viel Prozent beträgt seine Chance, krank zu sein (gerundet)?',
      a: 9, r: [2, 2, 3, 2, 0],
      ex: 'Von den 990 Gesunden zeigt der Test bei 99 fälschlich an, dazu kommen die 10 Kranken. Nur 10 der 109 positiv Getesteten sind krank – etwa 9 %.' },
    { id: 'l2c-ziegen', fam: 'ziegenproblem', cat: 'Logik', type: 'number',
      q: 'Hinter einer von 3 Türen steht ein Auto. Du wählst eine Tür. Der Moderator weiß alles, öffnet danach immer eine andere Tür ohne Auto und lässt dich wechseln. Du wechselst immer. Wie viele von 300 Spielen gewinnst du im Schnitt?',
      a: 200, r: [2, 3, 3, 1, 0],
      ex: 'Deine erste Wahl trifft nur in 1 von 3 Fällen. In den anderen 2 von 3 Fällen steht das Auto hinter der einzigen Tür, zu der du wechseln kannst – also 200 von 300.' },
    { id: 'l2c-haendedruck', fam: 'schubfach-haendedruck', cat: 'Logik', type: 'number',
      q: 'Auf einer Feier mit 10 Gästen geben sich manche die Hand – jedes Paar höchstens einmal. Danach nennt jeder, wie vielen anderen er die Hand gegeben hat. Wie viele <b>verschiedene</b> Zahlen können dabei höchstens vorkommen?',
      a: 9, r: [3, 3, 2, 1, 0],
      ex: 'Denkbar wären 0 bis 9, also 10 Werte. Aber 0 und 9 schließen sich aus: Wer 9 Hände schüttelt, hat jedem die Hand gegeben. Es bleiben höchstens 9 – und die sind erreichbar, z. B. mit den Zahlen 1, 2, 3, 4, 5, 5, 6, 7, 8, 9 (nur die 5 kommt doppelt vor).' },
  ]);
})();

// ---- mix2a.js ----
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  const tx = (x, y, t, size = 26) => `<text class="tx" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;
  const zitat = t => `<br><b>„${t}“</b>`;

  // Buchstabenraster: Zeilen als Strings, Leerzeichen = leeres Feld, '?' = Fragezeichen-Feld, '#' = kein Feld
  function letterGrid(rows, c = 52) {
    const o = 8;
    let s = '';
    rows.forEach((row, r) => [...row].forEach((ch, k) => {
      if (ch === '#') return;
      const x = o + k * c, y = o + r * c;
      s += `<rect class="cell" x="${x}" y="${y}" width="${c}" height="${c}"/>`;
      if (ch !== ' ') s += tx(x + c / 2, y + c / 2 + 10, ch, ch === '?' ? 24 : 28);
    }));
    const w = 2 * o + rows[0].length * c, h = 2 * o + rows.length * c;
    return svg(`0 0 ${w} ${h}`, s);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 'm2a-treppensatz', fam: 'm2a-treppensatz', cat: 'Sprache', type: 'choice',
      q: 'In diesem Satz hat jedes Wort genau einen Buchstaben mehr als das Wort davor. Welches Wort gehört in die Lücke?' + zitat('Wo ist Omas ___ Garten?'),
      opts: ['alter', 'großer', 'kleiner', 'schöner'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Wo (2), ist (3), Omas (4), ? (5), Garten (6): Gesucht ist ein 5-Buchstaben-Wort – nur „alter“ passt. „großer“ hat 6, „kleiner“ und „schöner“ haben 7.' },

    // ===== mittel =====
    { id: 'm2a-komma-krank', fam: 'm2a-komma-sinn', cat: 'Sprache', type: 'choice',
      q: 'Wer soll laut diesem Satz krank sein?' + zitat('Lea, sagt Tom, ist krank.'),
      opts: ['Lea', 'Tom', 'Beide', 'Niemand'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Die beiden Kommas schließen „sagt Tom“ als Einschub ein: Tom sagt, dass Lea krank ist. Erst „Lea sagt, Tom ist krank.“ würde bedeuten, dass Tom krank sein soll.' },
    { id: 'm2a-wortquadrat', fam: 'm2a-wortquadrat', cat: 'Sprache', type: 'text',
      q: 'In diesem Wortquadrat stehen waagerecht dieselben Wörter wie senkrecht: Die 1. Zeile ist zugleich die 1. Spalte, die 2. Zeile die 2. Spalte und so weiter. Welches Wort gehört in die Zeile mit den Fragezeichen?',
      svg: letterGrid(['ROSE', 'OBER', 'SEIL', '????']),
      a: 'ERLE', r: [1, 2, 0, 1, 0],
      ex: 'Die 4. Zeile muss genauso beginnen wie die 4. Spalte: E-R-L-… – das einzige passende Wort ist ERLE. Dann heißen alle Zeilen und Spalten ROSE, OBER, SEIL, ERLE.' },
    { id: 'm2a-wortlaengen-zahl', fam: 'm2a-wortlaengen-ziffern', cat: 'Sprache', type: 'number',
      q: 'Schreibe für jedes Wort dieses Satzes der Reihe nach die Anzahl seiner Buchstaben als Ziffer auf. Welche Zahl entsteht?' + zitat('Opa schnarcht sehr laut.'),
      a: 3944, r: [1, 1, 1, 1, 0],
      ex: '„Opa“ hat 3 Buchstaben, „schnarcht“ 9 (s-c-h-n-a-r-c-h-t), „sehr“ 4 und „laut“ 4 – hintereinander geschrieben 3944.' },

    // ===== schwer =====
    { id: 'm2a-roesselsprung', fam: 'springer', cat: 'Sprache', type: 'text',
      q: 'Der Springer beim Schach zieht immer zwei Felder geradeaus und dann eins zur Seite. Springe so von Buchstabe zu Buchstabe, bis du jeden der acht Buchstaben genau einmal besucht hast. Welches Tier liest du?',
      svg: letterGrid(['ANF', 'O M', 'ILG'], 64),
      a: 'FLAMINGO', r: [3, 1, 1, 2, 0],
      ex: 'Die Springerzüge führen im Kreis um die leere Mitte. Beginnt man beim F oben rechts, liest man F → L → A → M → I → N → G → O: FLAMINGO.' },
    { id: 'm2a-alphabet-im-satz', fam: 'm2a-alphabet-im-satz', cat: 'Sprache', type: 'text',
      q: 'Lies den Satz von vorn nach hinten: Suche ein A, dahinter ein B, dahinter ein C und so weiter. Bis zu welchem Buchstaben des Alphabets kommst du höchstens? (Groß oder klein ist egal.)' + zitat('Am Bach campen drei Eulen, fünf graue Hasen jagen kleine Mäuse.'),
      a: 'I', letters: true, r: [3, 1, 1, 2, 0],
      ex: 'A (Am), B und C (Bach), D und E (drei), F (fünf), G (graue), H (Hasen), I (kleine). Das einzige J steht in „jagen“ – und das liegt vor dem I. Also ist beim I Schluss.' },
    { id: 'm2a-unveraenderlich', fam: 'm2a-innen-vertauscht', cat: 'Sprache', type: 'number',
      q: 'Du darfst in jedem Wort die Buchstaben zwischen dem ersten und dem letzten beliebig vertauschen. Bei wie vielen Wörtern dieses Satzes kann sich dadurch gar nichts verändern, egal wie du tauschst?' + zitat('Am Meer lag ein leeres Boot neben dem alten Haus.'),
      a: 6, r: [2, 2, 2, 2, 0],
      ex: 'Unveränderlich sind Wörter mit höchstens einem Buchstaben in der Mitte (Am, lag, ein, dem) und Wörter, deren Mitte aus lauter gleichen Buchstaben besteht (Meer, Boot). Bei „leeres“ lässt sich das R verschieben. Zusammen sind es 6.' },

    // ===== sehr schwer =====
    { id: 'm2a-autogramm-e', fam: 'satz-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Welche Zahl muss – als Wort ausgeschrieben – in die Lücke, damit der Satz stimmt? Gib sie in Ziffern ein. Groß- und Kleinbuchstaben zählen gleich.' + zitat('Wer genau hinsieht, merkt: In diesem Satz steht der Buchstabe E genau ___mal.'),
      a: 13, r: [3, 2, 2, 2, 0],
      ex: 'Ohne das Zahlwort stehen schon 11 E im Satz, die Zahl ist also mindestens elf. „elf“ ergäbe 12 E, „zwölf“ nur 11, „dreizehn“ mit seinen zwei E genau 13. Ab vierzehn bringt kein Zahlwort genug E mit, um mitzuhalten.' },
    { id: 'm2a-vokaltausch-mund', fam: 'm2a-vokaltausch', cat: 'Sprache', type: 'text',
      q: 'Jemand hat in einem Satz jeden Vokal (A, E, I, O, U) nach einer festen Regel durch einen anderen Vokal ersetzt – zwei verschiedene Vokale nie durch denselben. Heraus kam:' + zitat('Doi Ketzi loigt antir dim Tosch.') + '<br>Wie schreibt er nach dieser Regel das Wort MOND?',
      a: 'MUND', r: [3, 2, 2, 2, 0],
      ex: 'Gemeint ist „Die Katze liegt unter dem Tisch.“ – also wird A zu E, E zu I, I zu O und U zu A. Für das O bleibt nur noch das U: E, I, O und A sind schon als Ersatz vergeben, und O selbst darf es nicht bleiben. Aus MOND wird MUND.' },
    { id: 'm2a-kaskade-zebra', fam: 'm2a-ersetzungskaskade', cat: 'Sprache', type: 'text',
      q: 'Ein Programm ersetzt in einem Wort erst alle A durch B, dann alle B durch C, dann alle C durch D und so weiter, zuletzt alle Z durch A. Jeder Schritt arbeitet mit dem Wort, wie es gerade ist. Was wird aus ZEBRA?',
      a: 'AAAAA', r: [2, 3, 3, 1, 0],
      ex: 'Ein Buchstabe, der gerade ersetzt wurde, wird gleich im nächsten Schritt wieder erfasst – so rutscht er bis zum Z hoch. Vor dem letzten Schritt steht ZZZZZ da, und „alle Z durch A“ macht daraus AAAAA.' },
  ]);
})();

// ---- mix2b.js ----
(function () {
  QUIZ_ADD([
    // ===== leicht =====
    { id: 'm2b-aufzug-start', fam: 'aufzug-rueckwaerts', cat: 'Zahlen', type: 'number',
      q: 'Lisa steigt in einen Aufzug. Sie fährt 5 Stockwerke nach oben, dann 8 nach unten und dann 3 nach oben. Jetzt ist sie im 6. Stock. In welchem Stock ist sie eingestiegen?',
      a: 6, r: [1, 0, 0, 1, 0],
      ex: 'Rückwärts gerechnet: 6 − 3 + 8 − 5 = 6. Hoch und runter heben sich genau auf (5 + 3 = 8), sie ist also wieder dort, wo sie eingestiegen ist: im 6. Stock.' },
    { id: 'm2b-tage-aelter', fam: 'tage-aelter-geburtstag', cat: 'Zeit', type: 'choice',
      q: 'Tom ist genau 3 Tage älter als sein Cousin Ole. Ole hat am 2. Juni Geburtstag. An welchem Tag hat Tom Geburtstag?',
      opts: ['30. Mai', '5. Juni', '31. Mai', '1. Juni'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Älter heißt früher geboren. Drei Tage vor dem 2. Juni liegen der 1. Juni, der 31. Mai und der 30. Mai – Tom hat am 30. Mai Geburtstag.' },

    // ===== mittel =====
    { id: 'm2b-ankunft-kette', fam: 'ankunft-zeitkette', cat: 'Zeit', type: 'choice',
      q: 'Ben kommt um 9:10 Uhr an. Anna kommt 15 Minuten vor Ben, Cem 10 Minuten nach Anna und Dora 5 Minuten vor Cem. Wer ist als Zweites da?',
      opts: ['Dora', 'Anna', 'Cem', 'Ben'], a: 0, r: [2, 0, 1, 2, 0],
      ex: 'Anna kommt um 8:55 Uhr, Cem um 9:05 Uhr, Dora um 9:00 Uhr und Ben um 9:10 Uhr. Die Reihenfolge ist Anna, Dora, Cem, Ben – als Zweite ist Dora da.' },
    { id: 'm2b-gepaeck-schnitt', fam: 'durchschnittstempo', cat: 'Zahlen', type: 'number',
      q: 'Bei einer Wanderung tragen die 10 Erwachsenen der Gruppe im Durchschnitt 8 kg Gepäck, die 30 Kinder im Durchschnitt 4 kg. Wie viele Kilogramm Gepäck trägt jede der 40 Personen im Durchschnitt?',
      a: 5, r: [2, 0, 2, 1, 0],
      ex: 'Die Erwachsenen tragen zusammen 80 kg, die Kinder 120 kg – das sind 200 kg für 40 Personen, also 5 kg pro Person. Die Mitte von 8 und 4 (= 6) stimmt nicht, weil es dreimal so viele Kinder wie Erwachsene gibt.' },
    { id: 'm2b-praktikum-arbeitstage', fam: 'arbeitstage-zaehlen', cat: 'Zeit', type: 'choice',
      q: 'Ein Praktikum dauert 12 Arbeitstage. Gearbeitet wird nur montags bis freitags, Feiertage gibt es keine. Der erste Arbeitstag ist ein Mittwoch. Auf welchen Wochentag fällt der letzte?',
      opts: ['Donnerstag', 'Freitag', 'Mittwoch', 'Dienstag'], a: 0, r: [2, 0, 1, 2, 0],
      ex: 'Mittwoch bis Freitag sind 3 Arbeitstage, die ganze nächste Woche bringt 5 dazu – zusammen 8. Die Arbeitstage 9 bis 12 sind Montag bis Donnerstag der dritten Woche.' },

    // ===== schwer =====
    { id: 'm2b-zeitung-boegen', fam: 'bogen-seiten-ineinander', cat: 'Zahlen', type: 'number',
      q: 'Eine Zeitung besteht aus Bögen, die ineinandergelegt und gemeinsam in der Mitte gefaltet sind – so trägt jeder Bogen vier Seiten. Die Seiten 3 und 22 stehen auf demselben Bogen. Wie viele Seiten hat die Zeitung?',
      a: 24, r: [3, 2, 1, 2, 0],
      ex: 'Der äußerste Bogen trägt die Seiten 1, 2 und die beiden letzten, der zweite die Seiten 3, 4 sowie die viertletzte und die drittletzte Seite. 22 ist also die viertletzte (dann 25 Seiten) oder die drittletzte (dann 24 Seiten) – und weil jeder Bogen vier Seiten trägt, muss die Seitenzahl durch 4 teilbar sein: 24 Seiten, Bogen 2 trägt 3, 4, 21 und 22.' },
    { id: 'm2b-gleicher-wochentag', fam: 'gleicher-wochentag-daten', cat: 'Zeit', type: 'number',
      q: 'Der 4. April eines Jahres ist ein Montag. Wie viele der Daten 6. Juni, 8. August, 10. Oktober und 12. Dezember desselben Jahres sind ebenfalls Montage?',
      a: 4, r: [3, 2, 1, 2, 0],
      ex: 'Vom 4.4. zum 6.6., vom 6.6. zum 8.8., vom 8.8. zum 10.10. und vom 10.10. zum 12.12. sind es jeweils genau 63 Tage, also 9 volle Wochen. Alle vier sind Montage.' },
    { id: 'm2b-zeiger-auf-zahl', fam: 'zeiger-beide-auf-zahl', cat: 'Zeit', type: 'number',
      q: 'Die Zeiger einer Uhr laufen gleichmäßig, ohne zu springen. Wie oft an einem ganzen Tag (24 Stunden) zeigen der Stunden- und der Minutenzeiger gleichzeitig genau auf je eine Zahl des Zifferblatts (nicht unbedingt dieselbe)?',
      a: 24, r: [2, 2, 2, 1, 0],
      ex: 'Der Stundenzeiger steht nur zu jeder vollen Stunde genau auf einer Zahl, sonst immer dazwischen. Zur vollen Stunde zeigt der Minutenzeiger auf die 12 – das klappt also genau 24-mal.' },

    // ===== sehr schwer =====
    { id: 'm2b-kein-jahr-null', fam: 'jahrhundertbeginn', cat: 'Zeit', type: 'number',
      q: 'Ein Römer wurde am 1. Mai des Jahres 5 v. Chr. geboren. Er starb an seinem Geburtstag im Jahr 5 n. Chr. Wie viele Jahre alt wurde er?',
      a: 9, r: [2, 2, 3, 1, 1],
      ex: 'Ein Jahr 0 gibt es nicht – auf 1 v. Chr. folgt direkt 1 n. Chr. Von 5 v. Chr. bis 1 v. Chr. sind es 4 Jahre, dann 1 Jahr bis 1 n. Chr. und 4 Jahre bis 5 n. Chr.: zusammen 9.' },
    { id: 'm2b-geburtstag-sprung', fam: 'wochentag-ein-jahr', cat: 'Zeit', type: 'text',
      q: 'Lisa kam 2001 an einem Sonntag zur Welt. Ihr 1., 2., 3. und 4. Geburtstag fielen der Reihe nach auf einen Montag, Dienstag, Mittwoch und Freitag. Auf welchen Wochentag fiel ihr 8. Geburtstag?',
      a: 'MITTWOCH', r: [3, 2, 2, 2, 0],
      ex: 'Pro Jahr rückt der Wochentag um 1 weiter, über einen 29. Februar hinweg um 2. Der Sprung vom 3. zum 4. Geburtstag (über den 29.2.2004) kommt erst vom 7. zum 8. wieder (über den 29.2.2008): Der 5. bis 7. Geburtstag sind Samstag, Sonntag und Montag, der 8. ist ein Mittwoch.' },
    { id: 'm2b-kilometer-ohne-vier', fam: 'zaehler-ueberspringt-ziffer', cat: 'Zahlen', type: 'number',
      q: 'Ein defekter Kilometerzähler überspringt jeden Stand, in dem die Ziffer 4 vorkommt: Auf 3 folgt 5, auf 39 folgt 50, auf 399 folgt 500. Er stand auf 0 und zeigt jetzt 1000. Wie viele Kilometer ist das Auto wirklich gefahren?',
      a: 729, r: [3, 2, 2, 2, 0],
      ex: 'Jede der drei Stellen kann nur 9 Ziffern zeigen, von 000 bis 999 gibt es also nur 9 × 9 × 9 = 729 Stände, die 0 eingeschlossen. Nach 728 Kilometern steht er auf 999, beim 729. Kilometer springt er auf 1000.' },
  ]);
})();

// ---- mix2c.js ----
// Paket mix2c (Kategorien „Logik“ und „Bilder“): Ausschlusslogik, Zuordnung und einfache Bildlogik
// mit neuen Ideen – Steckbrief-Ausschluss, Rohrnetz, Teile-Puzzle, Tabelle zurückrechnen, Zahlenschloss,
// Brücken sperren, Minensuche, Schlüssel probieren, Lichter aus, Katze in Kisten, Mützenreihe.
(function () {
  const { svg, eq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', DARK = '#1a1240', TILE = '#161b48', GREY = '#5a5f8f';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 16, fill = WHITE) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fill}" font-family="sans-serif">${t}</text>`;
  const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const starPts = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.45 : r;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
  // Zeichen: star | circle | tri | sq
  function sym(kind, cx, cy, r, fill) {
    if (kind === 'star') return `<polygon points="${pts(starPts(cx, cy + r * 0.06, r * 1.05))}" fill="${fill}"/>`;
    if (kind === 'circle') return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.82)}" fill="${fill}"/>`;
    if (kind === 'tri') return `<polygon points="${pts(ngon(cx, cy + r * 0.18, r * 1.02, 3))}" fill="${fill}"/>`;
    if (kind === 'sq') return `<rect x="${f1(cx - r * 0.74)}" y="${f1(cy - r * 0.74)}" width="${f1(r * 1.48)}" height="${f1(r * 1.48)}" fill="${fill}"/>`;
    return '';
  }

  // ---------- Grafiken ----------

  // L: elf Figuren, fünf Form-Farb-Paare und ein Einzelstück (türkiser Stern)
  function svgPaare() {
    const P = [[40, 40], [110, 35], [180, 45], [245, 38], [70, 105], [145, 100], [215, 108], [35, 170], [105, 165], [175, 170], [245, 165]];
    const F = [['star', GOLD], ['circle', PINK], ['tri', CYAN], ['circle', GOLD], ['tri', PINK], ['star', GOLD],
      ['circle', PINK], ['circle', GOLD], ['star', CYAN], ['tri', PINK], ['tri', CYAN]];
    return svg('0 0 280 205', P.map(([x, y], i) => sym(F[i][0], x, y, 24, F[i][1])).join(''));
  }

  // L: sechs Figuren A–F (groß/klein, Form, Farbe)
  function svgFiguren() {
    const F = [['circle', PINK, 1], ['tri', CYAN, 0], ['sq', GOLD, 1], ['sq', PINK, 0], ['tri', CYAN, 1], ['circle', GOLD, 0]];
    let s = '';
    F.forEach(([k, col, big], i) => {
      const cx = 50 + (i % 3) * 90, cy = 48 + Math.floor(i / 3) * 100;
      s += sym(k, cx, cy, big ? 34 : 16, col) + tx(cx, cy + 50, 'ABCDEF'[i], 17);
    });
    return svg('0 0 280 205', s);
  }

  // L: Rohrnetz mit Ventilen; offen = türkiser Ring, zu = pink mit Kreuz
  function svgVentile() {
    const pipe = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#aab2e6" stroke-width="7" stroke-linecap="round"/>`;
    const open = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="${TILE}" stroke="${CYAN}" stroke-width="4"/>`;
    const shut = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${PINK}"/>` +
      `<path d="M ${x - 5} ${y - 5} L ${x + 5} ${y + 5} M ${x + 5} ${y - 5} L ${x - 5} ${y + 5}" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`;
    const bucket = (x, L) => `<polygon points="${pts([[x - 22, 168], [x + 22, 168], [x + 17, 202], [x - 17, 202]])}" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>` + tx(x, 194, L, 17);
    let s = '';
    s += pipe(140, 14, 140, 40) + pipe(90, 40, 240, 40) + pipe(90, 40, 90, 100) + pipe(40, 100, 140, 100) +
      pipe(40, 100, 40, 160) + pipe(140, 100, 140, 160) + pipe(240, 40, 240, 160);
    s += `<polygon points="130,2 150,2 140,14" fill="${CYAN}"/>`;
    s += open(90, 70) + shut(40, 132) + open(140, 132) + shut(240, 75) + open(240, 132);
    s += bucket(40, 'A') + bucket(140, 'B') + bucket(240, 'C');
    return svg('0 0 280 206', s);
  }

  // M: Zielquadrat 3 × 3 und vier Teile A–D (A = Ecke, B = T, C = U, D = L)
  function svgTeile() {
    const u = 16;
    const piece = (ox, oy, cells) => cells.map(([r, c]) => `<rect x="${ox + c * u}" y="${oy + r * u}" width="${u}" height="${u}" fill="${CYAN}" stroke="${DARK}" stroke-width="2"/>`).join('');
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${113 + c * 18}" y="${6 + r * 18}" width="18" height="18" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="4 3"/>`;
    const P = [
      [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
      [[0, 1], [1, 0], [1, 1], [1, 2]],
      [[0, 0], [0, 1], [1, 0], [2, 0], [2, 1]],
      [[0, 0], [1, 0], [2, 0], [2, 1]],
    ];
    P.forEach((cells, i) => {
      const x = 10 + i * 68;
      s += `<rect x="${x}" y="78" width="62" height="62" rx="8" fill="${TILE}" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>`;
      const h = Math.max(...cells.map(c => c[0])) + 1, w = Math.max(...cells.map(c => c[1])) + 1;
      s += piece(x + 31 - w * u / 2, 109 - h * u / 2, cells) + tx(x + 31, 162, 'ABCD'[i], 17);
    });
    return svg('0 0 282 170', s);
  }

  // S: Inseln und Brücken; kleinster Schnitt = 2 (oben links und unten rechts)
  function svgBruecken() {
    const N = { A: [18, 100], T1: [78, 35], M1: [78, 100], L1: [78, 165], T2: [140, 35], M2: [140, 100], L2: [140, 165], T3: [202, 35], M3: [202, 100], L3: [202, 165], B: [262, 100] };
    const E = [['A', 'T1'], ['A', 'M1'], ['A', 'L1'], ['T1', 'M1'], ['M1', 'M2'], ['M1', 'L1'], ['L1', 'L2'], ['M2', 'L2'], ['T1', 'T2'], ['L2', 'L3'],
      ['T2', 'T3'], ['T3', 'B'], ['M3', 'B'], ['L3', 'B'], ['T3', 'M3'], ['M3', 'L3'], ['T2', 'M3']];
    let s = E.map(([a, b]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`).join('');
    for (const [k, [x, y]] of Object.entries(N)) {
      if (k === 'A' || k === 'B') s += `<circle cx="${x}" cy="${y}" r="15" fill="${GOLD}"/>` + tx(x, y + 6, k, 17, DARK);
      else s += `<circle cx="${x}" cy="${y}" r="13" fill="#145f6e" stroke="${CYAN}" stroke-width="3"/>`;
    }
    return svg('0 0 280 200', s);
  }

  // S: Minensuche 4 × 4 – null = graues Feld, Zahl = aufgedecktes Feld
  function svgMinen() {
    const B = [[null, null, 1, null], [2, 3, null, 1], [1, null, 2, null], [null, 1, 1, null]];
    const c = 46, o = 8;
    let s = '';
    B.forEach((row, r) => row.forEach((v, k) => {
      const x = o + k * c, y = o + r * c;
      if (v === null) s += `<rect x="${x + 1}" y="${y + 1}" width="${c - 2}" height="${c - 2}" rx="5" fill="${GREY}" stroke="#8d92c4" stroke-width="2"/>`;
      else s += `<rect x="${x + 1}" y="${y + 1}" width="${c - 2}" height="${c - 2}" rx="5" fill="${TILE}" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>` + tx(x + c / 2, y + c / 2 + 8, v, 24, GOLD);
    }));
    return svg('0 0 200 200', s);
  }

  // SS: 3 × 3-Lichterfeld, nur die Mitte leuchtet
  function svgLichter() {
    const c = 54, o = 9;
    let s = '';
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) {
      const on = r === 1 && k === 1, x = o + k * c, y = o + r * c;
      s += `<rect x="${x + 3}" y="${y + 3}" width="${c - 6}" height="${c - 6}" rx="8" fill="${on ? GOLD : TILE}" stroke="${on ? '#fff1b8' : 'rgba(255,255,255,.35)'}" stroke-width="2"/>`;
    }
    return svg('0 0 180 180', s);
  }

  // SS: fünf Kisten in einer Reihe
  function svgKisten() {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const x = 8 + i * 54;
      s += `<rect x="${x}" y="14" width="46" height="40" rx="4" fill="#7a5230" stroke="#d6a56b" stroke-width="2.5"/>` +
        `<line x1="${x}" y1="26" x2="${x + 46}" y2="26" stroke="#d6a56b" stroke-width="2"/>` + tx(x + 23, 47, i + 1, 17);
    }
    return svg('0 0 280 66', s);
  }

  QUIZ_ADD([
    // ---------- leicht ----------
    { id: 'm2c-ohne-partner', fam: 'paar-ohne-partner', cat: 'Bilder', type: 'choice',
      q: 'Fast jede Figur gibt es im Bild genau zweimal – gleiche Form, gleiche Farbe. Nur eine hat keinen Partner. Welche?',
      svg: svgPaare(),
      opts: ['Der türkise Stern', 'Der gelbe Stern', 'Das türkise Dreieck', 'Der pinke Kreis'], a: 0, r: [1, 0, 0, 1, 0],
      ex: 'Gelber Stern, pinker Kreis, gelber Kreis, pinkes und türkises Dreieck kommen je zweimal vor. Nur der türkise Stern ist allein.' },
    { id: 'm2c-steckbrief', fam: 'figur-steckbrief', cat: 'Bilder', type: 'text',
      q: 'Gesucht ist eine Figur aus dem Bild: Sie ist nicht gelb, sie hat Ecken, und sie ist groß. Welcher Buchstabe gehört zu ihr?',
      svg: svgFiguren(),
      a: 'E', letters: true, r: [2, 0, 0, 1, 0],
      ex: 'Nicht gelb sind A, B, D und E. Ecken haben davon nur B, D und E – und groß ist unter ihnen nur das türkise Dreieck E.' },
    { id: 'm2c-ventile', fam: 'becher-roehren', cat: 'Bilder', type: 'choice',
      q: 'Oben läuft Wasser hinein. Ein türkises Ventil ist offen, ein pinkes mit Kreuz zu. In welche Eimer fließt Wasser?',
      svg: svgVentile(),
      opts: ['Nur in B', 'Nur in C', 'In B und C', 'In A und B'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Rechts ist gleich oben zu – das offene Ventil darunter hilft C nicht. Links ist die Abzweigung nach A gesperrt, also erreicht das Wasser nur Eimer B.' },

    // ---------- mittel ----------
    { id: 'm2c-zwei-teile', fam: 'puzzleteil', cat: 'Bilder', type: 'choice',
      q: 'Welche zwei Teile ergeben zusammen genau das Quadrat oben? Die Teile dürfen gedreht werden.',
      svg: svgTeile(),
      opts: ['B und C', 'A und B', 'A und D', 'C und D'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'In die Lücke des U-Teils C passt nach einer Vierteldrehung exakt das T-Teil B. Neben A bleibt ein 2×2-Block frei (nicht B/D), neben C passt D nicht.' },
    { id: 'm2c-tabelle', fam: 'tabelle-rueckrechnen', cat: 'Logik', type: 'choice',
      q: 'Drei Mannschaften spielen jede einmal gegen jede. Ein Sieg bringt 3 Punkte, ein Unentschieden beiden je 1, eine Niederlage nichts. Am Ende hat A 4 Punkte, B 2 und C 1. Wie endete das Spiel B gegen C?',
      opts: ['Unentschieden', 'B hat gewonnen', 'C hat gewonnen', 'Kann man nicht wissen'], a: 0, r: [1, 1, 2, 0, 0],
      ex: 'Mit zwei Spielen kommt B nur durch zwei Unentschieden auf genau 2 Punkte – ein Sieg allein brächte schon 3. Also endete auch B gegen C unentschieden.' },

    // ---------- schwer ----------
    { id: 'm2c-bruecken', fam: 'bruecken-sperren', cat: 'Bilder', type: 'number',
      q: 'Die Linien sind Brücken zwischen Inseln. Wie viele Brücken musst du mindestens sperren, damit man von A aus nicht mehr nach B kommt?',
      svg: svgBruecken(),
      a: 2, r: [2, 1, 2, 1, 0],
      ex: 'Sperre in der oberen Reihe die Brücke zwischen linker und mittlerer Insel und in der unteren Reihe die zwischen mittlerer und rechter Insel (A und B zählen nicht mit): Von der Insel in der Bildmitte führt keine Brücke nach rechts, also ist A abgeschnitten. Eine Sperre reicht nicht, weil oben und unten zwei getrennte Wege von A nach B führen.' },
    { id: 'm2c-minen', fam: 'minensuche', cat: 'Bilder', type: 'number',
      q: 'Unter einigen grauen Feldern liegt eine Mine. Jede Zahl gibt an, wie viele Minen in den bis zu acht Nachbarfeldern liegen – schräg zählt mit. Wie viele Minen liegen unter den grauen Feldern insgesamt?',
      svg: svgMinen(),
      a: 3, r: [3, 1, 1, 2, 0],
      ex: 'Die 3 grenzt an dieselben grauen Felder wie die 2 links von ihr und zusätzlich an das Feld rechts daneben – dort liegt also eine Mine. Damit ist die 1 oben schon voll, die grauen Felder links und rechts neben ihr sind frei. Der 2 links bleiben nur die Ecke links oben und das Feld unter der 3 – beides Minen. Alle übrigen Zahlen sind damit schon erfüllt, also sind die anderen grauen Felder frei: 3 Minen.' },

    // ---------- sehr schwer ----------
    { id: 'm2c-lichter-aus', fam: 'lichter-aus', cat: 'Bilder', type: 'number',
      q: 'Tippst du auf ein Feld, wechseln dieses Feld und seine direkten Nachbarn (oben, unten, links, rechts) zwischen an und aus. Nur die Mitte leuchtet. Wie oft musst du mindestens tippen, bis alle neun Felder aus sind?',
      svg: svgLichter(),
      a: 5, r: [3, 2, 2, 2, 0],
      ex: 'Tippe auf die Mitte und die vier Randmitten: Die Mitte wechselt fünfmal und ist dann aus, jedes andere Feld wechselt genau zweimal und bleibt aus. Die Reihenfolge ist egal, und zweimal auf dasselbe Feld tippen hebt sich auf. Weniger geht nicht: Jede Randmitte muss gerade oft wechseln, also tippst du gerade viele Randmitten, und die Mitte musst du selbst tippen. Damit ist auch jede Ecke festgelegt, und mit null oder zwei getippten Randmitten bleibt eine Randmitte an – es braucht alle vier.' },
    { id: 'm2c-katze', fam: 'katze-in-kisten', cat: 'Logik', type: 'number',
      q: 'Eine Katze schläft in einer von fünf Kisten, die in einer Reihe stehen. Jede Nacht zieht sie in eine direkt benachbarte Kiste um. Jeden Morgen darfst du in genau eine Kiste schauen. Wie viele Morgen brauchst du mindestens, um sie sicher zu finden?',
      svg: svgKisten(),
      a: 6, r: [3, 3, 1, 2, 0],
      ex: 'Die Katze wechselt jede Nacht zwischen gerader und ungerader Kistennummer. Schau in 2, 3, 4 und noch einmal in 2, 3, 4: Startete sie auf einer geraden Nummer, steht sie in der ersten Runde bei jedem Blick auf derselben Sorte Nummer wie deine Kiste und kann nicht an dir vorbei; sonst gilt das für die zweite Runde. Weniger geht nicht: Jeder Blick erwischt nur eine der beiden Startsorten (gerade oder ungerade Startnummer), und jede braucht drei Blicke, denn nach dem ersten Fehlblick für eine Startsorte kann die Katze beim nächsten Blick für diese noch in mindestens zwei Kisten sein.' },
    { id: 'm2c-muetzen', fam: 'stirnklecks-schweigen', cat: 'Logik', type: 'text',
      q: 'Drei kluge, ehrliche Kinder stehen hintereinander; jedes sieht nur die Mützen vor sich. Alle wissen: Die drei Mützen stammen aus 3 roten und 2 blauen. Das hinterste sagt: „Ich kenne meine Farbe nicht.“ Dann das mittlere: „Ich auch nicht.“ Welche Farbe hat die vorderste Mütze?',
      a: 'ROT', accept: ['ROTE'], r: [3, 3, 1, 2, 0],
      ex: 'Wären beide vorderen Mützen blau, wüsste das hinterste Kind, dass seine rot ist – also ist höchstens eine blau. Wäre die vorderste blau, wüsste das mittlere Kind daher sofort, dass seine rot ist; weil es das nicht weiß, ist die vorderste rot.' },
  ]);
})();

// ---- show1bl.js ----
// Paket show1bl (Präfix h1b-): Abend-Show, Akt 1 (Quote 80–60 %) – leichte Bild- und Logikfragen mit Dreh.
// Bilder: klare kleine Grafiken ohne Abzählen. Logik: Alltagslogik und wörtlich nehmen.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240',
    SOFT = '#b9bde8', PAPER = '#f8f7ff', NIGHT = '#0a0d24';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const txDark = (x, y, t, size = 16, extra = '') => `<text class="tx inv" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${DARK}"${extra ? ' ' + extra : ''}>${t}</text>`;
  const L = 'ABCD';

  // ---------- Grafiken ----------

  // Glastür: Das Schild klebt auf der anderen Seite – die Schrift ist spiegelverkehrt.
  function svgGlastuer() {
    let s = `<rect x="30" y="10" width="180" height="150" rx="6" fill="rgba(34,211,238,.10)" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<line x1="52" y1="46" x2="84" y2="22" stroke="${WHITE}" stroke-width="2" opacity=".45"/><line x1="52" y1="62" x2="104" y2="22" stroke="${WHITE}" stroke-width="2" opacity=".45"/>`;
    s += `<rect x="186" y="62" width="9" height="56" rx="4.5" fill="${GOLD}"/>`;
    s += `<rect x="48" y="78" width="124" height="40" rx="6" fill="${PAPER}" stroke="#c7c3f5" stroke-width="2"/>`;
    s += `<g transform="translate(220,0) scale(-1,1)">${txDark(110, 106, 'DRÜCKEN', 23)}</g>`;
    return svg('0 0 240 170', s);
  }

  // Vier gleiche Kerzen, verschieden weit heruntergebrannt (B ist am längsten geblieben).
  const KERZEN = [62, 100, 34, 80];
  function svgKerzen() {
    let s = `<line x1="14" y1="138" x2="266" y2="138" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>`;
    KERZEN.forEach((h, i) => {
      const cx = 46 + i * 63, top = 128 - h;
      s += `<rect x="${cx - 21}" y="128" width="42" height="9" rx="3" fill="${VIOLET}"/>`;
      s += `<rect x="${cx - 12}" y="${top}" width="24" height="${h}" rx="4" fill="#fff4dc"/>`;
      s += `<line x1="${cx}" y1="${top}" x2="${cx}" y2="${top - 8}" stroke="${SOFT}" stroke-width="2.5" stroke-linecap="round"/>`;
      s += tx(cx, 162, L[i], 18);
    });
    return svg('0 0 280 172', s);
  }

  // Die Ziffer 8 aus zwei gleich großen Ringen, Schnittlinie genau durch die Berührstelle.
  const ACHT = { cx: 100, r: 36, oben: 62, unten: 134 };
  function svgAcht() {
    const schnitt = (ACHT.oben + ACHT.unten) / 2;
    let s = `<circle cx="${ACHT.cx}" cy="${ACHT.oben}" r="${ACHT.r}" fill="none" stroke="${WHITE}" stroke-width="13"/>`;
    s += `<circle cx="${ACHT.cx}" cy="${ACHT.unten}" r="${ACHT.r}" fill="none" stroke="${WHITE}" stroke-width="13"/>`;
    s += `<line x1="14" y1="${schnitt}" x2="186" y2="${schnitt}" stroke="${GOLD}" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round"/>`;
    return svg('0 0 200 196', s);
  }

  // Balkenwaage mit hängenden Schalen (Drehpunkt über dem Schwerpunkt, Zeiger nach unten):
  // Sie pendelt sich schräg ein, die schwerere Seite sinkt. Links unten hängt die kleine Kiste.
  const WAAGE = { mitte: [140, 40], arm: 90, neigung: 10, schnur: 100, schale: 40, zeiger: 42, boden: 186,
    links: { kiste: 20 }, rechts: { kiste: 40 } };
  function svgWaage() {
    const [mx, my] = WAAGE.mitte, w = WAAGE.neigung * Math.PI / 180;
    const dx = WAAGE.arm * Math.cos(w), dy = WAAGE.arm * Math.sin(w);
    const enden = [[mx - dx, my + dy, WAAGE.links.kiste, PINK], [mx + dx, my - dy, WAAGE.rechts.kiste, CYAN]];
    let s = `<line x1="20" y1="${WAAGE.boden}" x2="260" y2="${WAAGE.boden}" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<polygon points="${pts([[mx - 26, WAAGE.boden], [mx + 26, WAAGE.boden], [mx, WAAGE.boden - 14]])}" fill="${VIOLET}"/>`;
    s += `<line x1="${mx}" y1="${WAAGE.boden - 10}" x2="${mx}" y2="${my}" stroke="${VIOLET}" stroke-width="7" stroke-linecap="round"/>`;
    enden.forEach(([x, y, k, col]) => {
      const py = y + WAAGE.schnur, h = WAAGE.schale;
      s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - h)}" y2="${f1(py)}" stroke="${SOFT}" stroke-width="2"/>`;
      s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + h)}" y2="${f1(py)}" stroke="${SOFT}" stroke-width="2"/>`;
      s += `<rect x="${f1(x - k / 2)}" y="${f1(py - 2 - k)}" width="${k}" height="${k}" rx="3" fill="${col}"/>`;
      s += `<path d="M${f1(x - h - 4)},${f1(py)} Q${f1(x)},${f1(py + 16)} ${f1(x + h + 4)},${f1(py)} Z" fill="${WHITE}"/>`;
    });
    const zx = mx + WAAGE.zeiger * Math.sin(w), zy = my + WAAGE.zeiger * Math.cos(w);
    s += `<line x1="${mx}" y1="${my}" x2="${f1(zx)}" y2="${f1(zy)}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<line x1="${f1(mx - dx)}" y1="${f1(my + dy)}" x2="${f1(mx + dx)}" y2="${f1(my - dy)}" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>`;
    s += `<circle cx="${mx}" cy="${my}" r="6" fill="${GOLD}"/>`;
    return svg('0 0 280 196', s);
  }

  // Dominoreihe mit großer Lücke: drei Steine links, drei rechts.
  const DOMINO = { boden: 120, breit: 12, hoch: 50, x: [44, 74, 104, 206, 236, 266] };
  function svgDomino() {
    let s = `<line x1="10" y1="${DOMINO.boden}" x2="290" y2="${DOMINO.boden}" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>`;
    DOMINO.x.forEach((x) => { s += `<rect x="${x}" y="${DOMINO.boden - DOMINO.hoch - 1.5}" width="${DOMINO.breit}" height="${DOMINO.hoch}" rx="2" fill="${CYAN}"/>`; });
    s += `<line x1="8" y1="82" x2="32" y2="82" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/><polygon points="${pts([[40, 82], [29, 74], [29, 90]])}" fill="${GOLD}"/>`;
    return svg('0 46 300 92', s);
  }

  // Lineal 0–10 cm, der Stift liegt von 2 bis 7.
  const LINEAL = { x0: 30, cm: 24, von: 2, bis: 7 };
  const xCm = (c) => LINEAL.x0 + c * LINEAL.cm;
  function svgLineal() {
    const a = xCm(LINEAL.von), b = xCm(LINEAL.bis);
    let s = `<rect x="16" y="70" width="268" height="44" rx="4" fill="${PAPER}" stroke="#c7c3f5" stroke-width="2"/>`;
    for (let c = 0; c <= 10; c++) {
      s += `<line x1="${xCm(c)}" y1="70" x2="${xCm(c)}" y2="86" stroke="${DARK}" stroke-width="2"/>`;
      if (c < 10) s += `<line x1="${xCm(c + 0.5)}" y1="70" x2="${xCm(c + 0.5)}" y2="79" stroke="${DARK}" stroke-width="1.2"/>`;
      s += txDark(xCm(c), 105, c, 14);
    }
    s += `<line x1="${a}" y1="52" x2="${a}" y2="70" stroke="${WHITE}" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="${b}" y1="52" x2="${b}" y2="70" stroke="${WHITE}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    s += `<rect x="${a}" y="30" width="14" height="20" rx="3" fill="${PINK}"/>`;
    s += `<rect x="${a + 12}" y="30" width="${b - a - 34}" height="20" fill="${GOLD}"/>`;
    s += `<polygon points="${pts([[b - 22, 30], [b, 40], [b - 22, 50]])}" fill="#fff4dc"/>`;
    s += `<polygon points="${pts([[b - 7, 36.8], [b, 40], [b - 7, 43.2]])}" fill="${DARK}"/>`;
    return svg('0 0 300 124', s);
  }

  // Fahne am Mast: Sie weht nach Osten (rechts).
  function svgFahne() {
    let s = `<line x1="14" y1="136" x2="266" y2="136" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<line x1="118" y1="136" x2="118" y2="26" stroke="${SOFT}" stroke-width="5" stroke-linecap="round"/><circle cx="118" cy="22" r="6" fill="${GOLD}"/>`;
    s += `<path d="M 120 32 C 148 20 172 46 206 34 L 206 72 C 172 84 148 58 120 70 Z" fill="${PINK}"/>`;
    s += tx(50, 160, '← WEST', 15) + tx(230, 160, 'OST →', 15);
    return svg('0 0 280 170', s);
  }

  // Wegweiser: zwei Arme in entgegengesetzte Richtungen.
  const WEGWEISER = { links: ['Bahnhof', 3], rechts: ['Markt', 4] };
  function svgWegweiser() {
    let s = `<line x1="16" y1="160" x2="304" y2="160" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<line x1="160" y1="160" x2="160" y2="16" stroke="${SOFT}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<polygon points="${pts([[166, 24], [40, 24], [18, 44], [40, 64], [166, 64]])}" fill="${PAPER}" stroke="#c7c3f5" stroke-width="2"/>`;
    s += txDark(98, 50, `${WEGWEISER.links[0]} ${WEGWEISER.links[1]} km`, 16);
    s += `<polygon points="${pts([[154, 78], [280, 78], [302, 98], [280, 118], [154, 118]])}" fill="${PAPER}" stroke="#c7c3f5" stroke-width="2"/>`;
    s += txDark(220, 104, `${WEGWEISER.rechts[0]} ${WEGWEISER.rechts[1]} km`, 16);
    return svg('0 0 320 172', s);
  }

  // Tankanzeige: Halbkreis von „leer“ (links) bis „voll“ (rechts), der Zeiger steht auf ¼.
  const TANK = { stand: 0.25, liter: 40 };
  function svgTank() {
    const cx = 140, cy = 138, r = 84;
    const pos = (anteil, rad) => { const a = Math.PI * (1 - anteil); return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)]; };
    let s = `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="rgba(255,255,255,.05)" stroke="${SOFT}" stroke-width="4"/>`;
    [[0, 'leer'], [0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, 'voll']].forEach(([t, name]) => {
      const rand = t === 0 || t === 1, [x1, y1] = pos(t, r - 14), [x2, y2] = pos(t, r), [lx, ly] = pos(t, r + 20);
      s += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>`;
      s += rand ? tx(t === 0 ? cx - r : cx + r, cy + 24, name, 16) : tx(lx, ly + 7, name, 20);
    });
    const [nx, ny] = pos(TANK.stand, r - 24);
    s += `<line x1="${cx}" y1="${cy}" x2="${f1(nx)}" y2="${f1(ny)}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="${GOLD}"/>`;
    return svg('0 0 280 172', s);
  }

  // Wasserwaage in Nahaufnahme: Die Luftblase sitzt rechts von der Mitte.
  function svgWasserwaage() {
    let s = `<rect x="16" y="34" width="248" height="44" rx="6" fill="${GOLD}"/>`;
    s += `<rect x="16" y="34" width="20" height="44" rx="6" fill="${VIOLET}"/><rect x="244" y="34" width="20" height="44" rx="6" fill="${VIOLET}"/>`;
    s += `<rect x="92" y="42" width="96" height="28" rx="14" fill="#d9f99d" stroke="${DARK}" stroke-width="2.5"/>`;
    s += `<line x1="126" y1="43" x2="126" y2="69" stroke="${DARK}" stroke-width="2.5"/><line x1="154" y1="43" x2="154" y2="69" stroke="${DARK}" stroke-width="2.5"/>`;
    s += `<ellipse cx="166" cy="56" rx="12" ry="9" fill="${PAPER}" stroke="${DARK}" stroke-width="2"/>`;
    s += tx(40, 104, 'links', 15) + tx(240, 104, 'rechts', 15);
    return svg('0 0 280 114', s);
  }

  // Kreisverkehr von oben: ein Auto unten auf der Kreisfahrbahn, ohne erkennbare Front.
  const KREISEL = { cx: 120, cy: 100, aussen: 78, innen: 40, auto: [120, 159] };
  function svgKreisel() {
    const { cx, cy, aussen, innen, auto } = KREISEL, ROAD = '#3b3a63';
    let s = `<rect x="${cx - 19}" y="0" width="38" height="200" fill="${ROAD}"/><rect x="0" y="${cy - 19}" width="240" height="38" fill="${ROAD}"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${aussen}" fill="${ROAD}"/><circle cx="${cx}" cy="${cy}" r="${innen}" fill="#34d399"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${(aussen + innen) / 2}" fill="none" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="6 7" opacity=".5"/>`;
    s += `<rect x="${auto[0] - 15}" y="${auto[1] - 9}" width="30" height="18" rx="5" fill="${PINK}" stroke="${WHITE}" stroke-width="2"/>`;
    return svg('0 0 240 200', s);
  }

  // Aufzug-Ruftafel: Anzeige „5“, darunter die beiden Rufknöpfe.
  function svgAufzug() {
    let s = `<rect x="72" y="8" width="96" height="156" rx="12" fill="#2a2460" stroke="${VIOLET}" stroke-width="3"/>`;
    s += `<rect x="94" y="20" width="52" height="40" rx="6" fill="${NIGHT}" stroke="${SOFT}" stroke-width="2"/>`;
    s += `<text x="120" y="50" text-anchor="middle" font-size="28" font-weight="800" fill="${GOLD}" font-family="monospace">5</text>`;
    s += `<circle cx="120" cy="92" r="21" fill="${PAPER}" stroke="${CYAN}" stroke-width="3"/><polygon points="${pts([[120, 79], [132, 100], [108, 100]])}" fill="${DARK}"/>`;
    s += `<circle cx="120" cy="138" r="21" fill="${PAPER}" stroke="${CYAN}" stroke-width="3"/><polygon points="${pts([[120, 151], [132, 130], [108, 130]])}" fill="${DARK}"/>`;
    return svg('0 0 240 172', s);
  }

  // Für Prüfskripte (Koordinaten gegen die Lösungen rechnen).
  (typeof window !== 'undefined' ? window : globalThis).H1B_GEOM = { KERZEN, ACHT, WAAGE, DOMINO, LINEAL, xCm, WEGWEISER, TANK, KREISEL };

  QUIZ_ADD([
    // ===================== Bilder =====================
    { id: 'h1b-glastuer', fam: 'glastuer-spiegelschrift', cat: 'Bilder', type: 'choice',
      q: 'Du siehst dieses Schild durch die Scheibe einer Glastür. Was musst du tun, um die Tür zu öffnen?', svg: svgGlastuer(),
      opts: ['Ziehen', 'Drücken', 'Zur Seite schieben'], a: 0, falle: 'Drücken', r: [1, 1, 1, 0, 0],
      ex: 'Die Schrift ist spiegelverkehrt, das Schild klebt also auf der anderen Seite. Von dort drückt man – von deiner Seite musst du ziehen.' },
    { id: 'h1b-kerzen-zuerst', fam: 'was-bleibt-uebrig', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Vier gleiche Kerzen wurden zur selben Zeit angezündet und nacheinander ausgepustet. Welche zuerst?', svg: svgKerzen(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'C', r: [1, 1, 1, 0, 0],
      ex: 'Die zuerst ausgepustete Kerze hat am kürzesten gebrannt, von ihr ist am meisten übrig: Kerze B. Die kurze Kerze C brannte am längsten.' },
    { id: 'h1b-acht-halbieren', fam: 'acht-durchschneiden', cat: 'Bilder', type: 'choice',
      q: 'Die 8 wird an der gestrichelten Linie durchgeschnitten. Welche Ziffer zeigt jede der beiden Hälften?', svg: svgAcht(),
      opts: ['0', '4', '3', '6'], a: 0, falle: '4', r: [0, 1, 1, 0, 0],
      ex: 'Hier wird nicht gerechnet, sondern geschnitten: Die 8 besteht aus zwei Ringen. Jede Hälfte ist ein Ring, also eine 0 – keine 4.' },
    { id: 'h1b-waage-kisten', fam: 'waage-klein-schwerer', cat: 'Bilder', type: 'choice',
      q: 'Die Balkenwaage ist zur Ruhe gekommen. Welche Kiste ist schwerer?', svg: svgWaage(),
      opts: ['Die kleine Kiste', 'Die große Kiste', 'Beide sind gleich schwer'], a: 0, falle: 'Die große Kiste', r: [0, 1, 1, 0, 0],
      ex: 'Die schwerere Seite sinkt nach unten – und unten hängt die kleine Kiste. Wären beide gleich schwer, hinge der Balken waagerecht. Die Größe sagt nichts über das Gewicht.' },
    { id: 'h1b-domino-luecke', fam: 'domino-luecke', cat: 'Bilder', type: 'choice',
      q: 'Der linke Dominostein wird nach rechts umgestoßen. Fällt dadurch auch der Stein ganz rechts um?', svg: svgDomino(),
      opts: ['Nein', 'Ja'], a: 0, falle: 'Ja', r: [1, 1, 1, 0, 0],
      ex: 'Die Lücke in der Mitte ist viel breiter, als ein Stein hoch ist. Der dritte Stein fällt ins Leere, die rechten drei bleiben stehen.' },
    { id: 'h1b-lineal', fam: 'lineal-nicht-bei-null', cat: 'Bilder', type: 'number',
      q: 'Das Lineal ist verrutscht. Wie viele Zentimeter ist der Stift lang?', svg: svgLineal(),
      a: 5, falle: '7', r: [1, 0, 1, 1, 0],
      ex: 'Der Stift beginnt bei 2 und endet bei 7: 7 − 2 = 5 cm. Die 7 an der Spitze gilt nur, wenn das Ende bei 0 anliegt.' },
    { id: 'h1b-windfahne', fam: 'fahne-windrichtung', cat: 'Bilder', type: 'choice',
      q: 'Die Fahne flattert im Wind. Aus welcher Himmelsrichtung kommt der Wind?', svg: svgFahne(),
      opts: ['Aus Westen', 'Aus Osten', 'Aus Norden', 'Aus Süden'], a: 0, falle: 'Aus Osten', r: [1, 0, 2, 0, 0],
      ex: 'Die Fahne zeigt nach Osten, dorthin bläst der Wind sie. Er kommt also aus der Gegenrichtung: aus Westen.' },
    { id: 'h1b-wegweiser', fam: 'wegweiser-gegenrichtung', cat: 'Bilder', type: 'number',
      q: 'Du stehst an einer geraden Straße vor diesem Wegweiser. Wie viele Kilometer sind es vom Bahnhof zum Markt?', svg: svgWegweiser(),
      a: 7, falle: '1', r: [1, 0, 1, 1, 0],
      ex: 'Bahnhof und Markt liegen in entgegengesetzten Richtungen. Der Weg führt an dir vorbei: 3 + 4 = 7 km, nicht 4 − 3.' },
    { id: 'h1b-tankanzeige', fam: 'tankanzeige-rest', cat: 'Bilder', type: 'choice',
      q: 'Der Tank fasst 40 Liter. Wie viele Liter passen laut dieser Anzeige jetzt noch hinein?', svg: svgTank(),
      opts: ['30 Liter', '10 Liter', '20 Liter', '40 Liter'], a: 0, falle: '10 Liter', r: [1, 0, 1, 1, 0],
      ex: 'Der Zeiger steht auf ¼: Im Tank sind 10 Liter. Gefragt ist, was noch hineinpasst – die fehlenden drei Viertel, also 30 Liter.' },
    { id: 'h1b-wasserwaage', fam: 'wasserwaage-blase', cat: 'Bilder', type: 'choice',
      q: 'Diese Wasserwaage liegt auf einem Regalbrett. Welche Seite des Bretts hängt tiefer?', svg: svgWasserwaage(),
      opts: ['Die linke Seite', 'Die rechte Seite', 'Keine – es ist gerade'], a: 0, falle: 'Die rechte Seite', r: [1, 1, 1, 0, 0],
      ex: 'Luft steigt nach oben: Die Blase wandert zur höheren Seite. Rechts ist das Brett also höher, die linke Seite hängt tiefer.' },
    { id: 'h1b-kreisverkehr', fam: 'kreisverkehr-richtung', cat: 'Bilder', type: 'choice',
      q: 'Ein Kreisverkehr in Deutschland, von oben gesehen. In welche Richtung fährt das pinke Auto vorwärts weiter?', svg: svgKreisel(),
      opts: ['Nach rechts', 'Nach links'], a: 0, falle: 'Nach links', r: [1, 1, 1, 0, 0],
      ex: 'Bei Rechtsverkehr umrundet man die Mittelinsel gegen den Uhrzeigersinn. Unten im Bild heißt das: von links nach rechts.' },
    { id: 'h1b-aufzug-knopf', fam: 'aufzug-rufknopf', cat: 'Bilder', type: 'choice',
      q: 'Du stehst im 2. Stock und willst in den 4. Der Aufzug steht im 5. Stock. Welcher Rufknopf ist für deine Fahrt gedacht?', svg: svgAufzug(),
      opts: ['Der Pfeil nach oben', 'Der Pfeil nach unten', 'Beide zugleich'], a: 0, falle: 'Der Pfeil nach unten', r: [1, 0, 2, 0, 0],
      ex: 'Der Rufknopf sagt, wohin du fahren willst: nach oben. Dass der Aufzug dafür erst herunterkommen muss, spielt keine Rolle.' },

    // ===================== Logik =====================
    { id: 'h1b-laubhaufen', fam: 'haufen-zusammenkehren', cat: 'Logik', type: 'choice',
      q: 'Im Garten liegen vorn 4 Laubhaufen und hinten 3. Du kehrst sie alle auf einen Fleck zusammen. Wie viele Laubhaufen liegen dann im Garten?',
      opts: ['Einer', 'Sieben', 'Zwei', 'Zwölf'], a: 0, falle: 'Sieben', r: [0, 1, 1, 0, 0],
      ex: 'Alles Laub liegt jetzt auf einem Fleck – das ist ein einziger großer Haufen. 4 + 3 = 7 rechnet nur, wer nicht genau liest.' },
    { id: 'h1b-aepfel-genommen', fam: 'genommen-statt-uebrig', cat: 'Logik', type: 'choice',
      q: 'Du hast keinen Apfel, deine Nachbarin hat 6. Du nimmst dir 4 davon. Wie viele Äpfel hast du danach?',
      opts: ['4', '2', '6', '10'], a: 0, falle: '2', r: [0, 0, 2, 0, 0],
      ex: 'Gefragt ist, wie viele du hast: die 4, die du dir genommen hast. Die 2 sind das, was der Nachbarin bleibt.' },
    { id: 'h1b-muenzwurf-deal', fam: 'kopf-ich-zahl-du', cat: 'Logik', type: 'choice',
      q: 'Tom wirft eine Münze und sagt: „Bei Kopf gewinne ich, bei Zahl verlierst du.“ Wie groß ist deine Chance zu gewinnen?',
      opts: ['0 %', '50 %', '100 %', '25 %'], a: 0, falle: '50 %', r: [1, 0, 2, 0, 0],
      ex: 'Bei Kopf gewinnt Tom, bei Zahl verlierst du – also gewinnt wieder Tom. Wie die Münze auch fällt: Du gehst leer aus.' },
    { id: 'h1b-muenzen-kein-50er', fam: 'eine-ist-keine', cat: 'Logik', type: 'choice',
      q: 'Ich habe zwei Euro-Cent-Münzen, zusammen sind es 70 Cent. Eine davon ist kein 50-Cent-Stück. Kann das stimmen?',
      opts: ['Ja, die andere ist der 50er', 'Nein, das ist unmöglich', 'Nur mit einer dritten Münze'], a: 0, falle: 'Nein, das ist unmöglich', r: [1, 1, 1, 0, 0],
      ex: '70 Cent aus zwei Euro-Cent-Münzen gehen nur als 50 + 20 Cent. Die eine ist kein 50er, nämlich das 20-Cent-Stück – die andere aber ist der 50er.' },
    { id: 'h1b-rueckspiegel', fam: 'spiegel-seite-bleibt', cat: 'Logik', type: 'choice',
      q: 'Du fährst Auto. Der Wagen hinter dir blinkt links. Auf welcher Seite siehst du sein Blinklicht in deinem Innenspiegel?',
      opts: ['Links', 'Rechts'], a: 0, falle: 'Rechts', r: [1, 1, 1, 0, 0],
      ex: 'Der Wagen hinter dir fährt in dieselbe Richtung wie du – sein Links ist dein Links. Und der Rückspiegel vertauscht die Seiten nicht: Was hinter dir links ist, siehst du auch im Spiegel links.' },
    { id: 'h1b-gummiring', fam: 'ring-ein-schnitt', cat: 'Logik', type: 'choice',
      q: 'Du schneidest ein Gummiband – einen geschlossenen Ring – an einer Stelle mit der Schere durch. Wie viele Teile hast du danach?',
      opts: ['Ein Teil', 'Zwei Teile', 'Drei Teile'], a: 0, falle: 'Zwei Teile', r: [1, 0, 2, 0, 0],
      ex: 'Ein Ring hat keine Enden. Ein Schnitt öffnet ihn nur: Es bleibt ein einziges, jetzt offenes Band. Zwei Teile gibt es erst nach zwei Schnitten.' },
    { id: 'h1b-tshirt', fam: 'tshirt-oeffnungen', cat: 'Logik', type: 'number',
      q: 'Wie viele Öffnungen hat ein gewöhnliches T-Shirt ohne Taschen und ohne Löcher im Stoff?',
      a: 4, falle: '3', r: [1, 0, 1, 1, 0],
      ex: 'Eine für den Hals, zwei für die Arme – und die große unten, durch die man hineinschlüpft. Zusammen 4.' },
    { id: 'h1b-katzen-ecken', fam: 'katzen-in-ecken', cat: 'Logik', type: 'choice',
      q: 'In jeder der vier Ecken eines Zimmers sitzt eine Katze. Jede Katze sieht drei Katzen. Wie viele Katzen sind im Zimmer?',
      opts: ['4', '12', '16', '7'], a: 0, falle: '12', r: [0, 1, 1, 0, 0],
      ex: 'Vier Ecken, vier Katzen. Jede sieht die drei anderen – das sind keine zusätzlichen Tiere. Wer 12 sagt, zählt jede Katze dreimal.' },
    { id: 'h1b-torte-schnitte', fam: 'torte-durchmesser-schnitte', cat: 'Logik', type: 'choice',
      q: 'Eine runde Torte wird in 8 gleiche Stücke geteilt. Jeder Schnitt geht gerade durch die ganze Torte und durch ihre Mitte. Wie viele Schnitte sind das?',
      opts: ['4', '8', '7', '16'], a: 0, falle: '8', r: [1, 0, 2, 0, 0],
      ex: 'Ein Schnitt quer durch die Mitte trennt auf beiden Seiten und bringt zwei Stücke: 1 Schnitt = 2 Stücke, 4 Schnitte = 8 Stücke.' },
    { id: 'h1b-brueder-soehne', fam: 'sprecher-mitzaehlen', cat: 'Logik', type: 'choice',
      q: 'Jonas hat zwei Brüder und eine Schwester, alle von denselben Eltern. Wie viele Söhne haben diese Eltern?',
      opts: ['3', '2', '4', '1'], a: 0, falle: '2', r: [1, 0, 2, 0, 0],
      ex: 'Jonas ist selbst ein Sohn: seine zwei Brüder und er, das sind 3 Söhne. Wer 2 sagt, hat Jonas vergessen.' },
    { id: 'h1b-gluehbirne', fam: 'schraube-ueber-kopf', cat: 'Logik', type: 'choice',
      q: 'Du schraubst eine Glühbirne in eine Deckenlampe und schaust von unten zu. In welche Richtung drehst du sie hinein?',
      opts: ['Im Uhrzeigersinn', 'Gegen den Uhrzeigersinn'], a: 0, falle: 'Gegen den Uhrzeigersinn', r: [1, 1, 1, 0, 0],
      ex: 'Wie bei jeder normalen Schraube: Schaust du in die Richtung, in die sie hineingeht, drehst du im Uhrzeigersinn – auch über Kopf.' },
    { id: 'h1b-schach-beide', fam: 'nicht-gegeneinander', cat: 'Logik', type: 'choice',
      q: 'Anna und Ben spielen heute je drei Partien Schach. Beide gewinnen alle drei. Wie geht das?',
      opts: ['Sie spielen gegen andere', 'Jede Partie endet remis', 'Ben lässt Anna gewinnen', 'Gar nicht'], a: 0, falle: 'Gar nicht', r: [1, 1, 1, 0, 0],
      ex: 'Nirgends steht, dass die beiden gegeneinander spielen. Jeder gewinnt dreimal gegen jemand anderen.' },
  ]);
})();

// ---- show1t.js ----
// Zeit – Show-Paket 1t (Akt 1, Quote 80–60 %): leichte Fragen zu Uhr, Kalender, Dauer und Alter mit kleinem Dreh.
// Überwiegend Auswahl, ein Gedanke je Frage, die verlockende Falschantwort steht als Option da (Feld `falle`).
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Zeigeruhr mit frei wählbaren Zeigern ----------
  // Winkel in Grad, im Uhrzeigersinn ab „oben“. `lang`/`kurz` = Richtung des langen bzw. kurzen Zeigers.
  // `numbers`: Ziffern 1–12; `dot`: Winkel eines Punktes am Rand (markiert die 12 bei Uhren ohne Ziffern).
  const f1 = (v) => Math.round(v * 10) / 10;
  function uhr({ lang, kurz, numbers = true, dot = null }) {
    const px = (r, deg) => f1(100 + r * Math.sin(deg * Math.PI / 180));
    const py = (r, deg) => f1(100 - r * Math.cos(deg * Math.PI / 180));
    let s = `<circle class="ln face" cx="100" cy="100" r="86"/>`;
    for (let i = 0; i < 12; i++) {
      const d = i * 30, r1 = i % 3 ? 76 : 70;
      s += `<line class="ln" x1="${px(r1, d)}" y1="${py(r1, d)}" x2="${px(84, d)}" y2="${py(84, d)}"/>`;
      if (numbers) s += `<text class="tx" x="${px(58, d)}" y="${f1(py(58, d) + 6)}" text-anchor="middle" font-size="16">${i === 0 ? 12 : i}</text>`;
    }
    if (dot !== null) s += `<circle class="accent" cx="${px(62, dot)}" cy="${py(62, dot)}" r="6"/>`;
    s += `<line class="hand" x1="100" y1="100" x2="${px(34, kurz)}" y2="${py(34, kurz)}" stroke-width="8" stroke-linecap="round"/>`;
    s += `<line class="hand" x1="100" y1="100" x2="${px(46, lang)}" y2="${py(46, lang)}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<circle class="accent" cx="100" cy="100" r="6"/>`;
    return svg('0 0 200 200', s);
  }

  QUIZ_ADD([
    // ---------- Uhr ----------
    { id: 'h1t-gegenueber', fam: 'abc-kreis', cat: 'Zeit', type: 'choice',
      q: 'Welche Zahl steht auf dem Zifferblatt einer Uhr genau gegenüber der 4?',
      opts: ['10', '8', '9', '2'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Gegenüber liegt die Zahl ein halbes Zifferblatt weiter, also 6 Zahlen: 4 + 6 = 10. Die 8 ist zwar das Doppelte, liegt aber nur 4 Zahlen weiter.' },

    { id: 'h1t-viertelrunde', fam: 'zeiger-strecke-sekunden', cat: 'Zeit', type: 'choice',
      q: 'Der Stundenzeiger einer Uhr hat sich genau eine Viertelrunde weitergedreht. Wie viel Zeit ist vergangen?',
      opts: ['3 Stunden', '15 Minuten', '1 Stunde', '6 Stunden'], a: 0, r: [1, 0, 2, 0, 0], falle: '15 Minuten',
      ex: 'Der Stundenzeiger braucht für eine ganze Runde 12 Stunden, für ein Viertel also 3 Stunden. 15 Minuten wären es beim Minutenzeiger.' },

    { id: 'h1t-glasuhr', fam: 'mirror-clock', cat: 'Zeit', type: 'choice',
      q: 'Im Schaufenster hängt eine Uhr mit durchsichtigem Zifferblatt. Du siehst sie von hinten. In welche Richtung laufen die Zeiger für dich?',
      opts: ['Gegen den Uhrzeigersinn', 'Im Uhrzeigersinn'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Von hinten sind links und rechts vertauscht. Was von vorn rechtsherum läuft, dreht sich von hinten gesehen linksherum.' },

    { id: 'h1t-zeigertausch', fam: 'zeiger-vertauscht', cat: 'Zeit', type: 'choice',
      q: 'Bei dieser Uhr wurden die Zeiger vertauscht: Der lange zeigt die Stunde, der kurze die Minuten. Wie spät ist es?',
      svg: uhr({ lang: 90, kurz: 0 }),
      opts: ['Drei Uhr', 'Viertel nach zwölf', 'Viertel nach drei', 'Zwölf Uhr'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Der lange Zeiger steht auf der 3 und zeigt hier die Stunde. Der kurze steht auf der 12: null Minuten. Also genau drei Uhr, nicht Viertel nach zwölf.' },

    { id: 'h1t-kopfueber', fam: 'zeigeruhr-kopfueber', cat: 'Zeit', type: 'choice',
      q: 'Diese Uhr ohne Ziffern hängt kopfüber, der Punkt markiert die 12. Wie spät ist es?',
      svg: uhr({ lang: 180, kurz: 300, numbers: false, dot: 180 }),
      opts: ['4 Uhr', '10 Uhr', 'Halb elf', 'Halb fünf'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Der lange Zeiger zeigt auf den Punkt, also auf die 12: volle Stunde. Der kurze steht vom Punkt aus vier Striche weiter im Uhrzeigersinn: 4 Uhr.' },

    { id: 'h1t-tagesviertel', fam: 'tag-viertel-vorbei', cat: 'Zeit', type: 'choice',
      q: 'Ein Tag beginnt um Mitternacht. Um wie viel Uhr ist genau ein Viertel dieses Tages vorbei?',
      opts: ['Um 6 Uhr', 'Um 3 Uhr', 'Um 8 Uhr', 'Um 0:15 Uhr'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Ein Tag hat 24 Stunden, ein Viertel davon sind 6 Stunden – also 6 Uhr morgens. Um 3 Uhr ist erst ein Viertel des Zifferblatts geschafft.' },

    // ---------- Dauer ----------
    { id: 'h1t-frist-24-uhr', fam: 'vierundzwanzig-uhr', cat: 'Zeit', type: 'choice',
      q: 'Ein Gutschein gilt bis Freitag, 24:00 Uhr. Welche Angabe meint genau denselben Zeitpunkt?',
      opts: ['Samstag, 0:00 Uhr', 'Freitag, 0:00 Uhr', 'Freitag, 12:00 Uhr', 'Samstag, 12:00 Uhr'], a: 0, r: [1, 0, 2, 0, 0], falle: 'Freitag, 0:00 Uhr',
      ex: 'Freitag, 24:00 Uhr ist das Ende des Freitags – derselbe Augenblick wie Samstag, 0:00 Uhr. Freitag, 0:00 Uhr ist dagegen der Anfang des Freitags, 24 Stunden früher.' },

    { id: 'h1t-stundenzettel', fam: 'dezimalstunden', cat: 'Zeit', type: 'choice',
      q: 'Auf einem Stundenzettel stehen 7,25 Stunden. Wie lange wurde gearbeitet?',
      opts: ['7 Std. 15 Min.', '7 Std. 25 Min.', '7 Std. 45 Min.'], a: 0, r: [1, 0, 2, 0, 0], falle: '7 Std. 25 Min.',
      ex: '0,25 Stunden sind eine Viertelstunde, also 15 Minuten. Hinter dem Komma stehen Bruchteile einer Stunde, keine Minuten.' },

    { id: 'h1t-faehre', fam: 'gleiche-dauer-andere-einheit', cat: 'Zeit', type: 'choice',
      q: 'Eine Fähre braucht für die Hinfahrt eine Stunde und 20 Minuten, für die Rückfahrt 80 Minuten. Welche Fahrt dauert länger?',
      opts: ['Beide dauern gleich lang', 'Die Hinfahrt', 'Die Rückfahrt'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Eine Stunde und 20 Minuten sind 60 + 20 = 80 Minuten. Beide Fahrten dauern gleich lang, nur die Angabe sieht anders aus.' },

    { id: 'h1t-winternacht', fam: 'nacht-statt-tag', cat: 'Zeit', type: 'choice',
      q: 'Im Winter geht die Sonne um 8 Uhr auf und um 16 Uhr unter, jeden Tag gleich. Wie lange dauert es vom Untergang bis zum nächsten Aufgang?',
      opts: ['16 Stunden', '8 Stunden', '12 Stunden', '24 Stunden'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Von 16 Uhr bis 8 Uhr am nächsten Morgen vergehen 8 + 8 = 16 Stunden. Die 8 Stunden zwischen Auf- und Untergang sind der helle Tag.' },

    { id: 'h1t-zuendschnur', fam: 'beide-enden-anzuenden', cat: 'Zeit', type: 'number',
      q: 'Eine Zündschnur brennt gleichmäßig in 60 Sekunden ab. Du zündest sie an beiden Enden zugleich an. Nach wie vielen Sekunden ist sie abgebrannt?',
      a: 30, r: [1, 1, 0, 0, 0],
      ex: 'Die beiden Flammen laufen aufeinander zu und treffen sich in der Mitte. Jede brennt nur die halbe Schnur ab: 30 Sekunden.' },

    { id: 'h1t-mitternacht', fam: 'mitternacht-zaehlen', cat: 'Zeit', type: 'number',
      q: 'Ein Festival dauert von Freitag, 18 Uhr, bis Sonntag, 18 Uhr – genau 48 Stunden. Wie oft wird es in dieser Zeit Mitternacht?',
      a: 2, r: [1, 0, 1, 0, 0], falle: '3',
      ex: 'Mitternacht ist nur von Freitag auf Samstag und von Samstag auf Sonntag. Drei Wochentage, aber nur zwei Nächte dazwischen.' },

    // ---------- Kalender ----------
    { id: 'h1t-wochenmitte', fam: 'monat-mitte', cat: 'Zeit', type: 'choice',
      q: 'Eine Woche läuft von Montag bis Sonntag. Welcher Tag liegt genau in der Mitte, mit gleich vielen Tagen davor und danach?',
      opts: ['Donnerstag', 'Mittwoch', 'Freitag'], a: 0, r: [1, 0, 2, 0, 0], falle: 'Mittwoch',
      ex: 'Drei Tage davor (Montag bis Mittwoch), drei danach (Freitag bis Sonntag): In der Mitte liegt der Donnerstag – trotz des Namens Mittwoch.' },

    { id: 'h1t-zwei-wochen', fam: 'alle-zwei-wochen-oder-monat', cat: 'Zeit', type: 'choice',
      q: 'Was kommt in einem Jahr öfter vor: ein Termin alle zwei Wochen oder ein Termin zweimal im Monat?',
      opts: ['Alle zwei Wochen', 'Zweimal im Monat', 'Beides gleich oft'], a: 0, r: [1, 0, 2, 1, 0], falle: 'Beides gleich oft',
      ex: 'Zweimal im Monat sind 24 Termine im Jahr. Alle zwei Wochen sind es bei 52 Wochen mindestens 26, denn fast jeder Monat ist länger als vier Wochen.' },

    { id: 'h1t-dritter-mittwoch', fam: 'dritter-wochentag', cat: 'Zeit', type: 'number',
      q: 'Der 1. eines Monats ist ein Mittwoch. Auf welches Datum fällt der dritte Mittwoch dieses Monats?',
      a: 15, r: [1, 0, 1, 1, 0], falle: '22',
      ex: 'Der 1. ist schon der erste Mittwoch. Dann folgen der 8. und der 15. – nicht der 22., denn zum 1. kommen nur zwei Wochen dazu, nicht drei.' },

    { id: 'h1t-geburtstag-vorbei', fam: 'geburtstag-gerade-vorbei', cat: 'Zeit', type: 'number',
      q: 'Lisas Geburtstag am 5. Mai war vor 3 Tagen. In wie vielen Tagen hat sie wieder Geburtstag? (Dazwischen liegt kein 29. Februar.)',
      a: 362, r: [1, 0, 1, 1, 0],
      ex: 'Von Geburtstag zu Geburtstag sind es ohne Schalttag 365 Tage. Drei davon sind schon vorbei, es bleiben 365 − 3 = 362 Tage.' },

    // ---------- Alter ----------
    { id: 'h1t-bruder', fam: 'noch-nicht-geboren', cat: 'Zeit', type: 'choice',
      q: 'Eva ist heute 40 Jahre alt, ihr Bruder Jan ist 37. Wie alt war Jan an Evas zweitem Geburtstag?',
      opts: ['Noch nicht geboren', '1 Jahr', '5 Jahre', '3 Jahre'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Jan ist rund drei Jahre jünger als Eva, in jedem Fall mehr als zwei. An ihrem zweiten Geburtstag war er also noch gar nicht auf der Welt.' },


    { id: 'h1t-tausend-wochen', fam: 'tausend-wochen', cat: 'Zeit', type: 'choice',
      q: 'Jemand ist genau 1000 Wochen alt. Wie alt ist er ungefähr in Jahren?',
      opts: ['Etwa 19 Jahre', 'Etwa 9 Jahre', 'Etwa 29 Jahre', 'Etwa 39 Jahre'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Ein Jahr hat gut 52 Wochen. 1000 : 52 ergibt rund 19 – tausend Wochen klingen nach mehr, sind aber nur gut 19 Jahre.' },

    { id: 'h1t-lebensjahr', fam: 'lebensjahr', cat: 'Zeit', type: 'number',
      q: 'Herr Brandt ist 49 Jahre alt. In welchem Lebensjahr steht er? (Nur die Zahl.)',
      a: 50, r: [1, 0, 2, 0, 0], falle: '49',
      ex: 'Das erste Lebensjahr läuft von der Geburt bis zum 1. Geburtstag. Wer 49 ist, hat 49 Lebensjahre vollendet und steht im 50.' },

    { id: 'h1t-vor-in-zwanzig', fam: 'vor-und-in-jahren', cat: 'Zeit', type: 'number',
      q: 'Vor 20 Jahren war Frau Roth 20 Jahre alt. Wie alt ist sie in 20 Jahren?',
      a: 60, r: [1, 0, 2, 0, 0], falle: '40',
      ex: 'Heute ist sie 20 + 20 = 40 Jahre alt, in 20 Jahren also 60. Zwischen „vor 20 Jahren“ und „in 20 Jahren“ liegen 40 Jahre, nicht 20.' },

    { id: 'h1t-verschlafen', fam: 'drittel-verschlafen', cat: 'Zeit', type: 'number',
      q: 'Angenommen, jemand schläft sein Leben lang jeden Tag genau 8 Stunden. Wie viele Jahre hat er an seinem 60. Geburtstag verschlafen?',
      a: 20, r: [1, 1, 0, 1, 0],
      ex: '8 von 24 Stunden sind ein Drittel jedes Tages – und damit ein Drittel des Lebens: 60 : 3 = 20 Jahre.' },
  ]);
})();

// ---- show1z.js ----
(function () {
  // Paket show1z – Abend-Show, Akt 1 (Quote 80–60 %), Kategorie Zahlen:
  // leichte Zahlenfragen mit echtem Dreh – Alltag, Geld, Mengen, Größenordnung, Schätzfalle.
  // Ein Gedanke je Frage, keine Rechenketten; überwiegend Auswahl mit der Falle als Option.
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Hilfen ----------
  const T = (x, y, t, size = 13, anchor = 'middle') => `<text class="tx" x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700">${t}</text>`;

  // Balkendiagramm mit abgeschnittener Achse: Grundlinie = 500 €, A = 510 €, B = 520 €.
  // Der Balken von B ist doppelt so hoch wie der von A, der Preis aber nur 10 € höher.
  function achse() {
    const x0 = 66, yBase = 140, step = 50; // 10 € entsprechen 50 Einheiten
    const y = v => yBase - (v - 500) / 10 * step;
    let s = '';
    for (const v of [510, 520]) s += `<line class="ln" x1="${x0}" y1="${y(v)}" x2="246" y2="${y(v)}" opacity="0.3" style="stroke-width:1.5" stroke-dasharray="4 5"/>`;
    s += `<rect class="shape c2" x="96" y="${y(510)}" width="52" height="${yBase - y(510)}"/>`;
    s += `<rect class="shape c1" x="176" y="${y(520)}" width="52" height="${yBase - y(520)}"/>`;
    s += `<path class="ln" d="M${x0} 22 V${yBase} H246"/>`;
    for (const v of [500, 510, 520]) s += `<line class="ln" x1="${x0 - 5}" y1="${y(v)}" x2="${x0}" y2="${y(v)}"/>` + T(x0 - 9, y(v) + 5, v + ' €', 13, 'end');
    s += T(122, 160, 'Laden A') + T(202, 160, 'Laden B');
    return svg('0 0 260 170', s);
  }

  QUIZ_ADD([
    // ===== Geld im Alltag =====
    { id: 'h1z-trinkgeld', fam: 'trinkgeld-aufrunden-ansage', cat: 'Zahlen', type: 'choice',
      q: 'Zwei Kaffee zu je 3,60 €. Du gibst einen 10-€-Schein und sagst: „Machen Sie 8 Euro.“ Wie viel Wechselgeld bekommst du?',
      opts: ['2,00 €', '2,80 €', '0,80 €', '8,00 €'], a: 0, r: [1, 0, 1, 1, 0],
      ex: '„Machen Sie 8 Euro“ heißt: Du zahlst 8 € samt Trinkgeld, von 10 € kommen 2 € zurück. 2,80 € wären es ohne Trinkgeld.' },
    { id: 'h1z-prozent-tausch', fam: 'prozent-vertauschbar', cat: 'Zahlen', type: 'choice',
      q: 'Was ist mehr Geld: 20 % von 50 € oder 50 % von 20 €?',
      opts: ['Beides gleich viel', '20 % von 50 €', '50 % von 20 €'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Beides sind 10 €: ein Fünftel von 50 € und die Hälfte von 20 €. Prozentsatz und Betrag darf man immer tauschen.' },
    { id: 'h1z-gehalt-prozent', fam: 'prozent-oder-festbetrag', cat: 'Zahlen', type: 'choice',
      q: 'Du verdienst 3000 € im Monat und darfst wählen: 3 % mehr Gehalt oder 100 € mehr. Was bringt dir im Monat mehr Geld?',
      opts: ['100 € mehr', '3 % mehr', 'Beides gleich viel'], a: 0, r: [1, 0, 1, 1, 0],
      ex: '3 % von 3000 € sind nur 90 €. Die festen 100 € bringen also 10 € mehr im Monat.' },
    { id: 'h1z-zweite-hose', fam: 'zweites-zum-halben-preis', cat: 'Zahlen', type: 'choice',
      q: 'Angebot: Wer zwei Hosen kauft, bekommt die zweite zum halben Preis. Beide kosten sonst gleich viel. Wie viel Rabatt ist das auf den ganzen Einkauf?',
      opts: ['25 %', '50 %', '33 %', '75 %'], a: 0, falle: '50 %', r: [1, 0, 2, 1, 0],
      ex: 'Du zahlst anderthalb statt zwei Hosen, sparst also eine halbe von zweien: ein Viertel. Die 50 % gelten nur für die zweite Hose.' },
    { id: 'h1z-zweihundert-prozent', fam: 'um-200-prozent', cat: 'Zahlen', type: 'choice',
      q: 'Das Tagesticket im Parkhaus kostete früher 10 €. Jetzt ist es um 200 % teurer geworden. Was kostet es heute?',
      opts: ['30 €', '20 €', '12 €', '200 €'], a: 0, falle: '20 €', r: [1, 0, 2, 1, 0],
      ex: '200 % von 10 € sind 20 € – und die kommen zum alten Preis dazu: 30 €. Bei 20 € wäre es nur um 100 % teurer geworden.' },
    { id: 'h1z-broetchen-auto', fam: 'prozentual-klein-gegen-gross', cat: 'Zahlen', type: 'choice',
      q: 'Ein Brötchen kostet 60 statt 50 Cent. Ein Auto kostet 30.500 statt 30.000 €. Welcher Preis ist prozentual stärker gestiegen?',
      opts: ['Der des Brötchens', 'Der des Autos', 'Beide gleich stark'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Das Brötchen wird um ein Fünftel teurer (20 %), das Auto um ein Sechzigstel (unter 2 %). Es zählt der Aufschlag im Verhältnis zum alten Preis.' },
    { id: 'h1z-kaffee-jahr', fam: 'taeglich-aufs-jahr', cat: 'Zahlen', type: 'choice',
      q: 'Jeden Tag ein Kaffee zum Mitnehmen für 5 €. Wie viel Geld gibst du dafür in einem ganzen Jahr aus?',
      opts: ['Rund 1.800 €', 'Rund 500 €', 'Rund 180 €', 'Rund 5.000 €'], a: 0, r: [1, 0, 1, 1, 0],
      ex: '365 Tage × 5 € sind 1825 €. Kleine tägliche Beträge unterschätzt man leicht – 5 € am Tag sind schon rund 150 € im Monat.' },
    { id: 'h1z-chefgehalt', fam: 'durchschnitt-ausreisser', cat: 'Zahlen', type: 'choice',
      q: 'In einer Firma verdienen neun Angestellte je 3000 € im Monat, die Chefin 30.000 €. Wie viele der zehn verdienen weniger als den Durchschnitt?',
      opts: ['Neun', 'Fünf', 'Einer', 'Keiner'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Das Chefgehalt zieht den Durchschnitt auf 5700 € hoch – alle neun Angestellten liegen darunter. Durchschnitt heißt nicht Mitte.' },

    // ===== Größenordnung =====
    { id: 'h1z-cent-verdoppeln', fam: 'verdoppeln-schlaegt-million', cat: 'Zahlen', type: 'choice',
      q: 'Was ist mehr Geld: 1 Million € sofort – oder 30 Tage lang jeden Tag doppelt so viel wie am Vortag, angefangen mit 1 Cent am ersten Tag?',
      opts: ['Das Verdoppeln', 'Die Million', 'Beides etwa gleich'], a: 0, falle: 'Die Million', r: [1, 0, 2, 0, 0],
      ex: 'Verdoppeln wächst rasend schnell: Allein am 30. Tag gibt es über 5 Millionen €, insgesamt sind es mehr als 10 Millionen €.' },
    { id: 'h1z-cent-millionaer', fam: 'cent-millionaer', cat: 'Zahlen', type: 'choice',
      q: 'Ein „Cent-Millionär“ besitzt genau eine Million Cent. Wie viel Geld ist das in Euro?',
      opts: ['10.000 €', '100.000 €', '1.000 €', '1 Million €'], a: 0, r: [1, 0, 1, 1, 0],
      ex: '100 Cent sind 1 €, es fallen also nur zwei Nullen weg: 1.000.000 Cent = 10.000 €.' },
    { id: 'h1z-geldstapel', fam: 'million-als-stapel', cat: 'Zahlen', type: 'choice',
      q: 'Ein Bündel aus 100 Geldscheinen ist etwa 1 cm dick. Wie hoch ist ein Stapel aus 100-€-Scheinen im Wert von 1 Million €?',
      opts: ['Etwa 1 Meter', 'Etwa 10 Meter', 'Etwa 10 Zentimeter', 'Etwa 100 Meter'], a: 0, r: [2, 0, 1, 1, 0],
      ex: '1 Million € sind 10.000 Hunderter, also 100 Bündel zu je 1 cm – zusammen nur etwa 1 Meter.' },
    { id: 'h1z-milliarde-sekunden', fam: 'million-milliarde-sekunden', cat: 'Zahlen', type: 'choice',
      q: 'Eine Million Sekunden sind knapp 12 Tage. Wie lange dauert ungefähr eine Milliarde Sekunden?',
      opts: ['Rund 32 Jahre', 'Rund 3 Jahre', 'Rund 4 Monate', 'Rund 320 Jahre'], a: 0, r: [2, 0, 1, 1, 0],
      ex: 'Genauer sind eine Million Sekunden etwa 11,6 Tage (1.000.000 : 86.400). Eine Milliarde ist tausendmal so viel: rund 11.600 Tage. Geteilt durch 365 Tage im Jahr sind das knapp 32 Jahre.' },
    { id: 'h1z-herzschlag', fam: 'herzschlaege-pro-tag', cat: 'Zahlen', type: 'choice',
      q: 'Ein Herz schlägt in Ruhe etwa 70-mal pro Minute. Wie oft schlägt es dann ungefähr an einem ganzen Tag?',
      opts: ['Rund 100.000-mal', 'Rund 10.000-mal', 'Rund 1 Million Mal', 'Rund 4.000-mal'], a: 0, r: [2, 0, 1, 1, 0],
      ex: 'Ein Tag hat 24 × 60 = 1440 Minuten, und 70 × 1440 sind rund 100.000. Rund 4.000 Schläge sind es schon in einer Stunde.' },
    { id: 'h1z-jeder-dritte', fam: 'anteil-sprechweisen', cat: 'Zahlen', type: 'choice',
      q: 'Vier Umfragen mit jeweils gleich vielen Befragten. Bei welchem Ergebnis haben die meisten Leute Ja gesagt?',
      opts: ['Jeder Dritte', '30 Prozent', 'Ein Viertel', 'Jeder Fünfte'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Jeder Dritte sind gut 33 % – mehr als 30 %, ein Viertel (25 %) und jeder Fünfte (20 %). Die größte Zahl ist nicht der größte Anteil.' },
    { id: 'h1z-fahrradschloss', fam: 'zahlenschloss-codes', cat: 'Zahlen', type: 'choice',
      q: 'Ein Fahrradschloss hat drei Zahlenrädchen, jedes mit den Ziffern 0 bis 9. Wie viele verschiedene Codes lassen sich einstellen?',
      opts: ['1000', '999', '900', '30'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Möglich sind alle Codes von 000 bis 999 – das sind 1000, weil 000 mitzählt. 30 wären nur 10 + 10 + 10.' },
    { id: 'h1z-achse', fam: 'abgeschnittene-achse', cat: 'Zahlen', type: 'choice',
      q: 'Derselbe Fernseher in zwei Läden. Wie viel teurer ist er laut Diagramm in Laden B als in Laden A?',
      svg: achse(),
      opts: ['10 € teurer', 'Doppelt so teuer', '20 € teurer', '50 % teurer'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Die Achse beginnt erst bei 500 €: A kostet 510 €, B 520 € – nur 10 € mehr. Doppelt so hoch ist bloß der Balken, nicht der Preis.' },

    // ===== Mengen =====
    { id: 'h1z-schorle', fam: 'schorle-auffuellen', cat: 'Zahlen', type: 'choice',
      q: 'Dein volles Glas Apfelschorle ist halb Saft, halb Wasser. Du trinkst es halb leer und füllst es mit Wasser wieder auf. Wie viel vom Glas ist jetzt Saft?',
      opts: ['Ein Viertel', 'Die Hälfte', 'Ein Drittel', 'Ein Achtel'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Im halb vollen Glas ist die Hälfte Saft – das ist ein Viertel des ganzen Glases. Beim Auffüllen kommt nur Wasser dazu.' },
    { id: 'h1z-butter-achtel', fam: 'achtel-kilo-butter', cat: 'Zahlen', type: 'choice',
      q: 'Im Rezept steht: ein Achtel Kilo Butter. Ein Stück Butter wiegt 250 g. Wie viel von dem Stück brauchst du?',
      opts: ['Die Hälfte', 'Ein Achtel', 'Ein Viertel', 'Das ganze Stück'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Ein Achtel Kilo sind 125 g – genau die Hälfte von 250 g. Das Achtel bezieht sich auf das Kilo, nicht auf das Stück.' },
    { id: 'h1z-kneipenrunde', fam: 'runde-fuer-alle', cat: 'Zahlen', type: 'number',
      q: 'Fünf Freunde sitzen in der Kneipe. Jeder von ihnen gibt genau eine Runde für alle fünf aus. Wie viele Getränke werden insgesamt bestellt?',
      a: 25, falle: '20', r: [1, 0, 1, 1, 0],
      ex: 'Jede Runde hat 5 Getränke – wer sie ausgibt, trinkt selbst mit. 5 Runden × 5 Getränke = 25.' },
    { id: 'h1z-socken', fam: 'dozen', cat: 'Zahlen', type: 'number',
      q: 'Im Angebot: ein halbes Dutzend Paar Socken. Wie viele einzelne Socken sind das?',
      a: 12, falle: '6', r: [1, 0, 1, 1, 0],
      ex: 'Ein halbes Dutzend sind 6 – hier aber 6 Paar. Jedes Paar hat zwei Socken, also 12 Stück: wieder ein ganzes Dutzend.' },
    { id: 'h1z-buchblaetter', fam: 'seiten-und-blaetter', cat: 'Zahlen', type: 'number',
      q: 'Ein Buch hat 300 durchnummerierte Seiten. Jedes Blatt ist vorn und hinten bedruckt, leere Seiten gibt es nicht. Aus wie vielen Blättern besteht es?',
      a: 150, falle: '300', r: [1, 0, 2, 0, 0],
      ex: 'Jedes Blatt hat eine Vorder- und eine Rückseite, trägt also zwei Seiten: 300 Seiten stehen auf 150 Blättern.' },
    { id: 'h1z-fliesen', fam: 'fliesen-pro-quadratmeter', cat: 'Zahlen', type: 'number',
      q: 'Eine quadratische Fliese ist 10 cm lang und 10 cm breit. Wie viele davon brauchst du – ohne Fugen – für genau einen Quadratmeter?',
      a: 100, falle: '10', r: [1, 0, 1, 1, 0],
      ex: 'Auf einen Meter passen 10 Fliesen nebeneinander – und davon braucht es 10 Reihen: 10 × 10 = 100 Fliesen.' },
    { id: 'h1z-halbe-million', fam: 'nullen-halbe-million', cat: 'Zahlen', type: 'number',
      q: 'Schreibe „eine halbe Million“ als Zahl in Ziffern. Wie viele Nullen hat sie?',
      a: 5, falle: '6', r: [1, 0, 2, 0, 0],
      ex: 'Eine halbe Million ist 500.000 – fünf Nullen. Sechs Nullen hat erst die ganze Million.' },

    // ===== Schätzfallen =====
    { id: 'h1z-preis-mitte', fam: 'uhrzeit-mitte', cat: 'Zahlen', type: 'number',
      q: 'Auf dem Basar bietest du 10 €, der Händler verlangt 100 €. Ihr trefft euch genau in der Mitte. Wie viele Euro zahlst du?',
      a: 55, falle: '50', r: [1, 0, 1, 1, 0],
      ex: 'Die Mitte zwischen 10 und 100 ist 55 – von deinem Gebot und von der Forderung des Händlers je 45 € entfernt. 50 wäre die Mitte zwischen 0 und 100.' },
    { id: 'h1z-tageskarte', fam: 'tageskarte-ab-wann', cat: 'Zahlen', type: 'number',
      q: 'Eine Einzelfahrt mit dem Bus kostet 3 €, die Tageskarte 8 €. Ab wie vielen Fahrten am selben Tag ist die Tageskarte günstiger als lauter Einzelfahrten?',
      a: 3, falle: '2', r: [1, 0, 1, 1, 0],
      ex: 'Zwei Einzelfahrten kosten 6 € und sind noch billiger als die Tageskarte. Erst drei Fahrten kosten 9 € – mehr als 8 €.' },
    { id: 'h1z-halbes-prozent', fam: 'halbes-prozent', cat: 'Zahlen', type: 'number',
      q: 'Für eine Überweisung von 200 € verlangt die Bank ein halbes Prozent Gebühr. Wie viele Euro Gebühr sind das?',
      a: 1, falle: '100', r: [1, 0, 1, 1, 0],
      ex: '1 % von 200 € sind 2 €, ein halbes Prozent also 1 €. 100 € wären die Hälfte des Betrags – das sind 50 %.' },
  ]);
})();

// ---- show2bs.js ----
// Show-Paket 2bs (Präfix h2b-): Akt 2 (Quote 55–35 %), Bilder und Sprache.
// Bilder: Drehen, Spiegeln, Ansichten, Mechanik – ein Gedanke mit Falle, kein Zählbild.
// Sprache: Wortspiele mit Dreh, Doppelbedeutung, versteckte Wörter – keine Rechtschreibung, keine Wortbrücken.
// Die verlockende Falschantwort steht im Feld `falle` (Auswahl: Text der Option).
(function () {
  const { svg, seq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', VIOLET = '#a78bfa', DARK = '#1a1240',
    SOFT = '#b9bde8', CYANF = 'rgba(34,211,238,.18)', GEAR = '#c4b5fd', GEARLN = '#8b5cf6';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const ttx = (x, y, t, size, fill) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" style="font-family: Arial, Helvetica, sans-serif">${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const line = (x1, y1, x2, y2, extra) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" ${extra}/>`;
  const rect = (x, y, w, h, extra) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${extra}/>`;
  const circ = (cx, cy, r, extra) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" ${extra}/>`;
  const DASH = `stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"`;
  const arrowDefs = (col = GOLD, id = 'h2bah') => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker></defs>`;
  const arrow = (d, col = GOLD, id = 'h2bah', w = 3.5) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#${id})"/>`;
  // Kreisbogen um (cx, cy) von Winkel a0 nach a1 (Grad, 0 = oben, im Uhrzeigersinn gezählt), mit Pfeilspitze am Ende
  const arcArrow = (cx, cy, r, a0, a1, col = GOLD, id = 'h2bah', w = 3.5) => {
    const p = (a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    const big = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 1 : 0;
    return arrow(`M ${f1(x0)} ${f1(y0)} A ${r} ${r} 0 ${big} ${sweep} ${f1(x1)} ${f1(y1)}`, col, id, w);
  };

  // ================= Bilder =================

  // Karussell von oben: ein Sitz innen (pink), einer außen (gold) auf derselben Scheibe
  function svgKarussell() {
    let s = arrowDefs();
    s += circ(110, 104, 78, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += line(110, 104, 110, 26, `stroke="${SOFT}" stroke-width="3"`);
    s += circ(110, 104, 7, `fill="${WHITE}"`);
    s += circ(110, 76, 11, `fill="${PINK}"`) + circ(110, 40, 11, `fill="${GOLD}"`);
    s += tx(148, 81, 'innen', 13) + tx(150, 45, 'außen', 13);
    s += arcArrow(110, 104, 92, 28, 74);
    return svg('0 0 220 196', s);
  }

  // Zwei Arme liegen an einem Drehpunkt zwischen ihnen an, nicht gekreuzt (wie eine Wäscheklammer): links wird gedrückt
  function svgKlammer() {
    let s = arrowDefs();
    s += circ(121, 90, 18, `fill="${GEAR}" stroke="${GEARLN}" stroke-width="3"`) + circ(121, 90, 4, `fill="${DARK}"`);
    s += line(28, 48, 214, 86, `stroke="${CYAN}" stroke-width="9" stroke-linecap="round"`);
    s += line(28, 132, 214, 94, `stroke="${CYAN}" stroke-width="9" stroke-linecap="round"`);
    s += arrow('M 40 12 L 40 36') + arrow('M 40 168 L 40 144');
    s += tx(121, 140, 'Drehpunkt', 13);
    s += ttx(236, 98, '?', 24, GOLD);
    return svg('0 0 250 180', s);
  }

  // Dreieckiger Wimpel an einer Stange, Grundseite an der Stange
  function svgWimpel() {
    let s = arrowDefs();
    s += line(80, 12, 80, 178, `stroke="${WHITE}" stroke-width="5" stroke-linecap="round"`);
    s += poly([[80, 40], [80, 120], [160, 80]], `fill="${PINK}"`);
    s += arrow('M 52 150 A 28 9 0 1 0 108 150');
    return svg('0 0 220 190', s);
  }

  // Riesenrad: pinker Pfeil fest auf dem Rad, Gondel mit gelbem Fähnchen hängt frei ganz unten
  function svgRiesenrad() {
    const cx = 120, cy = 90, R = 66;
    let s = arrowDefs() + arrowDefs(PINK, 'h2bahp');
    s += circ(cx, cy, R, `fill="${CYANF}" stroke="${CYAN}" stroke-width="4"`);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      s += line(cx, cy, cx + R * Math.sin(a), cy - R * Math.cos(a), `stroke="${SOFT}" stroke-width="2"`);
    }
    s += circ(cx, cy, 7, `fill="${WHITE}"`);
    // Pfeil fest auf dem Rad
    s += arrow('M 152 128 L 152 100', PINK, 'h2bahp', 5);
    // Gondel: Aufhängung am Radrand, frei pendelnd
    s += circ(cx, cy + R, 4, `fill="${WHITE}"`);
    s += line(cx, cy + R, cx, cy + R + 18, `stroke="${WHITE}" stroke-width="3"`);
    s += rect(cx - 22, cy + R + 18, 44, 26, `rx="5" fill="${VIOLET}"`);
    s += rect(cx - 14, cy + R + 24, 28, 10, `rx="2" fill="${DARK}"`);
    s += line(cx + 16, cy + R + 18, cx + 16, cy + R + 2, `stroke="${WHITE}" stroke-width="2.5"`);
    s += poly([[cx + 16, cy + R + 2], [cx + 36, cy + R + 7], [cx + 16, cy + R + 12]], `fill="${GOLD}"`);
    // Drehrichtung
    s += arcArrow(cx, cy, 80, 210, 260);
    return svg('0 0 240 210', s);
  }

  // Zahnkranz mit Innenverzahnung, kleines Zahnrad läuft innen rechts
  function svgZahnkranz() {
    const cx = 110, cy = 100;
    const ring = [];
    const nR = 30, stepR = Math.PI * 2 / (nR * 4);
    for (let i = 0; i < nR * 4; i++) {
      const a = i * stepR - 2.5 * stepR, rr = (i % 4 < 2) ? 64 : 74;
      ring.push(`${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`);
    }
    let s = arrowDefs();
    s += `<path fill-rule="evenodd" fill="${GEAR}" stroke="${GEARLN}" stroke-width="2" d="M ${cx - 92} ${cy} a 92 92 0 1 0 184 0 a 92 92 0 1 0 -184 0 Z M ${ring.join(' L ')} Z"/>`;
    const sx = cx + 40, sy = cy, nS = 12, stepS = Math.PI * 2 / (nS * 4), small = [];
    for (let i = 0; i < nS * 4; i++) {
      const a = i * stepS - 0.5 * stepS, rr = (i % 4 < 2) ? 33 : 23;
      small.push([sx + rr * Math.cos(a), sy + rr * Math.sin(a)]);
    }
    s += poly(small, `fill="${PINK}" stroke="#c2417f" stroke-width="2"`);
    s += circ(sx, sy, 5, `fill="${DARK}"`);
    s += arcArrow(sx, sy, 47, 236, 304, GOLD, 'h2bah', 4);
    return svg('0 0 220 200', s);
  }

  // Kettenfahrzeug, das Kettenstück am Boden ist gelb
  function svgBagger() {
    let s = arrowDefs();
    s += line(10, 144, 250, 144, `stroke="${SOFT}" stroke-width="2"`);
    for (let x = 20; x < 250; x += 20) s += line(x, 144, x - 8, 154, `stroke="${SOFT}" stroke-width="1.5"`);
    s += rect(84, 50, 96, 40, `rx="6" fill="${PINK}"`);
    s += rect(132, 24, 44, 30, `rx="5" fill="${VIOLET}"`);
    s += rect(52, 96, 156, 44, `rx="22" fill="none" stroke="${WHITE}" stroke-width="7"`);
    for (const x of [74, 112, 150, 186]) s += circ(x, 118, 13, `fill="${GEAR}" stroke="${GEARLN}" stroke-width="2"`);
    s += line(74, 140, 186, 140, `stroke="${GOLD}" stroke-width="8" stroke-linecap="round"`);
    s += arrow('M 196 40 L 240 40');
    return svg('0 0 260 166', s);
  }

  // Hand-Umriss aus Fingern, Daumen und Handfläche. daumenRechts: Daumen auf der rechten Bildseite.
  function handForm(fill, daumenRechts) {
    // Finger von der Daumenseite weg: Zeige-, Mittel-, Ring-, kleiner Finger
    const laengen = [52, 60, 54, 40], w = 15, gap = 4, x0 = 77;
    let s = '';
    laengen.forEach((h, i) => {
      const k = daumenRechts ? 3 - i : i;
      s += rect(x0 + k * (w + gap), 92 - h, w, h + 14, `rx="7.5" fill="${fill}"`);
    });
    s += rect(x0 - 2, 90, 4 * w + 3 * gap + 4, 62, `rx="16" fill="${fill}"`);
    const dx = daumenRechts ? x0 + 4 * w + 3 * gap + 6 : x0 - 6;
    s += `<g transform="rotate(${daumenRechts ? 38 : -38} ${dx} 128)">${rect(dx - 8, 84, 16, 50, `rx="8" fill="${fill}"`)}</g>`;
    return s;
  }

  // Handabdruck an der Wand: Finger oben, Daumen links
  function svgHandabdruck() {
    let s = rect(20, 8, 184, 176, `rx="8" fill="rgba(255,255,255,.05)" stroke="${VIOLET}" stroke-width="2"`);
    s += handForm(PINK, false);
    return svg('0 0 224 192', s);
  }

  // Tasse vor einem Wandspiegel, Henkel nach rechts
  function svgTasse() {
    let s = rect(40, 10, 160, 100, `rx="6" fill="rgba(255,255,255,.08)" stroke="${SOFT}" stroke-width="5"`);
    s += tx(120, 34, 'Spiegel', 13);
    s += ttx(120, 92, '?', 46, GOLD);
    s += line(20, 172, 220, 172, `stroke="${SOFT}" stroke-width="3" stroke-linecap="round"`);
    s += `<path d="M 141 134 q 24 0 24 13 q 0 13 -24 13" fill="none" stroke="${PINK}" stroke-width="7" stroke-linecap="round"/>`;
    s += rect(97, 124, 46, 46, `rx="7" fill="${PINK}"`);
    return svg('0 0 240 184', s);
  }

  // Glücksrad mit 8 Feldern, Zahlen 1–8 im Uhrzeigersinn, fester Zeiger oben
  function svgGluecksrad() {
    const cx = 110, cy = 118, R = 80;
    const p = (r, deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
    let s = arrowDefs();
    for (let i = 0; i < 8; i++) {
      const [x0, y0] = p(R, i * 45 - 22.5), [x1, y1] = p(R, i * 45 + 22.5);
      s += `<path d="M ${cx} ${cy} L ${f1(x0)} ${f1(y0)} A ${R} ${R} 0 0 1 ${f1(x1)} ${f1(y1)} Z" fill="${i % 2 ? 'rgba(255,122,182,.28)' : CYANF}" stroke="${WHITE}" stroke-width="2"/>`;
      const [tx0, ty0] = p(54, i * 45);
      s += tx(tx0, ty0 + 7, i + 1, 20);
    }
    s += circ(cx, cy, 9, `fill="${WHITE}"`);
    s += poly([[cx, 44], [cx - 12, 14], [cx + 12, 14]], `fill="${GOLD}" stroke="${DARK}" stroke-width="1.5"`);
    s += arcArrow(cx, cy, 94, 32, 78);
    return svg('0 0 220 206', s);
  }

  // Schachbrett, unten rechts ein helles Feld
  function svgSchachbrett() {
    const x0 = 20, y0 = 20, c = 20;
    let s = '';
    for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) s += rect(x0 + k * c, y0 + r * c, c, c, `fill="${(r + k) % 2 === 0 ? '#f3f4ff' : '#5b4b9a'}"`);
    s += rect(x0, y0, 8 * c, 8 * c, `fill="none" stroke="${GOLD}" stroke-width="3"`);
    return svg('0 0 200 200', s);
  }

  // Kugel von der Seite mit schrägem Schnitt neben der Mitte
  function svgKugel() {
    let s = circ(110, 98, 70, `fill="rgba(255,122,182,.22)" stroke="${PINK}" stroke-width="3"`);
    s += circ(110, 98, 4, `fill="${WHITE}"`);
    s += line(52, 18, 196, 129, `stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 7" stroke-linecap="round"`);
    s += tx(190, 160, 'Schnitt', 14);
    s += tx(110, 122, 'Mitte', 12);
    return svg('0 0 220 180', s);
  }

  // Zwei verbundene Spritzen: links dick (Kolben wird gedrückt), rechts dünn
  function svgSpritzen() {
    let s = arrowDefs();
    // Schlauch
    s += `<path d="M 62 150 V 166 H 196 V 150" fill="none" stroke="${CYAN}" stroke-width="9" stroke-linejoin="round"/>`;
    // dicke Spritze
    s += rect(30, 92, 64, 58, `fill="rgba(34,211,238,.45)"`);
    s += rect(30, 46, 64, 104, `fill="none" stroke="${WHITE}" stroke-width="3"`);
    s += rect(30, 82, 64, 10, `fill="${GOLD}"`);
    s += line(62, 82, 62, 26, `stroke="${GOLD}" stroke-width="5"`) + line(44, 26, 80, 26, `stroke="${GOLD}" stroke-width="6" stroke-linecap="round"`);
    // dünne Spritze
    s += rect(180, 112, 32, 38, `fill="rgba(34,211,238,.45)"`);
    s += rect(180, 46, 32, 104, `fill="none" stroke="${WHITE}" stroke-width="3"`);
    s += rect(180, 102, 32, 10, `fill="${GOLD}"`);
    s += line(196, 102, 196, 40, `stroke="${GOLD}" stroke-width="5"`) + line(184, 40, 208, 40, `stroke="${GOLD}" stroke-width="6" stroke-linecap="round"`);
    // Pfeile und Beschriftung
    s += arrow('M 112 30 L 112 62') + tx(140, 40, '2 cm', 14);
    s += arrow('M 232 84 L 232 52') + tx(240, 104, '?', 20);
    return svg('0 0 260 178', s);
  }

  // Zwei Walzen übereinander, dazwischen ein Blatt
  function svgWalzen() {
    let s = arrowDefs(DARK, 'h2bahd');
    s += line(16, 100, 224, 100, `stroke="${WHITE}" stroke-width="5" stroke-linecap="round"`);
    s += circ(120, 58, 40, `fill="${GEAR}" stroke="${GEARLN}" stroke-width="3"`) + circ(120, 58, 6, `fill="${DARK}"`);
    s += circ(120, 142, 40, `fill="${GEAR}" stroke="${GEARLN}" stroke-width="3"`) + circ(120, 142, 6, `fill="${DARK}"`);
    s += arcArrow(120, 58, 24, -70, 70, DARK, 'h2bahd', 4);
    s += tx(32, 88, '?', 20) + tx(208, 88, '?', 20);
    return svg('0 0 240 190', s);
  }

  // Würfel in Schrägansicht, Blick entlang der Raumdiagonale auf eine Ecke
  function svgWuerfelEcke() {
    const F = [[70, 70], [150, 70], [150, 150], [70, 150]], B = F.map(([x, y]) => [x + 40, y - 40]);
    const ln = `stroke="${WHITE}" stroke-width="3" stroke-linecap="round"`, hid = `stroke="${SOFT}" stroke-width="2" stroke-dasharray="5 5"`;
    let s = poly(F, `fill="${CYANF}" stroke="none"`) + poly([F[0], F[1], B[1], B[0]], `fill="rgba(34,211,238,.28)"`) + poly([F[1], B[1], B[2], F[2]], `fill="rgba(34,211,238,.1)"`);
    s += poly(F, `fill="none" ${ln}`);
    s += line(...F[0], ...B[0], ln) + line(...F[1], ...B[1], ln) + line(...F[2], ...B[2], ln) + line(...B[0], ...B[1], ln) + line(...B[1], ...B[2], ln);
    s += line(...F[3], ...B[3], hid) + line(...B[3], ...B[0], hid) + line(...B[3], ...B[2], hid);
    // Blicklinie: vordere untere linke Ecke → hintere obere rechte Ecke
    s += line(44, 176, 190, 30, DASH);
    s += circ(70, 150, 6, `fill="${GOLD}"`) + circ(190, 30, 6, `fill="${GOLD}"`);
    // Auge
    s += `<path d="M 10 190 Q 28 172 46 190 Q 28 208 10 190 Z" fill="${WHITE}" stroke="${DARK}" stroke-width="1.5"/>` + circ(30, 189, 6, `fill="${DARK}"`);
    return svg('0 0 240 214', s);
  }

  // Zwei Wetterfahnen im Wind von links: A zeigt in den Wind, B mit dem Wind
  function svgWetterfahnen() {
    let s = arrowDefs(CYAN, 'h2bahc');
    const fahne = (cx, dir) => {
      // dir = -1: Spitze links, große Fläche rechts; dir = +1: gespiegelt
      let g = line(cx, 78, cx, 162, `stroke="${WHITE}" stroke-width="5" stroke-linecap="round"`);
      g += line(cx + dir * 40, 78, cx - dir * 28, 78, `stroke="${GOLD}" stroke-width="5" stroke-linecap="round"`);
      g += poly([[cx + dir * 54, 78], [cx + dir * 36, 68], [cx + dir * 36, 88]], `fill="${GOLD}"`);
      g += poly([[cx - dir * 20, 78], [cx - dir * 52, 52], [cx - dir * 52, 104]], `fill="${PINK}"`);
      g += circ(cx, 78, 5, `fill="${WHITE}" stroke="${DARK}" stroke-width="1.5"`);
      return g;
    };
    for (const y of [14, 28]) s += arrow(`M 96 ${y} L 250 ${y}`, CYAN, 'h2bahc', 3);
    s += tx(56, 27, 'Wind', 14);
    s += fahne(74, -1) + fahne(226, 1);
    s += line(150, 48, 150, 186, `stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="4 6"`);
    s += tx(74, 184, 'A', 18) + tx(226, 184, 'B', 18);
    return svg('0 0 300 192', s);
  }

  // Landkarte, auf der Osten oben ist
  function svgKarteOsten() {
    let s = arrowDefs();
    s += rect(34, 22, 172, 136, `rx="6" fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += `<path d="M 34 120 C 80 96 96 140 140 118 S 190 96 206 110" fill="none" stroke="${CYAN}" stroke-width="5" opacity=".6"/>`;
    s += `<path d="M 70 22 L 96 84 L 60 158" fill="none" stroke="${SOFT}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
    s += arrow('M 168 92 L 168 56') + tx(168, 46, 'Osten', 14);
    s += ttx(18, 96, '?', 22, GOLD) + ttx(222, 96, '?', 22, GOLD) + ttx(120, 180, '?', 22, GOLD);
    return svg('0 0 240 186', s);
  }

  QUIZ_ADD([
    // ================= Bilder: Drehen und Spiegeln =================
    { id: 'h2b-riesenrad', fam: 'riesenrad-gondel-aufrecht', cat: 'Bilder', type: 'choice',
      q: 'Der pinke Pfeil klebt fest auf dem Rad. Die Gondel mit dem gelben Fähnchen hängt frei beweglich am Rad. Das Rad dreht sich eine halbe Runde. Wohin zeigen danach Pfeil und Fähnchen?', svg: svgRiesenrad(),
      opts: ['Pfeil nach unten, Fähnchen nach oben', 'Beide nach unten', 'Beide nach oben', 'Pfeil nach oben, Fähnchen nach unten'], a: 0, falle: 'Beide nach unten', r: [2, 1, 2, 0, 0],
      ex: 'Der Pfeil sitzt fest auf dem Rad und dreht die halbe Runde mit – danach zeigt er nach unten. Die Gondel hängt frei und pendelt immer unter ihre Aufhängung, ihr Fähnchen bleibt oben.' },

    { id: 'h2b-gluecksrad', fam: 'gluecksrad-fester-zeiger', cat: 'Bilder', type: 'number',
      q: 'Das Rad dreht sich im Uhrzeigersinn um drei Felder weiter, der Zeiger oben bleibt fest. Auf welcher Zahl steht er dann?', svg: svgGluecksrad(),
      a: 6, falle: '4', r: [1, 1, 2, 0, 0],
      ex: 'Dreht das Rad im Uhrzeigersinn, rücken die Felder von links unter den Zeiger: erst die 8, dann die 7, dann die 6. Die 4 käme bei Gegenrichtung.' },

    { id: 'h2b-schachbrett', fam: 'schachbrett-vierteldrehung', cat: 'Bilder', type: 'choice',
      q: 'Unten rechts liegt ein helles Feld. Du drehst das Brett um eine Vierteldrehung. Welche Farbe liegt dann unten rechts?', svg: svgSchachbrett(),
      opts: ['Dunkel', 'Hell', 'Kommt auf die Richtung an'], a: 0, falle: 'Hell', r: [1, 1, 2, 0, 0],
      ex: 'Die beiden Nachbarecken des hellen Eckfelds sind dunkel. Egal wie herum du drehst: Eine dunkle Ecke wandert nach unten rechts.' },

    { id: 'h2b-tasse-spiegel', fam: 'spiegel-seite-bleibt', cat: 'Bilder', type: 'choice',
      q: 'Die Tasse steht vor dem Wandspiegel, Henkel nach rechts. Wohin zeigt der Henkel im Spiegelbild – von dir aus gesehen?', svg: svgTasse(),
      opts: ['Nach rechts', 'Nach links', 'Zu dir hin', 'Von dir weg'], a: 0, falle: 'Nach links', r: [1, 1, 2, 0, 0],
      ex: 'Der Spiegel zeigt jeden Punkt genau gegenüber: Was vor ihm rechts steht, erscheint auch rechts im Bild. Seitenverkehrt wirkt ein Spiegelbild nur, weil sich vorn und hinten umkehren.' },

    { id: 'h2b-handabdruck', fam: 'stempel-abdruck', cat: 'Bilder', type: 'choice',
      q: 'Abdruck einer Handfläche an der Wand: Finger nach oben, Daumen links. Welche Hand wurde an die Wand gedrückt?', svg: svgHandabdruck(),
      opts: ['Die rechte Hand', 'Die linke Hand', 'Das lässt sich nicht sagen'], a: 0, falle: 'Die linke Hand', r: [1, 1, 2, 0, 0],
      ex: 'Drückt man die rechte Hand an die Wand, liegt ihr Daumen links. Wer auf die eigene Handfläche schaut, sieht es spiegelverkehrt und tippt falsch.' },

    { id: 'h2b-karte-osten', fam: 'karte-verdreht', cat: 'Bilder', type: 'text',
      q: 'Auf dieser Karte ist Osten oben. An welchem Kartenrand liegt dann Norden: links, rechts oder unten?', svg: svgKarteOsten(),
      a: 'LINKS', accept: ['LINKER RAND', 'LINKEN RAND', 'AM LINKEN RAND', 'LINKE SEITE', 'LINKER', 'LINKEN', 'LINKE'], falle: 'RECHTS', r: [1, 1, 2, 0, 0],
      ex: 'Im Uhrzeigersinn folgen Norden, Osten, Süden, Westen. Steht Osten oben, liegt Norden eine Vierteldrehung davor – links. Rechts liegt Süden.' },

    // ================= Bilder: Ansichten =================
    { id: 'h2b-wimpel', fam: 'drehkoerper-wimpel', cat: 'Bilder', type: 'choice',
      q: 'Der dreieckige Wimpel dreht sich blitzschnell um seine Stange. Welchen Körper scheint er dabei zu bilden?', svg: svgWimpel(),
      opts: ['Zwei Kegel, Boden an Boden', 'Einen Kegel', 'Eine Kugel', 'Einen Zylinder'], a: 0, falle: 'Einen Kegel', r: [1, 2, 1, 0, 0],
      ex: 'Die Wimpelspitze beschreibt den größten Kreis, zur Stange hin wird es oben und unten schmaler: zwei Kegel. Ein einzelner hätte nur eine Spitze.' },

    { id: 'h2b-wuerfelecke', fam: 'wuerfel-umriss-ecke', cat: 'Bilder', type: 'choice',
      q: 'Du schaust genau auf eine Ecke des Würfels, die gegenüberliegende Ecke liegt exakt dahinter. Welchen Umriss siehst du?', svg: svgWuerfelEcke(),
      opts: ['Ein Sechseck', 'Ein Dreieck', 'Ein Quadrat', 'Eine Raute'], a: 0, falle: 'Ein Dreieck', r: [1, 2, 1, 0, 0],
      ex: 'Die zwei Ecken auf der Blicklinie fallen in die Mitte, die sechs übrigen bilden den Rand: ein Sechseck. Drei sichtbare Flächen machen kein Dreieck.' },

    { id: 'h2b-kugelschnitt', fam: 'kugel-schnittflaeche', cat: 'Bilder', type: 'choice',
      q: 'Eine Holzkugel wird mit einem ebenen Schnitt schräg zersägt – nicht durch die Mitte. Welche Form hat die Schnittfläche?', svg: svgKugel(),
      opts: ['Ein Kreis', 'Ein Oval', 'Ein Halbkreis', 'Kommt auf den Winkel an'], a: 0, falle: 'Ein Oval', r: [1, 1, 2, 0, 0],
      ex: 'Eine Kugel ist nach allen Seiten gleich: Jeder ebene Schnitt ergibt einen Kreis, egal wie schräg. Außerhalb der Mitte wird er nur kleiner, nie oval.' },

    // ================= Bilder: Mechanik =================
    { id: 'h2b-karussell', fam: 'karussell-runde-gleich', cat: 'Bilder', type: 'choice',
      q: 'Blick von oben aufs Karussell: Ein Kind sitzt innen, eins außen. Welches braucht für eine volle Runde länger?', svg: svgKarussell(),
      opts: ['Beide gleich lang', 'Das Kind außen', 'Das Kind innen'], a: 0, falle: 'Das Kind außen', r: [1, 1, 2, 0, 0],
      ex: 'Beide sitzen auf derselben Scheibe und kommen gleichzeitig wieder vorn an. Das äußere Kind legt den weiteren Weg zurück, ist dafür aber schneller.' },

    { id: 'h2b-klammer', fam: 'hebel-nicht-gekreuzt', cat: 'Bilder', type: 'choice',
      q: 'Zwischen den zwei Armen sitzt ein Drehpunkt, an dem beide anliegen; die Arme kreuzen sich nicht. Du drückst links zusammen. Was machen die Spitzen rechts?', svg: svgKlammer(),
      opts: ['Sie gehen auseinander', 'Sie gehen zusammen', 'Sie bewegen sich nicht'], a: 0, falle: 'Sie gehen zusammen', r: [1, 1, 2, 0, 0],
      ex: 'Jeder Arm kippt wie eine Wippe über den Drehpunkt: Geht er links nach innen, geht er rechts nach außen – wie bei einer Wäscheklammer. Zusammen gingen die Spitzen, wenn sich die Arme kreuzten (Schere) oder der Drehpunkt hinten säße (Pinzette).' },

    { id: 'h2b-zahnkranz', fam: 'zahnkranz-innen', cat: 'Bilder', type: 'choice',
      q: 'Das kleine Rad dreht sich auf einer festen Achse im Uhrzeigersinn und greift innen in den Zahnkranz. Wie herum dreht sich der Zahnkranz?', svg: svgZahnkranz(),
      opts: ['Im Uhrzeigersinn', 'Gegen den Uhrzeigersinn'], a: 0, falle: 'Gegen den Uhrzeigersinn', r: [1, 2, 1, 0, 0],
      ex: 'An der Berührstelle laufen die Zähne beider Räder in dieselbe Richtung. Weil das kleine Rad innen sitzt, dreht der Kranz gleich herum – nicht dagegen.' },

    { id: 'h2b-walzen', fam: 'zahnstange-richtung', cat: 'Bilder', type: 'choice',
      q: 'Die obere Walze dreht sich im Uhrzeigersinn, die untere wird nur vom Blatt mitgenommen. Wohin läuft das Blatt, und wie dreht sich die untere Walze?', svg: svgWalzen(),
      opts: ['Nach links, untere gegen den Uhrzeigersinn', 'Nach rechts, untere gegen den Uhrzeigersinn', 'Nach links, untere im Uhrzeigersinn', 'Nach rechts, untere im Uhrzeigersinn'], a: 0, falle: 'Nach rechts, untere gegen den Uhrzeigersinn', r: [2, 1, 2, 0, 0],
      ex: 'Im Uhrzeigersinn läuft die Unterseite der oberen Walze nach links – dort liegt das Blatt, es läuft also nach links. Es nimmt die Oberseite der unteren Walze nach links mit: Sie dreht sich gegen den Uhrzeigersinn.' },

    { id: 'h2b-baggerkette', fam: 'rollen-brett', cat: 'Bilder', type: 'choice',
      q: 'Das Kettenfahrzeug fährt nach rechts, nichts rutscht. Wie schnell bewegt sich das gelbe Kettenstück in diesem Moment über den Boden?', svg: svgBagger(),
      opts: ['Gar nicht', 'So schnell wie das Fahrzeug', 'Doppelt so schnell', 'Halb so schnell'], a: 0, falle: 'So schnell wie das Fahrzeug', r: [1, 1, 2, 0, 0],
      ex: 'Solange die Kette am Boden liegt, haftet sie dort und steht still – das Fahrzeug rollt darüber hinweg. Dafür läuft das obere Kettenstück doppelt so schnell nach vorn.' },

    { id: 'h2b-wetterfahne', fam: 'wetterfahne-wind', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Der Wind weht von links. Beide Wetterfahnen drehen sich frei um ihren Mast. Welche steht richtig im Wind?', svg: svgWetterfahnen(),
      opts: ['A', 'B', 'Keine von beiden'], a: 0, falle: 'B', r: [1, 2, 1, 0, 0],
      ex: 'Der Wind drückt die große Fläche nach hinten weg. Deshalb zeigt die Spitze dorthin, woher der Wind kommt – wie bei A.' },

    { id: 'h2b-spritzen', fam: 'kolben-flaeche-weg', cat: 'Bilder', type: 'number',
      q: 'Der dicke Kolben hat die vierfache Fläche des dünnen. Du drückst ihn 2 cm hinein. Wie viele cm fährt der dünne heraus?', svg: svgSpritzen(),
      a: 8, r: [1, 1, 1, 1, 0],
      ex: 'Das verdrängte Wasser muss in die dünne Spritze. Dort ist die Fläche viermal kleiner, also braucht dieselbe Menge die vierfache Strecke: 8 cm.' },

    // ================= Sprache: Doppelbedeutung =================
    { id: 'h2b-fernglas', fam: 'satz-doppeldeutig', cat: 'Sprache', type: 'choice',
      q: '„Lena beobachtet den Nachbarn mit dem Fernglas.“ Legt dieser Satz eindeutig fest, wer das Fernglas hat?',
      opts: ['Nein, es kann jeder der beiden sein', 'Ja, Lena', 'Ja, der Nachbar'], a: 0, falle: 'Ja, Lena', r: [1, 1, 2, 0, 0],
      ex: '„Mit dem Fernglas“ kann zu „beobachtet“ gehören (Lena schaut hindurch) oder zu „den Nachbarn“ (er hält es). Der Satz legt sich nicht fest.' },

    { id: 'h2b-abtauen', fam: 'auf-ab-gleichbedeutend', cat: 'Sprache', type: 'choice',
      q: '„Auf“ und „ab“ sind Gegensätze. Bei welchem Wortpaar bedeuten beide Wörter trotzdem fast dasselbe?',
      opts: ['auftauen – abtauen', 'aufsteigen – absteigen', 'aufbauen – abbauen', 'aufrüsten – abrüsten'], a: 0, r: [1, 2, 0, 0, 0],
      ex: 'Ob das Eis auftaut oder abtaut: Es schmilzt. Bei den anderen Paaren kehrt „ab“ die Bedeutung um – hinauf und hinunter, errichten und zerlegen, mehr und weniger.' },

    { id: 'h2b-verhoeren', fam: 'verb-mit-sich-anders', cat: 'Sprache', type: 'text',
      q: 'Welches Verb bedeutet „einen Verdächtigen befragen“ – und mit „sich“ davor „etwas falsch verstehen“?',
      a: 'VERHÖREN', accept: ['VERHOEREN', 'SICH VERHÖREN'], r: [1, 2, 0, 0, 0],
      ex: 'Die Polizei verhört den Verdächtigen; wer sich verhört, hat etwas falsch gehört. „Vernehmen“ passt nur zur ersten Bedeutung.' },

    { id: 'h2b-schlagen', fam: 'w-verb-drei-bedeutungen', cat: 'Sprache', type: 'text',
      q: 'Welches Verb passt zu allen vier Wörtern?' + seq(['Alarm', 'Wurzeln', 'Brücken', 'Purzelbäume']),
      a: 'SCHLAGEN', r: [1, 2, 0, 0, 0],
      ex: 'Alarm schlagen, Wurzeln schlagen, Brücken schlagen, Purzelbäume schlagen. „Bauen“ passt nur zu Brücken, „ziehen“ nur zu Wurzeln.' },

    { id: 'h2b-unkosten', fam: 'un-kein-gegenteil', cat: 'Sprache', type: 'text',
      q: 'Meist kehrt „Un-“ ein Wort ins Gegenteil. Welches Wort für Ausgaben bleibt aber auch mit „Un-“ davor ein Wort für Ausgaben?',
      a: 'KOSTEN', accept: ['UNKOSTEN', 'DIE KOSTEN'], r: [1, 2, 0, 0, 0],
      ex: 'Unkosten sind kein Gegenteil von Kosten, sondern ebenfalls Kosten – meist zusätzliche, ungeliebte. Hier verneint „Un-“ nicht, ähnlich wie bei Unwetter oder Unmenge.' },

    { id: 'h2b-hassliebe', fam: 'gegensatz-im-kompositum', cat: 'Sprache', type: 'text',
      q: 'Welches Hauptwort für ein zwiespältiges Gefühl ist aus zwei gegensätzlichen Gefühlen zusammengesetzt?',
      a: 'HASSLIEBE', accept: ['ANGSTLUST'], r: [1, 2, 0, 0, 0],
      ex: 'Hass + Liebe = Hassliebe: zwei gegensätzliche Gefühle in einem Wort (auch „Angstlust“ zählt). „Bittersüß“ besteht aus Geschmacksrichtungen, nicht aus Gefühlen.' },

    // ================= Sprache: Wortspiele mit Dreh =================
    { id: 'h2b-nimmer', fam: 'anfang-weg-gegenteil', cat: 'Sprache', type: 'text',
      q: 'Streiche den ersten Buchstaben eines Wortes für „niemals“ – übrig bleibt genau das Gegenteil. Welches Wort bleibt übrig?',
      a: 'IMMER', r: [1, 2, 0, 0, 0],
      ex: 'Aus „nimmer“ wird ohne das N „immer“ – das Gegenteil von niemals. „Keinmal“ ergäbe nur „einmal“, „nie“ gar kein Wort.' },

    { id: 'h2b-kuhmilch', fam: 's2c-kompositum-tausch', cat: 'Sprache', type: 'text',
      q: 'Vertausche die beiden Wortteile im Namen eines Bauernhoftiers – und du erhältst, was es liefert. Welches Wort mit acht Buchstaben entsteht?',
      a: 'KUHMILCH', r: [1, 2, 0, 0, 0],
      ex: 'Aus der Milchkuh wird die Kuhmilch. Beim Milchschaf klappt der Tausch auch, aber „Schafmilch“ hat zehn Buchstaben.' },

    { id: 'h2b-bonbon', fam: 'wort-verdoppeln', cat: 'Sprache', type: 'text',
      q: 'Verdopple einen Kassenzettel – und du erhältst eine Süßigkeit. Welche?',
      a: 'BONBON', accept: ['BONBONS', 'EIN BONBON'], r: [1, 2, 0, 0, 0],
      ex: 'Der Kassenzettel heißt auch Bon. Zweimal hintereinander geschrieben wird daraus das Bonbon.' },

    // ================= Sprache: versteckte Wörter =================
    { id: 'h2b-siebenacht', fam: 'zahlwoerter-kette-versteckt', cat: 'Sprache', type: 'text',
      q: 'Schreibe die Zahlwörter von eins bis zwölf ohne Lücke hintereinander. Welche Tageszeit versteckt sich in dieser Buchstabenkette?',
      a: 'NACHT', accept: ['DIE NACHT'], r: [1, 2, 0, 1, 0],
      ex: 'Bei „…siebenacht…“ treffen das N von sieben und die acht aufeinander: N-A-C-H-T. Morgen, Mittag und Abend stecken nirgends in der Kette.' },

    { id: 'h2b-jason', fam: 'monate-initialen-name', cat: 'Sprache', type: 'text',
      q: 'Die Anfangsbuchstaben von fünf aufeinanderfolgenden Monaten ergeben einen Männernamen. Welchen?',
      a: 'JASON', r: [2, 1, 0, 1, 0],
      ex: 'Juli, August, September, Oktober, November: J-A-S-O-N. Keine andere Fünferfolge der Monate ergibt einen Namen.' },
  ]);
})();

// ---- show2l.js ----
(function () {
  // Paket show2l – Abend-Show, Akt 2 (Quote 55–35 %), Kategorie Logik:
  // Denkfallen – Schlussfolgerungen, Wahrheit/Lüge in kurz, Wahrscheinlichkeits-Intuition,
  // Reihenfolgen mit höchstens drei Namen. Ein Gedanke je Frage, keine Rechenketten.
  // `falle` = typische Falschantwort (bei Auswahl: Text der verlockenden Option).
  QUIZ_ADD([
    // ===== Schlussfolgerungen =====
    { id: 'h2l-zweitbester', fam: 'ko-zweitbester', cat: 'Logik', type: 'choice',
      q: 'Acht verschieden starke Spieler losen ein K.-o.-Turnier aus, der Stärkere gewinnt jedes Spiel. Zweiter wird, wer das Finale verliert. Was ist <b>sicher</b>?',
      opts: ['Der Beste wird Erster', 'Der Zweitbeste wird Zweiter', 'Beides', 'Keins von beiden'], a: 0, falle: 'Beides', r: [1, 1, 2, 0, 0],
      ex: 'Der Beste schlägt jeden. Der Zweitbeste erreicht das Finale aber nur, wenn das Los ihn bis dahin vom Besten fernhält – sonst scheidet er früher aus.' },
    { id: 'h2l-gewinnt-meist', fam: 'nicht-transitiv-gewinnt', cat: 'Logik', type: 'choice',
      q: 'Beim Tischtennis gewinnt Ina meistens gegen Tom, und Tom gewinnt meistens gegen Ole. Was folgt daraus <b>sicher</b>?',
      opts: ['Ina schlägt Ole meistens', 'Ole schlägt Ina meistens', 'Ina und Ole sind gleich gut', 'Nichts davon'], a: 3, falle: 'Ina schlägt Ole meistens', r: [1, 1, 2, 0, 0],
      ex: 'Wer meist gewinnt, ergibt keine Rangfolge – Ole kann Ina trotzdem meist schlagen: Stein schlägt Schere, Schere schlägt Papier, doch Papier schlägt Stein.' },
    { id: 'h2l-schnitt-vierzig', fam: 'durchschnitt-mindestens-einer', cat: 'Logik', type: 'choice',
      q: 'Drei Schwestern sind im Durchschnitt 40 Jahre alt. Was gilt <b>sicher</b> für mindestens eine von ihnen?',
      opts: ['Sie ist mindestens 40', 'Sie ist genau 40', 'Sie ist jünger als 40', 'Sie ist älter als 40'], a: 0, falle: 'Sie ist älter als 40', r: [2, 1, 2, 0, 0],
      ex: 'Wären alle drei unter 40, läge auch der Schnitt unter 40. Älter oder jünger als 40 muss aber keine sein – alle drei können genau 40 sein.' },
    { id: 'h2l-geburtsmonat', fam: 'geburtstag-ohne-jahr', cat: 'Logik', type: 'choice',
      q: 'Ina hat im März Geburtstag, Tom im Mai. Wer von beiden ist älter?',
      opts: ['Kann man nicht wissen', 'Ina', 'Tom'], a: 0, falle: 'Ina', r: [1, 1, 2, 0, 0],
      ex: 'Der Geburtsmonat verrät nichts über das Geburtsjahr. Ina kann 20 sein und Tom 60 – oder umgekehrt.' },
    { id: 'h2l-nur-wenn', fam: 'bejahung-des-nachsatzes', cat: 'Logik', type: 'choice',
      q: 'Opa singt nur, wenn er badet – das gilt ausnahmslos. Was folgt daraus <b>sicher</b>?',
      opts: ['Singt er, dann badet er', 'Badet er, dann singt er', 'Beides', 'Keins von beiden'], a: 0, falle: 'Beides', r: [1, 1, 2, 0, 0],
      ex: '„Nur wenn“ nennt eine Bedingung fürs Singen, keine Garantie: Ohne Bad kein Gesang. Baden kann Opa aber auch, ohne zu singen.' },
    { id: 'h2l-fuenf-zeugen', fam: 'zeugen-verschiedene-taeter', cat: 'Logik', type: 'number',
      q: 'Einen Einbruch hat eine einzige Person verübt. Fünf Zeugen nennen als Täter fünf verschiedene Personen. Wie viele Zeugen irren sich mindestens?',
      a: 4, r: [1, 1, 1, 0, 0],
      ex: 'Nur einer kann der Täter sein, also hat höchstens ein Zeuge recht. Mindestens vier irren sich – es können auch alle fünf danebenliegen.' },
    { id: 'h2l-ja-nein-fragen', fam: 'ja-nein-halbieren', cat: 'Logik', type: 'number',
      q: 'Ich denke mir eine ganze Zahl von 1 bis 8 und antworte ehrlich mit Ja oder Nein. Wie viele Fragen brauchst du bei bester Taktik höchstens, bis du sie kennst?',
      a: 3, falle: '7', r: [1, 1, 2, 0, 0],
      ex: 'Jede Frage halbiert die Auswahl: „Größer als 4?“ lässt 4 Zahlen übrig, dann 2, dann 1. Einzeln abfragen („Ist es die 1?“) bräuchte bis zu 7 Fragen.' },
    { id: 'h2l-bruder-schwester', fam: 'jeder-hat-bruder-und-schwester', cat: 'Logik', type: 'number',
      q: 'Eine Familie hat Kinder, und jedes von ihnen hat mindestens einen Bruder und mindestens eine Schwester. Wie viele Kinder sind es mindestens?',
      a: 4, falle: '3', r: [1, 1, 2, 0, 0],
      ex: 'Ein Junge braucht einen Bruder, ein Mädchen eine Schwester – also mindestens zwei Jungen und zwei Mädchen. Bei drei Kindern ginge eines leer aus.' },

    // ===== Wahrheit und Lüge in kurz =====
    { id: 'h2l-hat-gesagt', fam: 'immer-luegner-aussage', cat: 'Logik', type: 'choice',
      q: 'Udo lügt immer. Er behauptet: „Tom hat mir gesagt, dass er selbst krank ist.“ Ist Tom krank?',
      opts: ['Kann man nicht wissen', 'Nein', 'Ja'], a: 0, falle: 'Nein', r: [1, 1, 2, 0, 0],
      ex: 'Gelogen ist nur, dass Tom das gesagt hat. Über Toms Gesundheit verrät die Lüge nichts – er kann krank sein, ohne es Udo erzählt zu haben.' },
    { id: 'h2l-beide-sagen', fam: 'beide-sagen-genau-einer', cat: 'Logik', type: 'choice',
      q: 'Zwei Schwestern: Jede sagt immer die Wahrheit oder lügt immer. Beide sagen: „Genau eine von uns beiden lügt.“ Wer lügt?',
      opts: ['Beide', 'Genau eine', 'Keine', 'Kann man nicht wissen'], a: 0, falle: 'Genau eine', r: [2, 1, 2, 0, 0],
      ex: 'Wäre der Satz wahr, gäbe es genau eine Lügnerin – und die hätte etwas Wahres gesagt. Also ist er falsch, und weil ihn beide sagen, lügen beide.' },
    { id: 'h2l-montags-luegner', fam: 'ritter-selbstauskunft', cat: 'Logik', type: 'choice',
      q: 'Tom lügt montags immer und an allen anderen Tagen nie. An welchen Tagen kann er den Satz sagen: „Heute ist Montag“?',
      opts: ['An keinem Tag', 'Nur montags', 'An allen außer montags', 'An jedem Tag'], a: 0, falle: 'Nur montags', r: [2, 1, 2, 0, 0],
      ex: 'Montags wäre der Satz wahr – da lügt Tom aber. An den anderen Tagen wäre er gelogen – da sagt Tom die Wahrheit. Der Satz passt also nie.' },
    { id: 'h2l-mindestens-katzen', fam: 'verschachtelte-angaben', cat: 'Logik', type: 'number',
      q: 'Von drei Sätzen über Frau Kern stimmt genau einer: „Sie hat mindestens eine Katze.“ „Mindestens zwei.“ „Mindestens drei.“ Wie viele Katzen hat sie?',
      a: 1, r: [2, 1, 1, 0, 0],
      ex: 'Mit zwei Katzen wären zwei Sätze wahr, mit drei oder mehr alle drei, ohne Katze keiner. Nur bei genau einer Katze stimmt allein der erste Satz.' },
    { id: 'h2l-brueder-luegen', fam: 'alle-anderen-luegen', cat: 'Logik', type: 'number',
      q: 'Drei Brüder: Jeder sagt immer die Wahrheit oder lügt immer. Jeder behauptet: „Meine beiden Brüder lügen.“ Wie viele der drei sagen die Wahrheit?',
      a: 1, r: [2, 1, 1, 0, 0],
      ex: 'Lügen alle drei, wäre der Satz wahr – Widerspruch. Zwei oder drei Ehrliche würden einander Lügner nennen – das wäre gelogen. Bei genau einem Ehrlichen passt alles: Sein Satz stimmt, und die beiden anderen lügen, denn einer ihrer Brüder ist ja ehrlich.' },
    { id: 'h2l-drei-becher', fam: 'schatzkisten-schilder', cat: 'Logik', type: 'number',
      q: 'Unter einem von drei Bechern liegt eine Münze, nur eine Aufschrift stimmt. Becher 1: „Hier.“ Becher 2: „Nicht hier.“ Becher 3: „Nicht unter 1.“ Wo liegt sie?',
      a: 2, r: [2, 1, 1, 0, 0],
      ex: 'Läge sie unter Becher 1 oder Becher 3, wären jeweils zwei Aufschriften wahr. Liegt sie unter Becher 2, stimmt allein die dritte.' },
    { id: 'h2l-genau-ein-satz', fam: 'gleichwertige-saetze', cat: 'Logik', type: 'text',
      q: 'Genau einer dieser drei Sätze stimmt: „Heute ist Montag.“ „Gestern war Sonntag.“ „Morgen ist Mittwoch.“ Welcher Wochentag ist heute?',
      a: 'DIENSTAG', falle: 'MONTAG', r: [2, 1, 1, 0, 0],
      ex: 'Die ersten beiden Sätze sagen dasselbe – sie sind zusammen wahr oder zusammen falsch. Stimmen darf nur einer, also der dritte: Heute ist Dienstag.' },
    { id: 'h2l-weder-noch', fam: 'verneinung-und', cat: 'Logik', type: 'text',
      q: 'Kai lügt immer: „Mein Auto ist weder rot noch blau.“ Ina lügt nie: „Kais Auto ist nicht rot.“ Welche Farbe hat Kais Auto?',
      a: 'BLAU', accept: ['BLAUES', 'BLAUE'], r: [2, 1, 1, 0, 0],
      ex: 'Kais Satz ist falsch, das Auto ist also rot oder blau. Ina schließt Rot aus – es bleibt Blau.' },

    // ===== Wahrscheinlichkeits-Intuition =====
    { id: 'h2l-pasch', fam: 'pasch-chance', cat: 'Logik', type: 'choice',
      q: 'Du wirfst zwei normale Würfel. Wie groß ist die Chance auf einen Pasch – also zweimal dieselbe Augenzahl, egal welche?',
      opts: ['1 von 6', '1 von 36', '1 von 12', '1 von 18'], a: 0, falle: '1 von 36', r: [1, 1, 2, 0, 0],
      ex: 'Der erste Würfel darf alles zeigen, der zweite muss nur dazu passen: 1 von 6. Die 1 von 36 gilt für einen bestimmten Pasch, etwa zwei Sechsen.' },
    { id: 'h2l-hoeher-wuerfeln', fam: 'gleichstand-frisst-chance', cat: 'Logik', type: 'choice',
      q: 'Du und ein Freund werft je einmal einen normalen Würfel. Die höhere Augenzahl gewinnt; bei gleicher Augenzahl gewinnt keiner, und es wird nicht neu gewürfelt. Wie groß ist die Chance, dass du gewinnst?',
      opts: ['Unter 50 %', 'Genau 50 %', 'Über 50 %'], a: 0, falle: 'Genau 50 %', r: [1, 1, 2, 0, 0],
      ex: 'Bei gleicher Augenzahl gewinnt keiner – das passiert in 6 von 36 Fällen. Die übrigen 30 teilt ihr euch: 15 von 36, also knapp 42 % für jeden.' },
    { id: 'h2l-produkt-gerade', fam: 'produkt-meist-gerade', cat: 'Logik', type: 'choice',
      q: 'Du wirfst zwei normale Würfel und multiplizierst die beiden Augenzahlen. Ist das Ergebnis eher gerade oder eher ungerade?',
      opts: ['Eher gerade', 'Eher ungerade', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Beides gleich wahrscheinlich', r: [1, 1, 2, 0, 0],
      ex: 'Ungerade wird das Produkt nur, wenn beide Würfel ungerade zeigen – das ist einer von vier Fällen. In drei von vier Fällen ist es gerade.' },
    { id: 'h2l-lose-reihenfolge', fam: 'los-reihenfolge-egal', cat: 'Logik', type: 'choice',
      q: 'Im Hut liegen zehn Lose, nur eines gewinnt. Zehn Leute ziehen nacheinander, geöffnet wird erst am Schluss. Wer hat die beste Gewinnchance?',
      opts: ['Alle dieselbe', 'Wer zuerst zieht', 'Wer zuletzt zieht', 'Wer in der Mitte zieht'], a: 0, falle: 'Wer zuerst zieht', r: [1, 1, 2, 0, 0],
      ex: 'Jeder hält am Ende eines der zehn Lose, und jedes ist gleich wahrscheinlich das Gewinnlos: 1 von 10. Die Reihenfolge beim Ziehen ändert daran nichts.' },
    { id: 'h2l-partner-los', fam: 'partner-auslosung', cat: 'Logik', type: 'choice',
      q: 'Du, dein bester Freund und zwei weitere werdet per Los in zwei Zweierteams aufgeteilt. Wie groß ist die Chance, dass ihr beide zusammenspielt?',
      opts: ['1 von 3', '1 von 2', '1 von 4', '1 von 6'], a: 0, falle: '1 von 2', r: [1, 1, 2, 0, 0],
      ex: 'Dein Partner ist einer der drei anderen, jeder mit gleicher Chance: 1 von 3. Die zwei Teams verleiten zu 1 von 2, die vier Leute zu 1 von 4.' },
    { id: 'h2l-regen-wochenende', fam: 'sechs-wuerfe-keine-garantie', cat: 'Logik', type: 'number',
      q: 'Regenrisiko: Samstag 50 %, Sonntag 50 %, unabhängig voneinander. Wie viel Prozent beträgt die Chance, dass es an mindestens einem der beiden Tage regnet?',
      a: 75, falle: '100', r: [1, 1, 2, 0, 0],
      ex: 'Vier gleich wahrscheinliche Fälle: Regen an beiden Tagen, nur Samstag, nur Sonntag, an keinem. Nur einer bleibt trocken – also 75 %, nicht 100 %.' },

    // ===== Reihenfolgen =====
    { id: 'h2l-abstand-alter', fam: 'abstand-ueber-mitte', cat: 'Logik', type: 'number',
      q: 'Ina ist 3 Jahre älter als Tom und 5 Jahre jünger als Ole. Wie viele Jahre liegen zwischen Tom und Ole?',
      a: 8, falle: '2', r: [1, 0, 2, 1, 0],
      ex: 'Ina liegt in der Mitte: Tom ist 3 Jahre jünger als sie, Ole 5 Jahre älter. Die Abstände zeigen in verschiedene Richtungen, also 3 + 5 = 8.' },
    { id: 'h2l-ringschluss', fam: 'ringschluss-reihenfolge', cat: 'Logik', type: 'number',
      q: 'Drei Sätze: „Ina ist älter als Tom.“ „Tom ist älter als Ole.“ „Ole ist älter als Ina.“ Wie viele davon können höchstens zugleich wahr sein?',
      a: 2, r: [1, 1, 1, 0, 0],
      ex: 'Alle drei zusammen ergäben einen Kreis: Ina wäre älter als sie selbst. Zwei gehen aber, etwa Ina vor Tom vor Ole – dann ist nur der dritte Satz falsch.' },
  ]);
})();

// ---- show2t.js ----
// Show-Paket Akt 2 · Zeit: Intuitionsfallen mit Kalender, Uhr, Dauer, Tempo und Alter – je ein Gedanke.
(function () {
  QUIZ_ADD([
    // ===== Tempo =====
    { id: 'h2t-schnitt-futsch', fam: 'schnitt-unerreichbar', cat: 'Zeit', type: 'choice',
      q: 'Du hast für 60 km genau eine Stunde Zeit. Die ersten 30 km fährst du nur mit 30 km/h. Wie schnell musst du die restlichen 30 km fahren, um es noch zu schaffen?',
      opts: ['Das ist nicht zu schaffen', '90 km/h', '120 km/h', '180 km/h'], a: 0, falle: '90 km/h', r: [1, 1, 2, 0, 0],
      ex: 'Die ersten 30 km mit 30 km/h dauern schon die ganze Stunde – für den Rest bleibt keine Zeit. 90 km/h wirkt richtig, weil (30 + 90) : 2 = 60 ist. Doch der Schnitt ist Gesamtstrecke durch Gesamtzeit: Den langsamen Teil fährst du länger, deshalb zählt er stärker.' },
    { id: 'h2t-halbzeit-im-lauf', fam: 'halbzeit-nicht-halbe-strecke', cat: 'Zeit', type: 'choice',
      q: 'Du läufst 10 km: die ersten 5 km in 30 Minuten, die zweiten 5 km in 20 Minuten. Wo bist du zur Halbzeit deiner Laufzeit?',
      opts: ['Noch vor der 5-km-Marke', 'Genau bei 5 km', 'Schon hinter 5 km'], a: 0, falle: 'Genau bei 5 km', r: [2, 1, 2, 1, 0],
      ex: 'Du läufst insgesamt 50 Minuten, die Halbzeit ist also nach 25 Minuten. Für die ersten 5 km brauchst du aber 30 Minuten – nach 25 Minuten bist du noch davor. Die halbe Zeit ist nicht die halbe Strecke.' },

    // ===== Kalender =====
    { id: 'h2t-52-wochen', fam: 'zweiundfuenfzig-wochen', cat: 'Zeit', type: 'choice',
      q: 'Heute ist der 1. März. Welches Datum ist in genau 52 Wochen?',
      opts: ['28. Februar', '1. März', '2. März', '29. Februar'], a: 0, falle: '1. März', r: [1, 1, 2, 1, 0],
      ex: '52 Wochen sind 364 Tage. Vom 1. März bis zum 28. Februar sind es immer genau 364 Tage – ein 29. Februar käme erst danach. Also ist es der 28. Februar.' },
    { id: 'h2t-maerz-wie-februar', fam: 'monatsanfang-wochentag', cat: 'Zeit', type: 'choice',
      q: 'In einem Jahr ohne Schalttag beginnt genau ein Monat am selben Wochentag wie der Monat direkt vor ihm. Welcher?',
      opts: ['März', 'Februar', 'Januar', 'April'], a: 0, r: [2, 1, 1, 0, 0],
      ex: 'Nur der Februar hat mit 28 Tagen genau vier Wochen. Deshalb fängt der März am selben Wochentag an wie der Februar.' },
    { id: 'h2t-halbjahre', fam: 'jahresmitte', cat: 'Zeit', type: 'choice',
      q: 'Das Jahr hat zwei Hälften zu je sechs Monaten: Januar bis Juni und Juli bis Dezember. Welche Hälfte hat mehr Tage?',
      opts: ['Die zweite Hälfte', 'Die erste Hälfte', 'Beide gleich viele', 'Gleich nur im Schaltjahr'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Der kurze Februar steckt in der ersten Hälfte: Sie hat 181 Tage, im Schaltjahr 182. Die zweite Hälfte hat immer 184.' },
    { id: 'h2t-tonne-dreimal', fam: 'alle-zwei-wochen-oder-monat', cat: 'Zeit', type: 'number',
      q: 'Die Papiertonne wird alle zwei Wochen am selben Wochentag geleert. Wie oft kann das in einem einzigen Kalendermonat höchstens passieren?',
      a: 3, falle: '2', r: [1, 1, 2, 0, 0],
      ex: 'Wird am 1. geleert, dann auch am 15. und am 29. – dreimal. Das klappt, weil fast jeder Monat länger ist als vier Wochen.' },
    { id: 'h2t-drei-kalendertage', fam: 'kalendertage-beruehrt', cat: 'Zeit', type: 'number',
      q: 'Eine Zugfahrt dauert genau 26 Stunden. Auf wie viele verschiedene Kalendertage kann sie sich höchstens verteilen?',
      a: 3, falle: '2', r: [1, 1, 2, 0, 0],
      ex: 'Abfahrt um 23 Uhr: eine Stunde am ersten Tag, 24 am zweiten, eine am dritten. 26 Stunden können also drei Kalendertage berühren.' },
    { id: 'h2t-jeden-zweiten-tag', fam: 'wochentage-ueberspringen', cat: 'Zeit', type: 'number',
      q: 'Du joggst jeden zweiten Tag. Diese Woche (Montag bis Sonntag) warst du viermal laufen. Wie oft läufst du in der nächsten Woche?',
      a: 3, r: [1, 1, 1, 1, 0],
      ex: 'Viermal geht nur mit Mo, Mi, Fr, So. Danach folgen Di, Do, Sa – dreimal. Sieben Tage gehen in Zweierschritten nicht auf.' },
    { id: 'h2t-urlaubswochen', fam: 'urlaubstage-wochen', cat: 'Zeit', type: 'number',
      q: 'Du arbeitest montags bis freitags und hast 30 Urlaubstage. Wie viele ganze Wochen kannst du damit freinehmen, wenn kein Feiertag hilft?',
      a: 6, falle: '4', r: [1, 0, 2, 1, 0],
      ex: 'Eine freie Woche kostet nur 5 Urlaubstage, das Wochenende ist ohnehin frei: 30 : 5 = 6 Wochen – nicht 4, wie „30 Tage“ klingt.' },
    { id: 'h2t-urlaub-am-stueck', fam: 'urlaubstage-wochen', cat: 'Zeit', type: 'number',
      q: 'Du arbeitest montags bis freitags und nimmst zehn Urlaubstage am Stück. Wie viele Tage hintereinander hast du dann höchstens frei (ohne Feiertage)?',
      a: 16, falle: '14', r: [1, 1, 2, 0, 0],
      ex: 'Urlaub von Montag bis Freitag der Folgewoche: Davor, dazwischen und danach liegt je ein freies Wochenende. 10 + 3 × 2 = 16 Tage.' },
    { id: 'h2t-jahr-zifferblatt', fam: 'jahr-als-zifferblatt', cat: 'Zeit', type: 'number',
      q: 'Ein Jahr wird auf ein Zifferblatt gelegt: Der Januar beginnt bei der 12, jeder Monat reicht bis zur nächsten Zahl. Bei welcher Zahl beginnt der Dezember?',
      a: 11, falle: '12', r: [1, 1, 2, 0, 0],
      ex: 'Der Januar reicht von der 12 bis zur 1, der Februar beginnt bei der 1, der März bei der 2 – jeder Monat beginnt eine Zahl vor seiner Nummer. Der Dezember, der 12. Monat, beginnt also bei der 11.' },

    // ===== Uhr und Dauer =====
    { id: 'h2t-bis-mitternacht', fam: 'mittag-mitternacht-anteil', cat: 'Zeit', type: 'choice',
      q: 'Seit 12 Uhr mittags ist doppelt so viel Zeit vergangen, wie noch bis Mitternacht bleibt. Wie spät ist es?',
      opts: ['20 Uhr', '18 Uhr', '16 Uhr', '21 Uhr'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Die 12 Stunden teilen sich im Verhältnis 2 : 1: 8 Stunden sind seit Mittag vergangen, 4 bleiben. Also 20 Uhr – bei 16 Uhr wäre es umgekehrt.' },
    { id: 'h2t-sanduhr', fam: 'sanduhr-umdrehen', cat: 'Zeit', type: 'choice',
      q: 'Eine Sanduhr läuft genau 5 Minuten. Nach 3 Minuten drehst du sie um. Wie lange dauert es jetzt, bis der ganze Sand wieder unten ist?',
      opts: ['3 Minuten', '2 Minuten', '5 Minuten', '8 Minuten'], a: 0, falle: '2 Minuten', r: [1, 1, 2, 0, 0],
      ex: 'Unten liegt der Sand von 3 Minuten. Nach dem Umdrehen ist genau dieser Sand oben – und braucht wieder 3 Minuten nach unten.' },
    { id: 'h2t-arbeitsanteil', fam: 'arbeitsanteil-woche', cat: 'Zeit', type: 'choice',
      q: 'Eine Woche hat 168 Stunden, eine volle Stelle 40 Arbeitsstunden. Welchen Anteil der ganzen Woche verbringt man damit bei der Arbeit?',
      opts: ['Weniger als ein Viertel', 'Genau ein Viertel', 'Etwa ein Drittel', 'Mehr als ein Drittel'], a: 0, falle: 'Etwa ein Drittel', r: [1, 0, 2, 1, 0],
      ex: 'Ein Viertel von 168 Stunden wären 42 – mehr als 40. Das gefühlte Drittel (8 von 24 Stunden) gilt nur an Arbeitstagen, nicht am Wochenende.' },
    { id: 'h2t-sekunden-minuten', fam: 'sekunden-stunde-minuten-tag', cat: 'Zeit', type: 'choice',
      q: 'Was ist mehr: die Sekunden einer Stunde oder die Minuten eines ganzen Tages?',
      opts: ['Die Sekunden einer Stunde', 'Die Minuten eines Tages', 'Beides gleich viele'], a: 0, r: [1, 1, 1, 1, 0],
      ex: 'Eine Stunde hat 60 × 60 = 3600 Sekunden, ein Tag nur 24 × 60 = 1440 Minuten. Es genügt der Vergleich: 60 ist mehr als 24.' },
    { id: 'h2t-halbe-stunden', fam: 'halbe-stunden-halber-tag', cat: 'Zeit', type: 'number',
      q: 'Ein Tag hat 24 Stunden. Wie viele halbe Stunden hat ein halber Tag?',
      a: 24, falle: '12', r: [1, 0, 2, 1, 0],
      ex: 'Ein halber Tag hat 12 Stunden, jede davon zwei halbe: 12 × 2 = 24. Das doppelte „halb“ hebt sich auf – weder 12 noch 6.' },
    { id: 'h2t-fuenfter-in-schlange', fam: 'wartezeit-bis-dran', cat: 'Zeit', type: 'number',
      q: 'Du bist der Fünfte in der Schlange, der Erste kommt gerade dran. Jeder braucht genau 3 Minuten. Nach wie vielen Minuten bist du an der Reihe?',
      a: 12, falle: '15', r: [1, 0, 2, 1, 0],
      ex: 'Vor dir sind nur vier Leute an der Reihe: 4 × 3 = 12 Minuten. Nach 15 Minuten bist du selbst schon fertig.' },

    // ===== Alter =====
    { id: 'h2t-doppelt-in-fuenf', fam: 'alter-zeitspanne-verdoppelt', cat: 'Zeit', type: 'choice',
      q: 'In 5 Jahren ist Mia doppelt so alt, wie sie vor 5 Jahren war. Wie alt ist Mia heute?',
      opts: ['15 Jahre', '10 Jahre', '20 Jahre', '25 Jahre'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Zwischen „vor 5“ und „in 5 Jahren“ liegen 10 Jahre. Verdoppelt sich das Alter in dieser Zeit, war Mia damals 10 – heute ist sie 15.' },
    { id: 'h2t-bruder-damals', fam: 'alter-damals-als', cat: 'Zeit', type: 'number',
      q: 'Mein Bruder ist 3 Jahre älter als ich. Als er so alt war, wie ich heute bin, war ich 10. Wie alt bin ich heute?',
      a: 13, r: [2, 1, 1, 0, 0],
      ex: 'Mein Bruder war vor genau 3 Jahren so alt wie ich heute. Damals war ich 10 – also bin ich jetzt 13 und er 16.' },
    { id: 'h2t-abstand-bleibt', fam: 'age-half', cat: 'Zeit', type: 'choice',
      q: 'Tom ist heute genau dreimal so alt wie seine Tochter Mia. Wie alt ist er in zehn Jahren, verglichen mit ihr?',
      opts: ['Weniger als dreimal so alt', 'Immer noch dreimal so alt', 'Mehr als dreimal so alt'], a: 0, falle: 'Immer noch dreimal so alt', r: [1, 1, 2, 0, 0],
      ex: 'Beide werden gleich viele Jahre älter, der Abstand bleibt – das Verhältnis schrumpft. Aus 30 und 10 werden 40 und 20: nur noch doppelt.' },
    { id: 'h2t-drittel-verheiratet', fam: 'drittel-verheiratet', cat: 'Zeit', type: 'number',
      q: 'Jana ist 36 Jahre alt. Genau ein Drittel ihres Lebens ist sie schon verheiratet. Wie alt war sie bei ihrer Hochzeit?',
      a: 24, falle: '12', r: [2, 0, 2, 0, 0],
      ex: 'Ein Drittel von 36 sind 12 Jahre Ehe. Geheiratet hat Jana also vor 12 Jahren – mit 24, nicht mit 12.' },
    { id: 'h2t-baby-schnitt', fam: 'schnitt-mit-nulltagen', cat: 'Zeit', type: 'number',
      q: 'Ein Paar ist im Durchschnitt 30 Jahre alt. Heute kommt sein erstes Kind zur Welt. Wie hoch ist jetzt das Durchschnittsalter der drei?',
      a: 20, r: [1, 1, 1, 1, 0],
      ex: 'Die beiden Eltern bringen zusammen 60 Jahre mit, das Neugeborene 0. Geteilt durch drei: 20 Jahre – ein Baby drückt den Schnitt um zehn Jahre.' },
    { id: 'h2t-jahrgang-abstand', fam: 'jahrgang-abstand', cat: 'Zeit', type: 'choice',
      q: 'Opa ist Jahrgang 1950, Oma Jahrgang 1952. Wie viel älter als sie kann er höchstens sein?',
      opts: ['Fast 3 Jahre', 'Genau 2 Jahre', 'Fast 2 Jahre', 'Gut 3 Jahre'], a: 0, falle: 'Genau 2 Jahre', r: [1, 1, 2, 0, 0],
      ex: 'Er kann am 1. Januar 1950 geboren sein, sie am 31. Dezember 1952. Dazwischen liegen drei Jahre weniger einen Tag – nicht nur zwei.' },
    { id: 'h2t-zwillinge-silvester', fam: 'zwillinge-jahreswechsel', cat: 'Zeit', type: 'choice',
      q: 'Zwillinge: Mia kommt am 31. Dezember um 23:55 Uhr zur Welt, Leo zehn Minuten später. Wer von beiden hat im Kalenderjahr früher Geburtstag?',
      opts: ['Leo, der Jüngere', 'Mia, die Ältere', 'Beide am selben Tag'], a: 0, falle: 'Mia, die Ältere', r: [1, 1, 2, 0, 0],
      ex: 'Leo wurde am 1. Januar geboren, Mia am 31. Dezember. Der jüngere Zwilling feiert am ersten Tag des Jahres, die ältere am letzten.' },
  ]);
})();

// ---- show2z.js ----
(function () {
  // Paket show2z – Abend-Show, Akt 2 (Quote 55–35 %), Kategorie Zahlen:
  // Intuitionsfallen mit Prozent, Verhältnis, Durchschnitt, Wachstum und Geld.
  // Ein Gedanke je Frage, keine Rechenketten. Starke Fallen als Auswahl (Falle steht als Option da),
  // leichtere Dreher als Zahl. Keine Bilder.
  QUIZ_ADD([
    // ===== Auswahl: Prozent =====
    { id: 'h2z-rabatt-steuer', fam: 'gutschein-reihenfolge', cat: 'Zahlen', type: 'choice',
      q: 'Auf einen Preis kommen 20 % Steuer, und du hast 10 % Rabatt. Was ist für dich billiger: zuerst den Rabatt abziehen oder zuerst die Steuer aufschlagen?',
      opts: ['Zuerst der Rabatt', 'Zuerst die Steuer', 'Beides gleich teuer'], a: 2, falle: 'Zuerst der Rabatt', r: [1, 1, 2, 0, 0],
      ex: 'Beides sind Multiplikationen: mal 1,2 und mal 0,9. Die Reihenfolge ist egal – aus 100 € werden so oder so 108 €.' },
    { id: 'h2z-puenktlich', fam: 'prozentpunkte', cat: 'Zahlen', type: 'choice',
      q: 'Früher waren 95 % der Züge pünktlich, heute sind es 90 % – bei gleich vielen Zügen. Was gilt für die Zahl der unpünktlichen Züge?',
      opts: ['Sie ist um 5 % gestiegen', 'Sie hat sich verdoppelt', 'Sie ist um 10 % gestiegen'], a: 1, falle: 'Sie ist um 5 % gestiegen', r: [1, 1, 2, 0, 0],
      ex: 'Unpünktlich waren früher 5 von 100 Zügen, heute 10 von 100 – doppelt so viele, also plus 100 %. Um 5 gestiegen ist nur die Quote, in Prozentpunkten.' },
    { id: 'h2z-fahrschule', fam: 'anteil-ist-keine-anzahl', cat: 'Zahlen', type: 'choice',
      q: 'In Fahrschule A fallen 10 % der Prüflinge durch, in Fahrschule B 20 %. In welcher Fahrschule fallen mehr Menschen durch?',
      opts: ['In Fahrschule A', 'In Fahrschule B', 'Das lässt sich nicht sagen'], a: 2, falle: 'In Fahrschule B', r: [1, 1, 2, 0, 0],
      ex: 'Prozente sind keine Anzahlen: Bei je 100 Prüflingen fallen in B mehr durch (20 statt 10), bei 500 in A und 100 in B aber in A (50 statt 20). Ohne die Zahl der Prüflinge bleibt es offen.' },
    { id: 'h2z-kosten-250', fam: 'um-200-prozent', cat: 'Zahlen', type: 'choice',
      q: 'Ein Bauprojekt war mit 20 Millionen € geplant und kostet am Ende 50 Millionen €. Wie viel Prozent der geplanten Summe sind die Endkosten?',
      opts: ['150 %', '250 %', '40 %'], a: 1, falle: '150 %', r: [1, 0, 2, 1, 0],
      ex: '50 ist das Zweieinhalbfache von 20, also 250 % der geplanten Summe. 150 % ist nur der Aufschlag, der obendrauf kam.' },

    // ===== Auswahl: Geld =====
    { id: 'h2z-gewinn-hebel', fam: 'gewinn-hebel', cat: 'Zahlen', type: 'choice',
      q: 'Ein Café nimmt im Monat 10.000 € ein und hat 9000 € Kosten. Die Einnahmen steigen um 10 %, die Kosten bleiben gleich. Um wie viel wächst der Gewinn?',
      opts: ['Um 10 %', 'Um 20 %', 'Um 100 %'], a: 2, falle: 'Um 10 %', r: [2, 0, 2, 1, 0],
      ex: 'Der Gewinn war 1000 €. 10 % mehr Einnahmen bringen 1000 € zusätzlich bei gleichen Kosten – der Gewinn verdoppelt sich: plus 100 %.' },
    { id: 'h2z-lohn-miete', fam: 'alles-plus-zehn-prozent', cat: 'Zahlen', type: 'choice',
      q: 'Dein Lohn steigt um 10 %, deine Miete ebenfalls um 10 %. Bleibt dir nach Abzug der Miete jetzt mehr oder weniger Geld als vorher?',
      opts: ['Mehr als vorher', 'Genauso viel wie vorher', 'Weniger als vorher'], a: 0, falle: 'Genauso viel wie vorher', r: [1, 1, 2, 0, 0],
      ex: 'Wächst beides um 10 %, wächst auch der Rest um 10 %: Bei 3000 € Lohn und 1000 € Miete bleiben 2200 € statt 2000 €.' },
    { id: 'h2z-zahnbuerste', fam: 'aktion-nur-bei-bedarf', cat: 'Zahlen', type: 'choice',
      q: 'Du brauchst genau eine Zahnbürste. Laden A wirbt mit „2 zum Preis von 1“, Laden B mit „50 % Rabatt“. Der Normalpreis ist gleich. Wo zahlst du weniger?',
      opts: ['In Laden A', 'In Laden B', 'In beiden gleich viel'], a: 1, falle: 'In beiden gleich viel', r: [1, 1, 2, 0, 0],
      ex: 'In Laden A zahlst du den vollen Preis und bekommst eine Bürste dazu, die du nicht brauchst. Laden B halbiert den Preis für deine eine.' },
    { id: 'h2z-zehn-euro', fam: 'differenz-halbieren', cat: 'Zahlen', type: 'choice',
      q: 'Anna und Ben haben gleich viel Geld im Portemonnaie. Dann gibt Anna Ben 10 €. Wie viel Geld hat Ben jetzt mehr als Anna?',
      opts: ['10 €', '20 €', '5 €'], a: 1, falle: '10 €', r: [1, 1, 2, 0, 0],
      ex: 'Anna hat danach 10 € weniger, Ben 10 € mehr als vorher. Der Abstand wächst also von beiden Seiten – auf 20 €.' },

    // ===== Auswahl: Verhältnis und Durchschnitt =====
    { id: 'h2z-chor', fam: 'mischverhaeltnis-teile', cat: 'Zahlen', type: 'choice',
      q: 'Ein Chor besteht nur aus Frauen und Männern – und zwar aus dreimal so vielen Frauen wie Männern. Wie viel Prozent der Mitglieder sind Männer?',
      opts: ['25 %', '33 %', '75 %'], a: 0, falle: '33 %', r: [1, 1, 2, 0, 0],
      ex: 'Auf jeden Mann kommen drei Frauen – er ist also einer von vier. Das ist ein Viertel, 25 %. Ein Drittel wäre er bei doppelt so vielen Frauen.' },
    { id: 'h2z-erbe', fam: 'drittel-vom-rest', cat: 'Zahlen', type: 'choice',
      q: 'Ein Erbe wird verteilt: Anna erhält die Hälfte, Ben ein Drittel vom Rest, Cem alles, was dann noch übrig ist. Wer bekommt am wenigsten?',
      opts: ['Anna', 'Ben', 'Cem', 'Ben und Cem gleich viel'], a: 1, falle: 'Cem', r: [2, 0, 2, 1, 0],
      ex: 'Ben bekommt ein Drittel der halben Erbschaft, also ein Sechstel. Für Cem bleiben zwei Sechstel – doppelt so viel wie für Ben.' },
    { id: 'h2z-team-wechsel', fam: 'wechsel-hebt-beide-schnitte', cat: 'Zahlen', type: 'choice',
      q: 'Team A: drei Spieler mit 190, 180 und 170 cm. Team B: zwei mit 160 und 150 cm. Der Kleinste von A wechselt zu B. Was passiert mit den Durchschnittsgrößen?',
      opts: ['Nur die von A steigt', 'Nur die von B steigt', 'Beide steigen', 'Beide bleiben gleich'], a: 2, falle: 'Nur die von B steigt', r: [2, 1, 1, 1, 0],
      ex: 'A verliert seinen Kleinsten: 180 → 185 cm. B bekommt jemanden, der größer ist als alle dort: 155 → 160 cm. Beide Schnitte steigen.' },

    // ===== Auswahl: Wachstum =====
    { id: 'h2z-papierstapel', fam: 'verdoppeln-schlaegt-million', cat: 'Zahlen', type: 'choice',
      q: 'Ein Blatt Papier ist 0,1 mm dick. Du verdoppelst den Stapel 20-mal hintereinander: 2 Blatt, 4 Blatt, 8 Blatt … Wie hoch ist er am Ende ungefähr?',
      opts: ['Etwa 2 mm', 'Etwa 2 m', 'Etwa 100 m', 'Etwa 10 km'], a: 2, falle: 'Etwa 2 mm', r: [2, 1, 1, 1, 0],
      ex: '20-mal verdoppeln heißt mal 1.048.576. Aus 0,1 mm werden rund 105 m. 20 Blatt dazulegen ergäbe nur 2 mm – Verdoppeln ist kein Dazulegen.' },
    { id: 'h2z-verdopplungszeit', fam: 'zinseszins-verdopplung', cat: 'Zahlen', type: 'choice',
      q: 'Ein Depot wächst jedes Jahr um 10 % – gerechnet immer vom aktuellen Stand. Wann hat sich sein Wert verdoppelt?',
      opts: ['Nach weniger als 10 Jahren', 'Nach genau 10 Jahren', 'Nach mehr als 10 Jahren'], a: 0, falle: 'Nach genau 10 Jahren', r: [1, 1, 2, 0, 0],
      ex: 'Die 10 % gelten jedes Jahr für einen größeren Betrag. Aus 100 € sind schon nach 8 Jahren über 214 € geworden – der Zinseszinseffekt.' },
    { id: 'h2z-umsatz-mitte', fam: 'wachstum-gleicher-faktor', cat: 'Zahlen', type: 'choice',
      q: 'Ein Umsatz wächst in zwei Jahren von 100 auf 400 Millionen € – in jedem Jahr um denselben Faktor. Wie hoch war er nach dem ersten Jahr?',
      opts: ['200 Millionen €', '250 Millionen €', '300 Millionen €'], a: 0, falle: '250 Millionen €', r: [1, 1, 2, 0, 0],
      ex: 'Gleicher Faktor heißt zweimal mal 2: 100 → 200 → 400. Bei 250 wäre es erst mal 2,5 und dann nur noch mal 1,6 gewesen.' },

    // ===== Zahl: Prozent =====
    { id: 'h2z-jeder-zwanzigste', fam: 'anteil-sprechweisen', cat: 'Zahlen', type: 'number',
      q: 'Bei einer Verlosung gewinnt genau jedes zwanzigste Los. Wie viel Prozent der Lose gewinnen?',
      a: 5, falle: '20', r: [1, 0, 2, 1, 0],
      ex: 'Jedes zwanzigste Los heißt 1 von 20 – das sind 5 von 100, also 5 %. 20 % wären jedes fünfte Los.' },
    { id: 'h2z-wahlbeteiligung', fam: 'pct-chain', cat: 'Zahlen', type: 'number',
      q: '60 % der Wahlberechtigten gehen zur Bürgermeisterwahl, jede Person hat eine Stimme. Die Siegerin holt 40 % der abgegebenen Stimmen. Wie viel Prozent aller Wahlberechtigten haben sie gewählt?',
      a: 24, falle: '40', r: [1, 1, 1, 1, 0],
      ex: '40 % von 60 % sind 24 % von allen: Von 100 Wahlberechtigten gehen 60 hin, und 24 davon wählen die Siegerin.' },
    { id: 'h2z-stimmen-vorsprung', fam: 'prozent-vorsprung-in-stimmen', cat: 'Zahlen', type: 'number',
      q: 'Im Verein stimmen 20 Mitglieder ab: 55 % sagen Ja, 45 % Nein. Mit wie vielen Stimmen Vorsprung gewinnt das Ja?',
      a: 2, falle: '10', r: [1, 0, 2, 1, 0],
      ex: '55 % von 20 sind 11 Stimmen, 45 % sind 9 Stimmen – der Vorsprung beträgt nur 2 Stimmen. Die 55 − 45 = 10 sind Prozentpunkte, keine Stimmen.' },
    { id: 'h2z-schlussverkauf', fam: 'vom-teil-aufs-ganze', cat: 'Zahlen', type: 'number',
      q: 'Im Schlussverkauf ist alles um 20 % reduziert. Bei einer Jacke sparst du dadurch genau 10 €. Wie viele Euro zahlst du für die Jacke?',
      a: 40, falle: '50', r: [2, 0, 1, 1, 0],
      ex: '10 € sind 20 %, also ein Fünftel des alten Preises: Der lag bei 50 €. Bezahlen musst du 50 € − 10 € = 40 €.' },

    // ===== Zahl: Verhältnis und Geld =====
    { id: 'h2z-gaeste-gegangen', fam: 'vom-teil-aufs-ganze', cat: 'Zahlen', type: 'number',
      q: 'Ein Drittel der Gäste ist schon gegangen, 20 sind noch da. Wie viele Gäste waren es am Anfang?',
      a: 30, falle: '60', r: [1, 0, 2, 1, 0],
      ex: 'Die 20 Gebliebenen sind zwei Drittel aller Gäste. Ein Drittel sind also 10 – am Anfang waren es 30, und 10 sind gegangen.' },
    { id: 'h2z-foto', fam: 'vergroessern-mal-statt-plus', cat: 'Zahlen', type: 'number',
      q: 'Ein Foto ist 10 cm hoch und 15 cm breit. Es wird ohne Verzerrung vergrößert, bis es 30 cm hoch ist. Wie viele Zentimeter ist es dann breit?',
      a: 45, falle: '35', r: [1, 0, 2, 1, 0],
      ex: 'Die Höhe wird verdreifacht, also auch die Breite: 3 × 15 cm = 45 cm. Wer bei beiden Seiten 20 cm addiert, verzerrt das Bild.' },
    { id: 'h2z-taxi', fam: 'grundpreis-nicht-verdoppeln', cat: 'Zahlen', type: 'number',
      q: 'Ein Taxi kostet 4 € Grundpreis plus 2 € pro Kilometer. Für 5 km zahlst du also 14 €. Wie viele Euro kosten 10 km?',
      a: 24, falle: '28', r: [1, 0, 2, 1, 0],
      ex: 'Der Grundpreis fällt nur einmal an: 4 € + 10 × 2 € = 24 €. Wer die 14 € einfach verdoppelt, zahlt den Grundpreis zweimal.' },
    { id: 'h2z-sparquote', fam: 'sparquote-jahreslohn', cat: 'Zahlen', type: 'number',
      q: 'Du legst jeden Monat 10 % deines Lohns zurück, ohne Zinsen und bei gleichem Lohn. Nach wie vielen Monaten hast du einen ganzen Jahreslohn (zwölf Monatslöhne) gespart?',
      a: 120, r: [2, 0, 1, 1, 0],
      ex: 'Für einen Monatslohn brauchst du 10 Monate, für die zwölf Monatslöhne eines Jahres also 120 Monate – das sind 10 Jahre.' },
    { id: 'h2z-halbe-belegschaft', fam: 'lohnrunde-fuer-die-haelfte', cat: 'Zahlen', type: 'number',
      q: 'In einer Firma verdienen alle gleich viel. Nun bekommt genau die Hälfte der Belegschaft 10 % mehr Lohn. Um wie viel Prozent steigt die Lohnsumme?',
      a: 5, falle: '10', r: [1, 1, 1, 1, 0],
      ex: 'Nur die halbe Lohnsumme wächst um 10 %, die andere Hälfte bleibt gleich. Aufs Ganze gerechnet sind das 5 % mehr.' },

    // ===== Zahl: Durchschnitt =====
    { id: 'h2z-wochenschnitt', fam: 'schnitt-mit-nulltagen', cat: 'Zahlen', type: 'number',
      q: 'Du arbeitest von Montag bis Freitag jeden Tag 7 Stunden, am Wochenende gar nicht. Wie viele Stunden sind das im Schnitt pro Tag der ganzen Woche?',
      a: 5, falle: '7', r: [1, 0, 2, 1, 0],
      ex: '5 × 7 = 35 Stunden verteilen sich auf alle 7 Tage der Woche: 35 : 7 = 5. Die beiden freien Tage zählen im Schnitt mit.' },
    { id: 'h2z-tanzpaare', fam: 'tanzpaare-doppelt-gezaehlt', cat: 'Zahlen', type: 'number',
      q: 'Auf einem Ball sind gleich viele Frauen wie Männer. Jede Frau tanzt mit genau 3 verschiedenen Männern. Mit wie vielen Frauen tanzt ein Mann im Schnitt?',
      a: 3, r: [1, 2, 0, 0, 0],
      ex: 'Jedes Tanzpaar zählt einmal bei den Frauen und einmal bei den Männern. Bei gleich vielen Frauen und Männern ist der Schnitt gleich: 3.' },

    // ===== Zahl: Wachstum =====
    { id: 'h2z-app-nutzer', fam: 'dreimal-verdoppeln', cat: 'Zahlen', type: 'number',
      q: 'Die Nutzerzahl einer App verdoppelt sich jedes Jahr. Auf das Wievielfache von heute wächst sie in drei Jahren?',
      a: 8, falle: '6', r: [1, 0, 2, 1, 0],
      ex: 'Dreimal verdoppeln heißt 2 × 2 × 2 = 8, nicht 2 + 2 + 2 = 6: Jede Verdopplung baut auf der vorigen auf.' },
    { id: 'h2z-konto-gebuehr', fam: 'verdoppeln-minus-gebuehr', cat: 'Zahlen', type: 'number',
      q: 'Ein Wunderkonto verdoppelt dein Guthaben jeden Monat und zieht direkt danach 10 € Gebühr ab. Du zahlst 10 € ein. Wie viele Euro hast du nach einem Jahr?',
      a: 10, r: [1, 1, 1, 1, 0],
      ex: 'Aus 10 € werden 20 €, minus 10 € Gebühr sind es wieder 10 €. Das wiederholt sich jeden Monat – das Guthaben kommt nie vom Fleck.' },
  ]);
})();

// ---- show3a.js ----
// Zahlen und Zeit – Show-Paket 3a (Akt 3, Quote 30–15 %): starke Fallen als Auswahlfrage.
// Die intuitive Falschantwort steht immer als Option da (Feld `falle`), ein Gedanke je Frage, kein Rechenweg mit Zettel.
(function () {
  QUIZ_ADD([
    // ===================== Zahlen =====================
    { id: 'h3a-seil-aequator', fam: 'seil-um-die-erde', cat: 'Zahlen', type: 'choice',
      q: 'Ein Seil liegt straff um den Äquator einer glatten Erdkugel. Es soll ringsum genau 1 m über dem Boden schweben. Um wie viel muss es dafür länger werden?',
      opts: ['Um rund 6 Meter', 'Um rund 100 Meter', 'Um rund 40 Kilometer', 'Um rund 6000 Kilometer'], a: 0, r: [1, 3, 3, 1, 1], falle: 'Um rund 40 Kilometer',
      ex: 'Der Umfang ist π mal Durchmesser. Schwebt das Seil 1 m hoch, wird der Durchmesser auf beiden Seiten um je 1 m größer, also um 2 m – egal, wie groß die Erde ist. Das Seil wird also nur um 2 × 3,14 ≈ 6,3 m länger.' },

    { id: 'h3a-quadratmeter-reihe', fam: 'flaeche-aufgereiht', cat: 'Zahlen', type: 'choice',
      q: 'Ein Quadratmeter Papier wird in lauter kleine Quadrate mit 1 cm Seitenlänge zerschnitten. Legt man sie alle in einer Reihe aneinander: Wie lang wird die Reihe?',
      opts: ['1 Meter', '10 Meter', '100 Meter', '10 Kilometer'], a: 2, r: [2, 1, 2, 1, 0], falle: '1 Meter',
      ex: 'In einen Quadratmeter passen 100 × 100 = 10.000 Quadrate von 1 cm Seitenlänge. Aneinandergelegt sind das 10.000 cm, also 100 Meter.' },

    { id: 'h3a-schnitt-bis-hundert', fam: 'schnitt-eins-bis-hundert', cat: 'Zahlen', type: 'choice',
      q: 'Was ist der Durchschnitt aller ganzen Zahlen von 1 bis 100?',
      opts: ['49,5', '50', '50,5', '51'], a: 2, r: [1, 1, 3, 0, 0], falle: '50',
      ex: 'Paare wie 1 und 100, 2 und 99, 3 und 98 ergeben immer 101 – im Schnitt also 50,5 je Zahl. Die 50 wäre die Mitte von 0 bis 100.' },

    { id: 'h3a-steigung', fam: 'hundert-prozent-steigung', cat: 'Zahlen', type: 'choice',
      q: '10 % Steigung heißt: Auf 100 m waagerechter Strecke geht es 10 m nach oben. Wie steil ist dann ein Hang mit 100 % Steigung?',
      opts: ['Senkrecht wie eine Wand', '45 Grad', '60 Grad', 'So steil geht es gar nicht'], a: 1, r: [1, 2, 2, 0, 0], falle: 'Senkrecht wie eine Wand',
      ex: '100 % heißt: 100 m hinauf auf 100 m waagerechter Strecke – die Diagonale eines Quadrats, also 45 Grad. Senkrecht wäre eine unendliche Steigung, weil eine Wand waagerecht keinen Meter vorankommt; Hänge mit mehr als 100 % gibt es also auch.' },

    { id: 'h3a-holzwuerfel', fam: 'volumen-hoch-drei', cat: 'Zahlen', type: 'choice',
      q: 'Ein massiver Holzwürfel wiegt 1 kg. Wie viel wiegt ein Würfel aus demselben Holz, dessen Kanten doppelt so lang sind?',
      opts: ['2 kg', '4 kg', '6 kg', '8 kg'], a: 3, r: [1, 2, 2, 0, 0], falle: '2 kg',
      ex: 'Der große Würfel ist doppelt so lang, doppelt so breit und doppelt so hoch: Es passen 2 × 2 × 2 = 8 kleine hinein. Er wiegt 8 kg.' },

    { id: 'h3a-fuenf-reifen', fam: 'reifen-durchwechseln', cat: 'Zahlen', type: 'choice',
      q: 'Ein Auto fährt 20.000 km. Die fünf Reifen – vier montiert, einer als Reserve – werden so getauscht, dass am Ende jeder gleich weit gelaufen ist. Wie weit?',
      opts: ['4000 km', '5000 km', '16.000 km', '20.000 km'], a: 2, r: [2, 2, 2, 1, 0], falle: '4000 km',
      ex: 'Es rollen immer vier Reifen: zusammen 4 × 20.000 = 80.000 Reifen-Kilometer. Auf fünf Reifen verteilt sind das 16.000 km – nicht 20.000 : 5.' },

    { id: 'h3a-bis-zum-sohn', fam: 'kinder-bis-zum-sohn', cat: 'Zahlen', type: 'choice',
      q: 'In einem Land bekommt jedes Paar Kinder, bis der erste Sohn da ist – dann keines mehr. Jede Geburt ist zu 50 % ein Junge. Was wird dort häufiger geboren?',
      opts: ['Mädchen', 'Jungen', 'Beide etwa gleich oft'], a: 2, r: [1, 3, 2, 0, 0], falle: 'Mädchen',
      ex: 'Die Regel bestimmt nur, wann ein Paar aufhört – nicht, was zur Welt kommt. Jede einzelne Geburt bleibt 50 : 50, also auch alle zusammen.' },

    { id: 'h3a-inflation', fam: 'rate-sinkt-preise-steigen', cat: 'Zahlen', type: 'choice',
      q: 'Die Inflationsrate eines Landes sinkt von 8 % auf 4 %. Was passiert dort mit den Preisen?',
      opts: ['Sie sinken', 'Sie bleiben gleich', 'Sie steigen langsamer', 'Sie halbieren sich'], a: 2, r: [1, 2, 2, 0, 0], falle: 'Sie sinken',
      ex: 'Die Inflationsrate sagt, wie schnell die Preise steigen. Auch bei 4 % wird alles teurer – nur langsamer als vorher. Gesunken ist bloß das Tempo.' },

    // ===================== Zeit =====================
    { id: 'h3a-vollmond', fam: 'monat-ohne-vollmond', cat: 'Zeit', type: 'choice',
      q: 'Von Vollmond zu Vollmond vergehen rund 29,5 Tage. Welcher Monat kann deshalb ganz ohne Vollmond bleiben?',
      opts: ['Keiner', 'Nur der Februar', 'Jeder Monat mit 30 Tagen', 'Jeder Monat'], a: 1, r: [1, 2, 2, 0, 0], falle: 'Keiner',
      ex: 'Nur der Februar ist mit 28 oder 29 Tagen kürzer als der Abstand zweier Vollmonde. In jeden längeren Monat fällt mindestens ein Vollmond.' },

    { id: 'h3a-drei-schlaege', fam: 'einzelschlag-dreimal', cat: 'Zeit', type: 'choice',
      q: 'Eine Uhr schlägt zur vollen Stunde die Stundenzahl, zur halben einmal. Dreimal in Folge hörst du im Halbstundentakt nur einen Schlag. Wie spät ist es jetzt?',
      opts: ['Halb eins', 'Ein Uhr', 'Halb zwei', 'Nicht zu bestimmen'], a: 2, r: [2, 2, 2, 1, 0], falle: 'Nicht zu bestimmen',
      ex: 'Zur vollen Stunde gibt es einen einzelnen Schlag nur um ein Uhr. Davor und danach liegt je ein Halbstundenschlag: halb eins, eins, halb zwei.' },

    { id: 'h3a-laufband', fam: 'laufband-pause', cat: 'Zeit', type: 'choice',
      q: 'Auf dem Weg zum Gate gehst du ein Stück über ein Laufband. Einmal musst du kurz stehen bleiben und den Schuh binden. Wo kostet dich das am wenigsten Zeit?',
      opts: ['Auf dem Laufband', 'Auf festem Boden', 'Egal – beides gleich'], a: 0, r: [1, 2, 2, 0, 0], falle: 'Egal – beides gleich',
      ex: 'Die Pause dauert überall gleich lang, aber auf dem Band fährst du währenddessen weiter. Dieses Stück musst du danach nicht mehr gehen.' },

    { id: 'h3a-sekundenzeiger', fam: 'sekundenzeiger-einholen', cat: 'Zeit', type: 'choice',
      q: 'Um 12:00 Uhr stehen Sekunden- und Minutenzeiger genau übereinander. Nach welcher Zeit holt der Sekundenzeiger den Minutenzeiger zum ersten Mal wieder ein?',
      opts: ['Nach genau 60 Sekunden', 'Nach rund 61 Sekunden', 'Nach knapp 59 Sekunden', 'Nach 2 Minuten'], a: 1, r: [1, 2, 3, 0, 0], falle: 'Nach genau 60 Sekunden',
      ex: 'Nach 60 Sekunden steht der Sekundenzeiger wieder auf der 12 – der Minutenzeiger ist aber einen Minutenstrich weiter. Das kostet noch rund 1 Sekunde.' },

    { id: 'h3a-zwei-linien', fam: 'wartezeit-ungleicher-takt', cat: 'Zeit', type: 'choice',
      q: 'Linie A fährt alle 10 Minuten, Linie B jeweils eine Minute nach A. Du kommst zu einer zufälligen Zeit und nimmst die erste Bahn. Wie oft ist es Linie A?',
      opts: ['In der Hälfte der Fälle', 'In 2 von 3 Fällen', 'In 9 von 10 Fällen', 'In 1 von 10 Fällen'], a: 2, r: [1, 2, 3, 0, 0], falle: 'In der Hälfte der Fälle',
      ex: 'Nur wer in der einen Minute zwischen A und B ankommt, erwischt Linie B. In den neun Minuten danach ist die nächste Bahn immer Linie A.' },

    { id: 'h3a-uhr-geglaubt', fam: 'zwei-uhren-falsch', cat: 'Zeit', type: 'choice',
      q: 'Deine Uhr geht 5 Minuten vor, du glaubst aber, sie gehe 5 Minuten nach. Du willst genau um 12:00 Uhr am Treffpunkt sein. Wann kommst du tatsächlich an?',
      opts: ['11:50 Uhr', '11:55 Uhr', '12:00 Uhr', '12:10 Uhr'], a: 0, r: [2, 2, 2, 1, 0], falle: '12:00 Uhr',
      ex: 'Du triffst ein, wenn die Uhr 11:55 zeigt – das hältst du für 12:00 Uhr. In Wahrheit ist es da erst 11:50 Uhr: Die beiden Fehler addieren sich.' },

    { id: 'h3a-einholen', fam: 'vorsprung-einholen', cat: 'Zeit', type: 'choice',
      q: 'Dein Freund geht los. Du startest 10 Minuten nach ihm am selben Ort und gehst doppelt so schnell wie er. Wie lange brauchst du, bis du ihn eingeholt hast?',
      opts: ['5 Minuten', '10 Minuten', '15 Minuten', '20 Minuten'], a: 1, r: [2, 1, 2, 1, 0], falle: '5 Minuten',
      ex: 'Nach 5 Minuten bist du erst dort, wo er bei deinem Start war – er ist längst weiter. Nach 10 Minuten hast du geschafft, wofür er 20 braucht.' },

    { id: 'h3a-vorrat', fam: 'abspieltempo-ersparnis', cat: 'Zeit', type: 'choice',
      q: 'Dein Kaffeevorrat reicht normalerweise genau 30 Tage. Diesmal verbrauchst du jeden Tag die Hälfte mehr als sonst. Wie lange reicht er jetzt?',
      opts: ['10 Tage', '15 Tage', '20 Tage', '25 Tage'], a: 2, r: [2, 1, 2, 1, 0], falle: '15 Tage',
      ex: 'Jeder Tag kostet jetzt anderthalb normale Tagesrationen: 30 : 1,5 = 20 Tage. Nach 15 Tagen wäre erst bei doppeltem Verbrauch Schluss.' },

    { id: 'h3a-ampel-warten', fam: 'ampel-wartezeit-schnitt', cat: 'Zeit', type: 'choice',
      q: 'Eine Ampel zeigt immer abwechselnd 60 Sekunden Rot und 60 Sekunden Grün. Du kommst zu einer zufälligen Zeit an. Wie lange musst du im Schnitt warten?',
      opts: ['15 Sekunden', '30 Sekunden', '45 Sekunden', '60 Sekunden'], a: 0, r: [2, 2, 2, 1, 0], falle: '30 Sekunden',
      ex: 'In der Hälfte der Fälle ist Grün: Wartezeit null. Sonst wartest du im Mittel die halbe Rotphase, 30 Sekunden. Der Schnitt aus beidem: 15 Sekunden.' },
  ]);
})();

// ---- show3b.js ----
// Show 3b (Präfix h3b-) – Akt 3 der Abend-Show (Quote 30–15 %): starke Fallen als Auswahlfrage.
// Die intuitive Falschantwort steht immer als Option da (Feld `falle`). Kategorien: Logik, Sprache, Bilder.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', DARK = '#1a1240',
    SOFT = '#b9bde8', GREEN = '#34d399', CYANF = 'rgba(34,211,238,.16)';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 18) => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;
  const line = (x1, y1, x2, y2, col = WHITE, w = 3, extra = '') =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra ? ' ' + extra : ''}/>`;
  const rect = (x, y, w, h, extra) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${extra}/>`;
  const circ = (cx, cy, r, extra) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" ${extra}/>`;
  const polyline = (arr, col, w) => `<polyline points="${pts(arr)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;

  // ---------- Bilder ----------

  // Ein großer Kreis im Quadrat A, neun kleine im gleich großen Quadrat B
  function svgKreiseQuadrat() {
    const S = 120, y0 = 12;
    let s = '';
    for (const [x0, n] of [[15, 1], [165, 3]]) {
      const r = S / (2 * n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += circ(x0 + r + 2 * r * i, y0 + r + 2 * r * j, r, `fill="${GOLD}"`);
      s += rect(x0, y0, S, S, `fill="none" stroke="${WHITE}" stroke-width="3"`);
    }
    s += tx(75, 160, 'A', 22) + tx(225, 160, 'B', 22);
    return svg('0 0 300 170', s);
  }

  // Zwei Gläser in Seitenansicht: A schmal und hoch (44 × 150), B doppelt so breit und halb so hoch (88 × 75)
  function svgGlaeser() {
    const glass = (cx, w, h) => {
      const rx = w / 2, ry = rx * 0.28, yb = 172, yt = yb - h;
      return `<path d="M ${cx - rx} ${yt} L ${cx - rx} ${yb} A ${rx} ${f1(ry)} 0 0 0 ${cx + rx} ${yb} L ${cx + rx} ${yt}" fill="${CYANF}" stroke="${CYAN}" stroke-width="3.5" stroke-linejoin="round"/>` +
        `<ellipse cx="${cx}" cy="${yt}" rx="${rx}" ry="${f1(ry)}" fill="rgba(34,211,238,.06)" stroke="${CYAN}" stroke-width="3.5"/>`;
    };
    let s = glass(82, 44, 150) + glass(212, 88, 75);
    s += line(20, 186, 280, 186, SOFT, 2);
    s += tx(82, 212, 'A', 22) + tx(212, 212, 'B', 22);
    return svg('0 0 300 222', s);
  }

  // Viertelkreis (Radius 170 px = 10 cm) mit einbeschriebenem Rechteck; gelb: die Diagonale, die nicht durch den Mittelpunkt geht
  function svgViertelkreis() {
    const ox = 34, oy = 196, R = 170, ang = 35 * Math.PI / 180;
    const px = ox + R * Math.cos(ang), py = oy - R * Math.sin(ang);
    let s = `<path class="ln" d="M ${ox} ${oy} L ${ox + R} ${oy} A ${R} ${R} 0 0 0 ${ox} ${oy - R} Z"/>`;
    s += rect(ox, py, px - ox, oy - py, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3"`);
    s += line(px, oy, ox, py, GOLD, 6);
    s += circ(px, py, 5, `fill="${WHITE}"`);
    // Maßlinie für den Radius
    s += line(ox, oy + 16, ox + R, oy + 16, SOFT, 2) + line(ox, oy + 10, ox, oy + 22, SOFT, 2) + line(ox + R, oy + 10, ox + R, oy + 22, SOFT, 2);
    s += tx(ox + R / 2, oy + 38, '10 cm', 17);
    return svg('0 0 240 240', s);
  }

  // Würfel in Schrägansicht; gelb: je eine Diagonale der Vorder-, Deck- und rechten Seitenfläche
  function svgWuerfelDreieck() {
    const x0 = 28, y0 = 62, S = 140, dx = 44, dy = -30;
    const FTL = [x0, y0], FTR = [x0 + S, y0], FBL = [x0, y0 + S], FBR = [x0 + S, y0 + S];
    const b = ([x, y]) => [x + dx, y + dy];
    const BTL = b(FTL), BTR = b(FTR), BBL = b(FBL), BBR = b(FBR);
    const dash = 'stroke-dasharray="4 6"';
    let s = poly([FTL, FTR, FBR, FBL], `fill="rgba(255,255,255,.05)"`) + poly([FTL, FTR, BTR, BTL], `fill="rgba(255,255,255,.10)"`) + poly([FTR, BTR, BBR, FBR], `fill="rgba(255,255,255,.02)"`);
    for (const [p, q] of [[BBL, BTL], [BBL, BBR], [BBL, FBL]]) s += line(p[0], p[1], q[0], q[1], SOFT, 1.5, dash);
    for (const [p, q] of [[FTL, FTR], [FTR, FBR], [FBR, FBL], [FBL, FTL], [FTL, BTL], [FTR, BTR], [FBR, BBR], [BTL, BTR], [BTR, BBR]]) s += line(p[0], p[1], q[0], q[1], WHITE, 3);
    for (const [p, q] of [[FTL, FBR], [FTL, BTR], [FBR, BTR]]) s += line(p[0], p[1], q[0], q[1], GOLD, 5.5);
    for (const p of [FTL, FBR, BTR]) s += circ(p[0], p[1], 6, `fill="${GOLD}"`);
    return svg('0 0 240 216', s);
  }

  // Zwei Weiden mit gleich langem Zaun (je 160 m): A = 40 m × 40 m, B = 50 m × 30 m (2,2 px je Meter)
  function svgZaun() {
    const u = 2.2;
    const field = (x0, y0, w, h) => rect(x0, y0, w * u, h * u, `fill="${GREEN}" fill-opacity=".28" stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"`) +
      tx(x0 + w * u / 2, y0 - 10, w + ' m', 18) + tx(x0 + w * u + 29, y0 + h * u / 2 + 6, h + ' m', 18);
    let s = field(8, 30, 40, 40) + field(160, 41, 50, 30);
    s += tx(52, 146, 'A', 22) + tx(215, 146, 'B', 22);
    return svg('0 0 326 156', s);
  }

  // Heißluftballon im Wind (Pfeile links); am Korb ein Ausleger, an dem die Fahne hinge – ihr Zustand ist gefragt
  function svgBallon() {
    let s = '';
    for (const y of [56, 104, 152]) s += line(14, y, 58, y, SOFT, 4) + poly([[72, y], [54, y - 9], [54, y + 9]], `fill="${SOFT}"`);
    s += tx(43, 32, 'Wind', 17);
    s += `<path d="M 176 14 C 222 14 244 50 244 82 C 244 120 206 148 192 168 L 160 168 C 146 148 108 120 108 82 C 108 50 130 14 176 14 Z" fill="${PINK}"/>`;
    s += `<path d="M 176 14 C 198 46 198 128 184 168 L 168 168 C 154 128 154 46 176 14 Z" fill="${GOLD}"/>`;
    s += line(160, 168, 164, 192, WHITE, 2) + line(192, 168, 188, 192, WHITE, 2);
    s += rect(161, 192, 30, 24, `rx="4" fill="#c08457" stroke="${WHITE}" stroke-width="2"`);
    s += line(191, 196, 232, 196, WHITE, 4) + circ(232, 196, 4, `fill="${WHITE}"`);
    s += `<text x="232" y="230" text-anchor="middle" font-size="26" font-weight="800" fill="${GOLD}" style="font-family: Arial, Helvetica, sans-serif">?</text>`;
    return svg('0 0 300 240', s);
  }

  // Drei Gläser kopfüber auf dem Tisch (Boden oben, Öffnung unten)
  function svgDreiGlaeser() {
    let s = line(20, 132, 280, 132, SOFT, 3);
    for (const cx of [70, 150, 230]) {
      s += `<path d="M ${cx - 30} 130 L ${cx - 21} 44 L ${cx + 21} 44 L ${cx + 30} 130" fill="${CYANF}" stroke="${CYAN}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
      s += rect(cx - 22, 36, 44, 12, `rx="3" fill="${CYAN}"`);
    }
    return svg('0 0 300 150', s);
  }

  // Person vor einem Wandspiegel; die nötige Spiegelhöhe ist offen (gestrichelt, Fragezeichen) – das Bild verrät sie nicht
  function svgWandspiegel() {
    let s = line(14, 200, 226, 200, SOFT, 2) + line(196, 42, 196, 200, SOFT, 3);
    s += rect(186, 46, 10, 124, `fill="${CYANF}" stroke="${CYAN}" stroke-width="3" stroke-dasharray="7 5"`);
    s += circ(70, 56, 16, `fill="none" stroke="${GOLD}" stroke-width="4"`) + circ(78, 53, 2.5, `fill="${GOLD}"`);
    s += line(70, 72, 70, 140, GOLD, 4) + line(70, 140, 56, 198, GOLD, 4) + line(70, 140, 84, 198, GOLD, 4);
    s += line(70, 90, 52, 130, GOLD, 4) + line(70, 90, 88, 130, GOLD, 4);
    s += `<text x="218" y="118" text-anchor="middle" font-size="30" font-weight="800" fill="${GOLD}" style="font-family: Arial, Helvetica, sans-serif">?</text>`;
    s += tx(191, 34, 'Spiegel', 13);
    return svg('0 0 240 214', s);
  }

  // Von A nach B: ein großer Halbkreis (Radius 120) oder drei kleine (Radius 40) – beide π · 120 lang
  function svgHalbkreise() {
    const ax = 30, bx = 270, y = 150;
    let s = line(ax, y, bx, y, SOFT, 1.5, 'stroke-dasharray="4 6"');
    s += `<path d="M ${ax} ${y} A 120 120 0 0 1 ${bx} ${y}" fill="none" stroke="${PINK}" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M ${ax} ${y} A 40 40 0 0 1 ${ax + 80} ${y} A 40 40 0 0 1 ${ax + 160} ${y} A 40 40 0 0 1 ${bx} ${y}" fill="none" stroke="${CYAN}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += circ(ax, y, 9, `fill="${GOLD}"`) + circ(bx, y, 9, `fill="${GOLD}"`);
    s += tx(ax, y + 34, 'A', 22) + tx(bx, y + 34, 'B', 22);
    return svg('0 0 300 192', s);
  }

  // Farbwörter in „falscher“ Farbe: GELB steht in Pink, PINK in Türkis, TÜRKIS in Gelb
  function svgFarbwoerter() {
    const w = (y, t, col) => `<text x="150" y="${y}" text-anchor="middle" font-size="46" font-weight="800" fill="${col}" style="font-family: Arial, Helvetica, sans-serif">${t}</text>`;
    return svg('0 0 300 190', w(52, 'GELB', PINK) + w(112, 'PINK', CYAN) + w(172, 'TÜRKIS', GOLD));
  }

  // Blechplatte (Quadrat 150 × 150) mit rechteckiger Kerbe (50 breit, 50 tief) in der Mitte der Oberkante; gestrichelt: das herausgeschnittene Stück
  function svgKerbe() {
    const x0 = 55, y0 = 22, S = 150, nx = 105, nw = 50, nd = 50;
    let s = poly([[x0, y0], [nx, y0], [nx, y0 + nd], [nx + nw, y0 + nd], [nx + nw, y0], [x0 + S, y0], [x0 + S, y0 + S], [x0, y0 + S]],
      `fill="rgba(255,201,64,.22)" stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"`);
    s += `<path d="M ${nx} ${y0} L ${nx + nw} ${y0}" fill="none" stroke="${SOFT}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
    return svg('0 0 260 194', s);
  }

  QUIZ_ADD([
    // ===================== Logik =====================
    { id: 'h3b-blickkette', fam: 'fallunterscheidung-blickkette', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Anna schaut Ben an, Ben schaut Clara an. Anna ist verheiratet, Clara nicht. Schaut hier ein verheirateter Mensch einen unverheirateten an?',
      opts: ['Ja, sicher', 'Nein, sicher nicht', 'Kann man nicht wissen'], a: 0, falle: 'Kann man nicht wissen', r: [2, 3, 3, 0, 0],
      ex: 'Ist Ben verheiratet, schaut er die unverheiratete Clara an. Ist er es nicht, schaut ihn die verheiratete Anna an. So oder so: Ja.' },

    { id: 'h3b-tierheim', fam: 'komplement-zaehlen', cat: 'Logik', type: 'choice',
      q: 'Im Tierheim leben nur Hunde, Katzen und Vögel. Alle bis auf zwei sind Hunde, alle bis auf zwei Katzen, alle bis auf zwei Vögel. Wie viele Tiere sind es?',
      opts: ['3 Tiere', '4 Tiere', '6 Tiere'], a: 0, falle: '6 Tiere', noShuffle: true, r: [2, 2, 2, 0, 0],
      ex: 'Ein Hund, eine Katze, ein Vogel: Zu jeder Art gehören dann genau zwei Tiere nicht. Bei 6 Tieren (je zwei) wären es jeweils vier.' },

    { id: 'h3b-seiten-reissen', fam: 'seiten-und-blaetter', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'In einem Buch ist Seite 1 eine rechte Seite. Du willst die Seiten 8 bis 11 herausreißen. Wie viele Blätter musst du dafür mindestens herausreißen?',
      opts: ['2 Blätter', '3 Blätter', '4 Blätter'], a: 1, falle: '2 Blätter', r: [2, 2, 2, 0, 0],
      ex: 'Jedes Blatt trägt vorn eine ungerade, hinten die nächste gerade Seite: 7/8, 9/10 und 11/12. Die vier Seiten liegen auf drei Blättern.' },

    { id: 'h3b-aufzug', fam: 'aufzug-pendelt-richtung', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Ein Aufzug pendelt ohne Pause gleichmäßig zwischen Erdgeschoss und 20. Stock. Du kommst zufällig irgendwann in den 2. Stock. Von wo kommt er eher als Nächstes?',
      opts: ['Eher von oben', 'Eher von unten', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Beides gleich wahrscheinlich', r: [1, 3, 2, 0, 0],
      ex: 'Die Fahrstrecke ist 20 Stockwerke lang, 18 davon liegen über dem 2. Stock. Also ist der Aufzug neun Zehntel der Zeit oberhalb von dir unterwegs, und von dort erreicht er dich als Nächstes von oben.' },

    { id: 'h3b-neun-oder-zehn', fam: 'zwei-wuerfel-summe', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Du wirfst zwei Würfel. Die Summe 9 gibt es als 3 + 6 oder 4 + 5, die Summe 10 als 4 + 6 oder 5 + 5. Welche Summe fällt auf Dauer häufiger?',
      opts: ['Die 9', 'Die 10', 'Beide gleich häufig'], a: 0, falle: 'Beide gleich häufig', r: [1, 2, 3, 1, 0],
      ex: '3 + 6, 4 + 5 und 4 + 6 fallen je auf zwei Arten (welcher Würfel zeigt was), 5 + 5 nur auf eine. Die 9 hat 4 von 36 Fällen, die 10 nur 3.' },

    { id: 'h3b-erster-kopf', fam: 'wer-zuerst-kopf-wirft', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Anna und Ben werfen abwechselnd eine faire Münze, Anna beginnt. Wer zuerst Kopf wirft, gewinnt. Wie groß ist Annas Gewinnchance?',
      opts: ['Die Hälfte', 'Zwei Drittel', 'Drei Viertel'], a: 1, falle: 'Die Hälfte', r: [2, 2, 3, 0, 0],
      ex: 'Annas erster Wurf ist in der Hälfte der Fälle Zahl. Nur dann ist Ben dran – und zwar genau in Annas Ausgangslage. Seine Chance ist also halb so groß wie ihre. Da einer von beiden sicher gewinnt: zwei Drittel für Anna, ein Drittel für Ben.' },

    // ===================== Sprache =====================
    { id: 'h3b-fuenf-woerter', fam: 'satz-und-verneinung-wahr', cat: 'Sprache', type: 'choice', noShuffle: true,
      q: 'Tim schreibt: „Dieser Satz hat fünf Wörter.“ Tina schreibt: „Dieser Satz hat nicht fünf Wörter.“ Wessen Satz ist wahr?',
      opts: ['Nur Tims Satz', 'Nur Tinas Satz', 'Beide Sätze', 'Keiner von beiden'], a: 2, falle: 'Nur Tims Satz', r: [1, 2, 2, 1, 0],
      ex: 'Tims Satz hat fünf Wörter, Tinas hat sechs – also wirklich nicht fünf. Jeder Satz spricht nur über sich selbst, darum stimmen beide.' },

    { id: 'h3b-woerterbuch-zahl', fam: 'alpha-numbers', cat: 'Sprache', type: 'choice',
      q: 'Welches dieser Zahlwörter steht im Wörterbuch zwischen „vier“ und „zwei“?',
      opts: ['drei', 'zehn', 'acht', 'sechs'], a: 1, falle: 'drei', r: [1, 2, 2, 0, 0],
      ex: 'Gefragt ist das Alphabet, nicht der Zahlenwert: vier – zehn – zwei. „drei“ beginnt mit D und steht deshalb weit vor „vier“.' },

    // ===================== Bilder =====================
    { id: 'h3b-kreise-quadrat', fam: 'kreise-im-quadrat-anteil', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Beide Quadrate sind gleich groß. In A berührt ein großer Kreis alle vier Seiten des Quadrats, in B liegen 3 × 3 gleich große Kreise dicht an dicht. Wo bedecken die Kreise mehr Fläche?', svg: svgKreiseQuadrat(),
      opts: ['In Quadrat A', 'In Quadrat B', 'In beiden gleich viel'], a: 2, falle: 'In Quadrat A', r: [1, 3, 2, 0, 0],
      ex: 'Jeder kleine Kreis bedeckt von seinem Neuntel des Quadrats genau denselben Anteil wie der große Kreis vom ganzen Quadrat. Neunmal derselbe Anteil bleibt derselbe Anteil.' },

    { id: 'h3b-glaeser', fam: 'flaeche-quadratisch', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Glas B ist doppelt so breit wie Glas A, aber nur halb so hoch. Beide sind runde Zylinder. In welches passt mehr?', svg: svgGlaeser(),
      opts: ['In Glas A', 'In Glas B', 'In beide gleich viel'], a: 1, falle: 'In beide gleich viel', r: [1, 2, 3, 0, 0],
      ex: 'Doppelte Breite heißt vierfache Bodenfläche, die halbe Höhe nimmt davon nur die Hälfte weg. In Glas B passt doppelt so viel.' },

    { id: 'h3b-viertelkreis', fam: 'rechteck-diagonale-radius', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein Rechteck steckt im Viertelkreis mit Radius 10 cm: Eine Ecke sitzt im Mittelpunkt, die gegenüberliegende Ecke liegt auf dem Bogen. Wie lang ist die gelbe Diagonale?', svg: svgViertelkreis(),
      opts: ['Genau 10 cm', 'Etwas weniger als 10 cm', 'Etwas mehr als 10 cm', 'Hängt vom Rechteck ab'], a: 0, falle: 'Hängt vom Rechteck ab', r: [1, 3, 2, 0, 0],
      ex: 'Die andere Diagonale reicht vom Kreismittelpunkt zum Bogen, ist also ein Radius. Im Rechteck sind beide Diagonalen gleich lang: 10 cm.' },

    { id: 'h3b-wuerfel-dreieck', fam: 'wuerfel-diagonalen-dreieck', cat: 'Bilder', type: 'choice',
      q: 'Die drei gelben Linien sind Diagonalen von Würfelseiten. Was für ein Dreieck bilden sie am echten Würfel?', svg: svgWuerfelDreieck(),
      opts: ['Ein gleichseitiges', 'Ein rechtwinkliges', 'Nur zwei Seiten gleich lang'], a: 0, falle: 'Nur zwei Seiten gleich lang', r: [1, 2, 2, 0, 0],
      ex: 'Jede gelbe Linie ist die Diagonale eines gleich großen Quadrats – alle drei sind gleich lang. Nur die schräge Ansicht verzerrt sie.' },

    { id: 'h3b-zaun', fam: 'gleicher-umfang-flaeche', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Beide Weiden sind von einem gleich langen Zaun umgeben: je 160 m. Auf welcher Weide ist mehr Platz?', svg: svgZaun(),
      opts: ['Auf Weide A', 'Auf Weide B', 'Auf beiden gleich viel'], a: 0, falle: 'Auf beiden gleich viel', r: [1, 2, 2, 1, 0],
      ex: 'Gleicher Umfang heißt nicht gleiche Fläche: 40 × 40 sind 1600 m², 50 × 30 nur 1500 m². Unter allen Rechtecken holt das Quadrat aus dem Zaun am meisten heraus.' },

    { id: 'h3b-ballon', fam: 'ballon-fahne-windstill', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein Heißluftballon treibt in gleicher Höhe mit gleichmäßigem Wind nach rechts. Wie verhält sich die Fahne am Korb?', svg: svgBallon(),
      opts: ['Sie weht nach links', 'Sie weht nach rechts', 'Sie hängt schlaff herab'], a: 2, falle: 'Sie weht nach links', r: [1, 3, 2, 0, 0],
      ex: 'Der Ballon treibt genau so schnell wie die Luft um ihn herum. Für die Fahne gibt es weder Wind noch Fahrtwind – sie hängt schlaff.' },

    { id: 'h3b-drei-glaeser', fam: 'glaeser-umdrehen-paritaet', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Drei Gläser stehen kopfüber. Pro Zug musst du genau zwei umdrehen. Wann stehen frühestens alle drei aufrecht?', svg: svgDreiGlaeser(),
      opts: ['Nach 2 Zügen', 'Nach 3 Zügen', 'Das gelingt nie'], a: 2, falle: 'Nach 3 Zügen', r: [1, 3, 2, 0, 0],
      ex: 'Jeder Zug ändert die Zahl der kopfüber stehenden Gläser um 2 oder gar nicht. Aus drei wird so nie null – sie bleibt immer ungerade.' },

    { id: 'h3b-wandspiegel', fam: 'spiegel-halbe-hoehe', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Du stehst aufrecht vor einem flachen, senkrecht hängenden Wandspiegel. Wie hoch muss er mindestens sein, damit du dich darin von Kopf bis Fuß siehst?', svg: svgWandspiegel(),
      opts: ['So hoch wie du', 'Halb so hoch wie du', 'Hängt davon ab, wie weit du entfernt stehst'], a: 1, falle: 'Hängt davon ab, wie weit du entfernt stehst', r: [1, 2, 3, 0, 1],
      ex: 'Dein Spiegelbild steht genauso weit hinter dem Spiegel wie du davor. Deshalb trifft der Blick zum Scheitel deines Spiegelbilds den Spiegel genau auf halber Höhe zwischen Augen und Scheitel, der Blick zu seinen Füßen auf halber Augenhöhe. Dazwischen liegt genau deine halbe Größe – egal, wie weit du entfernt stehst.' },

    { id: 'h3b-halbkreise', fam: 'halbkreis-boegen-gleich-lang', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Von A nach B: über den großen pinken Halbkreis oder über die drei kleinen türkisen Halbkreise. Welcher Weg ist kürzer?', svg: svgHalbkreise(),
      opts: ['Der große Bogen', 'Die drei kleinen Bögen', 'Beide sind gleich lang'], a: 2, falle: 'Die drei kleinen Bögen', r: [1, 3, 3, 0, 0],
      ex: 'Jeder kleine Halbkreis ist der große im Maßstab 1 : 3, also ein Drittel so lang. Drei davon ergeben genau die Länge des großen Bogens.' },

    { id: 'h3b-farbkette', fam: 'farbwort-farbe-kette', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche Farbe hat das Wort, das die Farbe nennt, in der das Wort PINK geschrieben ist?', svg: svgFarbwoerter(),
      opts: ['Pink', 'Türkis', 'Gelb'], a: 2, falle: 'Türkis', r: [2, 1, 2, 1, 0],
      ex: 'PINK ist türkis geschrieben. Die Farbe Türkis nennt das Wort TÜRKIS – und das ist gelb geschrieben. Wer einen Schritt auslässt, sagt Türkis.' },

    { id: 'h3b-kerbe', fam: 'kerbe-umfang-waechst', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Aus der quadratischen Platte wurde oben eine rechteckige Kerbe geschnitten. Wie lang ist der Rand der Platte jetzt?', svg: svgKerbe(),
      opts: ['Kürzer als vorher', 'Genauso lang wie vorher', 'Länger als vorher'], a: 2, falle: 'Kürzer als vorher', r: [1, 2, 3, 0, 0],
      ex: 'Der Boden der Kerbe ersetzt genau das fehlende Stück der Oberkante. Die beiden Seitenwände der Kerbe kommen neu dazu – der Rand wächst.' },
  ]);
})();

// ---- show4t.js ----
// Zeit – Show-Paket 4t (Akt 1, obere Hälfte, Ziel-Quote 80–70 %): wirklich leichte Fragen zu Uhr, Kalender,
// Dauer und Alter mit kleinem Dreh. Nur Auswahlfragen, kein Rechnen über einen Schritt hinaus, ein Gedanke je Frage.
// Wo es eine verlockende Falschantwort gibt, steht sie als Option da (Feld `falle`).
(function () {
  QUIZ_ADD([
    // ---------- Uhr ----------
    { id: 'h4t-stundenzeiger-genau', fam: 'nur-stundenzeiger', cat: 'Zeit', type: 'choice',
      q: 'Die Zeiger einer Uhr laufen gleichmäßig. Der kurze Zeiger steht genau auf der 4. Wohin zeigt der lange Zeiger?',
      opts: ['Auf die 12', 'Auf die 4', 'Auf die 6', 'Das lässt sich nicht sagen'], a: 0, r: [0, 1, 1, 0, 0], falle: 'Das lässt sich nicht sagen',
      ex: 'Der kurze Zeiger wandert stetig weiter: Um halb fünf steht er schon zwischen 4 und 5. Genau auf der 4 steht er nur zur vollen Stunde, um 4 oder um 16 Uhr – dann zeigt der lange auf die 12.' },

    { id: 'h4t-24-stunden-uhr', fam: 'jahr-als-zifferblatt', cat: 'Zeit', type: 'choice',
      q: 'Bei einer 24-Stunden-Uhr dreht sich der Stundenzeiger nur einmal am Tag im Uhrzeigersinn herum, Mitternacht ist oben. Wohin zeigt er um 18 Uhr?',
      opts: ['Nach links', 'Nach unten', 'Nach rechts', 'Nach oben'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Nach unten',
      ex: '18 Uhr sind drei Viertel des Tages, also eine Dreivierteldrehung von oben im Uhrzeigersinn: nach links. Nach unten zeigt er bei dieser Uhr schon um 12 Uhr mittags.' },

    { id: 'h4t-naeher-an-mitternacht', fam: 'naeher-an-mitternacht', cat: 'Zeit', type: 'choice',
      q: 'Welche Uhrzeit liegt näher an Mitternacht: 23:30 Uhr oder 0:45 Uhr?',
      opts: ['23:30 Uhr', '0:45 Uhr', 'Beide gleich nah'], a: 0, r: [1, 0, 1, 0, 0], falle: '0:45 Uhr',
      ex: '23:30 Uhr ist eine halbe Stunde vor Mitternacht, 0:45 Uhr eine Dreiviertelstunde danach. Die Null vorn sieht näher aus, aber 45 Minuten sind mehr als 30.' },

    { id: 'h4t-nachtzug', fam: 'vierundzwanzig-uhr', cat: 'Zeit', type: 'choice',
      q: 'Laut Ticket fährt dein Nachtzug am Samstag um 0:12 Uhr ab. Wann musst du am Bahnsteig stehen?',
      opts: ['In der Nacht auf Samstag', 'In der Nacht auf Sonntag', 'Am Samstagmittag'], a: 0, r: [0, 0, 2, 0, 0], falle: 'In der Nacht auf Sonntag',
      ex: '0:12 Uhr am Samstag ist zwölf Minuten nach Mitternacht, also direkt nach dem Freitagabend. In der Nacht auf Sonntag wäre der Zug schon einen Tag weg.' },

    // ---------- Dauer ----------
    { id: 'h4t-anderthalb-stunden', fam: 'dezimalstunden', cat: 'Zeit', type: 'choice',
      q: 'Film A dauert 1,5 Stunden, Film B dauert 100 Minuten. Welcher Film ist länger?',
      opts: ['Film B', 'Film A', 'Beide gleich lang'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Film A',
      ex: '1,5 Stunden sind anderthalb Stunden, also 90 Minuten – Film B ist 10 Minuten länger. Die 5 hinter dem Komma ist eine halbe Stunde, keine 50 Minuten.' },

    { id: 'h4t-hotelnacht', fam: 'hotelnacht-stunden', cat: 'Zeit', type: 'choice',
      q: 'Im Hotel gilt: Einchecken ab 15 Uhr, Auschecken bis 11 Uhr am nächsten Tag. Wie lange kannst du das Zimmer für eine Nacht höchstens nutzen?',
      opts: ['Weniger als 24 Stunden', 'Genau 24 Stunden', 'Mehr als 24 Stunden'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Genau 24 Stunden',
      ex: 'Von 15 Uhr bis 11 Uhr am nächsten Tag sind es nur 20 Stunden – 4 weniger als ein voller Tag. Eine Hotelnacht ist hier also deutlich kürzer als 24 Stunden.' },

    { id: 'h4t-sieben-naechte', fam: 'urlaub-naechte', cat: 'Zeit', type: 'choice',
      q: 'Du buchst eine Ferienwohnung für 7 Nächte und reist an einem Samstag an. An welchem Wochentag reist du ab?',
      opts: ['Samstag', 'Freitag', 'Sonntag'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Freitag',
      ex: 'Die erste Nacht ist die von Samstag auf Sonntag, die siebte die von Freitag auf Samstag. Abreise ist also wieder ein Samstag, genau eine Woche später.' },

    // ---------- Kalender ----------
    { id: 'h4t-oktober', fam: 'monatsname-zahl', cat: 'Zeit', type: 'choice',
      q: 'Der Name „Oktober“ kommt vom lateinischen Wort für „acht“. Der wievielte Monat des Jahres ist der Oktober?',
      opts: ['Der zehnte', 'Der achte', 'Der neunte', 'Der elfte'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Der achte',
      ex: 'Der Oktober ist der zehnte Monat, der 3.10. ist der 3. Oktober. Die „Acht“ im Namen stammt aus dem alten Rom, wo das Jahr einst im März begann.' },


    // ---------- Alter ----------
    { id: 'h4t-einen-tag-aelter', fam: 'altersgrenze-stichtag', cat: 'Zeit', type: 'choice',
      q: 'Jan kam am 9. Mai zur Welt, Lea im selben Jahr am 10. Mai. Wie alt ist Lea an Jans 30. Geburtstag?',
      opts: ['29 Jahre', '30 Jahre', '31 Jahre'], a: 0, r: [1, 0, 1, 0, 0], falle: '30 Jahre',
      ex: 'Lea ist einen Tag jünger; ihr 30. Geburtstag ist erst am 10. Mai. An Jans Geburtstag (9. Mai) ist sie noch 29 – ihr letzter Tag als 29-Jährige.' },

    { id: 'h4t-gleicher-jahrgang', fam: 'jahrgang-abstand', cat: 'Zeit', type: 'choice',
      q: 'Ida und Ole werden im selben Jahr 40 – Ida im Januar, Ole im Dezember. Wer von beiden ist älter?',
      opts: ['Ida', 'Ole', 'Beide gleich alt'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Beide gleich alt',
      ex: 'Beide kamen im selben Jahr zur Welt, Ida aber im Januar und Ole erst Monate später im Dezember. Gleicher Jahrgang heißt nicht gleich alt.' },

    { id: 'h4t-alter-plus-geburtsjahr', fam: 'alter-plus-geburtsjahr', cat: 'Zeit', type: 'choice',
      q: 'Du hattest dieses Jahr schon Geburtstag. Was kommt heraus, wenn du dein Alter und dein Geburtsjahr zusammenzählst?',
      opts: ['Das aktuelle Jahr', 'Das Vorjahr', 'Das nächste Jahr', 'Bei jedem etwas anderes'], a: 0, r: [1, 0, 1, 0, 0], falle: 'Bei jedem etwas anderes',
      ex: 'Nach dem Geburtstag gilt: Alter = aktuelles Jahr minus Geburtsjahr. Zählt man das Geburtsjahr wieder dazu, kommt bei jedem das aktuelle Jahr heraus.' },

    { id: 'h4t-mutter-doppelt', fam: 'age-double', cat: 'Zeit', type: 'choice',
      q: 'Deine Mutter ist heute genau doppelt so alt wie du. Wie alt war sie bei deiner Geburt?',
      opts: ['So alt wie du heute', 'Halb so alt wie du heute', 'Doppelt so alt wie du heute'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Doppelt so alt heißt: Der Abstand zwischen euch ist genau dein Alter, etwa 60 und 30. Bei deiner Geburt war sie so alt wie dieser Abstand – also 30.' },
  ]);
})();

// ---- show4z.js ----
(function () {
  // Paket show4z – Abend-Show, Akt 1 obere Hälfte (Ziel-Quote 80–70 %), Kategorie Zahlen:
  // wirklich leichte Zahlenfragen mit kleinem Dreh – Geld, Preise, Prozente in der Werbung, Mengen.
  // Ein Gedanke je Frage, kaum Rechnen, nur Auswahl; die verlockende Falschantwort steht als Option da
  // und ist als `falle` hinterlegt. Keine Bilder.
  QUIZ_ADD([
    // ===== Geld und Preise =====
    { id: 'h4z-tassenpfand', fam: 'pfand-pro-flasche', cat: 'Zahlen', type: 'choice',
      q: 'Am Glühweinstand zahlst du 4 € für den Wein und 3 € Pfand für die Tasse. Die leere Tasse gibst du später zurück. Was hat dich der Glühwein gekostet?',
      opts: ['4 €', '7 €', '1 €'], a: 0, falle: '7 €', r: [1, 0, 1, 0, 0],
      ex: 'Die 3 € Pfand bekommst du für die leere Tasse zurück – sie waren nur hinterlegt. Gekostet hat dich nur der Glühwein: 4 €.' },
    { id: 'h4z-rabatt-schwelle', fam: 'mehr-kaufen-billiger', cat: 'Zahlen', type: 'choice',
      q: 'Ab 50 € Einkaufswert gibt es 10 € Rabatt. Dein Einkauf liegt bei 49 €. Du legst noch einen Kaugummi für 1 € dazu. Was zahlst du jetzt?',
      opts: ['40 €', '50 €', '49 €', '39 €'], a: 0, falle: '50 €', r: [1, 0, 1, 0, 0],
      ex: 'Mit dem Kaugummi sind es genau 50 € – ab da gilt der Rabatt: 50 € − 10 € = 40 €. Der Kaugummi macht den Einkauf also billiger.' },
    { id: 'h4z-stimmt-so', fam: 'trinkgeld-aufrunden-ansage', cat: 'Zahlen', type: 'choice',
      q: 'Die Rechnung im Café macht 17,50 €. Du gibst der Bedienung einen 20-€-Schein und sagst: „Stimmt so.“ Wie viel Trinkgeld gibst du?',
      opts: ['2,50 €', '0,50 €', '0 €'], a: 0, falle: '0 €', r: [1, 0, 1, 0, 0],
      ex: '„Stimmt so“ heißt: Das Wechselgeld darf die Bedienung behalten. Von den 20 € sind 17,50 € für die Rechnung, 2,50 € sind Trinkgeld.' },
    { id: 'h4z-raten-guenstiger', fam: 'raten-nachrechnen', cat: 'Zahlen', type: 'choice',
      q: 'Ein Handy kostet bar 999 €. Du kannst stattdessen 10 Monatsraten zu je 99 € zahlen, ohne weitere Kosten. Was ist für dich günstiger?',
      opts: ['Die Raten', 'Bar zahlen', 'Beides gleich teuer'], a: 0, falle: 'Bar zahlen', r: [1, 0, 1, 0, 0],
      ex: '10 Raten zu je 99 € sind 990 € – 9 € weniger als bar. Raten sind nicht automatisch teurer; hier lohnt sich das Nachrechnen.' },
    { id: 'h4z-konto-minus', fam: 'kontostand-unter-null', cat: 'Zahlen', type: 'choice',
      q: 'Dein Konto steht mit 50 € im Minus. Du zahlst 100 € ein. Wie viel Geld ist jetzt auf deinem Konto?',
      opts: ['50 €', '150 €', '100 €'], a: 0, falle: '150 €', r: [1, 0, 1, 0, 0],
      ex: 'Im Minus heißt: Du schuldest der Bank 50 €. Von den 100 € gleichen 50 € erst die Schulden aus – übrig bleiben 50 € Guthaben.' },
    { id: 'h4z-ziffern-preis', fam: 'preis-pro-ziffer', cat: 'Zahlen', type: 'choice',
      q: 'Im Baumarkt kostet jede einzelne Ziffer für Hausnummern 2 €, ganz egal welche. Was kostet dich die Hausnummer 108?',
      opts: ['6 €', '18 €', '216 €', '2 €'], a: 0, falle: '216 €', r: [0, 1, 1, 0, 0],
      ex: 'Die 108 besteht aus drei Ziffern: 1, 0 und 8. Jede kostet 2 €, zusammen also 6 € – wie groß die Zahl ist, spielt keine Rolle.' },
    { id: 'h4z-lohn-minute', fam: 'lohn-pro-minute', cat: 'Zahlen', type: 'choice',
      q: 'Zwei Nebenjobs: Der eine zahlt 1 € pro Minute, der andere 50 € pro Stunde. Welcher zahlt für dieselbe Arbeitszeit mehr?',
      opts: ['Der mit 1 € pro Minute', 'Der mit 50 € pro Stunde', 'Beide gleich viel'], a: 0, falle: 'Der mit 50 € pro Stunde', r: [1, 0, 1, 0, 0],
      ex: 'Eine Stunde hat 60 Minuten: 1 € pro Minute sind also 60 € pro Stunde – 10 € mehr als beim anderen Job.' },
    { id: 'h4z-taxi-bus', fam: 'gruppe-taxi-statt-bus', cat: 'Zahlen', type: 'choice',
      q: 'Ihr seid zu viert. Der Bus kostet 6 € pro Person, ein Taxi für alle zusammen 20 €. Was ist für euch günstiger?',
      opts: ['Das Taxi', 'Der Bus', 'Beides gleich teuer'], a: 0, falle: 'Der Bus', r: [1, 0, 1, 0, 0],
      ex: 'Mit dem Bus zahlt ihr zu viert 24 €, das Taxi kostet nur 20 €. Das vermeintlich teure Taxi ist hier die billigere Wahl.' },
    { id: 'h4z-schein-wechseln', fam: 'wechseln-mehr-scheine', cat: 'Zahlen', type: 'choice',
      q: 'Du lässt dir einen 100-€-Schein in 10-€-Scheine wechseln. Wie viele Scheine hast du danach mehr als vorher?',
      opts: ['9', '10', '11'], a: 0, falle: '10', r: [0, 1, 1, 0, 0],
      ex: 'Aus einem Schein werden zehn – das sind 9 Scheine mehr, nicht 10. Den Hunderter hast du ja abgegeben.' },
    { id: 'h4z-tombola', fam: 'gewinn-minus-einsatz', cat: 'Zahlen', type: 'choice',
      q: 'Bei der Tombola kostet ein Los 2 €. Du kaufst 5 Lose, und eines davon gewinnt 10 €. Wie viel Geld hast du unterm Strich gewonnen?',
      opts: ['Nichts', '10 €', '8 €', '2 €'], a: 0, falle: '10 €', r: [0, 1, 1, 0, 0],
      ex: 'Zwar gewinnt ein Los 10 €, doch die 5 Lose haben dich zusammen 10 € gekostet. Unterm Strich bleibt also genau nichts übrig.' },
    { id: 'h4z-bonuspunkte', fam: 'geld-abrunden', cat: 'Zahlen', type: 'choice',
      q: 'Für jeden vollen Euro Einkaufswert gibt es einen Bonuspunkt. Dein Einkauf kostet 9,99 €. Wie viele Punkte bekommst du?',
      opts: ['9 Punkte', '10 Punkte', '0 Punkte'], a: 0, falle: '10 Punkte', r: [1, 0, 1, 0, 0],
      ex: 'Nur volle Euro zählen: 9,99 € sind 9 volle Euro und 99 Cent – also 9 Punkte. Der zehnte Euro ist eben nicht voll.' },

    // ===== Prozente in der Werbung =====
    { id: 'h4z-fettfrei', fam: 'prozent-fettfrei', cat: 'Zahlen', type: 'choice',
      q: 'Stell dir vor, ein Joghurt wirbt groß mit „90 % fettfrei“. Wie viel Fett steckt dann in diesem Joghurt?',
      opts: ['10 % Fett', '1 % Fett', '0,1 % Fett', 'Gar kein Fett'], a: 0, falle: '1 % Fett', r: [0, 1, 1, 0, 0],
      ex: '„90 % fettfrei“ heißt: 90 % des Gewichts sind kein Fett – die übrigen 10 % schon. Zum Vergleich: Vollmilchjoghurt hat nur etwa 3,5 % Fett.' },
    { id: 'h4z-bis-zu', fam: 'bis-zu-obergrenze', cat: 'Zahlen', type: 'choice',
      q: 'Im Schaufenster hängt ein Schild: „Bis zu 50 % reduziert!“ Was heißt das?',
      opts: ['Höchstens 50 % Rabatt', 'Mindestens 50 % Rabatt', 'Genau 50 % auf alles'], a: 0, falle: 'Mindestens 50 % Rabatt', r: [0, 1, 1, 0, 0],
      ex: '„Bis zu“ nennt nur die Obergrenze: Kein Artikel ist um mehr als 50 % reduziert – manche vielleicht nur um 10 %.' },
    { id: 'h4z-mogelpackung', fam: 'mogelpackung-grundpreis', cat: 'Zahlen', type: 'choice',
      q: 'In einer Packung Kekse sind jetzt nur noch 400 statt 500 Gramm – der Preis ist gleich geblieben. Was zahlst du nun für 100 Gramm Kekse?',
      opts: ['Mehr als vorher', 'Genauso viel wie vorher', 'Weniger als vorher'], a: 0, falle: 'Genauso viel wie vorher', r: [1, 0, 1, 0, 0],
      ex: 'Für dasselbe Geld gibt es 400 statt 500 Gramm – jedes Gramm kostet also ein Viertel mehr. Der gleiche Packungspreis täuscht.' },

    // ===== Mengen =====
    { id: 'h4z-liter-milliliter', fam: 'einheit-groessere-zahl', cat: 'Zahlen', type: 'choice',
      q: 'In Flasche A sind 0,3 Liter Saft, in Flasche B sind 250 Milliliter. In welcher Flasche ist mehr Saft?',
      opts: ['In Flasche A', 'In Flasche B', 'In beiden gleich viel'], a: 0, falle: 'In Flasche B', r: [1, 0, 1, 0, 0],
      ex: '0,3 Liter sind 300 Milliliter – also 50 ml mehr als in Flasche B. Die größere Zahl 250 gehört zur kleineren Einheit.' },
    { id: 'h4z-eimer-halb', fam: 'gefaess-mitgewogen', cat: 'Zahlen', type: 'choice',
      q: 'Ein voller Eimer Wasser wiegt 10 kg, der leere Eimer allein 1 kg. Du schüttest die Hälfte des Wassers aus. Wie viel wiegt der Eimer samt Wasser jetzt?',
      opts: ['5,5 kg', '5 kg', '4,5 kg', '6 kg'], a: 0, falle: '5 kg', r: [2, 0, 1, 1, 0],
      ex: 'Das Wasser allein wiegt nur 9 kg, davon schüttest du 4,5 kg aus. Es bleiben 4,5 kg Wasser plus 1 kg Eimer = 5,5 kg – der Eimer wird ja nicht halbiert.' },
    { id: 'h4z-umfuellen', fam: 'umfuellen-anderes-gefaess', cat: 'Zahlen', type: 'choice',
      q: 'Eine Kanne ist halb voll mit Tee. Du gießt alles in eine kleinere Kanne, die nur halb so viel fasst. Wie voll ist die kleine Kanne jetzt?',
      opts: ['Ganz voll', 'Halb voll', 'Zu einem Viertel', 'Sie läuft über'], a: 0, falle: 'Halb voll', r: [0, 1, 1, 0, 0],
      ex: 'In der großen Kanne ist genauso viel Tee, wie die kleine fasst: die Hälfte der großen. Die kleine wird also randvoll – nicht halb voll.' },

    // ===== Zahlen im Alltag =====
    { id: 'h4z-milliarde', fam: 'milliarde-tausend-millionen', cat: 'Zahlen', type: 'choice',
      q: 'Was ist mehr: eine Milliarde oder tausend Millionen?',
      opts: ['Beides gleich viel', 'Eine Milliarde', 'Tausend Millionen'], a: 0, falle: 'Eine Milliarde', r: [1, 0, 1, 0, 0],
      ex: 'Tausend Millionen sind 1000 × 1.000.000 = 1.000.000.000 – genau eine Milliarde, eine 1 mit neun Nullen.' },
    { id: 'h4z-hausnummer-nachbar', fam: 'hausnummern-strassenseite', cat: 'Zahlen', type: 'choice',
      q: 'Auf deiner Straßenseite stehen nur gerade Hausnummern, gegenüber nur ungerade. Du wohnst in Nr. 14. Welche Nummer kann das Haus direkt neben deinem haben?',
      opts: ['Nr. 16', 'Nr. 15', 'Nr. 13'], a: 0, falle: 'Nr. 15', r: [1, 0, 1, 0, 0],
      ex: 'Neben dir stehen nur gerade Nummern, normalerweise also die 12 oder die 16. Die 13 und die 15 liegen auf der anderen Straßenseite.' },
    { id: 'h4z-schnitt-kinder', fam: 'durchschnitt-kein-einzelwert', cat: 'Zahlen', type: 'choice',
      q: 'In einer Kleinstadt haben die Familien im Schnitt 1,5 Kinder. Wie viele Familien dort haben genau 1,5 Kinder?',
      opts: ['Keine einzige', 'Die meisten', 'Etwa die Hälfte'], a: 0, falle: 'Die meisten', r: [1, 1, 0, 0, 0],
      ex: 'Halbe Kinder gibt es nicht – keine Familie hat genau 1,5 Kinder. Der Schnitt 1,5 entsteht etwa, wenn die eine Hälfte 1 Kind und die andere 2 Kinder hat.' },
  ]);
})();

// ---- show5l.js ----
(function () {
  // Paket show5l – Abend-Show, Akt 2 (Quote 55–35 %), Kategorie Logik:
  // Denkfallen und Schlussfolgerungen in EINEM Gedanken (höchstens zwei Namen),
  // Alltagslogik, kleine Wahrscheinlichkeits-Intuition. Keine Rechenketten, keine Bilder.
  // `falle` = typische Falschantwort (bei Auswahl: Text der verlockenden Option).
  QUIZ_ADD([
    // ===== Wahrscheinlichkeits-Intuition =====
    { id: 'h5l-vier-wuerfe', fam: 'kleine-stichprobe-schwankt', cat: 'Logik', type: 'choice',
      q: 'Mia wirft eine faire Münze 4-mal, Jan wirft sie 400-mal. Bei wem zeigen eher mindestens drei Viertel aller Würfe Kopf?',
      opts: ['Bei Mia', 'Bei Jan', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Beides gleich wahrscheinlich', r: [1, 1, 2, 0, 0],
      ex: 'Bei 4 Würfen sind 3- oder 4-mal Kopf nichts Besonderes – knapp jedes dritte Mal. Bei 400 Würfen gleicht sich das aus: 300-mal Kopf kommt praktisch nie vor.' },
    { id: 'h5l-zehn-sechsen', fam: 'genau-erwartung-selten', cat: 'Logik', type: 'choice',
      q: 'Du würfelst 60-mal mit einem normalen Würfel. Was ist wahrscheinlicher: genau 10 Sechsen – oder nicht genau 10 Sechsen?',
      opts: ['Nicht genau 10 Sechsen', 'Genau 10 Sechsen', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Genau 10 Sechsen', r: [1, 1, 2, 0, 0],
      ex: 'Zehn ist zwar die häufigste Anzahl, trifft aber nur in rund 14 % der Fälle genau ein. 8, 9, 11, 12 und alle übrigen Anzahlen sind zusammen viel häufiger.' },
    { id: 'h5l-kassen', fam: 'andere-schlange-schneller', cat: 'Logik', type: 'choice',
      q: 'Drei gleich lange Kassenschlangen, du stehst in einer. Welche schneller vorankommt, ist reiner Zufall. Wie oft ist mindestens eine andere schneller als deine?',
      opts: ['In 2 von 3 Fällen', 'In 1 von 2 Fällen', 'In 1 von 3 Fällen'], a: 0, falle: 'In 1 von 2 Fällen', r: [1, 1, 2, 0, 0],
      ex: 'Jede der drei Schlangen ist mit gleicher Chance die schnellste – deine also nur in 1 von 3 Fällen. In den übrigen 2 von 3 zieht eine andere an dir vorbei.' },
    { id: 'h5l-wichteln', fam: 'mantel-zufall', cat: 'Logik', type: 'choice',
      q: 'Zehn Kollegen wichteln: Nacheinander zieht jeder blind einen Zettel aus einem Hut mit allen zehn Namen. Was ist wahrscheinlicher?',
      opts: ['Jemand zieht sich selbst', 'Niemand zieht sich selbst', 'Beides etwa gleich'], a: 0, falle: 'Niemand zieht sich selbst', r: [1, 1, 2, 0, 0],
      ex: 'Jeder hat nur 10 % Chance, sich selbst zu ziehen – aber es sind zehn Leute. In rund 63 % der Runden erwischt mindestens einer seinen eigenen Namen.' },
    { id: 'h5l-zwei-schalen', fam: 'anteil-ist-keine-anzahl', cat: 'Logik', type: 'choice',
      q: 'Du gewinnst, wenn du blind eine rote Kugel ziehst. Schale A: 1 rote unter 10 Kugeln. Schale B: 9 rote unter 100 Kugeln. Wo greifst du hinein?',
      opts: ['In Schale A', 'In Schale B', 'Egal, gleiche Chance'], a: 0, falle: 'In Schale B', r: [1, 1, 2, 0, 0],
      ex: 'In A ist jede zehnte Kugel rot: 10 %. In B sind es 9 von 100, also nur 9 % – zwar mehr rote Kugeln, aber auch viel mehr andere.' },
    { id: 'h5l-mehr-als-drei', fam: 'bedingte-chance-wuerfel', cat: 'Logik', type: 'choice',
      q: 'Ina würfelt verdeckt mit einem normalen Würfel und verrät ehrlich: „Es ist mehr als 3.“ Wie wahrscheinlich ist es eine 6?',
      opts: ['1 von 3', '1 von 6', '1 von 2', '1 von 4'], a: 0, falle: '1 von 6', r: [1, 1, 2, 0, 0],
      ex: 'Nach Inas Hinweis bleiben nur 4, 5 und 6, alle gleich wahrscheinlich: 1 von 3. Die 1 von 6 gilt nur, solange man gar nichts über den Wurf weiß.' },
    { id: 'h5l-weinkeller', fam: 'ohne-zuruecklegen', cat: 'Logik', type: 'choice',
      q: 'Im dunklen Keller liegen noch vier Flaschen: zwei Rotwein, zwei Weißwein. Du greifst blind zwei. Was ist wahrscheinlicher?',
      opts: ['Ein Rot- und ein Weißwein', 'Zweimal dieselbe Sorte', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Beides gleich wahrscheinlich', r: [1, 1, 2, 0, 0],
      ex: 'Nach der ersten Flasche bleiben drei: eine von derselben Sorte, zwei von der anderen. Die zweite ist also in 2 von 3 Fällen die andere Sorte.' },
    { id: 'h5l-zufallsgegner', fam: 'zufallsgegner-egal', cat: 'Logik', type: 'choice',
      q: 'Dein Gegner bei Schere, Stein, Papier wählt jede Runde rein zufällig, jedes Zeichen mit gleicher Chance. Womit gewinnst du auf Dauer am häufigsten?',
      opts: ['Mit allen gleich oft', 'Mit Papier', 'Mit Stein', 'Mit Schere'], a: 0, falle: 'Mit Papier', r: [1, 1, 1, 0, 0],
      ex: 'Gegen reinen Zufall gewinnt jedes Zeichen in 1 von 3 Runden. Tipps wie „Anfänger nehmen oft Stein“ helfen nur gegen Menschen, nicht gegen den Zufall.' },

    // ===== Schlussfolgerungen in einem Gedanken =====
    { id: 'h5l-bonus', fam: 'leere-bedingung', cat: 'Logik', type: 'choice',
      q: 'Die Chefin verspricht: „Seid ihr bis Freitag fertig, gibt es einen Bonus.“ Das Team schafft es nicht und bekommt trotzdem einen. Hat sie ihr Wort gebrochen?',
      opts: ['Nein', 'Ja', 'Kann man nicht sagen'], a: 0, falle: 'Ja', r: [1, 1, 2, 0, 0],
      ex: 'Versprochen war nur: fertig, dann Bonus. Dass es sonst keinen gibt, hat sie nie gesagt – wer mehr gibt als versprochen, bricht kein Versprechen.' },
    { id: 'h5l-nicht-alle-bezahlt', fam: 's2c-quantor-verneinung', cat: 'Logik', type: 'choice',
      q: 'Der Kellner behauptet: „An Tisch 5 haben alle bezahlt.“ Das stimmt nicht. Was ist damit sicher?',
      opts: ['Jemand zahlte nicht', 'Keiner hat bezahlt', 'Mindestens einer zahlte', 'Genau einer zahlte nicht'], a: 0, falle: 'Keiner hat bezahlt', r: [1, 1, 2, 0, 0],
      ex: 'Das Gegenteil von „alle“ ist „nicht alle“: Mindestens einer zahlte nicht – ob einer, mehrere oder alle nicht zahlten (also keiner bezahlte), bleibt offen.' },
    { id: 'h5l-nicht-kleiner', fam: 'verneinung-vergleich', cat: 'Logik', type: 'choice',
      q: 'Es stimmt: Paul ist nicht kleiner als Nina. Was folgt daraus sicher?',
      opts: ['Nina überragt Paul nicht', 'Paul ist größer als Nina', 'Beide sind gleich groß', 'Nichts davon'], a: 0, falle: 'Paul ist größer als Nina', r: [1, 1, 2, 0, 0],
      ex: '„Nicht kleiner“ heißt: größer oder gleich groß. Die beiden können also auch gleich groß sein – sicher ist nur, dass Nina Paul nicht überragt.' },
    { id: 'h5l-katzen-luege', fam: 'verneinung-vergleich', cat: 'Logik', type: 'number',
      q: 'Udo lügt immer. Er sagt: „Ich habe mehr als drei Katzen.“ Wie viele Katzen hat Udo höchstens?',
      a: 3, falle: '2', r: [1, 1, 2, 0, 0],
      ex: 'Gelogen heißt: nicht mehr als drei, also drei oder weniger. Genau drei sind möglich – denn drei sind eben nicht „mehr als drei“.' },
    { id: 'h5l-keks', fam: 'widerspruch-ohne-info', cat: 'Logik', type: 'choice',
      q: 'Entweder Lea oder Tom hat den letzten Keks gegessen. Lea: „Tom war’s.“ Tom: „Ich war’s nicht.“ Genau einer von beiden lügt. Wer war’s?',
      opts: ['Kann man nicht wissen', 'Tom', 'Lea'], a: 0, falle: 'Tom', r: [2, 1, 2, 0, 0],
      ex: 'Die beiden Sätze widersprechen sich – einer ist also immer gelogen, egal wer den Keks hatte. „Genau einer lügt“ verrät daher nichts Neues.' },
    { id: 'h5l-einziger-bruder', fam: 'einziger-nicht-umkehrbar', cat: 'Logik', type: 'choice',
      q: 'Ben ist Saras einziger Bruder. Ist Sara damit auch Bens einzige Schwester?',
      opts: ['Kann man nicht wissen', 'Ja, sicher', 'Nein, sicher nicht'], a: 0, falle: 'Ja, sicher', r: [1, 1, 2, 0, 0],
      ex: 'Ben kann weitere Schwestern haben – die wären auch Saras Schwestern, und Ben bliebe trotzdem ihr einziger Bruder. Ausschließen lässt sich das nicht.' },

    // ===== Alltagslogik =====
    { id: 'h5l-flugzeuge', fam: 'ueberlebende-verzerrung', cat: 'Logik', type: 'choice',
      q: 'Heimkehrende Kampfflugzeuge haben viele Löcher an den Flügeln, kaum welche am Motor. Beide Stellen werden gleich oft getroffen. Wo ist ein Treffer gefährlicher?',
      opts: ['Am Motor', 'An den Flügeln', 'Beides gleich'], a: 0, falle: 'An den Flügeln', r: [1, 2, 2, 0, 0],
      ex: 'Motortreffer gibt es genauso oft – nur kamen diese Flugzeuge nicht heim. Die Löcher der Heimkehrer zeigen, wo ein Treffer verkraftbar ist.' },
    { id: 'h5l-wetter-app', fam: 'prognose-einzelfall', cat: 'Logik', type: 'choice',
      q: 'Die Wetter-App meldete für heute 30 % Regenrisiko. Dann hat es den ganzen Tag geregnet. Lag die App damit falsch?',
      opts: ['Nicht unbedingt', 'Ja, eindeutig', 'Ja, zu 70 %'], a: 0, falle: 'Ja, eindeutig', r: [1, 1, 2, 0, 0],
      ex: '30 % heißt: An etwa 3 von 10 solchen Tagen regnet es. Ein einzelner Regentag widerlegt das nicht – erst viele Tage zeigen, ob die App gut schätzt.' },
    { id: 'h5l-zehn-birnen', fam: 'letzter-ergibt-sich', cat: 'Logik', type: 'number',
      q: 'Von zehn Glühbirnen ist genau eine kaputt. Du testest sie einzeln. Wie viele musst du höchstens testen, um sicher zu wissen, welche kaputt ist?',
      a: 9, falle: '10', r: [1, 1, 2, 0, 0],
      ex: 'Leuchten die ersten neun, muss die zehnte die kaputte sein – sie zu testen ist überflüssig. Im ungünstigsten Fall reichen also 9 Tests.' },
  ]);
})();

// ---- show5z.js ----
(function () {
  // Paket show5z – Abend-Show, Akt 2 (Quote 55–35 %), Kategorie Zahlen:
  // Intuitionsfallen mit Prozent, Verhältnis, Durchschnitt und Geld – ein Gedanke je Frage, keine Rechenketten.
  // Überwiegend Auswahl (die verlockende Falschantwort steht als Option da), zwei Zahlfragen mit hinterlegter Falle.
  // Keine Bilder.
  QUIZ_ADD([
    // ===== Auswahl: Prozent =====
    { id: 'h5z-eiskugel', fam: 'preisanstieg-vom-alten-preis', cat: 'Zahlen', type: 'choice',
      q: 'Eine Kugel Eis kostete 2 €, jetzt kostet sie 2,50 €. Um wie viel Prozent ist sie teurer geworden?',
      opts: ['Um 20 %', 'Um 25 %', 'Um 50 %', 'Um 125 %'], a: 1, falle: 'Um 20 %', r: [1, 0, 2, 1, 0],
      ex: '50 Cent mehr sind ein Viertel des alten Preises von 2 €, also 25 %. Auf 20 % kommt nur, wer fälschlich vom neuen Preis 2,50 € aus rechnet.' },
    { id: 'h5z-besucher-minus', fam: 'um-mehr-als-hundert-gesunken', cat: 'Zahlen', type: 'choice',
      q: 'Die Besucherzahl eines Museums hat sich gegenüber dem Vorjahr verändert. Welche dieser Meldungen kann nicht stimmen?',
      opts: ['Um 150 % gestiegen', 'Um 150 % gesunken', 'Um 90 % gesunken', 'Auf 300 % gestiegen'], a: 1, falle: 'Um 150 % gestiegen', r: [1, 1, 2, 0, 0],
      ex: 'Um 100 % gesunken hieße schon: kein einziger Besucher mehr. Um 150 % sinken ergäbe weniger als null. Steigen kann eine Zahl dagegen um beliebig viel Prozent.' },
    { id: 'h5z-bier-schnaps', fam: 'alkohol-prozent-mal-menge', cat: 'Zahlen', type: 'choice',
      q: 'Was enthält mehr reinen Alkohol: ein halber Liter Bier mit 5 % oder ein doppelter Schnaps, also 4 cl mit 40 %?',
      opts: ['Das Bier', 'Der Schnaps', 'Beide gleich viel'], a: 0, falle: 'Der Schnaps', r: [1, 1, 2, 1, 0],
      ex: 'Bier: 5 % von 500 ml sind 25 ml Alkohol. Schnaps: 40 % von 40 ml sind nur 16 ml. Der hohe Prozentwert gilt für eine winzige Menge.' },

    // ===== Auswahl: Geld =====
    { id: 'h5z-sparkonto-inflation', fam: 'geldillusion-realzins', cat: 'Zahlen', type: 'choice',
      q: 'Auf deinem Sparkonto werden aus 1000 € mit Zinsen in einem Jahr 1020 €. Die Preise steigen im selben Jahr um 4 %. Kannst du dir jetzt mehr kaufen als vorher?',
      opts: ['Ja, für 20 € mehr', 'Nein, weniger', 'Genauso viel'], a: 1, falle: 'Ja, für 20 € mehr', r: [1, 1, 2, 0, 0],
      ex: 'Was vorher 1000 € kostete, kostet jetzt 1040 €. Deine 1020 € reichen dafür nicht mehr: Du hast mehr Euro, kannst dir aber weniger dafür kaufen.' },
    { id: 'h5z-mwst-erlassen', fam: 'mwst-erlassen-statt-rabatt', cat: 'Zahlen', type: 'choice',
      q: 'Ein Sofa kostet in zwei Läden gleich viel. Laden A gibt 19 % Rabatt, Laden B erlässt dir die enthaltene Mehrwertsteuer von 19 %. Wo zahlst du weniger?',
      opts: ['In Laden A', 'In Laden B', 'In beiden gleich viel'], a: 0, falle: 'In beiden gleich viel', r: [1, 1, 2, 1, 0],
      ex: 'Die 19 % kommen auf den Nettopreis: Bei 119 € Preis sind nur 19 € Steuer, knapp 16 %. B verlangt dann 100 €, A zieht volle 19 % ab: 96,39 €.' },
    { id: 'h5z-tanken-betrag', fam: 'fester-betrag-statt-fester-menge', cat: 'Zahlen', type: 'choice',
      q: 'Der Benzinpreis schwankt jede Woche. Was ist im Schnitt pro Liter billiger: jede Woche für denselben Betrag tanken oder jede Woche gleich viele Liter?',
      opts: ['Immer gleicher Betrag', 'Immer gleich viele Liter', 'Beides gleich teuer'], a: 0, falle: 'Beides gleich teuer', r: [1, 2, 2, 0, 0],
      ex: 'Mit festem Betrag tankst du mehr, wenn es billig ist. Beispiel 1,50 €/2,00 €: je 60 € → 70 l für 120 € (1,71 €/l); je 40 l → 80 l für 140 € (1,75 €/l).' },
    { id: 'h5z-zins-monatlich', fam: 'zinseszins-verdopplung', cat: 'Zahlen', type: 'choice',
      q: 'Was bringt in einem Jahr mehr: jeden Monat 1 % Zinsen mit Zinseszins – oder einmal 12 % Zinsen am Jahresende?',
      opts: ['Jeden Monat 1 %', 'Einmal 12 %', 'Beides gleich viel'], a: 0, falle: 'Beides gleich viel', r: [1, 1, 2, 0, 0],
      ex: 'Ab dem zweiten Monat gibt es Zinsen auch auf die schon gutgeschriebenen Zinsen. Zwölfmal 1 % mit Zinseszins ergibt gut 12,68 % – mehr als 12 %.' },

    // ===== Auswahl: Verhältnis und Durchschnitt =====
    { id: 'h5z-tempo-verdoppeln', fam: 'tempo-gewinn-bei-langsam', cat: 'Zahlen', type: 'choice',
      q: 'Auf einer 60 km langen Strecke: Was spart mehr Fahrzeit – 60 statt 30 km/h oder 120 statt 60 km/h?',
      opts: ['60 statt 30 km/h', '120 statt 60 km/h', 'Beides gleich viel'], a: 0, falle: 'Beides gleich viel', r: [1, 1, 2, 1, 0],
      ex: 'Mit 30 km/h dauern 60 km zwei Stunden, mit 60 km/h nur eine: 60 Minuten gespart. Von 60 auf 120 km/h sinkt die Fahrzeit nur von 60 auf 30 Minuten.' },
    { id: 'h5z-klassengroesse', fam: 'klassengroesse-aus-kindersicht', cat: 'Zahlen', type: 'choice',
      q: 'Eine Schule hat nur zwei Klassen: eine mit 10, eine mit 30 Kindern. Jedes Kind nennt die Größe seiner Klasse. Was ergibt der Schnitt dieser 40 Antworten?',
      opts: ['Weniger als 20', 'Genau 20', 'Mehr als 20'], a: 2, falle: 'Genau 20', r: [1, 1, 2, 0, 0],
      ex: '30 Kinder sagen „30“, nur 10 sagen „10“: (30 · 30 + 10 · 10) : 40 = 25. Die 20 wäre der Schnitt der zwei Klassen, nicht der 40 Antworten.' },
    { id: 'h5z-trefferquote', fam: 'simpson-trefferquote', cat: 'Zahlen', type: 'choice',
      q: 'Ina hat beim Basketball sowohl bei Nah- als auch bei Weitwürfen eine höhere Trefferquote als Tom. Kann Toms Gesamtquote trotzdem höher sein als ihre?',
      opts: ['Ja, das ist möglich', 'Nein, das ist unmöglich'], a: 0, falle: 'Nein, das ist unmöglich', r: [1, 2, 2, 0, 0],
      ex: 'Ja, wenn Tom fast nur nah wirft und Ina fast nur weit: Ina trifft nah 9 von 10 (90 %), weit 30 von 90 (33 %). Tom trifft nah 80 von 90 (89 %), weit 3 von 10 (30 %). Ina ist beide Male besser – und hat gesamt doch nur 39 %, Tom 83 %. Nahwürfe sind viel leichter, und Tom macht fast nur die leichten.' },
    { id: 'h5z-gleicher-geburtstag', fam: 'geburtstagsparadoxon', cat: 'Zahlen', type: 'choice',
      q: 'In einer Klasse sind 30 Kinder, ihre Geburtstage sind zufällig übers Jahr verteilt. Was ist wahrscheinlicher: Mindestens zwei haben am selben Tag Geburtstag – oder alle an verschiedenen Tagen?',
      opts: ['Mindestens zwei am selben Tag', 'Alle an verschiedenen Tagen'], a: 0, falle: 'Alle an verschiedenen Tagen', r: [1, 3, 3, 0, 0],
      ex: 'Es kommt nicht auf ein bestimmtes Kind an, sondern auf alle 435 Kinderpaare. Jedes Paar hat nur eine Chance von 1 in 365 – aber dass bei keinem einzigen der 435 Paare die Tage übereinstimmen, ist mit etwa 30 % unwahrscheinlich. Genau gerechnet haben mit gut 70 % Chance mindestens zwei am selben Tag Geburtstag.' },

    // ===== Zahl: Geld =====
    { id: 'h5z-rabattkarte', fam: 'tageskarte-ab-wann', cat: 'Zahlen', type: 'number',
      q: 'Eine Bahn-Rabattkarte kostet 100 € und halbiert ein Jahr lang jeden Fahrpreis. Bei wie vielen Euro Fahrkosten ohne Karte zahlst du mit Karte genau gleich viel?',
      a: 200, falle: '100', r: [1, 0, 2, 1, 0],
      ex: 'Die Karte spart nur die Hälfte des Fahrpreises. Erst bei 200 € Fahrkosten zahlst du mit Karte 100 € + 100 € = 200 € – genauso viel wie ohne.' },
    { id: 'h5z-minus-ein-monat', fam: 'jahreszins-anteilig', cat: 'Zahlen', type: 'number',
      q: 'Dein Konto ist genau einen Monat lang mit 1200 € im Minus. Die Bank verlangt 10 % Zinsen pro Jahr, für kürzere Zeit anteilig. Wie viele Euro Zinsen zahlst du?',
      a: 10, falle: '120', r: [1, 0, 2, 1, 0],
      ex: '10 % von 1200 € sind 120 € – aber für ein ganzes Jahr. Ein Monat ist ein Zwölftel davon: 120 € : 12 = 10 €.' },
  ]);
})();

// ---- show6.js ----
// Show 6 (Präfix h6-) – Akt 3 der Abend-Show (Quote 30–15 %): starke Fallen als Auswahlfrage.
// Die intuitive Falschantwort steht immer als Option da (Feld `falle`). Die vier Sprache-Fragen taugen fürs Finale (F ≥ 2).
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff', SOFT = '#b9bde8', CYANF = 'rgba(34,211,238,.35)';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const tx = (x, y, t, size = 18) => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;
  const line = (x1, y1, x2, y2, col = WHITE, w = 3, extra = '') =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra ? ' ' + extra : ''}/>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const polyline = (arr, col, w) => `<polyline points="${pts(arr)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- Bilder ----------

  // Kegelglas (Spitze unten): Höhe 140, oben 160 breit; Wasser bis zur halben Höhe (kleiner Kegel 70 hoch, 80 breit)
  function svgKegelglas() {
    const ax = 110, ay = 178, top = 38, half = 108, R = 80;
    let s = poly([[ax - R / 2, half], [ax + R / 2, half], [ax, ay]], `fill="${CYANF}" stroke="${CYAN}" stroke-width="2"`);
    s += polyline([[ax - R, top], [ax, ay], [ax + R, top]], WHITE, 4) + line(ax - R, top, ax + R, top, WHITE, 2.5);
    s += line(ax, ay, ax, 222, WHITE, 4) + `<ellipse cx="${ax}" cy="224" rx="42" ry="7" fill="none" stroke="${WHITE}" stroke-width="3.5"/>`;
    // Höhenmaß rechts: zwei gleich lange Hälften
    const mx = 222;
    s += line(mx, top, mx, ay, SOFT, 2.5) + line(mx - 7, top, mx + 7, top, SOFT, 2.5) + line(mx - 7, half, mx + 7, half, GOLD, 3) + line(mx - 7, ay, mx + 7, ay, SOFT, 2.5);
    s += line(ax + R / 2 + 6, half, mx - 10, half, GOLD, 2, 'stroke-dasharray="5 5"');
    s += tx(mx + 18, (top + half) / 2 + 6, '½', 18) + tx(mx + 18, (half + ay) / 2 + 6, '½', 18);
    return svg('0 0 252 240', s);
  }

  // Schachbrett 8 × 8 mit einem Läufer auf c1 (dunkles Feld)
  function svgLaeufer() {
    const c = 26, o = 6;
    let s = '';
    for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) {
      const dark = (r + k) % 2 === 1;
      s += `<rect x="${o + k * c}" y="${o + r * c}" width="${c}" height="${c}" fill="${dark ? '#4b3f8f' : '#d9d6f2'}"/>`;
    }
    s += `<rect x="${o}" y="${o}" width="${8 * c}" height="${8 * c}" fill="none" stroke="${WHITE}" stroke-width="2.5"/>`;
    const cx = o + 2 * c + c / 2, cy = o + 7 * c + c / 2;
    s += `<circle cx="${cx}" cy="${cy}" r="9" fill="${GOLD}" stroke="#1a1240" stroke-width="1.5"/>`;
    s += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#1a1240" style="font-family: Arial, Helvetica, sans-serif">L</text>`;
    return svg('0 0 220 220', s);
  }

  // Drei Spuren über dem Boden: A runde Welle, B Zykloide (Bögen mit Spitzen am Boden), C Schleifen
  function svgKaugummi() {
    const x0 = 40, rows = [72, 152, 232];
    let s = '';
    const r = 20, P = 2 * Math.PI * r;
    // A: glatte Welle, berührt den Boden waagerecht
    let A = [];
    for (let x = x0; x <= x0 + 2 * P; x += 2) A.push([x, rows[0] - r * (1 - Math.cos(2 * Math.PI * (x - x0) / P))]);
    // B: Zykloide x = r(t − sin t), Höhe r(1 − cos t)
    let B = [];
    for (let t = 0; t <= 4 * Math.PI + 1e-9; t += 0.05) B.push([x0 + r * (t - Math.sin(t)), rows[1] - r * (1 - Math.cos(t))]);
    // C: Schleifen (Punkt außerhalb des Rollkreises), unten am Boden
    const r2 = 15, d = 26;
    let C = [];
    for (let t = 0; t <= 4 * Math.PI + 1e-9; t += 0.05) C.push([x0 + 6 + r2 * t - d * Math.sin(t) + d, rows[2] - d * (1 - Math.cos(t))]);
    for (const [k, curve] of [[0, A], [1, B], [2, C]]) {
      s += line(x0 - 8, rows[k] + 3, 296, rows[k] + 3, SOFT, 2);
      s += polyline(curve, GOLD, 4);
      s += tx(16, rows[k] - 14, 'ABC'[k], 22);
    }
    return svg('0 0 300 244', s);
  }

  QUIZ_ADD([
    // ===================== Logik =====================
    { id: 'h6-lehrer-marathon', fam: 'konjunktion-wahrscheinlicher', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Tom ist 35, sehr schlank und läuft jeden Morgen 15 Kilometer. Was ist wahrscheinlicher?',
      opts: ['Tom ist Lehrer', 'Tom ist Lehrer und Marathonläufer', 'Beides gleich wahrscheinlich'], a: 0, falle: 'Tom ist Lehrer und Marathonläufer', r: [1, 2, 3, 0, 0],
      ex: 'Wer Lehrer und Marathonläufer ist, ist auch Lehrer – aber nicht jeder Lehrer läuft Marathon, und auch wer täglich 15 km läuft, muss keine Marathons laufen. Die zweite Aussage verlangt mehr und ist darum weniger wahrscheinlich; die Beschreibung lenkt nur ab.' },

    { id: 'h6-liter-eis', fam: 'liter-eis-wasser', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Was wiegt mehr: ein Liter Wasser oder ein Eisblock mit genau einem Liter Volumen?',
      opts: ['Der Liter Wasser', 'Der Eisblock', 'Beide gleich viel'], a: 0, falle: 'Beide gleich viel', r: [1, 2, 3, 0, 0],
      ex: 'Eis schwimmt auf Wasser, ist also leichter als gleich viel Wasser: Der Eisblock wiegt nur gut 900 Gramm, der Liter Wasser rund 1000.' },

    { id: 'h6-summe-sieben', fam: 'summe-sieben-ein-sechstel', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Was ist wahrscheinlicher: mit zwei Würfeln zusammen genau 7 zu werfen – oder mit einem einzigen Würfel eine 6?',
      opts: ['Die Summe 7', 'Die 6 mit einem Würfel', 'Beides gleich wahrscheinlich'], a: 2, falle: 'Die Summe 7', r: [1, 2, 2, 1, 0],
      ex: 'Egal, was der erste Würfel zeigt: Genau eine Zahl des zweiten ergänzt ihn zu 7. Das klappt in 1 von 6 Fällen – genau wie die 6 mit einem Würfel.' },

    { id: 'h6-basisrate-taeter', fam: 'basisrate-test', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Der Täter wohnt in einer Stadt mit 100 000 Einwohnern und hat ein Merkmal, das nur jeder Tausendste hat. Tom wohnt dort und hat das Merkmal auch; sonst weiß man nichts über ihn. Wie wahrscheinlich ist es, dass Tom der Täter ist?',
      opts: ['Über 99 %', 'Etwa 50 %', 'Etwa 10 %', 'Etwa 1 %'], a: 3, falle: 'Über 99 %', r: [1, 2, 3, 1, 0],
      ex: 'In der Stadt haben rund 100 Menschen das Merkmal, nur einer davon ist der Täter. Ohne weitere Hinweise ist Tom einer von 100: etwa 1 %.' },

    { id: 'h6-holz-waage', fam: 'gewicht-bein-hochziehen', cat: 'Logik', type: 'choice', noShuffle: true,
      q: 'Eine Schüssel Wasser steht auf der Küchenwaage: 2000 g. Du legst ein 100-g-Holzstück hinein, es schwimmt, nichts läuft über. Was zeigt die Waage jetzt?',
      opts: ['2000 g', '2100 g', 'Etwas dazwischen'], a: 1, falle: '2000 g', r: [1, 2, 3, 0, 0],
      ex: 'Alles in der Schüssel drückt auf die Waage, auch das schwimmende Holz: Das Wasser trägt es und gibt sein Gewicht an den Boden weiter. 2100 g.' },

    // ===================== Zahlen =====================
    { id: 'h6-umfrage-mindestens', fam: 'umfrage-mindestzahl', cat: 'Zahlen', type: 'choice', noShuffle: true,
      q: 'Bei einer Umfrage sagen genau 40 % Ja, genau 35 % Nein und genau 25 % „weiß nicht“. Wie viele Leute wurden mindestens befragt?',
      opts: ['10', '20', '40', '100'], a: 1, falle: '100', r: [2, 2, 2, 1, 0],
      ex: 'Bei 20 Befragten geht alles auf: 8 Ja, 7 Nein, 5 „weiß nicht“. 35 % sind 7/20 – das lässt sich nicht kürzen, also muss die Zahl der Befragten durch 20 teilbar sein.' },

    { id: 'h6-risiko-halbiert', fam: 'risiko-halbiert-absolut', cat: 'Zahlen', type: 'choice', noShuffle: true,
      q: 'Ein Mittel halbiert ein Risiko: Statt 2 von 1000 Menschen erkrankt nur noch 1 von 1000. Wie viele müssen es nehmen, damit eine Erkrankung weniger auftritt?',
      opts: ['2', '50', '500', '1000'], a: 3, falle: '2', r: [1, 2, 3, 1, 0],
      ex: 'Von 1000 Menschen, die es nehmen, erkrankt einer statt zwei. Es braucht also 1000, um einen Fall zu verhindern – „halbiert“ klingt nach viel mehr.' },

    { id: 'h6-vier-kinder', fam: 'vier-kinder-verteilung', cat: 'Zahlen', type: 'choice', noShuffle: true,
      q: 'Eine Familie hat vier Kinder. Jedes Kind ist mit gleicher Chance ein Junge oder ein Mädchen. Was ist wahrscheinlicher?',
      opts: ['2 Jungen und 2 Mädchen', 'Drei zu eins, egal wie', 'Beides gleich wahrscheinlich'], a: 1, falle: '2 Jungen und 2 Mädchen', r: [2, 2, 3, 1, 0],
      ex: 'Von 16 gleich wahrscheinlichen Reihenfolgen ergeben 6 ein 2:2, aber 8 ein 3:1 (je 4 mit drei Jungen und mit drei Mädchen). Nur 2 sind 4:0.' },

    { id: 'h6-beine-schnitt', fam: 'durchschnitt-ausreisser', cat: 'Zahlen', type: 'choice', noShuffle: true,
      q: 'Wie viele Menschen haben mehr Beine als der Durchschnitt aller Menschen?',
      opts: ['Fast niemand', 'Etwa die Hälfte', 'Fast alle'], a: 2, falle: 'Fast niemand', r: [1, 3, 3, 0, 0],
      ex: 'Manche Menschen haben weniger als zwei Beine, mehr hat kaum jemand. Der Schnitt liegt also knapp unter 2 – und fast jeder mit zwei Beinen darüber.' },

    // ===================== Zeit =====================
    { id: 'h6-zeigerspitze', fam: 'zeigerspitze-tempo', cat: 'Zeit', type: 'choice', noShuffle: true,
      q: 'Der Minutenzeiger einer normalen Zeigeruhr ist doppelt so lang wie der Stundenzeiger, beide laufen gleichmäßig. Wievielmal so schnell wie die Spitze des Stundenzeigers bewegt sich die Spitze des Minutenzeigers?',
      opts: ['2-mal', '6-mal', '12-mal', '24-mal'], a: 3, falle: '12-mal', r: [2, 2, 2, 1, 0],
      ex: 'Der Minutenzeiger schafft eine Runde pro Stunde, der Stundenzeiger braucht dafür 12 Stunden. Dazu ist der Kreis, den die Spitze des Minutenzeigers zieht, doppelt so lang: 12 · 2 = 24-mal so schnell.' },

    { id: 'h6-februar-wochen', fam: 'volle-kalenderwochen', cat: 'Zeit', type: 'choice', noShuffle: true,
      q: 'Ein Februar hat 28 Tage. Wie viele vollständige Wochen von Montag bis Sonntag liegen mindestens darin?',
      opts: ['2', '3', '4'], a: 1, falle: '4', r: [1, 2, 3, 0, 0],
      ex: 'Nur wenn der 1. Februar ein Montag ist, passen vier ganze Wochen hinein. Sonst sind Anfang und Ende angeschnitten, und es bleiben drei.' },

    // ===================== Bilder =====================
    { id: 'h6-kegelglas', fam: 'volumen-hoch-drei', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das kegelförmige Glas ist bis zur halben Höhe gefüllt. Welcher Teil des Glases ist voll?', svg: svgKegelglas(),
      opts: ['Die Hälfte', 'Ein Viertel', 'Ein Achtel'], a: 2, falle: 'Die Hälfte', r: [1, 2, 3, 1, 0],
      ex: 'Das Wasser bildet einen kleinen Kegel, halb so hoch und halb so breit wie das Glas – in allen drei Richtungen halb: ½ · ½ · ½ = ein Achtel.' },

    { id: 'h6-laeufer-felder', fam: 'laeufer-feldfarbe', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Der Läufer zieht nur schräg. Wie viele Felder kann er mit beliebig vielen Zügen erreichen – sein eigenes mitgezählt?', svg: svgLaeufer(),
      opts: ['64', '63', '32', '16'], a: 2, falle: '64', r: [1, 2, 3, 0, 0],
      ex: 'Wer nur schräg zieht, bleibt immer auf derselben Feldfarbe. Der Läufer erreicht die 32 dunklen Felder – die aber alle, kein einziges helles.' },

    { id: 'h6-kaugummi-spur', fam: 'zykloide-spur', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Auf der Lauffläche eines rollenden Fahrradreifens klebt ein Kaugummi. Welche Spur zieht er durch die Luft?', svg: svgKaugummi(),
      opts: ['A', 'B', 'C'], a: 1, falle: 'A', r: [1, 3, 3, 0, 0],
      ex: 'Wo der Reifen den Boden berührt, steht er kurz still. Der Kaugummi setzt dort senkrecht auf und hebt senkrecht ab: Bögen mit Spitzen, keine runde Welle.' },

    // ===================== Sprache (finaletauglich) =====================
    { id: 'h6-butterbrot-urlaub', fam: 'nichts-doppelsinn', cat: 'Sprache', type: 'choice', noShuffle: true,
      q: '„Nichts ist besser als Urlaub.“ – „Ein Butterbrot ist besser als nichts.“ Beides stimmt. Ist ein Butterbrot dann besser als Urlaub?',
      opts: ['Ja', 'Nein', 'Kann man nicht sagen'], a: 1, falle: 'Ja', r: [1, 3, 2, 0, 0],
      ex: '„Nichts ist besser als Urlaub“ heißt: Es gibt nichts Besseres – also auch kein Butterbrot. Im zweiten Satz bedeutet „nichts“ dagegen: gar nichts zu haben.' },

    { id: 'h6-verheiratet', fam: 'satz-doppeldeutig', cat: 'Sprache', type: 'choice', noShuffle: true,
      q: '„Lisa und Ben sind verheiratet.“ Steht damit fest, dass die beiden miteinander verheiratet sind?',
      opts: ['Ja, miteinander', 'Nein, das bleibt offen', 'Nein, sie sind es nicht'], a: 1, falle: 'Ja, miteinander', r: [1, 3, 2, 0, 0],
      ex: 'Der Satz stimmt auch, wenn jeder mit jemand anderem verheiratet ist: „Lisa und Ben sind verheiratet – aber nicht miteinander.“ Gemeint ist es oft – sicher ist es nicht.' },

    { id: 'h6-rast-rost', fam: 'modus-tollens', cat: 'Sprache', type: 'choice', noShuffle: true,
      q: '„Wer rastet, der rostet.“ Angenommen, das gilt ausnahmslos. Welcher Satz folgt daraus sicher?',
      opts: ['Ohne Rast kein Rost', 'Ohne Rost keine Rast', 'Wo Rost ist, war Rast'], a: 1, falle: 'Ohne Rast kein Rost', r: [1, 2, 3, 0, 0],
      ex: 'Wer rastet, rostet – wer nicht rostet, kann also nicht gerastet haben. Rost kann aber auch andere Gründe haben, darum folgen die anderen beiden Sätze nicht.' },

    { id: 'h6-aelterer-herr', fam: 'absoluter-komparativ', cat: 'Sprache', type: 'choice', noShuffle: true,
      q: 'Im Bus sitzen „ein älterer Herr“ und „ein alter Herr“. Wer ist nach üblichem Sprachgebrauch eher der Jüngere?',
      opts: ['Der ältere Herr', 'Der alte Herr', 'Beide gleich alt'], a: 0, falle: 'Der alte Herr', r: [1, 2, 3, 0, 0],
      ex: 'Ohne Vergleich schwächt „älter“ ab: Ein älterer Herr ist nicht mehr ganz jung, ein alter Herr ist richtig alt. Der Komparativ macht ihn hier jünger.' },
  ]);
})();

// ---- showfa.js ----
// Paket showfa – Finale der Abend-Show als AUSWAHL: „Alle sind sich sicher und liegen falsch.“
// Jede Frage hat eine sehr verlockende Falschantwort, die als Option dasteht (Feld `falle`).
// Ein Gedanke, keine Rechenkette; die Erklärzeile räumt den absehbaren Einwand ab.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const GOLD = '#ffc940';
  const tx = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;

  // Schild mit Sprichwort – das „IM“ steht am Zeilenende und noch einmal am Zeilenanfang.
  function svgSchild() {
    let s = `<rect class="card" x="16" y="12" width="236" height="150" rx="12"/>`;
    ['MORGENSTUND', 'HAT GOLD IM', 'IM MUND'].forEach((t, i) => { s += tx(134, 56 + i * 42, t, 24, 'letter-spacing="0.5"'); });
    return svg('0 0 268 174', s);
  }

  // Zwei Wege von A nach B: weiß ums Eck (rechts, dann hoch), gelb als Treppe (hoch, dann rechts …).
  // Stufen: senkrecht 35 + 40 + 25 + 40 = 140, waagerecht 50 + 50 + 60 + 40 = 200 – genau wie der weiße Weg.
  function svgTreppenweg() {
    const A = [34, 168], B = [234, 28];
    const stairs = [[34, 168], [34, 133], [84, 133], [84, 93], [134, 93], [134, 68], [194, 68], [194, 28], [234, 28]];
    let s = `<polyline class="ln" points="${A[0]},${A[1]} ${B[0]},${A[1]} ${B[0]},${B[1]}"/>`;
    s += `<polyline points="${stairs.map(p => p.join(',')).join(' ')}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<circle class="accent" cx="${A[0]}" cy="${A[1]}" r="6"/><circle class="accent" cx="${B[0]}" cy="${B[1]}" r="6"/>`;
    s += tx(18, 190, 'A', 20) + tx(250, 22, 'B', 20);
    return svg('0 0 268 200', s);
  }

  // Weg-Zeit-Diagramm: hin (weiß), Pause (weiß, waagerecht), zurück zum Start (gelb, bis auf null).
  function svgWegZeit() {
    const ox = 44, oy = 158;
    let s = `<polyline class="ln" points="${ox},22 ${ox},${oy} 276,${oy}"/>`;
    s += `<polyline class="ln" points="${ox},${oy} 112,62 168,62"/>`;
    s += `<line x1="168" y1="62" x2="248" y2="${oy}" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<text class="tx" x="${ox + 8}" y="20" font-size="14" font-weight="700">Entfernung vom Start</text>`;
    s += tx(250, oy + 20, 'Zeit', 14);
    return svg('0 0 290 186', s);
  }

  QUIZ_ADD([
    // ================= Sprache =================
    { id: 'hfa-elfhundert', fam: 'elftausend-elfhundert-elf', cat: 'Sprache', type: 'choice',
      q: 'Jemand diktiert dir eine Zahl: „elftausend-elfhundert-elf“. Welche Zahl schreibst du auf?',
      opts: ['11 111', '12 111', '11 211', '111 111'], a: 1, falle: '11 111', r: [1, 1, 3, 1, 0],
      ex: 'Elfhundert sind 1100. Also 11 000 + 1100 + 11 = 12 111. Die 11 111 hieße elftausend-einhundert-elf.' },
    { id: 'hfa-abc-mitte', fam: 'abc-mitte', cat: 'Sprache', type: 'choice',
      q: 'Welcher Buchstabe steht genau in der Mitte des Alphabets von A bis Z – mit gleich vielen Buchstaben vor ihm wie nach ihm?',
      opts: ['Das M', 'Das N', 'Keiner'], a: 2, falle: 'Das M', r: [1, 1, 2, 1, 0],
      ex: 'Das Alphabet hat 26 Buchstaben, eine gerade Zahl. Vor dem M stehen 12 und nach ihm 13, beim N umgekehrt – eine genaue Mitte gibt es nicht.' },
    { id: 'hfa-auf-ein-drittel', fam: 'auf-oder-um-senken', cat: 'Sprache', type: 'choice',
      q: 'Ein Mantel kostet 90 €. Im Schlussverkauf wird sein Preis auf ein Drittel gesenkt. Wie viel kostet der Mantel jetzt?',
      opts: ['60 €', '30 €', '45 €', '33 €'], a: 1, falle: '60 €', r: [1, 1, 2, 1, 0],
      ex: '„Auf ein Drittel“ nennt den neuen Preis: 90 € : 3 = 30 €. Die 60 € kämen heraus, wenn der Preis „um ein Drittel“ gesenkt würde.' },

    // ================= Zeit =================
    { id: 'hfa-gegenwind', fam: 'rueckenwind-gegenwind', cat: 'Zeit', type: 'choice',
      q: 'Ein Flugzeug fliegt mit Rückenwind hin und bei gleich starkem Gegenwind dieselbe Strecke zurück. Wie lange dauern Hin- und Rückflug zusammen, verglichen mit Windstille?',
      opts: ['Genauso lang', 'Länger', 'Kürzer'], a: 1, falle: 'Genauso lang', r: [1, 2, 3, 0, 0],
      ex: 'Beispiel: 300 km, Flugzeug 100 km/h, Wind 50 km/h. Hin (150 km/h) dauert es 2 h, zurück (50 km/h) 6 h – zusammen 8 h statt 3 + 3 = 6 h. Das gilt bei jedem Wind, der schwächer ist als das Flugzeug: Im Gegenwind ist man langsamer und damit länger unterwegs, deshalb verliert man zurück mehr Zeit, als man hin gewinnt.' },
    { id: 'hfa-der-dreissigste', fam: 'datum-morgen-monatsende', cat: 'Zeit', type: 'choice',
      q: 'Heute ist Mittwoch, der 30. Auf welchen Wochentag fällt der nächste Monatserste?',
      opts: ['Donnerstag', 'Freitag', 'Das hängt vom Monat ab'], a: 2, falle: 'Donnerstag', r: [1, 2, 2, 0, 0],
      ex: 'Hat der Monat 30 Tage, ist schon morgen der 1. – ein Donnerstag. Hat er 31 Tage, ist der 1. erst übermorgen, also am Freitag.' },
    { id: 'hfa-stehende-uhr', fam: 'stehende-uhr', cat: 'Zeit', type: 'choice',
      q: 'Welche Zeigeruhr zeigt öfter die genau richtige Zeit: eine, die stehen geblieben ist, oder eine, die jeden Tag eine Minute nachgeht?',
      opts: ['Die stehen gebliebene', 'Die nachgehende', 'Beide gleich oft'], a: 0, falle: 'Die nachgehende', r: [1, 2, 2, 0, 0],
      ex: 'Die stehende stimmt zweimal am Tag. Die nachgehende stimmt erst wieder, wenn sie volle 12 Stunden verloren hat – das dauert 720 Tage.' },

    // ================= Bilder =================
    { id: 'hfa-schild', fam: 'doppeltes-wort-uebersehen', cat: 'Bilder', type: 'choice',
      q: 'Wie viele Wörter stehen insgesamt auf dem Schild?', svg: svgSchild(),
      opts: ['Vier', 'Fünf', 'Sechs', 'Sieben'], a: 2, falle: 'Fünf', noShuffle: true, r: [1, 0, 3, 1, 0],
      ex: 'Das „im“ steht zweimal da: am Ende der zweiten und am Anfang der dritten Zeile. Morgenstund – hat – Gold – im – im – Mund: sechs Wörter.' },
    { id: 'hfa-treppenweg', fam: 'umfang-treppe', cat: 'Bilder', type: 'choice',
      q: 'Alle Ecken sind rechte Winkel. Welcher Weg von A nach B ist kürzer?', svg: svgTreppenweg(),
      opts: ['Der gelbe Treppenweg', 'Der weiße Weg ums Eck', 'Beide sind gleich lang'], a: 2, falle: 'Der gelbe Treppenweg', r: [1, 2, 2, 0, 0],
      ex: 'Die waagerechten Stufenstücke sind zusammen so lang wie die untere weiße Strecke, die senkrechten so lang wie die rechte. Beide Wege sind gleich lang.' },
    { id: 'hfa-weg-zeit', fam: 'weg-zeit-diagramm', cat: 'Bilder', type: 'choice',
      q: 'Die Linie zeigt, wie weit ein Radfahrer vom Start entfernt ist. Was zeigt der gelbe Abschnitt?', svg: svgWegZeit(),
      opts: ['Er fährt bergab', 'Er fährt zurück zum Start', 'Er bremst immer stärker'], a: 1, falle: 'Er fährt bergab', r: [1, 2, 2, 0, 0],
      ex: 'Die Linie ist kein Höhenprofil, sie zeigt die Entfernung vom Start. Sinkt sie gleichmäßig bis auf null, fährt er mit festem Tempo zum Start zurück.' },

    // ================= Logik =================
    { id: 'hfa-vorsprung', fam: 'vorsprung-kette', cat: 'Logik', type: 'choice',
      q: 'Über 100 m gewinnt Anna, Ben ist da erst bei 90 m. Jetzt startet Anna 10 m hinter der Startlinie, beide laufen so schnell wie zuvor. Wer gewinnt?',
      opts: ['Anna gewinnt wieder', 'Ben gewinnt', 'Beide sind gleichzeitig da'], a: 0, falle: 'Beide sind gleichzeitig da', r: [1, 2, 3, 0, 0],
      ex: 'Nach 100 m ist Anna an der 90-m-Marke – genau dort ist dann auch Ben. Die letzten 10 m läuft die schnellere Anna vor ihm ins Ziel.' },
    { id: 'hfa-ruecken-osten', fam: 'rueckenlage-himmelsrichtung', cat: 'Logik', type: 'choice',
      q: 'Du liegst auf dem Rücken im Gras und schaust in den Himmel. Dein Kopf zeigt nach Norden, die Füße nach Süden. Auf welcher Seite von dir liegt Osten?',
      opts: ['Rechts von dir', 'Links von dir'], a: 1, falle: 'Rechts von dir', r: [1, 2, 3, 0, 0],
      ex: 'Wer nach Süden schaut und sich nach hinten ins Gras legt, hat den Kopf im Norden – und Osten wie zuvor zur Linken. Rechts ist Osten nur auf der Karte.' },

    // ================= Zahlen =================
    { id: 'hfa-zehn-haende', fam: 'zehn-haende-finger', cat: 'Zahlen', type: 'choice',
      q: 'Ein Mensch hat zehn Finger. Wie viele Finger haben zehn Hände?',
      opts: ['10', '20', '50', '100'], a: 2, falle: '100', noShuffle: true, r: [1, 0, 3, 1, 0],
      ex: 'Zehn Finger hat ein Mensch an zwei Händen – jede Hand hat fünf. Zehn Hände haben also 10 × 5 = 50 Finger, nicht 10 × 10.' },
    { id: 'hfa-stockwerke', fam: 'stockwerk-stufen', cat: 'Zahlen', type: 'choice',
      q: 'Vom 1. bis zum 3. Stock sind es 40 Treppenstufen. Wie viele Stufen sind es vom 1. bis zum 6. Stock, wenn alle Stockwerke gleich hoch sind?',
      opts: ['80 Stufen', '90 Stufen', '100 Stufen', '120 Stufen'], a: 2, falle: '80 Stufen', noShuffle: true, r: [1, 1, 2, 1, 0],
      ex: 'Vom 1. zum 3. Stock geht es nur zwei Stockwerke hoch: 20 Stufen je Stockwerk. Vom 1. zum 6. sind es fünf Stockwerke, also 5 × 20 = 100.' },
    { id: 'hfa-eckpfaehle', fam: 'puzzle-randteile', cat: 'Zahlen', type: 'choice',
      q: 'Ein quadratisches Beet ist eingezäunt. An jeder der vier Seiten stehen 5 Pfähle, die Eckpfähle mitgezählt. Wie viele Pfähle hat der Zaun insgesamt?',
      opts: ['16', '18', '20', '24'], a: 0, falle: '20', noShuffle: true, r: [1, 0, 3, 1, 0],
      ex: 'Jeder Eckpfahl gehört zu zwei Seiten zugleich. 4 × 5 = 20 zählt die vier Ecken doppelt – es sind 20 − 4 = 16 Pfähle.' },
  ]);
})();

// ---- showfb.js ----
// Show-Paket „Finale als Zahl“: Alle sind sich sicher und liegen falsch –
// eine Zahl springt ins Auge und ist falsch. Nur Zahlfragen, jede mit Feld `falle`.
(function () {
  QUIZ_ADD([
    // ---------- Sprache: am Wortlaut hängt es ----------
    { id: 'hfb-nuechtern', fam: 'nuechterner-magen', cat: 'Sprache', type: 'number',
      q: 'Herr Kraus isst gleich nach dem Aufstehen vier Eier, eines nach dem anderen. Wie viele davon isst er auf nüchternen Magen?',
      a: 1, falle: '4', r: [1, 1, 2, 0, 0],
      ex: 'Nüchtern ist der Magen nur, solange er leer ist. Schon nach dem ersten Ei ist er es nicht mehr – also 1 Ei, nicht alle 4.' },
    { id: 'hfb-markt', fam: 'entgegen-zum-markt', cat: 'Sprache', type: 'number',
      q: 'Du gehst mit leeren Händen zum Markt. Dir kommen 3 Bauern entgegen, jeder trägt 2 Körbe mit je 4 Hühnern. Wie viele Hühner sind unterwegs zum Markt?',
      a: 0, falle: '24', r: [1, 1, 2, 1, 0],
      ex: 'Wer dir entgegenkommt, geht vom Markt weg – samt allen 24 Hühnern. Zum Markt gehst nur du, und du hast kein Huhn dabei.' },
    { id: 'hfb-enten', fam: 'enten-in-reihe', cat: 'Sprache', type: 'number',
      q: 'Enten schwimmen hintereinander: zwei Enten vor einer Ente, zwei Enten hinter einer Ente und eine Ente zwischen zwei Enten. Wie viele Enten sind es mindestens?',
      a: 3, falle: '5', r: [1, 1, 2, 1, 0],
      ex: 'Drei Enten in einer Reihe genügen: Vor der letzten schwimmen zwei, hinter der ersten zwei, die mittlere ist zwischen zwei. Nicht 2 + 1 + 2 = 5.' },

    // ---------- Logik: beim Zusammenfügen und Zerteilen ----------
    { id: 'hfb-tische', fam: 'tische-zusammenschieben', cat: 'Logik', type: 'number',
      q: 'An jede Seite eines quadratischen Tisches passen 2 Stühle. Du schiebst zwei solche Tische zu einer Tafel zusammen. Wie viele Stühle passen jetzt daran?',
      a: 12, falle: '16', r: [1, 1, 2, 1, 0],
      ex: 'Getrennt haben die zwei Tische zusammen 16 Plätze (je 8). Wo sie aneinanderstoßen, fallen zwei Seiten mit je 2 Plätzen weg: 16 − 4 = 12 – je 4 an den langen Seiten, je 2 an den Enden.' },
    { id: 'hfb-sockenpaare', fam: 'socken-verloren-paare', cat: 'Logik', type: 'number',
      q: 'Du hast 5 Paar Socken, jedes Paar in einer anderen Farbe. Drei einzelne Socken gehen verloren. Wie viele vollständige Paare hast du dann mindestens noch?',
      a: 2, falle: '3', r: [1, 1, 2, 1, 0],
      ex: 'Im schlechtesten Fall fehlt aus drei verschiedenen Paaren je eine Socke – dann bleiben nur 2 Paare. 7 Socken sind nicht automatisch 3 Paare.' },
    { id: 'hfb-eisblock', fam: 'koerper-flaechen', cat: 'Logik', type: 'number',
      q: 'Ein Würfel hat 6 Flächen. Zwei gleich große Eiswürfel frieren passgenau Fläche an Fläche zu einem glatten Block zusammen, die Fuge ist nicht mehr zu sehen. Wie viele Flächen hat dieser Block?',
      a: 6, falle: '10', r: [1, 1, 2, 0, 0],
      ex: 'Der Block ist ein Quader und hat wie jeder Quader 6 Flächen. Nachgezählt: Die zwei Würfel haben zusammen 12 Flächen, 2 davon liegen innen an der Fuge – bleiben 10. An den vier langen Seiten wachsen aber je zwei Würfelflächen zu einer zusammen: 10 − 4 = 6.' },
    { id: 'hfb-hefte', fam: 'genau-zwei-richtig', cat: 'Logik', type: 'number',
      q: 'Drei Kinder bekommen ihre drei Hefte blind zurück, jedes Kind eins. Bei wie vielen der 6 möglichen Verteilungen haben genau zwei Kinder ihr eigenes Heft?',
      a: 0, falle: '3', r: [1, 1, 2, 1, 0],
      ex: 'Haben zwei Kinder ihr eigenes Heft, bleibt für das dritte nur sein eigenes übrig – dann sind es drei. „Genau zwei richtig“ gibt es also nie.' },
    { id: 'hfb-quadrat-weg', fam: 'runde-zurueck-am-start', cat: 'Logik', type: 'number',
      q: 'Ein quadratischer Platz hat 100 m lange Seiten. Du gehst von einer Ecke aus drei Seiten entlang. Wie viele Meter Luftlinie bist du dann vom Start entfernt?',
      a: 100, falle: '300', r: [1, 1, 2, 0, 0],
      ex: 'Nach drei Seiten stehst du an der Nachbarecke deines Startpunkts – es fehlt nur noch die vierte Seite. Luftlinie sind das 100 m, nicht 300.' },

    // ---------- Zahlen: die naheliegende Rechnung stimmt nicht ----------
    { id: 'hfb-halbzeit', fam: 'halbzeitstaende-zaehlen', cat: 'Zahlen', type: 'number',
      q: 'Ein Fußballspiel endet 3:2. Wie viele verschiedene Halbzeitstände sind möglich?',
      a: 12, falle: '6', r: [1, 1, 2, 1, 0],
      ex: 'Das eine Team kann zur Pause 0, 1, 2 oder 3 Tore haben, das andere 0, 1 oder 2: 4 × 3 = 12 Stände. Wer 3 × 2 = 6 rechnet, vergisst die Null.' },
    { id: 'hfb-gluecksrad', fam: 'ungerade-nicht-die-haelfte', cat: 'Zahlen', type: 'number',
      q: 'Ein Glücksrad hat fünf gleich große Felder mit den Zahlen 1 bis 5. Du drehst es 100-mal. Wie oft ist dabei im Schnitt eine ungerade Zahl zu erwarten?',
      a: 60, falle: '50', r: [1, 1, 2, 0, 0],
      ex: 'Von 1 bis 5 sind drei Zahlen ungerade (1, 3, 5), aber nur zwei gerade. Also trifft jede Drehung mit Wahrscheinlichkeit 3/5 eine ungerade Zahl – im Schnitt 60 von 100, nicht die Hälfte.' },
    { id: 'hfb-falten', fam: 'falten-lagen', cat: 'Zahlen', type: 'number',
      q: 'Du faltest ein großes Blatt Papier immer wieder genau in der Mitte. Nach wie vielen Faltungen liegen 16 Lagen übereinander?',
      a: 4, falle: '8', r: [1, 1, 2, 0, 0],
      ex: 'Jede Faltung verdoppelt die Zahl der Lagen: 2, 4, 8, 16. Es braucht also nur 4 Faltungen – nicht 16 : 2 = 8.' },
    { id: 'hfb-anstossen', fam: 'handshakes', cat: 'Zahlen', type: 'number',
      q: 'Acht Freunde sitzen um einen runden Tisch. Jeder stößt genau einmal mit jedem seiner beiden Sitznachbarn an. Wie oft klingen dabei zwei Gläser aneinander?',
      a: 8, falle: '16', r: [1, 1, 2, 0, 0],
      ex: 'An jedem Anstoßen sind zwei Leute beteiligt. 8 × 2 = 16 zählt deshalb jedes doppelt – es klingt 8-mal, einmal je Nachbarpaar.' },

    // ---------- Zeit ----------
    { id: 'hfb-uhr-vorwaerts', fam: 'zeigerwecker-12h', cat: 'Zeit', type: 'number',
      q: 'Deine Zeigeruhr (12-Stunden-Zifferblatt, ohne Datum) geht eine Stunde vor. Anhalten geht nicht, die Zeiger lassen sich nur vorwärts drehen. Um wie viele Stunden musst du sie mindestens weiterdrehen, damit sie stimmt?',
      a: 11, falle: '23', r: [1, 1, 2, 1, 0],
      ex: 'Das Zifferblatt wiederholt sich alle 12 Stunden. Statt 1 Stunde zurück drehst du also 11 Stunden vor – 23 wären eine volle Runde zu viel.' },
    { id: 'hfb-seilbahn', fam: 'busumlauf-anzahl', cat: 'Zeit', type: 'number',
      q: 'Nur eine Gondel pendelt: 8 Minuten pro Richtung, 4 Minuten Halt oben wie unten. Im Tal fährt sie dir eben davon. In wie vielen Minuten fährt sie dort wieder ab?',
      a: 24, falle: '12', r: [2, 0, 2, 1, 0],
      ex: 'Die Gondel muss hinauf (8), oben halten (4), wieder herunter (8) und unten halten (4): 24 Minuten. 12 Minuten reichen nur für eine Richtung.' },
  ]);
})();

// ---- sml-bilder.js ----
// Paket A für „Schluss mit lustig“ (Präfix smla-): 27 Bild-Aufwärmer & Bildrätsel (Kategorie „Bilder“).
// Zielverteilung: 8× 90 %, 7× 85 %, 4× 80 %, 4× 75 %, 1× 55 %, 3× 25 %. Keine Zählbilder.
(function () {
  const { svg, gearPath } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Bausteine ----------
  const PINK = '#ff7ab6', CYAN = '#22d3ee', GOLD = '#ffc940', WHITE = '#f3f4ff',
    VIOLET = '#a78bfa', DARK = '#1a1240', SOFT = '#b9bde8', SLATE = '#334155', BG = '#071715';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const ln = (x1, y1, x2, y2, extra = '') =>
    `<line class="ln" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra ? ' ' + extra : ''}/>`;
  const tx = (x, y, t, size = 16, extra = '') =>
    `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const txInv = (x, y, t, size = 16, extra = '') =>
    `<text class="tx inv" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="800"${extra ? ' ' + extra : ''}>${t}</text>`;
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const box = (x, y, w, h) => `<rect class="cell" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8"/>`;
  const L = 'ABCD';

  // Analoguhr ohne Ziffern (optional mit frei wählbarem Stundenwinkel für unmögliche Stellung)
  function miniClock(cx, cy, r, h, m, { hourDeg = null, nums = false } = {}) {
    let s = `<circle class="ln face" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, major = i % 3 === 0, r1 = major ? r * 0.72 : r * 0.84;
      s += `<line class="ln" x1="${f1(cx + r1 * Math.sin(a))}" y1="${f1(cy - r1 * Math.cos(a))}" x2="${f1(cx + r * 0.96 * Math.sin(a))}" y2="${f1(cy - r * 0.96 * Math.cos(a))}" stroke-width="${major ? 3 : 1.8}"/>`;
      if (nums && major) {
        const lbl = i === 0 ? '12' : String(i);
        s += tx(cx + r * 0.56 * Math.sin(a), cy - r * 0.56 * Math.cos(a) + 4.5, lbl, 11);
      }
    }
    const ha = (hourDeg != null ? hourDeg : ((h % 12) + m / 60) * 30) * Math.PI / 180;
    const ma = m * 6 * Math.PI / 180;
    s += `<line class="hand" x1="${cx}" y1="${cy}" x2="${f1(cx + r * 0.48 * Math.sin(ha))}" y2="${f1(cy - r * 0.48 * Math.cos(ha))}" stroke-width="4.8"/>`;
    s += `<line class="hand" x1="${cx}" y1="${cy}" x2="${f1(cx + r * 0.80 * Math.sin(ma))}" y2="${f1(cy - r * 0.80 * Math.cos(ma))}" stroke-width="2.6"/>`;
    s += `<circle class="accent" cx="${cx}" cy="${cy}" r="3.8"/>`;
    return s;
  }

  // Isometrischer Würfel mit Augen oder farbigen Flächen
  function isoCube(ox, oy, c, { top, left, right, pipsTop = 0, pipsLeft = 0, pipsRight = 0, arrowTop = null } = {}) {
    const a = c * Math.cos(Math.PI / 6), b = c * 0.5;
    const P = (x, y, z) => [ox + (x - y) * a, oy + (x + y) * b - z * c];
    const face = (arr, fill) => poly(arr, `fill="${fill}" stroke="${DARK}" stroke-width="2" stroke-linejoin="round"`);
    let s = '';
    s += face([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], top);
    s += face([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], left);
    s += face([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], right);

    // Augen in lokalen Flächenkoordinaten (u,v in 0..1)
    const pipMap = {
      1: [[0.5, 0.5]],
      2: [[0.26, 0.26], [0.74, 0.74]],
      3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
      4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
      5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
      6: [[0.26, 0.22], [0.74, 0.22], [0.26, 0.5], [0.74, 0.5], [0.26, 0.78], [0.74, 0.78]],
    };
    const drawPips = (n, mapFn) => {
      if (!n) return '';
      return pipMap[n].map(([u, v]) => {
        const [px, py] = mapFn(u, v);
        return `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(c * 0.088)}" fill="${DARK}"/>`;
      }).join('');
    };
    s += drawPips(pipsTop, (u, v) => P(u, v, 1));
    s += drawPips(pipsLeft, (u, v) => P(u, 1, 1 - v));
    s += drawPips(pipsRight, (u, v) => P(1, 1 - u, 1 - v));

    // Pfeil auf der Deckfläche (arrowTop = 'toCyan' | 'toGold' | 'awayGold' | 'awayCyan')
    if (arrowTop) {
      // Deckfläche: x in [0,1] (Richtung Gold = +x), y in [0,1] (Richtung Cyan = +y)
      const dirs = {
        toCyan:   [[0.5, 0.20], [0.5, 0.82], [0.26, 0.58], [0.74, 0.58]],
        awayCyan: [[0.5, 0.80], [0.5, 0.18], [0.26, 0.42], [0.74, 0.42]],
        toGold:   [[0.20, 0.5], [0.82, 0.5], [0.58, 0.26], [0.58, 0.74]],
        awayGold: [[0.80, 0.5], [0.18, 0.5], [0.42, 0.26], [0.42, 0.74]],
      };
      const [p0, p1, w1, w2] = dirs[arrowTop].map(([u, v]) => P(u, v, 1));
      s += `<line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" stroke="${WHITE}" stroke-width="3.2" stroke-linecap="round"/>`;
      s += poly([p1, w1, w2], `fill="${WHITE}"`);
    }
    return s;
  }

  // Drehpfeil über einem Rad
  function spinArrow(cx, cy, r, cw = true) {
    const y = cy - r - 14;
    const x1 = cw ? cx - 18 : cx + 18, x2 = cw ? cx + 18 : cx - 18;
    const dir = cw ? 1 : -1;
    const tip = [x2 + dir * 5, y + 6];
    const b1 = [x2 - dir * 5, y - 3];
    const b2 = [x2 - dir * 2, y + 9];
    return `<path d="M ${f1(x1)} ${f1(y + 5)} Q ${cx} ${f1(y - 10)} ${f1(x2)} ${f1(y + 5)}" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-linecap="round"/>` +
      poly([tip, b1, b2], `fill="${GOLD}"`);
  }

  // ===================== 90 % (8 Grafiken) =====================

  // 1. Thermometer: Skala +2 bis -10, Flüssigkeit genau 1 Strich ÜBER -5 (= -4 °C)
  function svgThermometer() {
    // 1 °C = 10 px, 0 °C bei y = 52
    const yOf = (deg) => 52 - deg * 10;
    const tx0 = 112;
    let s = '';
    // Gehäuse & Kugel als ein einziger geschlossener Pfad (Rohr w=15 trifft Kugel R=20 bei dy=sqrt(20²-15²)=13.2 -> y=160.8)
    const jy = 160.8;
    s += `<path class="ln face" d="M ${tx0 - 15} ${jy} L ${tx0 - 15} 29 A 15 15 0 0 1 ${tx0 + 15} 29 L ${tx0 + 15} ${jy} A 20 20 0 1 1 ${tx0 - 15} ${jy} Z"/>`;
    // Flüssigkeit bis -4 °C (y = 92)
    const yTop = yOf(-4);
    s += `<rect class="shape c1" x="${tx0 - 7}" y="${yTop}" width="14" height="${174 - yTop}"/>`;
    s += `<circle class="shape c1" cx="${tx0}" cy="174" r="14"/>`;
    // Skala rechts: +2 bis -10
    for (let d = 2; d >= -10; d--) {
      const y = yOf(d), major = d % 5 === 0;
      s += `<line class="ln" x1="${tx0 + 18}" y1="${y}" x2="${tx0 + (major ? 34 : 26)}" y2="${y}" stroke-width="${major ? 2.8 : 1.6}"/>`;
      if (major) {
        const lbl = d === 0 ? '0 °C' : `${d < 0 ? '−' + Math.abs(d) : '+' + d} °C`;
        s += tx(tx0 + 62, y + 5, lbl, 15);
      }
    }
    // Goldener Zeigepfeil links auf die Höhe -4 °C
    s += `<line x1="68" y1="${yTop}" x2="91" y2="${yTop}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
    s += poly([[96, yTop], [86, yTop - 6], [86, yTop + 6]], `fill="${GOLD}"`);
    return svg('0 0 240 202', s);
  }

  // 2. Bauplan-Tür von oben: Wand waagerecht, Tür schwingt nach oben weg, „Du“ unten
  function svgTuerGrundriss() {
    let s = '';
    // Wände links und rechts der Türöffnung (x = 92..168)
    s += `<rect x="16" y="102" width="76" height="14" rx="2" fill="${SOFT}"/>`;
    s += `<rect x="168" y="102" width="76" height="14" rx="2" fill="${SOFT}"/>`;
    // Geschlossene Position gestrichelt angedeutet
    s += `<line x1="92" y1="109" x2="168" y2="109" stroke="${SOFT}" stroke-width="2" stroke-dasharray="5 5" opacity="0.5"/>`;
    // Türblatt in geöffneter Stellung (Scharnier links bei 92,102 -> nach oben 92,26)
    s += `<rect class="shape c2" x="88" y="26" width="8" height="78" rx="2"/>`;
    s += `<circle class="accent" cx="92" cy="102" r="4.5"/>`;
    // Schwenkbogen (Viertelkreis nach oben-rechts)
    s += `<path d="M 96 26 A 76 76 0 0 1 168 102" fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="7 6"/>`;
    // Person „Du“ unten vor der Tür
    s += `<circle class="shape c1" cx="130" cy="148" r="10"/>`;
    s += tx(130, 174, 'Du', 16);
    return svg('0 0 260 184', s);
  }

  // 3. Offener Riemen mit zwei Rädern A und B
  function svgRiemenOffen() {
    const ax = 68, bx = 202, cy = 94, r = 34;
    let s = '';
    // Riemen (oben und unten tangential)
    s += `<line x1="${ax}" y1="${cy - r}" x2="${bx}" y2="${cy - r}" stroke="${CYAN}" stroke-width="4.5"/>`;
    s += `<line x1="${ax}" y1="${cy + r}" x2="${bx}" y2="${cy + r}" stroke="${CYAN}" stroke-width="4.5"/>`;
    // Beide Räder
    for (const [x, name] of [[ax, 'A'], [bx, 'B']]) {
      s += `<circle class="gear" cx="${x}" cy="${cy}" r="${r}"/>`;
      s += `<circle class="hub" cx="${x}" cy="${cy}" r="14"/>`;
      s += txInv(x, cy + 6, name, 17);
    }
    s += spinArrow(ax, cy, r, true);
    return svg('0 0 270 152', s);
  }

  // 4. Vier Uhren ohne Ziffern: A=3:00, B=6:00 (spiegelgleich!), C=9:00, D=4:00
  function svgUhrSpiegelGleich() {
    const times = [[3, 0], [6, 0], [9, 0], [4, 0]];
    let s = '';
    times.forEach(([h, m], i) => {
      const cx = 42 + i * 72, cy = 54;
      s += miniClock(cx, cy, 30, h, m);
      s += tx(cx, 108, L[i], 17);
    });
    return svg('0 0 300 118', s);
  }

  // 5. Stehende Dose mit parallelem Licht von links -> Schatten an der Wand rechts
  function svgDoseSchatten() {
    let s = '';
    // Parallele Lichtstrahlen von links
    for (const y of [44, 74, 104]) {
      s += `<line x1="14" y1="${y}" x2="62" y2="${y}" stroke="${GOLD}" stroke-width="3.2" stroke-linecap="round"/>`;
      s += poly([[68, y], [58, y - 5], [58, y + 5]], `fill="${GOLD}"`);
    }
    // Stehende Dose (Zylinder mit ovalem Deckel und sauberer Außenkontur, feste Türkis-Farbe passend zum Deckel)
    s += `<path d="M 96 42 L 96 116 A 28 11 0 0 0 152 116 L 152 42 Z" fill="${CYAN}" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<ellipse cx="124" cy="42" rx="28" ry="11" fill="#7dd3fc" stroke="${WHITE}" stroke-width="2"/>`;
    // Senkrechte Wand rechts
    s += poly([[206, 20], [262, 34], [262, 138], [206, 124]], `fill="rgba(255,255,255,.07)" stroke="${SOFT}" stroke-width="2.5"`);
    s += tx(234, 88, '?', 32, `fill="${GOLD}"`);
    s += tx(234, 152, 'Wand', 13);
    return svg('0 0 280 162', s);
  }

  // 6. Draufsicht: Oben Vorderansicht (türkiser Würfel links, pinke Dose rechts mit gelber Kugel oben drauf)
  function svgDraufsichtDose() {
    let s = '';
    // Vorderansicht oben
    s += `<rect class="cell" x="58" y="8" width="184" height="84" rx="8"/>`;
    s += `<line x1="72" y1="82" x2="228" y2="82" stroke="${SOFT}" stroke-width="2"/>`;
    // Würfel links (feste Hex-Farben für einheitliche Farbabstimmung in show.css & style.css)
    s += `<rect x="88" y="42" width="40" height="40" rx="2" fill="${CYAN}"/>`;
    // Dose rechts (runder Zylinder, Bodenbogen schließt bei y=76+6=82 bündig auf der Standlinie ab)
    s += `<path d="M 162 42 L 162 76 A 20 6 0 0 0 202 76 L 202 42 Z" fill="${PINK}"/>`;
    s += `<ellipse cx="182" cy="42" rx="20" ry="6" fill="#fbcfe8" stroke="${WHITE}" stroke-width="1.5"/>`;
    // Gelbe Kugel ruht sauber mittig oben auf der Dose
    s += `<circle cx="182" cy="31" r="10" fill="${GOLD}"/>`;
    s += tx(30, 56, 'Vorn', 13);

    // 4 Draufsichten A-D unten
    // A: Quadrat + Quadrat + Kugel innen (Falle!)
    // B: Kreis + Kreis + Kugel innen
    // C: Quadrat + Kreis + Kugel innen (RICHTIG!)
    // D: Quadrat + Kreis + Kugel daneben
    const opts = [
      { l: 'sq', r: 'sq', ball: 'in' },
      { l: 'ci', r: 'ci', ball: 'in' },
      { l: 'sq', r: 'ci', ball: 'in' },
      { l: 'sq', r: 'ci', ball: 'out' },
    ];
    opts.forEach((o, i) => {
      const bx = 8 + i * 73, by = 108;
      s += box(bx, by, 65, 48);
      const lx = bx + 18, rx = bx + 45, cy = by + 24;
      s += o.l === 'sq'
        ? `<rect x="${lx - 11}" y="${cy - 11}" width="22" height="22" rx="2" fill="${CYAN}"/>`
        : `<circle cx="${lx}" cy="${cy}" r="11" fill="${CYAN}"/>`;
      s += o.r === 'sq'
        ? `<rect x="${rx - 11}" y="${cy - 11}" width="22" height="22" rx="2" fill="${PINK}"/>`
        : `<circle cx="${rx}" cy="${cy}" r="11" fill="${PINK}"/>`;
      if (o.ball === 'in') {
        s += `<circle cx="${rx}" cy="${cy}" r="5.5" fill="${GOLD}"/>`;
      } else {
        s += `<circle cx="${rx + 8}" cy="${cy - 10}" r="5" fill="${GOLD}"/>`;
      }
      s += tx(bx + 32.5, by + 68, L[i], 16);
    });
    return svg('0 0 300 184', s);
  }

  // 7. Schlüssel-Aussparung (ohne Drehen/Wenden): Ring links, Bart rechts mit Zacken nach UNTEN (kurz links, lang rechts)
  function svgSchluessel() {
    function keyPath(ox, oy, { leftH, rightH, up = false, fill, stroke }) {
      const dir = up ? -1 : 1;
      const s = 1;
      // Ring links bei (ox, oy), Schaft bis ox+48, zwei Zacken bei x+24..32 und x+38..46
      const yBar = oy;
      let d = `M ${ox + 10} ${yBar - 3.5} H ${ox + 48} V ${yBar + 3.5}`;
      if (!up) {
        d += ` H ${ox + 46} V ${yBar + rightH} H ${ox + 38} V ${yBar + 3.5} H ${ox + 31} V ${yBar + leftH} H ${ox + 23} V ${yBar + 3.5} H ${ox + 10} Z`;
      } else {
        // Zacken nach oben
        d = `M ${ox + 10} ${yBar + 3.5} H ${ox + 48} V ${yBar - 3.5} H ${ox + 46} V ${yBar - rightH} H ${ox + 38} V ${yBar - 3.5} H ${ox + 31} V ${yBar - leftH} H ${ox + 23} V ${yBar - 3.5} H ${ox + 10} Z`;
      }
      return `<circle cx="${ox}" cy="${oy}" r="11" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>` +
        `<circle cx="${ox}" cy="${oy}" r="4.5" fill="${BG}" stroke="${stroke}" stroke-width="1.8"/>` +
        `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
    }
    let s = '';
    // Aussparung oben in einer cyan umrandeten Platte
    s += `<rect class="cell" x="86" y="10" width="128" height="58" rx="8"/>`;
    s += keyPath(122, 34, { leftH: 12, rightH: 22, up: false, fill: BG, stroke: CYAN });

    // Vier Schlüssel A-D im 2x2-Raster (A=vertauschte Zacken [Falle], B=Zacken oben, C=exakt [RICHTIG], D=beide Zacken gleich)
    const opts = [
      { leftH: 22, rightH: 12, up: false },
      { leftH: 12, rightH: 22, up: true },
      { leftH: 12, rightH: 22, up: false },
      { leftH: 18, rightH: 18, up: false },
    ];
    opts.forEach((o, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const bx = 18 + col * 138, by = 82 + row * 68;
      s += box(bx, by, 126, 56);
      s += keyPath(bx + 42, by + (o.up ? 34 : 22), { ...o, fill: GOLD, stroke: DARK });
      s += tx(bx + 15, by + 34, L[i], 16);
    });
    return svg('0 0 300 218', s);
  }

  // 8. Mikado: 4 Stäbe im leicht gedrehten Rauten-Gitter (Reihenfolge unten -> oben: D, B, A, C)
  // Jeder Kreuzungspunkt hat >= 75 px Abstand – glasklar auf dem Handy!
  function svgMikado() {
    const sticks = [
      { name: 'D', p1: [38, 72],  p2: [270, 60],  col: VIOLET, lbl: [20, 77] },   // ganz unten (unter B und C)
      { name: 'B', p1: [90, 32],  p2: [108, 178], col: CYAN,   lbl: [88, 22] },   // über D, unter A
      { name: 'A', p1: [38, 134], p2: [270, 148], col: PINK,   lbl: [20, 139] },  // über B, unter C (Falle!)
      { name: 'C', p1: [202, 32], p2: [182, 178], col: GOLD,   lbl: [204, 22] },  // GANZ OBEN (über D und A!)
    ];
    let s = '';
    for (const st of sticks) {
      const [x1, y1] = st.p1, [x2, y2] = st.p2;
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BG}" stroke-width="15" stroke-linecap="round"/>`;
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st.col}" stroke-width="9" stroke-linecap="round"/>`;
      s += tx(st.lbl[0], st.lbl[1], st.name, 16);
    }
    return svg('0 0 292 194', s);
  }

  // ===================== 85 % (7 Grafiken) =====================

  // 9. Schild „TAL“ am Seeufer – geometrisch exakt gezeichnete Buchstaben (100 % schrifterunabhängig!)
  function svgSchildSee() {
    // T, A, L um x in [-34..+34], y in [-14..+14]
    const talGlyphs = (stroke) =>
      // T: links (-34..-14)
      `<path d="M -34 -12 H -14 M -24 -12 V 12" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      // A: mitte (-8..+8)
      `<path d="M -8 12 L 0 -12 L 8 12 M -5 4 H 5" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      // L: rechts (+15..+31)
      `<path d="M 16 -12 V 12 H 31" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    let s = '';
    // Schild oben in eigenem <g> gekapselt, damit rect.card ~ .tx die Options-Labels A-D nicht dunkel färbt
    s += `<g><rect class="card" x="96" y="10" width="108" height="44" rx="6"/>`;
    s += `<g transform="translate(150,32)">${talGlyphs(DARK)}</g></g>`;
    s += `<line x1="150" y1="54" x2="150" y2="74" stroke="${SOFT}" stroke-width="5"/>`;
    s += `<path d="M 18 76 Q 54 68 90 76 T 162 76 T 234 76 T 282 76" fill="none" stroke="${CYAN}" stroke-width="3"/>`;
    // 4 Optionen A-D im 2x2-Raster:
    // A: links-rechts gespiegelt (Falle!)
    // B: oben-unten gespiegelt (RICHTIG!)
    // C: 180° gedreht
    // D: unverändert
    const tfs = ['scale(-1,1)', 'scale(1,-1)', 'rotate(180)', 'scale(1,1)'];
    tfs.forEach((tf, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const bx = 18 + col * 138, by = 90 + row * 62;
      s += box(bx, by, 126, 48);
      s += `<g transform="translate(${bx + 72},${by + 24}) ${tf} scale(0.82)">${talGlyphs(WHITE)}</g>`;
      s += tx(bx + 15, by + 30, L[i], 16);
    });
    return svg('0 0 300 212', s);
  }

  // 10. Vier Spielwürfel (Gegenseiten = 7): A=1-2-3, B=2-4-6, C=1-3-6 (UNMÖGLICH!), D=3-6-5
  function svgFalscherWuerfel() {
    const dice = [
      [1, 2, 3],
      [2, 4, 6],
      [1, 3, 6], // C: 1 und 6 grenzen aneinander -> unmöglich!
      [3, 6, 5],
    ];
    let s = '';
    dice.forEach(([t, l, r], i) => {
      const ox = 40 + i * 74, oy = 52;
      s += isoCube(ox, oy, 30, { top: '#f5f3ff', left: '#ddd6fe', right: '#c4b5fd', pipsTop: t, pipsLeft: l, pipsRight: r });
      s += tx(ox, 114, L[i], 17);
    });
    return svg('0 0 300 124', s);
  }

  // 11. Fliesenband aus 6 abwechselnden Zickzack-Fliesen: nur Fliese B (Position 3) liegt falsch herum!
  function svgMusterFehlerBand() {
    // 6 Felder: 0=/ (cyan), 1=\ (pink) [A], 2=\ (cyan) [B=FALSCH, sollte / sein!], 3=\ (pink) [C], 4=/ (cyan) [D], 5=\ (pink)
    const tiles = [
      { slash: true,  col: CYAN, lbl: '' },
      { slash: false, col: PINK, lbl: 'A' },
      { slash: false, col: CYAN, lbl: 'B' }, // FEHLER!
      { slash: false, col: PINK, lbl: 'C' },
      { slash: true,  col: CYAN, lbl: 'D' },
      { slash: false, col: PINK, lbl: '' },
    ];
    let s = '';
    tiles.forEach((t, i) => {
      const x = 18 + i * 44, y = 26, w = 44, h = 44;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(255,255,255,.04)" stroke="${SOFT}" stroke-width="2"/>`;
      if (t.slash) {
        s += `<line x1="${x + 6}" y1="${y + h - 6}" x2="${x + w - 6}" y2="${y + 6}" stroke="${t.col}" stroke-width="6" stroke-linecap="round"/>`;
      } else {
        s += `<line x1="${x + 6}" y1="${y + 6}" x2="${x + w - 6}" y2="${y + h - 6}" stroke="${t.col}" stroke-width="6" stroke-linecap="round"/>`;
      }
      if (t.lbl) s += tx(x + w / 2, y + h + 24, t.lbl, 16);
    });
    return svg('0 0 300 104', s);
  }

  // 12. Einmal senkrecht falten & oben rechts lochen -> A (oben links & oben rechts)
  function svgFaltungEinKnick() {
    let s = '';
    // Schritt 1: Quadrat mit senkrechter Faltlinie + Klapp-Pfeil (links auf rechts)
    s += `<rect class="cell" x="46" y="14" width="60" height="60" rx="3"/>`;
    s += `<line x1="76" y1="10" x2="76" y2="78" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += `<path d="M 58 34 Q 76 18 94 34" fill="none" stroke="${GOLD}" stroke-width="2.8" stroke-linecap="round"/>`;
    s += poly([[97, 37], [89, 36], [95, 29]], `fill="${GOLD}"`);
    // Pfeil -> Schritt 2
    s += `<line x1="122" y1="44" x2="152" y2="44" stroke="${WHITE}" stroke-width="2.5"/><polygon points="156,44 148,39 148,49" fill="${WHITE}"/>`;
    // Schritt 2: Gefaltetes Rechteck (Knick links gestrichelt, Loch oben rechts!)
    s += `<rect class="cell" x="176" y="14" width="30" height="60" rx="2"/>`;
    s += `<line x1="176" y1="12" x2="176" y2="76" stroke="${GOLD}" stroke-width="3" stroke-dasharray="5 4"/>`;
    s += `<circle cx="196" cy="26" r="5.5" fill="${BG}" stroke="${PINK}" stroke-width="2.5"/>`;

    // 4 Optionen A-D unten (aufgefaltetes Quadrat 52×52):
    // A: oben links & oben rechts (RICHTIG!)
    // B: oben rechts & unten rechts (Falle: waagerecht gespiegelt!)
    // C: oben rechts & unten links (diagonal)
    // D: alle 4 Ecken
    const holes = [
      [[0.18, 0.20], [0.82, 0.20]],
      [[0.82, 0.20], [0.82, 0.80]],
      [[0.82, 0.20], [0.18, 0.80]],
      [[0.18, 0.20], [0.82, 0.20], [0.18, 0.80], [0.82, 0.80]],
    ];
    holes.forEach((hs, i) => {
      const bx = 14 + i * 72, by = 98, sz = 54;
      s += `<rect class="cell" x="${bx}" y="${by}" width="${sz}" height="${sz}" rx="3"/>`;
      s += `<line x1="${bx + sz / 2}" y1="${by}" x2="${bx + sz / 2}" y2="${by + sz}" stroke="${SOFT}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.5"/>`;
      hs.forEach(([u, v]) => {
        s += `<circle cx="${f1(bx + u * sz)}" cy="${f1(by + v * sz)}" r="5" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
      });
      s += tx(bx + sz / 2, by + sz + 20, L[i], 16);
    });
    return svg('0 0 300 180', s);
  }

  // 13. Zentrale Laterne zwischen zwei Pfählen: welche Schatten stimmen? (D = nach außen!)
  function svgSchattenLaterne() {
    // 4 Boxen im 2x2-Raster:
    // A: beide nach links, B: beide nach rechts (Falle!), C: nach innen zur Laterne, D: nach außen weg (RICHTIG!)
    const configs = [
      [-1, -1],
      [+1, +1],
      [+1, -1],
      [-1, +1],
    ];
    let s = '';
    configs.forEach(([dL, dR], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const bx = 10 + col * 144, by = 10 + row * 94, w = 136, h = 84;
      const g = by + 64, mx = bx + w / 2;
      s += box(bx, by, w, h);
      s += `<line x1="${bx + 10}" y1="${g}" x2="${bx + w - 10}" y2="${g}" stroke="${SOFT}" stroke-width="2"/>`;
      // Laterne in der Mitte mit Lichtstrahlen
      s += `<line x1="${mx}" y1="${g}" x2="${mx}" y2="${by + 22}" stroke="${SOFT}" stroke-width="3"/>`;
      for (const deg of [-150, -110, -70, -30, 15, 165]) {
        const a = deg * Math.PI / 180;
        s += `<line x1="${f1(mx + 9 * Math.cos(a))}" y1="${f1(by + 20 + 9 * Math.sin(a))}" x2="${f1(mx + 13 * Math.cos(a))}" y2="${f1(by + 20 + 13 * Math.sin(a))}" stroke="${GOLD}" stroke-width="1.6" stroke-linecap="round"/>`;
      }
      s += `<circle class="accent" cx="${mx}" cy="${by + 20}" r="6.5"/>`;
      // Zwei Pfähle bei mx-30 und mx+30 + Schatten
      for (const [px, dir] of [[mx - 30, dL], [mx + 30, dR]]) {
        const sx1 = px, sx2 = px + dir * 24;
        s += `<line x1="${sx1}" y1="${g + 3}" x2="${sx2}" y2="${g + 3}" stroke="${PINK}" stroke-width="5" stroke-linecap="round"/>`;
        s += `<rect class="shape c2" x="${px - 4}" y="${g - 24}" width="8" height="24"/>`;
      }
      s += tx(bx + 14, by + 22, L[i], 15);
    });
    return svg('0 0 300 198', s);
  }

  // 14. Draufsicht auf drei Klötze (Pink – Gelb – Türkis), Blickpfeil von oben (gegenüber!)
  function svgKlotzGegenueber() {
    let s = '';
    // Blickpfeil oben, zeigt nach unten
    s += `<line x1="130" y1="14" x2="130" y2="48" stroke="${GOLD}" stroke-width="4.5" stroke-linecap="round"/>`;
    s += poly([[130, 58], [120, 44], [140, 44]], `fill="${GOLD}"`);
    s += tx(184, 34, 'Blickrichtung', 13);
    // Tischplatte von oben
    s += `<rect class="cell" x="28" y="68" width="204" height="72" rx="8"/>`;
    // Drei Klötze von links nach rechts mit festen Hex-Farben: Pink, Gelb, Türkis
    s += `<rect x="48" y="84" width="40" height="40" rx="5" fill="${PINK}"/>`;
    s += `<rect x="110" y="84" width="40" height="40" rx="5" fill="${GOLD}"/>`;
    s += `<rect x="172" y="84" width="40" height="40" rx="5" fill="${CYAN}"/>`;
    return svg('0 0 260 154', s);
  }

  // 15. Zwei Schatten eines Körpers: nach unten ein Kreis, an der Wand ein Dreieck (-> Kegel)
  function svgKegelSchatten() {
    let s = '';
    // Box links: Schatten nach unten (Kreis)
    s += box(16, 18, 124, 114);
    s += tx(78, 38, 'Schatten unten', 13);
    s += `<circle class="shape c3" cx="78" cy="84" r="30"/>`;
    // Box rechts: Schatten an der Wand (Dreieck)
    s += box(160, 18, 124, 114);
    s += tx(222, 38, 'Schatten Wand', 13);
    s += poly([[222, 54], [254, 114], [190, 114]], 'class="shape c3"');
    return svg('0 0 300 146', s);
  }

  // ===================== 80 % (4 Grafiken) =====================

  // 16. Steckdose (links) + 4 Stecker mit Stiften zu dir (rechts A-D) -> nur B passt in 3D!
  function svgSteckerDose() {
    function drawPins(cx, cy, r, pins, isSocket) {
      let o = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${isSocket ? 'rgba(255,255,255,.06)' : 'rgba(167,139,250,.18)'}" stroke="${isSocket ? CYAN : VIOLET}" stroke-width="2.5"/>`;
      for (const p of pins) {
        const x = cx + p.dx * r * 0.48, y = cy + p.dy * r * 0.48;
        if (p.t === 'sq') {
          o += `<rect x="${f1(x - 5.5)}" y="${f1(y - 5.5)}" width="11" height="11" fill="${isSocket ? BG : GOLD}" stroke="${GOLD}" stroke-width="2"/>`;
        } else if (p.t === 'ci') {
          o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5.5" fill="${isSocket ? BG : CYAN}" stroke="${CYAN}" stroke-width="2"/>`;
        } else {
          o += `<rect x="${f1(x - 9)}" y="${f1(y - 3)}" width="18" height="6" rx="2" fill="${isSocket ? BG : PINK}" stroke="${PINK}" stroke-width="2"/>`;
        }
      }
      return o;
    }
    let s = '';
    // Steckdose links (dx: -1=links, +1=rechts; dy: -0.7=oben, +1=unten)
    s += drawPins(54, 78, 38, [
      { dx: -1, dy: -0.65, t: 'sq' },
      { dx: +1, dy: -0.65, t: 'ci' },
      { dx: 0,  dy: +0.9,  t: 'bar' },
    ], true);
    s += tx(54, 134, 'Steckdose', 13);
    s += `<line x1="106" y1="16" x2="106" y2="148" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.5"/>`;

    // 4 Stecker (Stifte zu dir!):
    // A: identisch mit Steckdose (Falle! Falsche Händigkeit)
    // B: links-rechts gespiegelt (RICHTIG!)
    // C: A um 180° gedreht (falsche Händigkeit!)
    // D: zwei türkise Kreise (falscher Stift!)
    const plugs = [
      [{ dx: -1, dy: -0.65, t: 'sq' },  { dx: +1, dy: -0.65, t: 'ci' },  { dx: 0, dy: +0.9, t: 'bar' }],
      [{ dx: -1, dy: -0.65, t: 'ci' },  { dx: +1, dy: -0.65, t: 'sq' },  { dx: 0, dy: +0.9, t: 'bar' }],
      [{ dx: 0,  dy: -0.9,  t: 'bar' }, { dx: -1, dy: +0.65, t: 'ci' },  { dx: +1, dy: +0.65, t: 'sq' }],
      [{ dx: -1, dy: -0.65, t: 'ci' },  { dx: +1, dy: -0.65, t: 'ci' },  { dx: 0, dy: +0.9, t: 'bar' }],
    ];
    plugs.forEach((pl, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const cx = 166 + col * 102, cy = 44 + row * 80;
      s += drawPins(cx, cy, 28, pl, false);
      s += tx(cx - 40, cy + 5, L[i], 15);
    });
    return svg('0 0 310 164', s);
  }

  // 17. U-Rohr mit schmaler linker und doppelt breiter rechter Röhre -> Linie B (gleich hoch!)
  function svgURohr() {
    let s = '';
    // Wasser als EIN durchgehender Pfad (kein Doppel-Alpha-Rand links unten!)
    s += `<path d="M 55 72 H 81 V 134 H 215 V 147 H 55 Z" fill="rgba(34,211,238,.45)"/>`;
    s += `<line x1="55" y1="72" x2="81" y2="72" stroke="${CYAN}" stroke-width="3"/>`;
    // 4 gestrichelte Höhenlinien A-D rechts:
    // A = y 44 (höher), B = y 72 (gleich hoch = RICHTIG!), C = y 108 (halb so hoch = Falle!), D = y 124 (niedriger)
    const marks = [['A', 44], ['B', 72], ['C', 108], ['D', 124]];
    for (const [name, y] of marks) {
      s += `<line x1="158" y1="${y}" x2="218" y2="${y}" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
      s += tx(234, y + 5, name, 15);
    }
    // Glasumriss (U-Form: links Breite 28, rechts Breite 56)
    s += `<path d="M 54 22 V 148 H 216 V 22 M 82 22 V 134 H 160 V 22" fill="none" stroke="${WHITE}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    return svg('0 0 264 166', s);
  }

  // 18. Zahnrad A greift in B; offener Riemen von B zu C. A CW -> B CCW -> C CCW!
  function svgZahnradRiemen() {
    const ax = 48, bx = 112, cx = 232, cy = 96;
    let s = '';
    // Offener Riemen zwischen B (r=26) und C (r=26)
    s += `<line x1="${bx}" y1="${cy - 26}" x2="${cx}" y2="${cy - 26}" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<line x1="${bx}" y1="${cy + 26}" x2="${cx}" y2="${cy + 26}" stroke="${CYAN}" stroke-width="4"/>`;
    // Zahnräder A und B (greifen ineinander: Abstand 64 = 2*26 + 12)
    s += gearPath(ax, cy, 26, 10, 0);
    s += gearPath(bx, cy, 26, 10, Math.PI / 10);
    // Riemenscheibe C
    s += `<circle class="gear" cx="${cx}" cy="${cy}" r="26"/>`;
    s += `<circle class="hub" cx="${cx}" cy="${cy}" r="9"/>`;
    // Beschriftung
    s += txInv(ax, cy + 5, 'A', 15);
    s += txInv(bx, cy + 5, 'B', 15);
    s += txInv(cx, cy + 5, 'C', 15);
    s += spinArrow(ax, cy, 30, true);
    return svg('0 0 280 150', s);
  }

  // 19. L-förmige Lücke in cyan Platte, welches gelbe Teil passt durch Drehen (ohne Wenden)? -> D!
  function svgPuzzleGedreht() {
    // 4x3 Platte oben (Zelle 20px), L-Lücke = (1,0),(1,1),(1,2),(2,2) [3 hoch, 1 unten rechts]
    const holeSet = new Set(['1,0', '1,1', '1,2', '2,2']);
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const x = 110 + c * 20, y = 10 + r * 20;
      const isHole = holeSet.has(`${c},${r}`);
      s += `<rect x="${x}" y="${y}" width="20" height="20" fill="${isHole ? BG : CYAN}" stroke="${DARK}" stroke-width="2"/>`;
    }
    s += `<rect x="110" y="10" width="80" height="60" fill="none" stroke="${SOFT}" stroke-width="2"/>`;
    // 4 gelbe Teile A-D (Zelle 15px):
    // A: gespiegeltes L (J-Form: 3 waagerecht oben + 1 unten rechts -> Falle!)
    // B: T-Form
    // C: Z-Form
    // D: echtes L um 90° CW gedreht (3 waagerecht oben + 1 unten links -> RICHTIG!)
    const pieces = [
      [[0, 0], [1, 0], [2, 0], [2, 1]], // A (gespiegelt - Falle!)
      [[0, 0], [1, 0], [2, 0], [1, 1]], // B (T)
      [[0, 0], [1, 0], [1, 1], [2, 1]], // C (Z)
      [[0, 0], [1, 0], [2, 0], [0, 1]], // D (echtes L, 90° CW gedreht - RICHTIG!)
    ];
    pieces.forEach((cells, i) => {
      const bx = 10 + i * 72, by = 88;
      s += box(bx, by, 64, 52);
      cells.forEach(([cx, cy]) => {
        s += `<rect class="shape c3" x="${bx + 10 + cx * 15}" y="${by + 11 + cy * 15}" width="15" height="15" stroke="${DARK}" stroke-width="1.8"/>`;
      });
      s += tx(bx + 32, by + 70, L[i], 16);
    });
    return svg('0 0 300 166', s);
  }

  // ===================== 75 % (4 Grafiken) =====================

  // 20. Pinker Pfeil (zeigt nach rechts ->) vor schrägem 45°-Spiegel (/) -> Spiegelbild zeigt NACH OBEN!
  function svgSpiegelSchraeg() {
    let s = '';
    // Schräger 45°-Spiegel von (122,138) nach (222,38): Steigung -1 (exakt 45°)
    // Schraffierte Rückseite (unten-rechts)
    for (let i = 0; i < 8; i++) {
      const mx = 130 + i * 12, my = 130 - i * 12;
      s += `<line x1="${mx}" y1="${my}" x2="${mx + 9}" y2="${my + 9}" stroke="${SOFT}" stroke-width="1.8" opacity="0.7"/>`;
    }
    s += `<line x1="122" y1="138" x2="222" y2="38" stroke="${CYAN}" stroke-width="5" stroke-linecap="round"/>`;
    s += tx(206, 118, 'Spiegel', 13);
    s += tx(136, 152, '45°', 13);
    // Waagerechte Boden-Hilfslinie für den 45°-Winkel
    s += `<line x1="122" y1="138" x2="176" y2="138" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>`;
    // Pinker Pfeil links vom Spiegel, zeigt waagerecht nach rechts
    s += `<line x1="34" y1="88" x2="112" y2="88" stroke="${PINK}" stroke-width="8" stroke-linecap="round"/>`;
    s += poly([[132, 88], [108, 72], [108, 104]], `fill="${PINK}"`);
    return svg('0 0 260 164', s);
  }

  // 21. Gekipptes gerades zylindrisches Glas: Wasser genau von unterer Ecke bis oberem Rand -> exakt halb voll!
  function svgGlasKippen() {
    // Hohes Trinkglas: Breite gw=56, Höhe gh=104, gekippt um ang = atan2(gh, gw) = 61.7°,
    // sodass die Diagonale von der unteren-linken Ecke bl zur oberen-rechten Kante tr EXAKT waagerecht liegt!
    const gw = 56, gh = 104;
    const ang = Math.atan2(gh, gw);
    const c = Math.cos(ang), sn = Math.sin(ang);
    const ox = 72, oy = 86;
    const G = (u, v) => {
      const dx = u, dy = v - gh;
      return [ox + dx * c - dy * sn, oy + dx * sn + dy * c];
    };
    const bl = G(0, gh), br = G(gw, gh), tr = G(gw, 0), tl = G(0, 0);
    let s = '';
    // Waagerechte Tischlinie unten
    s += `<line x1="20" y1="152" x2="240" y2="152" stroke="${SOFT}" stroke-width="2" opacity="0.45"/>`;
    // Wasser-Dreieck: bl -> br -> tr
    s += poly([bl, br, tr], `fill="rgba(34,211,238,.52)"`);
    // Waagerechte Wasseroberfläche (bl -> tr)
    s += `<line x1="${f1(bl[0])}" y1="${f1(bl[1])}" x2="${f1(tr[0])}" y2="${f1(tr[1])}" stroke="${CYAN}" stroke-width="3.5"/>`;
    // Glaswände + dickerer Glasboden (bl -> br) damit die Ausrichtung als Trinkglas sofort erkennbar ist
    s += `<polyline points="${pts([tl, bl, br, tr])}" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
    s += `<line x1="${f1(bl[0])}" y1="${f1(bl[1])}" x2="${f1(br[0])}" y2="${f1(br[1])}" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>`;
    // Öffnungsrand oben dünn gestrichelt
    s += `<line x1="${f1(tl[0])}" y1="${f1(tl[1])}" x2="${f1(tr[0])}" y2="${f1(tr[1])}" stroke="${SOFT}" stroke-width="2" stroke-dasharray="4 4" opacity="0.7"/>`;
    // Goldene Punkte markieren untere Ecke und oberen Rand
    s += `<circle class="accent" cx="${f1(bl[0])}" cy="${f1(bl[1])}" r="4.5"/>`;
    s += `<circle class="accent" cx="${f1(tr[0])}" cy="${f1(tr[1])}" r="4.5"/>`;
    return svg('0 0 260 166', s);
  }

  // 22. Quadrat einmal diagonal gefaltet + mittig an Faltkante rund eingeschnitten -> rundes Loch im Zentrum (A)
  function svgFaltungDiagonal() {
    let s = '';
    // Schritt 1: Quadrat mit diagonaler Faltlinie (oben-links nach unten-rechts) + Pfeil
    s += `<rect class="cell" x="38" y="14" width="60" height="60" rx="2"/>`;
    s += `<line x1="36" y1="12" x2="100" y2="76" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += `<path d="M 88 24 Q 76 40 60 54" fill="none" stroke="${GOLD}" stroke-width="2.8" stroke-linecap="round"/>`;
    s += poly([[57, 57], [65, 56], [60, 49]], `fill="${GOLD}"`);
    // Pfeil ->
    s += `<line x1="116" y1="44" x2="146" y2="44" stroke="${WHITE}" stroke-width="2.5"/><polygon points="150,44 142,39 142,49" fill="${WHITE}"/>`;
    // Schritt 2: Gefaltetes Dreieck (unten-links), Halbkreis-Einschnitt genau in der Mitte der schrägen Faltkante!
    // Faltkante von (168,14) bis (228,74), Mittelpunkt = (198,44)
    s += poly([[168, 14], [168, 74], [228, 74]], 'class="cell"');
    s += `<line x1="168" y1="14" x2="228" y2="74" stroke="${GOLD}" stroke-width="2.8" stroke-dasharray="5 4"/>`;
    // Einschnitt-Halbkreis an der Mitte (198,44) nach innen-unten-links (Radius 10)
    const r = 10, d = r / Math.SQRT2;
    s += `<path d="M ${f1(198 - d)} ${f1(44 - d)} A ${r} ${r} 0 0 0 ${f1(198 + d)} ${f1(44 + d)} Z" fill="${BG}" stroke="${PINK}" stroke-width="2.5"/>`;

    // 4 Optionen A-D unten (aufgefaltetes Quadrat 54×54):
    // A: rundes Loch genau in der Mitte (RICHTIG!)
    // B: zwei Halbkreis-Kerben an gegenüberliegenden Außenkanten (Falle!)
    // C: eine Kerbe an einer Außenkante
    // D: zwei Löcher auf der Diagonale
    for (let i = 0; i < 4; i++) {
      const bx = 14 + i * 72, by = 98, sz = 54, cx = bx + sz / 2, cy = by + sz / 2;
      s += `<rect class="cell" x="${bx}" y="${by}" width="${sz}" height="${sz}" rx="2"/>`;
      s += `<line x1="${bx}" y1="${by}" x2="${bx + sz}" y2="${by + sz}" stroke="${SOFT}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.45"/>`;
      if (i === 0) {
        s += `<circle cx="${cx}" cy="${cy}" r="9" fill="${BG}" stroke="${PINK}" stroke-width="2.4"/>`;
      } else if (i === 1) {
        s += `<path d="M ${cx - 8} ${by} A 8 8 0 0 0 ${cx + 8} ${by} Z" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
        s += `<path d="M ${cx - 8} ${by + sz} A 8 8 0 0 1 ${cx + 8} ${by + sz} Z" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
      } else if (i === 2) {
        s += `<path d="M ${bx} ${cy - 8} A 8 8 0 0 1 ${bx} ${cy + 8} Z" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
      } else {
        s += `<circle cx="${bx + 17}" cy="${by + 17}" r="6.5" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
        s += `<circle cx="${bx + 37}" cy="${by + 37}" r="6.5" fill="${BG}" stroke="${PINK}" stroke-width="2.2"/>`;
      }
      s += tx(cx, by + sz + 20, L[i], 16);
    }
    return svg('0 0 300 180', s);
  }

  // 23. Unmögliche Zeigeruhr: A=3:00, B=6:30 (Falle!), C=FAKE 9:30 (Stundenzeiger exakt auf 9!), D=1:30
  function svgUnmoeglicheUhr() {
    const specs = [
      { h: 3, m: 0,  hourDeg: null }, // A: 3:00 (echt)
      { h: 6, m: 30, hourDeg: null }, // B: 6:30 (echt, Zeiger eng beisammen -> Falle!)
      { h: 9, m: 30, hourDeg: 270  }, // C: Stundenzeiger exakt auf 9 bei :30 -> UNMÖGLICH!
      { h: 1, m: 30, hourDeg: null }, // D: 1:30 (echt)
    ];
    let s = '';
    specs.forEach((sp, i) => {
      const cx = 40 + i * 73, cy = 50;
      s += miniClock(cx, cy, 32, sp.h, sp.m, { hourDeg: sp.hourDeg, nums: false });
      s += tx(cx, 104, L[i], 16);
    });
    return svg('0 0 300 116', s);
  }

  // ===================== 55 % (1 Grafik) =====================

  // 24. Doppelspiegelung einer Fahne: erst senkrecht, dann waagerecht -> entspricht 180°-Drehung (D)
  function svgDoppelspiegel() {
    // Fahne gezeichnet um (cx, cy) mit sx, sy in {-1, +1}
    const drawFlag = (cx, cy, sx, sy, sc = 1) => {
      const p = (x, y) => [cx + sx * x * sc, cy + sy * y * sc];
      const [x1, y1] = p(-12, 16), [x2, y2] = p(-12, -16);
      return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${PINK}" stroke-width="${f1(4 * sc)}" stroke-linecap="round"/>` +
        poly([p(-10, -16), p(14, -7), p(-10, 2)], `fill="${GOLD}"`);
    };
    let s = '';
    // Linke 2×2-Spiegelfläche (x=12..132, y=14..134, Mitte=(72,74))
    s += `<rect class="cell" x="12" y="14" width="120" height="120" rx="6"/>`;
    s += `<line x1="72" y1="8" x2="72" y2="140" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += `<line x1="6" y1="74" x2="138" y2="74" stroke="${CYAN}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    // Start oben-links (+1, +1)
    s += drawFlag(42, 44, +1, +1, 0.95);
    // Zwischenschritt oben-rechts: kleines 1->2
    s += tx(102, 50, '1.', 14, `fill="${SOFT}"`);
    // Ziel unten-rechts
    s += tx(102, 112, '?', 28, `fill="${GOLD}"`);
    // Pfeile zeigen die Reihenfolge (oben links -> oben rechts -> unten rechts)
    s += `<path d="M 56 26 Q 72 16 88 26" fill="none" stroke="${GOLD}" stroke-width="2"/><polygon points="91,28 84,28 88,22" fill="${GOLD}"/>`;
    s += `<path d="M 118 58 Q 128 74 118 90" fill="none" stroke="${CYAN}" stroke-width="2"/><polygon points="116,93 116,86 122,90" fill="${CYAN}"/>`;

    // 4 Optionen A-D rechts im 2×2-Raster:
    // A: (+1, +1) unverändert (Falle!)
    // B: (+1, -1) nur waagerecht gespiegelt
    // C: (-1, +1) nur senkrecht gespiegelt
    // D: (-1, -1) doppelt gespiegelt = 180° gedreht (RICHTIG!)
    const opts = [[+1, +1], [+1, -1], [-1, +1], [-1, -1]];
    opts.forEach(([sx, sy], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const bx = 152 + col * 72, by = 14 + row * 68;
      s += box(bx, by, 62, 54);
      s += drawFlag(bx + 34, by + 27, sx, sy, 0.85);
      s += tx(bx + 12, by + 18, L[i], 14);
    });
    return svg('0 0 296 148', s);
  }

  // ===================== 25 % (3 Grafiken) =====================

  // 25. Würfelnetz mit Farbe & Pfeil-Orientierung (3D exakt verifiziert!):
  // Netz: (2,0)=Pink mit Pfeil ←, (0,1)=Slate, (1,1)=Cyan, (2,1)=Gold, (1,2)=Slate, (1,3)=Slate.
  // Gefaltet (Farben außen): Top=Pink, Front-Left=Cyan, Front-Right=Gold -> Pfeil zeigt zu Cyan (↙ = toCyan -> C)!
  function svgWuerfelnetzPfeil() {
    let s = '';
    const sz = 25, nx = 14, ny = 10;
    const cells = [
      [2, 0, PINK, true],
      [0, 1, SLATE, false],
      [1, 1, CYAN, false],
      [2, 1, GOLD, false],
      [1, 2, SLATE, false],
      [1, 3, SLATE, false],
    ];
    for (const [c, r, fill, hasArrow] of cells) {
      const x = nx + c * sz, y = ny + r * sz;
      s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${fill}" stroke="${WHITE}" stroke-width="1.8"/>`;
      if (hasArrow) {
        // Weißer Pfeil nach LINKS (←) auf (2,0) Pink
        const cy = y + sz / 2;
        s += `<line x1="${x + sz - 5}" y1="${cy}" x2="${x + 9}" y2="${cy}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
        s += poly([[x + 4, cy], [x + 11, cy - 5.5], [x + 11, cy + 5.5]], `fill="${WHITE}"`);
      }
    }
    // Trennlinie
    s += `<line x1="102" y1="10" x2="102" y2="122" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.5"/>`;

    // 4 isometrische Würfel A-D (rechts im 2×2-Raster), alle Top=Pink, Left=Cyan, Right=Gold:
    // A: awayGold (↖, Falle: „links im Netz = links oben“)
    // B: awayCyan (↗)
    // C: toCyan (↙, RICHTIG!)
    // D: toGold (↘)
    const dirs = ['awayGold', 'awayCyan', 'toCyan', 'toGold'];
    dirs.forEach((dir, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const ox = 152 + col * 92, oy = 32 + row * 68;
      s += isoCube(ox, oy, 24, { top: PINK, left: CYAN, right: GOLD, arrowTop: dir });
      s += tx(ox - 32, oy + 14, L[i], 15);
    });
    return svg('0 0 296 142', s);
  }

  // 26. Drei gleich große Räder im Dreieck: A-B gekreuzt, B-C gekreuzt, C-A offen -> NICHTS blockiert, C dreht CW!
  function svgRiemenDreieck() {
    const A = [140, 48], B = [46, 152], C = [234, 152], r = 21;
    // Tangenten für offenen und gekreuzten Riemen zwischen zwei gleich großen Kreisen (r)
    const beltLines = (p1, p2, crossed, col) => {
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.hypot(dx, dy);
      const ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
      if (!crossed) {
        return `<line x1="${f1(p1[0] + nx * r)}" y1="${f1(p1[1] + ny * r)}" x2="${f1(p2[0] + nx * r)}" y2="${f1(p2[1] + ny * r)}" stroke="${col}" stroke-width="3.5"/>` +
          `<line x1="${f1(p1[0] - nx * r)}" y1="${f1(p1[1] - ny * r)}" x2="${f1(p2[0] - nx * r)}" y2="${f1(p2[1] - ny * r)}" stroke="${col}" stroke-width="3.5"/>`;
      }
      // Gekreuzter Riemen: exakte innere Tangenten (Winkel cos(phi) = 2r/d)
      const c = (2 * r) / d, s = Math.sqrt(Math.max(0, 1 - c * c));
      // Zwei innere Tangenten mit Normalen n1 = c*u + s*n, n2 = c*u - s*n
      const seg = (sign) => {
        const vx = c * ux + sign * s * nx, vy = c * uy + sign * s * ny;
        return `<line x1="${f1(p1[0] + vx * r)}" y1="${f1(p1[1] + vy * r)}" x2="${f1(p2[0] - vx * r)}" y2="${f1(p2[1] - vy * r)}" stroke="${col}" stroke-width="3.5"/>`;
      };
      return seg(+1) + seg(-1);
    };
    let s = '';
    s += beltLines(A, B, true, PINK);    // gekreuzt
    s += beltLines(B, C, true, CYAN);    // gekreuzt
    s += beltLines(A, C, false, GOLD);   // offen!
    for (const [[x, y], name] of [[A, 'A'], [B, 'B'], [C, 'C']]) {
      s += `<circle class="gear" cx="${x}" cy="${y}" r="${r}"/>`;
      s += `<circle class="hub" cx="${x}" cy="${y}" r="10"/>`;
      s += txInv(x, y + 5, name, 15);
    }
    s += spinArrow(A[0], A[1], r, true);
    return svg('0 0 280 186', s);
  }

  // 27. Überlagerte Regeln im 6-Felder-Rad:
  // Pink +1 CW (0->1->2->3->4), Türkis -1 CCW (2->1->0->5->4), Treffen = Gelb!
  // Bild 1: P=0, C=2 · Bild 2: Gold=1 · Bild 3: P=2, C=0 · Bild 4: P=3, C=5 · Bild 5 (?): Gold=4 (links außen = A)!
  function svgRadZweiRegeln() {
    // 6 Sektoren (0 = 12–2 Uhr, 1 = 2–4 Uhr, 2 = 4–6 Uhr, 3 = 6–8 Uhr, 4 = 8–10 Uhr [links oben-unten?], 5 = 10–12 Uhr)
    // Noch symmetrischer: Sektor 0 startet bei -120° (-60° pro Sektor? Nein: 0 = -90°..-30° [oben-rechts],
    // 1 = -30°..+30° [RECHTS MITTE], 2 = +30°..+90° [unten-rechts], 3 = +90°..+150° [unten-links],
    // 4 = +150°..+210° [LINKS MITTE], 5 = +210°..+270° [oben-links]!)
    // Prüfe! Dann ist Feld 1 exakt RECHTS MITTE und Feld 4 exakt LINKS MITTE – maximal klar lesbar!
    function wheel(cx, cy, r, slices) {
      let o = '';
      for (let i = 0; i < 6; i++) {
        const a1 = (-90 + i * 60) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * 60) * Math.PI / 180;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const fill = slices[i] || 'rgba(255,255,255,.05)';
        o += `<path d="M ${cx} ${cy} L ${f1(x1)} ${f1(y1)} A ${r} ${r} 0 0 1 ${f1(x2)} ${f1(y2)} Z" fill="${fill}" stroke="${WHITE}" stroke-width="1.6"/>`;
      }
      return o;
    }
    let s = '';
    // Obere Reihe: 4 gegebene Bilder + Fragezeichen-Kreis
    const seq = [
      { 0: PINK, 2: CYAN },
      { 1: GOLD },
      { 2: PINK, 0: CYAN },
      { 3: PINK, 5: CYAN },
    ];
    seq.forEach((sl, i) => {
      const cx = 32 + i * 58, cy = 40;
      s += wheel(cx, cy, 24, sl);
      s += tx(cx, 76, String(i + 1), 12, `fill="${SOFT}"`);
    });
    // 5. Feld mit ?
    s += `<circle class="ln face" cx="264" cy="40" r="24" stroke-dasharray="4 4"/>`;
    s += tx(264, 48, '?', 24, `fill="${GOLD}"`);
    s += tx(264, 76, '5', 12, `fill="${GOLD}"`);

    // Trennlinie
    s += `<line x1="12" y1="88" x2="288" y2="88" stroke="${SOFT}" stroke-width="1.2" opacity="0.4"/>`;

    // 4 Optionen A-D unten:
    // A: Gold auf Feld 4 (links Mitte -> RICHTIG!)
    // B: Pink 4, Türkis 0 (Falle: Türkis im Uhrzeigersinn weitergedreht!)
    // C: Pink 5, Türkis 3 (Treffen auf Feld 4 übersprungen!)
    // D: Gold auf Feld 1 (einfach Bild 2 wiederholt!)
    const opts = [
      { 4: GOLD },
      { 4: PINK, 0: CYAN },
      { 5: PINK, 3: CYAN },
      { 1: GOLD },
    ];
    opts.forEach((sl, i) => {
      const cx = 40 + i * 73, cy = 124;
      s += wheel(cx, cy, 24, sl);
      s += tx(cx, 166, L[i], 16);
    });
    return svg('0 0 300 176', s);
  }

  QUIZ_ADD([
    // ===================== 90 % (8 Fragen) =====================
    { id: 'smla-thermometer-minus', fam: 'smla-thermometer-minus', cat: 'Bilder', type: 'choice',
      q: 'Wie viel Grad zeigt dieses Thermometer genau an?', svg: svgThermometer(),
      opts: ['−4 °C', '−6 °C', '−3 °C', '4 °C'], a: 0, falle: '−6 °C', r: [1, 0, 1, 0, 0],
      ex: 'Über −5 °C wird es wärmer Richtung 0: Ein Strich oberhalb von −5 ist also −4 °C, nicht −6 °C.' },

    { id: 'smla-tuer-grundriss', fam: 'smla-tuer-grundriss', cat: 'Bilder', type: 'choice',
      q: 'Bauplan von oben: Die Tür ist geschlossen, du stehst bei dem Punkt. Wie öffnest du sie?', svg: svgTuerGrundriss(),
      opts: ['Nach vorn drücken', 'Zu dir ziehen', 'Nach links schieben', 'Nach rechts schieben'], a: 0, falle: 'Zu dir ziehen', r: [0, 1, 0, 0, 0],
      ex: 'Der gestrichelte Schwenkbogen liegt auf der anderen Seite der Wand. Die Tür schwingt von dir weg: nach vorn drücken.' },

    { id: 'smla-riemen-offen', fam: 'smla-riemen-offen', cat: 'Bilder', type: 'choice',
      q: 'Ein unverdrehter Riemen verbindet beide Räder. Rad A dreht im Uhrzeigersinn – wie dreht Rad B?', svg: svgRiemenOffen(),
      opts: ['Im Uhrzeigersinn', 'Gegen den Uhrzeigersinn', 'Gar nicht, es klemmt', 'Abwechselnd hin und her'], a: 0, falle: 'Gegen den Uhrzeigersinn', r: [0, 1, 1, 0, 0],
      ex: 'Anders als Zahnräder dreht ein offener Riemen beide Räder gleich herum: Das obere Band zieht beide nach rechts.' },

    { id: 'smla-uhr-spiegel-gleich', fam: 'smla-uhr-spiegel-gleich', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Vier Uhren ohne Ziffern. Welche sieht im Wandspiegel genauso aus wie im Original?', svg: svgUhrSpiegelGleich(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 1, 0, 0, 0],
      ex: 'Ein Wandspiegel vertauscht links und rechts. Nur bei B (6 Uhr) liegen beide Zeiger genau senkrecht auf der Spiegelachse.' },

    { id: 'smla-dose-schatten', fam: 'smla-dose-schatten', cat: 'Bilder', type: 'choice',
      q: 'Paralleles Licht fällt flach von links auf die stehende Dose. Welche Form hat ihr Schatten an der Wand?', svg: svgDoseSchatten(),
      opts: ['Ein Rechteck', 'Ein Oval', 'Ein Kreis', 'Ein Dreieck'], a: 0, falle: 'Ein Oval', r: [0, 1, 1, 0, 0],
      ex: 'Gerade von der Seite hat ein stehender Zylinder nur gerade Umrisse. Der Schatten auf der senkrechten Wand ist ein Rechteck.' },

    { id: 'smla-draufsicht-dose', fam: 'smla-draufsicht-dose', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Oben siehst du Würfel, Dose und Kugel genau von vorn. Welches Bild zeigt sie genau von oben?', svg: svgDraufsichtDose(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'A', r: [1, 0, 1, 0, 0],
      ex: 'Von oben bleibt der Würfel ein Quadrat, die runde Dose wird zum Kreis, und die Kugel liegt genau in ihrer Mitte: C.' },

    { id: 'smla-schluessel-aussparung', fam: 'smla-schluessel-aussparung', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welcher Schlüssel passt ohne Drehen und Wenden genau in die Aussparung oben?', svg: svgSchluessel(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'A', r: [1, 0, 0, 0, 0],
      ex: 'In der Aussparung zeigen die Zacken nach unten, der kürzere links und der längere rechts. Genau dazu passt nur C.' },

    { id: 'smla-mikado-oben', fam: 'smla-mikado-oben', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Vier Mikado-Stäbe liegen übereinander. Welcher liegt ganz oben und lässt sich frei abheben?', svg: svgMikado(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'A', r: [1, 0, 1, 0, 0],
      ex: 'Nur Stab C wird nirgends verdeckt – er liegt sowohl über D als auch über A. Alle anderen Stäbe liegen mindestens einmal darunter.' },

    // ===================== 85 % (7 Fragen) =====================
    { id: 'smla-schild-im-see', fam: 'smla-schild-im-see', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das Schild steht am Ufer eines ruhigen Sees. Welches Bild zeigt sein Spiegelbild im Wasser?', svg: svgSchildSee(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 1, 1, 0, 0],
      ex: 'Die Wasserfläche spiegelt oben und unten, nicht links und rechts: Das T bleibt links, das L rechts – nur auf dem Kopf (B).' },

    { id: 'smla-falscher-wuerfel', fam: 'smla-falscher-wuerfel', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Bei Spielwürfeln ergeben Gegenseiten zusammen 7. Welcher dieser vier Würfel ist unmöglich?', svg: svgFalscherWuerfel(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'B', r: [1, 1, 1, 0, 0],
      ex: 'Bei C grenzen 1 und 6 direkt aneinander. Weil 1 + 6 = 7 ergibt, müssten sie aber auf gegenüberliegenden Seiten liegen.' },

    { id: 'smla-muster-fehler-band', fam: 'smla-muster-fehler-band', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'In diesem Fliesenband aus sechs Feldern stimmt genau eine markierte Fliese nicht. Welche?', svg: svgMusterFehlerBand(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'C', r: [1, 1, 1, 0, 0],
      ex: 'Die Striche bilden ein abwechselndes Zickzack: türkis immer nach rechts oben, pink nach rechts unten. Nur B liegt falsch herum.' },

    { id: 'smla-faltung-ein-knick', fam: 'smla-faltung-ein-knick', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Ein Quadrat wird einmal senkrecht mittig gefaltet und oben rechts gelocht. Wie sieht es offen aus?', svg: svgFaltungEinKnick(),
      opts: ['A', 'B', 'C', 'D'], a: 0, falle: 'B', r: [1, 1, 1, 0, 0],
      ex: 'Beim senkrechten Falten liegen linke und rechte Kante aufeinander. Aufgefaltet sitzen die zwei Löcher oben links und oben rechts: A.' },

    { id: 'smla-schatten-laterne', fam: 'smla-schatten-laterne', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Eine Laterne leuchtet zwischen zwei Pfählen. Welches Bild zeigt ihre Schatten richtig?', svg: svgSchattenLaterne(),
      opts: ['A', 'B', 'C', 'D'], a: 3, falle: 'B', r: [1, 1, 1, 0, 0],
      ex: 'Schatten fallen immer von der Lichtquelle weg. Steht die Laterne dazwischen, zeigt der linke Schatten nach links, der rechte nach rechts: D.' },

    { id: 'smla-klotz-gegenueber', fam: 'smla-klotz-gegenueber', cat: 'Bilder', type: 'choice',
      q: 'Draufsicht auf drei Klötze. Du schaust aus Pfeilrichtung – welche Farben siehst du von links nach rechts?', svg: svgKlotzGegenueber(),
      opts: ['Türkis – Gelb – Pink', 'Pink – Gelb – Türkis', 'Gelb – Türkis – Pink', 'Pink – Türkis – Gelb'], a: 0, falle: 'Pink – Gelb – Türkis', r: [1, 1, 1, 0, 0],
      ex: 'Schaust du von oben im Bild nach unten, ist dein Links auf der rechten Bildseite. Von links nach rechts siehst du: Türkis, Gelb, Pink.' },

    { id: 'smla-kegel-schatten', fam: 'smla-kegel-schatten', cat: 'Bilder', type: 'choice',
      q: 'Ein Körper wirft nach unten einen Kreis-Schatten und an die Wand ein Dreieck. Welcher Körper ist es?', svg: svgKegelSchatten(),
      opts: ['Ein Kegel', 'Eine Pyramide', 'Ein Zylinder', 'Ein Würfel'], a: 0, falle: 'Eine Pyramide', r: [1, 1, 1, 0, 0],
      ex: 'Nur ein stehender Kegel ist unten rund (Kreis) und läuft nach oben spitz zu (Dreieck). Eine Pyramide hat eine eckige Grundfläche.' },

    // ===================== 80 % (4 Fragen) =====================
    { id: 'smla-stecker-steckdose', fam: 'smla-stecker-steckdose', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Links die Steckdose, rechts vier Stecker mit den Stiften zu dir. Welcher Stecker passt hinein?', svg: svgSteckerDose(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 1, 2, 0, 0],
      ex: 'Zum Einstecken drehst du den Stecker um: Links und rechts tauschen die Plätze. Nur bei B landen Quadrat links, Kreis rechts und Balken unten.' },

    { id: 'smla-u-rohr-wasser', fam: 'smla-u-rohr-wasser', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Beide Glasröhren sind unten offen verbunden; rechts ist es doppelt so breit. Wo steht das Wasser rechts?', svg: svgURohr(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'C', r: [0, 1, 2, 0, 0],
      ex: 'In unten verbundenen Röhren stellt sich das Wasser immer gleich hoch ein, ganz egal wie breit eine Seite ist: Linie B.' },

    { id: 'smla-zahnrad-riemen-drei', fam: 'smla-zahnrad-riemen-drei', cat: 'Bilder', type: 'choice',
      q: 'Zahnrad A greift in B; ein offener Riemen verbindet B mit Rad C. A dreht im Uhrzeigersinn – wie dreht C?', svg: svgZahnradRiemen(),
      opts: ['Gegen den Uhrzeigersinn', 'Im Uhrzeigersinn', 'Gar nicht, es klemmt', 'Abwechselnd'], a: 0, falle: 'Im Uhrzeigersinn', r: [1, 1, 2, 0, 0],
      ex: 'Zahnrad A dreht B gegen den Uhrzeigersinn. Der offene Riemen nimmt diese Richtung mit – also dreht sich auch C gegen den Uhrzeigersinn.' },

    { id: 'smla-puzzle-gedreht', fam: 'smla-puzzle-gedreht', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welches gelbe Teil füllt die Lücke genau aus, wenn du es drehen, aber nicht umdrehen darfst?', svg: svgPuzzleGedreht(),
      opts: ['A', 'B', 'C', 'D'], a: 3, falle: 'A', r: [1, 1, 2, 0, 0],
      ex: 'Drehst du Teil D eine Vierteldrehung gegen den Uhrzeigersinn, passt es exakt in die L-Lücke. Teil A ist spiegelverkehrt und passt nur gewendet.' },

    // ===================== 75 % (4 Fragen) =====================
    { id: 'smla-spiegel-schraeg', fam: 'smla-spiegel-schraeg', cat: 'Bilder', type: 'choice',
      q: 'Der pinke Pfeil liegt vor einem schrägen 45°-Spiegel. Wohin zeigt die Pfeilspitze im Spiegelbild?', svg: svgSpiegelSchraeg(),
      opts: ['Nach oben', 'Nach links', 'Nach unten', 'Nach rechts'], a: 0, falle: 'Nach links', r: [1, 2, 1, 0, 0],
      ex: 'Die Spitze liegt näher am Spiegel als das Ende und spiegelt sich an der 45°-Linie senkrecht nach unten-rechts: Der Spiegelpfeil zeigt nach oben.' },

    { id: 'smla-glas-kippen-halb', fam: 'smla-glas-kippen-halb', cat: 'Bilder', type: 'choice',
      q: 'Ein gerades, zylindrisches Glas wird gekippt: Wasser reicht von der Ecke bis zum Rand. Wie voll ist es?', svg: svgGlasKippen(),
      opts: ['Genau halb voll', 'Zu einem Drittel voll', 'Zu zwei Dritteln voll', 'Zu einem Viertel voll'], a: 0, falle: 'Zu einem Drittel voll', r: [1, 2, 1, 0, 0],
      ex: 'Die Wasseroberfläche geht genau durch die Mitte des Zylinders – gefüllter und leerer Teil sind deckungsgleich. Das Glas ist exakt halb voll.' },

    { id: 'smla-faltung-diagonal-loch', fam: 'smla-faltung-diagonal-loch', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das Quadrat wird diagonal gefaltet und mittig an der Faltkante rund eingeschnitten. Wie sieht es offen aus?', svg: svgFaltungDiagonal(),
      opts: ['A', 'B', 'C', 'D'], a: 0, falle: 'B', r: [1, 2, 1, 0, 0],
      ex: 'Die Faltkante läuft nach dem Auffalten mitten durch das Blatt. Zwei Halbkreise an ihrer Mitte fügen sich zu einem runden Loch im Zentrum: A.' },

    { id: 'smla-unmoegliche-uhr', fam: 'smla-unmoegliche-uhr', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Welche dieser vier normalen Zeigeruhren zeigt eine Stellung, die im Betrieb gar nicht vorkommt?', svg: svgUnmoeglicheUhr(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'B', r: [1, 2, 2, 0, 0],
      ex: 'Steht der Minutenzeiger auf der 6 (halb), liegt der Stundenzeiger genau zwischen zwei Zahlen. Bei C zeigt er exakt auf die 9 – unmöglich.' },

    // ===================== 55 % (1 Frage) =====================
    { id: 'smla-doppelspiegel-fahne', fam: 'smla-doppelspiegel-fahne', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Die Fahne wird erst senkrecht, dann waagerecht gespiegelt. Welches Bild gehört an das Fragezeichen?', svg: svgDoppelspiegel(),
      opts: ['A', 'B', 'C', 'D'], a: 3, falle: 'A', r: [2, 1, 2, 0, 0],
      ex: 'Erst tauschen links und rechts (Stange rechts, Fahne nach links), dann oben und unten (Fahne unten links). Zweimal spiegeln ergibt eine halbe Drehung: D.' },

    // ===================== 25 % (3 Fragen) =====================
    { id: 'smla-wuerfelnetz-pfeil', fam: 'smla-wuerfelnetz-pfeil', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Das Netz wird zu einem Würfel gefaltet (Farben außen). Welcher der vier Würfel entsteht dabei?', svg: svgWuerfelnetzPfeil(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'A', r: [2, 2, 2, 1, 0],
      ex: 'Gelb klappt nach rechts, Pink darüber nach oben. Dabei dreht sich der linke Pfeil auf Pink nach vorn zur türkisen Fläche: Würfel C.' },

    { id: 'smla-riemen-dreieck', fam: 'smla-riemen-dreieck', cat: 'Bilder', type: 'choice',
      q: 'Drei gleich große Räder mit drei straffen Riemen. Rad A wird im Uhrzeigersinn gedreht. Was macht Rad C?', svg: svgRiemenDreieck(),
      opts: ['Im Uhrzeigersinn', 'Gegen den Uhrzeigersinn', 'Nichts – es blockiert', 'Dreht doppelt so schnell'], a: 0, falle: 'Nichts – es blockiert', r: [2, 2, 2, 1, 0],
      ex: 'A (rechtsrum) dreht B über Kreuz linksrum, B dreht C über Kreuz wieder rechtsrum. Der offene Riemen C–A passt genau dazu – nichts klemmt.' },

    { id: 'smla-rad-zwei-regeln', fam: 'smla-rad-zwei-regeln', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Pink und Türkis wandern nach festen Regeln weiter; treffen sie sich, wird das Feld gelb. Was folgt?', svg: svgRadZweiRegeln(),
      opts: ['A', 'B', 'C', 'D'], a: 0, falle: 'B', r: [2, 2, 2, 1, 0],
      ex: 'Pink zieht pro Bild ein Feld im Uhrzeigersinn weiter, Türkis eins dagegen. In Bild 5 treffen sich beide genau links außen und werden gelb: A.' },
  ]);
})();

// ---- sml-ergaenzung.js ----
// Paket E für „Schluss mit lustig“ (Präfix smle-): 26 Auswahlfragen (je 4 Optionen)
// zur gezielten Auffüllung der Stufen 85 % und 75 %/80 %, ausgewogen über alle 5 Kategorien:
//   6× Bilder (eigene klare SVGs, keine Zählbilder), 6× Zeit, 6× Zahlen, 4× Logik, 4× Sprache.
// Ziel-Gefühl: 11× mittelleicht (85 %) und 15× mittel-knackig (75 %/80 %).
// Alle Werte, Daten und Geometrien per Code geprüft; jede Frage hat eine eigene `fam` und `falle`.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- SVG-Bausteine (feste Hex-Farben für einheitliche Optik in show.css & style.css) ----------
  const BG = '#071715', INK = '#f5f0e6', SOFT = '#a8bdb7',
    GOLD = '#e5be67', CYAN = '#22d3ee', PINK = '#ff7ab6',
    VIOLET = '#a78bfa', MINT = '#3cd093', DARK = '#071715';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const tx = (x, y, t, size = 16, extra = '') =>
    `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const box = (x, y, w, h) =>
    `<rect class="cell" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8"/>`;
  const L = 'ABCD';

  // 1. Wanduhr um 90° nach rechts gedreht: 12 rechts (+ Aufhängeöse), 9 oben.
  // Kurzer Stundenzeiger zeigt nach oben (auf 9), langer Minutenzeiger nach rechts (auf 12) -> 9:00 Uhr!
  function svgUhrGedreht() {
    const cx = 112, cy = 102, r = 82;
    let s = '';
    // Aufhängeöse an der 12-Uhr-Position (rechts außen)
    s += `<circle cx="${cx + r + 10}" cy="${cy}" r="9" fill="none" stroke="${GOLD}" stroke-width="3.2"/>`;
    // Zifferblatt
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(245,240,230,.05)" stroke="${INK}" stroke-width="3.2"/>`;
    // 12 Stundenstriche (Hauptstriche alle 3 Stunden stärker)
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, major = i % 3 === 0;
      const r1 = major ? r - 11 : r - 7, r2 = r - 3;
      s += `<line x1="${f1(cx + r1 * Math.cos(a))}" y1="${f1(cy + r1 * Math.sin(a))}" x2="${f1(cx + r2 * Math.cos(a))}" y2="${f1(cy + r2 * Math.sin(a))}" stroke="${INK}" stroke-width="${major ? 3 : 1.8}" stroke-linecap="round"/>`;
    }
    // Ziffern 12 (rechts), 3 (unten), 6 (links), 9 (oben) – klar am Rand, frei von den Zeigern
    s += tx(cx + 57, cy + 6, '12', 16, `style="fill:${GOLD}"`);
    s += tx(cx, cy + 63, '3', 16);
    s += tx(cx - 58, cy + 6, '6', 16);
    s += tx(cx, cy - 52, '9', 16);
    // Kurzer, dicker Stundenzeiger nach oben (auf 9)
    s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 30}" stroke="${GOLD}" stroke-width="6.5" stroke-linecap="round"/>`;
    // Langer, schlanker Minutenzeiger nach rechts (auf 12, endet sauber vor der 12)
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + 42}" y2="${cy}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${GOLD}"/>`;
    return svg('0 0 232 204', s);
  }

  // 2. Bauplan aus Würfeltürmen (3×2): hinten [2,1,3], vorn [1,3,1].
  // Blick von vorn (Pfeil von unten) -> Spaltenmaxima [2, 3, 3] = Ansicht B!
  function svgHoehenplan() {
    let s = '';
    const gx = 104, gy = 10, cw = 32, ch = 28;
    const plan = [[2, 1, 3], [1, 3, 1]]; // Zeile 0 = hinten, Zeile 1 = vorn
    s += tx(52, 43, 'Bauplan', 14, `style="fill:${SOFT}"`);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const x = gx + c * cw, y = gy + r * ch;
        s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="rgba(34,211,238,.12)" stroke="${CYAN}" stroke-width="2"/>`;
        s += tx(x + cw / 2, y + 20, String(plan[r][c]), 16);
      }
    }
    // Blickpfeil von vorn (unten nach oben)
    s += `<line x1="152" y1="92" x2="152" y2="75" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`;
    s += poly([[152, 68], [144, 78], [160, 78]], `fill="${GOLD}"`);
    s += tx(192, 87, 'Vorn', 13, `style="fill:${GOLD}"`);

    // 4 Ansichten A-D: A=[1,3,1] (Falle: nur vordere Reihe), B=[2,3,3] (RICHTIG!), C=[2,1,3] (nur hinten), D=[3,3,2] (gespiegelt)
    const views = [
      [1, 3, 1],
      [2, 3, 3],
      [2, 1, 3],
      [3, 3, 2],
    ];
    views.forEach((cols, i) => {
      const bx = 8 + i * 73, by = 104, bw = 65, bh = 66;
      s += box(bx, by, bw, bh);
      const base = by + 56, sz = 15, ox = bx + 10;
      s += `<line x1="${bx + 6}" y1="${base}" x2="${bx + bw - 6}" y2="${base}" stroke="${SOFT}" stroke-width="2"/>`;
      cols.forEach((h, c) => {
        for (let k = 0; k < h; k++) {
          const rx = ox + c * sz, ry = base - (k + 1) * sz;
          s += `<rect x="${rx}" y="${ry}" width="${sz}" height="${sz}" fill="${CYAN}" stroke="${DARK}" stroke-width="1.8"/>`;
        }
      });
      s += tx(bx + bw / 2, by + bh + 20, L[i], 16);
    });
    return svg('0 0 300 198', s);
  }

  // 3. Vier gleich große Quadrate mit Mitten-Fadenkreuz:
  // A = Diagonale (1/2), B = Dreieck volle Breite & Höhe (1/2), C = Mittenraute (1/2, Falle!), D = halbe Breite × halbe Höhe (1/4!)
  function svgFlaecheHaelfte() {
    let s = '';
    const sz = 58, y = 16;
    for (let i = 0; i < 4; i++) {
      const x = 12 + i * 72, mx = x + sz / 2, my = y + sz / 2;
      // Grundquadrat
      s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="rgba(245,240,230,.05)" stroke="${INK}" stroke-width="2.4"/>`;
      // Gefärbte Teilfläche
      if (i === 0) {
        s += poly([[x, y], [x, y + sz], [x + sz, y + sz]], `fill="${GOLD}"`);
      } else if (i === 1) {
        s += poly([[x, y + sz], [x + sz, y + sz], [mx, y]], `fill="${GOLD}"`);
      } else if (i === 2) {
        s += poly([[mx, y], [x + sz, my], [mx, y + sz], [x, my]], `fill="${GOLD}"`);
      } else {
        s += `<rect x="${f1(x + sz / 4)}" y="${f1(y + sz / 4)}" width="${f1(sz / 2)}" height="${f1(sz / 2)}" fill="${GOLD}"/>`;
      }
      // Gestrichelte Mittellinien (markieren die exakten Seitenmitten)
      s += `<line x1="${mx}" y1="${y}" x2="${mx}" y2="${y + sz}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.55"/>`;
      s += `<line x1="${x}" y1="${my}" x2="${x + sz}" y2="${my}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.55"/>`;
      // Außenrahmen sauber nachziehen
      s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
      s += tx(mx, y + sz + 24, L[i], 16);
    }
    return svg('0 0 300 110', s);
  }

  // 4. Durchsichtige Folie längs der senkrechten Mittellinie zusammenklappen:
  // Links ein L (außen links + unten), rechts ein ┐ (oben + außen rechts).
  // Gespiegelt landet der rechte Außenstrich exakt auf dem linken -> offenes C (rechts offen = B), NICHT Rechteck A!
  function svgFolieKlappen() {
    let s = '';
    // Durchsichtige Folie oben (x=76..224, y=24..94, Mitte x=150)
    s += `<rect x="76" y="24" width="148" height="70" rx="5" fill="rgba(245,240,230,.05)" stroke="${SOFT}" stroke-width="2"/>`;
    // Gestrichelte Faltlinie in der Mitte (x=150)
    s += `<line x1="150" y1="18" x2="150" y2="100" stroke="${GOLD}" stroke-width="2.6" stroke-dasharray="5 4"/>`;
    // Klapp-Pfeil oben (rechte Hälfte klappt nach links herüber)
    s += `<path d="M 184 18 Q 150 2 118 17" fill="none" stroke="${GOLD}" stroke-width="2.8" stroke-linecap="round"/>`;
    s += poly([[113, 20], [122, 11], [123, 22]], `fill="${GOLD}"`);
    // Linke Hälfte: L (senkrecht bei x=94, waagerecht unten bei y=78 bis x=134; Abstand zur Falte 150-94=56)
    s += `<polyline points="94,40 94,78 134,78" fill="none" stroke="${CYAN}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    // Rechte Hälfte: ┐ (waagerecht oben bei y=40 von x=166 bis x=206, senkrecht bei x=206; Abstand zur Falte 206-150=56)
    s += `<polyline points="166,40 206,40 206,78" fill="none" stroke="${GOLD}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;

    // 4 Optionen A-D unten:
    // A: geschlossenes Rechteck (Falle: verschoben statt geklappt!)
    // B: C (rechts offen -> RICHTIG!)
    // C: gespiegeltes C (links offen)
    // D: U (oben offen)
    for (let i = 0; i < 4; i++) {
      const bx = 10 + i * 72, by = 112, bw = 64, bh = 54;
      const x1 = bx + 14, x2 = bx + 50, y1 = by + 11, y2 = by + 43;
      s += box(bx, by, bw, bh);
      const st = `fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
      if (i === 0) {
        s += `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" ${st}/>`;
      } else if (i === 1) {
        s += `<polyline points="${x2},${y1} ${x1},${y1} ${x1},${y2} ${x2},${y2}" ${st}/>`;
      } else if (i === 2) {
        s += `<polyline points="${x1},${y1} ${x2},${y1} ${x2},${y2} ${x1},${y2}" ${st}/>`;
      } else {
        s += `<polyline points="${x1},${y1} ${x1},${y2} ${x2},${y2} ${x2},${y1}" ${st}/>`;
      }
      s += tx(bx + bw / 2, by + bh + 20, L[i], 16);
    }
    return svg('0 0 300 192', s);
  }

  // 5. Drei ineinandergreifende Zahnräder: A (12 Zähne), B (8 Zähne), C (6 Zähne) – exakt verzahnt!
  function svgZahnradDreier() {
    const drawGear = (cx, cy, rPitch, teeth, phase, fill) => {
      const p = [];
      // Symmetrische Zahnzentren: bei phase=0 liegt ein Zahn exakt auf 0° und 180° (für gerade Zähnezahl)
      const step = Math.PI * 2 / (teeth * 4);
      for (let i = 0; i < teeth * 4; i++) {
        const a = (i - 0.5) * step + phase;
        const rr = (i % 4 < 2) ? rPitch + 4.8 : rPitch - 3.6;
        p.push(`${f1(cx + rr * Math.cos(a))},${f1(cy + rr * Math.sin(a))}`);
      }
      return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>` +
        `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(Math.max(11, rPitch * 0.34))}" fill="${BG}" stroke="${INK}" stroke-width="1.8"/>`;
    };
    const m = 3.2, rA = 12 * m, rB = 8 * m, rC = 6 * m;
    const cy = 88;
    const cxA = 68;
    const cxB = cxA + rA + rB + 3.2;
    const cxC = cxB + rB + rC + 3.2;
    let s = '';
    // Drehpfeil über Rad A (im Uhrzeigersinn)
    s += `<path d="M ${f1(cxA - 22)} 30 Q ${f1(cxA)} 14 ${f1(cxA + 22)} 30" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-linecap="round"/>`;
    s += poly([[cxA + 27, 32], [cxA + 17, 23], [cxA + 20, 35]], `fill="${GOLD}"`);
    // Zahnräder: A (Zahn bei 0°), B (Lücke bei 0° und 180°), C (Zahn bei 180°)
    s += drawGear(cxA, cy, rA, 12, 0, '#2a5a52');
    s += drawGear(cxB, cy, rB, 8, Math.PI / 8, '#3b6b63');
    s += drawGear(cxC, cy, rC, 6, 0, '#2a5a52');
    // Namen & Zähnezahl (B-Label oben, A und C unten -> reichlich Platz ohne Überlappung)
    s += tx(cxA, cy + 5.5, 'A', 15, `style="fill:${GOLD}"`);
    s += tx(cxB, cy + 5.5, 'B', 14);
    s += tx(cxC, cy + 5.5, 'C', 13, `style="fill:${GOLD}"`);
    s += tx(cxA, 152, '12 Zähne', 13, `style="fill:${SOFT}"`);
    s += tx(cxB, 42, '8 Zähne', 13, `style="fill:${SOFT}"`);
    s += tx(cxC, 152, '6 Zähne', 13, `style="fill:${SOFT}"`);
    return svg('0 0 264 164', s);
  }

  // 6. Vier Ringe im 2×2-Kreis: A verhakt mit B und D; Ring C liegt überall obenauf (frei abhebbar!).
  function svgRingeLose() {
    const R = 38;
    const rings = {
      A: { cx: 108, cy: 66, col: CYAN, lx: 46, ly: 46 },
      B: { cx: 172, cy: 66, col: PINK, lx: 234, ly: 46 },
      C: { cx: 172, cy: 130, col: GOLD, lx: 234, ly: 160 },
      D: { cx: 108, cy: 130, col: VIOLET, lx: 46, ly: 160 },
    };
    const arcPath = (ring, deg1, deg2) => {
      const a1 = deg1 * Math.PI / 180, a2 = deg2 * Math.PI / 180;
      const x1 = ring.cx + R * Math.cos(a1), y1 = ring.cy + R * Math.sin(a1);
      const x2 = ring.cx + R * Math.cos(a2), y2 = ring.cy + R * Math.sin(a2);
      return `M ${f1(x1)} ${f1(y1)} A ${R} ${R} 0 0 1 ${f1(x2)} ${f1(y2)}`;
    };
    const arcOver = (ring, deg) =>
      `<path d="${arcPath(ring, deg - 6.5, deg + 6.5)}" fill="none" stroke="${BG}" stroke-width="12.5" stroke-linecap="butt"/>` +
      `<path d="${arcPath(ring, deg - 9.5, deg + 9.5)}" fill="none" stroke="${ring.col}" stroke-width="7.5" stroke-linecap="round"/>`;
    let s = '';
    for (const k of ['A', 'B', 'D', 'C']) {
      const rg = rings[k];
      s += `<circle cx="${rg.cx}" cy="${rg.cy}" r="${R}" fill="none" stroke="${rg.col}" stroke-width="7.5"/>`;
    }
    // Exakte Kreuzungswinkel für d=64, R=38 -> α = acos(32/38) = 32.6°:
    // A <-> B (verhakt): oben A über B (-32.6°), unten B über A (147.4°)
    s += arcOver(rings.A, -32.6);
    s += arcOver(rings.B, 147.4);
    // A <-> D (verhakt): links D über A (-122.6°), rechts A über D (57.4°)
    s += arcOver(rings.D, -122.6);
    s += arcOver(rings.A, 57.4);
    // B <-> C (NICHT verhakt): C liegt an beiden Kreuzungen über B (-122.6° und -57.4°)
    s += arcOver(rings.C, -122.6);
    s += arcOver(rings.C, -57.4);
    // D <-> C (NICHT verhakt): C liegt an beiden Kreuzungen über D (147.4° und 212.6°)
    s += arcOver(rings.C, 147.4);
    s += arcOver(rings.C, 212.6);
    for (const k of ['A', 'B', 'C', 'D']) {
      const rg = rings[k];
      s += tx(rg.lx, rg.ly, k, 18);
    }
    return svg('0 0 280 196', s);
  }

  QUIZ_ADD([
    // ===================== BILDER (6 Fragen: 3× ~85 %, 3× ~75–80 %) =====================
    { id: 'smle-uhr-gedreht', fam: 'smle-uhr-gedreht', cat: 'Bilder', type: 'choice',
      q: 'Diese Uhr mit Ziffern liegt um eine Vierteldrehung nach rechts gedreht auf dem Tisch. Wie spät ist es?',
      svg: svgUhrGedreht(),
      opts: ['9:00 Uhr', '12:15 Uhr', '3:00 Uhr', '9:15 Uhr'], a: 0, falle: '12:15 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Die 12 liegt rechts, die 9 oben. Der lange Minutenzeiger zeigt auf die 12, der kurze Stundenzeiger auf die 9 – es ist genau 9:00 Uhr.' },

    { id: 'smle-hoehenplan', fam: 'smle-hoehenplan', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Oben der Bauplan aus Würfeltürmen (Zahl = Höhe). Welche Ansicht siehst du genau von vorn (Pfeil)?',
      svg: svgHoehenplan(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 1, 1, 0, 0],
      ex: 'Von vorn zählt der höchste Turm jeder Spalte: links 2, in der Mitte 3 und rechts 3 Würfel hoch – das ist Ansicht B.' },

    { id: 'smle-flaeche-haelfte', fam: 'smle-flaeche-haelfte', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Alle vier Quadrate sind gleich groß (gestrichelte Linien markieren die Mitten). Wo ist NICHT genau die Hälfte gefärbt?',
      svg: svgFlaecheHaelfte(),
      opts: ['A', 'B', 'C', 'D'], a: 3, falle: 'C', r: [1, 1, 1, 0, 0],
      ex: 'Bei A, B und C ist exakt die Hälfte gefärbt (bei C klappen die 4 Ecken genau auf die Raute). D ist halb so breit und halb so hoch – also nur ein Viertel.' },

    { id: 'smle-folie-klappen', fam: 'smle-folie-klappen', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Die durchsichtige Folie wird in Pfeilrichtung an der Linie zusammengeklappt. Welche Form entsteht?',
      svg: svgFolieKlappen(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 1, 2, 0, 0],
      ex: 'Beim Zuklappen nach links spiegelt sich die rechte Hälfte auf die linke: Der rechte Strich landet exakt auf dem linken, der obere oben. Rechts bleibt offen: B.' },

    { id: 'smle-zahnrad-dreier', fam: 'smle-zahnrad-dreier', cat: 'Bilder', type: 'choice',
      q: 'Rad A (12 Zähne) dreht sich einmal komplett herum. Wie oft dreht sich das kleine Rad C (6 Zähne)?',
      svg: svgZahnradDreier(),
      opts: ['Genau 2-mal', 'Halb so oft', 'Genau 1-mal', 'Genau 3-mal'], a: 0, falle: 'Halb so oft', r: [1, 1, 2, 0, 0],
      ex: 'Bei einer vollen Drehung schiebt Rad A 12 Zähne weiter – über Rad B genau 12 Zähne an Rad C. Mit 6 Zähnen dreht sich C also 12 : 6 = 2-mal.' },

    { id: 'smle-ringe-lose', fam: 'smle-ringe-lose', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Vier Ringe liegen auf dem Tisch. Drei sind ineinander verhakt – welcher Ring liegt frei obenauf?',
      svg: svgRingeLose(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'B', r: [1, 1, 1, 0, 0],
      ex: 'A ist mit B und D verhakt (je einmal darüber und darunter). Nur Ring C liegt an allen Kreuzungen mit B und D obenauf und lässt sich frei abheben.' },

    // ===================== ZEIT (6 Fragen: 3× ~85 %, 3× ~75–80 %) =====================
    { id: 'smle-flug-mitternacht', fam: 'smle-flug-mitternacht', cat: 'Zeit', type: 'choice',
      q: 'Dein Flug startet am Dienstag um 00:15 Uhr. Zwei Stunden vorher sollst du am Flughafen sein. Wann musst du dort sein?',
      opts: ['Montag, 22:15 Uhr', 'Dienstag, 22:15 Uhr', 'Dienstag, 02:15 Uhr', 'Montag, 00:15 Uhr'], a: 0, falle: 'Dienstag, 22:15 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Dienstag um 00:15 Uhr ist eine Viertelstunde nach Mitternacht in der Nacht von Montag auf Dienstag. Zwei Stunden früher ist Montagabend um 22:15 Uhr.' },

    { id: 'smle-kino-werbung', fam: 'smle-kino-werbung', cat: 'Zeit', type: 'choice',
      q: 'Die Kinovorstellung beginnt um 20:00 Uhr mit 20 Minuten Werbung vor dem Film. Du kommst um 20:15 Uhr in den Saal. Wie viel vom Film verpasst du?',
      opts: ['Nichts', '15 Minuten', '5 Minuten', '20 Minuten'], a: 0, falle: '15 Minuten', r: [1, 0, 1, 0, 0],
      ex: 'Die Werbung läuft von 20:00 bis 20:20 Uhr, erst dann beginnt der Film. Um 20:15 Uhr bist du noch 5 Minuten vor dem Filmstart im Saal und verpasst nichts.' },

    { id: 'smle-februar-schlaf', fam: 'smle-februar-schlaf', cat: 'Zeit', type: 'choice',
      q: 'Wer jede Nacht exakt 8 Stunden schläft, schläft in einem normalen Jahr in welchem Monat insgesamt am wenigsten?',
      opts: ['Im Februar', 'In jedem gleich viel', 'Im Dezember', 'Im Juni'], a: 0, falle: 'In jedem gleich viel', r: [0, 1, 1, 0, 0],
      ex: 'Der Februar hat im normalen Jahr nur 28 Nächte (224 Stunden Schlaf). Alle anderen Monate haben 30 oder 31 Tage – dort schläft man insgesamt mehr.' },

    { id: 'smle-parkschein-uebertrag', fam: 'smle-parkschein-uebertrag', cat: 'Zeit', type: 'choice',
      q: 'Parkscheinpflicht gilt von 8 bis 18 Uhr. Du zahlst um 17:30 Uhr für 1 Stunde – die Restzeit zählt ab 8 Uhr weiter. Bis wann darfst du parken?',
      opts: ['8:30 Uhr (Folgetag)', '18:30 Uhr (heute)', '9:00 Uhr (Folgetag)', '8:00 Uhr (Folgetag)'], a: 0, falle: '18:30 Uhr (heute)', r: [1, 1, 1, 0, 0],
      ex: 'Bis 18:00 Uhr verbrauchst du 30 Minuten. Nachts ist Parken frei, und die restlichen 30 Minuten laufen ab 8:00 Uhr am nächsten Morgen bis 8:30 Uhr.' },

    { id: 'smle-waschmaschine-ende', fam: 'smle-waschmaschine-ende', cat: 'Zeit', type: 'choice',
      q: 'Deine Waschmaschine läuft 2 Stunden und hat eine „Fertig in …“-Vorwahl. Um 18:00 Uhr stellst du „Fertig in 5 Stunden“ ein. Wann startet sie?',
      opts: ['Um 21:00 Uhr', 'Um 23:00 Uhr', 'Um 20:00 Uhr', 'Um 19:00 Uhr'], a: 0, falle: 'Um 23:00 Uhr', r: [1, 1, 1, 0, 0],
      ex: 'Fünf Stunden nach 18:00 Uhr ist 23:00 Uhr – dann soll die Wäsche fertig sein. Bei 2 Stunden Laufzeit muss die Maschine 2 Stunden vorher starten: um 21:00 Uhr.' },

    { id: 'smle-paket-werktage', fam: 'smle-paket-werktage', cat: 'Zeit', type: 'choice',
      q: 'Ein Paket wird am Freitag verschickt und braucht genau 2 Werktage (Samstag zählt als Werktag, Sonntag nicht). Wann kommt es an?',
      opts: ['Am Montag', 'Am Dienstag', 'Am Sonntag', 'Am Samstag'], a: 0, falle: 'Am Dienstag', r: [1, 1, 1, 0, 0],
      ex: 'Der Samstag ist der erste Werktag, der Sonntag wird übersprungen, und der Montag ist bereits der zweite Werktag – einen Tag früher als gedacht.' },

    // ===================== ZAHLEN (6 Fragen: 2× ~85 %, 4× ~75–80 %) =====================
    { id: 'smle-pfandbon', fam: 'smle-pfandbon', cat: 'Zahlen', type: 'choice',
      q: 'Dein Einkauf kostet 12 € inklusive 2 € Pfand. Gleichzeitig gibst du einen Pfandbon über 3 € ab. Wie viel zahlst du an der Kasse?',
      opts: ['9 €', '11 €', '7 €', '10 €'], a: 0, falle: '11 €', r: [1, 0, 1, 0, 0],
      ex: 'Die 2 € Pfand stecken in den 12 € schon drin – sie kommen nicht noch einmal oben drauf. Abzüglich 3 € Pfandbon zahlst du 12 € − 3 € = 9 €.' },

    { id: 'smle-rueckgeld-kleingeld', fam: 'smle-rueckgeld-kleingeld', cat: 'Zahlen', type: 'choice',
      q: 'Im Café beträgt deine Rechnung 16 €. Du gibst einen 20-€-Schein und zusätzlich eine 1-€-Münze. Wie viel Rückgeld bekommst du?',
      opts: ['5 €', '3 €', '4 €', '6 €'], a: 0, falle: '3 €', r: [1, 0, 1, 1, 0],
      ex: 'Du zahlst 20 € + 1 € = 21 € für eine 16-€-Rechnung. Das Rückgeld beträgt 21 € − 16 € = 5 € – so bekommst du einen 5-€-Schein statt Kleingeld.' },

    { id: 'smle-drei-fuer-zwei', fam: 'smle-drei-fuer-zwei', cat: 'Zahlen', type: 'choice',
      q: 'Im Supermarkt gilt „3 zum Preis von 2“ für alle gleich teuren Tafeln Schokolade. Wie viel Prozent sparst du ungefähr, wenn du 3 Tafeln nimmst?',
      opts: ['Rund 33 %', 'Genau 50 %', 'Rund 25 %', 'Rund 67 %'], a: 0, falle: 'Genau 50 %', r: [1, 1, 1, 0, 0],
      ex: 'Du nimmst 3 Tafeln und bekommst 1 davon gratis: 1 von 3 gespart sind genau ein Drittel, also rund 33 % – nicht 50 %.' },

    { id: 'smle-versand-schwelle', fam: 'smle-versand-schwelle', cat: 'Zahlen', type: 'choice',
      q: 'Versand kostet 6 €, ab 50 € ist er gratis. Dein Warenkorb liegt bei 46 €. Du legst noch Socken für 5 € dazu. Was zahlst du im Vergleich zu vorher?',
      opts: ['1 € weniger', '5 € mehr', '1 € mehr', 'Genau gleich viel'], a: 0, falle: '5 € mehr', r: [1, 1, 1, 1, 0],
      ex: 'Vorher zahlst du 46 € + 6 € Versand = 52 €. Mit den Socken erreichst du 51 € ohne Versand – also 1 € weniger als vorher, plus Socken.' },

    { id: 'smle-gutschein-prozent-euro', fam: 'prozent-oder-festbetrag', cat: 'Zahlen', type: 'choice',
      q: 'Im Laden darfst du nur einen Gutschein nutzen: „15 % Rabatt“ oder „10 € Rabatt“. Deine Jacke kostet 80 €. Womit sparst du mehr?',
      opts: ['Mit „15 % Rabatt“', 'Mit „10 € Rabatt“', 'Mit beiden gleich viel', 'Hängt von der Steuer ab'], a: 0, falle: 'Mit „10 € Rabatt“', r: [1, 0, 1, 1, 0],
      ex: '10 % von 80 € sind 8 €, weitere 5 % sind 4 € – zusammen 12 € Rabatt. Damit sparst du mit 15 % genau 2 € mehr als mit dem 10-€-Gutschein.' },

    { id: 'smle-strom-led-ersparnis', fam: 'smle-strom-led-ersparnis', cat: 'Zahlen', type: 'choice',
      q: 'Eine alte Glühbirne braucht 100 Watt, ihre LED-Nachfolgerin nur 10 Watt. Um wie viel Prozent sinkt der Stromverbrauch durch den Wechsel?',
      opts: ['Um 90 %', 'Um 10 %', 'Um 100 %', 'Um 50 %'], a: 0, falle: 'Um 10 %', r: [1, 1, 1, 0, 0],
      ex: 'Der Verbrauch sinkt von 100 auf 10 Watt – es fallen also 90 von 100 Watt weg. Das ist eine Ersparnis von 90 %, nur 10 % bleiben übrig.' },

    // ===================== LOGIK (4 Fragen: 2× ~85 %, 2× ~75–80 %) =====================
    { id: 'smle-teams-haelfte', fam: 'smle-teams-haelfte', cat: 'Logik', type: 'choice',
      q: 'In einer Gruppe mit 6 Teams spielt jedes genau einmal gegen jedes. Kann am Ende jedes Team genau die Hälfte seiner Spiele gewonnen haben?',
      opts: ['Nein, das geht nicht', 'Ja, je 3 Siege', 'Ja, je 2 Siege', 'Nur ohne Unentschieden'], a: 0, falle: 'Ja, je 3 Siege', r: [1, 1, 1, 0, 0],
      ex: 'Kein Team spielt gegen sich selbst – jedes der 6 Teams hat also nur 5 Spiele. Die Hälfte von 5 ist 2,5, und halbe Siege gibt es nicht.' },

    { id: 'smle-kartons-verschachtelt', fam: 'smle-kartons-verschachtelt', cat: 'Logik', type: 'choice',
      q: 'In einem großen Karton liegen 3 mittlere Kartons. In jedem mittleren Karton liegen 2 kleine Kartons. Wie viele Kartons sind es insgesamt?',
      opts: ['10 Kartons', '9 Kartons', '6 Kartons', '7 Kartons'], a: 0, falle: '9 Kartons', r: [1, 0, 1, 1, 0],
      ex: 'Zu den 3 mittleren und 3 × 2 = 6 kleinen Kartons zählt auch der große äußere Karton mit: 1 + 3 + 6 = 10 Kartons.' },

    { id: 'smle-umschlaege-falsch', fam: 'smle-umschlaege-falsch', cat: 'Logik', type: 'choice',
      q: 'In genau einem von zwei Umschlägen liegt ein Gutschein. Rot: „Hier ist er drin.“ Blau: „Beide Aufschriften sind falsch.“ Wo liegt der Gutschein?',
      opts: ['Im roten Umschlag', 'Im blauen Umschlag', 'In keinem von beiden', 'Lässt sich nicht klären'], a: 0, falle: 'Im blauen Umschlag', r: [2, 1, 1, 0, 0],
      ex: 'Wäre Blau wahr, müssten beide falsch sein – Widerspruch. Also ist Blau falsch, mindestens eine Aufschrift stimmt, und das kann nur Rot sein.' },

    // ===================== SPRACHE (4 Fragen: 2× ~85 %, 2× ~75–80 %) =====================
    { id: 'smle-gericht-doppelsinn', fam: 'smle-gericht-doppelsinn', cat: 'Sprache', type: 'choice',
      q: 'Im Gasthaus bestellt man es von der Karte, im Rechtsstaat spricht es Recht. Welches Wort passt zu beidem?',
      opts: ['Gericht', 'Kammer', 'Tafel', 'Instanz'], a: 0, falle: 'Kammer', r: [1, 0, 1, 0, 0],
      ex: 'Ein Gericht ist sowohl eine zubereitete Speise im Restaurant als auch die Behörde, die Recht spricht.' },

    { id: 'smle-redewendung-essbar', fam: 'smle-redewendung-essbar', cat: 'Sprache', type: 'choice',
      q: 'In drei dieser Redewendungen geht es – wörtlich genommen – um etwas Essbares. In welcher NICHT?',
      opts: ['Den Löffel abgeben', 'Alles in Butter', 'Seinen Senf dazugeben', 'Eine Extrawurst braten'], a: 0, falle: 'Alles in Butter', r: [1, 0, 1, 0, 0],
      ex: 'Butter, Senf und Extrawurst sind essbare Lebensmittel. Ein Löffel gehört zwar zum Essen, ist aber Besteck und nichts Essbares.' },

    { id: 'smle-pass-doppelsinn', fam: 'smle-pass-doppelsinn', cat: 'Sprache', type: 'choice',
      q: 'Ein Wort bezeichnet ein Reisedokument, einen Übergang im Gebirge und ein Zuspiel beim Fußball. Welches Wort ist gemeint?',
      opts: ['Pass', 'Zug', 'Gang', 'Lauf'], a: 0, falle: 'Zug', r: [1, 1, 1, 0, 0],
      ex: 'Reisepass, Gebirgspass und Steilpass im Fußball – alle drei heißen schlicht „Pass“.' },
  ]);
})();

// ---- sml-ergaenzung2.js ----
// Paket F für „Schluss mit lustig“ (Präfix smlf-): 13 Auswahlfragen (je 4 Optionen)
// gezielt kalibriert für die beiden dünnen Stufen 85 % (6 Fragen) und 75 % (7 Fragen),
// verteilt über alle 5 Kategorien: 3× Bilder (saubere SVGs), 3× Zeit, 3× Zahlen, 2× Sprache, 2× Logik.
// Alle Zahlen, Kalenderdaten, Wortzerlegungen und Geometrien per Skript geprüft; jede Frage trägt eine neue `fam` und `falle`.
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- SVG-Bausteine (feste Hex-Farben für einheitliche Optik in show.css & style.css) ----------
  const BG = '#071715', ROAD = '#122b27', MASK = '#13332e', MASK_LINE = '#2d5f56',
    INK = '#f5f0e6', SOFT = '#a8bdb7', GOLD = '#e5be67', CYAN = '#22d3ee',
    PINK = '#ff7ab6', DARK = '#071715';
  const f1 = (v) => Math.round(v * 10) / 10;
  const pts = (arr) => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const poly = (arr, extra) => `<polygon points="${pts(arr)}" ${extra}/>`;
  const tx = (x, y, t, size = 16, extra = '') =>
    `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;
  const box = (x, y, w, h) =>
    `<rect class="cell" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8"/>`;
  const L = 'ABCD';

  // 1. Draufsicht auf eine Kreuzung: Auto fährt von oben nach unten und biegt nach links ab -> Ziel B (rechts im Bild)!
  function svgAbbiegenDraufsicht() {
    let s = '';
    // Straßenflächen (Kreuzung bei cx=140, cy=114)
    s += `<rect x="114" y="4" width="52" height="202" fill="${ROAD}"/>`;
    s += `<rect x="20" y="88" width="240" height="52" fill="${ROAD}"/>`;
    // Straßenränder (vier Ecken sauber nachgezogen)
    const edge = `fill="none" stroke="${SOFT}" stroke-width="2"`;
    s += `<polyline points="20,88 114,88 114,4" ${edge}/>`;
    s += `<polyline points="166,4 166,88 260,88" ${edge}/>`;
    s += `<polyline points="20,140 114,140 114,206" ${edge}/>`;
    s += `<polyline points="166,206 166,140 260,140" ${edge}/>`;
    // Gestrichelte Mittellinien auf den Ausfahrten
    const dash = `stroke="${SOFT}" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.55"`;
    s += `<line x1="60" y1="114" x2="108" y2="114" ${dash}/>`;
    s += `<line x1="172" y1="114" x2="220" y2="114" ${dash}/>`;
    s += `<line x1="140" y1="146" x2="140" y2="170" ${dash}/>`;

    // Auto von oben kommend (fährt nach unten): Karosserie, Scheiben, Scheinwerfer vorn
    s += `<rect x="129" y="42" width="22" height="32" rx="5" fill="${CYAN}" stroke="${INK}" stroke-width="1.8"/>`;
    s += `<rect x="132" y="47" width="16" height="5" rx="1.5" fill="${DARK}"/>`;
    s += `<rect x="132" y="61" width="16" height="7" rx="1.5" fill="${DARK}"/>`;
    s += `<circle cx="133.5" cy="74" r="2.5" fill="${GOLD}"/>`;
    s += `<circle cx="146.5" cy="74" r="2.5" fill="${GOLD}"/>`;

    // Goldener Fahrtrichtungspfeil vor dem Auto nach unten
    s += `<line x1="140" y1="79" x2="140" y2="96" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`;
    s += poly([[140, 104], [132, 93], [148, 93]], `fill="${GOLD}"`);

    // Vier Ziele A (links), B (rechts), C (unten), D (oben)
    const badges = [
      [42, 114, 'A'],
      [238, 114, 'B'],
      [140, 186, 'C'],
      [140, 22, 'D'],
    ];
    for (const [bx, by, lbl] of badges) {
      s += `<circle cx="${bx}" cy="${by}" r="14" fill="${BG}" stroke="${GOLD}" stroke-width="2.4"/>`;
      s += tx(bx, by + 6, lbl, 16, `style="fill:${INK}"`);
    }
    return svg('0 0 280 210', s);
  }

  // 2. Flache Bauklotz-Mauer (1 Klotz tief): Vorn [3 (oben Gold), 1, 2 (oben Pink)].
  // Ansicht genau von hinten -> links/rechts gespiegelt inkl. Farben: [2 (oben Pink), 1, 3 (oben Gold)] = C!
  function svgMauerVonHinten() {
    let s = '';
    const drawWall = (ox, base, sz, cols) => {
      let out = `<line x1="${f1(ox - 5)}" y1="${f1(base)}" x2="${f1(ox + cols.length * sz + 5)}" y2="${f1(base)}" stroke="${SOFT}" stroke-width="2"/>`;
      cols.forEach((col, c) => {
        col.forEach((fill, k) => {
          const rx = ox + c * sz, ry = base - (k + 1) * sz;
          out += `<rect x="${f1(rx)}" y="${f1(ry)}" width="${f1(sz)}" height="${f1(sz)}" fill="${fill}" stroke="${DARK}" stroke-width="1.8"/>`;
        });
      });
      return out;
    };

    // Vorderansicht oben
    s += tx(62, 52, 'Vorn', 15, `style="fill:${GOLD}"`);
    s += box(104, 8, 92, 76);
    s += drawWall(120, 76, 20, [
      [CYAN, CYAN, GOLD],
      [CYAN],
      [CYAN, PINK],
    ]);

    // 4 Ansichten A-D unten:
    // A: unverändert (Vorn)
    // B: Höhen gespiegelt, Farben NICHT gespiegelt (Falle!)
    // C: Höhen und Farben gespiegelt (RICHTIG!)
    // D: Höhen gespiegelt, Farben nach unten gekippt
    const views = [
      [[CYAN, CYAN, GOLD], [CYAN], [CYAN, PINK]],
      [[CYAN, GOLD], [CYAN], [CYAN, CYAN, PINK]],
      [[CYAN, PINK], [CYAN], [CYAN, CYAN, GOLD]],
      [[PINK, CYAN], [CYAN], [GOLD, CYAN, CYAN]],
    ];
    views.forEach((cols, i) => {
      const bx = 8 + i * 73, by = 104, bw = 65, bh = 66;
      s += box(bx, by, bw, bh);
      s += drawWall(bx + 10, by + 56, 15, cols);
      s += tx(bx + bw / 2, by + bh + 20, L[i], 16);
    });
    return svg('0 0 300 198', s);
  }

  // 3. Schablone mit zwei Fenstern über einem 3×3-Zahlenfeld (1–9):
  // Offene Fenster bei 1 (oben links) und 6 (rechts Mitte).
  // 90° im Uhrzeigersinn gedreht -> Fenster wandern auf 3 (oben rechts) und 8 (unten Mitte)!
  function svgSchabloneDrehen() {
    let s = '';
    const gx = 40, gy = 32, cs = 46;
    const open = new Set([1, 6]);

    // Äußerer gestrichelter Schablonenrahmen
    s += `<rect x="${gx - 5}" y="${gy - 5}" width="${cs * 3 + 10}" height="${cs * 3 + 10}" rx="10" fill="none" stroke="${GOLD}" stroke-width="2.4" stroke-dasharray="6 4"/>`;

    // 3×3-Zahlenfeld mit abgedeckten Feldern (Zahlen noch lesbar) und zwei hellen Fenstern
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const n = r * 3 + c + 1;
        const x = gx + c * cs, y = gy + r * cs;
        if (open.has(n)) {
          s += `<rect x="${x + 2}" y="${y + 2}" width="${cs - 4}" height="${cs - 4}" rx="6" fill="rgba(229,190,103,0.18)" stroke="${GOLD}" stroke-width="3.2"/>`;
          s += tx(x + cs / 2, y + cs / 2 + 8, String(n), 22, `style="fill:${GOLD}"`);
        } else {
          s += `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${MASK}" stroke="${MASK_LINE}" stroke-width="1.8"/>`;
          s += tx(x + cs / 2, y + cs / 2 + 7, String(n), 18, `style="fill:${SOFT};opacity:0.65"`);
        }
      }
    }

    // Goldener 90°-Drehpfeil im Uhrzeigersinn rechts oben
    s += `<path d="M 190 44 A 52 52 0 0 1 210 92" fill="none" stroke="${GOLD}" stroke-width="3.8" stroke-linecap="round"/>`;
    s += poly([[210, 102], [203, 90], [217, 90]], `fill="${GOLD}"`);
    s += tx(218, 56, '90°', 16, `style="fill:${GOLD}"`);
    return svg('0 0 246 196', s);
  }

  QUIZ_ADD([
    // ===================== BILDER (3 Fragen: 1× 85 %, 2× 75 %) =====================
    { id: 'smlf-abbiegen-draufsicht', fam: 'smlf-abbiegen-draufsicht', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Draufsicht: Das Auto fährt von oben auf die Kreuzung zu und biegt nach links ab. Welches Ziel fährt es an?',
      svg: svgAbbiegenDraufsicht(),
      opts: ['A', 'B', 'C', 'D'], a: 1, falle: 'A', r: [1, 0, 1, 0, 0],
      ex: 'Aus Sicht der fahrenden Person (Blick nach unten) liegt links auf der rechten Bildseite – das Auto biegt zu Ziel B ab.' },

    { id: 'smlf-mauer-von-hinten', fam: 'smlf-mauer-von-hinten', cat: 'Bilder', type: 'choice', noShuffle: true,
      q: 'Oben siehst du eine flache Mauer (1 Klotz tief) genau von vorn. Wie sieht sie genau von hinten aus?',
      svg: svgMauerVonHinten(),
      opts: ['A', 'B', 'C', 'D'], a: 2, falle: 'B', r: [0, 1, 1, 0, 0],
      ex: 'Von hinten tauschen links und rechts – auch bei den Farben. Der 2er-Turm (Pink) steht links, der 3er-Turm (Gold) rechts: C.' },

    { id: 'smlf-schablone-drehen', fam: 'smlf-schablone-drehen', cat: 'Bilder', type: 'choice',
      q: 'Nur die dunkle Schablone wird um 90° im Uhrzeigersinn gedreht. Welche beiden Zahlen zeigen die Fenster dann?',
      svg: svgSchabloneDrehen(),
      opts: ['7 und 2', '3 und 4', '9 und 4', '3 und 8'], a: 3, falle: '7 und 2', r: [0, 1, 1, 0, 0],
      ex: 'Bei 90° im Uhrzeigersinn wandert oben links (1) nach oben rechts (3) und rechts Mitte (6) nach unten Mitte (8): 3 und 8.' },

    // ===================== ZEIT (3 Fragen: 2× 85 %, 1× 75 %) =====================
    { id: 'smlf-auflauf-brot', fam: 'smlf-auflauf-brot', cat: 'Zeit', type: 'choice',
      q: 'Ein Auflauf backt 25 Minuten, Brot 10 Minuten. Der Auflauf startet um 18:30 Uhr. Wann kommt das Brot dazu, damit beides zugleich fertig wird?',
      opts: ['Um 18:45 Uhr', 'Um 18:40 Uhr', 'Um 18:55 Uhr', 'Um 18:20 Uhr'], a: 0, falle: 'Um 18:40 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Der Auflauf ist um 18:55 Uhr fertig (18:30 + 25 Min.). Zehn Minuten vorher – also um 18:45 Uhr – muss das Brot in den Ofen.' },

    { id: 'smlf-september-drei-tage', fam: 'smlf-september-drei-tage', cat: 'Zeit', type: 'choice',
      q: 'Heute ist der 29. September. Welches Datum ist in genau drei Tagen?',
      opts: ['1. Oktober', '2. Oktober', '3. Oktober', '30. September'], a: 1, falle: '1. Oktober', r: [1, 0, 1, 0, 0],
      ex: 'Der September hat nur 30 Tage: In einem Tag ist der 30. September, in zwei der 1. Oktober und in drei Tagen der 2. Oktober.' },

    { id: 'smlf-termin-ueberlappung', fam: 'smlf-termin-ueberlappung', cat: 'Zeit', type: 'choice',
      q: 'Ein 2-Stunden-Termin soll stattfinden. Anna kann erst ab 9:45 Uhr, Ben nur bis 11:30 Uhr. Reicht die gemeinsame Zeit?',
      opts: ['Ja, 15 Min. Puffer', 'Ja, genau passend', 'Nein, 15 Min. fehlen', 'Nein, 45 Min. fehlen'], a: 2, falle: 'Ja, 15 Min. Puffer', r: [2, 0, 0, 1, 0],
      ex: 'Von 9:45 bis 11:30 Uhr vergehen nur 1 Stunde und 45 Minuten (105 Min.). Für einen 2-Stunden-Termin fehlen genau 15 Minuten.' },

    // ===================== ZAHLEN (3 Fragen: 1× 85 %, 2× 75 %) =====================
    { id: 'smlf-kaffee-stempelkarte', fam: 'smlf-kaffee-stempelkarte', cat: 'Zahlen', type: 'choice',
      q: 'Im Café kostet ein Kaffee 3 €. Auf der Stempelkarte zahlst du je 4 Kaffee, der 5. ist gratis. Was kosten 10 Kaffee insgesamt?',
      opts: ['21 €', '27 €', '30 €', '24 €'], a: 3, falle: '27 €', r: [1, 0, 1, 0, 0],
      ex: 'Der 5. und der 10. Kaffee sind gratis – du zahlst also 8 statt 10 Kaffee. 8 × 3 € ergibt genau 24 €.' },

    { id: 'smlf-rabatt-rueckwaerts', fam: 'smlf-rabatt-rueckwaerts', cat: 'Zahlen', type: 'choice',
      q: 'Eine Jacke kostet nach 20 % Rabatt genau 80 €. Wie viel hat sie vor dem Rabatt gekostet?',
      opts: ['100 €', '96 €', '104 €', '90 €'], a: 0, falle: '96 €', r: [0, 1, 1, 0, 0],
      ex: 'Nach 20 % Rabatt entsprechen die 80 € genau 80 % des alten Preises – vorher kostete die Jacke 100 € (nicht 80 € + 20 %).' },

    { id: 'smlf-alter-austausch', fam: 'smlf-alter-austausch', cat: 'Zahlen', type: 'choice',
      q: 'Vier Personen im Raum sind im Schnitt 30 Jahre alt. Eine 20-Jährige geht, dafür kommt ein 40-Jähriger herein. Wie ändert sich der Schnitt?',
      opts: ['Steigt um 20 Jahre', 'Steigt um 5 Jahre', 'Steigt um 10 Jahre', 'Bleibt genau gleich'], a: 1, falle: 'Steigt um 20 Jahre', r: [2, 0, 0, 1, 0],
      ex: 'Die Summe der Alter steigt um 40 − 20 = 20 Jahre. Auf alle 4 Personen verteilt wächst der Schnitt um 20 : 4 = 5 Jahre.' },

    // ===================== SPRACHE (2 Fragen: 1× 85 %, 1× 75 %) =====================
    { id: 'smlf-fassung-doppelsinn', fam: 'smlf-fassung-doppelsinn', cat: 'Sprache', type: 'choice',
      q: 'Man dreht eine Glühbirne hinein, Brillengläser sitzen darin – und bei großem Schreck kann man sie verlieren. Welches Wort ist gemeint?',
      opts: ['Hülle', 'Kappe', 'Fassung', 'Klammer'], a: 2, falle: 'Hülle', r: [1, 0, 1, 0, 0],
      ex: 'Glühbirnenfassung, Brillenfassung und „die Fassung verlieren“ – nur das Wort „Fassung“ passt zu allen drei Bedeutungen.' },

    { id: 'smlf-zahl-im-wort', fam: 'smlf-zahl-im-wort', cat: 'Sprache', type: 'choice',
      q: 'In drei dieser Wörter steckt eine ausgeschriebene Zahl (wie „drei“, „neun“ …). In welchem NICHT?',
      opts: ['Schachtel', 'Zweifel', 'Gemeinsam', 'Ziffer'], a: 3, falle: 'Gemeinsam', r: [0, 1, 1, 0, 0],
      ex: 'In Zweifel steckt „zwei“, in Schachtel „acht“ und in Gemeinsam „eins“. In „Ziffer“ verbirgt sich dagegen keine Zahl.' },

    // ===================== LOGIK (2 Fragen: 1× 85 %, 1× 75 %) =====================
    { id: 'smlf-nachbarzug-rollt', fam: 'smlf-nachbarzug-rollt', cat: 'Logik', type: 'choice',
      q: 'Du sitzt im Zug und siehst durchs Fenster nur den Zug nebenan nach hinten vorbeigleiten. Was weißt du allein durch diesen Blick sicher?',
      opts: ['Unklar, welcher fährt', 'Dein Zug fährt los', 'Der andere fährt zurück', 'Beide fahren los'], a: 0, falle: 'Dein Zug fährt los', r: [1, 0, 1, 0, 0],
      ex: 'Allein am Nachbarzug lässt sich nicht unterscheiden, ob dein Zug vorwärts rollt oder der andere rückwärts – man sieht nur den Unterschied.' },

    { id: 'smlf-fahrrad-unfaelle-nachts', fam: 'smlf-fahrrad-unfaelle-nachts', cat: 'Logik', type: 'choice',
      q: 'In einer Stadt passieren 90 % aller Fahrradunfälle tagsüber und nur 10 % nachts. Was lässt sich allein daraus sicher ableiten?',
      opts: ['Nachts ist sicherer', 'Nichts zur Gefahr', 'Tagsüber ist riskanter', 'Beides gleich riskant'], a: 1, falle: 'Nachts ist sicherer', r: [0, 1, 1, 0, 0],
      ex: 'Ohne zu wissen, wie viele Menschen tagsüber und nachts überhaupt radeln, sagen die Prozentzahlen nichts über das Risiko pro Fahrt.' },
  ]);
})();

// ---- sml-mix.js ----
(function () {
  // Paket sml-mix (Paket D) – „Schluss mit lustig“, Stufen 90–45 %:
  // Sprache und Logik mit Witz – Teekesselchen, Ortsnamen-Drehs, Scherzfragen mit falscher
  // Voraussetzung, Alltags-Aha, kurze Wahrheit/Lüge-Kniffe mit zwei Personen.
  // Keine Rechtschreibung, keine Grammatik, keine Lehrbuch-Syllogismen, keine Namenswand.
  // `falle` = typische Falschantwort (bei Auswahl: Text der verlockenden Option).
  QUIZ_ADD([
    // ===== 90 % – Aufwärmer =====
    { id: 'smld-schweigen', fam: 'smld-bricht-beim-namen', cat: 'Sprache', type: 'choice',
      q: 'Was bricht man in genau dem Moment, in dem man es beim Namen nennt?',
      opts: ['Das Schweigen', 'Ein Versprechen', 'Einen Rekord', 'Ein Gesetz'], a: 0, falle: 'Ein Versprechen', r: [0, 1, 0, 0, 0],
      ex: 'Wer „Schweigen“ sagt, hat schon gesprochen – das Schweigen ist gebrochen. Versprechen, Rekorde und Gesetze bricht man nicht, indem man sie nennt.' },
    { id: 'smld-faden-verlieren', fam: 'smld-redewendung-naehen', cat: 'Sprache', type: 'choice',
      q: 'Welche Redewendung beschreibt – wörtlich genommen – ein Missgeschick beim Nähen?',
      opts: ['Den Faden verlieren', 'Über die Stränge schlagen', 'Auf dem Schlauch stehen', 'Aus der Reihe tanzen'], a: 0, falle: 'Über die Stränge schlagen', r: [0, 1, 0, 0, 0],
      ex: 'Beim Nähen braucht man Nadel und Faden – wer ihn verliert, hat ein Missgeschick. Die Stränge der anderen Wendung stammen von der Pferdekutsche.' },
    { id: 'smld-eauto-abgas', fam: 'smld-elektroauto-abgas', cat: 'Logik', type: 'choice',
      q: 'Ein reines Elektroauto wartet an der Ampel, der Wind weht von Osten. In welche Richtung zieht seine Abgaswolke?',
      opts: ['Es hat keine Abgase', 'Nach Westen', 'Nach Osten', 'Senkrecht nach oben'], a: 0, falle: 'Nach Westen', r: [0, 0, 1, 0, 0],
      ex: 'Ein reines Elektroauto verbrennt nichts und hat keinen Auspuff. Es gibt also keine Abgaswolke, die der Wind forttragen könnte.' },
    { id: 'smld-fahrerin-zu-fuss', fam: 'smld-fahrerin-geht-zu-fuss', cat: 'Logik', type: 'choice',
      q: 'Eine Lkw-Fahrerin ist in einer Einbahnstraße gegen die Fahrtrichtung unterwegs und verstößt dabei gegen keine Regel. Wie geht das?',
      opts: ['Sie geht zu Fuß', 'Sie fährt Schritttempo', 'Sie fährt nachts', 'Sie hupt dabei'], a: 0, falle: 'Sie fährt Schritttempo', r: [0, 1, 0, 0, 0],
      ex: 'Von einem Lkw ist keine Rede: Sie ist zu Fuß unterwegs. Fußgänger dürfen eine Einbahnstraße in beide Richtungen benutzen.' },
    { id: 'smld-eis-sonnenbrand', fam: 'smld-gemeinsame-ursache', cat: 'Logik', type: 'choice',
      q: 'In Wochen, in denen besonders viel Eis verkauft wird, gibt es auch besonders viele Sonnenbrände. Was erklärt das am besten?',
      opts: ['Sonniges Wetter', 'Reiner Zufall', 'Eis fördert Sonnenbrand', 'Sonnenbrand macht Appetit'], a: 0, falle: 'Reiner Zufall', r: [0, 1, 0, 0, 0],
      ex: 'Beides hat dieselbe Ursache: Sonne. Dann kaufen viele Eis, und viele holen sich einen Sonnenbrand – das eine verursacht nicht das andere.' },
    { id: 'smld-laufband', fam: 'smld-laufband-auf-der-stelle', cat: 'Logik', type: 'choice',
      q: 'Im Fitnessstudio joggst du eine Stunde lang mit 10 km/h auf dem Laufband. Wie weit bist du danach von deinem Startpunkt entfernt?',
      opts: ['Praktisch 0 m', '10 km', '5 km', '20 km'], a: 0, falle: '10 km', r: [0, 0, 1, 0, 0],
      ex: 'Das Band läuft unter dir weg, du selbst bleibst auf der Stelle. Gelaufen bist du 10 km – vom Startpunkt entfernt hast du dich praktisch gar nicht.' },
    { id: 'smld-nachtwaechter', fam: 'smld-nachtwaechter-albtraum', cat: 'Logik', type: 'choice',
      q: 'Ein Nachtwächter erzählt morgens dem Chef: „Heute Nacht hatte ich im Dienst einen heftigen Albtraum von einem Einbruch.“ Der Chef kündigt ihm sofort. Warum?',
      opts: ['Er hat im Dienst geschlafen', 'Er war selbst der Dieb', 'Es gab keinen Einbruch', 'Aus Aberglauben'], a: 0, falle: 'Er war selbst der Dieb', r: [0, 1, 0, 0, 0],
      ex: 'Einen Albtraum hat man nur im Schlaf. Wer als Nachtwächter im Dienst träumt, hat also geschlafen – statt Wache zu halten.' },

    // ===== 85 % =====
    { id: 'smld-schimmel', fam: 'smld-teekessel-schimmel', cat: 'Sprache', type: 'choice',
      q: 'Im Stall steht er meist weiß, auf altem Brot sitzt er grün oder grau. Wer ist er?',
      opts: ['Der Schimmel', 'Der Rappe', 'Der Fuchs', 'Der Esel'], a: 0, falle: 'Der Fuchs', r: [1, 0, 1, 0, 0],
      ex: 'Ein Schimmel ist ein weißes Pferd – und der Pilzbelag auf altem Brot. Ein Rappe (schwarz) oder ein Fuchs (rotbraun) hat auf Brot keine Bedeutung.' },
    { id: 'smld-wal-wahl', fam: 'smld-homophon-wahl-treffen', cat: 'Sprache', type: 'choice',
      q: 'Welches Meerestier klingt ausgesprochen genau wie das, was man trifft, wenn man sich entscheidet?',
      opts: ['Der Wal', 'Der Hai', 'Der Aal', 'Der Rochen'], a: 0, falle: 'Der Aal', r: [1, 0, 1, 0, 0],
      ex: '„Wal“ und „Wahl“ klingen gleich, und wer sich entscheidet, trifft eine Wahl. „Aal“ reimt sich nur darauf, klingt aber anders.' },
    { id: 'smld-mailand', fam: 'smld-stadt-mit-monat', cat: 'Sprache', type: 'choice',
      q: 'In welcher Großstadt ist dem Namen nach immer Frühling?',
      opts: ['Mailand', 'Madrid', 'Venedig', 'Lissabon'], a: 0, falle: 'Madrid', r: [1, 0, 1, 0, 0],
      ex: 'Mai-land: Der Mai ist ein Frühlingsmonat. In Madrid, Venedig und Lissabon steckt weder ein Monat noch eine Jahreszeit.' },
    { id: 'smld-augen', fam: 'smld-gemeinsamer-teil-auge', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort passt zu allen dreien: Kartoffel, Spielwürfel und Wirbelsturm?',
      opts: ['Auge', 'Ecke', 'Schale', 'Wurzel'], a: 0, falle: 'Ecke', r: [1, 0, 1, 0, 0],
      ex: 'Kartoffeln haben Augen (Keimstellen), Spielwürfel haben Augen (Punkte), und in der Mitte eines Wirbelsturms liegt das ruhige Auge des Sturms.' },
    { id: 'smld-zug-gang', fam: 'smld-im-zug-nach-vorn', cat: 'Logik', type: 'choice',
      q: 'Ein Zug fährt mit 100 km/h. Du stehst auf und gehst im Gang in Fahrtrichtung nach vorn. Wie schnell bewegst du dich, von draußen gesehen?',
      opts: ['Schneller als 100 km/h', 'Genau 100 km/h', 'Langsamer als 100 km/h', 'So schnell wie zu Fuß'], a: 0, falle: 'Genau 100 km/h', r: [1, 0, 1, 0, 0],
      ex: 'Zur Fahrtgeschwindigkeit des Zuges kommt dein eigenes Gehtempo in derselben Richtung dazu. Von außen gesehen bist du also schneller als 100 km/h.' },
    { id: 'smld-zuckerzusatz', fam: 'smld-ohne-zuckerzusatz', cat: 'Logik', type: 'choice',
      q: 'Auf einem Apfelsaft steht „ohne Zuckerzusatz“. Kann trotzdem Zucker darin sein?',
      opts: ['Ja', 'Nein', 'Nur Süßstoff'], a: 0, falle: 'Nein', r: [1, 0, 1, 0, 0],
      ex: 'Zugesetzt wurde kein Zucker – aber Äpfel bringen ihren eigenen Fruchtzucker mit, und der steckt auch im Saft.' },
    { id: 'smld-nie-im-ausland', fam: 'smld-ausland-ist-relativ', cat: 'Logik', type: 'choice',
      q: 'Ina sagt wahrheitsgemäß: „Ich war noch nie im Ausland.“ Trotzdem war sie schon oft in Wien. Wie passt das zusammen?',
      opts: ['Sie lebt in Österreich', 'Wien zählt nicht', 'Sie war nur kurz da', 'Sie fuhr mit dem Zug'], a: 0, falle: 'Sie war nur kurz da', r: [1, 0, 1, 0, 0],
      ex: 'Ausland ist immer Ausland aus Sicht des eigenen Landes. Wer in Österreich lebt, ist in Wien im Inland – so oft er auch hinfährt.' },

    // ===== 80 % =====
    { id: 'smld-stadt-tier', fam: 'smld-stadtname-tier-versteckt', cat: 'Sprache', type: 'choice',
      q: 'In drei dieser deutschen Städtenamen ist ein Tiername genau so buchstabiert versteckt. In welchem nicht?',
      opts: ['Berlin', 'Wolfsburg', 'Schweinfurt', 'Wesel'], a: 0, falle: 'Wesel', r: [1, 1, 0, 0, 0],
      ex: 'In Wolfsburg steckt der Wolf, in Schweinfurt das Schwein und in Wesel der Esel. Berlin hat zwar den Bären im Wappen, im Namen steckt aber kein Tier.' },
    { id: 'smld-mehrheit-40', fam: 'smld-meiste-stimmen-keine-mehrheit', cat: 'Logik', type: 'choice',
      q: 'Bei einer Bürgermeisterwahl bekommt Frau Berg 40 % der Stimmen, ihre zwei Gegner je 30 %. Hat die Mehrheit der Wähler sie gewählt?',
      opts: ['Nein', 'Ja', 'Kann man nicht sagen'], a: 0, falle: 'Ja', r: [1, 1, 0, 0, 0],
      ex: 'Sie hat die meisten Stimmen, aber 60 % der Wähler haben jemand anderen gewählt. Die Mehrheit der Wähler wäre mehr als die Hälfte.' },
    { id: 'smld-gurke-laengs', fam: 'smld-laengs-halbiert', cat: 'Logik', type: 'choice',
      q: 'Du schneidest eine 20 cm lange Gurke einmal der Länge nach durch. Wie lang ist jede der beiden Hälften?',
      opts: ['20 cm', '10 cm', '5 cm', '40 cm'], a: 0, falle: '10 cm', r: [0, 0, 2, 0, 0],
      ex: 'Ein Längsschnitt teilt die Gurke in zwei schmale Hälften. Jede ist so lang wie die ganze Gurke: 20 cm.' },
    { id: 'smld-doppelt-so-kalt', fam: 'smld-null-grad-verdoppeln', cat: 'Logik', type: 'choice',
      q: 'Heute hat es 0 °C. Der Nachbar sagt, morgen soll es „doppelt so kalt“ werden. Wie viel Grad Celsius wären das?',
      opts: ['Lässt sich nicht sagen', '0 °C', '−2 °C', '−10 °C'], a: 0, falle: '0 °C', r: [1, 1, 0, 0, 0],
      ex: 'Die Null der Celsius-Skala ist bloß der Gefrierpunkt von Wasser, kein „gar nicht kalt“. Doppelt so kalt hat da keinen Sinn – 2 × 0 wäre nicht kälter.' },

    // ===== 75 % =====
    { id: 'smld-wien-wein', fam: 'smld-hauptstadt-buchstabentausch', cat: 'Sprache', type: 'choice',
      q: 'Welche Hauptstadt wird zu einem Getränk, wenn man zwei nebeneinanderstehende Buchstaben vertauscht?',
      opts: ['Wien', 'Rom', 'Riga', 'Prag'], a: 0, falle: 'Rom', r: [0, 1, 1, 0, 0],
      ex: 'Tauscht man in WIEN das I und das E, entsteht WEIN. Aus Rom würde Rum nur, wenn man einen Buchstaben austauscht – nicht durch Vertauschen.' },
    { id: 'smld-hering-zelt', fam: 'smld-teekessel-hering', cat: 'Sprache', type: 'text',
      q: 'Er hält das Zelt am Boden fest und zieht in riesigen Schwärmen durchs Meer. Wie heißt er?',
      a: 'HERING', accept: ['HERINGE', 'DER HERING'], falle: 'PFLOCK', r: [1, 1, 0, 0, 0],
      ex: '„Hering“ heißt der Stift, mit dem man ein Zelt im Boden verankert – und der Fisch, der in großen Schwärmen durchs Meer zieht.' },
    { id: 'smld-absatz', fam: 'smld-teekessel-absatz', cat: 'Sprache', type: 'choice',
      q: 'Ein Wort bezeichnet einen Textabschnitt, einen Teil des Schuhs und im Handel die verkaufte Menge. Welches?',
      opts: ['Absatz', 'Umsatz', 'Einsatz', 'Vorsatz'], a: 0, falle: 'Umsatz', r: [0, 1, 1, 0, 0],
      ex: 'Textabsatz, Schuhabsatz und Warenabsatz – alle drei heißen Absatz. Umsatz meint nur den Erlös im Handel, Einsatz und Vorsatz passen gar nicht.' },
    { id: 'smld-abservieren', fam: 'smld-teekessel-abservieren', cat: 'Sprache', type: 'choice',
      q: 'Im Restaurant trägt man so das Geschirr ab, im Job verliert man so seinen Posten. Welches Wort passt zu beidem?',
      opts: ['abservieren', 'abräumen', 'abspeisen', 'auftischen'], a: 0, falle: 'abräumen', r: [0, 1, 1, 0, 0],
      ex: 'Der Kellner serviert ab, wenn er das Geschirr wegträgt. Wer im Job „abserviert“ wird, wird kaltgestellt oder entlassen.' },
    { id: 'smld-namensberufe', fam: 'smld-keiner-im-namensberuf', cat: 'Logik', type: 'choice',
      q: 'Herr Koch, Herr Maler und Herr Bäcker haben diese drei Berufe – jeder einen anderen, keiner den seines Namens. Herr Koch ist kein Maler. Was ist Herr Maler?',
      opts: ['Koch', 'Bäcker', 'Kann man nicht wissen'], a: 0, falle: 'Bäcker', r: [2, 0, 0, 1, 0],
      ex: 'Herr Koch ist weder Koch noch Maler, also Bäcker. Jeder Beruf kommt nur einmal vor, und Herr Maler ist kein Maler – er ist Koch.' },
    { id: 'smld-ich-luege-immer', fam: 'smld-ich-luege-immer', cat: 'Logik', type: 'choice',
      q: 'Jemand sagt: „Ich lüge immer.“ Kann dieser Satz wahr sein?',
      opts: ['Nein', 'Ja', 'Kann man nicht sagen'], a: 0, falle: 'Kann man nicht sagen', r: [0, 1, 1, 0, 0],
      ex: 'Wäre er wahr, hätte der Sprecher gerade die Wahrheit gesagt – dann lügt er nicht immer. Falsch kann der Satz sein: Er lügt eben nur manchmal.' },

    // ===== 60 % =====
    { id: 'smld-chefin-azubi', fam: 'smld-vorletzter-von-zweien', cat: 'Logik', type: 'choice',
      q: 'Nur die Chefin und ihr Azubi laufen um die Wette. Sie sagt stolz: „Ich wurde Zweite!“ Er sagt: „Ich war Vorletzter.“ Wer hat gewonnen?',
      opts: ['Der Azubi', 'Die Chefin', 'Beide gleichauf', 'Kann man nicht wissen'], a: 0, falle: 'Die Chefin', r: [1, 1, 1, 0, 0],
      ex: 'Bei nur zwei Läufern ist die Zweite zugleich die Letzte, und der Vorletzte ist der Erste. Der Azubi hat gewonnen – er sagt es nur bescheidener.' },
    { id: 'smld-mindestens-einer', fam: 'smld-mindestens-einer-von-zweien-luegt', cat: 'Logik', type: 'choice',
      q: 'Ina und Tom lügen jeweils immer oder sagen immer die Wahrheit. Ina sagt: „Mindestens einer von uns beiden lügt.“ Was stimmt?',
      opts: ['Ina ehrlich, Tom lügt', 'Beide lügen', 'Ina lügt, Tom ehrlich', 'Beide ehrlich'], a: 0, falle: 'Ina lügt, Tom ehrlich', r: [1, 1, 1, 0, 0],
      ex: 'Würde Ina lügen, würde mindestens jemand lügen – ihr Satz wäre wahr. Also ist Ina ehrlich, ihr Satz stimmt, und der Lügner kann nur Tom sein.' },
    { id: 'smld-wir-sind-verschieden', fam: 'smld-ehrlich-und-verschieden', cat: 'Logik', type: 'choice',
      q: 'Lea und Max lügen jeweils immer oder sagen immer die Wahrheit. Lea: „Max ist ehrlich.“ Max: „Genau einer von uns beiden lügt.“ Wer lügt?',
      opts: ['Beide', 'Nur Lea', 'Nur Max', 'Keiner'], a: 0, falle: 'Nur Lea', r: [1, 1, 1, 0, 0],
      ex: 'Wäre Max ehrlich, hätte Lea recht und wäre auch ehrlich – dann stimmte Max’ Satz nicht. Also lügt Max, damit auch Lea: Es lügen beide.' },

    // ===== 45 % =====
    { id: 'smld-zwei-muenzen-kopf', fam: 'smld-bedingte-chance-zwei-muenzen', cat: 'Logik', type: 'choice',
      q: 'Zwei faire Münzen (1 € und 2 €) fallen verdeckt. Auf die Frage „Zeigt mindestens eine Kopf?“ heißt es ehrlich „Ja“. Wie wahrscheinlich zeigen beide Kopf?',
      opts: ['1 von 3', '1 von 2', '1 von 4', '2 von 3'], a: 0, falle: '1 von 2', r: [1, 1, 2, 0, 0],
      ex: 'Vier gleich wahrscheinliche Fälle (KK, KZ, ZK, ZZ), denn 1 € und 2 € sind unterscheidbar. Nur ZZ fällt weg – von drei Fällen bleibt KK: 1 von 3.' },
    { id: 'smld-online-umfrage', fam: 'smld-stichprobe-schon-online', cat: 'Logik', type: 'choice',
      q: 'Eine reine Online-Umfrage ergibt: 98 % der Befragten sind täglich im Internet. Wie viel Prozent aller Erwachsenen im Land sind es demnach?',
      opts: ['Lässt sich nicht ableiten', 'Rund 98 %', 'Mehr als 98 %', 'Etwa die Hälfte'], a: 0, falle: 'Rund 98 %', r: [1, 1, 2, 0, 0],
      ex: 'Wer online befragt wird, ist ohnehin online – wer nie ins Internet geht, kommt gar nicht zu Wort. Auf alle Erwachsenen lässt sich die Zahl nicht übertragen.' },
    { id: 'smld-mittel-wirkung', fam: 'smld-vergleichsgruppe-gleich', cat: 'Logik', type: 'choice',
      q: 'Mit einem neuen Mittel sind 70 % der Erkälteten nach einer Woche gesund. Ohne das Mittel sind es ebenfalls 70 %. Welche Wirkung lässt sich daraus ablesen?',
      opts: ['Keine Wirkung erkennbar', 'Hilft bei 70 %', 'Hilft bei 30 %', 'Hilft bei allen'], a: 0, falle: 'Hilft bei 70 %', r: [1, 1, 2, 0, 0],
      ex: 'Die 70 % werden auch ohne Mittel gesund. Eine Wirkung würde erst ein Unterschied zur Gruppe ohne Mittel zeigen – und den gibt es hier nicht.' },
  ]);
})();

// ---- sml-zahlen.js ----
(function () {
  // Paket C für „Schluss mit lustig“ (docs/verify/show-bedarf.md, Abschnitt 5): Geld, Einheiten und Zahlen-Aha.
  // 24 Fragen: 19 Zahlen, 5 Zeit (Zeit als Rechengröße). Ziel-Stufen stehen als Abschnitts-Überschrift;
  // die echte Stufe ergibt sich erst aus der Kalibrierung. Jede Frage hat eine eigene fam (Präfix smlc-)
  // und eine `falle`. Keine Bilder. Alle Zahlen in `ex` sind per Skript nachgerechnet.
  QUIZ_ADD([
    // ===== Ziel 90 %: Aufwärmer mit Charme =====
    { id: 'smlc-kilo-muenzen', fam: 'smlc-gleiches-gewicht-anderer-wert', cat: 'Zahlen', type: 'choice',
      q: 'Was ist mehr wert: ein Kilo 1-Cent-Münzen oder ein Kilo 2-Euro-Münzen?',
      opts: ['Die 2-Euro-Münzen', 'Die 1-Cent-Münzen', 'Beides gleich viel'], a: 0, falle: 'Beides gleich viel', r: [0, 0, 1, 0, 0],
      ex: 'Gleich schwer heißt nicht gleich viel wert: 1 kg 2-€-Münzen (je 8,5 g) sind rund 118 Stück, etwa 235 €. 1 kg 1-Cent-Münzen (je 2,3 g) bringt nur rund 4,35 €.' },
    { id: 'smlc-brezel-angebot', fam: 'smlc-scheinangebot', cat: 'Zahlen', type: 'choice',
      q: 'Beim Bäcker hängt ein Schild: „Angebot: 3 Brezeln für nur 3,60 €!“ Eine einzelne Brezel kostet 1,20 €. Wie viel sparst du mit dem Angebot?',
      opts: ['Nichts', '60 Cent', '1 €'], a: 0, falle: '60 Cent', r: [0, 0, 1, 0, 0],
      ex: 'Drei einzelne Brezeln kosten 3 × 1,20 € = 3,60 € – genauso viel wie das „Angebot“. Du sparst nichts; nur das Schild klingt nach Schnäppchen.' },
    { id: 'smlc-hunderter-verwechselt', fam: 'smlc-schein-verwechselt-rueckgeld', cat: 'Zahlen', type: 'choice',
      q: 'Du zahlst 34 € mit einem 100-€-Schein. Die Kassiererin hält ihn für einen 50er und gibt dir 16 € zurück. Wie viel Rückgeld fehlt dir noch?',
      opts: ['50 €', '66 €', '34 €'], a: 0, falle: '66 €', r: [1, 0, 1, 0, 0],
      ex: 'Statt 66 € Rückgeld (100 € − 34 €) hast du nur 16 € bekommen – es fehlen 50 €. Schneller: Der Unterschied zwischen 100er und 50er beträgt 50 €.' },
    { id: 'smlc-literpreis-gleich', fam: 'smlc-groesser-nicht-billiger', cat: 'Zahlen', type: 'choice',
      q: 'Auf der Getränkekarte: Wasser 0,2 l für 2 €, Wasser 0,5 l für 5 €. Welches Glas ist pro Liter günstiger?',
      opts: ['Beide gleich teuer', 'Das 0,5-l-Glas', 'Das 0,2-l-Glas'], a: 0, falle: 'Das 0,5-l-Glas', r: [0, 0, 1, 0, 0],
      ex: 'Beide kosten 10 € pro Liter: 5 × 0,2 l kosten 5 × 2 € = 10 €, und 2 × 0,5 l kosten 2 × 5 € = 10 €. Das größere Glas ist hier nicht billiger.' },
    { id: 'smlc-prozent-gratis', fam: 'smlc-prozent-gratis-zugabe', cat: 'Zahlen', type: 'choice',
      q: 'Auf einer Packung Nudeln steht: „500 g + 20 % gratis“. Wie viele Gramm Nudeln sind drin?',
      opts: ['600 g', '520 g', '700 g'], a: 0, falle: '520 g', r: [0, 0, 1, 0, 0],
      ex: '20 % von 500 g sind 100 g. Zusammen mit den 500 g sind also 600 g drin. Die 520 g entstehen, wenn man die 20 einfach als Gramm liest.' },

    // ===== Ziel 85 %: leichter Alltagsdreh =====
    { id: 'smlc-versand-inklusive', fam: 'smlc-inklusive-zuzueglich', cat: 'Zahlen', type: 'choice',
      q: 'Shop A verkauft einen Rucksack für 20 € inklusive Versand, Shop B denselben für 17 € zuzüglich 4,90 € Versand. Wo zahlst du weniger?',
      opts: ['Bei Shop A', 'Bei Shop B', 'Bei beiden gleich viel'], a: 0, falle: 'Bei Shop B', r: [1, 0, 1, 0, 0],
      ex: 'Bei Shop B kommt der Versand noch dazu: 17 € + 4,90 € = 21,90 €. Shop A verlangt alles in allem 20 € – also 1,90 € weniger.' },
    { id: 'smlc-grundpreis-einheit', fam: 'smlc-grundpreis-andere-einheit', cat: 'Zahlen', type: 'choice',
      q: 'Am Regal: Kaffee A kostet 1,99 € pro 100 g, Kaffee B 17,90 € pro Kilo. Welcher Kaffee ist günstiger?',
      opts: ['Kaffee B', 'Kaffee A', 'Beide gleich teuer'], a: 0, falle: 'Kaffee A', r: [1, 0, 1, 0, 0],
      ex: 'Ein Kilo sind 10 × 100 g: Kaffee A kostet also 19,90 € pro Kilo – 2 € mehr als Kaffee B. Die kleine Zahl gehört zur kleinen Menge.' },
    { id: 'smlc-reisezeit-tuer-zu-tuer', fam: 'smlc-reisezeit-tuer-zu-tuer', cat: 'Zeit', type: 'choice',
      q: 'Zug: 4 Stunden von Tür zu Tür. Flug: 1 Stunde zum Flughafen, 1,5 Stunden Warten, 1 Stunde Flug und 1 Stunde in die Stadt. Womit bist du eher am Ziel?',
      opts: ['Mit dem Zug', 'Mit dem Flugzeug', 'Beides dauert gleich lang'], a: 0, falle: 'Mit dem Flugzeug', r: [1, 0, 1, 0, 0],
      ex: 'Beim Fliegen zählen Wege und Warten mit: 1 + 1,5 + 1 + 1 = 4,5 Stunden. Mit dem Zug bist du bei 4 Stunden eine halbe Stunde eher am Ziel.' },

    // ===== Ziel 80 %: clevere Alltags- und Rechnungsfallen =====
    { id: 'smlc-halbe-halbe', fam: 'smlc-rechnung-halbe-halbe', cat: 'Zahlen', type: 'choice',
      q: 'Ihr teilt die Rechnung halbe-halbe. Dein Essen kostete 12 €, das deiner Begleitung 18 €. Wie viel zahlst du mehr als für dein eigenes Essen?',
      opts: ['3 €', '6 €', '15 €'], a: 0, falle: '6 €', r: [1, 0, 1, 1, 0],
      ex: 'Zusammen sind es 30 €, halbe-halbe also 15 € für jeden. Das sind 3 € mehr als deine 12 € – die 6 € Unterschied teilt ihr euch ja.' },
    { id: 'smlc-lebenstage', fam: 'smlc-leben-in-tagen', cat: 'Zahlen', type: 'choice',
      q: 'Jemand wird genau 80 Jahre alt. Wie viele Tage hat er dann ungefähr gelebt?',
      opts: ['Rund 29.000', 'Rund 2.900', 'Rund 290.000', 'Rund 2,9 Millionen'], a: 0, falle: 'Rund 290.000', r: [1, 1, 0, 0, 0],
      ex: '80 × 365 = 29.200 Tage, dazu etwa 20 Schalttage: rund 29.220. Ein langes Leben hat also nur knapp 30.000 Tage.' },
    { id: 'smlc-kosten-pro-jahr', fam: 'smlc-kosten-pro-jahr', cat: 'Zahlen', type: 'choice',
      q: 'Wanderschuhe A kosten 120 € und halten 4 Jahre, Schuhe B kosten 40 € und halten 1 Jahr. Welche sind auf Dauer günstiger?',
      opts: ['Schuhe A', 'Schuhe B', 'Beide gleich teuer'], a: 0, falle: 'Schuhe B', r: [1, 1, 0, 0, 0],
      ex: 'Pro Jahr kosten Schuhe A 120 € : 4 = 30 €, Schuhe B dagegen 40 €. Der höhere Preis rechnet sich, weil Schuhe A viermal so lange halten.' },
    { id: 'smlc-zins-gegen-gebuehr', fam: 'smlc-zins-gegen-gebuehr', cat: 'Zahlen', type: 'choice',
      q: 'Auf deinem Konto liegen 1000 €. Es bringt 10 € Zinsen im Jahr und kostet 5 € Gebühr pro Monat. Wie viel Geld ist nach einem Jahr drauf?',
      opts: ['950 €', '1005 €', '1010 €', '940 €'], a: 0, falle: '1005 €', r: [1, 0, 1, 1, 0],
      ex: 'Die Gebühr fällt jeden Monat an: 12 × 5 € = 60 €. Dem stehen nur 10 € Zinsen gegenüber: 1000 € + 10 € − 60 € = 950 €.' },
    { id: 'smlc-fitness-vertrag', fam: 'smlc-laufzeit-zahlt-mit', cat: 'Zahlen', type: 'choice',
      q: 'Fitnessstudio: monatlich kündbar für 30 € im Monat oder 12-Monats-Vertrag für 20 € im Monat. Du willst nur 5 Monate trainieren. Was ist günstiger?',
      opts: ['Monatlich kündbar', 'Der 12-Monats-Vertrag', 'Beides gleich teuer'], a: 0, falle: 'Der 12-Monats-Vertrag', r: [1, 0, 1, 1, 0],
      ex: 'Den Vertrag zahlst du ganz: 12 × 20 € = 240 €. Monatlich kündbar kostet dich 5 × 30 € = 150 € – also 90 € weniger.' },

    // ===== Ziel 75 %: starke Intuitionsfalle ohne lange Rechnung =====
    { id: 'smlc-doppelt-halber-preis', fam: 'smlc-doppelte-menge-halber-preis', cat: 'Zahlen', type: 'choice',
      q: 'Ein Laden wirbt: „Doppelte Menge zum halben Preis!“ Was kostet dich ein Gramm jetzt im Vergleich zu vorher?',
      opts: ['Ein Viertel', 'Die Hälfte', 'Ein Drittel', 'Gleich viel'], a: 0, falle: 'Die Hälfte', r: [1, 1, 1, 0, 0],
      ex: 'Schon der halbe Preis allein macht jedes Gramm halb so teuer. Dafür gibt es jetzt auch noch doppelt so viel: die Hälfte der Hälfte, also ein Viertel.' },
    { id: 'smlc-gutschein-basis', fam: 'smlc-gutschein-rabatt-basis', cat: 'Zahlen', type: 'choice',
      q: 'Du kaufst für 40 € einen Gutschein im Wert von 50 €. Wie viel Prozent Rabatt bekommst du damit auf einen 50-€-Einkauf?',
      opts: ['20 %', '25 %', '10 %', '80 %'], a: 0, falle: '25 %', r: [1, 1, 1, 0, 0],
      ex: 'Du sparst 10 € auf Ware für 50 €: 10 von 50 sind 20 % Rabatt. Die 25 % beziehen sich auf deine 40 € – das ist der Bonus, kein Rabatt.' },
    { id: 'smlc-dreizehn-gehaelter', fam: 'smlc-dreizehntes-gehalt', cat: 'Zahlen', type: 'choice',
      q: 'Job A zahlt 3000 € im Monat, zwölfmal im Jahr. Job B zahlt 2800 € im Monat, aber dreizehnmal im Jahr. Welcher Job bringt im Jahr mehr?',
      opts: ['Job B', 'Job A', 'Beide gleich viel'], a: 0, falle: 'Job A', r: [1, 0, 1, 1, 0],
      ex: 'Job A: 12 × 3000 € = 36.000 €. Job B: 13 × 2800 € = 36.400 €. Das 13. Gehalt macht Job B um 400 € im Jahr besser.' },
    { id: 'smlc-rabatt-zwei-artikel', fam: 'smlc-prozent-nicht-addieren', cat: 'Zahlen', type: 'choice',
      q: 'Auf einen Pullover gibt es 25 % Rabatt und auf einen Schal ebenfalls 25 % Rabatt. Wie viel Prozent sparst du insgesamt, wenn du beide kaufst?',
      opts: ['25 %', '50 %', '12,5 %', 'Hängt vom Preis ab'], a: 0, falle: '50 %', r: [0, 1, 2, 0, 0],
      ex: 'Prozente addieren sich hier nicht: Von jedem Euro der Gesamtsumme geht ein Viertel ab – egal, was Pullover und Schal einzeln kosten. Es bleiben genau 25 %.' },
    { id: 'smlc-kino-schulden', fam: 'smlc-schulden-mitbezahlt', cat: 'Zahlen', type: 'choice',
      q: 'Du leihst Tom 20 €. Im Kino zahlt Tom eure beiden Karten zu je 10 € (zusammen 20 €), jeder trägt seine eigene. Wie viel schuldet Tom dir danach noch?',
      opts: ['10 €', 'Nichts – ihr seid quitt', '20 €'], a: 0, falle: 'Nichts – ihr seid quitt', r: [1, 1, 2, 0, 0],
      ex: 'Von den 20 € waren 10 € für Toms eigene Karte – damit tilgt er keine Schulden. Für dich zahlte er nur 10 €, also schuldet er dir noch 10 €.' },
    { id: 'smlc-pace-kmh', fam: 'smlc-pace-gegen-kmh', cat: 'Zeit', type: 'choice',
      q: 'Läufer A schafft 12 km pro Stunde. Läuferin B braucht für jeden Kilometer 5 Minuten. Wer von beiden ist schneller?',
      opts: ['Beide gleich schnell', 'Läufer A', 'Läuferin B'], a: 0, falle: 'Läufer A', r: [1, 1, 1, 0, 0],
      ex: '12 km in 60 Minuten heißt: 60 : 12 = 5 Minuten pro Kilometer. Beide laufen also genau gleich schnell.' },

    // ===== Ziel 60 % =====
    { id: 'smlc-falschgeld', fam: 'smlc-falschgeld-verlust', cat: 'Zahlen', type: 'choice',
      q: 'Ein Kunde kauft eine Mütze für 10 € und zahlt mit einem falschen 50-€-Schein. Der Laden gibt ihm 40 € heraus. Was hat der Laden verloren?',
      opts: ['40 € und die Mütze', '50 € und die Mütze', '90 € und die Mütze', 'Nur die 40 €'], a: 0, falle: '50 € und die Mütze', r: [1, 1, 1, 0, 0],
      ex: 'Der falsche Schein ist nichts wert – ihn zu bekommen, war kein Gewinn. Weg ist nur, was der Kunde mitnahm: 40 € Wechselgeld und die Mütze.' },
    { id: 'smlc-akku-halb-so-schnell', fam: 'smlc-halb-so-schnell-doppelt-so-lang', cat: 'Zeit', type: 'number',
      q: 'Ein Handy-Akku lädt in 30 Minuten von 0 auf 50 %. Danach lädt er nur noch halb so schnell. Wie viele Minuten dauert es insgesamt bis 100 %?',
      a: 90, falle: 60, r: [1, 1, 1, 0, 0],
      ex: 'Die ersten 50 % dauern 30 Minuten. Halb so schnell heißt: Für die zweiten 50 % braucht er doppelt so lange, 60 Minuten. Zusammen 90 Minuten.' },

    // ===== Ziel 25 %: echtes Aha =====
    { id: 'smlc-fehlender-euro', fam: 'smlc-fehlender-euro', cat: 'Zahlen', type: 'choice',
      q: 'Drei Gäste zahlen je 10 € für eine 25-€-Rechnung. Der Kellner behält 2 € und gibt jedem 1 € zurück. Also 3 × 9 € + 2 € = 29 €. Wo ist der 30. Euro?',
      opts: ['Nirgends – falsch gerechnet', 'Beim Kellner', 'In der Kasse', 'Bei einem der Gäste'], a: 0, falle: 'Beim Kellner', r: [1, 3, 2, 0, 0],
      ex: 'Die 27 € der Gäste enthalten die 2 € des Kellners schon: 25 € Rechnung + 2 €. Richtig ist 27 € + 3 € zurück = 30 €. Es fehlt kein Euro.' },
    { id: 'smlc-halbe-zeit-strecke', fam: 'smlc-halbe-zeit-gegen-halbe-strecke', cat: 'Zeit', type: 'choice',
      q: 'Zugleich gestartet, gleiche Strecke: Anna fährt je die halbe Zeit 20 und 40 km/h, Ben je die halbe Strecke 20 und 40 km/h. Wer kommt zuerst an?',
      opts: ['Anna', 'Ben', 'Beide gleichzeitig'], a: 0, falle: 'Beide gleichzeitig', r: [2, 2, 2, 0, 0],
      ex: 'Anna schafft im Schnitt 30 km/h. Ben braucht für die langsame Hälfte doppelt so lange wie für die schnelle und kommt so nur auf knapp 27 km/h.' },
    { id: 'smlc-halbwertszeit', fam: 'smlc-halbieren-nicht-linear', cat: 'Zeit', type: 'choice',
      q: 'Angenommen, Koffein im Körper halbiert sich alle 5 Stunden. Du trinkst um 15 Uhr einen Kaffee. Wie viel von seinem Koffein ist um 1 Uhr nachts noch da?',
      opts: ['Ein Viertel', 'Gar nichts mehr', 'Die Hälfte', 'Ein Zehntel'], a: 0, falle: 'Gar nichts mehr', r: [2, 2, 2, 0, 0],
      ex: 'Von 15 bis 1 Uhr sind es 10 Stunden, also zweimal 5. Erst bleibt die Hälfte, dann die Hälfte davon: ein Viertel. Halbieren macht nie ganz leer.' },
  ]);
})();

// ---- sml-zeit.js ----
// Zeit – Paket B für „Schluss mit lustig“ (27 Fragen, Kategorie Zeit):
// Uhr, Kalender und Alltagszeit mit Dreh (Zielstufen 90, 85, 80, 75 und 55 %).
// Alle Kalender-, Uhrzeit-, Dauer- und Zeitzonenangaben per Code geprüft; jede Frage trägt eine `falle`.
(function () {
  const { clock } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  QUIZ_ADD([
    // ---------- Zielstufe 90 % (7 Fragen, Auswahl mit 4 Optionen) ----------
    { id: 'smlb-sommerzeit-sonntag', fam: 'smlb-sommerzeit-sonntag', cat: 'Zeit', type: 'choice',
      q: 'Bei der Umstellung auf Sommerzeit wird die Uhr in der Nacht zum Sonntag von 2 auf 3 Uhr vorgestellt. Wie viele Stunden hat dieser Sonntag?',
      opts: ['23 Stunden', '25 Stunden', '24 Stunden', '22 Stunden'], a: 0, falle: '25 Stunden', r: [0, 0, 1, 0, 0],
      ex: 'Die Stunde von 2 bis 3 Uhr fällt aus. „Vorstellen“ klingt nach mehr, macht diesen Sonntag aber eine Stunde kürzer: 23 Stunden.' },

    { id: 'smlb-morgen-woche', fam: 'smlb-morgen-woche', cat: 'Zeit', type: 'choice',
      q: 'Heute ist Donnerstag. Ein Freund schreibt: „Treffen wir uns morgen in einer Woche?“ Welchen Wochentag meint er?',
      opts: ['Freitag', 'Donnerstag', 'Samstag', 'Mittwoch'], a: 0, falle: 'Donnerstag', r: [1, 0, 0, 0, 0],
      ex: '„Morgen“ ist Freitag, und genau eine Woche nach Freitag ist wieder Freitag – also in acht Tagen.' },

    { id: 'smlb-mikrowelle-90', fam: 'smlb-mikrowelle-90', cat: 'Zeit', type: 'choice',
      q: 'Auf manchen Mikrowellen kannst du „0:90“ (90 Sekunden) oder „1:00“ (1 Minute) eintippen. Welche Einstellung läuft länger?',
      opts: ['0:90 (30 Sek. länger)', '1:00 (10 Sek. länger)', '1:00 (40 Sek. länger)', 'Beide gleich lang'], a: 0, falle: '1:00 (10 Sek. länger)', r: [0, 0, 1, 0, 0],
      ex: 'Eine Minute hat nur 60 Sekunden, nicht 100. Deshalb läuft „0:90“ mit 90 Sekunden eine halbe Minute länger als „1:00“ – auch wenn „1:00“ größer aussieht.' },

    { id: 'smlb-fensterloser-raum', fam: 'smlb-fensterloser-raum', cat: 'Zeit', type: 'choice',
      q: 'Im fensterlosen Raum gehen zwei Uhren richtig: eine 12-Stunden-Zeigeruhr (8 Uhr) und eine 24-Stunden-Digitaluhr (08:00). Welche verrät, ob es morgens ist?',
      opts: ['Nur die Digitaluhr', 'Keine der beiden', 'Beide Uhren', 'Nur die Zeigeruhr'], a: 0, falle: 'Keine der beiden', r: [0, 0, 1, 0, 0],
      ex: 'Die Zeigeruhr zeigt um 8 Uhr morgens und um 20 Uhr abends dasselbe Bild. Nur die 24-Stunden-Digitaluhr unterscheidet: Abends stünde dort 20:00 statt 08:00.' },

    { id: 'smlb-parkscheibe-zeit', fam: 'smlb-parkscheibe-zeit', cat: 'Zeit', type: 'choice',
      q: 'Eine Parkscheibe wird auf die nächste halbe Stunde vorgestellt, ab dort zählt die Parkzeit. Du parkst um 14:10 Uhr, erlaubt sind 2 Stunden. Bis wann genau?',
      opts: ['Bis 16:30 Uhr', 'Bis 16:10 Uhr', 'Bis 16:00 Uhr', 'Bis 16:20 Uhr'], a: 0, falle: 'Bis 16:10 Uhr', r: [1, 0, 0, 1, 0],
      ex: 'Nach 14:10 Uhr stellst du auf die nächste halbe Stunde vor: 14:30 Uhr. Zwei Stunden ab 14:30 Uhr reichen bis 16:30 Uhr.' },

    { id: 'smlb-silvester-sydney', fam: 'smlb-silvester-sydney', cat: 'Zeit', type: 'choice',
      q: 'In Sydney ist es im Dezember zehn Stunden später als in Berlin. In welcher der beiden Städte beginnt das neue Jahr zuerst?',
      opts: ['In Sydney', 'In Berlin', 'In beiden gleichzeitig', 'Wechselt jedes Jahr'], a: 0, falle: 'In Berlin', r: [0, 0, 1, 0, 0],
      ex: 'Wenn in Sydney um 0:00 Uhr das neue Jahr beginnt, ist es in Berlin erst 14:00 Uhr am 31. Dezember. „Später“ heißt: Die Uhr dort ist voraus.' },

    { id: 'smlb-schalttag-alter', fam: 'smlb-schalttag-alter', cat: 'Zeit', type: 'choice',
      q: 'Jonas wurde am 29. Februar 2000 geboren. Wie alt ist er am 1. März 2026 wirklich?',
      opts: ['26 Jahre', '6 Jahre', '7 Jahre', '25 Jahre'], a: 0, falle: '6 Jahre', r: [0, 0, 1, 0, 0],
      ex: 'Auch Schaltjahrkinder werden jedes Jahr ein Jahr älter: Von 2000 bis 2026 vergehen 26 Jahre. Nur der 29. Februar steht meist bloß alle vier Jahre im Kalender.' },

    // ---------- Zielstufe 85 % (7 Fragen, Auswahl) ----------
    { id: 'smlb-winterzeit-wanduhr', fam: 'smlb-winterzeit-wanduhr', cat: 'Zeit', type: 'choice',
      q: 'Nach der Zeitumstellung wurde diese Wanduhr noch nicht um eine Stunde zurückgestellt. Wie spät ist es wirklich?',
      svg: clock(9, 0),
      opts: ['8 Uhr', '10 Uhr', '9 Uhr', '7 Uhr'], a: 0, falle: '10 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Die Uhr zeigt 9 Uhr, müsste aber eine Stunde zurückgedreht sein – sie geht also eine Stunde vor. Wirklich ist es erst 8 Uhr.' },

    { id: 'smlb-silvester-countdown', fam: 'smlb-silvester-countdown', cat: 'Zeit', type: 'choice',
      q: 'An Silvester zählst du laut herunter: „10, 9, 8 … 1“ – jede Zahl genau eine Sekunde lang, Punkt 0:00 Uhr rufst du „Prost!“. Wann beginnst du mit „10“?',
      opts: ['23:59:50 Uhr', '23:59:51 Uhr', '23:59:49 Uhr', '23:59:00 Uhr'], a: 0, falle: '23:59:51 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Zehn Zahlen zu je einer Sekunde dauern genau zehn Sekunden. Zehn Sekunden vor 0:00:00 Uhr ist 23:59:50 Uhr – die „1“ läuft von 23:59:59 bis Mitternacht.' },

    { id: 'smlb-grenze-portugal', fam: 'smlb-grenze-portugal', cat: 'Zeit', type: 'choice',
      q: 'Auf dem Festland liegt Portugal eine Stunde hinter Spanien. Du fährst um 10:00 Uhr in Spanien los und bist nach 40 Minuten in Portugal. Wie spät ist es dort?',
      opts: ['9:40 Uhr', '10:40 Uhr', '11:40 Uhr', '9:20 Uhr'], a: 0, falle: '10:40 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Nach 40 Minuten ist es in Spanien 10:40 Uhr. In Portugal liegt die Uhr eine Stunde zurück, dort ist es also erst 9:40 Uhr – früher als bei der Abfahrt.' },

    { id: 'smlb-weihnachten-neujahr', fam: 'smlb-weihnachten-neujahr', cat: 'Zeit', type: 'choice',
      q: 'Der 1. Weihnachtstag (25. Dezember) fällt auf einen Mittwoch. Auf welchen Wochentag fällt der nächste 1. Januar?',
      opts: ['Mittwoch', 'Donnerstag', 'Dienstag', 'Freitag'], a: 0, falle: 'Donnerstag', r: [1, 0, 1, 0, 0],
      ex: 'Der Dezember hat 31 Tage. Vom 25. Dezember bis zum 1. Januar vergehen genau 7 Tage – Neujahr fällt also immer auf denselben Wochentag wie der 25. Dezember.' },

    { id: 'smlb-kuendigung-monatsende', fam: 'smlb-kuendigung-monatsende', cat: 'Zeit', type: 'choice',
      q: 'Ein Vertrag endet immer am Monatsletzten und muss mindestens einen vollen Monat vorher gekündigt werden. Du kündigst am 2. April. Wann endet er frühestens?',
      opts: ['Am 31. Mai', 'Am 30. April', 'Am 2. Mai', 'Am 30. Juni'], a: 0, falle: 'Am 30. April', r: [1, 0, 1, 0, 0],
      ex: 'Bis zum 30. April fehlt ein voller Monat, der 2. Mai ist kein Monatsletzter. Der erste Monatsletzte mindestens einen Monat später ist der 31. Mai.' },

    { id: 'smlb-pizzateig-36h', fam: 'smlb-pizzateig-36h', cat: 'Zeit', type: 'choice',
      q: 'Du legst am Freitag um 10:00 Uhr Pizzateig in den Kühlschrank – er soll genau 36 Stunden ruhen. Wann holst du ihn heraus?',
      opts: ['Samstag, 22:00 Uhr', 'Sonntag, 10:00 Uhr', 'Sonntag, 22:00 Uhr', 'Samstag, 16:00 Uhr'], a: 0, falle: 'Sonntag, 10:00 Uhr', r: [1, 0, 1, 0, 0],
      ex: 'Nach 24 Stunden ist es Samstag, 10:00 Uhr. Zwölf Stunden später ist es Samstag, 22:00 Uhr – anderthalb Tage ab morgens enden schon am nächsten Abend.' },

    { id: 'smlb-kuechenuhr-vor', fam: 'smlb-kuechenuhr-vor', cat: 'Zeit', type: 'choice',
      q: 'Deine Küchenuhr geht absichtlich 10 Minuten vor. Sie zeigt 7:55 Uhr, dein Bus fährt pünktlich um 8:00 Uhr. Wie viele Minuten bleiben dir wirklich?',
      opts: ['15 Minuten', '5 Minuten', 'Der Bus ist schon weg', '25 Minuten'], a: 0, falle: 'Der Bus ist schon weg', r: [1, 0, 1, 0, 0],
      ex: 'Eine vorgehende Uhr zeigt schon mehr an, als es wirklich ist: Bei 7:55 Uhr auf der Uhr ist es erst 7:45 Uhr. Bis 8:00 Uhr bleiben also 15 Minuten.' },

    // ---------- Zielstufe 80 % (5 Fragen, Auswahl) ----------
    { id: 'smlb-buero-new-york', fam: 'smlb-buero-new-york', cat: 'Zeit', type: 'choice',
      q: 'Im Januar ist es in New York 6 Stunden früher als in Berlin. Ein Büro dort öffnet um 9:00 Uhr Ortszeit. Ab wie viel Uhr Berliner Zeit erreichst du es?',
      opts: ['Ab 15:00 Uhr', 'Ab 3:00 Uhr', 'Ab 9:00 Uhr', 'Ab 14:00 Uhr'], a: 0, falle: 'Ab 3:00 Uhr', r: [0, 0, 2, 0, 0],
      ex: 'Im Januar ist Berlin 6 Stunden weiter als New York: Wenn es in New York 9:00 Uhr ist, zeigt die Uhr in Berlin bereits 15:00 Uhr.' },

    { id: 'smlb-uhr-rueckwaerts', fam: 'smlb-uhr-rueckwaerts', cat: 'Zeit', type: 'choice',
      q: 'Diese Uhr läuft normal schnell, aber rückwärts. Gerade zeigt sie diese Zeit. Welche Uhrzeit zeigt sie in zwei Stunden?',
      svg: clock(1, 0),
      opts: ['11 Uhr', '3 Uhr', '10 Uhr', '12 Uhr'], a: 0, falle: '3 Uhr', r: [1, 1, 0, 0, 0],
      ex: 'Sie zeigt gerade 1 Uhr. Zwei Stunden rückwärts geht es erst zur 12 und dann weiter zur 11 – in zwei Stunden zeigt sie also 11 Uhr.' },

    { id: 'smlb-erster-und-29', fam: 'smlb-erster-und-29', cat: 'Zeit', type: 'choice',
      q: 'Der 1. Mai fällt in einem Jahr auf einen Freitag. Auf welchen Wochentag fällt dann der 29. Mai desselben Jahres?',
      opts: ['Freitag', 'Samstag', 'Donnerstag', 'Sonntag'], a: 0, falle: 'Samstag', r: [0, 0, 2, 0, 0],
      ex: 'Genau vier Wochen sind 28 Tage. Vom 1. Mai plus 28 Tage landet man am 29. Mai – nicht am 28. Also ist der 29. Mai wieder ein Freitag.' },

    { id: 'smlb-sbahn-verspaetung', fam: 'smlb-sbahn-verspaetung', cat: 'Zeit', type: 'choice',
      q: 'Die S-Bahn fährt stündlich zur Minute 00, 20 und 40. Heute haben alle Züge genau 15 Minuten Verspätung. Du bist um 10:05 Uhr am Gleis. Wann kommt die nächste?',
      opts: ['10:15 Uhr', '10:35 Uhr', '10:20 Uhr', '10:25 Uhr'], a: 0, falle: '10:35 Uhr', r: [1, 1, 0, 0, 0],
      ex: 'Der 10:00-Uhr-Zug ist durch die 15 Minuten Verspätung noch gar nicht weg – er kommt erst um 10:15 Uhr. Du erwischst also genau diesen Zug.' },

    { id: 'smlb-februar-fuenf-montage', fam: 'februar-fuenf-freitage', cat: 'Zeit', type: 'choice',
      q: 'In einem Jahr hat der Februar genau fünf Montage. Was muss für dieses Jahr auf jeden Fall gelten?',
      opts: ['Es ist ein Schaltjahr', 'Der 1. Januar war Montag', 'Der Monat hat 30 Tage', 'Das ist unmöglich'], a: 0, falle: 'Das ist unmöglich', r: [1, 1, 0, 0, 0],
      ex: 'Ein normaler Februar mit 28 Tagen hat jeden Wochentag viermal. Nur im Schaltjahr kommt ein 29. Tag dazu – fällt er auf einen Montag, gibt es fünf Montage.' },

    // ---------- Zielstufe 75 % (6 Fragen, Auswahl) ----------
    { id: 'smlb-zwillinge-oktober', fam: 'smlb-zwillinge-oktober', cat: 'Zeit', type: 'choice',
      q: 'Im Oktober springt die Funkuhr um 3 auf 2 Uhr zurück. Anna kommt vor dem Sprung um 2:45 Uhr zur Welt, Zwilling Ben 30 Minuten später. Was zeigt die Uhr da?',
      opts: ['2:15 Uhr', '3:15 Uhr', '2:45 Uhr', '1:45 Uhr'], a: 0, falle: '3:15 Uhr', r: [0, 1, 1, 0, 0],
      ex: 'Nach 15 Minuten ist es 3:00 Uhr und die Uhr springt auf 2:00 Uhr zurück. Weitere 15 Minuten später zeigt sie 2:15 Uhr – früher als bei der älteren Schwester.' },

    { id: 'smlb-datum-folgejahr', fam: 'smlb-datum-folgejahr', cat: 'Zeit', type: 'choice',
      q: 'Kann der 1. Mai in zwei direkt aufeinanderfolgenden Jahren jemals auf denselben Wochentag fallen?',
      opts: ['Nein, niemals', 'Ja, im Schaltjahr', 'Ja, alle vier Jahre', 'Nur alle 28 Jahre'], a: 0, falle: 'Ja, im Schaltjahr', r: [0, 1, 1, 0, 0],
      ex: 'Von einem Jahr zum nächsten vergehen 365 oder 366 Tage – das sind 52 Wochen plus 1 oder 2 Tage. Der Wochentag rückt also immer um eins oder zwei weiter.' },

    { id: 'smlb-silvester-zweimal', fam: 'smlb-silvester-zweimal', cat: 'Zeit', type: 'choice',
      q: 'Los Angeles liegt im Januar 17 Stunden hinter Tokio. Abflug Tokio: 1. Januar, 02:00 Uhr nachts, 10 Stunden Flug. Welches Datum ist bei Landung in Los Angeles?',
      opts: ['31. Dezember', '1. Januar', '2. Januar', '30. Dezember'], a: 0, falle: '1. Januar', r: [2, 0, 0, 1, 0],
      ex: 'Bei der Landung ist es in Tokio 12:00 Uhr am 1. Januar. 17 Stunden zurück ergibt 19:00 Uhr am 31. Dezember – du kannst also zweimal Silvester feiern.' },

    { id: 'smlb-stammtisch-wochen', fam: 'smlb-stammtisch-wochen', cat: 'Zeit', type: 'choice',
      q: 'Ein Stammtisch trifft sich immer am ersten Donnerstag im Monat. Wie viele Wochen können zwischen zwei aufeinanderfolgenden Treffen liegen?',
      opts: ['4 oder 5 Wochen', 'Immer genau 4 Wochen', '3 oder 4 Wochen', '4, 5 oder 6 Wochen'], a: 0, falle: 'Immer genau 4 Wochen', r: [0, 1, 1, 0, 0],
      ex: 'Hat der Monat fünf Donnerstage – etwa am 1., 8., 15., 22. und 29. –, dauert es 5 Wochen bis zum nächsten ersten Donnerstag. Sonst sind es 4 Wochen.' },

    { id: 'smlb-sommerzeit-laenger', fam: 'smlb-sommerzeit-laenger', cat: 'Zeit', type: 'choice',
      q: 'Die Sommerzeit gilt vom letzten Sonntag im März bis zum letzten Sonntag im Oktober, sonst gilt Winterzeit. Was dauert im Jahr länger?',
      opts: ['Die Sommerzeit', 'Beide gleich lang', 'Die Winterzeit', 'Wechselt jedes Jahr'], a: 0, falle: 'Beide gleich lang', r: [0, 1, 1, 0, 0],
      ex: 'Von Ende März bis Ende Oktober sind es rund 7 Monate (210 oder 217 Tage). Die Winterzeit von Ende Oktober bis Ende März dauert nur rund 5 Monate.' },

    { id: 'smlb-zwei-monate-60', fam: 'smlb-zwei-monate-60', cat: 'Zeit', type: 'choice',
      q: 'In einem normalen Jahr ohne 29. Februar: Wie viele Paare direkt aufeinanderfolgender Monate haben zusammen genau 60 Tage?',
      opts: ['Gar keines', 'Zwei Paare', 'Vier Paare', 'Ein Paar'], a: 0, falle: 'Zwei Paare', r: [0, 1, 1, 0, 0],
      ex: 'Kein 30-Tage-Monat grenzt an einen zweiten (30+31=61; Juli+August=62; mit 28-Tage-Februar=59). Im normalen Jahr kommen zwei Nachbarmonate nie auf 60 Tage.' },

    // ---------- Zielstufe 55 % (2 Fragen, starke Falle) ----------
    { id: 'smlb-flug-hin-rueck', fam: 'smlb-flug-hin-rueck', cat: 'Zeit', type: 'number',
      q: 'Hinflug 9 bis 11 Uhr Ortszeit, Rückflug 9 bis 19 Uhr Ortszeit (je am selben Tag, ohne Sommer-/Winterzeitwechsel). Beide dauern gleich lang – wie viele Stunden?',
      a: 6, falle: 4, r: [1, 1, 1, 0, 0],
      ex: 'Die Zeitzone verkürzt den Hinflug auf dem Papier (2 Std.) so stark, wie sie den Rückflug verlängert (10 Std.). Das Mittel ist die echte Flugzeit: 6 Stunden.' },

    { id: 'smlb-fuenf-wochenenden-monat', fam: 'smlb-fuenf-wochenenden-monat', cat: 'Zeit', type: 'choice',
      q: 'Ein Monat hat fünf Samstage und fünf Sonntage – aber nur vier Freitage und vier Montage. Wie viele Tage hat dieser Monat?',
      opts: ['30 Tage', '31 Tage', '29 Tage', 'Das geht nicht'], a: 0, falle: '31 Tage', r: [0, 2, 1, 0, 0],
      ex: '28 Tage sind 4 Wochen; Extra-Tage folgen direkt aufeinander. Da Freitag und Montag nur viermal vorkommen, bleiben nur Samstag und Sonntag übrig: 28 + 2 = 30.' },
  ]);
})();

// ---- sprache.js ----
(function () {
  const { seq, eq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ===== leicht =====
    { id: 's-kiefer', fam: 'teekessel', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort bezeichnet sowohl einen Baum als auch einen Knochen?',
      opts: ['Kiefer', 'Eiche', 'Rippe', 'Birke'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Die Kiefer ist ein Nadelbaum – und der Kiefer ist der Knochen, in dem die Zähne sitzen.' },
    { id: 's-fisch', fam: 'leiter', cat: 'Sprache', type: 'text',
      q: 'Ändere genau einen Buchstaben, sodass aus <b>TISCH</b> ein Tier wird.',
      a: 'FISCH', r: [1, 1, 0, 0, 0], ex: 'T wird zu F: TISCH → FISCH.' },
    { id: 's-nebel', fam: 'umkehr', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort ergibt rückwärts gelesen ein anderes sinnvolles Wort?',
      opts: ['Nebel', 'Zebra', 'Kerze', 'Blume'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'NEBEL rückwärts ist LEBEN. ARBEZ, EZREK und EMULB sind keine Wörter.' },
    { id: 's-silben-tier', fam: 'silben', cat: 'Sprache', type: 'choice',
      q: 'Welcher Tiername hat die meisten Silben?',
      opts: ['Hund', 'Pferd', 'Katze', 'Krokodil'], a: 3, r: [1, 0, 0, 1, 0],
      ex: 'Kro-ko-dil hat drei Silben, Kat-ze zwei, Hund und Pferd je eine.' },
    { id: 's-silben-zahl', fam: 'silben', cat: 'Sprache', type: 'number',
      q: 'Wie viele Silben hat das Wort <b>Schokoladenkuchen</b>?',
      a: 6, r: [1, 0, 0, 1, 0], ex: 'Scho-ko-la-den-ku-chen: sechs Silben.' },
    { id: 's-eule', fam: 'wort-im-wort', cat: 'Sprache', type: 'text',
      q: 'Welches Tier steckt in allen drei Wörtern?' + seq(['BEULE', 'KEULE', 'HEULEN']),
      a: 'EULE', r: [1, 1, 0, 0, 0], ex: 'B-EULE, K-EULE, H-EULE-N: Überall steckt die EULE.' },
    { id: 's-ernte', fam: 'anfang-ende', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort beginnt und endet mit demselben Buchstaben?',
      opts: ['Nase', 'Rose', 'Ernte', 'Tomate'], a: 2, r: [1, 0, 0, 1, 0],
      ex: 'ERNTE beginnt und endet mit E. Die anderen enden zwar auf E, beginnen aber anders.' },
    { id: 's-baer', fam: 'umlaut', cat: 'Sprache', type: 'text',
      q: 'Setze zwei Pünktchen auf einen Buchstaben – aus <b>BAR</b> wird ein Tier.',
      a: 'BÄR', accept: ['BAER'], r: [1, 1, 0, 0, 0], ex: 'Aus dem A wird ein Ä: BAR → BÄR.' },
    { id: 's-balkon', fam: 'abc-sortieren', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort steht im Wörterbuch an erster Stelle?',
      opts: ['Ball', 'Balkon', 'Bank', 'Banane'], a: 1, r: [1, 0, 1, 1, 0],
      ex: 'BALK… kommt vor BALL…, weil K vor L steht. BAN… kommt erst danach. Kürzer heißt nicht früher.' },
    { id: 's-leid', fam: 'streichen', cat: 'Sprache', type: 'text',
      q: 'Streiche einen Buchstaben – aus <b>KLEID</b> wird ein Gefühl.',
      a: 'LEID', r: [1, 1, 0, 0, 0], ex: 'Ohne das K bleibt LEID übrig.' },
    { id: 's-hausgabel', fam: 'kompositum-falsch', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort ergibt mit „Haus“ davor <b>kein</b> gängiges Wort?',
      opts: ['Tür', 'Schuh', 'Aufgabe', 'Gabel'], a: 3, r: [1, 1, 0, 0, 0],
      ex: 'Haustür, Hausschuh und Hausaufgabe gibt es – eine „Hausgabel“ nicht.' },
    { id: 's-birne', fam: 'anagramm-obst', cat: 'Sprache', type: 'text',
      q: 'Welches Obst steckt in diesen Buchstaben?' + seq(['N', 'E', 'R', 'I', 'B']),
      a: 'BIRNE', r: [1, 1, 0, 1, 0], ex: 'N-E-R-I-B wird zu BIRNE.' },
    { id: 's-ente', fam: 'buchstaben-sprechen', cat: 'Sprache', type: 'text',
      q: 'Sprich diese beiden Buchstaben laut aus. Welches Tier hörst du?' + seq(['N', 'T']),
      a: 'ENTE', r: [1, 1, 0, 0, 0], ex: 'N heißt „En“, T heißt „Te“: En-Te – die ENTE.' },
    { id: 's-achterbahn', fam: 'zahl-rebus', cat: 'Sprache', type: 'text',
      q: 'Welches Wort ist gemeint?' + seq(['8ERBAHN']),
      a: 'ACHTERBAHN', r: [1, 1, 0, 0, 0], ex: 'Die 8 wird als ACHT gelesen: ACHT-ERBAHN = ACHTERBAHN.' },

    // ===== mittel =====
    { id: 's-igel', fam: 'versteckt-satz', cat: 'Sprache', type: 'text',
      q: 'Welches Tier versteckt sich – über die Wortgrenzen hinweg – in diesem Satz?<br><i>„Er kauft zwei gelbe Tulpen.“</i>',
      a: 'IGEL', r: [1, 2, 0, 1, 0], ex: 'zwe<b>I GEL</b>be: Über die Wortgrenze hinweg steht IGEL.' },
    { id: 's-golf', fam: 'leiter', cat: 'Sprache', type: 'text',
      q: 'Ändere in jedem Schritt genau einen Buchstaben, jedes Zwischenwort muss ein echtes Wort sein. Welches Wort steht in der Mitte?' + seq(['WOLF', '?', 'GOLD']),
      a: 'GOLF', r: [1, 1, 0, 1, 0], ex: 'WOLF → GOLF → GOLD. Der andere Weg über „WOLD“ ergibt kein Wort.' },
    { id: 's-hantel', fam: 'schuettel', cat: 'Sprache', type: 'text',
      q: 'Vertausche die Anfangsbuchstaben von <b>HUND</b> und <b>MANTEL</b>. Es entstehen ein Körperteil und ein Sportgerät. Welches Sportgerät?',
      a: 'HANTEL', r: [1, 1, 0, 1, 0], ex: 'HUND + MANTEL wird zu MUND + HANTEL.' },
    { id: 's-drei', fam: 'vor-nach-allen', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt vor alle vier?' + seq(['…ECK', '…SATZ', '…KLANG', '…RAD']),
      a: 'DREI', r: [1, 2, 1, 0, 0],
      ex: 'Dreieck, Dreisatz, Dreiklang, Dreirad. „Ein“ passt zu Einsatz, Einklang und Einrad – aber ein „Eineck“ gibt es nicht.' },
    { id: 's-schirm', fam: 'vor-nach-allen', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt hinter alle drei?' + seq(['REGEN…', 'SONNEN…', 'BILD…']),
      a: 'SCHIRM', r: [1, 2, 0, 0, 0], ex: 'Regenschirm, Sonnenschirm, Bildschirm.' },
    { id: 's-regal', fam: 'umkehr', cat: 'Sprache', type: 'text',
      q: 'Ein Möbelstück ergibt rückwärts gelesen einen Raum, in dem man Vorräte aufbewahrt. Welches Möbelstück?',
      a: 'REGAL', r: [1, 2, 0, 1, 0], ex: 'REGAL rückwärts gelesen ist LAGER.' },
    { id: 's-gips', fam: 'abc-reihenfolge', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Wort stehen die Buchstaben in alphabetischer Reihenfolge?',
      opts: ['Gips', 'Gans', 'Hose', 'Brot'], a: 0, r: [1, 1, 0, 2, 0],
      ex: 'G – I – P – S: jeder Buchstabe kommt im Alphabet nach dem vorigen. Bei Gans (G→A), Hose (S→E) und Brot (R→O) klappt das nicht.' },
    { id: 's-laeufer', fam: 'teekessel', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bezeichnet zugleich eine Schachfigur, einen langen schmalen Teppich und einen Sportler?',
      a: 'LÄUFER', accept: ['LAEUFER'], r: [1, 2, 0, 0, 1],
      ex: 'Der Läufer im Schach, der Läufer im Flur und der Läufer auf der Bahn.' },
    { id: 's-reittier', fam: 'palindrom-offen', cat: 'Sprache', type: 'text',
      q: 'Gesucht ist ein Wort mit 8 Buchstaben, das vorwärts und rückwärts gelesen gleich ist – man kann darauf reiten.',
      a: 'REITTIER', r: [1, 2, 0, 1, 0], ex: 'R-E-I-T-T-I-E-R liest sich in beide Richtungen gleich.' },
    { id: 's-mehrzahl', fam: 'mehrzahl', cat: 'Sprache', type: 'choice',
      q: 'Bilde von jedem Wort die Mehrzahl. Welches passt dann nicht zu den anderen?',
      opts: ['Maus', 'Laus', 'Haus', 'Gans'], a: 2, r: [1, 1, 1, 1, 0],
      ex: 'Mäuse, Läuse, Gänse – alle mit Umlaut und -e. Nur Haus wird zu Häuser (-er). Die Gans reimt sich zwar nicht, passt aber.' },
    { id: 's-arzt', fam: 'anagramm-beruf', cat: 'Sprache', type: 'text',
      q: 'Diese Buchstaben ergeben einen <b>Beruf</b>:' + seq(['Z', 'R', 'A', 'T']),
      a: 'ARZT', r: [1, 1, 1, 1, 0], ex: 'Z-R-A-T wird zu ARZT. „ZART“ liegt näher, ist aber kein Beruf.' },
    { id: 's-licht', fam: 'bruecke', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt in die Lücke – es bildet mit beiden Nachbarn ein Wort?' + seq(['KERZEN', '___', 'JAHR']),
      a: 'LICHT', r: [1, 2, 0, 0, 0], ex: 'Kerzenlicht und Lichtjahr.' },
    { id: 's-silbenraetsel', fam: 'silbenraetsel', cat: 'Sprache', type: 'text',
      q: 'Aus diesen Silben lassen sich drei Tiere bilden. Welche Silbe bleibt übrig?' + seq(['MEL', 'PIN', 'DO', 'BRA', 'KA', 'IN', 'ZE', 'GU']),
      a: 'DO', r: [2, 1, 0, 2, 0], ex: 'KA-MEL, ZE-BRA und PIN-GU-IN – übrig bleibt DO.' },
    { id: 's-stehgreif', fam: 'rechtschreibung', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort ist <b>falsch</b> geschrieben?',
      opts: ['Rhythmus', 'Stehgreif', 'Libelle', 'Reparatur'], a: 1, r: [1, 1, 2, 0, 0],
      ex: 'Richtig heißt es „aus dem Stegreif“ (vom Steigbügel), ohne h. Rhythmus, Libelle und Reparatur sind korrekt.' },
    { id: 's-finger', fam: 'initialen-finger', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['D', 'Z', 'M', 'R', '?']),
      a: 'K', r: [1, 3, 0, 0, 0], letters: true,
      ex: 'Die Finger einer Hand: Daumen, Zeigefinger, Mittelfinger, Ringfinger – und der kleine Finger.' },
    { id: 's-karten', fam: 'karten', cat: 'Sprache', type: 'text',
      q: 'Was kommt als Nächstes?' + seq(['7', '8', '9', '10', 'B', 'D', 'K', '?']),
      a: 'A', r: [1, 2, 1, 0, 0], letters: true,
      ex: 'Die Spielkarten der Reihe nach: … 10, Bube, Dame, König – und dann das Ass.' },
    { id: 's-und-zaehlen', fam: 'versteckt-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Wie oft steckt die Buchstabenfolge <b>UND</b> in diesem Satz?<br><i>„Eine Stunde stand der Hund gesund und munter am runden Brunnen.“</i>',
      a: 5, r: [1, 1, 1, 2, 0],
      ex: 'St<b>und</b>e, H<b>und</b>, ges<b>und</b>, <b>und</b>, r<b>und</b>en – fünfmal. „munter“ und „Brunnen“ sind nur Beinahe-Treffer.' },
    { id: 's-13-hinten', fam: 'alphabet-position', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe steht im Alphabet an 13. Stelle – <b>von hinten</b> gezählt?',
      a: 'N', r: [1, 1, 1, 2, 0], letters: true,
      ex: 'Z, Y, X, W, V, U, T, S, R, Q, P, O, N. Von vorn ist M der 13., von hinten N.' },
    { id: 's-zickzack', fam: 'alphabet-zickzack', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['A', 'Z', 'B', 'Y', 'C', 'X', 'D', '?']),
      a: 'W', r: [1, 1, 0, 1, 0], letters: true,
      ex: 'Abwechselnd von vorn und von hinten durchs Alphabet: A, Z, B, Y, C, X, D, W.' },
    { id: 's-kein-e', fam: 'selbstbezug', cat: 'Sprache', type: 'number',
      q: 'Wie viele Wörter in dieser Frage enthalten kein E?',
      a: 1, r: [1, 2, 1, 1, 0],
      ex: 'Wie, viele, Wörter, dieser, Frage, enthalten, kein, E – alle mit E. Nur „in“ hat keins.' },
    { id: 's-biene', fam: 'ei-ie', cat: 'Sprache', type: 'text',
      q: 'Tausche „ei“ gegen „ie“: Aus einem Körperteil in der Mehrzahl wird ein Insekt. Welches?',
      a: 'BIENE', r: [1, 2, 0, 1, 0], ex: 'BEINE → BIENE.' },

    // ===== schwer =====
    { id: 's-mali', fam: 'versteckt-satz', cat: 'Sprache', type: 'text',
      q: 'In diesem Satz versteckt sich – <b>rückwärts</b> gelesen und über Wortgrenzen hinweg – ein Land.<br><i>„Bei Lampenlicht liest Oma.“</i>',
      a: 'MALI', r: [2, 3, 0, 2, 0], ex: 'Be<b>I LAM</b>penlicht: I-L-A-M rückwärts gelesen ergibt MALI.' },
    { id: 's-tonleiter', fam: 'tonleiter', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes (in der in Deutschland üblichen Bezeichnung)?' + seq(['C', 'D', 'E', 'F', 'G', 'A', '?']),
      a: 'H', r: [1, 2, 2, 0, 1], letters: true,
      ex: 'Die deutsche Tonleiter: C, D, E, F, G, A, H. Wer im Alphabet weiterzählt, landet beim falschen B.' },
    { id: 's-caesar', fam: 'caesar', cat: 'Sprache', type: 'text',
      q: 'Welches Tier verbirgt sich hinter diesem Code?' + seq(['I', 'V', 'O', 'E']),
      a: 'HUND', r: [2, 3, 0, 2, 0],
      ex: 'Jeder Buchstabe ist um eins im Alphabet verschoben: I→H, V→U, O→N, E→D.' },
    { id: 's-sterne', fam: 'anagramm-gruppe', cat: 'Sprache', type: 'choice',
      q: 'Drei dieser Wörter bestehen aus genau denselben Buchstaben. Welches nicht?',
      opts: ['SIRENE', 'SERIEN', 'RIESEN', 'STERNE'], a: 3, r: [2, 1, 1, 2, 0],
      ex: 'SIRENE, SERIEN und RIESEN bestehen alle aus E, E, I, N, R, S. STERNE hat ein T statt des I.' },
    { id: 's-schienbein', fam: 'anagramm-lang', cat: 'Sprache', type: 'text',
      q: 'Welcher Körperteil steckt in diesen Buchstaben?' + seq(['I', 'N', 'E', 'B', 'C', 'H', 'S', 'N', 'I', 'E']),
      a: 'SCHIENBEIN', r: [2, 2, 0, 2, 0], ex: 'Die zehn Buchstaben ergeben SCHIENBEIN.' },
    { id: 's-acht', fam: 'vorbuchstabe', cat: 'Sprache', type: 'text',
      q: 'Welches Wort wird mit <b>N</b>, <b>M</b>, <b>W</b> oder <b>Y</b> davor jeweils zu einem neuen Wort?',
      a: 'ACHT', r: [2, 2, 1, 1, 0],
      ex: 'Nacht, Macht, Wacht, Yacht. „Ein“ passt zu Nein, Mein und Wein – aber nicht zu Y.' },
    { id: 's-dekade', fam: 'buchstaben-sprechen', cat: 'Sprache', type: 'text',
      q: 'Welcher Zeitraum ist hier gemeint?' + seq(['D', 'K', 'D']),
      a: 'DEKADE', r: [1, 4, 0, 1, 0],
      ex: 'Laut buchstabiert: De – Ka – De = DEKADE, ein Zeitraum von zehn Jahren.' },
    { id: 's-schifffahrt', fam: 'rechtschreibung', cat: 'Sprache', type: 'number',
      q: 'Schreibe <b>Schiff</b> und <b>Fahrt</b> zu einem Wort zusammen (heutige Rechtschreibung). Wie oft steht darin der Buchstabe F?',
      a: 3, r: [1, 1, 2, 0, 1],
      ex: 'Schifffahrt – seit der Rechtschreibreform bleiben alle drei F stehen.' },
    { id: 's-alphabet-fehlend', fam: 'alphabet-fehlend', cat: 'Sprache', type: 'number',
      q: 'Wie viele Buchstaben des Alphabets (A bis Z) kommen im Wort <b>ALPHABET</b> <b>nicht</b> vor?',
      a: 19, r: [2, 1, 2, 2, 0],
      ex: 'ALPHABET hat 8 Buchstaben, aber nur 7 verschiedene (A, L, P, H, B, E, T) – das A kommt doppelt vor. 26 − 7 = 19.' },
    { id: 's-zahn', fam: 'zahlwort-wandel', cat: 'Sprache', type: 'number',
      q: 'Schreibe eine Zahl von null bis zwölf als Wort und ändere genau einen Buchstaben – es entsteht ein Körperteil. Welche Zahl ist es?',
      a: 10, r: [2, 2, 0, 1, 0], ex: 'ZEHN → ZAHN (oder ZEHE). Bei keiner anderen Zahl klappt das.' },
    { id: 's-acht-eins', fam: 'abc-reihenfolge', cat: 'Sprache', type: 'number',
      q: 'Bei genau zwei Zahlwörtern von EINS bis ZWÖLF stehen die Buchstaben in alphabetischer Reihenfolge. Wie viel ergeben diese beiden Zahlen zusammen?',
      a: 9, r: [3, 1, 0, 2, 0], ex: 'A-C-H-T und E-I-N-S sind alphabetisch geordnet: 8 + 1 = 9.' },
    { id: 's-wochentage-rueck', fam: 'rueckwaerts-kette', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['G', 'A', 'T', 'N', 'O', 'M', 'G', 'A', 'T', 'S', 'N', 'E', 'I', 'D', '?']),
      a: 'H', r: [2, 3, 0, 2, 0], letters: true,
      ex: 'Die Wochentage rückwärts geschrieben: GATNOM (Montag), GATSNEID (Dienstag), dann HCOWTTIM (Mittwoch).' },
    { id: 's-ohne-vokale', fam: 'zahlwort-rechnen', cat: 'Sprache', type: 'number',
      q: 'Welches Ergebnis ist gemeint?' + eq(['ZWLF − NN + VR = ?']),
      a: 7, r: [2, 3, 0, 2, 0], ex: 'Die Vokale fehlen: ZWÖLF − NEUN + VIER = 12 − 9 + 4 = 7.' },
    { id: 's-wurst', fam: 'abc-folge-im-wort', cat: 'Sprache', type: 'choice',
      q: 'In welchem Wort stehen drei Buchstaben nebeneinander, die auch im Alphabet direkt aufeinanderfolgen?',
      opts: ['Wurst', 'Brot', 'Käse', 'Milch'], a: 0, r: [2, 2, 0, 2, 0],
      ex: 'Wu<b>RST</b>: R, S, T folgen im Alphabet direkt aufeinander.' },
    { id: 's-satz-woerter', fam: 'satz-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Wie viele Wörter hat dieser Satz?<br><i>„Dieser Satz hat genau fünf Wörter.“</i>',
      a: 6, r: [1, 1, 2, 1, 0], ex: 'Dieser – Satz – hat – genau – fünf – Wörter: sechs. Der Satz lügt.' },
    { id: 's-t-z', fam: 'alphabet-position', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe ist im Alphabet genauso weit von A entfernt wie T von Z?',
      a: 'G', r: [2, 1, 1, 2, 0], letters: true,
      ex: 'Von T bis Z sind es 6 Schritte (T→U→V→W→X→Y→Z). 6 Schritte nach A kommt G (A→B→C→D→E→F→G).' },
    { id: 's-frage-initialen', fam: 'selbstbezug', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['W', 'B', 'K', 'A', '?']),
      a: 'N', r: [1, 4, 1, 0, 0], letters: true,
      ex: 'Es sind die Anfangsbuchstaben der Frage selbst: <b>W</b>elcher <b>B</b>uchstabe <b>k</b>ommt <b>a</b>ls <b>N</b>ächstes?' },
    { id: 's-lachs', fam: 'anagramm-analogie', cat: 'Sprache', type: 'text',
      q: 'TORTE verhält sich zu OTTER wie SCHAL zu …?',
      a: 'LACHS', r: [2, 3, 0, 2, 0],
      ex: 'OTTER besteht aus den Buchstaben von TORTE – und LACHS aus den Buchstaben von SCHAL. Jeweils wird aus einem Ding ein Tier.' },
    { id: 's-hering', fam: 'wort-im-wort', cat: 'Sprache', type: 'text',
      q: 'Welcher Fisch steckt in dem Schmuckstück, das Verheiratete am Finger tragen?',
      a: 'HERING', r: [2, 2, 0, 1, 0], ex: 'Im E<b>HERING</b> steckt der HERING.' },
    { id: 's-staubecken', fam: 'segmentierung', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bezeichnet sowohl einen künstlichen See hinter einer Staumauer als auch schmutzige Zimmerecken?',
      a: 'STAUBECKEN', r: [2, 3, 0, 1, 0],
      ex: 'Stau-Becken oder Staub-Ecken – je nachdem, wo man das Wort trennt.' },
    { id: 's-achtzehn', fam: 'anagramm-zahl', cat: 'Sprache', type: 'number',
      q: 'Diese Buchstaben ergeben – richtig sortiert – ein Zahlwort. Welche Zahl ist es?' + seq(['H', 'Z', 'N', 'C', 'T', 'A', 'E', 'H']),
      a: 18, r: [2, 2, 0, 2, 0], ex: 'H-Z-N-C-T-A-E-H wird zu ACHTZEHN – also 18.' },

    // ===== sehr schwer =====
    { id: 's-buchstabennamen', fam: 'buchstabennamen', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['F', 'L', 'M', 'N', 'R', '?']),
      a: 'S', r: [2, 4, 1, 1, 0], letters: true,
      ex: 'Buchstaben, deren Name mit „E“ beginnt: Ef, El, Em, En, Er – und Es.' },
    { id: 's-drehung', fam: 'drehsymmetrie', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['H', 'I', 'N', 'O', 'S', 'X', '?']),
      a: 'Z', r: [2, 4, 2, 1, 0], letters: true,
      ex: 'Großbuchstaben, die auf dem Kopf stehend gleich aussehen: H, I, N, O, S, X – und Z. Das Y sieht kopfüber anders aus.' },
    { id: 's-zahlen-summe', fam: 'zahlwort-rechnen', cat: 'Sprache', type: 'number',
      q: 'Wie viel ergibt diese Rechnung?' + eq(['KLAVIER + HELFER + NACHT + LEINSAMEN = ?']),
      a: 24, r: [2, 4, 1, 2, 0],
      ex: 'In jedem Wort steckt eine Zahl: KLA<b>VIER</b>, H<b>ELF</b>ER, N<b>ACHT</b>, L<b>EINS</b>AMEN. 4 + 11 + 8 + 1 = 24.' },
    { id: 's-monate-zweiter', fam: 'monate-zweiter', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['A', 'E', 'Ä', 'P', 'A', 'U', 'U', 'U', 'E', '?']),
      a: 'K', r: [2, 4, 0, 2, 0], letters: true,
      ex: 'Jeweils der zweite Buchstabe der Monate: jAnuar, fEbruar, mÄrz, aPril, mAi, jUni, jUli, aUgust, sEptember, oKtober.' },
    { id: 's-primzahlen', fam: 'primzahlen', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['B', 'C', 'E', 'G', 'K', 'M', '?']),
      a: 'Q', r: [2, 3, 0, 2, 1], letters: true,
      ex: 'Die Stellen im Alphabet sind Primzahlen: 2, 3, 5, 7, 11, 13 – als Nächstes 17 = Q.' },
    { id: 's-tastatur', fam: 'tastatur-verrutscht', cat: 'Sprache', type: 'text',
      q: 'Beim Tippen lagen beide Hände eine Taste zu weit rechts. Heraus kam <b>LSZUR</b>. Welches Tier war gemeint?',
      a: 'KATZE', r: [2, 3, 0, 2, 1],
      ex: 'Auf der deutschen Tastatur liegt rechts neben K das L, neben A das S, neben T das Z, neben Z das U, neben E das R.' },
    { id: 's-zahlwort-ende', fam: 'zahlwort-buchstaben', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['S', 'I', 'I', 'R', 'F', 'S', 'N', 'T', '?']),
      a: 'N', r: [2, 4, 0, 2, 0], letters: true,
      ex: 'Jeweils der letzte Buchstabe der Zahlwörter: einS, zweI, dreI, vieR, fünF, sechS, siebeN, achT – und neuN.' },
    { id: 's-spiegel-uhu', fam: 'spiegelwort', cat: 'Sprache', type: 'text',
      q: 'Welches Tier sieht in Großbuchstaben geschrieben in Spiegelschrift genauso aus wie normal?',
      a: 'UHU', r: [2, 4, 0, 1, 0],
      ex: 'U und H sind links-rechts-symmetrisch, und UHU ist vorwärts wie rückwärts gleich – im Spiegel ändert sich nichts.' },
    { id: 's-loecher-folge', fam: 'loecher', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['A', 'B', 'D', 'O', 'P', 'Q', '?']),
      a: 'R', r: [1, 4, 1, 1, 0], letters: true,
      ex: 'Großbuchstaben mit einer geschlossenen Fläche („Loch“): A, B, D, O, P, Q – und R.' },
  ]);
})();

// ---- sprache2a.js ----
(function () {
  const { seq, eq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  const f1 = v => Math.round(v * 10) / 10;
  const tx = (x, y, t, size = 22) => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="700">${t}</text>`;

  // Buchstabengitter: Zeilen als Strings, Zellen 40 × 40
  function letterGrid(rows) {
    const c = 40, o = 10;
    let s = '';
    rows.forEach((row, r) => [...row].forEach((ch, k) => {
      s += `<rect class="cell" x="${o + k * c}" y="${o + r * c}" width="${c}" height="${c}"/>`;
      s += tx(o + k * c + c / 2, o + r * c + c / 2 + 8, ch, 24);
    }));
    const w = 2 * o + rows[0].length * c, h = 2 * o + rows.length * c;
    return svg(`0 0 ${w} ${h}`, s);
  }

  // Buchstabenkreis: Wort gegen den Uhrzeigersinn, Start bei startDeg (im Uhrzeigersinn ab oben gemessen)
  function letterCircle(word, startDeg) {
    const cx = 110, cy = 110, r = 78, n = word.length;
    let s = `<circle class="ln" cx="${cx}" cy="${cy}" r="100"/><circle class="ln" cx="${cx}" cy="${cy}" r="56"/>`;
    [...word].forEach((ch, k) => {
      const a = (startDeg - k * 360 / n) * Math.PI / 180;
      s += tx(cx + r * Math.sin(a), cy - r * Math.cos(a) + 8, ch, 24);
    });
    return svg('0 0 220 220', s);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 's2a-haut', fam: 's2a-buchstabe-einfuegen', cat: 'Sprache', type: 'text',
      q: 'Füge in <b>HUT</b> einen Buchstaben ein – es entsteht ein Körperteil. Welcher?',
      a: 'HAUT', r: [1, 1, 0, 0, 0],
      ex: 'Mit einem A zwischen H und U wird aus dem HUT die HAUT.' },
    { id: 's2a-traube-r', fam: 's2a-gleicher-buchstabe-weg', cat: 'Sprache', type: 'text',
      q: 'Streiche aus jedem Wort denselben Buchstaben – jedes Mal entsteht ein neues Wort. Welcher Buchstabe ist es?' + seq(['TRAUBE', 'GRAS', 'BRAND']),
      a: 'R', letters: true, r: [1, 1, 0, 0, 0],
      ex: 'Ohne R: TRAUBE → TAUBE, GRAS → GAS, BRAND → BAND.' },
    { id: 's2a-h-davor', fam: 'vorbuchstabe', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe macht aus allen vier ein Wort, wenn du ihn vorn anfügst?' + seq(['…ASE', '…OSE', '…ERZ', '…UND']),
      a: 'H', letters: true, r: [1, 1, 0, 0, 0],
      ex: 'Mit H davor entstehen HASE, HOSE, HERZ und HUND. Kein anderer Buchstabe passt vor alle vier.' },
    { id: 's2a-rede', fam: 's2a-teilwort-legen', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort kannst du nur mit Buchstaben aus <b>ERDBEERE</b> legen – jeden Buchstaben höchstens so oft, wie er dort vorkommt?',
      opts: ['REDE', 'BREI', 'BRETT', 'REDNER'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'REDE braucht R, D und zwei E – alles steckt in ERDBEERE. BREI bräuchte ein I, BRETT ein T, REDNER ein N.' },
    { id: 's2a-maus-esel', fam: 's2a-reissverschluss', cat: 'Sprache', type: 'text',
      q: 'Zwei Tiere wurden ineinandergeschoben – immer abwechselnd ein Buchstabe vom einen, einer vom anderen. Eines ist die MAUS. Welches ist das andere?' + seq(['M', 'E', 'A', 'S', 'U', 'E', 'S', 'L']),
      a: 'ESEL', r: [1, 1, 0, 1, 0],
      ex: 'Der 1., 3., 5. und 7. Buchstabe ergeben M-A-U-S, der 2., 4., 6. und 8. ergeben E-S-E-L.' },

    // ===== mittel =====
    { id: 's2a-alpaka-vokal', fam: 's2a-einziger-vokal', cat: 'Sprache', type: 'choice',
      q: 'In welchem Tiernamen kommt außer dem A kein anderer Vokal vor?',
      opts: ['KAKADU', 'ALPAKA', 'PAVIAN', 'ANAKONDA'], a: 1, r: [1, 1, 1, 1, 0],
      ex: 'In ALPAKA steht als Vokal nur das A (dreimal). KAKADU endet auf U, PAVIAN hat ein I und ANAKONDA ein O.' },
    { id: 's2a-punkte-fruehjahr', fam: 's2a-punkte-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Du schreibst das Wort <b>FRÜHJAHRSMÜDIGKEIT</b> in Kleinbuchstaben ab. Wie viele Punkte setzt du dabei?',
      a: 7, r: [1, 1, 1, 1, 0],
      ex: 'In „frühjahrsmüdigkeit“ bekommen die beiden ü je zwei Punkte, das j und die beiden i je einen: 2 + 2 + 1 + 1 + 1 = 7.' },
    { id: 's2a-kollegin', fam: 's2a-rueckwaerts-im-wort', cat: 'Sprache', type: 'text',
      q: 'Welches Tier steckt – rückwärts gelesen – im Wort <b>KOLLEGIN</b>?',
      a: 'IGEL', r: [1, 2, 0, 1, 0],
      ex: 'Rückwärts ergibt KOLLEGIN die Buchstaben N-<b>I-G-E-L</b>-L-O-K – darin steckt der IGEL.' },
    { id: 's2a-blumentopf', fam: 's2a-kein-buchstabe-doppelt', cat: 'Sprache', type: 'choice',
      q: 'In welchem Wort kommt kein einziger Buchstabe doppelt vor?',
      opts: ['BLUMENTOPF', 'KUCHENGABEL', 'WINTERSCHUH', 'DACHFENSTER'], a: 0, r: [1, 1, 1, 2, 0],
      ex: 'BLUMENTOPF hat zehn verschiedene Buchstaben. KUCHENGABEL und DACHFENSTER haben zwei E, WINTERSCHUH hat zwei H.' },
    { id: 's2a-otter-kette', fam: 'wortkette-endbuchstabe', cat: 'Sprache', type: 'text',
      q: 'Welches Wort fehlt in dieser Kette?' + seq(['BOOT', '?', 'ERBSE', 'SEGEL', 'ELCH']),
      a: 'OTTER', r: [2, 2, 0, 1, 0],
      ex: 'Jedes Wort beginnt mit den letzten zwei Buchstaben des vorigen: BO<b>OT</b> → <b>OT</b>T<b>ER</b> → <b>ER</b>B<b>SE</b> → <b>SE</b>G<b>EL</b> → <b>EL</b>CH.' },
    { id: 's2a-schalter', fam: 's2a-ueberlappung', cat: 'Sprache', type: 'text',
      q: 'Ein Halstuch für den Winter und das, was an jedem Geburtstag um eins steigt, werden verschmolzen: Das Ende des ersten Wortes ist zugleich der Anfang des zweiten. Heraus kommt etwas, womit man das Licht anknipst. Was?',
      a: 'SCHALTER', accept: ['LICHTSCHALTER'], r: [2, 2, 0, 1, 0],
      ex: 'SCH<b>AL</b> und <b>AL</b>TER teilen sich das AL – verschmolzen ergibt das SCHALTER.' },
    { id: 's2a-ananas-ana', fam: 'versteckt-zaehlen', cat: 'Sprache', type: 'number',
      q: 'An wie vielen Stellen im Wort <b>ANANAS</b> beginnt die Buchstabenfolge ANA?',
      a: 2, r: [1, 1, 1, 1, 0],
      ex: 'Beim 1. Buchstaben (<b>ANA</b>NAS) und beim 3. (AN<b>ANA</b>S) – die beiden ANA teilen sich das mittlere A.' },

    // ===== schwer =====
    { id: 's2a-fuchs-fehler', fam: 's2a-falscher-buchstabe', cat: 'Sprache', type: 'text',
      q: 'In jedem Tiernamen wurde genau ein Buchstabe durch einen falschen ersetzt. Die ursprünglichen Buchstaben an den fünf Fehlerstellen ergeben der Reihe nach ein weiteres Tier. Welches?' + seq(['AFKE', 'HOND', 'ELSH', 'HUKN', 'AMTEL']),
      a: 'FUCHS', r: [2, 1, 1, 2, 0],
      ex: 'Gemeint sind AFFE, HUND, ELCH, HUHN und AMSEL. Richtig eingesetzt an den fünf Fehlerstellen ergeben F, U, C, H und S der Reihe nach FUCHS.' },
    { id: 's2a-zebra-raetsel', fam: 's2a-buchstabenraetsel', cat: 'Sprache', type: 'text',
      q: 'Jede Zeile liefert einen Buchstaben: Er steckt im ersten Wort, aber nicht im zweiten. Welches Tier ergeben die fünf Buchstaben?' + eq(['ZIEGE – GEIGE', 'HEFT – HAFT', 'BRAUT – TRAUM', 'ORT – TOT', 'LAGER – REGEL']),
      a: 'ZEBRA', r: [2, 1, 1, 2, 0],
      ex: 'Von ZIEGE fehlt in GEIGE nur das Z, von HEFT in HAFT nur das E, von BRAUT in TRAUM nur das B, von ORT in TOT nur das R und von LAGER in REGEL nur das A: Z-E-B-R-A.' },
    { id: 's2a-kuckuck-muster', fam: 's2a-buchstabenmuster', cat: 'Sprache', type: 'text',
      q: 'Gleiche Zahlen stehen für gleiche Buchstaben, verschiedene Zahlen für verschiedene Buchstaben. Welcher Vogel hat dieses Muster?' + seq([1, 2, 3, 1, 2, 3, 1]),
      a: 'KUCKUCK', r: [2, 2, 0, 2, 0],
      ex: 'K-U-C-K-U-C-K: K = 1, U = 2, C = 3. Zweimal KUC und zum Schluss noch ein K.' },
    { id: 's2a-salamander-kreis', fam: 's2a-buchstabenkreis', cat: 'Sprache', type: 'text',
      q: 'In diesem Kreis steckt ein Tier, das aus allen zehn Buchstaben besteht. Anfang und Leserichtung musst du selbst finden. Welches Tier ist es?',
      svg: letterCircle('SALAMANDER', 108),
      a: 'SALAMANDER', r: [2, 1, 1, 2, 0],
      ex: 'Gegen den Uhrzeigersinn ab dem S gelesen: S-A-L-A-M-A-N-D-E-R. Das LAMA darin ist nur ein Teil davon.' },
    { id: 's2a-adlerchering', fam: 's2a-ueberlappung', cat: 'Sprache', type: 'text',
      q: 'In diesem Kunstwort wurden drei Tiere so zusammengeschoben, dass jedes mit dem Ende des vorigen beginnt: <b>ADLERCHERING</b>. Welches Tier steckt in der Mitte?',
      a: 'LERCHE', r: [2, 2, 1, 1, 0],
      ex: 'ADLER, LERCHE und HERING: ADLER und LERCHE teilen sich das LER, LERCHE und HERING das HE. Ohne die LERCHE bliebe das C zwischen ADLER und HERING übrig.' },
    { id: 's2a-pangramm-p', fam: 's2a-fast-pangramm', cat: 'Sprache', type: 'text',
      q: 'In diesem Satz kommt jeder Buchstabe des Alphabets vor – bis auf einen. Welcher fehlt? „Jakob zeigt Max auf der Fahrt quer durch Bayern viele schöne Wildgänse.“',
      a: 'P', letters: true, r: [3, 1, 1, 2, 0],
      ex: 'Sogar J, Q, X und Y kommen vor – nur ein P sucht man vergeblich.' },
    { id: 's2a-eis-gitter', fam: 's2a-buchstabengitter', cat: 'Sprache', type: 'number',
      q: 'Wie oft steht das Wort EIS in diesem Gitter? Es kann waagerecht, senkrecht oder schräg stehen – auch rückwärts.',
      svg: letterGrid(['TRISE', 'EASIE', 'SSSEA', 'IIKEK', 'ESEAI']),
      a: 6, r: [2, 1, 2, 2, 0],
      ex: 'Sechsmal: zweimal senkrecht von unten nach oben (4. Spalte ab dem E in Zeile 3, 1. Spalte ab dem E unten links), einmal waagerecht von rechts nach links (2. Zeile) und dreimal schräg – vom E oben rechts nach links unten, vom E unten links nach rechts oben und vom E unten in der Mitte nach links oben. Waagerecht von links nach rechts oder senkrecht von oben nach unten steht EIS kein einziges Mal.' },
    { id: 's2a-kaffeekanne', fam: 's2a-einzelbuchstaben', cat: 'Sprache', type: 'number',
      q: 'Wie viele Buchstaben kommen im Wort <b>KAFFEEKANNE</b> genau einmal vor?',
      a: 0, r: [2, 1, 2, 2, 0],
      ex: 'Keiner: K, A, F und N stehen je zweimal darin, das E sogar dreimal.' },
    { id: 's2a-pappe-folgen', fam: 's2a-umstellungen-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Wie viele verschiedene Buchstabenfolgen kannst du aus allen fünf Buchstaben von <b>PAPPE</b> legen – sinnvolle und sinnlose zusammengezählt, PAPPE selbst eingeschlossen?',
      a: 20, r: [2, 1, 2, 2, 1],
      ex: 'Entscheidend ist nur, wo A und E stehen: 5 Plätze für das A, danach 4 für das E – 5 × 4 = 20. Die drei P lassen sich untereinander nicht unterscheiden.' },

    // ===== sehr schwer =====
    { id: 's2a-hund-lachs', fam: 's2a-reissverschluss', cat: 'Sprache', type: 'text',
      q: 'In dieser Buchstabenreihe stecken zwei Tiere ineinandergeschoben – jeder Buchstabe gehört zu genau einem von beiden, und innerhalb jedes Tiers bleibt die Reihenfolge erhalten. Welches ist das längere Tier?' + seq(['H', 'U', 'N', 'L', 'D', 'A', 'C', 'H', 'S']),
      a: 'LACHS', r: [2, 2, 2, 2, 0],
      ex: 'HUND und LACHS wurden ineinandergeschoben: H-U-N-(L)-D-(A-C-H-S) – die Buchstaben in Klammern ergeben LACHS, die übrigen HUND. Der DACHS ist eine Falle: Dann blieben H, U, N, L übrig, und das ist kein Tier.' },
    { id: 's2a-lampe-ampel', fam: 's2a-tauschzuege', cat: 'Sprache', type: 'number',
      q: 'Bei einem Tauschzug vertauschst du zwei beliebige Buchstaben. Wie viele Tauschzüge brauchst du mindestens, um aus <b>LAMPE</b> das Wort <b>AMPEL</b> zu machen?',
      a: 4, r: [2, 2, 2, 2, 0],
      ex: 'Jeder Buchstabe rückt einen Platz nach vorn und das L ganz nach hinten – alle fünf bilden einen einzigen Ring, und so ein Fünferring lässt sich nur mit 4 Tauschzügen auflösen. Zum Beispiel das L nacheinander mit A, M, P und E tauschen: ALMPE, AMLPE, AMPLE, AMPEL.' },
    { id: 's2a-doppel-elster', fam: 's2a-doppelbuchstaben-wort', cat: 'Sprache', type: 'text',
      q: 'Diese sechs Wörter verraten nach einer einfachen Regel ein Tier. Welches?' + seq(['MEER', 'BALL', 'TASSE', 'MITTE', 'BEET', 'HERR']),
      a: 'ELSTER', r: [2, 3, 1, 2, 0],
      ex: 'Jedes Wort hat einen Doppelbuchstaben: M<b>EE</b>R, BA<b>LL</b>, TA<b>SS</b>E, MI<b>TT</b>E, B<b>EE</b>T, HE<b>RR</b>. E, L, S, T, E, R ergibt ELSTER.' },
    { id: 's2a-treppe-pinguin', fam: 's2a-treppenwort', cat: 'Sprache', type: 'text',
      q: 'In dieser Wortreihe versteckt sich nach einer einfachen Regel ein Tier. Welches?' + seq(['PAKET', 'KISTE', 'SONNE', 'BERG', 'RADAU', 'SAFARI', 'KAPITÄN']),
      a: 'PINGUIN', r: [3, 3, 1, 2, 0],
      ex: 'Wie auf einer Treppe: vom 1. Wort der 1. Buchstabe, vom 2. Wort der 2., … vom 7. Wort der 7. – P-I-N-G-U-I-N.' },
  ]);
})();

// ---- sprache2b.js ----
(function () {
  const { seq, eq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  const GOLD = '#ffc940';

  // Linke Hälften senkrecht-symmetrischer Großbuchstaben, je mit gestrichelter Spiegelachse.
  function halfLetters(word) {
    const W = 40, top = 25, bot = 85, h = 14;
    let s = '';
    [...word].forEach((c, i) => {
      const cx = 14 + W * i + W / 2, L = cx - h;
      s += `<line x1="${cx}" y1="12" x2="${cx}" y2="98" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4"/>`;
      let d = '';
      if (c === 'A') d = `M${L} ${bot} L${cx} ${top} M${(L + h * (bot - 65) / (bot - top)).toFixed(1)} 65 L${cx} 65`;
      if (c === 'U') d = `M${L} ${top} V71 A14 14 0 0 0 ${cx} ${bot}`;
      if (c === 'T') d = `M${L} ${top} H${cx} V${bot}`;
      if (c === 'O') d = `M${cx} ${top} A${h} 30 0 0 0 ${cx} ${bot}`;
      if (c === 'M') d = `M${L} ${bot} V${top} L${cx} 62`;
      s += `<path class="ln" d="${d}"/>`;
    });
    return svg('0 0 300 110', s);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 's2b-reim-hand', fam: 'reim-ausreisser', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort reimt sich <b>nicht</b> auf „Hand“?',
      opts: ['Hund', 'Sand', 'Wand', 'Land'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Sand, Wand und Land klingen hinten wie Hand. Hund hat ein U statt des A und reimt sich nicht.' },
    { id: 's2b-schwan', fam: 'reim-raetsel', cat: 'Sprache', type: 'text',
      q: 'Welches Tier mit langem Hals reimt sich auf „Zahn“?',
      a: 'SCHWAN', r: [1, 0, 0, 0, 0],
      ex: 'Schwan reimt sich auf Zahn und hat einen langen Hals. Der Hahn reimt sich zwar auch, hat aber keinen langen Hals.' },
    { id: 's2b-lkw', fam: 'abkuerzung-aufloesen', cat: 'Sprache', type: 'choice',
      q: 'Wofür steht die Abkürzung „Lkw“?',
      opts: ['Lastkraftwagen', 'Leichtkraftwagen', 'Langkraftwagen', 'Lastkarrenwagen'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Lkw heißt Lastkraftwagen – der Laster. Das Gegenstück ist der Pkw, der Personenkraftwagen.' },
    { id: 's2b-abc-mitte', fam: 'abc-mitte', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe steht im Alphabet genau in der Mitte zwischen A und I?',
      a: 'E', letters: true, r: [1, 0, 0, 1, 0],
      ex: 'A ist der 1., I der 9. Buchstabe. Genau in der Mitte liegt der 5. – das E, mit B, C, D davor und F, G, H danach.' },
    { id: 's2b-kopfstand-m', fam: 'kopfstand-buchstabe', cat: 'Sprache', type: 'choice',
      q: 'Welcher Großbuchstabe wird zu einem <b>anderen</b> Buchstaben, wenn man ihn auf den Kopf stellt?',
      opts: ['M', 'O', 'H', 'X'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Auf den Kopf gestellt wird aus dem M ein W. O, H und X sehen danach genauso aus wie vorher.' },
    { id: 's2b-x-kreuz', fam: 'buchstabe-beschreiben', cat: 'Sprache', type: 'choice',
      q: 'Welcher Großbuchstabe besteht aus genau zwei geraden Strichen, die sich in der Mitte kreuzen?',
      opts: ['X', 'T', 'V', 'L'], a: 0, r: [1, 0, 0, 0, 0],
      ex: 'Beim X kreuzen sich zwei schräge Striche in der Mitte. Bei T, V und L stoßen die beiden Striche nur aneinander.' },

    // ===== mittel =====
    { id: 's2b-salami', fam: 'erste-silben', cat: 'Sprache', type: 'text',
      q: 'Nimm von jedem Wort die erste Silbe und hänge sie aneinander. Welche Wurst entsteht?' + seq(['SALAT', 'LAMA', 'MINUTE']),
      a: 'SALAMI', r: [2, 1, 0, 1, 0],
      ex: 'SA-lat, LA-ma, MI-nu-te: SA + LA + MI ergibt SALAMI.' },
    { id: 's2b-fasan', fam: 'silbenkette', cat: 'Sprache', type: 'text',
      q: 'Jedes Wort beginnt mit der letzten Silbe des vorigen Wortes. Welcher Vogel fehlt?' + seq(['SOFA', '?', 'SANDALE']),
      a: 'FASAN', r: [2, 1, 0, 1, 0],
      ex: 'So-FA → FA-SAN → SAN-da-le. Der Fasan beginnt mit „Fa“ und endet mit „san“.' },
    { id: 's2b-kuh-h', fam: 'stummes-h', cat: 'Sprache', type: 'choice',
      q: 'In welchem Wort spricht man das H <b>nicht</b> aus?',
      opts: ['Kuh', 'Uhu', 'Ahorn', 'Hose'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'In „Kuh“ zeigt das H nur an, dass das U lang ist – hören kann man es nicht. In U-hu, A-horn und Hose spricht man das H.' },
    { id: 's2b-abc-zwischen', fam: 'abc-zwischen', cat: 'Sprache', type: 'number',
      q: 'Wie viele Buchstaben stehen im Alphabet <b>zwischen</b> K und P?',
      a: 4, r: [1, 1, 2, 1, 0],
      ex: 'Zwischen K und P stehen L, M, N und O – also 4. P steht zwar 5 Stellen nach K, zählt aber selbst nicht mit.' },
    { id: 's2b-chor', fam: 'ch-aussprache', cat: 'Sprache', type: 'choice',
      q: 'In welchem Wort spricht man das „ch“ wie ein K?',
      opts: ['Chor', 'Chef', 'Dach', 'Licht'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Chor spricht man „Kor“. Bei Chef klingt das ch wie „sch“, bei Dach und Licht wie ein gewöhnliches ch.' },
    { id: 's2b-mai', fam: 'abc-haelfte', cat: 'Sprache', type: 'text',
      q: 'Welcher Monat wird nur mit Buchstaben aus der ersten Hälfte des Alphabets (A bis M) geschrieben?',
      a: 'MAI', r: [2, 1, 1, 2, 0],
      ex: 'M, A und I liegen alle zwischen A und M. Jeder andere Monatsname enthält einen Buchstaben ab N – etwa JUNI das U und das N.' },
    { id: 's2b-reim-rechnen', fam: 'reim-rechnen', cat: 'Sprache', type: 'number',
      q: 'Ersetze jedes Wort durch die Zahl, auf die es sich reimt. Was kommt heraus?' + eq(['STIER + MACHT − SCHIEBEN = ?']),
      a: 5, r: [2, 1, 0, 2, 0],
      ex: 'Stier reimt sich auf vier, Macht auf acht und schieben auf sieben: 4 + 8 − 7 = 5.' },

    // ===== schwer =====
    { id: 's2b-schach', fam: 'laute-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Das Wort <b>SCHACH</b> hat sechs Buchstaben. Wie viele Laute hört man, wenn man es ausspricht?',
      a: 3, r: [1, 2, 2, 1, 1],
      ex: '„Sch“ ist ein einziger Laut, dann kommt das A, und „ch“ ist wieder nur ein Laut: Sch – a – ch, also 3 Laute.' },
    { id: 's2b-abc-kreis', fam: 'abc-kreis', cat: 'Sprache', type: 'text',
      q: 'Die 26 Buchstaben A bis Z stehen in gleichen Abständen auf einem Kreis. Welcher Buchstabe steht dem E genau gegenüber?',
      a: 'R', letters: true, r: [2, 1, 2, 1, 0],
      ex: 'Gegenüber heißt: einen halben Kreis, also 13 Stellen weiter. E ist der 5. Buchstabe, 5 + 13 = 18 – das ist das R.' },
    { id: 's2b-sos-kopfstand', fam: 'drehsymmetrie', cat: 'Sprache', type: 'choice',
      q: 'Welche dieser Buchstabenfolgen sieht in Großbuchstaben genauso aus, wenn man sie auf den Kopf stellt?',
      opts: ['SOS', 'OTTO', 'UHU', 'NUN'], a: 0, r: [2, 2, 2, 1, 0],
      ex: 'S und O sehen auf dem Kopf gleich aus, und SOS ist rückwärts wieder SOS. Bei OTTO, UHU und NUN stehen danach T oder U verkehrt herum.' },
    { id: 's2b-wochentag-kuerzel', fam: 'wochentag-kuerzel', cat: 'Sprache', type: 'text',
      q: 'Die Wochentage kürzt man so ab: Mo, Di, Mi, Do, Fr, Sa, So. Welcher Buchstabe kommt in diesen sieben Kürzeln am häufigsten vor?',
      a: 'O', letters: true, r: [2, 2, 2, 2, 0],
      ex: 'Das O steckt in Mo, Do und So – dreimal. M, D, S und I kommen nur je zweimal vor, F, R und A einmal.' },
    { id: 's2b-doppelt-symmetrisch', fam: 'doppelt-symmetrisch', cat: 'Sprache', type: 'number',
      q: 'Wie viele Großbuchstaben von A bis Z sind in einfacher Blockschrift sowohl an einer senkrechten als auch an einer waagerechten Linie spiegelsymmetrisch?',
      a: 4, r: [2, 2, 1, 2, 0],
      ex: 'Nur H, I, O und X bleiben gleich, egal ob man sie links-rechts oder oben-unten spiegelt. A, M oder T sind nur an einer senkrechten Linie symmetrisch, B, C oder E nur an einer waagerechten.' },
    { id: 's2b-automat', fam: 'halbe-buchstaben', cat: 'Sprache', type: 'text',
      q: 'Jeder Buchstabe ist an seiner gestrichelten Linie spiegelsymmetrisch – du siehst nur seine linke Hälfte. Welches Wort steht da?',
      svg: halfLetters('AUTOMAT'),
      a: 'AUTOMAT', r: [2, 2, 1, 1, 0],
      ex: 'Ergänzt man jede Hälfte durch ihr Spiegelbild, entstehen A, U, T, O, M, A, T – das Wort AUTOMAT.' },
    { id: 's2b-stadt-reime', fam: 'reim-vokallaenge', cat: 'Sprache', type: 'number',
      q: 'Wie viele dieser Wörter reimen sich auf „Stadt“?' + seq(['Staat', 'Blatt', 'Rat', 'matt', 'Draht', 'glatt', 'Saat', 'satt']),
      a: 4, r: [2, 2, 2, 2, 0],
      ex: 'Stadt spricht man mit kurzem A, wie „statt“. Darauf reimen sich Blatt, matt, glatt und satt; Staat, Rat, Draht und Saat haben ein langes A.' },

    // ===== sehr schwer =====
    { id: 's2b-striche-zaehlen', fam: 'striche-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Welche Zahl gehört an die Stelle des Fragezeichens?' + eq(['TAL = 7', 'ELF = 9', 'NETZ = ?']),
      a: 12, r: [2, 4, 1, 2, 0],
      ex: 'Gezählt werden die geraden Striche der Großbuchstaben: T 2 + A 3 + L 2 = 7, E 4 + L 2 + F 3 = 9, also N 3 + E 4 + T 2 + Z 3 = 12.' },
    { id: 's2b-zahlwort-silben', fam: 'zahlwort-silben', cat: 'Sprache', type: 'number',
      q: 'Wie viele Zahlen von 1 bis 99 haben ein Zahlwort mit genau drei Silben?',
      a: 0, r: [2, 2, 3, 2, 0],
      ex: 'Keine: Bis zwölf hat jedes Zahlwort eine Silbe (nur sie-ben zwei), 13 bis 19 und die Zehner haben zwei, Zahlen wie ein-und-zwan-zig vier und solche mit sieben vorne (sie-ben-und-zwan-zig) fünf.' },
    { id: 's2b-gerade-zahlwoerter', fam: 'straight-letters', cat: 'Sprache', type: 'number',
      q: 'Welches ist die größte Zahl von 1 bis 12, deren Zahlwort in Großbuchstaben nur aus geraden Strichen besteht?',
      a: 11, r: [1, 1, 2, 1, 0],
      ex: 'ZWÖLF scheitert am runden Ö. ELF besteht nur aus E, L und F – lauter gerade Striche. Also 11.' },
    { id: 's2b-alphabet-silben', fam: 'alphabet-silben', cat: 'Sprache', type: 'number',
      q: 'Du sagst das Alphabet von A bis Z laut auf. Wie viele Silben sprichst du dabei?',
      a: 28, r: [2, 2, 3, 2, 0],
      ex: 'Jeder Buchstabenname hat eine Silbe – nur das Y heißt Yp-si-lon und hat drei. Also 25 + 3 = 28.' },
  ]);
})();

// ---- sprache2c.js ----
(function () {
  const { seq, eq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ===== leicht =====
    { id: 's2c-schnell-rasch', fam: 's2c-kein-gegensatzpaar', cat: 'Sprache', type: 'choice',
      q: 'Welches Wortpaar besteht <b>nicht</b> aus zwei Gegenteilen?',
      opts: ['schnell – rasch', 'hell – dunkel', 'laut – leise', 'nass – trocken'], a: 0, r: [1, 1, 0, 0, 0],
      ex: '„Schnell“ und „rasch“ bedeuten dasselbe. Die anderen drei Paare sind Gegenteile.' },
    { id: 's2c-adjektiv', fam: 's2c-wortart-finden', cat: 'Sprache', type: 'choice',
      q: 'Welches dieser Wörter ist ein Adjektiv (Eigenschaftswort)?',
      opts: ['grün', 'Gras', 'wachsen', 'unter'], a: 0, r: [1, 0, 0, 0, 1],
      ex: '„grün“ sagt, wie etwas ist (das grüne Gras). „Gras“ ist ein Nomen, „wachsen“ ein Verb, „unter“ eine Präposition.' },
    { id: 's2c-tot', fam: 's2c-nicht-steigerbar', cat: 'Sprache', type: 'choice',
      q: 'Welches Adjektiv kann man eigentlich <b>nicht</b> steigern?',
      opts: ['tot', 'groß', 'schnell', 'warm'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Tot ist man oder nicht – „töter“ gibt es nicht. Groß, schnell und warm lassen sich steigern: größer, schneller, wärmer.' },
    { id: 's2c-maschine', fam: 'w-duden-end-ent', cat: 'Sprache', type: 'choice',
      q: 'Wie schreibt man das Wort für ein Gerät, das Arbeit übernimmt, nach Duden richtig?',
      opts: ['Maschine', 'Maschiene', 'Machine', 'Maschinne'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Richtig ist „Maschine“ – mit einfachem i, obwohl man es lang spricht. Das Wort kommt aus dem Französischen (machine) und behält dessen einfaches i, wie viele Fremdwörter, etwa Kino oder Musik.' },
    { id: 's2c-ebbe', fam: 's2c-gegenteil-meer', cat: 'Sprache', type: 'text',
      q: 'Was ist das Gegenteil von „Ebbe“?',
      a: 'FLUT', r: [1, 0, 0, 0, 0],
      ex: 'Ebbe und Flut: Bei Ebbe zieht sich das Meer zurück, bei Flut steigt es wieder.' },

    // ===== mittel =====
    { id: 's2c-seepferdchen', fam: 's2c-kompositum-pferd', cat: 'Sprache', type: 'choice',
      q: 'Welches dieser Wörter bezeichnet ein lebendes Tier?',
      opts: ['Seepferdchen', 'Schaukelpferd', 'Steckenpferd', 'Seitpferd'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Das Seepferdchen ist ein Fisch. Schaukelpferd und Steckenpferd sind Spielzeuge, das Seitpferd ist ein Turngerät.' },
    { id: 's2c-frau-genus', fam: 's2c-genus-natuerlich', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort hat einen anderen Artikel als die anderen drei?',
      opts: ['Frau', 'Mädchen', 'Fräulein', 'Kind'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Es heißt die Frau – aber das Mädchen, das Fräulein und das Kind.' },
    { id: 's2c-altes-brot', fam: 's2c-gegenteil-kontext', cat: 'Sprache', type: 'choice',
      q: 'Bei Menschen ist „jung“ das Gegenteil von „alt“. Was ist das Gegenteil von „alt“ bei Brot?',
      opts: ['frisch', 'jung', 'neu', 'warm'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Man spricht von altem und von frischem Brot. Das Gegenteil von „alt“ hängt davon ab, worum es geht.' },
    { id: 's2c-fussball-tausch', fam: 's2c-kompositum-tausch', cat: 'Sprache', type: 'choice',
      q: 'Aus „Taschengeld“ wird mit vertauschten Teilen „Geldtasche“ – wieder ein echtes Wort. Bei welchem Wort klappt dieser Tausch <b>nicht</b>?',
      opts: ['Fußball', 'Spielball', 'Blumentopf', 'Hausgarten'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Spielball → Ballspiel, Blumentopf → Topfblume, Hausgarten → Gartenhaus. Einen „Ballfuß“ gibt es nicht.' },
    { id: 's2c-hundekuchen', fam: 's2c-kompositum-bezug', cat: 'Sprache', type: 'choice',
      q: 'Im Apfelkuchen stecken Äpfel. In welchem Kuchen steckt das, was der erste Wortteil nennt, <b>nicht</b>?',
      opts: ['Hundekuchen', 'Zwiebelkuchen', 'Mohnkuchen', 'Nusskuchen'], a: 0, r: [1, 2, 1, 0, 0],
      ex: 'Ein Hundekuchen ist ein Gebäck <i>für</i> Hunde. Im Zwiebel-, Mohn- und Nusskuchen stecken dagegen Zwiebeln, Mohn und Nüsse.' },
    { id: 's2c-durst', fam: 'w-nur-mehrzahl', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort hat laut Duden <b>keine</b> Mehrzahl?',
      opts: ['Durst', 'Hund', 'Buch', 'Tag'], a: 0, r: [1, 1, 1, 0, 0],
      ex: '„Durst“ gibt es nur in der Einzahl. Die anderen haben eine Mehrzahl: Hunde, Bücher, Tage.' },
    { id: 's2c-nicht-unmoeglich', fam: 'doppelte-verneinung', cat: 'Sprache', type: 'choice',
      q: 'Im Wetterbericht heißt es: „Schnee ist morgen nicht unmöglich.“ Was bedeutet das?',
      opts: ['Schnee ist möglich', 'Schnee ist unmöglich', 'Es schneit sicher', 'Es schneit sicher nicht'], a: 0, r: [1, 1, 1, 0, 0],
      ex: '„Nicht“ und „un-“ heben sich auf: „nicht unmöglich“ heißt „möglich“. Es kann schneien, muss aber nicht.' },

    // ===== schwer =====
    { id: 's2c-gut-besser', fam: 's2c-steigerung-buchstaben', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Wort hat die erste Steigerungsform <b>keinen einzigen</b> Buchstaben mit der Grundform gemeinsam?',
      opts: ['gut', 'viel', 'hoch', 'nah'], a: 0, r: [2, 1, 2, 1, 1],
      ex: 'gut → besser: kein g, u oder t. viel → mehr teilt das e, hoch → höher das h, nah → näher das n und das h.' },
    { id: 's2c-verlernen', fam: 's2c-ver-gegenteil', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Verb macht die Vorsilbe „ver-“ aus dem Grundwort sein Gegenteil?',
      opts: ['verlernen', 'verlieben', 'verbessern', 'verstecken'], a: 0, r: [2, 2, 1, 0, 0],
      ex: 'Wer etwas verlernt, kann es nicht mehr – das Gegenteil von „lernen“. Verlieben, verbessern und verstecken drehen die Bedeutung nicht um.' },
    { id: 's2c-ss-zaehlen', fam: 's2c-ss-oder-sz', cat: 'Sprache', type: 'number',
      q: 'In jede Lücke gehört entweder ß oder ss. In wie viele Lücken gehört nach Duden ß?' + seq(['Fu_', 'Flu_', 'Gru_', 'Ku_', 'Nu_', 'Flei_', 'Sto_', 'Schlo_']),
      a: 4, r: [2, 1, 1, 2, 1],
      ex: 'Nach langem Vokal oder Doppellaut steht ß: Fuß, Gruß, Fleiß, Stoß. Nach kurzem Vokal steht ss: Fluss, Kuss, Nuss, Schloss.' },
    { id: 's2c-naechstgelegen', fam: 's2c-doppelt-gesteigert', cat: 'Sprache', type: 'choice',
      q: 'Welche Form ist nach Duden richtig?',
      opts: ['die nächstgelegene Apotheke', 'die nächstgelegenste Apotheke', 'die nächstgelegendste Apotheke', 'die am nächstgelegenste Apotheke'], a: 0, r: [2, 1, 2, 0, 1],
      ex: '„Nächst-“ ist schon der Superlativ von „nah“. Ein zusätzliches „-ste“ wäre doppelt gesteigert.' },
    { id: 's2c-vorgaenger', fam: 's2c-gegenteil-unsymmetrisch', cat: 'Sprache', type: 'text',
      q: 'Was ist das Gegenteil von „Vorgänger“?',
      a: 'NACHFOLGER', accept: ['NACHFOLGERIN'], r: [1, 1, 2, 0, 0],
      ex: 'Das Gegenteil ist der Nachfolger – einen „Nachgänger“ gibt es nicht.' },
    { id: 's2c-mittwoch', fam: 's2c-genus-ausnahme', cat: 'Sprache', type: 'text',
      q: 'Zusammengesetzte Nomen bekommen meist den Artikel ihres letzten Teils. Welcher Wochentag ist männlich, obwohl die beiden Wörter, aus denen er besteht, weiblich sind?',
      a: 'MITTWOCH', r: [2, 2, 1, 1, 0],
      ex: 'Der Mittwoch ist die Mitte der Woche: die Mitte + die Woche – trotzdem heißt es der Mittwoch, wie bei allen Wochentagen (der Montag, der Dienstag …), die sich nach „der Tag“ richten.' },
    { id: 's2c-laut', fam: 's2c-wortart-wechsel', cat: 'Sprache', type: 'text',
      q: 'Welches Wort ist je nach Satz ein Nomen, ein Adjektiv oder eine Präposition, die „gemäß“ bedeutet?',
      a: 'LAUT', r: [2, 2, 1, 1, 1],
      ex: 'Laut (gemäß) Wetterbericht wird der Sturm laut (Adjektiv) – und jeder Laut (Nomen) ist ein Geräusch.' },

    // ===== sehr schwer =====
    { id: 's2c-nicht-nicht-krank', fam: 's2c-quantor-verneinung', cat: 'Sprache', type: 'number',
      q: 'In einer Klasse sind 20 Kinder. Die Lehrerin sagt wahrheitsgemäß: „Nicht alle Kinder sind nicht krank.“ Wie viele Kinder sind mindestens krank?',
      a: 1, r: [2, 3, 3, 0, 0],
      ex: '„Nicht alle sind nicht krank“ heißt: Mindestens ein Kind ist krank. Dass alle 20 krank sind, folgt daraus nicht.' },
    { id: 's2c-gross-zaehlen', fam: 's2c-grossschreibung-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Hier ist alles kleingeschrieben. Wie viele Wörter muss man nach Duden großschreiben (der Satzanfang zählt mit)?<br>„gestern abend hat das kind beim laufen im grünen etwas schönes gefunden, das ihm am besten gefiel.“',
      a: 6, r: [2, 2, 2, 2, 1],
      ex: '„Gestern Abend hat das Kind beim Laufen im Grünen etwas Schönes gefunden, das ihm am besten gefiel.“ Groß: Gestern (Satzanfang), Abend, Kind, Laufen, Grünen, Schönes – „am besten“ bleibt klein.' },
    { id: 's2c-komma-zaehlen', fam: 's2c-komma-zaehlen', cat: 'Sprache', type: 'number',
      q: 'Wie viele Kommas fehlen in diesem Satz?<br>„Ich weiß dass Tim lieber Tee als Kaffee trinkt und dass er morgens joggt obwohl er es hasst.“',
      a: 2, r: [2, 2, 2, 2, 1],
      ex: '„Ich weiß, dass Tim lieber Tee als Kaffee trinkt und dass er morgens joggt, obwohl er es hasst.“ Vor „als Kaffee“ steht kein Komma (kein eigener Satz), vor „und dass“ auch nicht (zwei gleichrangige, mit „und“ verbundene Nebensätze).' },
    { id: 's2c-artikel-zaehlen', fam: 's2c-artikel-oder-pronomen', cat: 'Sprache', type: 'number',
      q: 'Wie viele der Wörter „das“, „den“ und „der“ sind in diesem Satz Artikel?<br>„Das Kind, das den Ball warf, sah den Hund, der den Ball fing.“',
      a: 4, r: [2, 2, 3, 1, 1],
      ex: 'Artikel sind: Das (Kind), den (Ball), den (Hund), den (Ball). Das „das“ nach „Kind,“ und das „der“ nach „Hund,“ sind Relativpronomen – sie leiten die Nebensätze ein.' },
    { id: 's2c-eher-bald', fam: 's2c-steigerung-grundform', cat: 'Sprache', type: 'text',
      q: '„Je eher, desto besser.“ Von welchem Wort ist „eher“ laut Duden die Steigerung?',
      a: 'BALD', r: [2, 3, 2, 0, 1],
      ex: 'Laut Duden wird „bald“ so gesteigert: bald – eher – am ehesten.' },
    { id: 's2c-faecher', fam: 's2c-mehrzahl-ist-ding', cat: 'Sprache', type: 'text',
      q: 'Die Mehrzahl welches anderen Nomens lautet genau wie das Wort für einen Gegenstand, mit dem man sich an heißen Tagen Luft zuwedelt?',
      a: 'FACH', r: [2, 3, 2, 0, 0],
      ex: 'Ein Fach – viele Fächer. Und der Fächer ist das Ding, mit dem man sich Luft zuwedelt.' },
  ]);
})();

// ---- wortspiel.js ----
(function () {
  const { seq, eq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ===== leicht / mittel =====
    { id: 'w-schloss', fam: 'w-teekessel-gebaeude', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort bezeichnet sowohl ein Gebäude, in dem Könige wohnen, als auch etwas, das an einer Tür sitzt?',
      opts: ['Schloss', 'Burg', 'Riegel', 'Palast'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Das Schloss ist der Königssitz – und das Türschloss, in das der Schlüssel kommt.' },
    { id: 'w-meer', fam: 'w-gleichklang', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort klingt ausgesprochen genauso wie „mehr“?',
      opts: ['Meer', 'Mehl', 'Moor', 'Herr'], a: 0, r: [1, 1, 0, 0, 0],
      ex: '„Meer“ und „mehr“ werden gleich ausgesprochen, aber verschieden geschrieben.' },
    { id: 'w-palme', fam: 'w-anagramm-drilling', cat: 'Sprache', type: 'text',
      q: 'Aus den Buchstaben von <b>LAMPE</b> kann man zwei andere Wörter legen: Eines regelt den Verkehr, das andere wächst am Strand. Welches wächst am Strand?',
      a: 'PALME', r: [1, 1, 0, 1, 0],
      ex: 'LAMPE, AMPEL und PALME bestehen aus genau denselben fünf Buchstaben.' },
    { id: 'w-leiter', fam: 'w-artikel-bedeutung', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort bedeutet mit „der“ davor etwas ganz anderes als mit „die“?',
      opts: ['Leiter', 'Gabel', 'Lampe', 'Tasche'], a: 0, r: [1, 2, 0, 0, 0],
      ex: 'Die Leiter stellt man an die Wand, der Leiter ist der Chef einer Abteilung.' },
    { id: 'w-auge-genus', fam: 'w-genus-falle', cat: 'Sprache', type: 'choice',
      q: 'Alle vier Wörter enden auf -e. Welches davon ist <b>nicht</b> weiblich?',
      opts: ['Rose', 'Tasche', 'Auge', 'Lampe'], a: 2, r: [1, 1, 1, 0, 0],
      ex: 'Es heißt die Rose, die Tasche, die Lampe – aber das Auge.' },
    { id: 'w-leute', fam: 'w-nur-mehrzahl', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort gibt es nur in der Mehrzahl?',
      opts: ['Leute', 'Menschen', 'Freunde', 'Gäste'], a: 0, r: [1, 1, 1, 0, 0],
      ex: 'Mensch, Freund und Gast haben eine Einzahl – „ein Leut“ gibt es nicht.' },
    { id: 'w-material', fam: 'w-fremdwort-mehrzahl', cat: 'Sprache', type: 'choice',
      q: 'Was ist die richtige Mehrzahl von „das Material“?',
      opts: ['Materials', 'Materialen', 'Materialien', 'Materiale'], a: 2, r: [1, 0, 1, 0, 1],
      ex: 'Laut Duden heißt es die Materialien.' },
    { id: 'w-seit', fam: 'w-seit-seid', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort gehört in die Lücke? „Wir warten schon ___ zwei Stunden.“',
      opts: ['seit', 'seid'], a: 0, r: [1, 0, 2, 0, 0], noShuffle: true,
      ex: '„seit“ mit t sagt, seit wann oder wie lange etwas schon dauert. „seid“ mit d kommt von „sein“ (ihr seid).' },
    { id: 'w-oman', fam: 'w-ausruf-land', cat: 'Sprache', type: 'text',
      q: 'Jemand ruft genervt: „Oh, Mann!“ Sprich es laut aus. Welches Land hörst du?',
      a: 'OMAN', r: [1, 2, 0, 0, 1],
      ex: '„Oh, Mann“ klingt fast genau wie „Oman“, ein Land auf der Arabischen Halbinsel.' },
    { id: 'w-tier-im-tier', fam: 'w-tier-im-tiernamen', cat: 'Sprache', type: 'choice',
      q: 'In drei dieser Tiernamen steckt ein anderes Tier. In welchem nicht?',
      opts: ['Ameise', 'Schwalbe', 'Truthahn', 'Zebra'], a: 3, r: [2, 1, 1, 1, 0],
      ex: 'A-MEISE, SCH-WAL-BE, TRUT-HAHN – nur im ZEBRA steckt kein weiteres Tier.' },
    { id: 'w-schmetterling', fam: 'w-ohne-vokale', cat: 'Sprache', type: 'text',
      q: 'Bei diesem Tier wurden alle Vokale gestrichen. Welches Tier ist es?' + seq(['S', 'C', 'H', 'M', 'T', 'T', 'R', 'L', 'N', 'G']),
      a: 'SCHMETTERLING', accept: ['SCHMETTERLINGE'], r: [1, 1, 0, 1, 0],
      ex: 'S-c-h-m-E-t-t-E-r-l-I-n-g: Mit E, E und I wird daraus SCHMETTERLING.' },
    { id: 'w-bank-plural', fam: 'w-zwei-mehrzahlen', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort hat zwei verschiedene Mehrzahlformen – je nachdem, was gemeint ist?',
      opts: ['Bank', 'Tisch', 'Stuhl', 'Schrank'], a: 0, r: [1, 2, 0, 0, 0],
      ex: 'Zum Sitzen sind es Bänke, beim Geld sind es Banken. Tische, Stühle und Schränke haben nur eine Mehrzahl.' },
    { id: 'w-nagel', fam: 'w-redewendung-woertlich', cat: 'Sprache', type: 'choice',
      q: 'Welche Redewendung beschreibt – wörtlich genommen – einen gelungenen Hammerschlag?',
      opts: ['Den Nagel auf den Kopf treffen', 'Ein Brett vor dem Kopf haben', 'Auf dem Holzweg sein', 'Holz vor der Hütte haben'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Wer den Nagel auf den Kopf trifft, hat wörtlich genau richtig gehämmert – im übertragenen Sinn genau das Richtige gesagt.' },
    { id: 'w-loewenzahn', fam: 'w-scharade', cat: 'Sprache', type: 'text',
      q: 'Das Erste brüllt, das Zweite beißt – das Ganze blüht gelb auf der Wiese. Was ist es?',
      a: 'LÖWENZAHN', r: [2, 1, 0, 0, 0],
      ex: 'Der Löwe brüllt, der Zahn beißt: zusammen ergibt das den Löwenzahn.' },
    { id: 'w-geier', fam: 'w-anfang-streichen', cat: 'Sprache', type: 'text',
      q: 'Streiche bei einem Greifvogel den ersten Buchstaben – übrig bleibt etwas, das viele zum Frühstück essen. Welcher Vogel ist es?',
      a: 'GEIER', r: [2, 1, 0, 1, 0],
      ex: 'GEIER ohne G ergibt EIER.' },

    // ===== schwer =====
    { id: 'w-q-kuh', fam: 'w-buchstabe-klingt', cat: 'Sprache', type: 'text', letters: true,
      q: 'Welcher Buchstabe des Alphabets klingt, wenn man ihn laut ausspricht, wie ein Tier?',
      a: 'Q', r: [1, 3, 1, 0, 0],
      ex: 'Das Q spricht man „Ku“ – genau wie die Kuh.' },
    { id: 'w-saite', fam: 'w-homophon-paar', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Paar klingen beide Wörter <b>genau</b> gleich?',
      opts: ['Wal – Wall', 'Saite – Seite', 'Hüte – Hütte', 'Bett – Beet'], a: 1, r: [2, 2, 2, 0, 0],
      ex: 'Saite und Seite spricht man identisch. Bei Wal/Wall, Hüte/Hütte und Bett/Beet ist der Vokal einmal lang und einmal kurz.' },
    { id: 'w-endgueltig', fam: 'w-duden-end-ent', cat: 'Sprache', type: 'choice',
      q: 'Welche Schreibweise ist richtig?',
      opts: ['entgültig', 'endgültig', 'entgültich', 'endgültich'], a: 1, r: [1, 1, 2, 0, 1],
      ex: 'Richtig ist endgültig – es kommt von „Ende“. Die Vorsilbe „ent-“ (wie in entdecken) passt hier nicht.' },
    { id: 'w-widerspruch', fam: 'w-wider-wieder', cat: 'Sprache', type: 'text',
      q: 'Ein Wort in diesem Satz ist falsch geschrieben. Schreibe es richtig: „Die Zeugen machten wiedersprüchliche Angaben.“',
      a: 'WIDERSPRÜCHLICHE', accept: ['WIDERSPRÜCHLICH'], r: [2, 1, 2, 0, 1],
      ex: '„wider“ (ohne e) heißt „gegen“ – es geht um Aussagen, die sich widersprechen, nicht um eine Wiederholung.' },
    { id: 'w-muttern', fam: 'w-zwei-mehrzahlen', cat: 'Sprache', type: 'text',
      q: 'Bilde die Mehrzahl von „Mutter“ – gemeint ist aber das Gegenstück zur Schraube.',
      a: 'MUTTERN', accept: ['SCHRAUBENMUTTERN'], r: [1, 2, 2, 0, 0],
      ex: 'Frauen mit Kindern sind in der Mehrzahl Mütter – das Gegenstück zur Schraube heißt in der Mehrzahl Muttern (ohne Umlaut).' },
    { id: 'w-band', fam: 'w-artikel-bedeutung', cat: 'Sprache', type: 'text',
      q: 'Mit „der“ ist es ein Buch einer Reihe, mit „die“ eine Musikgruppe, mit „das“ ein schmaler Stoffstreifen. Welches Wort ist es?',
      a: 'BAND', r: [2, 2, 1, 0, 0],
      ex: 'Der Band (Buch), die Band (Musikgruppe), das Band (Stoffstreifen).' },
    { id: 'w-bremse', fam: 'w-insekt-im-auto', cat: 'Sprache', type: 'text',
      q: 'Welches Insekt ist in jedes Auto eingebaut?',
      a: 'BREMSE', r: [2, 2, 1, 0, 0],
      ex: 'Die Bremse ist eine stechende Fliege – und das, womit man das Auto anhält.' },
    { id: 'w-fluegel', fam: 'w-teekessel-drei', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bezeichnet ein Musikinstrument, einen Teil eines Vogels und den Seitenteil eines großen Gebäudes?',
      a: 'FLÜGEL', r: [2, 2, 0, 1, 0],
      ex: 'Der Konzertflügel, der Vogelflügel und der Gebäudeflügel (z. B. Ostflügel eines Schlosses).' },
    { id: 'w-montage', fam: 'w-aussprache-wechsel', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bedeutet je nach Aussprache „mehrere bestimmte Wochentage“ oder „der Zusammenbau von etwas“?',
      a: 'MONTAGE', r: [2, 2, 1, 0, 0],
      ex: 'Mon-ta-ge sind die Wochentage, die Mon-ta-sche ist der Aufbau, etwa einer Küche.' },
    { id: 'w-gastanker', fam: 'w-kompositum-zweideutig', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort lässt sich an zwei verschiedenen Stellen in zwei sinnvolle Wörter trennen?',
      opts: ['Gastanker', 'Haustür', 'Regenschirm', 'Bahnhof'], a: 0, r: [2, 2, 1, 1, 0],
      ex: 'GAS-TANKER (ein Schiff) oder GAST-ANKER. Die anderen Wörter lassen nur eine Trennung zu.' },
    { id: 'w-rueckstand', fam: 'w-rebus-text', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort ist gemeint?' + seq(['D', 'N', 'A', 'T', 'S']),
      opts: ['Abstand', 'Rückstand', 'Bestand', 'Zustand'], a: 1, r: [2, 2, 1, 0, 0],
      ex: 'Dort steht STAND – rückwärts geschrieben. Also: Rückstand.' },
    { id: 'w-telestichon', fam: 'w-satz-buchstaben-versteck', cat: 'Sprache', type: 'text',
      q: 'Welches Tier versteckt sich in diesem Satz? „Heute kommen nicht alle.“',
      a: 'ENTE', r: [2, 4, 1, 0, 0],
      ex: 'Die <b>letzten</b> Buchstaben der vier Wörter ergeben E-N-T-E. Zusammenhängend und in den Anfangsbuchstaben steckt kein Tier.' },
    { id: 'w-unentwegt', fam: 'w-un-ohne-gegenstueck', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Wort ergibt sich ohne die Vorsilbe „un“ kein echtes Wort?',
      opts: ['unentwegt', 'unfreundlich', 'unklar', 'unsicher'], a: 0, r: [2, 2, 1, 0, 1],
      ex: 'Freundlich, klar und sicher gibt es – „entwegt“ gibt es nicht.' },
    { id: 'w-farbe-tausch', fam: 'w-ein-buchstabe-farbe', cat: 'Sprache', type: 'choice',
      q: 'Ändere in jedem Wort genau einen Buchstaben, sodass eine Farbe entsteht. Bei welchem Wort klappt das <b>nicht</b>?',
      opts: ['GELD', 'ROST', 'BRAUT', 'BROT'], a: 3, r: [2, 2, 2, 1, 0],
      ex: 'GELD → GELB, ROST → ROSA, BRAUT → BRAUN. Aus BROT wird ROT nur durch Streichen, nicht durch Ändern.' },
    { id: 'w-gotteshaus', fam: 'w-wortkette-kreis', cat: 'Sprache', type: 'text',
      q: 'Jedes Wort beginnt mit dem Ende des vorigen, und die Kette schließt sich wieder bei HAUSTÜR. Welches Wort fehlt?' + seq(['HAUSTÜR', 'TÜRSCHLOSS', 'SCHLOSSHERR', 'HERRGOTT', '?']),
      a: 'GOTTESHAUS', r: [2, 2, 1, 1, 0],
      ex: 'Das fehlende Wort muss mit GOTT beginnen und mit HAUS enden: Gotteshaus – danach geht es mit Haustür weiter.' },
    { id: 'w-abdecken', fam: 'w-wort-eigenes-gegenteil', cat: 'Sprache', type: 'text',
      q: 'Welches Verb bedeutet beim Gemüsebeet „etwas zudecken“ – beim Esstisch nach dem Essen aber genau das Gegenteil, nämlich „alles wegräumen“?',
      a: 'ABDECKEN', r: [2, 3, 1, 0, 1],
      ex: 'Man deckt ein Beet mit Folie ab (zudecken) – und man deckt den Tisch ab (Geschirr wegräumen, freimachen).' },
    { id: 'w-hai', fam: 'w-tier-rueckwaerts-laut', cat: 'Sprache', type: 'text',
      q: 'Welches Tier ergibt rückwärts gelesen das Geräusch, das ein Esel macht?',
      a: 'HAI', r: [2, 2, 1, 0, 0],
      ex: 'HAI rückwärts ist IAH.' },
    { id: 'w-gefangene', fam: 'w-grossschreibung-sinn', cat: 'Sprache', type: 'text',
      q: 'In „der gefangene floh“ ist alles kleingeschrieben. Welches Wort musst du großschreiben, damit ein Mensch entkommen ist?',
      a: 'GEFANGENE', r: [2, 2, 2, 0, 0],
      ex: '„Der Gefangene floh“ – ein Häftling ist entwischt. Schreibt man dagegen „Floh“ groß, ist ein gefangenes Insekt gemeint.' },
    { id: 'w-alle-vokale', fam: 'w-fuenf-vokale', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort enthält alle fünf Vokale A, E, I, O und U?',
      opts: ['Daumenkino', 'Bauernopfer', 'Zitronenkuchen', 'Geburtstagskind'], a: 0, r: [1, 1, 1, 2, 0],
      ex: 'DAUMENKINO hat A, U, E, I und O. Bauernopfer fehlt das I, Zitronenkuchen das A, Geburtstagskind das O.' },
    { id: 'w-satz-tier', fam: 'w-versteckt-ueber-grenzen', cat: 'Sprache', type: 'choice',
      q: 'In drei Sätzen versteckt sich – über Wortgrenzen hinweg – ein Tier. In welchem nicht?',
      opts: ['Am Abend spielt Ella mal Klavier.', 'Der Bäcker ehrt seine Kunden.', 'Ich traf Ruth und ihre Schwester.', 'Mein Onkel wohnt am Rand der Stadt.'], a: 3, r: [2, 2, 1, 1, 0],
      ex: 'Ella mal → LAMA, Bäcker ehrt → REH, Ruth und → HUND. Im Satz über den Onkel steckt kein Tier.' },
    { id: 'w-umfahren', fam: 'w-betonung', cat: 'Sprache', type: 'choice',
      q: 'Welches Wort kann je nach Betonung zwei gegensätzliche Dinge bedeuten?',
      opts: ['umfahren', 'abfahren', 'losfahren', 'mitfahren'], a: 0, r: [2, 3, 1, 0, 1],
      ex: 'UMfahren heißt umstoßen, umFAHREN heißt drumherum fahren, um es gerade nicht zu treffen.' },
    { id: 'w-darm', fam: 'w-koerperteil-davor', cat: 'Sprache', type: 'text',
      q: 'Setze vor einen Körperteil einen einzigen Buchstaben – und es entsteht ein anderer Körperteil. Welcher Körperteil entsteht?',
      a: 'DARM', r: [2, 2, 0, 1, 0],
      ex: 'Aus ARM wird mit einem D davor der DARM.' },
    { id: 'w-krapfen', fam: 'w-nachbarn-tauschen', cat: 'Sprache', type: 'text',
      q: 'Vertausche in einem Süßwasserfisch zwei nebeneinanderstehende Buchstaben – und es entsteht ein Gebäck. Welches Gebäck?',
      a: 'KRAPFEN', r: [2, 2, 1, 1, 0],
      ex: 'KARPFEN: A und R tauschen die Plätze – heraus kommt KRAPFEN.' },
    { id: 'w-aufheben', fam: 'w-verb-drei-bedeutungen', cat: 'Sprache', type: 'text',
      q: 'Welches Verb kann bedeuten: etwas vom Boden nehmen, etwas aufbewahren – und ein Verbot abschaffen?',
      a: 'AUFHEBEN', r: [2, 2, 1, 0, 1],
      ex: 'Man hebt einen Stift auf, man hebt Briefe auf, und man hebt ein Gesetz auf.' },
    { id: 'w-lid', fam: 'w-homophon-koerper', cat: 'Sprache', type: 'text',
      q: 'Welcher Körperteil klingt ausgesprochen genauso wie etwas, das man singt?',
      a: 'LID', accept: ['AUGENLID'], r: [2, 2, 2, 0, 0],
      ex: 'Das Lid (am Auge) klingt genau wie das Lied – geschrieben wird es ohne e.' },
    { id: 'w-doppeldecker', fam: 'w-rebus-text', cat: 'Sprache', type: 'text',
      q: 'Welches Wort ist gemeint?' + seq(['DECKER', 'DECKER']),
      a: 'DOPPELDECKER', accept: ['ZWEIDECKER'], r: [2, 3, 0, 0, 0],
      ex: 'Zweimal DECKER – also doppelt: ein Doppeldecker, wie der Bus oder das Flugzeug.' },

    // ===== sehr schwer =====
    { id: 'w-modern', fam: 'w-betonung', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bedeutet je nach Betonung „zeitgemäß“ oder „langsam verfaulen“?',
      a: 'MODERN', r: [2, 3, 1, 0, 1],
      ex: 'moDERN heißt zeitgemäß, MOdern heißt vermodern, also verrotten.' },
    { id: 'w-lehrer', fam: 'w-steigerung-klang', cat: 'Sprache', type: 'text',
      q: 'Welcher Beruf klingt ausgesprochen genauso wie die Steigerung von „leer“?',
      a: 'LEHRER', r: [2, 3, 1, 0, 0],
      ex: 'leer – leerer – am leersten. „Leerer“ klingt genau wie „Lehrer“.' },
    { id: 'w-schweinehund', fam: 'w-zwei-tiere-wort', cat: 'Sprache', type: 'text',
      q: 'Welches Wort setzt sich aus zwei Tieren zusammen und bezeichnet die Bequemlichkeit, die man überwinden muss, bevor man zum Sport geht?',
      a: 'SCHWEINEHUND', contains: ['SCHWEINEHUND'], r: [2, 2, 0, 0, 0],
      ex: 'Schwein + Hund: der „innere Schweinehund“.' },
    { id: 'w-ton', fam: 'w-bruecke-rueckwaerts', cat: 'Sprache', type: 'text',
      q: 'Gesucht ist ein Wort, das vor LEITER passt – und rückwärts gelesen vor AUSGANG.',
      a: 'TON', r: [3, 2, 1, 1, 0],
      ex: 'TONLEITER – und TON rückwärts ist NOT: NOTAUSGANG.' },
    { id: 'w-blumentopferde', fam: 'w-kompositum-zweideutig', cat: 'Sprache', type: 'text',
      q: 'Lies dieses Wort an einer anderen Stelle getrennt. Welche Tiere stecken darin?' + seq(['BLUMENTOPFERDE']),
      a: 'PFERDE', accept: ['PFERD'], r: [2, 2, 0, 0, 0],
      ex: 'Statt BLUMENTOPF-ERDE liest man BLUMENTO-PFERDE.' },
    { id: 'w-untiefe', fam: 'w-wort-eigenes-gegenteil', cat: 'Sprache', type: 'text',
      q: 'Welches Wort kann laut Duden sowohl eine besonders flache als auch eine besonders tiefe Stelle im Wasser bezeichnen?',
      a: 'UNTIEFE', accept: ['UNTIEFEN'], r: [2, 3, 2, 0, 1],
      ex: 'Untiefe heißt einerseits seichte Stelle, andererseits auch große Tiefe (das „un-“ verstärkt dann wie in „Unmenge“).' },
    { id: 'w-status', fam: 'w-fremdwort-mehrzahl', cat: 'Sprache', type: 'text',
      q: 'Was ist laut Duden die Mehrzahl von „der Status“?',
      a: 'STATUS', r: [1, 3, 3, 0, 1],
      ex: 'Die Mehrzahl lautet ebenfalls „die Status“ (mit lang gesprochenem u). „Stati“ und „Statusse“ sind falsch.' },
    { id: 'w-akrostichon', fam: 'w-satz-buchstaben-versteck', cat: 'Sprache', type: 'text',
      q: 'Welches Tier versteckt sich in diesem Satz? „Katrin aß täglich zwei Eier.“',
      a: 'KATZE', r: [2, 3, 2, 0, 0],
      ex: 'Die Anfangsbuchstaben der fünf Wörter ergeben K-A-T-Z-E. Zusammenhängend steckt kein Tier im Satz.' },
    { id: 'w-praktikum', fam: 'w-mehrzahl-kuerzer', cat: 'Sprache', type: 'choice',
      q: 'Bei welchem Wort hat die Mehrzahl <b>weniger</b> Buchstaben als die Einzahl?',
      opts: ['Praktikum', 'Thema', 'Firma', 'Datum'], a: 0, r: [2, 2, 1, 1, 1],
      ex: 'Praktikum → Praktika (ein Buchstabe weniger). Thema → Themen und Firma → Firmen werden länger, Datum → Daten bleibt gleich lang.' },
  ]);
})();

// ---- wortspiel2a.js ----
(function () {
  const { seq, eq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ===== leicht =====
    { id: 'w2a-kater', fam: 'w2a-teekessel-ichraetsel', cat: 'Sprache', type: 'text',
      q: 'Ich jage nachts Mäuse – und nach einer durchzechten Feier hat mancher Mensch am nächsten Morgen einen von mir. Was bin ich?',
      a: 'KATER', r: [1, 1, 0, 0, 0],
      ex: 'Der Kater ist die männliche Katze – und umgangssprachlich auch das Unwohlsein nach zu viel Alkohol.' },
    { id: 'w2a-schuh', fam: 'w2a-kreuzbruecke', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt hinter alle drei Wörter der ersten Reihe und vor alle drei Wörter der zweiten Reihe?' + seq(['HAND…', 'TURN…', 'HAUS…']) + seq(['…LÖFFEL', '…KARTON', '…GRÖSSE']),
      a: 'SCHUH', r: [1, 1, 0, 0, 0],
      ex: 'Handschuh, Turnschuh, Hausschuh – und Schuhlöffel, Schuhkarton, Schuhgröße.' },
    { id: 'w2a-arm', fam: 'w2a-teekessel-gross-klein', cat: 'Sprache', type: 'text',
      q: 'Welches Wort ist großgeschrieben ein Körperteil und kleingeschrieben das Gegenteil von „reich“?',
      a: 'ARM', r: [1, 1, 0, 0, 0],
      ex: 'Der Arm ist ein Körperteil, und wer wenig Geld hat, ist arm – das Gegenteil von reich.' },

    // ===== mittel =====
    { id: 'w2a-koelner', fam: 'w2a-einwohner-speise', cat: 'Sprache', type: 'choice',
      q: 'Drei dieser Wörter für Einwohner einer Stadt bezeichnen auch etwas zum Essen. Welches nicht?',
      opts: ['Berliner', 'Hamburger', 'Wiener', 'Kölner'], a: 3, r: [2, 1, 1, 0, 0],
      ex: 'Ein Berliner ist ein Gebäck, ein Hamburger ein Brötchen mit Frikadelle, ein Wiener ein Würstchen. Einen essbaren „Kölner“ gibt es nicht.' },
    { id: 'w2a-elch', fam: 'w2a-teekessel-ausreisser', cat: 'Sprache', type: 'choice',
      q: 'Drei dieser Tiernamen bezeichnen auch einen Gegenstand. Welcher nicht?',
      opts: ['Maus', 'Hahn', 'Fliege', 'Elch'], a: 3, r: [2, 1, 1, 1, 0],
      ex: 'Die Computermaus, der Wasserhahn und die Fliege als Schleife am Hemdkragen – nur der Elch ist ausschließlich ein Tier.' },
    { id: 'w2a-uhr', fam: 'w2a-doppelbruecke', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt in beide Lücken – es bildet jedes Mal mit beiden Nachbarn ein Wort?' + seq(['SAND', '___', 'ZEIT']) + seq(['TURM', '___', 'WERK']),
      a: 'UHR', r: [2, 1, 0, 1, 0],
      ex: 'Sanduhr und Uhrzeit, Turmuhr und Uhrwerk.' },
    { id: 'w2a-brot', fam: 'w2a-bruecken-initialen', cat: 'Sprache', type: 'text',
      q: 'Jede Lücke bildet mit beiden Nachbarn ein Wort. Die Anfangsbuchstaben der vier Lückenwörter ergeben von oben nach unten etwas zum Essen. Was?' +
        eq(['REGEN · ___ · SCHÜTZE', 'RIESEN · ___ · WEG', 'KACHEL · ___ · ROHR', 'BLUMEN · ___ · LAPPEN']),
      a: 'BROT', r: [3, 1, 0, 2, 0],
      ex: 'Regenbogen/Bogenschütze, Riesenrad/Radweg, Kachelofen/Ofenrohr, Blumentopf/Topflappen: B-R-O-T.' },
    { id: 'w2a-rochen', fam: 'w2a-teekessel-verbform', cat: 'Sprache', type: 'text',
      q: 'Welches Wort bezeichnet einen flachen Meeresfisch – und ist zugleich eine Vergangenheitsform von „riechen“?',
      a: 'ROCHEN', r: [2, 2, 1, 0, 0],
      ex: 'Der Rochen ist ein flacher Fisch, und „wir rochen“ ist das Präteritum von „riechen“ (wir riechen – wir rochen).' },

    // ===== schwer =====
    { id: 'w2a-bauer', fam: 'w2a-teekessel-lueckensaetze', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt in beide Lücken? „Auf dem Schachbrett zieht der ___ ein Feld vor.“ – „Der Wellensittich sitzt in seinem ___.“',
      a: 'BAUER', r: [2, 2, 1, 0, 1],
      ex: 'Der Bauer ist eine Schachfigur – und „das Bauer“ ist ein altes Wort für einen Vogelkäfig.' },
    { id: 'w2a-nase', fam: 'w2a-raetsel-wortteile', cat: 'Sprache', type: 'text',
      q: 'Ich habe einen Rücken, zwei Flügel und eine Wurzel – und bin doch weder Tier noch Pflanze. Was bin ich?',
      a: 'NASE', r: [2, 3, 1, 0, 0],
      ex: 'Nasenrücken, Nasenflügel und Nasenwurzel: Die Nase hat alles davon.' },
    { id: 'w2a-ei', fam: 'w2a-fragment-ergaenzen', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt hinter alle vier Buchstabengruppen, sodass jedes Mal ein neues Wort entsteht?' + seq(['BL…', 'BR…', 'FR…', 'SCHR…']),
      a: 'EI', r: [2, 2, 1, 1, 0],
      ex: 'Mit EI entstehen BLEI, BREI, FREI und SCHREI.' },
    { id: 'w2a-rot', fam: 'w2a-fragment-ergaenzen', cat: 'Sprache', type: 'text',
      q: 'Welches Wort passt vor alle drei Buchstabengruppen, sodass jedes Mal ein neues Wort entsteht?' + seq(['…OR', '…ATION', '…UNDE']),
      a: 'ROT', r: [2, 3, 1, 1, 1],
      ex: 'ROTOR, ROTATION und ROTUNDE (ein runder Bau). In keinem der drei Wörter hat das ROT etwas mit der Farbe zu tun.' },
    { id: 'w2a-weh', fam: 'w2a-bruecke-buchstabenname', cat: 'Sprache', type: 'text',
      q: 'Welcher Buchstabe des Alphabets passt – laut ausgesprochen – in die Lücke, sodass er mit beiden Nachbarn ein Wort bildet?' + seq(['HEIM', '___', 'MUT']),
      a: 'W', accept: ['WEH'], letters: true, r: [2, 2, 1, 0, 0],
      ex: 'Man muss den Buchstaben aussprechen: W klingt wie „weh“. So entstehen HEIMWEH und WEHMUT.' },
    { id: 'w2a-zahlbruecke', fam: 'w2a-bruecke-zahlwort', cat: 'Sprache', type: 'number',
      q: 'Jede Lücke bildet mit beiden Nachbarn ein Wort. Welches Ergebnis hat die Rechnung?' + eq(['(JAHR · ___ · SASSA) − (FUSSBALL · ___ · METER)']),
      a: 989, r: [3, 2, 1, 2, 0],
      ex: 'Die Lückenwörter sind Zahlen: Jahrtausend/Tausendsassa und Fußballelf/Elfmeter. 1000 − 11 = 989.' },

    // ===== sehr schwer =====
    { id: 'w2a-zahl-teekessel', fam: 'w2a-zahlwort-teekessel', cat: 'Sprache', type: 'number',
      q: 'Jede Klammer umschreibt ein Wort. Welche Zahl ergibt die Rechnung?' + eq(['(Märchenwesen) × (Mehl durch ein Sieb schütteln) − (etwas außer ___ lassen)']),
      a: 69, r: [3, 3, 1, 2, 0],
      ex: 'Gemeint sind Zahlwörter: ein Elf (Märchenwesen), sieben (Mehl sieben) und „außer Acht lassen“. 11 × 7 − 8 = 69.' },
  ]);
})();

// ---- wortspiel2b.js ----
// Wortspiel 2b (Kategorie „Sprache“): Wortsuche mit Regel – Wörter in Wörtern, rückwärts lesen,
// Buchstaben tauschen, Kategorien, Wort-Gleichungen.
(function () {
  const { seq, eq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Buchstabengitter: jede Zeile ein String, Kästchen 50 × 50
  const letterGrid = (rows) => {
    const s = 50;
    let b = '';
    rows.forEach((row, i) => [...row].forEach((ch, j) => {
      b += `<rect class="cell" x="${j * s + 3}" y="${i * s + 3}" width="${s - 6}" height="${s - 6}" rx="6"/>`;
      b += `<text class="tx" x="${j * s + s / 2}" y="${i * s + s / 2 + 10}" text-anchor="middle" font-size="28" font-weight="700">${ch}</text>`;
    }));
    return svg(`0 0 ${rows[0].length * s} ${rows.length * s}`, b);
  };

  QUIZ_ADD([
    // ===== leicht =====
    { id: 'w2b-bauch', fam: 'w2b-wortgleichung', cat: 'Sprache', type: 'text',
      q: 'Löse die Wortgleichung:' + eq(['BAUM − M + CH = ?']),
      a: 'BAUCH', r: [1, 1, 0, 0, 0],
      ex: 'BAUM ohne das M ist BAU, mit CH dahinter wird daraus BAUCH.' },
    { id: 'w2b-neid', fam: 'w2b-rand-tausch', cat: 'Sprache', type: 'choice',
      q: 'Vertausche den ersten und den letzten Buchstaben. Bei welchem Wort entsteht wieder ein echtes Wort?',
      opts: ['NEID', 'HUND', 'ROSE', 'KATZE'], a: 0, r: [1, 1, 0, 0, 0],
      ex: 'Aus NEID wird DEIN. HUND wird zu DUNH, ROSE zu EOSR, KATZE zu EATZK.' },
    { id: 'w2b-zebra', fam: 'w2b-mitte-streichen', cat: 'Sprache', type: 'choice',
      q: 'Streiche bei jedem Tier den mittleren Buchstaben. Bei welchem entsteht dabei <b>kein</b> Wort?',
      opts: ['ZEBRA', 'TIGER', 'VIPER', 'ADLER'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'TIGER → TIER, VIPER → VIER, ADLER → ADER. Aus ZEBRA wird ZERA – das gibt es nicht.' },
    { id: 'w2b-hocker', fam: 'w2b-zwei-tauschen', cat: 'Sprache', type: 'choice',
      q: 'Welches Möbelstück wird zu einem Küchengerät, wenn du zwei seiner Buchstaben vertauschst?',
      opts: ['Hocker', 'Sessel', 'Regal', 'Schrank'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Tauscht man H und K, wird aus HOCKER ein KOCHER – ein Gerät zum Kochen, wie der Wasser- oder Eierkocher.' },

    { id: 'w2b-hirschkaefer', fam: 'w-zwei-tiere-wort', cat: 'Sprache', type: 'choice',
      q: 'Welches dieser Tiere hat einen Namen, der aus zwei anderen Tiernamen zusammengesetzt ist?',
      opts: ['Hirschkäfer', 'Marienkäfer', 'Seehund', 'Maulwurf'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'HIRSCH + KÄFER. Im Marienkäfer und im Seehund steckt nur ein Tier, im Maulwurf gar keins.' },
    { id: 'w2b-sehne', fam: 'w-nachbarn-tauschen', cat: 'Sprache', type: 'choice',
      q: 'Vertausche in einem dieser Wörter zwei nebeneinanderstehende Buchstaben – es entsteht ein Teil des Körpers. In welchem Wort geht das?',
      opts: ['SEHEN', 'RIECHEN', 'SCHMECKEN', 'TASTEN'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Tauscht man in SEHEN die letzten beiden Buchstaben E und N, wird daraus die SEHNE. RIECHEN wird so höchstens zu REICHEN, bei SCHMECKEN und TASTEN entsteht gar kein Wort – kein Körperteil.' },

    // ===== mittel =====
    { id: 'w2b-hundert', fam: 'w2b-tier-im-zahlwort', cat: 'Sprache', type: 'text',
      q: 'Welches Tier steckt in jeder ausgeschriebenen Zahl von 100 bis 199?',
      a: 'HUND', r: [1, 2, 0, 0, 0],
      ex: 'Jede dieser Zahlen enthält das Wort „hundert“ – und darin steckt HUND.' },
    { id: 'w2b-kamel', fam: 'w2b-zwei-tauschen', cat: 'Sprache', type: 'text',
      q: 'Vertausche bei einem Wüstentier zwei Buchstaben – es entsteht ein Wort für einen Fehler, zum Beispiel einen Schönheitsfehler. Welches Wort entsteht?',
      a: 'MAKEL', r: [2, 1, 0, 1, 0],
      ex: 'Tauscht man K und M, wird aus KAMEL ein MAKEL.' },
    { id: 'w2b-stiefel', fam: 'w2b-jeder-zweite', cat: 'Sprache', type: 'text',
      q: 'Lies bei einem Kleidungsstück nur den 2., 4. und 6. Buchstaben – es ergibt ein Getränk. Welches Kleidungsstück ist es?',
      a: 'STIEFEL', accept: ['STIEFELETTE', 'STIEFELETTEN'], r: [2, 1, 0, 2, 0],
      ex: 'In STIEFEL sind der 2., 4. und 6. Buchstabe T, E und E – zusammen TEE.' },
    { id: 'w2b-greis', fam: 'w-anfang-streichen', cat: 'Sprache', type: 'text',
      q: 'Streiche bei einem Wort den ersten Buchstaben – es bleibt ein Getreide. Streiche noch einen – es bleibt etwas Kaltes zum Schlecken. Das Wort selbst bezeichnet einen sehr alten Mann. Welches Wort?',
      a: 'GREIS', r: [2, 1, 0, 1, 0],
      ex: 'GREIS → REIS → EIS. KREIS und PREIS führen auch zu REIS und EIS, sind aber kein alter Mann.' },
    { id: 'w2b-nagel', fam: 'w2b-zwei-regeln', cat: 'Sprache', type: 'text',
      q: 'Vertauschst du bei einem Wort die ersten beiden Buchstaben, kann man damit Fische fangen. Vertauschst du stattdessen den ersten und den letzten Buchstaben, entstehen Schichten. Welches Wort ist es?',
      a: 'NAGEL', r: [2, 2, 0, 1, 0],
      ex: 'NAGEL wird zu ANGEL, wenn N und A tauschen, und zu LAGEN, wenn N und L tauschen.' },
    { id: 'w2b-tunika', fam: 'w2b-buchstabe-wandert', cat: 'Sprache', type: 'text',
      q: 'Stellst du bei einem Kleidungsstück den ersten Buchstaben ans Ende, wird daraus ein Einzelstück, das es nur einmal gibt. Welches Kleidungsstück ist es?',
      a: 'TUNIKA', r: [2, 2, 0, 1, 1],
      ex: 'Das T von TUNIKA wandert ans Ende: UNIKAT.' },
    { id: 'w2b-ruebe', fam: 'w2b-buchstabe-wandert', cat: 'Sprache', type: 'text',
      q: 'Welches Wort gehört an die Stelle des Fragezeichens?' + eq(['BLAU → LAUB', 'LINSE → INSEL', 'RANKE → ANKER', 'RÜBE → ?']),
      a: 'ÜBER', r: [2, 2, 0, 1, 0],
      ex: 'Immer wandert der erste Buchstabe ans Ende: Aus R-ÜBE wird ÜBE-R, also ÜBER.' },

    { id: 'w2b-volk', fam: 'w2b-wortgleichung', cat: 'Sprache', type: 'text',
      q: 'Löse die Wortgleichung:' + eq(['(Gegenteil von LEER) − L + K = ?']),
      a: 'VOLK', r: [2, 1, 0, 1, 0],
      ex: 'Das Gegenteil von LEER ist VOLL. Ohne ein L bleibt VOL, mit K dahinter wird daraus VOLK.' },
    { id: 'w2b-sieben', fam: 'w2b-zahlwort-kuerzen', cat: 'Sprache', type: 'number',
      q: 'Streichst du im Zahlwort einer Zahl die letzten beiden Buchstaben, bleibt ein Küchengerät übrig. Welche Zahl ist es?',
      a: 7, r: [2, 1, 0, 1, 0],
      ex: 'SIEBEN ohne EN ergibt SIEB – ein Küchengerät, auch ohne Stecker. Bei keinem anderen Zahlwort bleibt ein Küchengerät stehen – aus EINS wird zum Beispiel nur EI.' },

    // ===== schwer =====
    { id: 'w2b-natter', fam: 'w2b-rand-tausch', cat: 'Sprache', type: 'text',
      q: 'Vertausche bei einem Tier den ersten und den letzten Buchstaben – heraus kommen gleich mehrere Tiere einer ganz anderen Art. Welches Tier war es?',
      a: 'NATTER', r: [2, 2, 1, 2, 0],
      ex: 'Aus NATTER wird RATTEN: Aus einer Schlange werden mehrere Nagetiere.' },
    { id: 'w2b-gitter-fehlt', fam: 's2a-buchstabengitter', cat: 'Sprache', type: 'text',
      q: 'Vier dieser Tiere stecken im Gitter – waagrecht, senkrecht oder schräg, auch rückwärts. Welches fehlt?' + seq(['ESEL', 'IGEL', 'HASE', 'ENTE', 'HUND']),
      svg: letterGrid(['IATHD', 'EIGAE', 'TIGSU', 'NEEEL', 'ELDIL']),
      a: 'HUND', r: [3, 1, 1, 2, 0],
      ex: 'HASE läuft in Spalte 4 nach unten, ENTE in Spalte 1 nach oben, IGEL und ESEL stehen schräg. HUND steht nirgends.' },
    { id: 'w2b-zweite-reihe', fam: 'w2b-jeder-zweite', cat: 'Sprache', type: 'text',
      q: 'Welches Wort gehört an die Stelle des Fragezeichens?' + eq(['KANTINE → KNIE', 'DIAGRAMM → DARM', 'FALTUNG → FLUG', 'EINSTIEG → ?']),
      a: 'ENTE', r: [2, 2, 1, 2, 0],
      ex: 'Gelesen wird nur jeder zweite Buchstabe, beginnend beim ersten: E-i-N-s-T-i-E-g ergibt ENTE.' },
    { id: 'w2b-leber-reihe', fam: 'w2b-mitte-streichen', cat: 'Sprache', type: 'text',
      q: 'Welches Wort gehört an die Stelle des Fragezeichens?' + eq(['TEUER → TEER', 'BAUCH → BACH', 'KIRSCHE → KIRCHE', 'LEBER → ?']),
      a: 'LEER', r: [2, 2, 2, 1, 0],
      ex: 'Immer fällt der mittlere Buchstabe weg: TE(U)ER, BA(U)CH, KIR(S)CHE – also LE(B)ER → LEER. EBER passt nicht, dort fehlt der erste Buchstabe.' },
    { id: 'w2b-gans-reihe', fam: 's2a-rueckwaerts-im-wort', cat: 'Sprache', type: 'text',
      q: 'Welches Tier gehört an die Stelle des Fragezeichens?' + eq(['GEWÖLBE → LÖWE', 'KNIFF → FINK', 'REITSCHULE → STIER', 'FUSSNAGEL → ?']),
      a: 'GANS', r: [2, 2, 1, 2, 0],
      ex: 'Rückwärts gelesen steckt in jedem Wort ein Tier: EBLÖWEG, FFINK, ELUHCSTIER – und FUSSNAGEL rückwärts ist LEGANSSUF.' },
    { id: 'w2b-luchs', fam: 'schuettel', cat: 'Sprache', type: 'text',
      q: 'Verteile die Anfangsbuchstaben dieser vier Wörter neu, sodass vier Tiere entstehen. Welches Tier wird aus WUCHS?' + seq(['WUCHS', 'NASE', 'HERZ', 'LANZE']),
      a: 'LUCHS', r: [2, 1, 2, 2, 0],
      ex: 'Mit dem H wird NASE zu HASE, mit dem N wird HERZ zu NERZ, mit dem W wird LANZE zu WANZE. Für WUCHS bleibt das L: LUCHS. Ein F für FUCHS ist nicht dabei.' },
    { id: 'w2b-paartausch', fam: 'w2b-paartausch', cat: 'Sprache', type: 'text',
      q: 'Diese Wörter sind alle nach derselben Regel verschlüsselt. Welches Wort ist mit ENEBL gemeint?' + eq(['UHDN = HUND', 'AKZTE = KATZE', 'ENEBL = ?']),
      a: 'NEBEL', r: [2, 3, 2, 1, 0],
      ex: 'Getauscht werden jeweils der 1. mit dem 2. und der 3. mit dem 4. Buchstaben: EN-EB-L wird zu NE-BE-L. LEBEN hat dieselben Buchstaben, folgt aber nicht der Regel.' },

    // ===== sehr schwer =====
    { id: 'w2b-zeitung', fam: 's2a-teilwort-legen', cat: 'Sprache', type: 'number',
      q: 'Welches ist die größte Zahl, deren Zahlwort man nur mit Buchstaben aus dem Wort <b>ZEITUNG</b> schreiben kann? Jeder Buchstabe darf beliebig oft vorkommen.',
      a: 90, r: [3, 2, 2, 2, 0],
      ex: 'NEUN geht (N, E, U) – aber auch NEUNZIG (N, E, U, Z, I, G). Jede größere Zahl braucht Buchstaben, die in ZEITUNG fehlen: D für „und“, H, D und R für „hundert“, A, S und D für „tausend“, L für „Million“, „Milliarde“ und alles darüber.' },
    { id: 'w2b-ohr', fam: 'w2b-dreifach-versteckt', cat: 'Sprache', type: 'text',
      q: 'In allen drei Wörtern versteckt sich dasselbe Körperteil aus drei Buchstaben. Dafür liest du rückwärts, nur jeden zweiten Buchstaben – oder beides. Welches Körperteil?' + seq(['LEDERHOSE', 'JOGHURT', 'FRÜHSOMMER']),
      a: 'OHR', r: [3, 2, 1, 2, 0],
      ex: 'LEDERHOSE rückwärts gelesen heißt ESOHREDEL – darin steckt OHR. In JOGHURT ergeben der 2., 4. und 6. Buchstabe O-H-R, in FRÜHSOMMER jeder zweite rückwärts gelesen: der 6., 4. und 2. Buchstabe.' },
  ]);
})();

// ---- zahlen.js ----
(function () {
  const { seq, eq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // 7-Segment-Anzeige: leuchtende Segmente je Ziffer (nur die hier gebrauchten Ziffern).
  function seg7(digits) {
    const on = { 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc' };
    const w = 40, h = 72, t = 8, gap = 22;
    let s = '';
    [...digits].forEach((d, i) => {
      const x = 14 + i * (w + gap), y = 14, half = h / 2, l = half - 1.5 * t;
      const R = {
        a: [x + t, y, w - 2 * t, t], b: [x + w - t, y + t, t, l], c: [x + w - t, y + half + t / 2, t, l],
        d: [x + t, y + h - t, w - 2 * t, t], e: [x, y + half + t / 2, t, l], f: [x, y + t, t, l],
        g: [x + t, y + half - t / 2, w - 2 * t, t],
      };
      for (const k of on[d]) { const [rx, ry, rw, rh] = R[k]; s += `<rect class="shape c2" x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="2"/>`; }
    });
    return svg(`0 0 ${28 + digits.length * (w + gap) - gap} 100`, s);
  }

  // Vier Dreiecke: Zahlen an den Ecken, Ergebnis in der Mitte.
  function cornerTriangles(rows) {
    let s = '';
    rows.forEach(([bl, br, top, mid], i) => {
      const cx = i % 2 ? 210 : 70, y = i < 2 ? 0 : 132;
      s += `<polygon class="ln" fill="none" points="${cx},${y + 24} ${cx - 52},${y + 104} ${cx + 52},${y + 104}"/>`;
      s += `<text class="tx" x="${cx}" y="${y + 18}" text-anchor="middle" font-size="17" font-weight="700">${top}</text>`;
      s += `<text class="tx" x="${cx - 60}" y="${y + 122}" text-anchor="middle" font-size="17" font-weight="700">${bl}</text>`;
      s += `<text class="tx" x="${cx + 60}" y="${y + 122}" text-anchor="middle" font-size="17" font-weight="700">${br}</text>`;
      s += `<text class="tx" x="${cx}" y="${y + 88}" text-anchor="middle" font-size="20" font-weight="800">${mid}</text>`;
    });
    return svg('0 0 280 262', s);
  }

  // Zahlenmauer mit drei Steinen unten.
  function wall(top, bottom) {
    let s = '';
    const brick = (x, y, txt) => {
      s += `<rect class="cell" x="${x}" y="${y}" width="64" height="40" rx="4"/>`;
      if (txt !== '') s += `<text class="tx" x="${x + 32}" y="${y + 27}" text-anchor="middle" font-size="19" font-weight="700">${txt}</text>`;
    };
    brick(68, 6, top);
    brick(36, 50, ''); brick(100, 50, '');
    bottom.forEach((b, i) => brick(4 + i * 64, 94, b));
    return svg('0 0 200 140', s);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 'z-segment-summe', fam: 'segment-total', cat: 'Zahlen', type: 'number',
      q: 'Auf dieser Digitalanzeige leuchten einzelne Striche. Wie viele Striche leuchten insgesamt?', svg: seg7('1234'),
      a: 16, r: [1, 0, 0, 2, 0], ex: 'Die 1 hat 2 Striche, die 2 und die 3 je 5, die 4 hat 4: 2 + 5 + 5 + 4 = 16.' },
    { id: 'z-reissverschluss', fam: 'interleave-easy', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 10, 2, 20, 3, 30, '?']),
      a: 4, r: [1, 1, 0, 0, 0], ex: 'Zwei Reihen im Wechsel: 1, 2, 3, … und 10, 20, 30, … Als Nächstes ist die erste Reihe dran: 4.' },
    { id: 'z-broetchen', fam: 'change-cents', cat: 'Zahlen', type: 'number',
      q: 'Du kaufst 3 Brötchen zu je 40 Cent und zahlst mit 2 €. Wie viele Cent bekommst du zurück?',
      a: 80, r: [1, 0, 0, 1, 0], ex: '3 × 40 Cent = 1,20 €. 2,00 € − 1,20 € = 80 Cent.' },
    { id: 'z-mia-paul', fam: 'age-chain', cat: 'Zahlen', type: 'number',
      q: 'Mia ist 3 Jahre älter als Paul. Paul ist 7 Jahre alt. Wie alt ist Mia in 2 Jahren?',
      a: 12, r: [2, 0, 0, 1, 0], ex: 'Mia ist heute 7 + 3 = 10, in 2 Jahren also 12.' },
    { id: 'z-zwanziger', fam: 'coins-in-euro', cat: 'Zahlen', type: 'number',
      q: 'Wie viele 20-Cent-Münzen brauchst du für genau 3 €?',
      a: 15, r: [1, 0, 0, 1, 0], ex: '5 Münzen sind 1 €, also 3 × 5 = 15 Münzen.' },
    { id: 'z-vierer-reihe', fam: 'intruder-4', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl passt nicht in die Reihe?' + seq([4, 8, 12, 15, 16, 20]),
      a: 15, r: [1, 1, 0, 0, 0], ex: 'Die Reihe ist die Viererreihe: 4, 8, 12, 16, 20. Die 15 gehört nicht dazu.' },
    { id: 'z-dutzend', fam: 'dozen', cat: 'Zahlen', type: 'number',
      q: 'Du kaufst zwei Dutzend Eier. Auf dem Heimweg gehen 5 kaputt. Wie viele Eier sind noch heil?',
      a: 19, r: [2, 0, 0, 1, 0], ex: 'Ein Dutzend sind 12 Stück, zwei Dutzend also 24. 24 − 5 = 19.' },
    { id: 'z-beine', fam: 'legs', cat: 'Zahlen', type: 'number',
      q: 'Auf einer Wiese stehen 3 Hühner und 2 Kühe. Wie viele Beine haben sie zusammen?',
      a: 14, r: [1, 0, 0, 1, 0], ex: '3 × 2 Hühnerbeine + 2 × 4 Kuhbeine = 6 + 8 = 14.' },
    { id: 'z-waage', fam: 'balance', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl gehört an die Stelle des Fragezeichens?' + eq(['5 + ? = 3 × 4']),
      a: 7, r: [1, 0, 0, 1, 0], ex: '3 × 4 = 12, und 5 + 7 = 12.' },
    { id: 'z-gerade-20', fam: 'count-even', cat: 'Zahlen', type: 'number',
      q: 'Wie viele gerade Zahlen gibt es von 1 bis 20 (beide mitgezählt)?',
      a: 10, r: [1, 0, 0, 1, 0], ex: '2, 4, 6, … 20 – jede zweite Zahl, also 10.' },
    { id: 'z-wuerfel-augen', fam: 'die-total', cat: 'Zahlen', type: 'number',
      q: 'Wie viele Augen hat ein normaler Spielwürfel auf allen sechs Seiten zusammen?',
      a: 21, r: [1, 0, 0, 1, 0], ex: '1 + 2 + 3 + 4 + 5 + 6 = 21.' },
    { id: 'z-taschengeld', fam: 'halving-money', cat: 'Zahlen', type: 'number',
      q: 'Lena hat 80 €. Sie gibt die Hälfte aus, dann die Hälfte vom Rest und dann noch einmal die Hälfte vom Rest. Wie viele Euro hat sie noch?',
      a: 10, r: [2, 0, 0, 1, 0], ex: '80 → 40 → 20 → 10.' },
    { id: 'z-wenig-muenzen', fam: 'min-coins', cat: 'Zahlen', type: 'number',
      q: 'Du kaufst für 3,70 € ein und zahlst mit einem 5-€-Schein. Das Wechselgeld bekommst du mit möglichst wenigen Euro-Münzen. Wie viele Münzen sind das?',
      a: 3, r: [2, 0, 0, 1, 0], ex: 'Zurück gibt es 1,30 €: eine 1-€-Münze, eine 20-Cent- und eine 10-Cent-Münze = 3 Münzen.' },
    { id: 'z-dreher', fam: 'swap-pairs', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([13, 31, 24, 42, 35, '?']),
      a: 53, r: [1, 1, 0, 0, 0], ex: 'Jede Zahl wird danach mit vertauschten Ziffern wiederholt: 35 → 53.' },

    // ===== mittel =====
    { id: 'z-taschenrechner', fam: 'calc-word', cat: 'Zahlen', type: 'text',
      q: 'Tippe 5317 in einen Taschenrechner mit Digitalanzeige und dreh ihn auf den Kopf. Welches Wort liest du?',
      a: 'LIES', r: [1, 2, 0, 1, 0], ex: 'Auf dem Kopf wird die Reihenfolge umgedreht: 7 → L, 1 → I, 3 → E, 5 → S. Das ergibt LIES.' },
    { id: 'z-wortwert', fam: 'word-value', cat: 'Zahlen', type: 'number',
      q: 'A = 1, B = 2, C = 3 … Z = 26. Wie viel ist das Wort <b>ZAHL</b> wert, wenn du die Werte seiner Buchstaben addierst?',
      a: 47, r: [1, 1, 0, 2, 0], ex: 'Z = 26, A = 1, H = 8, L = 12. Zusammen 47.' },
    { id: 'z-magisch', fam: 'magic-square', cat: 'Zahlen', type: 'number',
      q: 'In diesem Quadrat ergeben alle Zeilen, Spalten und Diagonalen dieselbe Summe. Welche Zahl fehlt?' + eq(['8 · 1 · 6', '3 · 5 · 7', '4 · 9 · ?']),
      a: 2, r: [1, 1, 0, 1, 0], ex: 'Jede Zeile ergibt 15 (8 + 1 + 6). 4 + 9 + 2 = 15.' },
    { id: 'z-dreieck-mitte', fam: 'corner-formula', cat: 'Zahlen', type: 'number',
      q: 'In jedem Dreieck ergeben die drei Eckzahlen nach derselben Regel die Zahl in der Mitte. Welche Zahl gehört ins letzte Dreieck?',
      svg: cornerTriangles([[2, 3, 4, 20], [1, 5, 3, 18], [4, 2, 6, 36], [3, 3, 5, '?']]),
      a: 30, r: [2, 1, 0, 1, 0], ex: 'Die beiden unteren Zahlen addieren, dann mit der oberen malnehmen: (2 + 3) × 4 = 20 … (3 + 3) × 5 = 30.' },
    { id: 'z-prozent-prozent', fam: 'pct-chain', cat: 'Zahlen', type: 'number',
      q: 'Wie viel sind 50 % von 50 % von 80?',
      a: 20, r: [2, 0, 1, 1, 0], ex: '50 % von 80 sind 40, davon 50 % sind 20. (Nicht 0 – die Prozente werden nicht abgezogen.)' },
    { id: 'z-primzahlen', fam: 'primzahlen', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([2, 3, 5, 7, 11, 13, '?']),
      a: 17, r: [1, 1, 1, 0, 1], ex: 'Die Primzahlen. 15 ist durch 3 und 5 teilbar, die nächste Primzahl ist 17.' },
    { id: 'z-muenzmix', fam: 'coin-mix', cat: 'Zahlen', type: 'number',
      q: 'Du hast genau 1 € – nur in 10-Cent- und 20-Cent-Münzen, zusammen 7 Münzen. Wie viele 20-Cent-Münzen sind dabei?',
      a: 3, r: [2, 1, 0, 2, 0], ex: '3 × 20 Cent + 4 × 10 Cent = 60 + 40 = 100 Cent bei 7 Münzen.' },
    { id: 'z-haelfte-doppelt', fam: 'half-double', cat: 'Zahlen', type: 'number',
      q: 'Die Hälfte einer Zahl ist 15. Wie viel ist das Doppelte dieser Zahl?',
      a: 60, r: [2, 0, 1, 1, 0], ex: 'Die Zahl ist 30, ihr Doppeltes 60 – nicht 30.' },
    { id: 'z-komma', fam: 'decimal-compare', cat: 'Zahlen', type: 'choice',
      q: 'Welche Zahl ist am größten?',
      opts: ['0,5', '0,45', '0,399', '0,41'], a: 0, r: [1, 0, 2, 0, 1],
      ex: '0,5 = 0,500 ist größer als 0,450, 0,410 und 0,399. Mehr Nachkommastellen machen eine Zahl nicht größer.' },
    { id: 'z-gaeste-kaffee', fam: 'percent-share', cat: 'Zahlen', type: 'number',
      q: 'Von 40 Gästen trinken 14 Kaffee. Wie viel Prozent der Gäste sind das?',
      a: 35, r: [2, 0, 0, 1, 1], ex: '14 von 40 = 7 von 20 = 35 von 100, also 35 %.' },
    { id: 'z-euro-werte', fam: 'euro-series', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 5, 10, 20, 50, 100, 200, '?']),
      a: 500, r: [1, 1, 0, 1, 0], ex: 'Immer im Muster 1 – 2 – 5, wie bei Münzen und Scheinen: nach 100 und 200 kommt 500.' },
    { id: 'z-neunerprobe', fam: 'div9', cat: 'Zahlen', type: 'choice',
      q: 'Welche dieser Zahlen ist durch 9 teilbar?',
      opts: ['4581', '3214', '7778', '5555'], a: 0, r: [1, 1, 0, 1, 1],
      ex: 'Eine Zahl ist durch 9 teilbar, wenn ihre Quersumme es ist: 4 + 5 + 8 + 1 = 18. Die anderen haben 10, 29 und 20.' },
    { id: 'z-drei-muenzen', fam: 'coin-flips', cat: 'Zahlen', type: 'number',
      q: 'Du wirfst eine Münze dreimal hintereinander und notierst jedes Mal Kopf oder Zahl. Wie viele verschiedene Abfolgen sind möglich?',
      a: 8, r: [1, 1, 1, 1, 0], ex: 'Jeder Wurf verdoppelt die Möglichkeiten: 2 × 2 × 2 = 8 (KKK, KKZ, KZK, … ZZZ).' },
    { id: 'z-ziffern-tausch', fam: 'riddle-swap', cat: 'Zahlen', type: 'number',
      q: 'Ich bin eine zweistellige Zahl mit der Quersumme 7. Vertauscht man meine beiden Ziffern, werde ich um 27 größer. Wer bin ich?',
      a: 25, r: [2, 1, 0, 2, 0], ex: '25 hat die Quersumme 7, und 52 − 25 = 27.' },
    { id: 'z-quadrat-kubik', fam: 'square-cube', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl zwischen 2 und 100 ist zugleich eine Quadratzahl und eine Kubikzahl (Hochdrei-Zahl)?',
      a: 64, r: [2, 1, 0, 1, 1], ex: '64 = 8 × 8 = 4 × 4 × 4.' },
    { id: 'z-gedankenzahl', fam: 'think-number', cat: 'Zahlen', type: 'number',
      q: 'Denk dir eine Zahl. Verdopple sie, addiere 10, halbiere das Ergebnis und ziehe deine gedachte Zahl ab. Was kommt heraus?',
      a: 5, r: [2, 1, 0, 1, 0], ex: 'Aus x wird 2x + 10, halbiert x + 5, minus x bleibt immer 5 – egal, welche Zahl du gewählt hast.' },
    { id: 'z-vierfache-quersumme', fam: 'digitsum-multiple', cat: 'Zahlen', type: 'number',
      q: 'Wie viele zweistellige Zahlen sind genau viermal so groß wie ihre Quersumme?',
      a: 4, r: [2, 1, 0, 2, 0], ex: '12, 24, 36 und 48: z. B. 36 = 4 × (3 + 6). Die Einerziffer muss doppelt so groß sein wie die Zehnerziffer.' },
    { id: 'z-mutter-tochter', fam: 'age-sum-future', cat: 'Zahlen', type: 'number',
      q: 'Mutter und Tochter sind heute zusammen 50 Jahre alt. Wie alt sind sie zusammen in 5 Jahren?',
      a: 60, r: [1, 1, 2, 1, 0], ex: 'Beide werden 5 Jahre älter: 50 + 5 + 5 = 60, nicht 55.' },
    { id: 'z-wuerfelecke', fam: 'dice-corner', cat: 'Zahlen', type: 'number',
      q: 'Ein normaler Würfel liegt so, dass du genau drei Seiten siehst. Wie viele Augen kannst du dabei höchstens sehen?',
      a: 15, r: [2, 1, 1, 1, 0], ex: '6, 5 und 4 liegen nicht gegenüber (Gegenseiten ergeben 7), sie treffen sich an einer Ecke: 6 + 5 + 4 = 15.' },
    { id: 'z-augensummen', fam: 'dice-sums', cat: 'Zahlen', type: 'number',
      q: 'Du wirfst zwei normale Würfel und addierst die Augen. Wie viele <b>verschiedene</b> Summen sind möglich?',
      a: 11, r: [1, 1, 2, 1, 0], ex: 'Die Summen reichen von 2 bis 12 – das sind 11 verschiedene, nicht 12 (die 1 ist unmöglich).' },
    { id: 'z-pulli-shirt', fam: 'price-ratio', cat: 'Zahlen', type: 'number',
      q: 'Ein Pullover kostet dreimal so viel wie ein T-Shirt. Zusammen kosten beide 48 €. Wie viele Euro kostet der Pullover?',
      a: 36, r: [2, 1, 0, 1, 0], ex: 'Zusammen sind es 4 T-Shirt-Preise: 48 : 4 = 12 €. Der Pullover kostet 3 × 12 = 36 €.' },

    // ===== schwer =====
    { id: 'z-links-nach-rechts', fam: 'left-to-right', cat: 'Zahlen', type: 'number',
      q: 'Wie viel ist das?' + eq(['8 : 2 × 4 = ?']),
      a: 16, r: [1, 1, 2, 1, 1], ex: 'Punkt- vor Strichrechnung reicht hier nicht: Geteilt und Mal sind gleichrangig, also von links nach rechts: 8 : 2 = 4, 4 × 4 = 16 (nicht 1).' },
    { id: 'z-punkteschnitt', fam: 'avg-needed', cat: 'Zahlen', type: 'number',
      q: 'In 4 Spielen hast du im Schnitt 15 Punkte geholt. Wie viele Punkte brauchst du im 5. Spiel, damit dein Schnitt auf 16 steigt?',
      a: 20, r: [2, 1, 2, 2, 0], ex: 'Bisher 4 × 15 = 60 Punkte. Für einen Schnitt von 16 braucht man 5 × 16 = 80. Also 80 − 60 = 20, nicht 17.' },
    { id: 'z-badewanne', fam: 'work-rate', cat: 'Zahlen', type: 'number',
      q: 'Hahn A füllt eine Badewanne allein in 6 Minuten, Hahn B allein in 3 Minuten. Nach wie vielen Minuten ist die Wanne voll, wenn beide gleichzeitig laufen?',
      a: 2, r: [2, 1, 2, 2, 1], ex: 'A schafft pro Minute ein Sechstel, B ein Drittel = zwei Sechstel. Zusammen drei Sechstel = halbe Wanne pro Minute → 2 Minuten.' },
    { id: 'z-vater-sohn', fam: 'age-double', cat: 'Zahlen', type: 'number',
      q: 'Ein Vater ist 40, sein Sohn 10 Jahre alt. In wie vielen Jahren ist der Vater nur noch doppelt so alt wie sein Sohn?',
      a: 20, r: [2, 1, 2, 1, 0], ex: 'In 20 Jahren: Vater 60, Sohn 30. Der Altersunterschied bleibt immer 30 – doppelt so alt ist er, wenn der Sohn 30 ist.' },
    { id: 'z-drei-oder-fuenf', fam: 'incl-excl', cat: 'Zahlen', type: 'number',
      q: 'Wie viele der Zahlen von 1 bis 100 sind durch 3 <b>oder</b> durch 5 teilbar (oder durch beide)?',
      a: 47, r: [2, 1, 2, 2, 1], ex: '33 durch 3, 20 durch 5 – aber die 6 Zahlen durch 15 (15, 30 … 90) sind doppelt gezählt: 33 + 20 − 6 = 47.' },
    { id: 'z-ko-turnier', fam: 'turnier-spiele', cat: 'Logik', type: 'number',
      q: 'Bei einem Tischtennisturnier scheidet aus, wer ein Spiel verliert. Unentschieden gibt es nicht. 20 Spieler treten an. Wie viele Spiele werden gespielt, bis der Sieger feststeht?',
      a: 19, r: [2, 2, 2, 1, 0], ex: 'Jedes Spiel scheidet genau einen Spieler aus. Bis nur einer übrig ist, müssen 19 ausscheiden – also 19 Spiele, egal wie gelost wird.' },
    { id: 'z-murmeln', fam: 'remainder', cat: 'Zahlen', type: 'number',
      q: 'Teilst du deine Murmeln in Zweier-, Dreier- oder Vierergruppen auf, bleibt jedes Mal genau eine übrig. In Fünfergruppen geht es auf. Du hast weniger als 50. Wie viele Murmeln hast du?',
      a: 25, r: [2, 1, 1, 2, 0], ex: 'Eins mehr als ein Vielfaches von 12 (gemeinsames Vielfaches von 2, 3 und 4): 1, 13, 25, 37, 49. Nur 25 ist durch 5 teilbar.' },
    { id: 'z-quersumme-dazu', fam: 'digitsum-add', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 4, 8, 16, 23, 28, 38, 49, '?']),
      a: 62, r: [2, 2, 1, 2, 0], ex: 'Es wird immer die Quersumme dazugezählt: 16 + 7 = 23, 23 + 5 = 28 … 49 + 13 = 62. Am Anfang sieht es nach Verdoppeln aus – weil bei einstelligen Zahlen die Quersumme die Zahl selbst ist.' },
    { id: 'z-umdrehen-addieren', fam: 'reverse-add', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([19, 110, 121, 242, '?']),
      a: 484, r: [2, 2, 0, 2, 0], ex: 'Jede Zahl plus ihre Rückwärtszahl: 19 + 91 = 110, 110 + 011 = 121, 121 + 121 = 242, 242 + 242 = 484.' },
    { id: 'z-mal-minus', fam: 'alt-ops', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([3, 6, 4, 8, 6, 12, 10, '?']),
      a: 20, r: [2, 2, 1, 1, 0], ex: 'Abwechselnd mal 2 und minus 2: 3 → 6 → 4 → 8 → 6 → 12 → 10 → 20.' },
    { id: 'z-roemisch-ohne-i', fam: 'roman-no-i', cat: 'Zahlen', type: 'number',
      q: 'Wie viele der Zahlen von 1 bis 20 schreibt man in römischen Zahlzeichen <b>ohne</b> ein I?',
      a: 4, r: [2, 1, 1, 2, 1], ex: 'Nur V (5), X (10), XV (15) und XX (20). Alle anderen brauchen ein I, z. B. IV, IX, XIV, XIX.' },
    { id: 'z-quadrat-ziffern', fam: 'square-digits', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 4, 9, 1, 6, 2, 5, 3, 6, '?']),
      a: 4, r: [1, 3, 1, 1, 0], ex: 'Die Quadratzahlen 1, 4, 9, 16, 25, 36, 49 Ziffer für Ziffer hintereinander geschrieben. Als Nächstes kommt die 4 von 49.' },
    { id: 'z-ziffernprodukt', fam: 'digit-product', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([679, 378, 168, 48, 32, '?']),
      a: 6, r: [1, 3, 0, 2, 0], ex: 'Jede Zahl ist das Produkt der Ziffern der vorigen: 6 × 7 × 9 = 378, 3 × 7 × 8 = 168 … 3 × 2 = 6.' },
    { id: 'z-halber-preis', fam: 'pct-recover', cat: 'Zahlen', type: 'number',
      q: 'Ein Preis wird um 50 % gesenkt. Um wie viel Prozent muss der neue Preis steigen, damit wieder der alte Preis erreicht ist?',
      a: 100, r: [2, 1, 3, 1, 0], ex: 'Aus 100 € werden 50 €. Um wieder 100 € zu erreichen, müssen 50 € dazu – das sind 100 % von 50 €, nicht 50 %.' },
    { id: 'z-zahlenmauer', fam: 'number-wall', cat: 'Zahlen', type: 'number',
      q: 'In dieser Zahlenmauer ist jeder Stein die Summe der beiden Steine direkt darunter. Welche Zahl gehört an die Stelle des Fragezeichens?',
      svg: wall(35, [4, '?', 9]),
      a: 11, r: [2, 1, 1, 1, 1], ex: 'Die Mitte unten zählt doppelt zur Spitze: 4 + 2 × ? + 9 = 35, also ? = 11. Probe: 15 und 20 ergeben 35.' },
    { id: 'z-primluecken', fam: 'prime-gaps', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 2, 4, 2, 4, 2, 4, 6, '?']),
      a: 2, r: [2, 2, 1, 2, 1], ex: 'Die Abstände zwischen den Primzahlen 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31: von 29 bis 31 sind es 2.' },
    { id: 'z-teileranzahl', fam: 'divisor-count', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 2, 3, 2, 4, 2, 4, 3, '?']),
      a: 4, r: [2, 2, 0, 2, 1], ex: 'Die Anzahl der Teiler von 1, 2, 3 … 10. Die 10 hat die Teiler 1, 2, 5 und 10 – also 4.' },
    { id: 'z-hundert-minus', fam: 'alternating-sum', cat: 'Zahlen', type: 'number',
      q: 'Rechne im Kopf:' + eq(['100 − 99 + 98 − 97 + … + 2 − 1']),
      a: 50, r: [2, 2, 1, 2, 0], ex: 'Immer zwei zusammenfassen: (100 − 99) + (98 − 97) + … + (2 − 1) = 50 Paare mit je 1 = 50.' },

    // ===== sehr schwer =====
    { id: 'z-segmente', fam: 'segment-sequence', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([6, 2, 5, 5, 4, '?']),
      a: 5, r: [1, 4, 0, 2, 0], ex: 'So viele Striche leuchten auf einer Digitalanzeige für 0, 1, 2, 3, 4 – und die 5 braucht 5 Striche.' },
    { id: 'z-roemisch-laenge', fam: 'roman-length', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 3, 2, 1, 2, 3, 4, 2, '?']),
      a: 1, r: [1, 4, 0, 2, 1], ex: 'Die Zeichenzahl der römischen Zahlen: I, II, III, IV, V, VI, VII, VIII, IX – und X hat 1 Zeichen.' },
    { id: 'z-zahlwort-laenge', fam: 'zahlwort-buchstaben', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([4, 4, 4, 4, 4, 5, 6, 4, 4, 4, 3, 5, '?']),
      a: 8, r: [1, 4, 0, 2, 0], ex: 'Die Buchstaben der Zahlwörter: eins (4), zwei, drei, vier, fünf, sechs (5), sieben (6), acht, neun, zehn, elf (3), zwölf (5) – dreizehn hat 8.' },
    { id: 'z-zweierpotenz-quersumme', fam: 'pow2-digitsum', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 4, 8, 7, 5, 10, 11, 13, '?']),
      a: 8, r: [2, 2, 2, 2, 0], ex: 'Die Quersummen der Verdopplungen 1, 2, 4, 8, 16, 32, 64, 128, 256 – als Nächstes 512 mit der Quersumme 8.' },
    { id: 'z-ziffernloecher', fam: 'loecher', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl gehört an die Stelle des Fragezeichens?' + eq(['8061 = 4', '3992 = 2', '7115 = 0', '6088 = ?']),
      a: 6, r: [2, 4, 0, 2, 0], ex: 'Gezählt werden die geschlossenen Löcher in den Ziffern: 0, 6 und 9 haben eins, 8 hat zwei. 6088: 1 + 1 + 2 + 2 = 6.' },
    { id: 'z-domino', fam: 'domino-pips', cat: 'Zahlen', type: 'number',
      q: 'Ein Dominospiel enthält jede Kombination von 0|0 bis 6|6 genau einmal – das sind 28 Steine. Wie viele Augen sind auf allen Steinen zusammen?',
      a: 168, r: [3, 2, 1, 2, 1], ex: 'Jede Zahl von 0 bis 6 kommt genau 8-mal vor (auf 7 Steinen, beim Pasch doppelt). 8 × (0 + 1 + … + 6) = 8 × 21 = 168.' },
    { id: 'z-endnullen', fam: 'trailing-zeros', cat: 'Zahlen', type: 'number',
      q: 'Multipliziere alle Zahlen von 1 bis 20 miteinander: 1 × 2 × 3 × … × 20. Mit wie vielen Nullen endet das Ergebnis?',
      a: 4, r: [2, 2, 2, 2, 1], ex: 'Jede Endnull braucht ein Paar 2 × 5. Zweien gibt es genug, Fünfen nur in 5, 10, 15 und 20 – also 4 Nullen.' },
    { id: 'z-erstes-m', fam: 'first-letter-m', cat: 'Zahlen', type: 'number',
      q: 'Du schreibst die Zahlen ab 1 der Reihe nach als deutsche Zahlwörter aus: eins, zwei, drei … Bei welcher Zahl schreibst du zum ersten Mal ein M?',
      a: 1000000, r: [2, 3, 1, 2, 0], ex: 'Kein Baustein bis 999 999 hat ein M (eins … zwölf, -zehn, -zig/-ßig, und, hundert, tausend). Das erste M steht in „eine Million“.' },
    { id: 'z-roemische-woerter', fam: 'roman-words', cat: 'Zahlen', type: 'number',
      q: 'Wie viel ist das?' + eq(['MIX − DIV = ?']),
      a: 505, r: [2, 4, 0, 2, 1], ex: 'Als römische Zahlen gelesen: MIX = 1000 + 9 = 1009, DIV = 500 + 4 = 504. 1009 − 504 = 505.' },
  ]);
})();

// ---- zahlen2a.js ----
(function () {
  const { seq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Paket zahlen2a – Zahlenfolgen und Zahleigenschaften (Teiler, Quadrat-/Kubikzahlen, Quersummen, gerade/ungerade).
  QUIZ_ADD([
    // ===== leicht =====
    { id: 'z2a-ziffern-treppe', fam: 'ziffern-treppe', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 22, 333, 4444, '?']),
      a: 55555, r: [1, 1, 0, 0, 0], ex: 'Die n-te Zahl besteht aus n-mal der Ziffer n: Nach viermal der 4 kommt fünfmal die 5, also 55555.' },
    { id: 'z2a-zwei-ungerade', fam: 'summe-zweier-ungerader', cat: 'Zahlen', type: 'choice',
      q: 'Du addierst zwei ungerade Zahlen. Was gilt für das Ergebnis immer?',
      opts: ['Es ist gerade', 'Es ist ungerade', 'Mal gerade, mal ungerade', 'Es ist größer als 10'],
      a: 0, r: [1, 1, 0, 0, 0], ex: 'Jede ungerade Zahl ist eine gerade Zahl plus 1. Zweimal „plus 1“ ergibt 2, also ist die Summe immer gerade – etwa 3 + 5 = 8 oder 1 + 1 = 2.' },
    { id: 'z2a-steckbrief-14', fam: 'zahl-steckbrief', cat: 'Zahlen', type: 'number',
      q: 'Ich bin eine Zahl zwischen 10 und 25. Ich bin gerade und durch 7 teilbar. Welche Zahl bin ich?',
      a: 14, r: [1, 0, 0, 1, 0], ex: 'Zwischen 10 und 25 sind 14 und 21 durch 7 teilbar – gerade ist nur 14.' },
    { id: 'z2a-groesste-quersumme', fam: 'quersumme-vergleich', cat: 'Zahlen', type: 'choice',
      q: 'Welche dieser Zahlen hat die größte Quersumme (Summe ihrer Ziffern)?',
      opts: ['99', '1000', '501', '810'],
      a: 0, r: [1, 0, 1, 1, 0], ex: '99 hat die Quersumme 9 + 9 = 18. Die größte Zahl 1000 hat nur die Quersumme 1, 501 hat 6 und 810 hat 9.' },
    { id: 'z2a-gerade-endziffer', fam: 'gerade-an-endziffer', cat: 'Zahlen', type: 'choice',
      q: 'Welche dieser Zahlen ist gerade?',
      opts: ['1234', '4321', '2341', '3421'],
      a: 0, r: [1, 0, 0, 0, 0], ex: 'Ob eine Zahl gerade ist, entscheidet nur ihre letzte Ziffer: 1234 endet auf 4. Die anderen drei enden auf 1 und sind ungerade.' },
    { id: 'z2a-teiler-36', fam: 'teiler-ausreisser', cat: 'Zahlen', type: 'choice',
      q: 'Durch welche Zahl lässt sich 36 <b>nicht</b> ohne Rest teilen?',
      opts: ['8', '9', '4', '6'],
      a: 0, r: [1, 0, 0, 1, 0], ex: '36 : 9 = 4, 36 : 4 = 9 und 36 : 6 = 6 gehen auf. 36 : 8 = 4 Rest 4.' },

    // ===== mittel =====
    { id: 'z2a-ungerade-summe', fam: 'summe-ungerader-zahlen', cat: 'Zahlen', type: 'number',
      q: 'Wie viel ergibt 1 + 3 + 5 + 7 + … + 19, also die Summe aller ungeraden Zahlen von 1 bis 19?',
      a: 100, r: [2, 1, 0, 2, 0], ex: 'Es sind zehn Zahlen, und je zwei von außen ergeben 20 (1 + 19, 3 + 17 …): 5 × 20 = 100. Allgemein ist die Summe der ersten n ungeraden Zahlen n², hier 10² = 100.' },
    { id: 'z2a-verdoppeln-minus-eins', fam: 'verdoppeln-minus-eins', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([2, 3, 5, 9, 17, '?']),
      a: 33, r: [1, 2, 0, 1, 0], ex: 'Jede Zahl ist das Doppelte der vorigen minus 1 (die Abstände 1, 2, 4, 8 verdoppeln sich): 2 × 17 − 1 = 33.' },
    { id: 'z2a-quadrat-endziffer', fam: 'quadrat-endziffer', cat: 'Zahlen', type: 'choice',
      q: 'Auf welche Ziffer kann eine Quadratzahl (1, 4, 9, 16, 25 …) niemals enden?',
      opts: ['7', '1', '6', '9'],
      a: 0, r: [1, 1, 1, 1, 1], ex: 'Die Endziffer einer Quadratzahl hängt nur von der Endziffer der Grundzahl ab: 0² bis 9² enden auf 0, 1, 4, 9, 6, 5, 6, 9, 4, 1. Eine 7 ist nie dabei – 1 (81), 6 (16) und 9 (49) dagegen schon.' },
    { id: 'z2a-kleinste-quersumme-20', fam: 'kleinste-zur-quersumme', cat: 'Zahlen', type: 'number',
      q: 'Welches ist die kleinste natürliche Zahl mit der Quersumme 20?',
      a: 299, r: [2, 1, 1, 1, 0], ex: 'Zweistellig geht höchstens 9 + 9 = 18. Dreistellig mit einer 1 vorne schafft man höchstens 1 + 9 + 9 = 19, also muss vorne die 2 stehen – mit 9 und 9 dahinter: 299.' },
    { id: 'z2a-vollkommene-zahl', fam: 'vollkommene-zahl', cat: 'Zahlen', type: 'number',
      q: 'Die Teiler von 6 ohne die 6 selbst sind 1, 2 und 3 – zusammen genau 6. Welche nächstgrößere Zahl ist ebenfalls genau die Summe ihrer Teiler ohne sich selbst?',
      a: 28, r: [3, 1, 0, 2, 0], ex: '1 + 2 + 4 + 7 + 14 = 28. Alle Zahlen von 7 bis 27 liegen daneben, etwa 12 mit 1 + 2 + 3 + 4 + 6 = 16.' },
    { id: 'z2a-primzahlen-zaehlen', fam: 'primzahlen-zaehlen', cat: 'Zahlen', type: 'number',
      q: 'Wie viele Primzahlen liegen zwischen 20 und 40?',
      a: 4, r: [2, 0, 1, 2, 1], ex: 'Es sind 23, 29, 31 und 37. Ungerade Zahlen wie 21, 27, 33, 39 (durch 3) oder 25 und 35 (durch 5) sind keine Primzahlen.' },
    { id: 'z2a-quadrat-steckbrief', fam: 'zahl-steckbrief', cat: 'Zahlen', type: 'number',
      q: 'Ich bin eine zweistellige Quadratzahl und gerade. Auch meine Quersumme ist eine Quadratzahl. Welche Zahl bin ich?',
      a: 36, r: [2, 1, 0, 2, 1], ex: 'Gerade zweistellige Quadratzahlen sind 16, 36 und 64. Ihre Quersummen sind 7, 9 und 10 – nur 9 = 3 × 3 ist eine Quadratzahl, also 36.' },

    // ===== schwer =====
    { id: 'z2a-wechsel-zahl-quadrat', fam: 'wechsel-zahl-quadrat', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 4, 3, 16, 5, 36, 7, '?']),
      a: 64, r: [1, 2, 2, 1, 1], ex: 'Jede Zahl gehört zu ihrer Platznummer: Auf ungeraden Plätzen steht die Platznummer selbst, auf geraden ihr Quadrat (2², 4², 6²). Platz 8 bekommt 8² = 64 – nicht 7² = 49.' },
    { id: 'z2a-primzahlen-plus-eins', fam: 'primzahlen-verschoben', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([3, 4, 6, 8, 12, 14, 18, 20, '?']),
      a: 24, r: [1, 2, 2, 1, 1], ex: 'Das sind die Primzahlen 2, 3, 5, 7, 11, 13, 17, 19, jeweils plus 1. Die nächste Primzahl ist 23, also kommt 24.' },
    { id: 'z2a-endziffer-ungerade', fam: 'endziffer-ungerades-produkt', cat: 'Zahlen', type: 'number',
      q: 'Du multiplizierst alle ungeraden Zahlen von 1 bis 99 miteinander: 1 × 3 × 5 × … × 99. Auf welche Ziffer endet das Ergebnis?',
      a: 5, r: [2, 2, 2, 1, 0], ex: 'Das Produkt enthält den Faktor 5, ist also durch 5 teilbar und endet auf 0 oder 5. Gerade ist es nicht (kein Faktor 2), also endet es auf 5.' },
    { id: 'z2a-kgv-bis-zehn', fam: 'kleinstes-gemeinsames-vielfaches', cat: 'Zahlen', type: 'number',
      q: 'Welches ist die kleinste Zahl, die sich durch jede der Zahlen von 1 bis 10 ohne Rest teilen lässt?',
      a: 2520, r: [2, 1, 1, 2, 1], ex: 'Es genügen die höchsten Potenzen der Primfaktoren: 8 (2³), 9 (3²), 5 und 7. 8 × 9 × 5 × 7 = 2520 – das Produkt aller Zahlen von 1 bis 10 wäre viel zu groß.' },
    { id: 'z2a-zahl-doppelt', fam: 'zahl-doppelt-schreiben', cat: 'Zahlen', type: 'number',
      q: 'Schreibe eine beliebige dreistellige Zahl zweimal hintereinander: Aus 472 wird 472472. Welches ist die größte Zahl, durch die das Ergebnis immer teilbar ist – egal, womit du beginnst?',
      a: 1001, r: [2, 2, 1, 1, 0], ex: 'Zweimal hintereinander schreiben heißt Zahl × 1000 + Zahl = Zahl × 1001, etwa 472472 = 472 × 1001 – also immer durch 1001 teilbar. Größer geht nicht: 100100 = 100 × 1001 und 101101 = 101 × 1001 haben als größten gemeinsamen Teiler genau 1001, weil 100 und 101 außer 1 keinen gemeinsamen Teiler haben.' },
    { id: 'z2a-meiste-teiler', fam: 'meiste-teiler', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl unter 30 hat die meisten Teiler (1 und die Zahl selbst mitgezählt)?',
      a: 24, r: [2, 1, 1, 2, 1], ex: '24 hat 8 Teiler: 1, 2, 3, 4, 6, 8, 12, 24. Keine andere Zahl unter 30 kommt auf so viele – 12, 18, 20 und 28 haben nur je 6.' },

    // ===== sehr schwer =====
    { id: 'z2a-plus-minus', fam: 'plus-minus-paritaet', cat: 'Zahlen', type: 'number',
      q: 'Setze zwischen die Zahlen 1 bis 10 jeweils ein Plus oder ein Minus: 1 ? 2 ? 3 ? … ? 10. Das Ergebnis soll möglichst nah an 0 liegen. Wie groß ist der kleinste mögliche Abstand zu 0?',
      a: 1, r: [2, 3, 2, 1, 0], ex: 'Mit lauter Plus ergibt sich die ungerade 55, und jedes Minus statt Plus zieht das Doppelte einer Zahl ab – das Ergebnis bleibt also immer ungerade und nie 0. Abstand 1 klappt: 1 + 2 + 3 + 4 + 5 + 6 + 7 − 8 − 9 − 10 = 1.' },
    { id: 'z2a-quadrate-rueckwaerts', fam: 'square-digits', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 4, 9, 61, 52, 63, 94, 46, '?']),
      a: 18, r: [2, 3, 2, 2, 1], ex: 'Es sind die Quadratzahlen 1, 4, 9, 16, 25, 36, 49, 64 – jeweils rückwärts geschrieben. Als Nächstes kommt 81, rückwärts also 18.' },
    { id: 'z2a-selbstbeschreibend', fam: 'selbstbeschreibende-zahl', cat: 'Zahlen', type: 'number',
      q: 'Ich bin fünfstellig. Meine Ziffern geben der Reihe nach an, wie oft die Ziffern 0, 1, 2, 3 und 4 in mir vorkommen. Welche Zahl bin ich?',
      a: 21200, r: [3, 3, 1, 2, 0], ex: 'Weil die Zahl fünf Ziffern hat, müssen ihre Ziffern zusammen 5 ergeben. In 21200 stehen zwei Nullen, eine Eins, zwei Zweien, keine Drei und keine Vier – genau das sagen die Ziffern 2, 1, 2, 0, 0. Eine andere fünfstellige Zahl schafft das nicht.' },
    { id: 'z2a-primzahl-palindrom', fam: 'primzahl-palindrom', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([2, 3, 5, 7, 11, 101, 131, '?']),
      a: 151, r: [2, 3, 1, 2, 1], ex: 'Es sind die Primzahlen, die rückwärts gelesen gleich bleiben. Zweistellige wie 22, 33 … 99 sind alle durch 11 teilbar, darum folgt auf 11 gleich 101; 111 = 3 × 37, 121 = 11 × 11 und 141 = 3 × 47 sind keine Primzahlen, 151 schon.' },
    { id: 'z2a-siebtel', fam: 'periode-eines-siebtels', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 4, 2, 8, 5, 7, '?']),
      a: 1, r: [1, 4, 1, 1, 1], ex: 'Das sind die Nachkommastellen von 1 : 7 = 0,142857142857… Die sechs Ziffern wiederholen sich immer wieder, also kommt die 1.' },
    { id: 'z2a-durch-quersumme', fam: 'durch-eigene-quersumme', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([6, 7, 8, 9, 10, 12, 18, 20, 21, 24, 27, 30, '?']),
      a: 36, r: [2, 3, 2, 2, 0], ex: 'Jede Zahl ist durch ihre eigene Quersumme teilbar (12 : 3, 20 : 2, 27 : 9). 33 fällt heraus, weil 33 : 6 nicht aufgeht – die nächste passende ist 36 : 9 = 4.' },
  ]);
})();

// ---- zahlen2b.js ----
(function () {
  // Paket zahlen2b – Alltagsrechnen mit Falle (Geld, Rabatte, Wechselgeld, Mengen, Rezepte,
  // Durchschnitt, Prozent-Intuition, Verhältnisse, Arbeit/Leistung). Keine Bilder.
  QUIZ_ADD([
    // ===== leicht =====
    { id: 'z2b-kaffee-budget', fam: 'geld-abrunden', cat: 'Zahlen', type: 'number',
      q: 'Ein Kaffee kostet 2,80 €. Wie viele Kaffees kannst du dir für 20 € höchstens kaufen?',
      a: 7, r: [1, 0, 1, 1, 0], ex: '7 Kaffees kosten 19,60 €, 8 Kaffees schon 22,40 € – also reicht das Geld für höchstens 7.' },
    { id: 'z2b-kaese-kilo', fam: 'kilopreis-hochrechnen', cat: 'Zahlen', type: 'number',
      q: '100 g Käse kosten 1,80 €. Wie viele Euro kostet ein ganzes Kilo dieses Käses?',
      a: 18, r: [1, 0, 0, 1, 0], ex: 'Ein Kilo sind 1000 g, also zehnmal 100 g: 10 × 1,80 € = 18 €.' },
    { id: 'z2b-pfand', fam: 'pfand-pro-flasche', cat: 'Zahlen', type: 'number',
      q: 'Du kaufst 6 Flaschen Saft zu je 0,75 €. Auf jede Flasche kommen noch 0,25 € Pfand. Wie viele Euro zahlst du insgesamt?',
      a: 6, r: [1, 0, 1, 1, 0], ex: 'Mit Pfand kostet jede Flasche 0,75 € + 0,25 € = 1 €, sechs Flaschen also 6 €.' },
    { id: 'z2b-wechselgeld-glatt', fam: 'change-cents', cat: 'Zahlen', type: 'number',
      q: 'Dein Einkauf kostet 7,80 €. Du gibst einen 10-€-Schein und zusätzlich 80 Cent. Wie viele Euro bekommst du zurück?',
      a: 3, r: [1, 0, 0, 1, 0], ex: 'Du gibst 10,80 €. 10,80 € − 7,80 € = 3 € – genau deshalb legt man die 80 Cent dazu.' },
    { id: 'z2b-pizza-sechstel', fam: 'bruch-gleichwertig', cat: 'Zahlen', type: 'choice',
      q: 'Was ist mehr Pizza: die Hälfte einer Pizza oder drei Sechstel derselben Pizza?',
      opts: ['Beides gleich viel', 'Die Hälfte', 'Drei Sechstel'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Drei Sechstel sind 3/6 = 1/2, also genau die Hälfte. Beide Mengen sind gleich groß.' },
    { id: 'z2b-zusammenlegen', fam: 'geld-gerecht-teilen', cat: 'Zahlen', type: 'number',
      q: 'Drei Freunde haben 4 €, 7 € und 13 €. Sie legen alles zusammen und teilen es gerecht auf. Wie viele Euro hat danach jeder?',
      a: 8, r: [1, 0, 0, 1, 0], ex: 'Zusammen sind es 4 + 7 + 13 = 24 €. Gerecht geteilt bekommt jeder 24 : 3 = 8 €.' },

    // ===== mittel =====
    { id: 'z2b-viererpack', fam: 'grosspackung-teurer', cat: 'Zahlen', type: 'number',
      q: 'Ein Joghurt kostet einzeln 45 Cent, im Viererpack 1,89 €. Du brauchst genau 4 Becher. Wie viele Cent zahlst du, wenn du so günstig wie möglich kaufst?',
      a: 180, r: [1, 0, 2, 1, 0], ex: 'Vier einzelne Becher kosten 4 × 45 = 180 Cent, das Viererpack 189 Cent. Einzeln ist hier billiger.' },
    { id: 'z2b-stundenlohn', fam: 'lohn-teilstunde', cat: 'Zahlen', type: 'number',
      q: 'Jana verdient 15 € pro Stunde. Wie viele Euro verdient sie für 2 Stunden und 20 Minuten Arbeit?',
      a: 35, r: [2, 0, 1, 1, 0], ex: '20 Minuten sind eine Drittelstunde, also 15 € : 3 = 5 €. Dazu 2 × 15 € = 30 € – zusammen 35 €.' },
    { id: 'z2b-elektriker', fam: 'angefangene-stunde', cat: 'Zahlen', type: 'number',
      q: 'Ein Elektriker berechnet 30 € Anfahrt und 40 € für jede angefangene Arbeitsstunde. Er arbeitet 2 Stunden und 10 Minuten. Wie viele Euro kostet das insgesamt?',
      a: 150, r: [2, 0, 2, 1, 0], ex: 'Die dritte Stunde ist angefangen und zählt voll: 3 × 40 € = 120 €, plus 30 € Anfahrt = 150 €.' },
    { id: 'z2b-maler', fam: 'arbeiter-tage', cat: 'Zahlen', type: 'number',
      q: '3 Maler streichen ein Haus in 12 Tagen. Wie viele Tage brauchen 4 Maler, die genauso schnell arbeiten, für das gleiche Haus?',
      a: 9, r: [2, 0, 2, 1, 0], ex: 'Das Haus braucht 3 × 12 = 36 Malertage. Auf 4 Maler verteilt sind das 36 : 4 = 9 Tage – mehr Maler, weniger Tage.' },
    { id: 'z2b-tank', fam: 'anteil-differenz', cat: 'Zahlen', type: 'number',
      q: 'Ein Tank ist zu einem Viertel voll. Nachdem du 30 Liter nachgefüllt hast, ist er zu drei Vierteln voll. Wie viele Liter passen in den vollen Tank?',
      a: 60, r: [2, 0, 1, 1, 0], ex: 'Von einem Viertel auf drei Viertel sind es zwei Viertel, also die Hälfte des Tanks. Die Hälfte sind 30 Liter, voll also 60 Liter.' },
    { id: 'z2b-ausgleichen', fam: 'differenz-halbieren', cat: 'Zahlen', type: 'number',
      q: 'Anna hat 20 € mehr als Ben. Wie viele Euro muss Anna Ben geben, damit beide gleich viel haben?',
      a: 10, r: [1, 1, 2, 0, 0], ex: 'Gibt Anna 10 € ab, hat sie 10 € weniger und Ben 10 € mehr – der Abstand von 20 € ist weg. Mit 20 € hätte Ben 20 € mehr als Anna.' },
    { id: 'z2b-sirup', fam: 'mischverhaeltnis-teile', cat: 'Zahlen', type: 'number',
      q: 'Sirup wird im Verhältnis 1 : 4 mit Wasser gemischt – 1 Teil Sirup auf 4 Teile Wasser. Wie viele Milliliter Sirup brauchst du für genau 1 Liter fertiges Getränk?',
      a: 200, r: [2, 0, 2, 1, 0], ex: '1 + 4 = 5 Teile ergeben 1 Liter, ein Teil sind also 1000 ml : 5 = 200 ml Sirup (dazu 800 ml Wasser).' },

    // ===== schwer =====
    { id: 'z2b-kino-gruppe', fam: 'mehr-kaufen-billiger', cat: 'Zahlen', type: 'number',
      q: 'Eine Kinokarte kostet 9 €. Wer mindestens 10 Karten auf einmal kauft, zahlt für jede Karte nur 7 €. Ihr seid zu acht. Wie viele Euro müsst ihr mindestens ausgeben, damit alle ins Kino kommen?',
      a: 70, r: [2, 2, 2, 1, 0], ex: '8 Karten kosten 8 × 9 € = 72 €. 10 Karten kosten nur 10 × 7 € = 70 € – zwei Karten mehr zu kaufen ist billiger.' },
    { id: 'z2b-doppelrabatt', fam: 'price-pm10', cat: 'Zahlen', type: 'number',
      q: 'Eine Jacke ist um 20 % reduziert. An der Kasse bekommst du auf den reduzierten Preis noch einmal 20 % Rabatt. Um wie viel Prozent ist die Jacke insgesamt billiger als ursprünglich?',
      a: 36, r: [2, 1, 2, 1, 0], ex: 'Aus 100 € werden erst 80 €, dann 80 % davon = 64 €. Gespart sind 36 %, nicht 40 % – der zweite Rabatt gilt auf den kleineren Preis.' },
    { id: 'z2b-hecke', fam: 'work-rate', cat: 'Zahlen', type: 'number',
      q: 'Ben schneidet eine Hecke allein in 4 Stunden. Zusammen mit Lea schafft er sie in 3 Stunden. Beide arbeiten gleichmäßig. Wie viele Stunden bräuchte Lea allein?',
      a: 12, r: [2, 1, 2, 1, 0], ex: 'Ben schafft pro Stunde 1/4 der Hecke, beide zusammen 1/3. Lea schafft also 1/3 − 1/4 = 1/12 pro Stunde und braucht allein 12 Stunden.' },
    { id: 'z2b-muffins', fam: 'engpass-zutat', cat: 'Zahlen', type: 'number',
      q: 'Ein Rezept für 12 Muffins braucht 3 Eier und 250 g Mehl. Du hast 5 Eier und 500 g Mehl, alles andere ist reichlich da. Wie viele Muffins kannst du höchstens backen, wenn du das Rezept passend umrechnest?',
      a: 20, r: [2, 1, 2, 1, 0], ex: 'Ein Ei reicht für 12 : 3 = 4 Muffins, 5 Eier also für 20. Das Mehl würde für 24 reichen – die Eier sind der Engpass.' },
    { id: 'z2b-kronkorken', fam: 'tausch-gegen-reste', cat: 'Zahlen', type: 'number',
      q: 'Bei einer Aktion bekommst du für 4 Kronkorken eine neue, volle Flasche Limo. Du kaufst 16 Flaschen. Wie viele Flaschen kannst du insgesamt trinken, wenn du jeden möglichen Kronkorken einlöst?',
      a: 21, r: [2, 1, 2, 1, 0], ex: '16 Kronkorken bringen 4 neue Flaschen, deren 4 Kronkorken noch eine: 16 + 4 + 1 = 21. Am Ende bleibt ein Kronkorken übrig.' },
    { id: 'z2b-mehr-inhalt', fam: 'pct-recover', cat: 'Zahlen', type: 'number',
      q: 'Eine Tafel Schokolade bekommt 25 % mehr Inhalt, der Preis bleibt gleich. Um wie viel Prozent ist der Preis pro Gramm gesunken?',
      a: 20, r: [2, 2, 3, 1, 0], ex: 'Statt 100 g gibt es 125 g zum selben Preis. Pro Gramm zahlst du 100/125 = 80 % des alten Preises – also 20 % weniger, nicht 25 %.' },
    { id: 'z2b-mauern', fam: 'arbeiter-tage', cat: 'Zahlen', type: 'number',
      q: '6 Arbeiter bauen in 4 Tagen 3 gleiche Mauern. Wie viele Tage brauchen 4 Arbeiter, die genauso schnell arbeiten, für 4 solche Mauern?',
      a: 8, r: [3, 1, 2, 2, 0], ex: '3 Mauern kosten 6 × 4 = 24 Arbeitertage, eine Mauer also 8. Für 4 Mauern sind es 32 Arbeitertage, mit 4 Arbeitern 32 : 4 = 8 Tage.' },

    // ===== sehr schwer =====
    { id: 'z2b-fahrradhaendler', fam: 'gewinn-verlust-gleich', cat: 'Zahlen', type: 'number',
      q: 'Ein Händler verkauft zwei Fahrräder für je 600 €. Am einen verdient er 20 % seines Einkaufspreises, am anderen verliert er 20 % seines Einkaufspreises. Wie viele Euro Verlust macht er insgesamt?',
      a: 50, r: [3, 2, 2, 2, 0], ex: 'Eingekauft hat er für 600 : 1,2 = 500 € und 600 : 0,8 = 750 €, zusammen 1250 €. Verkauft hat er für 1200 € – das sind 50 € Verlust.' },
    { id: 'z2b-pizza-flaeche', fam: 'flaeche-quadratisch', cat: 'Zahlen', type: 'number',
      q: 'Eine runde Pizza mit 20 cm Durchmesser kostet 8 €. Wie viele Euro müsste eine gleich dicke Pizza mit 30 cm Durchmesser kosten, damit du pro Quadratzentimeter genau gleich viel zahlst?',
      a: 18, r: [2, 2, 3, 1, 1], ex: 'Der Durchmesser wächst um das 1,5-Fache, die Fläche um 1,5 × 1,5 = 2,25. 8 € × 2,25 = 18 € – nicht 12 €.' },
    { id: 'z2b-kerzen', fam: 'kerzen-doppelt-so-lang', cat: 'Zahlen', type: 'number',
      q: 'Zwei gleich lange Kerzen werden gleichzeitig angezündet. Die eine brennt gleichmäßig in 3 Stunden ganz ab, die andere gleichmäßig in 2 Stunden. Nach wie vielen Minuten ist die eine zum ersten Mal genau doppelt so lang wie die andere?',
      a: 90, r: [3, 2, 2, 1, 0], ex: 'Nach t Stunden ist noch 1 − t/3 bzw. 1 − t/2 übrig. Aus 1 − t/3 = 2 · (1 − t/2) = 2 − t folgt 2t/3 = 1, also t = 1,5 Stunden = 90 Minuten: Dann ist noch die Hälfte bzw. ein Viertel übrig.' },
  ]);
})();

// ---- zahlen2c.js ----
(function () {
  const { seq, eq, svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- Hilfen ----------
  const T = (x, y, t, size = 16, extra = '') => `<text class="tx" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700"${extra ? ' ' + extra : ''}>${t}</text>`;

  // 7-Segment-Ziffern. Leuchtende Striche cyan, dunkle Striche nur schwach umrandet.
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function digit(x, y, d, { w = 40, h = 72, t = 8 } = {}) {
    const half = h / 2, l = half - 1.5 * t;
    const R = {
      a: [x + t, y, w - 2 * t, t], b: [x + w - t, y + t, t, l], c: [x + w - t, y + half + t / 2, t, l],
      d: [x + t, y + h - t, w - 2 * t, t], e: [x, y + half + t / 2, t, l], f: [x, y + t, t, l],
      g: [x + t, y + half - t / 2, w - 2 * t, t],
    };
    let s = '';
    for (const k of 'abcdefg') {
      const [rx, ry, rw, rh] = R[k];
      s += SEG[d].includes(k)
        ? `<rect class="shape c2" x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="2"/>`
        : `<rect class="ln" x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="2" opacity="0.18" style="stroke-width:1.5"/>`;
    }
    return s;
  }
  const display = (x, y, digits, gap = 16) => [...digits].map((d, i) => digit(x + i * (40 + gap), y, d)).join('');

  // Zahlenmauer: rows von unten nach oben, Einträge '' = leer.
  function wall(rows, bw = 50, bh = 34) {
    const n = rows[0].length, W = n * bw + 8;
    let s = '';
    rows.forEach((row, r) => {
      const y = 4 + (rows.length - 1 - r) * (bh + 4), x0 = 4 + r * bw / 2;
      row.forEach((v, i) => {
        const x = x0 + i * bw;
        s += `<rect class="cell" x="${x + 1}" y="${y}" width="${bw - 2}" height="${bh}" rx="4"/>`;
        if (v !== '') s += T(x + bw / 2, y + bh / 2 + 6, v, 17);
      });
    });
    return svg(`0 0 ${W} ${rows.length * (bh + 4) + 4}`, s);
  }

  // Formen für das Symbolgitter.
  function sym(k, cx, cy) {
    if (k === 'o') return `<circle class="shape c1" cx="${cx}" cy="${cy}" r="15"/>`;
    if (k === 's') return `<rect class="shape c2" x="${cx - 14}" y="${cy - 14}" width="28" height="28" rx="3"/>`;
    return `<polygon class="shape c3" points="${cx},${cy - 16} ${cx - 16},${cy + 13} ${cx + 16},${cy + 13}"/>`;
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 'z2c-roemisch-jahr', fam: 'roemisch-jahr-lesen', cat: 'Zahlen', type: 'number',
      q: 'Über der Tür eines alten Hauses steht in römischen Zahlzeichen das Baujahr: <b>MDCCCL</b>. In welchem Jahr wurde das Haus gebaut?',
      a: 1850, r: [1, 0, 0, 1, 1], ex: 'M = 1000, D = 500, CCC = 300, L = 50. Zusammen 1850.' },
    { id: 'z2c-acht-ohne-mitte', fam: 'segment-strich-aus', cat: 'Zahlen', type: 'number',
      q: 'Die Digitalanzeige zeigt eine 8. Jetzt geht nur der mittlere waagerechte Strich aus. Welche Ziffer ist dann zu sehen?',
      svg: svg('0 0 120 100', display(40, 14, '8')),
      a: 0, r: [1, 1, 0, 0, 0], ex: 'Ohne den mittleren Strich bleibt der äußere Rahmen aus sechs Strichen stehen – das ist die 0.' },
    { id: 'z2c-lampen-code', fam: 'lampen-code', cat: 'Zahlen', type: 'number',
      q: 'Jede Lampe hat den Wert, der darunter steht. Die Zahl ergibt sich, wenn man die Werte aller leuchtenden (gelben) Lampen addiert. Welche Zahl zeigen die Lampen?',
      svg: svg('0 0 270 96', [16, 8, 4, 2, 1].map((v, i) => {
        const cx = 31 + i * 52, on = [1, 0, 1, 0, 1][i];
        return (on ? `<circle class="shape c3" cx="${cx}" cy="36" r="20"/>` : `<circle class="ln" cx="${cx}" cy="36" r="20"/>`) + T(cx, 86, v, 18);
      }).join('')),
      a: 21, r: [1, 0, 0, 1, 0], ex: 'Es leuchten die Lampen mit 16, 4 und 1: 16 + 4 + 1 = 21.' },
    { id: 'z2c-strichliste', fam: 'strichliste', cat: 'Zahlen', type: 'number',
      q: 'Ida und Ben zählen vorbeifahrende Autos mit einer Strichliste. Jedes Bündel aus vier Strichen mit Querstrich steht für 5. Wie viele Autos haben beide zusammen gezählt?',
      svg: (() => {
        let s = '';
        const row = (y, label, bundles, rest) => {
          s += `<text class="tx" x="4" y="${y + 26}" font-size="17" font-weight="700">${label}</text>`;
          let x = 58;
          for (let b = 0; b < bundles; b++) {
            for (let k = 0; k < 4; k++) s += `<line class="ln" x1="${x + k * 9}" y1="${y}" x2="${x + k * 9}" y2="${y + 36}"/>`;
            s += `<line class="ln" x1="${x - 5}" y1="${y + 30}" x2="${x + 32}" y2="${y + 6}"/>`;
            x += 50;
          }
          for (let k = 0; k < rest; k++) s += `<line class="ln" x1="${x + k * 9}" y1="${y}" x2="${x + k * 9}" y2="${y + 36}"/>`;
        };
        row(8, 'Ida', 3, 2); row(64, 'Ben', 2, 4);
        return svg('0 0 260 112', s);
      })(),
      a: 31, r: [1, 0, 0, 1, 0], ex: 'Ida: 3 Bündel und 2 Striche = 17. Ben: 2 Bündel und 4 Striche = 14. Zusammen 31.' },
    { id: 'z2c-handytastatur', fam: 'handytastatur', cat: 'Zahlen', type: 'number',
      q: 'Auf dieser Telefontastatur stehen Buchstaben auf den Zifferntasten. Welche vier Ziffern tippst du für das Wort <b>ESEL</b>?',
      svg: (() => {
        const L = { 1: '', 2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ' };
        let s = '';
        for (let d = 1; d <= 9; d++) {
          const c = (d - 1) % 3, r = Math.floor((d - 1) / 3), x = 6 + c * 80, y = 6 + r * 58;
          s += `<rect class="cell" x="${x}" y="${y}" width="72" height="50" rx="8"/>`;
          s += T(x + 36, y + 26, d, 22);
          if (L[d]) s += T(x + 36, y + 44, L[d], 13);
        }
        return svg('0 0 250 182', s);
      })(),
      a: 3735, r: [2, 0, 0, 1, 0], ex: 'E liegt auf der 3, S auf der 7, E wieder auf der 3 und L auf der 5: 3735.' },
    { id: 'z2c-hundertertafel-unter', fam: 'hundertertafel', cat: 'Zahlen', type: 'number',
      q: 'In der Hundertertafel stehen die Zahlen 1 bis 100 in zehn Zeilen: oben 1 bis 10, darunter 11 bis 20 und so weiter. Welche Zahl steht direkt unter der 47?',
      a: 57, r: [1, 0, 0, 1, 0], ex: 'Jede Zeile hat 10 Zahlen, eine Zeile tiefer ist also immer 10 mehr: 47 + 10 = 57.' },

    // ===== mittel =====
    { id: 'z2c-stern-ziffer', fam: 'symbol-ziffern', cat: 'Zahlen', type: 'number',
      q: 'Jedes Zeichen steht für eine Ziffer, verschiedene Zeichen für verschiedene Ziffern. ●★ ist eine zweistellige Zahl. Welche?' + eq(['★ + ★ + ★ = ●★']),
      a: 15, r: [2, 2, 0, 1, 0], ex: 'Dreimal ★ muss wieder auf die Ziffer ★ enden – das gilt nur für 0 und 5. Mit ★ = 0 wäre auch ● = 0: Dann hätten zwei verschiedene Zeichen dieselbe Ziffer, und 00 ist keine zweistellige Zahl. Also 5 + 5 + 5 = 15.' },
    { id: 'z2c-hundertertafel-plus', fam: 'hundertertafel', cat: 'Zahlen', type: 'number',
      q: 'Aus der Hundertertafel (1 bis 100, zehn Zahlen pro Zeile) wird ein Plus aus fünf Feldern ausgeschnitten. In der Mitte steht 56. Wie groß ist die Summe aller fünf Zahlen?',
      svg: (() => {
        let s = '';
        [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]].forEach(([c, r]) => {
          s += `<rect class="cell" x="${4 + c * 52}" y="${4 + r * 52}" width="48" height="48" rx="4"/>`;
          if (c === 1 && r === 1) s += T(4 + 52 + 24, 4 + 52 + 31, 56, 20);
        });
        return svg('0 0 164 164', s);
      })(),
      a: 280, r: [2, 1, 0, 1, 0], ex: 'Oben 46, unten 66, links 55, rechts 57. Je zwei gegenüberliegende Zahlen ergeben zusammen 112 = 2 × 56, insgesamt also 5 × 56 = 280.' },
    { id: 'z2c-segmente-umschalten', fam: 'segment-umschalten', cat: 'Zahlen', type: 'number',
      q: 'Die Anzeige springt von 19 auf 20. Wie viele Striche ändern sich dabei – gehen also an oder aus?',
      svg: svg('0 0 300 100', display(6, 14, '19') + `<line class="hand" x1="122" y1="50" x2="170" y2="50" stroke-width="4"/><polygon class="accent" points="178,50 166,42 166,58"/>` + display(190, 14, '20')),
      a: 7, r: [2, 1, 0, 2, 0], ex: 'Von 1 auf 2 gehen 4 Striche an und einer aus (5 Änderungen). Von 9 auf 0 geht der mittlere aus und unten links einer an (2). Zusammen 7.' },
    { id: 'z2c-symbolgitter', fam: 'symbolgitter-summen', cat: 'Zahlen', type: 'number',
      q: 'Jede Form steht für eine Zahl. Am Rand stehen die Summen der Zeilen und Spalten. Welche Zahl gehört an die Stelle des Fragezeichens?',
      svg: (() => {
        const G = [['o', 'o', 't'], ['s', 't', 't'], ['o', 's', 's']];
        const rs = [10, 11, '?'], cs = [15, 13, 11];
        let s = '';
        G.forEach((row, r) => row.forEach((k, c) => {
          s += `<rect class="ln" x="${6 + c * 52}" y="${6 + r * 52}" width="52" height="52" opacity="0.35"/>`;
          s += sym(k, 32 + c * 52, 32 + r * 52);
        }));
        rs.forEach((v, r) => { s += T(190, 39 + r * 52, v, 20); });
        cs.forEach((v, c) => { s += T(32 + c * 52, 190, v, 20); });
        return svg('0 0 220 200', s);
      })(),
      a: 18, r: [2, 1, 0, 2, 0], ex: 'Alle Zeilen zusammen ergeben dasselbe wie alle Spalten: 15 + 13 + 11 = 39, also ? = 39 − 10 − 11 = 18. (Kreis 4, Dreieck 2, Quadrat 7.)' },
    { id: 'z2c-jahr-verschiedene-ziffern', fam: 'jahr-verschiedene-ziffern', cat: 'Zahlen', type: 'number',
      q: 'In der Jahreszahl 2026 kommt die 2 doppelt vor. Welches ist das nächste Jahr nach 2026, in dem alle vier Ziffern verschieden sind?',
      a: 2031, r: [2, 1, 1, 1, 0], ex: '2027, 2028 und 2029 haben noch zwei Zweien, 2030 hat zwei Nullen. 2031 hat die vier verschiedenen Ziffern 2, 0, 3 und 1.' },
    { id: 'z2c-zifferblatt-ziffern', fam: 'book-digits', cat: 'Zahlen', type: 'number',
      q: 'Auf einem Zifferblatt stehen die Zahlen 1 bis 12. Wie viele <b>Ziffern</b> sind das insgesamt?',
      a: 15, r: [1, 1, 2, 1, 0], ex: '1 bis 9 haben je eine Ziffer (9), 10, 11 und 12 je zwei (6). Zusammen 15 Ziffern, nicht 12.' },
    { id: 'z2c-zahlenstrahl', fam: 'zahlenstrahl-ablesen', cat: 'Zahlen', type: 'number',
      q: 'Auf diesem Zahlenstrahl haben alle Striche denselben Abstand. Auf welche Zahl zeigt der Pfeil?',
      svg: (() => {
        let s = '<line class="ln" x1="10" y1="64" x2="270" y2="64"/>';
        for (let i = 0; i <= 10; i++) s += `<line class="ln" x1="${20 + i * 24}" y1="54" x2="${20 + i * 24}" y2="74"/>`;
        s += T(68, 96, 40, 17) + T(164, 96, 60, 17);
        s += `<line class="hand" x1="236" y1="26" x2="236" y2="44" stroke-width="4"/><polygon class="accent" points="236,52 228,40 244,40"/>` + T(236, 20, '?', 18);
        return svg('0 0 280 106', s);
      })(),
      a: 75, r: [2, 1, 1, 1, 0], ex: 'Von 40 bis 60 sind es vier Abstände, ein Abstand ist also 5 (nicht 10). Der Pfeil steht drei Striche rechts von 60: 60 + 3 × 5 = 75.' },

    // ===== schwer =====
    { id: 'z2c-tacho-palindrom', fam: 'tacho-palindrom', cat: 'Zahlen', type: 'number',
      q: 'Der Kilometerzähler eines Autos zeigt 39993 – vorwärts und rückwärts gelesen dieselbe Zahl. Nach wie vielen weiteren Kilometern zeigt er zum ersten Mal wieder eine solche Zahl?',
      a: 11, r: [2, 1, 2, 1, 0], ex: 'Die nächste Zahl, die rückwärts gleich bleibt, ist 40004. 40004 − 39993 = 11 Kilometer.' },
    { id: 'z2c-sechzehn-siebzehn', fam: 'zahlwort-schreibweise', cat: 'Zahlen', type: 'number',
      q: 'Schreibe die Zahlen 16 und 17 in richtiger Rechtschreibung als Wörter aus. Wie viele Buchstaben haben beide Wörter zusammen?',
      a: 16, r: [2, 1, 2, 1, 1], ex: 'Es heißt „sechzehn“ (ohne s in der Mitte) und „siebzehn“ (ohne en) – je 8 Buchstaben, zusammen 16.' },
    { id: 'z2c-zahlenschloss', fam: 'zahlenschloss-klicks', cat: 'Zahlen', type: 'number',
      q: 'Ein Schloss hat vier Rädchen mit den Ziffern 0 bis 9 im Kreis. Ein Klick dreht ein Rädchen um eine Ziffer vor oder zurück. Es zeigt 0000. Wie viele Klicks brauchst du mindestens für 9182?',
      a: 6, r: [2, 2, 2, 1, 0], ex: 'Rückwärts ist die 9 nur einen Klick von der 0 entfernt, die 8 zwei. Also 1 + 1 + 2 + 2 = 6 Klicks statt 9 + 1 + 8 + 2 = 20.' },
    { id: 'z2c-roemisch-laengstes-jahr', fam: 'roemisch-laengste', cat: 'Zahlen', type: 'number',
      q: 'Welches Jahr von 1000 bis 2026 hat in der üblichen römischen Schreibweise (z. B. 1990 = MCMXC) die meisten Zeichen?',
      a: 1888, r: [2, 2, 1, 2, 1], ex: 'Jede Stelle wird bei der 8 am längsten: VIII, LXXX und DCCC haben je 4 Zeichen. 1888 = MDCCCLXXXVIII mit 13 Zeichen.' },
    { id: 'z2c-segment-spiegel', fam: 'segment-spiegel', cat: 'Zahlen', type: 'number',
      q: 'Du hältst diese Digitalanzeige vor einen Spiegel (gestrichelte Linie). Welche Zahl liest du im Spiegelbild?',
      svg: svg('0 0 260 100', display(6, 14, '2508', 14) + `<line class="ln" x1="236" y1="4" x2="236" y2="96" stroke-dasharray="6 6"/>`),
      a: 8025, r: [2, 2, 1, 2, 0], ex: 'Im Spiegel kehrt sich die Reihenfolge um, und jede Ziffer wird seitenverkehrt: Aus der 2 wird eine 5, aus der 5 eine 2, 0 und 8 bleiben. 2508 wird so zu 8025.' },
    { id: 'z2c-ziffern-legen', fam: 'ziffern-anordnen', cat: 'Zahlen', type: 'number',
      q: 'Du hast vier Ziffernkärtchen: 2, 0, 2 und 6. Wie viele verschiedene vierstellige Zahlen kannst du damit legen, wenn du jedes Kärtchen benutzt? Eine Zahl darf nicht mit 0 beginnen.',
      a: 9, r: [2, 1, 2, 2, 0], ex: 'Vorne die 6: 6022, 6202, 6220. Vorne eine 2: 2026, 2062, 2206, 2260, 2602, 2620. Zusammen 9 – die beiden Zweien sind gleich.' },
    { id: 'z2c-buchstaben-ziffern', fam: 'symbol-ziffern', cat: 'Zahlen', type: 'number',
      q: 'Jeder Buchstabe steht für eine Ziffer, verschiedene Buchstaben für verschiedene Ziffern. Keine Zahl beginnt mit 0. Welche Zahl ist CBC?' + eq(['AA + BB = CBC']),
      a: 121, r: [2, 2, 1, 2, 0], ex: 'Zwei zweistellige Zahlen ergeben weniger als 200, also C = 1. Aus 11 × A + 11 × B = 101 + 10 × B wird 11 × A + B = 101. Da B höchstens 9 ist, muss A = 9 sein, also B = 2. Probe: 99 + 22 = 121.' },

    // ===== sehr schwer =====
    { id: 'z2c-roemisch-palindrom', fam: 'roemisch-palindrom', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([1, 2, 3, 5, 10, 19, 20, 30, '?']),
      a: 50, r: [2, 4, 1, 2, 1], ex: 'Zahlen, deren römische Schreibweise rückwärts gelesen gleich bleibt: I, II, III, V, X, XIX, XX, XXX – und als Nächstes L = 50.' },
    { id: 'z2c-zahlwort-kette', fam: 'zahlwort-kette', cat: 'Zahlen', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([777, 29, 14, 8, 4, '?']),
      a: 4, r: [2, 4, 3, 1, 0], ex: 'Jede Zahl gibt an, wie viele Buchstaben das Zahlwort davor hat: siebenhundertsiebenundsiebzig (29), neunundzwanzig (14), vierzehn (8), acht (4) – und „vier“ hat wieder 4.' },
    { id: 'z2c-tastenfeld-vertauscht', fam: 'tastenfeld-vertauscht', cat: 'Zahlen', type: 'number',
      q: 'Lena kennt ihren Code 1478 nur als Fingerbewegung auf dem Tastenfeld eines Telefons. Sie tippt genau dieselbe Bewegung auf einem Taschenrechner. Welche Zahl erscheint auf dem Rechner?',
      a: 7412, r: [2, 3, 2, 1, 1], ex: 'Beim Telefon ist 1 2 3 die oberste Reihe, beim Taschenrechner 7 8 9. Oben links ist also die 7 statt der 1: Aus 1, 4, 7, 8 wird 7, 4, 1, 2.' },
    { id: 'z2c-mauer-maximum', fam: 'number-wall', cat: 'Zahlen', type: 'number',
      q: 'In dieser Zahlenmauer ist jeder Stein die Summe der beiden darunter. Unten kommen die Zahlen 1 bis 5 in beliebiger Reihenfolge hinein. Welche Zahl kann oben höchstens stehen?',
      svg: wall([['', '', '', '', ''], ['', '', '', ''], ['', '', ''], ['', ''], ['']], 46, 30),
      a: 61, r: [3, 3, 1, 2, 0], ex: 'Die unteren Steine zählen von links nach rechts 1-, 4-, 6-, 4- und 1-mal zur Spitze. Die 5 gehört in die Mitte, 4 und 3 daneben: 6 × 5 + 4 × 4 + 4 × 3 + 2 + 1 = 61.' },
    { id: 'z2c-ziffern-produkt', fam: 'ziffern-produkt-maximum', cat: 'Zahlen', type: 'number',
      q: 'Setze die Ziffern 1, 2, 3, 4 und 5 – jede genau einmal – in die Kästchen ein. Wie groß kann das Ergebnis höchstens werden?' + eq(['□□□ × □□']),
      a: 22412, r: [3, 2, 2, 2, 0], ex: 'Die beiden größten Ziffern gehören nach vorn, aber auf beide Zahlen verteilt: 431 × 52 = 22412. Knapp dahinter liegt 521 × 43 = 22403, und 543 × 21 ergibt nur 11403.' },
    { id: 'z2c-groesste-quersumme-10', fam: 'groesste-zahl-quersumme', cat: 'Zahlen', type: 'number',
      q: 'Gesucht ist die größte Zahl, deren Ziffern alle verschieden sind und zusammen genau 10 ergeben. Welche Zahl ist es?',
      a: 43210, r: [3, 2, 2, 2, 0], ex: 'Mehr Stellen schlagen große Ziffern. Sechs verschiedene Ziffern ergeben schon mindestens 0 + 1 + 2 + 3 + 4 + 5 = 15 – zu viel. Fünf ergeben mindestens 0 + 1 + 2 + 3 + 4 = 10 – genau passend. Absteigend sortiert: 43210 (nicht 910).' },
  ]);
})();

// ---- zeit.js ----
(function () {
  const { seq } = (typeof window !== 'undefined' ? window : globalThis).QSVG;
  QUIZ_ADD([
    // ===== leicht =====
    { id: 't-week-hours', fam: 'woche-stunden', cat: 'Zeit', type: 'number',
      q: 'Wie viele Stunden hat eine Woche?',
      a: 168, r: [1, 0, 0, 1, 0], ex: '7 × 24 Stunden = 168 Stunden.' },
    { id: 't-feb-2028', fam: 'februar-schaltjahr', cat: 'Zeit', type: 'choice',
      q: 'Wie viele Tage hat der Februar im Jahr 2028?',
      opts: ['29', '28', '30', '31'], a: 0, r: [1, 0, 0, 0, 1],
      ex: '2028 ist durch 4 teilbar – ein Schaltjahr. Der Februar hat 29 Tage.' },
    { id: 't-train-minutes', fam: 'fahrzeit-minuten', cat: 'Zeit', type: 'number',
      q: 'Ein Zug fährt um 14:48 Uhr ab und kommt um 15:13 Uhr an. Wie viele Minuten dauert die Fahrt?',
      a: 25, r: [1, 0, 1, 1, 0], ex: '12 Minuten bis 15:00 Uhr, dann noch 13 Minuten: 25 Minuten.' },
    { id: 't-1740', fam: '24h-stundenzeiger', cat: 'Zeit', type: 'choice',
      q: 'Eine Digitaluhr zeigt 17:40. Wo steht der kleine Stundenzeiger auf einer Zeigeruhr?',
      opts: ['Zwischen 5 und 6', 'Zwischen 7 und 8', 'Genau auf der 5', 'Zwischen 6 und 7'], a: 0, r: [1, 0, 1, 1, 0],
      ex: '17 Uhr ist 5 Uhr nachmittags. Um 17:40 Uhr steht der Stundenzeiger zwischen 5 und 6 – schon zwei Drittel des Weges zur 6.' },
    { id: 't-month-plus', fam: 'monat-plus', cat: 'Zeit', type: 'choice',
      q: 'Welcher Monat ist 8 Monate nach dem Juli?',
      opts: ['März', 'Februar', 'April', 'Januar'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'August (1), September, Oktober, November, Dezember (5), Januar, Februar, März (8).' },
    { id: 't-stopwatch', fam: 'stoppuhr-sekunden', cat: 'Zeit', type: 'number',
      q: 'Eine Stoppuhr zeigt <b>1:45</b> (Minuten:Sekunden). Wie viele Sekunden sind das insgesamt?',
      a: 105, r: [1, 0, 1, 1, 0], ex: 'Eine Minute sind 60 Sekunden: 60 + 45 = 105 (nicht 145).' },
    { id: 't-xmas-silvester', fam: 'feiertag-abstand', cat: 'Zeit', type: 'number',
      q: 'Wie viele Tage nach Heiligabend (24. Dezember) ist Silvester (31. Dezember)?',
      a: 7, r: [1, 0, 1, 1, 0], ex: '31 − 24 = 7 – Silvester ist genau eine Woche nach Heiligabend.' },
    { id: 't-recipe', fam: 'rezept-skalieren', cat: 'Logik', type: 'number',
      q: 'Ein Kuchenrezept für 4 Personen braucht 300 g Mehl. Wie viel Gramm Mehl brauchst du für 6 Personen?',
      a: 450, r: [2, 0, 0, 1, 0], ex: 'Pro Person 75 g. 6 × 75 g = 450 g.' },
    { id: 't-bike', fam: 'tempo-minuten', cat: 'Zeit', type: 'number',
      q: 'Eine Radfahrerin fährt gleichmäßig 18 km pro Stunde. Wie viele Minuten braucht sie für 3 km?',
      a: 10, r: [2, 0, 0, 1, 0], ex: '18 km in 60 Minuten heißt 3 km in 10 Minuten (ein Sechstel).' },
    { id: 't-weekday-13', fam: 'wochentag-13', cat: 'Zeit', type: 'choice',
      q: 'Ein Monat beginnt an einem Sonntag. Auf welchen Wochentag fällt der 13.?',
      opts: ['Freitag', 'Samstag', 'Donnerstag', 'Sonntag'], a: 0, r: [1, 1, 0, 1, 0],
      ex: 'Der 1. und der 8. sind Sonntage, also ist der 13. fünf Tage nach dem 8.: Freitag.' },

    // ===== mittel =====
    { id: 't-bedtime', fam: 'schlafenszeit', cat: 'Zeit', type: 'choice',
      q: 'Dein Wecker klingelt um 6:40 Uhr. Du willst 8 Stunden schlafen und brauchst 15 Minuten zum Einschlafen. Wann musst du ins Bett?',
      opts: ['22:25 Uhr', '22:55 Uhr', '22:40 Uhr', '23:25 Uhr'], a: 0, r: [2, 0, 1, 1, 0],
      ex: '8 Stunden vor 6:40 Uhr ist 22:40 Uhr, 15 Minuten früher: 22:25 Uhr.' },
    { id: 't-1000-days', fam: 'wochentag-plus-n', cat: 'Zeit', type: 'choice',
      q: 'Heute ist Montag. Welcher Wochentag ist in 1000 Tagen?',
      opts: ['Sonntag', 'Montag', 'Samstag', 'Dienstag'], a: 0, r: [2, 1, 0, 1, 0],
      ex: '1000 = 142 × 7 + 6. Montag plus 6 Tage ist Sonntag.' },
    { id: 't-slow-clock', fam: 'nachgehende-uhr', cat: 'Zeit', type: 'choice',
      q: 'Eine Uhr geht pro Stunde 2 Minuten nach. Um 8:00 Uhr wird sie richtig gestellt. Was zeigt sie, wenn es wirklich 14:00 Uhr ist?',
      opts: ['13:48 Uhr', '14:12 Uhr', '13:58 Uhr', '13:52 Uhr'], a: 0, r: [2, 0, 1, 1, 0],
      ex: '6 Stunden × 2 Minuten = 12 Minuten zu wenig: 13:48 Uhr.' },
    { id: 't-lap', fam: 'rundenzeit', cat: 'Zeit', type: 'number',
      q: 'Eine Läuferin läuft 5 Runden. Nach Runde 3 zeigt ihre Stoppuhr 6:00, nach Runde 5 zeigt sie 10:30 (Minuten:Sekunden). Wie viele Sekunden brauchte sie im Schnitt für Runde 4 und 5?',
      a: 135, r: [2, 0, 1, 2, 0], ex: 'Für die zwei Runden: 4:30 = 270 Sekunden. Pro Runde 135 Sekunden.' },
    { id: 't-days-until-xmas', fam: 'tage-bis', cat: 'Zeit', type: 'number',
      q: 'Heute ist der 1. November. In wie vielen Tagen ist Heiligabend (24. Dezember)?',
      a: 53, r: [2, 0, 1, 2, 0], ex: 'Bis zum 1. Dezember sind es 30 Tage (der November hat 30), dann noch 23 Tage: 53.' },
    { id: 't-months-backward', fam: 'monate-rueckwaerts', cat: 'Zeit', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['D', 'N', 'O', 'S', 'A', 'J', 'J', '?']),
      a: 'M', letters: true, r: [1, 2, 0, 1, 0],
      ex: 'Die Monate rückwärts: Dezember, November, Oktober, September, August, Juli, Juni – Mai.' },
    { id: 't-timezone-ny', fam: 'zeitzone-ankunft', cat: 'Zeit', type: 'choice',
      q: 'Ein Flug startet in Berlin um 10:00 Uhr Ortszeit und ist 9 Stunden unterwegs. In New York ist es 6 Stunden früher als in Berlin. Wie spät ist es in New York bei der Landung?',
      opts: ['13:00 Uhr', '19:00 Uhr', '16:00 Uhr', '7:00 Uhr'], a: 0, r: [2, 1, 1, 1, 0],
      ex: 'Bei der Landung ist es in Berlin 19:00 Uhr. In New York 6 Stunden früher: 13:00 Uhr.' },
    { id: 't-mondays-30', fam: 'wochentage-im-monat', cat: 'Zeit', type: 'number',
      q: 'Ein Monat mit 30 Tagen beginnt an einem Samstag. Wie viele <b>Montage</b> hat er?',
      a: 4, r: [2, 1, 1, 1, 0], ex: 'Montage sind der 3., 10., 17. und 24. – der 31. existiert nicht. Fünfmal kommen nur Samstag und Sonntag vor.' },
    { id: 't-bundle', fam: 'drei-fuer-zwei', cat: 'Logik', type: 'number',
      q: 'Angebot „Nimm 3, zahl 2“: Ein Joghurt kostet 0,60 €. Du nimmst 7 Becher. Wie viele <b>Cent</b> zahlst du?',
      a: 300, r: [2, 1, 1, 1, 0], ex: 'Zweimal 3 Becher (je 2 bezahlt) plus 1 einzelner: 5 × 60 Cent = 300 Cent.' },
    { id: 't-100-days', fam: 'datum-plus-100', cat: 'Zeit', type: 'choice',
      q: 'Heute ist der 1. März. Welches Datum ist in 100 Tagen?',
      opts: ['9. Juni', '10. Juni', '8. Juni', '1. Juni'], a: 0, r: [2, 0, 1, 2, 1],
      ex: 'März 31 + April 30 + Mai 31 = 92 Tage bis zum 1. Juni. Noch 8 Tage weiter: 9. Juni.' },
    { id: 't-stopped-clock', fam: 'stehende-uhr', cat: 'Logik', type: 'number',
      q: 'Eine Zeigeruhr ist stehen geblieben. Wie oft an einem ganzen Tag (24 Stunden) zeigt sie trotzdem die richtige Uhrzeit?',
      a: 2, r: [1, 2, 1, 0, 0], ex: 'Die Zeiger stehen fest – die gezeigte Zeit kommt an einem Tag zweimal vor (vormittags und abends).' },
    { id: 't-five-days-ago', fam: 'kette-vergangenheit', cat: 'Zeit', type: 'choice',
      q: 'Vor fünf Tagen war der Tag nach Donnerstag. Welcher Tag ist heute?',
      opts: ['Mittwoch', 'Dienstag', 'Donnerstag', 'Montag'], a: 0, r: [2, 0, 1, 1, 0],
      ex: 'Vor fünf Tagen war Freitag. Freitag plus 5 Tage ist Mittwoch.' },
    { id: 't-feb29-birthday', fam: 'schalttag-geburtstag', cat: 'Zeit', type: 'number',
      q: 'Lena wurde am 29. Februar 2008 geboren. Wie oft konnte sie bis Ende 2026 an einem echten 29. Februar Geburtstag feiern (Geburtstag selbst nicht mitgezählt)?',
      a: 4, r: [2, 1, 1, 1, 1], ex: 'Schaltjahre nach 2008 bis 2026: 2012, 2016, 2020, 2024 – also 4-mal.' },
    { id: 't-litre-cube', fam: 'kubikmeter-liter', cat: 'Logik', type: 'number',
      q: 'Wie viele Liter Wasser passen in einen Würfel mit 1 m Kantenlänge?',
      a: 1000, r: [1, 1, 2, 0, 1], ex: '1 Liter ist ein Würfel mit 10 cm Kante. In 1 m passen 10 × 10 × 10 = 1000 solcher Würfel.' },
    { id: 't-advent-doors', fam: 'einschliesslich-zaehlen', cat: 'Zeit', type: 'number',
      q: 'Du öffnest an jedem Tag vom 5. bis einschließlich 20. Dezember ein Türchen deines Adventskalenders. Wie viele Türchen sind das?',
      a: 16, r: [1, 1, 2, 1, 0], ex: '20 − 5 = 15, aber der 5. zählt mit: 16 Türchen.' },
    { id: 't-cuckoo', fam: 'kuckucksuhr', cat: 'Zeit', type: 'number',
      q: 'Eine Kuckucksuhr ruft zu jeder vollen Stunde so oft, wie es Uhr ist (1 bis 12), und zu jeder halben Stunde einmal. Wie oft ruft sie an einem ganzen Tag?',
      a: 180, r: [2, 1, 1, 2, 0], ex: '1 + 2 + … + 12 = 78, zweimal am Tag = 156. Dazu 24 halbe Stunden: 180.' },
    { id: 't-new-year-age', fam: 'silvester-geburt', cat: 'Zeit', type: 'number',
      q: 'Max wurde am 31. Dezember 2010 geboren. Wie viele Jahre alt ist er am 1. Januar 2012?',
      a: 1, r: [1, 1, 2, 1, 0], ex: 'Seinen ersten Geburtstag hatte er am 31.12.2011 – am Tag danach ist er 1 Jahr alt, nicht 2.' },

    // ===== schwer =====
    { id: 't-year-later', fam: 'wochentag-ein-jahr', cat: 'Zeit', type: 'choice',
      q: 'Der 10. Mai 2027 ist ein Montag. Welcher Wochentag ist der 10. Mai 2028?',
      opts: ['Mittwoch', 'Dienstag', 'Montag', 'Donnerstag'], a: 0, r: [2, 1, 2, 1, 1],
      ex: 'Dazwischen liegt der 29. Februar 2028: 366 Tage = 52 Wochen + 2 Tage. Montag + 2 = Mittwoch.' },
    { id: 't-chain-day-before', fam: 'kette-tag-nach-tag-vor', cat: 'Zeit', type: 'choice',
      q: 'Der Tag nach dem Tag vor gestern ist Mittwoch. Welcher Tag ist heute?',
      opts: ['Donnerstag', 'Mittwoch', 'Freitag', 'Dienstag'], a: 0, r: [2, 1, 2, 1, 0],
      ex: 'Der Tag vor gestern ist vorgestern, der Tag danach ist gestern. Gestern war Mittwoch – heute ist Donnerstag.' },
    { id: 't-chain-today', fam: 'kette-tag-vor-morgen', cat: 'Zeit', type: 'text',
      q: 'Drei Tage nach dem Tag vor morgen ist Samstag. Welcher Wochentag ist heute?',
      a: 'MITTWOCH', r: [2, 2, 2, 1, 0],
      ex: 'Der Tag vor morgen ist heute. Heute + 3 Tage = Samstag, also ist heute Mittwoch.' },
    { id: 't-same-digits', fam: 'digitaluhr-gleiche-ziffern', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie oft am Tag zeigt sie vier <b>gleiche</b> Ziffern (wie 11:11)?',
      a: 3, r: [2, 1, 2, 1, 0], ex: 'Nur 00:00, 11:11 und 22:22. 33:33 und höher gibt es nicht.' },
    { id: 't-digit-sum-max', fam: 'digitaluhr-quersumme', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie groß ist die größte Summe der vier Ziffern, die sie je anzeigt?',
      a: 24, r: [2, 2, 2, 1, 0], ex: 'Nicht 23:59 (Summe 19): Bei 19:59 ergibt sich 1 + 9 + 5 + 9 = 24.' },
    { id: 't-five-minutes', fam: 'digitaluhr-ziffer-5', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. An wie vielen Minuten des Tages ist mindestens eine Ziffer 5 zu sehen?',
      a: 450, r: [3, 1, 2, 2, 0],
      ex: 'Stunden 05 und 15: je 60 Minuten = 120. In den anderen 22 Stunden je 15 Minuten (05, 15, 25, 35, 45, 50–59) = 330. Zusammen 450.' },
    { id: 't-age-ratio', fam: 'alter-verhaeltnis', cat: 'Logik', type: 'number',
      q: 'Ein Vater ist heute dreimal so alt wie seine Tochter. In 12 Jahren ist er nur noch doppelt so alt wie sie. Wie alt ist der Vater heute?',
      a: 36, r: [2, 1, 1, 2, 1], ex: 'Tochter 12, Vater 36. In 12 Jahren: 24 und 48 – doppelt so alt.' },
    { id: 't-flight-minutes', fam: 'zeitzone-dauer', cat: 'Zeit', type: 'number',
      q: 'Ein Flug startet in Frankfurt um 13:00 Uhr und landet in New York um 15:30 Uhr Ortszeit. New York ist 6 Stunden hinter Frankfurt. Wie viele Minuten dauert der Flug?',
      a: 510, r: [2, 1, 2, 2, 0], ex: '15:30 Uhr in New York ist 21:30 Uhr in Frankfurt. Von 13:00 bis 21:30 Uhr: 8,5 Stunden = 510 Minuten.' },
    { id: 't-century', fam: 'jahrhundertbeginn', cat: 'Zeit', type: 'number',
      q: 'In welchem Jahr begann das 21. Jahrhundert (am 1. Januar)?',
      a: 2001, r: [1, 2, 2, 0, 1], ex: 'Es gibt kein Jahr 0: Das 1. Jahrhundert umfasst die Jahre 1–100, das 21. die Jahre 2001–2100.' },
    { id: 't-every-tenth', fam: 'jeder-zehnte-tag', cat: 'Zeit', type: 'choice',
      q: 'Ein Kurs findet alle 10 Tage statt. Der erste Termin ist an einem Montag. Auf welchen Wochentag fällt der 8. Termin?',
      opts: ['Montag', 'Mittwoch', 'Donnerstag', 'Sonntag'], a: 0, r: [2, 1, 2, 1, 0],
      ex: 'Vom 1. zum 8. Termin sind es 7 Abstände × 10 = 70 Tage = genau 10 Wochen. Also wieder Montag.' },
    { id: 't-weekday-skip', fam: 'wochentage-jeder-zweite', cat: 'Zeit', type: 'text',
      q: 'Welcher Buchstabe kommt als Nächstes?' + seq(['M', 'M', 'F', 'S', 'D', 'D', 'S', '?']),
      a: 'M', letters: true, r: [2, 2, 1, 1, 0],
      ex: 'Jeder zweite Wochentag: Montag, Mittwoch, Freitag, Sonntag, Dienstag, Donnerstag, Samstag – dann wieder Montag.' },
    { id: 't-53-weekdays', fam: 'jahr-53-wochentage', cat: 'Zeit', type: 'number',
      q: 'In einem Jahr gibt es 53 Montage <b>und</b> 53 Dienstage. Wie viele Tage hat dieses Jahr?',
      a: 366, r: [2, 2, 1, 1, 1], ex: '365 Tage = 52 Wochen + 1 Tag – nur ein Wochentag kommt 53-mal vor. Für zwei braucht es 52 Wochen + 2 Tage: ein Schaltjahr.' },
    { id: 't-consecutive-digits', fam: 'digitaluhr-aufsteigend', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie oft am Tag zeigt sie vier aufeinanderfolgende Ziffern in aufsteigender Reihenfolge (wie 12:34)?',
      a: 3, r: [2, 2, 2, 1, 0], ex: '12:34 und 23:45 – und die oft übersehene 01:23 mit der führenden Null. 34:56 gibt es nicht. Also 3.' },
    { id: 't-hand-gap', fam: 'zeiger-winkel-stunde', cat: 'Zeit', type: 'number',
      q: 'Um wie viel Grad dreht sich der Minutenzeiger in einer Stunde <b>weiter</b> als der Stundenzeiger?',
      a: 330, r: [2, 1, 2, 1, 1], ex: 'Der Minutenzeiger schafft 360°, der Stundenzeiger ein Zwölftel davon, 30°. Differenz: 330°.' },

    // ===== sehr schwer =====
    { id: 't-palindrome-clock', fam: 'digitaluhr-palindrom', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie viele Uhrzeiten am Tag lesen sich vorwärts und rückwärts gleich (wie 12:21)?',
      a: 16, r: [3, 2, 1, 2, 0],
      ex: 'Die Minuten sind die gespiegelte Stunde – die zweite Stundenziffer wird zur Zehnerminute und darf höchstens 5 sein. Möglich: 00–05, 10–15, 20–23 = 6 + 6 + 4 = 16.' },
    { id: 't-calendar-repeat', fam: 'kalender-wiederholung', cat: 'Zeit', type: 'number',
      q: 'Das Jahr 2026 begann an einem Donnerstag und ist kein Schaltjahr. In welchem Jahr passt der Kalender von 2026 zum ersten Mal wieder genau (gleiche Wochentage an allen Daten)?',
      a: 2037, r: [3, 2, 2, 2, 1],
      ex: 'Jedes Jahr verschiebt sich der Neujahrstag um 1 Tag, nach Schaltjahren um 2: 2027 Fr, 2028 Sa, 2029 Mo, 2030 Di, 2031 Mi, 2032 Do (aber Schaltjahr), 2033 Sa … 2037 Do – ohne Schalttag.' },
    { id: 't-avg-speed', fam: 'durchschnittstempo', cat: 'Zeit', type: 'number',
      q: 'Du fährst 60 km mit 60 km/h hin und dieselben 60 km mit 30 km/h zurück. Wie viele km/h beträgt deine Durchschnittsgeschwindigkeit insgesamt?',
      a: 40, r: [2, 1, 3, 2, 1],
      ex: 'Nicht 45: Hin 1 Stunde, zurück 2 Stunden. 120 km in 3 Stunden = 40 km/h.' },
    { id: 't-cumulative-days', fam: 'monate-aufsummiert', cat: 'Zeit', type: 'number',
      q: 'Welche Zahl kommt als Nächstes?' + seq([31, 59, 90, 120, 151, '?']),
      a: 181, r: [2, 3, 0, 2, 1],
      ex: 'Die Tage des Jahres bis Monatsende: Januar 31, + Februar 28 = 59, + März 31 = 90 … + Juni 30 = 181.' },
    { id: 't-advent-first', fam: 'advent-datum', cat: 'Zeit', type: 'number',
      q: 'Der 4. Advent ist der letzte Sonntag vor dem 25. Dezember. In einem Jahr ist Heiligabend (24. Dezember) ein Sonntag. Am wievielten Dezember ist dann der 1. Advent?',
      a: 3, r: [2, 2, 2, 1, 1],
      ex: 'Heiligabend selbst ist dann der 4. Advent. Drei Wochen davor, am 3. Dezember, ist der 1. Advent (nicht am 26. November).' },
    { id: 't-pancakes', fam: 'pfanne-planen', cat: 'Logik', type: 'number',
      q: 'In eine Pfanne passen genau 2 Pfannkuchen. Jede Seite braucht 1 Minute. Wie viele Minuten brauchst du mindestens, um 3 Pfannkuchen auf beiden Seiten zu braten?',
      a: 3, r: [2, 3, 2, 1, 0],
      ex: 'Minute 1: A und B Seite 1. Minute 2: A Seite 2 und C Seite 1. Minute 3: B Seite 2 und C Seite 2. Die Pfanne ist nie halb leer.' },
    { id: 't-drift-clocks', fam: 'uhren-auseinander', cat: 'Zeit', type: 'number',
      q: 'Zwei Zeigeruhren zeigen jetzt beide 12:00 Uhr. Die eine geht pro Tag 1 Minute vor, die andere 1 Minute nach. Nach wie vielen Tagen zeigen sie zum ersten Mal wieder dieselbe Uhrzeit?',
      a: 360, r: [3, 2, 2, 2, 0],
      ex: 'Der Abstand wächst um 2 Minuten pro Tag. Gleich sehen sie wieder aus, wenn er 12 Stunden = 720 Minuten beträgt: nach 360 Tagen.' },
    { id: 't-train-tunnel', fam: 'zug-tunnel', cat: 'Zeit', type: 'number',
      q: 'Ein 200 m langer Zug fährt mit 72 km/h durch einen 400 m langen Tunnel. Wie viele Sekunden vergehen von der Einfahrt der Lok bis zum Moment, in dem der letzte Wagen den Tunnel verlässt?',
      a: 30, r: [3, 2, 2, 2, 1],
      ex: '72 km/h = 20 m pro Sekunde. Die Lok muss 400 m Tunnel plus 200 m Zuglänge zurücklegen, bis der letzte Wagen draußen ist: 600 m : 20 = 30 Sekunden.' },
    { id: 't-month-start', fam: 'monatsanfang-wochentag', cat: 'Zeit', type: 'number',
      q: 'In einem Jahr ohne 29. Februar: Wie viele <b>andere</b> Monate beginnen am selben Wochentag wie der Januar?',
      a: 1, r: [3, 2, 1, 2, 1],
      ex: 'Ein Monat beginnt am selben Wochentag, wenn die Tage davor ein Vielfaches von 7 sind. Das klappt nur beim Oktober: 273 Tage = 39 Wochen.' },
  ]);
})();

// ---- zeit2a.js ----
(function () {
  const { svg } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // Leeres Monatsblatt: Kopfzeile Mo–So, sechs Wochenzeilen.
  const kalenderblatt = (() => {
    const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    let s = '';
    tage.forEach((t, i) => { s += `<text class="tx" x="${26 + i * 38}" y="24" text-anchor="middle" font-size="15">${t}</text>`; });
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) s += `<rect class="cell" x="${9 + c * 38}" y="${36 + r * 32}" width="34" height="28" rx="3"/>`;
    return svg('0 0 280 232', s);
  })();

  QUIZ_ADD([
    // ===== leicht =====
    { id: 't2a-mind-30-tage', fam: 'monate-mindestens-30', cat: 'Zeit', type: 'number',
      q: 'Wie viele Monate eines Jahres haben mindestens 30 Tage?',
      a: 11, r: [1, 0, 1, 0, 0], ex: 'Alle Monate außer dem Februar haben 30 oder 31 Tage – das sind 11.' },
    { id: 't2a-nach-30-april', fam: 'datum-morgen-monatsende', cat: 'Zeit', type: 'choice',
      q: 'Heute ist der 30. April. Welches Datum ist morgen?',
      opts: ['1. Mai', '31. April', '1. April', '30. Mai'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Der April hat nur 30 Tage, auf den 30. April folgt der 1. Mai.' },
    { id: 't2a-quartal-ende', fam: 'quartal-grenze', cat: 'Zeit', type: 'choice',
      q: 'Ein Kalenderjahr wird in vier Quartale zu je drei Monaten eingeteilt, das erste beginnt im Januar. Mit welchem Monat endet das dritte Quartal?',
      opts: ['September', 'März', 'Juni', 'Juli'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Drei Quartale sind 3 × 3 = 9 Monate: Januar bis September. Das dritte Quartal umfasst Juli, August und September.' },
    { id: 't2a-monat-mitte', fam: 'monat-mitte', cat: 'Zeit', type: 'text',
      q: 'Welcher Monat liegt im Kalender eines Jahres genau in der Mitte zwischen März und November?',
      a: 'JULI', r: [1, 0, 0, 1, 0], ex: 'März ist der 3., November der 11. Monat. Genau dazwischen liegt der 7. Monat: Juli.' },
    { id: 't2a-tag-60', fam: 'tag-des-jahres', cat: 'Zeit', type: 'text',
      q: 'In welchem Monat liegt der 60. Tag eines Jahres ohne 29. Februar?',
      a: 'MÄRZ', accept: ['MAERZ'], r: [1, 0, 1, 1, 0],
      ex: 'Januar und Februar haben zusammen 31 + 28 = 59 Tage. Der 60. Tag ist also der 1. März.' },
    { id: 't2a-mo-fr-dazwischen', fam: 'einschliesslich-zaehlen', cat: 'Zeit', type: 'number',
      q: 'Wie viele Tage liegen zwischen einem Montag und dem Freitag derselben Woche, wenn man Montag und Freitag selbst nicht mitzählt?',
      a: 3, r: [1, 0, 1, 0, 0], ex: 'Dazwischen liegen nur Dienstag, Mittwoch und Donnerstag – also 3 Tage, nicht 4.' },

    // ===== mittel =====
    { id: 't2a-kw-zehn-tage', fam: 'kalenderwoche-plus-tage', cat: 'Zeit', type: 'number',
      q: 'Kalenderwochen laufen von Montag bis Sonntag. Heute ist Mittwoch in der Kalenderwoche 20. In welcher Kalenderwoche liegt der Tag in genau 10 Tagen?',
      a: 21, r: [2, 0, 1, 1, 0],
      ex: 'In 5 Tagen ist Montag, der Beginn von KW 21. Der Tag in 10 Tagen ist der Samstag derselben Woche – also KW 21.' },
    { id: 't2a-urlaub-naechte', fam: 'urlaub-naechte', cat: 'Zeit', type: 'number',
      q: 'Ihr kommt am 1. August im Hotel an und reist am 16. August wieder ab. Wie viele Nächte übernachtet ihr dort?',
      a: 15, r: [1, 0, 2, 1, 0], ex: 'Die erste Nacht ist die vom 1. auf den 2. August, die letzte die vom 15. auf den 16.: 16 − 1 = 15 Nächte.' },
    { id: 't2a-woche-schalttag', fam: 'woche-ueber-schalttag', cat: 'Zeit', type: 'choice',
      q: 'Welches Datum ist genau eine Woche nach dem 25. Februar 2028?',
      opts: ['3. März', '4. März', '2. März', '1. März'], a: 0, r: [1, 0, 2, 1, 1],
      ex: '2028 ist ein Schaltjahr: 26., 27., 28., 29. Februar, 1., 2., 3. März – der siebte Tag ist der 3. März.' },
    { id: 't2a-wochenendtage', fam: 'wochenendtage-jahr', cat: 'Zeit', type: 'number',
      q: 'Ein Jahr mit 365 Tagen beginnt an einem Samstag. Wie viele Samstage und Sonntage hat es zusammen?',
      a: 105, r: [2, 1, 2, 1, 0],
      ex: 'Die ersten 364 Tage sind 52 volle Wochen mit je einem Samstag und einem Sonntag. Der 365. Tag ist wieder ein Samstag: 53 + 52 = 105.' },
    { id: 't2a-countdown-100h', fam: 'wochentag-plus-n', cat: 'Zeit', type: 'choice',
      q: 'Ein Countdown über genau 100 Stunden startet am Montag um 22:00 Uhr. An welchem Wochentag läuft er ab?',
      opts: ['Samstag', 'Freitag', 'Donnerstag', 'Sonntag'], a: 0, r: [2, 1, 2, 1, 0],
      ex: '100 Stunden sind 4 Tage und 4 Stunden. Vier Tage nach Montag 22:00 Uhr ist Freitag 22:00 Uhr, die restlichen 4 Stunden reichen bis Samstag 2:00 Uhr. 2:00 Uhr nachts gehört nach Datum schon zum Samstag.' },
    { id: 't2a-schaltjahre-400', fam: 'schaltjahre-400', cat: 'Zeit', type: 'number',
      q: 'Schaltjahre sind durch 4 teilbar – volle Jahrhunderte (wie 1900) aber nur, wenn sie auch durch 400 teilbar sind. Wie viele Schaltjahre gibt es in 400 aufeinanderfolgenden Jahren?',
      a: 97, r: [2, 0, 2, 1, 0],
      ex: '100 der 400 Jahre sind durch 4 teilbar. Die 4 vollen Jahrhunderte fallen weg, eines davon (durch 400 teilbar) zählt wieder: 100 − 4 + 1 = 97.' },

    // ===== schwer =====
    { id: 't2a-kw-vierter', fam: 'kalenderwoche-vierter-januar', cat: 'Zeit', type: 'number',
      q: 'Die Kalenderwoche 1 ist die erste Woche (Montag bis Sonntag), die mindestens vier Tage des neuen Jahres enthält. Welcher Tag im Januar (Zahl) liegt in jedem Jahr in der KW 1?',
      a: 4, r: [2, 3, 1, 1, 0],
      ex: 'KW 1 enthält mindestens vier Januartage, ihr Montag liegt also zwischen dem 29. Dezember und dem 4. Januar – der 4. Januar ist immer dabei. Der 1. bis 3. können noch zur alten Woche gehören, und ab dem 5. kann schon KW 2 sein.' },
    { id: 't2a-drei-monate-min', fam: 'drei-monate-minimum', cat: 'Zeit', type: 'number',
      q: 'In einem Jahr ohne 29. Februar wählst du drei direkt aufeinanderfolgende Monate, die zusammen möglichst wenige Tage haben. Wie viele Tage sind das?',
      a: 89, r: [2, 1, 2, 2, 0],
      ex: 'Am kürzesten sind Februar, März und April: 28 + 31 + 30 = 89 Tage. Januar bis März hat dagegen 90.' },
    { id: 't2a-sechs-zeilen', fam: 'kalenderblatt-sechs-zeilen', cat: 'Zeit', type: 'number',
      q: 'Ein Kalenderblatt zeigt einen Monat: eine Spalte je Wochentag, jede Woche in einer eigenen Zeile. Dieses Blatt braucht sechs Zeilen. Wie viele Tage hat der Monat mindestens?',
      svg: kalenderblatt, a: 30, r: [2, 2, 1, 1, 0],
      ex: 'Am wenigsten Tage braucht es, wenn der 1. ein Sonntag ist: Zeile 1 enthält nur den 1., die Zeilen 2 bis 5 den 2. bis 29. – erst der 30. eröffnet die sechste Zeile.' },
    { id: 't2a-jahresmitte', fam: 'jahresmitte', cat: 'Zeit', type: 'number',
      q: 'In einem Jahr mit 365 Tagen gibt es genau einen Tag, vor dem gleich viele Tage des Jahres liegen wie nach ihm. Auf den wievielten Juli fällt er?',
      a: 2, r: [2, 1, 2, 2, 0],
      ex: 'Es ist der 183. Tag – mit 182 Tagen davor und 182 danach. Januar bis Juni haben 181 Tage, also ist es der 2. Juli.' },
    { id: 't2a-kalender-14', fam: 'kalender-anzahl', cat: 'Zeit', type: 'number',
      q: 'Ein schlichter Jahreskalender ohne Jahreszahl und ohne Feiertage zeigt nur, auf welchen Wochentag jedes Datum fällt. Wie viele verschiedene solcher Kalender braucht man mindestens, damit für jedes Jahr ein passender dabei ist?',
      a: 14, r: [2, 1, 2, 1, 0],
      ex: 'Ein solcher Kalender ist festgelegt durch den Wochentag des 1. Januar (7 Möglichkeiten) und dadurch, ob es einen 29. Februar gibt (2 Möglichkeiten). Alle 7 × 2 = 14 Kombinationen kommen vor.' },
    { id: 't2a-fuenf-sonntage', fam: 'monate-fuenf-sonntage', cat: 'Zeit', type: 'number',
      q: 'Wie viele Monate mit fünf Sonntagen hat jedes Kalenderjahr mindestens?',
      a: 4, r: [2, 2, 2, 1, 0],
      ex: 'Jedes Jahr hat mindestens 52 Sonntage, jeder Monat mindestens 4 und höchstens 5. Zwölf Monate mit je 4 Sonntagen ergeben nur 48 – die übrigen mindestens 4 Sonntage sind jeweils der fünfte eines anderen Monats.' },

    // ===== sehr schwer =====
    { id: 't2a-kw53', fam: 'kalenderwoche-53', cat: 'Zeit', type: 'number',
      q: 'Die Kalenderwoche 1 ist die erste Woche (Montag bis Sonntag), die mindestens vier Tage des neuen Jahres enthält. Der 1. Januar ist ein Freitag. In welcher Kalenderwoche liegt er?',
      a: 53, r: [3, 3, 2, 1, 0],
      ex: 'Seine Woche hat nur drei neue Tage (Freitag bis Sonntag), gehört also als letzte Woche zum alten Jahr. Dessen KW 1 begann schon am 29. oder 30. Dezember davor, und bis zu diesem Sonntag sind es 371 Tage = 53 Wochen.' },
    { id: 't2a-zwei-jahre-sonntage', fam: 'zwei-jahre-sonntage', cat: 'Zeit', type: 'number',
      q: 'Wie viele Sonntage können zwei direkt aufeinanderfolgende Kalenderjahre zusammen höchstens haben?',
      a: 105, r: [2, 3, 3, 1, 0],
      ex: 'Zwei Jahre haben höchstens 731 Tage = 104 Wochen und 3 Tage, also höchstens 105 Sonntage. Das wird auch erreicht, etwa 2017 (53 Sonntage) und 2018 (52).' },
    { id: 't2a-neujahr-2100', fam: 'wochentag-jahrhundert', cat: 'Zeit', type: 'text',
      q: 'Der 1. Januar 2000 war ein Samstag. Auf welchen Wochentag fällt der 1. Januar 2100?',
      a: 'FREITAG', r: [3, 2, 2, 2, 1],
      ex: 'Von Neujahr zu Neujahr rückt der Wochentag einen Tag weiter, nach einem Schaltjahr zwei. 2000 bis 2096 sind 25 Schaltjahre (2000 zählt mit): 100 + 25 = 125 = 17 × 7 + 6, Samstag plus 6 Tage ist Freitag.' },
    { id: 't2a-schalttag-samstag', fam: 'schalttag-wochentag', cat: 'Zeit', type: 'number',
      q: 'Der 29. Februar 2020 war ein Samstag. In welchem Jahr fällt der 29. Februar das nächste Mal auf einen Samstag?',
      a: 2048, r: [3, 2, 2, 2, 0],
      ex: 'Von einem 29. Februar zum nächsten sind es 4 × 365 + 1 = 1461 Tage = 208 Wochen und 5 Tage. Erst nach 7 solchen Sprüngen (7 × 5 = 35 Tage = 5 Wochen) passt der Wochentag wieder: 2020 + 28 = 2048.' },
    { id: 't2a-mehr-dienstage', fam: 'wochentage-im-monat', cat: 'Zeit', type: 'text',
      q: 'Ein Monat hat mehr Dienstage als Mittwoche, aber mehr Sonntage als Samstage. Auf welchen Wochentag fällt der 1. dieses Monats?',
      a: 'SONNTAG', r: [3, 3, 1, 2, 0],
      ex: 'Die Wochentage, die fünfmal vorkommen, folgen direkt aufeinander, und der erste von ihnen ist der Wochentag des Monatsersten. Sonntag ist dabei, Samstag nicht – die Reihe beginnt also am Sonntag; Dienstag ist dabei, Mittwoch nicht – sie endet am Dienstag. Die Reihe ist Sonntag, Montag, Dienstag (ein Monat mit 31 Tagen), der 1. ist ein Sonntag.' },
    { id: 't2a-februar-fuenf-freitage', fam: 'februar-fuenf-freitage', cat: 'Zeit', type: 'text',
      q: 'In einem Jahr hat der Februar fünf Freitage. Auf welchen Wochentag fällt der 31. Dezember dieses Jahres?',
      a: 'MITTWOCH', r: [3, 2, 2, 2, 0],
      ex: 'Fünf Freitage gibt es nur in einem Februar mit 29 Tagen, der an einem Freitag beginnt – dann ist auch der 29. Februar ein Freitag. Bis zum 31. Dezember sind es 306 Tage = 43 Wochen und 5 Tage: Freitag plus 5 ist Mittwoch.' },
  ]);
})();

// ---- zeit2b.js ----
// Zeit – Paket 2b: Uhren und Uhrzeiten (Zeigerwinkel, Digitalziffern, Zeitzonen, Dauer, Stoppuhr, Spiegeluhr)
(function () {
  const { svg, clock } = (typeof window !== 'undefined' ? window : globalThis).QSVG;

  // ---------- kleine Bausteine ----------
  const GOLD = '#ffc940';
  const f1 = (v) => Math.round(v * 10) / 10;
  const tx = (x, y, t, size = 16, weight = 700) => `<text class="tx" x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${size}" font-weight="${weight}">${t}</text>`;

  // Sieben-Segment-Ziffer (Segmente a–g); `drop` = Segmente, die nie leuchten (defekt)
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function segDigit(x, y, w, h, d, drop = '') {
    const g = 4, hh = h / 2;
    const S = {
      a: [x + g, y, x + w - g, y], b: [x + w, y + g, x + w, y + hh - g], c: [x + w, y + hh + g, x + w, y + h - g],
      d: [x + g, y + h, x + w - g, y + h], e: [x, y + hh + g, x, y + h - g], f: [x, y + g, x, y + hh - g], g: [x + g, y + hh, x + w - g, y + hh],
    };
    let s = '';
    for (const k of 'abcdefg') {
      const on = SEG[d].includes(k) && !drop.includes(k);
      const [x1, y1, x2, y2] = S[k];
      s += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${on ? GOLD : 'rgba(255,255,255,.08)'}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return s;
  }
  // Digitaluhr hh:mm im Kasten 300 × 140
  function digitalBody(digits, drop = '') {
    let s = `<rect x="10" y="14" width="280" height="112" rx="14" fill="#05071a" stroke="#3b3f74" stroke-width="2"/>`;
    const X = [32, 92, 172, 232];
    digits.forEach((d, i) => { s += segDigit(X[i], 32, 38, 76, d, drop); });
    s += `<circle cx="150" cy="56" r="4.5" fill="${GOLD}"/><circle cx="150" cy="86" r="4.5" fill="${GOLD}"/>`;
    return s;
  }

  // H: Digitaluhr ohne Mittelstrich zeigt scheinbar 10:00
  function svgOhneMittelstrich() {
    return svg('0 0 300 140', digitalBody([1, 0, 0, 0], 'g'));
  }
  // S: Digitaluhr 15:20 im Spiegel (links-rechts vertauscht)
  function svgSpiegelDigital() {
    return svg('0 0 300 140', `<g transform="translate(300,0) scale(-1,1)">${digitalBody([1, 5, 2, 0])}</g>`);
  }

  QUIZ_ADD([
    // ===== leicht =====
    { id: 't2b-gegenueber-zeiger', fam: 'zeiger-gestreckt', cat: 'Zeit', type: 'choice',
      q: 'Zu welcher vollen Stunde zeigen Stunden- und Minutenzeiger genau in entgegengesetzte Richtungen?',
      opts: ['6 Uhr', '12 Uhr', '3 Uhr', '9 Uhr'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Um 6 Uhr steht der Minutenzeiger auf der 12 und der Stundenzeiger auf der 6 – genau gegenüber.' },
    { id: 't2b-stoppuhr-0059', fam: 'stoppuhr-uebertrag', cat: 'Zeit', type: 'choice',
      q: 'Eine Stoppuhr zeigt <b>0:59</b> (Minuten:Sekunden). Was zeigt sie eine Sekunde später?',
      opts: ['1:00', '0:60', '1:59', '0:100'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Nach 59 Sekunden ist eine volle Minute erreicht: Die Sekunden springen auf 00, die Minute auf 1 – also 1:00.' },
    { id: 't2b-minutenzeiger-runden', fam: 'zeiger-umdrehungen', cat: 'Zeit', type: 'number',
      q: 'Wie oft dreht sich der Minutenzeiger einer Uhr an einem ganzen Tag (24 Stunden) einmal ganz herum?',
      a: 24, r: [1, 0, 1, 0, 0],
      ex: 'Der Minutenzeiger schafft jede Stunde genau eine Runde, in 24 Stunden also 24. Der Stundenzeiger dagegen dreht sich nur zweimal.' },
    { id: 't2b-mitte-zeit', fam: 'uhrzeit-mitte', cat: 'Zeit', type: 'choice',
      q: 'Welche Uhrzeit liegt genau in der Mitte zwischen 10:00 Uhr und 13:00 Uhr?',
      opts: ['11:30 Uhr', '11:00 Uhr', '12:00 Uhr', '11:50 Uhr'], a: 0, r: [1, 0, 1, 1, 0],
      ex: 'Dazwischen liegen 3 Stunden, die Hälfte davon ist 1 Stunde 30 Minuten: 10:00 + 1:30 = 11:30 Uhr.' },
    { id: 't2b-viertel-nach-acht', fam: 'abends-24h', cat: 'Zeit', type: 'choice',
      q: 'Was zeigt eine Digitaluhr mit 24-Stunden-Anzeige um Viertel nach acht am Abend?',
      opts: ['20:15', '08:15', '20:45', '19:45'], a: 0, r: [1, 0, 1, 0, 0],
      ex: 'Am Abend zählt man 12 Stunden dazu: 8 + 12 = 20. Viertel nach heißt 15 Minuten – also 20:15.' },

    // ===== mittel =====
    { id: 't2b-nachtschicht', fam: 'dauer-ueber-mitternacht', cat: 'Zeit', type: 'number',
      q: 'Eine Nachtschicht dauert von 21:30 Uhr bis 6:15 Uhr am nächsten Morgen. Wie viele Minuten sind das?',
      a: 525, r: [2, 0, 1, 2, 0],
      ex: 'Bis Mitternacht sind es 2 Stunden 30 Minuten, danach 6 Stunden 15 Minuten: zusammen 8 Stunden 45 Minuten = 480 + 45 = 525 Minuten.' },
    { id: 't2b-tokio', fam: 'zeitzone-datumswechsel', cat: 'Zeit', type: 'choice',
      q: 'Im Januar ist es in Tokio 8 Stunden später als in Berlin. Du rufst am Montag um 20:00 Uhr Berliner Zeit in Tokio an. Welcher Tag und welche Uhrzeit ist es dort?',
      opts: ['Dienstag, 4:00 Uhr', 'Montag, 12:00 Uhr', 'Dienstag, 12:00 Uhr', 'Montag, 4:00 Uhr'], a: 0, r: [2, 0, 1, 1, 0],
      ex: '20:00 Uhr plus 8 Stunden ergibt 28 Uhr – das ist 4:00 Uhr am nächsten Tag, also Dienstag.' },
    { id: 't2b-stundenzeiger-grad', fam: 'stundenzeiger-grad', cat: 'Zeit', type: 'number',
      q: 'Um wie viel Grad dreht sich der <b>Stundenzeiger</b> von 9:00 Uhr bis 9:40 Uhr weiter?',
      a: 20, r: [2, 1, 1, 1, 1],
      ex: 'Für 30° (von einer Zahl zur nächsten) braucht der Stundenzeiger eine ganze Stunde. 40 Minuten sind zwei Drittel davon: 20°.' },
    { id: 't2b-stunde-gleich-minute', fam: 'digitaluhr-stunde-gleich-minute', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie oft am Tag sind Stundenzahl und Minutenzahl gleich (wie bei 07:07)?',
      a: 24, r: [1, 1, 1, 1, 0],
      ex: 'Jede der 24 Stunden von 00 bis 23 hat genau eine passende Minute: 00:00, 01:01 … 23:23 – das sind 24.' },
    { id: 't2b-zwoelf-bis-eins', fam: 'zeiger-strecke-sekunden', cat: 'Zeit', type: 'number',
      q: 'Wie viele Sekunden braucht der Minutenzeiger, um von der 12 bis zur 1 zu wandern?',
      a: 300, r: [2, 0, 1, 1, 0],
      ex: 'Von der 12 zur 1 sind es für den Minutenzeiger 5 Minuten, also 5 × 60 = 300 Sekunden.' },
    { id: 't2b-kuechenwecker', fam: 'countdown-restzeit', cat: 'Zeit', type: 'number',
      q: 'Ein Küchenwecker wird auf 15 Minuten gestellt und zählt rückwärts. Jetzt zeigt er <b>6:20</b> (Minuten:Sekunden). Wie viele Sekunden sind schon vergangen?',
      a: 520, r: [2, 0, 1, 2, 0],
      ex: '15:00 − 6:20 = 8:40 – vergangen sind 8 Minuten 40 Sekunden, also 8 × 60 + 40 = 520 Sekunden.' },

    // ===== schwer =====
    { id: 't2b-sommerzeit-schlaf', fam: 'zeitumstellung', cat: 'Zeit', type: 'number',
      q: 'In der Nacht der Zeitumstellung im März wird die Uhr um 2:00 Uhr auf 3:00 Uhr vorgestellt. Du gehst um 22:00 Uhr ins Bett und stehst um 7:00 Uhr auf. Wie viele Stunden lagst du im Bett?',
      a: 8, r: [2, 1, 2, 1, 0],
      ex: 'Von 22 bis 7 Uhr wären es sonst 9 Stunden. Die Stunde von 2 bis 3 Uhr fällt in dieser Nacht aber weg: 8 Stunden.' },
    { id: 't2b-funkuhr-oktober', fam: 'zeitumstellung', cat: 'Zeit', type: 'number',
      q: 'Eine Funkuhr mit 24-Stunden-Anzeige (00:00 bis 23:59) stellt sich in einer Nacht im Oktober um 3:00 Uhr selbst auf 2:00 Uhr zurück. Wie viele Minuten lang zeigt sie an diesem Tag eine Uhrzeit an, die mit 02 beginnt?',
      a: 120, r: [2, 1, 2, 1, 0],
      ex: 'Die Uhr zeigt 02:00 bis 02:59, springt um 3 Uhr zurück auf 02:00 und zeigt diese Stunde noch einmal: 2 × 60 = 120 Minuten.' },
    { id: 't2b-mittelstrich', fam: 'digitaluhr-defektes-segment', cat: 'Zeit', type: 'number',
      q: 'Bei dieser Digitaluhr (00:00 bis 23:59) leuchtet in keiner Ziffer der waagrechte Mittelstrich – er ist kaputt. Wie viele verschiedene Uhrzeiten könnten es gerade wirklich sein?',
      svg: svgOhneMittelstrich(), a: 4, r: [2, 2, 1, 2, 0],
      ex: 'Ohne Mittelstrich sieht eine 8 genauso aus wie eine 0. Möglich sind 10:00, 10:08, 18:00 und 18:08 – eine 8 als Minutenzehner gibt es nicht.' },
    { id: 't2b-zehntel', fam: 'stoppuhr-zehntel', cat: 'Zeit', type: 'number',
      q: 'Bei einem Lauf zeigt die Stoppuhr für Anna <b>59,8</b> Sekunden, für Ben <b>1:00,2</b> (Minuten:Sekunden,Zehntel). Um wie viele Zehntelsekunden war Anna schneller?',
      a: 4, r: [2, 1, 2, 1, 0],
      ex: '1:00,2 sind 60,2 Sekunden. 60,2 − 59,8 = 0,4 Sekunden – Anna war also 4 Zehntelsekunden schneller.' },
    { id: 't2b-alle-ziffern', fam: 'digitaluhr-alle-wechseln', cat: 'Zeit', type: 'number',
      q: 'Eine Digitaluhr zeigt 00:00 bis 23:59. Wie oft am Tag ändern sich beim Weiterspringen alle vier Ziffern gleichzeitig?',
      a: 3, r: [2, 1, 2, 2, 0],
      ex: 'Dazu müssen die Minuten von 59 auf 00 springen und beide Stundenziffern wechseln: 09:59 → 10:00, 19:59 → 20:00 und 23:59 → 00:00.' },

    // ===== sehr schwer =====
    { id: 't2b-spiegel-digital', fam: 'spiegel-digitaluhr', cat: 'Zeit', type: 'number',
      q: 'Du siehst eine Digitaluhr (00:00 bis 23:59) in einem Spiegel – so wie im Bild. Wie spät ist es wirklich? (Vier Ziffern ohne Doppelpunkt eingeben.)',
      svg: svgSpiegelDigital(), a: 1520, r: [2, 3, 2, 1, 0],
      ex: 'Im Spiegel ist die Reihenfolge umgedreht und jede Ziffer gespiegelt – eine gespiegelte 2 sieht aus wie eine 5 und umgekehrt, die 0 bleibt gleich, und die 1 rutscht auf die andere Seite ihres Feldes. Aus dem Spiegelbild „05:21“ wird so 15:20.' },
    { id: 't2b-rechte-winkel', fam: 'hands-overlap', cat: 'Zeit', type: 'number',
      q: 'Wie oft bilden Stunden- und Minutenzeiger einer Uhr an einem ganzen Tag (24 Stunden) genau einen rechten Winkel?',
      a: 44, r: [3, 3, 2, 2, 0],
      ex: 'Der Minutenzeiger überrundet den Stundenzeiger in 24 Stunden 22-mal. Zwischen zwei Überholungen stehen die Zeiger genau zweimal im rechten Winkel: 22 × 2 = 44.' },
    { id: 't2b-zeigerwecker', fam: 'zeigerwecker-12h', cat: 'Zeit', type: 'number',
      q: 'Du stellst einen einfachen Zeigerwecker (mit normalem 12-Stunden-Zifferblatt) um 18:00 Uhr auf 7 Uhr und schaltest den Alarm ein. Nach wie vielen Stunden klingelt er zum ersten Mal?',
      a: 1, r: [2, 3, 2, 1, 0],
      ex: 'Ein Zeigerwecker kennt kein Vormittag und Nachmittag: Er klingelt, sobald der Stundenzeiger die 7 erreicht – schon um 19:00 Uhr, also nach 1 Stunde.' },
    { id: 't2b-drei-zeiger', fam: 'drei-zeiger-deckung', cat: 'Zeit', type: 'number',
      q: 'Um 12:00 Uhr stehen Stunden-, Minuten- und Sekundenzeiger genau übereinander. Alle drei laufen gleichmäßig. Nach wie vielen Stunden stehen alle drei zum ersten Mal wieder genau übereinander?',
      a: 12, r: [2, 3, 3, 1, 0],
      ex: 'Stunden- und Minutenzeiger treffen sich etwa um 1:05:27, 2:10:55 … – doch der Sekundenzeiger steht dann jedes Mal woanders. Alle drei treffen sich erst um 12 Uhr wieder, nach 12 Stunden.' },
  ]);
})();

// ---- zeit2c.js ----
(function () {
  QUIZ_ADD([
    // ===== leicht =====
    { id: 't2c-arbeitstag-pause', fam: 'arbeitszeit-mit-pause', cat: 'Zeit', type: 'number',
      q: 'Nina arbeitet heute von 8:30 Uhr bis 17:00 Uhr und macht dazwischen eine halbe Stunde Mittagspause. Wie viele Stunden arbeitet sie?',
      a: 8, r: [1, 0, 0, 1, 0],
      ex: 'Von 8:30 Uhr bis 17:00 Uhr sind es 8½ Stunden. Ohne die halbe Stunde Pause bleiben 8 Stunden.' },
    { id: 't2c-wochenstunden', fam: 'wochenarbeitszeit', cat: 'Zeit', type: 'number',
      q: 'Jana arbeitet montags bis donnerstags je 8 Stunden und 45 Minuten, freitags nur 5 Stunden. Wie viele Stunden arbeitet sie in der ganzen Woche?',
      a: 40, r: [1, 0, 0, 2, 0],
      ex: 'Vier Tage zu je 8¾ Stunden ergeben 35 Stunden, dazu kommen 5 Stunden am Freitag: 40 Stunden.' },
    { id: 't2c-kerze-rest', fam: 'kerze-restbrenndauer', cat: 'Zeit', type: 'number',
      q: 'Eine Kerze brennt insgesamt 5 Stunden lang. Du zündest sie um 18:30 Uhr an und pustest sie um 20:45 Uhr aus. Wie viele Minuten kann sie danach noch brennen?',
      a: 165, r: [2, 0, 0, 1, 0],
      ex: 'Von 18:30 Uhr bis 20:45 Uhr hat sie 2 Stunden 15 Minuten = 135 Minuten gebrannt. Von 5 Stunden = 300 Minuten bleiben 300 − 135 = 165 Minuten.' },
    { id: 't2c-tram-warten', fam: 'abfahrt-minutentakt', cat: 'Zeit', type: 'number',
      q: 'Die Straßenbahn fährt jede Stunde zur Minute 10 und zur Minute 40 ab. Du kommst um 9:47 Uhr an die Haltestelle. Wie viele Minuten musst du auf die nächste Bahn warten?',
      a: 23, r: [1, 0, 0, 1, 0],
      ex: 'Die Bahn von 9:40 Uhr ist weg, die nächste fährt um 10:10 Uhr: 13 Minuten bis 10 Uhr plus 10 Minuten = 23 Minuten.' },
    { id: 't2c-pace', fam: 'pace-minuten-sekunden', cat: 'Zeit', type: 'number',
      q: 'Eine Läuferin braucht für jeden Kilometer genau 5 Minuten und 20 Sekunden. Wie viele Minuten braucht sie in diesem Tempo für 15 Kilometer?',
      a: 80, r: [2, 0, 1, 2, 0],
      ex: '15 × 5 Minuten = 75 Minuten, dazu 15 × 20 Sekunden = 300 Sekunden = 5 Minuten: zusammen 80 Minuten – nicht 78, denn 20 Sekunden sind ⅓ Minute, nicht 0,2.' },
    { id: 't2c-verspaetung', fam: 'verspaetung-aufholen', cat: 'Zeit', type: 'choice',
      q: 'Laut Fahrplan fährt dein Zug um 7:56 Uhr ab und kommt um 8:21 Uhr an. Heute fährt er 12 Minuten zu spät ab, holt unterwegs aber 5 Minuten auf. Wann kommt er an?',
      opts: ['8:28 Uhr', '8:33 Uhr', '8:16 Uhr', '8:38 Uhr'], a: 0, r: [2, 0, 0, 1, 0],
      ex: 'Bei der Ankunft bleiben 12 − 5 = 7 Minuten Verspätung: 8:21 Uhr + 7 Minuten = 8:28 Uhr.' },

    // ===== mittel =====
    { id: 't2c-ampel-gruen', fam: 'ampel-gruenanteil', cat: 'Zeit', type: 'number',
      q: 'Eine Fußgängerampel zeigt immer abwechselnd 60 Sekunden Rot und 30 Sekunden Grün. Wie viele Minuten ist sie in einer ganzen Stunde insgesamt grün?',
      a: 20, r: [2, 0, 1, 1, 0],
      ex: 'Ein Durchgang dauert 90 Sekunden, davon ist genau ein Drittel grün. Ein Drittel von 60 Minuten sind 20 Minuten.' },
    { id: 't2c-hoerbuch-tempo', fam: 'abspieltempo-ersparnis', cat: 'Zeit', type: 'number',
      q: 'Ein Hörbuch dauert bei normalem Tempo 6 Stunden. Du hörst es komplett mit 1,5-facher Geschwindigkeit. Wie viele Minuten sparst du dadurch?',
      a: 120, r: [2, 0, 2, 1, 0],
      ex: 'Mit 1,5-facher Geschwindigkeit dauert es 6 : 1,5 = 4 Stunden. Du sparst also 2 Stunden = 120 Minuten – nicht 180, denn 1,5-fach schneller heißt nicht halb so lang, sondern nur zwei Drittel der Zeit.' },
    { id: 't2c-familie-tochter', fam: 'age-sum-future', cat: 'Zeit', type: 'number',
      q: 'Vor 5 Jahren waren Vater, Mutter und Sohn zusammen 82 Jahre alt. Inzwischen ist eine Tochter dazugekommen, und heute sind alle vier zusammen 100 Jahre alt. Wie alt ist die Tochter?',
      a: 3, r: [2, 1, 1, 1, 0],
      ex: 'Vater, Mutter und Sohn sind je 5 Jahre älter geworden: 82 + 15 = 97. Für die Tochter bleiben 100 − 97 = 3 Jahre.' },
    { id: 't2c-spaetestens-los', fam: 'schlafenszeit', cat: 'Zeit', type: 'choice',
      q: 'Du musst um 9:00 Uhr im Büro sein: 8 Minuten zu Fuß zur Haltestelle, 23 Minuten Bahnfahrt, danach 12 Minuten zu Fuß. Die Bahn fährt immer zur Minute 05, 20, 35 und 50. Wann musst du spätestens zu Hause los?',
      opts: ['8:12 Uhr', '8:17 Uhr', '8:27 Uhr', '7:57 Uhr'], a: 0, r: [2, 0, 1, 2, 0],
      ex: 'Du musst spätestens um 8:48 Uhr aus der Bahn steigen, also spätestens um 8:25 Uhr abfahren – das ist die Bahn um 8:20 Uhr. Dafür musst du um 8:12 Uhr los.' },
    { id: 't2c-muelltonnen', fam: 'leerung-gemeinsam', cat: 'Zeit', type: 'number',
      q: 'Die Biotonne wird alle 14 Tage geleert, die Papiertonne alle 21 Tage – ohne Verschiebungen. Heute wurden beide geleert. In wie vielen Tagen werden sie das nächste Mal am selben Tag geleert?',
      a: 42, r: [2, 1, 1, 1, 0],
      ex: 'Gesucht ist die kleinste Zahl, die durch 14 und durch 21 teilbar ist: 42 = 3 × 14 = 2 × 21.' },
    { id: 't2c-zwei-kassen', fam: 'schlange-zwei-kassen', cat: 'Zeit', type: 'number',
      q: 'An zwei Kassen braucht jeder Kunde genau 4 Minuten. Gerade beginnen beide Kassen mit einem neuen Kunden. In der gemeinsamen Schlange warten außerdem noch 7 Leute vor dir. Nach wie vielen Minuten bist du fertig?',
      a: 20, r: [2, 0, 2, 1, 0],
      ex: 'Vor dir sind 2 + 7 = 9 Kunden, du bist der 10. Alle 4 Minuten werden zwei fertig – du kommst in der 5. Runde dran und bist nach 5 × 4 = 20 Minuten fertig.' },
    { id: 't2c-pforte', fam: 'besetzung-rund-um-die-uhr', cat: 'Zeit', type: 'number',
      q: 'Die Pforte einer Klinik muss rund um die Uhr an allen sieben Wochentagen mit genau einer Person besetzt sein. Jeder Mitarbeiter arbeitet höchstens 40 Stunden pro Woche. Wie viele Mitarbeiter braucht man mindestens?',
      a: 5, r: [2, 1, 1, 1, 0],
      ex: 'Eine Woche hat 7 × 24 = 168 Stunden. Vier Mitarbeiter schaffen nur 160 Stunden, also braucht man 5.' },

    // ===== schwer =====
    { id: 't2c-takt-nie', fam: 'takt-versetzt-nie', cat: 'Zeit', type: 'choice',
      q: 'Linie 1 fährt ab 6:00 Uhr alle 12 Minuten, Linie 2 ab 6:05 Uhr alle 15 Minuten – beide von derselben Haltestelle, den ganzen Tag. Wann fahren beide zum ersten Mal zur selben Minute ab?',
      opts: ['Nie', '7:00 Uhr', '7:05 Uhr', '8:05 Uhr'], a: 0, r: [2, 2, 2, 1, 0],
      ex: 'Linie 1 fährt immer zur Minute 00, 12, 24, 36 oder 48, Linie 2 immer zur Minute 05, 20, 35 oder 50. Diese Minuten stimmen nie überein.' },
    { id: 't2c-ueberrunden', fam: 'ueberrunden-statt-kgv', cat: 'Zeit', type: 'number',
      q: 'Anna und Ben starten gleichzeitig an derselben Stelle einer Laufbahn und laufen in dieselbe Richtung. Anna braucht für eine Runde 60 Sekunden, Ben 100 Sekunden. Nach wie vielen Sekunden überholt Anna Ben zum ersten Mal?',
      a: 150, r: [2, 2, 2, 1, 0],
      ex: 'Nach 150 Sekunden hat Anna 2½ Runden geschafft, Ben 1½ – sie hat genau eine Runde Vorsprung und überholt ihn. Bei 300 Sekunden (dem kgV) überholt sie ihn schon zum zweiten Mal.' },
    { id: 't2c-zuglaenge', fam: 'zug-tunnel', cat: 'Zeit', type: 'number',
      q: 'Ein Zug fährt mit gleichbleibendem Tempo in 6 Sekunden an einem Mast vorbei. Über eine 300 m lange Brücke braucht er 21 Sekunden: von der Auffahrt der Lok bis der letzte Wagen die Brücke verlässt. Wie viele Meter ist der Zug lang?',
      a: 120, r: [2, 2, 1, 2, 0],
      ex: 'Die Brücke kostet 21 − 6 = 15 Sekunden mehr, also schafft der Zug 300 m in 15 Sekunden – 20 m pro Sekunde. Am Mast ist er in 6 Sekunden vorbei: 6 × 20 = 120 m.' },
    { id: 't2c-waschen-trocknen', fam: 'waschen-trocknen-engpass', cat: 'Zeit', type: 'number',
      q: 'Eine Waschmaschine braucht für eine Ladung 90 Minuten, der Trockner 120 Minuten. Jedes Gerät schafft nur eine Ladung auf einmal, jede Ladung wird erst gewaschen, dann getrocknet. Du hast 3 Ladungen. Wie viele Minuten dauert es mindestens, bis alles trocken ist?',
      a: 450, r: [2, 2, 2, 1, 0],
      ex: 'Der Trockner ist der Engpass: Er kann erst nach 90 Minuten anfangen. Jede weitere Ladung ist gewaschen (nach 180 und 270 Minuten), bevor der Trockner frei wird (nach 210 und 330 Minuten) – er läuft also 3 × 120 = 360 Minuten ohne Pause: 90 + 360 = 450 Minuten.' },
    { id: 't2c-tage-alt', fam: 'alter-in-tagen', cat: 'Zeit', type: 'number',
      q: 'Mila wurde am 1. März 2027 geboren. Wie viele Tage sind von ihrer Geburt bis zu ihrem 3. Geburtstag vergangen?',
      a: 1096, r: [2, 1, 2, 1, 1],
      ex: 'Drei Jahre zu 365 Tagen wären 1095 Tage. Dazwischen liegt aber der 29. Februar 2028 – also sind es 1096 Tage.' },
    { id: 't2c-quadratjahr', fam: 'quadratjahr-alter', cat: 'Zeit', type: 'number',
      q: 'Herr Kurz wurde im 20. Jahrhundert geboren. In einem Jahr, dessen Jahreszahl eine Quadratzahl ist, wurde er genauso alt wie die Wurzel aus dieser Jahreszahl. In welchem Jahr wurde er geboren?',
      a: 1980, r: [2, 2, 1, 2, 1],
      ex: '45 × 45 = 2025: Wer 2025 genau 45 Jahre alt wurde, ist 1980 geboren. 44 × 44 = 1936 passt nicht – die Geburt wäre 1892 gewesen, also im 19. Jahrhundert –, und bei 46 × 46 = 2116 erst 2070, im 21. Jahrhundert.' },
    { id: 't2c-busumlauf', fam: 'busumlauf-anzahl', cat: 'Zeit', type: 'number',
      q: 'Ein Bus braucht für eine Richtung seiner Linie 25 Minuten. An jeder der beiden Endhaltestellen macht er 5 Minuten Pause und fährt dann zurück. Die Linie soll in beide Richtungen alle 10 Minuten fahren. Wie viele Busse braucht man mindestens?',
      a: 6, r: [2, 2, 1, 1, 0],
      ex: 'Ein Bus ist erst nach 25 + 5 + 25 + 5 = 60 Minuten wieder am Start. Damit dort alle 10 Minuten einer abfährt, braucht man 60 : 10 = 6 Busse.' },

    // ===== sehr schwer =====
    { id: 't2c-gegenbusse', fam: 'gegenverkehr-begegnungen', cat: 'Zeit', type: 'number',
      q: 'Zwischen Adorf und Bestadt fahren rund um die Uhr Busse: An beiden Orten fährt zu jeder vollen Stunde einer los, die Fahrzeit beträgt genau 3 Stunden. Wie vielen entgegenkommenden Bussen begegnet ein Bus unterwegs? (Begegnungen an den Endhaltestellen zählen nicht.)',
      a: 5, r: [2, 3, 2, 1, 0],
      ex: 'Fährt unser Bus von 12 bis 15 Uhr, trifft er unterwegs die Gegenbusse, die um 10, 11, 12, 13 und 14 Uhr losfahren – die von 10 und 11 Uhr sind bei seiner Abfahrt schon unterwegs. Der von 9 Uhr kommt genau bei seiner Abfahrt an, der von 15 Uhr fährt genau bei seiner Ankunft los.' },
    { id: 't2c-wartezeit-paradox', fam: 'wartezeit-ungleicher-takt', cat: 'Zeit', type: 'number',
      q: 'Der Abstand zwischen zwei aufeinanderfolgenden Bussen beträgt abwechselnd 4 und 12 Minuten: 8:00, 8:04, 8:16, 8:20, 8:32 Uhr und so weiter. Du kommst zu einem rein zufälligen Zeitpunkt an die Haltestelle. Wie viele Minuten wartest du im Durchschnitt auf den nächsten Bus?',
      a: 5, r: [2, 3, 3, 2, 1],
      ex: 'In 12 von 16 Minuten landest du in der langen Lücke und wartest im Schnitt 6 Minuten, sonst im Schnitt 2: ¾ × 6 + ¼ × 2 = 5 Minuten – nicht 4, wie der mittlere Abstand von 8 Minuten vermuten lässt.' },
    { id: 't2c-opa-silvester', fam: 'silvester-geburt', cat: 'Zeit', type: 'number',
      q: 'Am 1. Januar sagt Opa Karl, und er sagt die Wahrheit: „Vorgestern war ich noch 70 – und nächstes Jahr werde ich 73.“ Wie alt ist er heute?',
      a: 71, r: [2, 3, 2, 1, 0],
      ex: 'Karl hat am 31. Dezember Geburtstag: Am 30. Dezember war er 70, gestern wurde er 71, Ende dieses Jahres wird er 72 und nächstes Jahr 73. Heute ist er 71.' },
    { id: 't2c-damals-als', fam: 'alter-damals-als', cat: 'Zeit', type: 'number',
      q: 'Anna ist heute doppelt so alt, wie Ben damals war, als Anna so alt war, wie Ben heute ist. Zusammen sind die beiden heute 35 Jahre alt. Wie alt ist Anna heute?',
      a: 20, r: [3, 2, 2, 2, 0],
      ex: 'Anna ist 20, Ben 15: Vor 5 Jahren war Anna 15 – so alt wie Ben heute –, und Ben war 10. Heute ist Anna doppelt so alt wie diese 10.' },
    { id: 't2c-entgegenlaufen', fam: 'abholen-entgegenlaufen', cat: 'Zeit', type: 'number',
      q: 'Papa ist sonst genau um 16:00 Uhr an der Schule und fährt mit Mia sofort heim. Heute läuft Mia ihm ab 15:30 Uhr entgegen. Papa fährt wie immer los, nimmt sie unterwegs auf, wendet sofort – und sie sind 10 Minuten früher daheim. Wie viele Minuten lief Mia?',
      a: 25, r: [2, 3, 2, 1, 0],
      ex: 'Das Auto spart 10 Minuten, also 5 Minuten pro Richtung: Papa trifft Mia 5 Minuten vor der Schule, um 15:55 Uhr. Mia war also 25 Minuten unterwegs.' },
    { id: 't2c-bustakt', fam: 'busse-ueberholen-begegnen', cat: 'Zeit', type: 'number',
      q: 'Du gehst gleichmäßig eine Straße entlang. Busse fahren dort in beide Richtungen, alle gleich schnell und in beiden Richtungen im gleichen Abstand. Alle 6 Minuten überholt dich einer, alle 3 Minuten kommt dir einer entgegen. In welchem Minutentakt fahren die Busse?',
      a: 4, r: [3, 3, 2, 2, 0],
      ex: 'Pro Minute schrumpft der Abstand zu einem Bus von hinten um ⅙ des Busabstands (Bustempo minus dein Tempo), zu einem entgegenkommenden um ⅓ (Bustempo plus dein Tempo). Der Mittelwert ¼ ist das Bustempo allein – also kommt alle 4 Minuten ein Bus.' },
  ]);
})();
