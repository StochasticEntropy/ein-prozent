// Drehbuch des Duos für „Schluss mit lustig“ (show/).
// Jede Gruppe enthält Szenen: { id, lines: [['v'|'h', Text], …], mode?, jokerCost?, laenge?, regel?, takes? }.
// v = Vera Brandt, h = Julian Kranz.
// mode: 'solo' (du) | 'gruppe' (ihr); weggelassen = passt in beiden Modi.
// jokerCost: 500 | 250; weggelassen = kostenneutral (passt für 0/1/2/3 Joker).
// laenge: 'lang' (19 Fragen) | 'kurz' (10 Fragen); weggelassen = beide Längen.
// regel: optionales Index-Array der Zeilen, die Spielregeln ansagen.
// Alle Zahlen im gesprochenen Text sind ausgeschrieben (keine Ziffern 0-9).
// Keine Spielernamen, keine Fragentexte, keine Fragen-Zahlen, niemals „Sie“/„Ihnen“.
// takes: nur diese Zeilen stimmen mit der Aufnahme in show/voice/<id>-<zeile>.m4a überein.
// Ohne Freigabe spricht eine lokale deutsche Stimme. IDs bleiben für die Dialogrotation stabil.
// Bei Textänderungen die Zeile aus takes entfernen. Test gegen das Aufnahmebuch in show/lines-neu.json.
(function (root) {
  const L = {
    // =========================================================================
    // 1. AUFTAKT (Lang 19 Fragen, Kurz 10 Fragen, Folgesendung)
    // =========================================================================
    auftaktLang: [
      { id: 'auftakt-lang-0', laenge: 'lang', regel: [0], takes: [0, 1, 2], lines: [
        ['v', 'So, neunzehn Fragen. Wer falsch liegt, fliegt.'],
        ['h', 'Klingt ja erstmal ganz gemütlich.'],
        ['v', 'Wird es nicht.'],
      ] },
      { id: 'auftakt-lang-1', laenge: 'lang', regel: [0], lines: [
        ['v', 'Neunzehn Fragen, tausend Euro Einsatz. Wir fangen bei neunzig Prozent an.'],
        ['h', 'Ich rechne schon.'],
        ['v', 'Mit dem Gewinn?'],
      ] },
      { id: 'auftakt-lang-2', mode: 'gruppe', laenge: 'lang', regel: [0], takes: [0, 1], lines: [
        ['v', 'Schluss mit lustig. Neunzehn Fragen. Wer fliegt, spielt für die Ehre weiter.'],
        ['h', 'Seid wach. Ehre zahlt die nächste Runde nicht.'],
      ] },
      { id: 'auftakt-lang-3', mode: 'solo', laenge: 'lang', regel: [0], lines: [
        ['v', 'Neunzehn Fragen gegen Julian und das Studio. Du startest mit tausend Euro.'],
        ['h', 'Mein Vorsatz für heute? Zweimal lesen.'],
      ] },
      { id: 'auftakt-lang-4', laenge: 'lang', regel: [0], takes: [0, 1], lines: [
        ['v', 'Neunzehn Fragen, hundert Leute, ein Jackpot. Am Anfang lächeln noch alle.'],
        ['h', 'Ich lächle immer. Bis es knapp wird.'],
      ] },
    ],

    auftaktKurz: [
      { id: 'auftakt-kurz-0', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Die Kurzfassung. Zehn Fragen von neunzig Prozent bis auf eins.'],
        ['h', 'Zehn Fragen. Und die Zugabe?'],
        ['v', 'Die heißt Revanche.'],
      ] },
      { id: 'auftakt-kurz-1', laenge: 'kurz', regel: [0], takes: [0, 1], lines: [
        ['v', 'Zehn Fragen, große Schritte. Wer falsch liegt, zahlt ein.'],
        ['h', 'Super. Da fliegt man wenigstens effizient.'],
      ] },
      { id: 'auftakt-kurz-2', mode: 'gruppe', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Zehn Fragen. Seid ihr euch meistens einig?'],
        ['h', 'Bei Geld hört die Einigkeit auf.'],
        ['v', 'Bei Rätseln oft schon früher.'],
      ] },
      { id: 'auftakt-kurz-3', mode: 'solo', laenge: 'kurz', regel: [0], takes: [0, 1], lines: [
        ['v', 'Zehn Fragen bis ein Prozent. Ein Fehler, und dein Geld ist weg.'],
        ['h', 'Hart, aber immerhin schnell vorbei.'],
      ] },
      { id: 'auftakt-kurz-4', laenge: 'kurz', regel: [0], takes: [0, 1], lines: [
        ['v', 'Schluss mit lustig in kurz. Zehn Fragen, hundert Leute, tausend Euro Einsatz.'],
        ['h', 'Ich bin bereit. Kann losgehen.'],
      ] },
    ],

    auftaktFolge: [
      { id: 'auftakt-folge-0', takes: [0], lines: [
        ['v', 'Neue Runde. Alle wieder bei tausend Euro.'],
      ] },
      { id: 'auftakt-folge-1', takes: [0], lines: [
        ['h', 'Diesmal null Fehler.'],
        ['v', 'Ab wann genau?'],
      ] },
      { id: 'auftakt-folge-2', mode: 'gruppe', takes: [0], lines: [
        ['v', 'Ihr wollt es wirklich nochmal wissen. Na gut.'],
      ] },
      { id: 'auftakt-folge-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Neue Runde. Mal sehen, wie weit du kommst.'],
      ] },
      { id: 'auftakt-folge-4', takes: [0], lines: [
        ['h', 'Jetzt bin ich endlich warm.'],
        ['v', 'Dann gleich zur Sache.'],
      ] },
    ],

    // =========================================================================
    // 2. KATEGORIEN (kurze Einwürfe vor der Frage)
    // =========================================================================
    'kat-Sprache': [
      { id: 'kat-sprache-0', lines: [
        ['h', 'Sprache. Ein Wort?'],
        ['v', 'Das waren drei.'],
      ] },
      { id: 'kat-sprache-1', takes: [0], lines: [
        ['v', 'Sprache. Hier zählt jedes einzelne Wort.'],
      ] },
      { id: 'kat-sprache-2', takes: [0], lines: [
        ['h', 'Sprache liegt mir. Ich lese sogar Fußnoten.'],
      ] },
      { id: 'kat-sprache-3', lines: [
        ['v', 'Sprache. Wie viel passt in einen Satz?'],
      ] },
    ],

    'kat-Zahlen': [
      { id: 'kat-zahlen-0', lines: [
        ['h', 'Zahlen. Mit Gefühl?'],
        ['v', 'Auf zwei Stellen genau.'],
      ] },
      { id: 'kat-zahlen-1', takes: [0], lines: [
        ['v', 'Zahlen. Klingt nach Rechnen, ist eine Falle.'],
      ] },
      { id: 'kat-zahlen-2', takes: [0], lines: [
        ['h', 'Zahlen. Da gibt es wenigstens kein Hin und Her.'],
      ] },
      { id: 'kat-zahlen-3', takes: [0], lines: [
        ['v', 'Zahlen. Einmal nachdenken, bevor man tippt.'],
      ] },
    ],

    'kat-Zeit': [
      { id: 'kat-zeit-0', lines: [
        ['h', 'Zeit. Wie spät?'],
        ['v', 'Für die Antwort zu früh.'],
      ] },
      { id: 'kat-zeit-1', takes: [0], lines: [
        ['v', 'Zeit. Klingt harmlos, bis man kurz nachrechnet.'],
      ] },
      { id: 'kat-zeit-2', takes: [0], lines: [
        ['h', 'Zeitfragen mag ich. Da verliert man Stunden.'],
      ] },
      { id: 'kat-zeit-3', takes: [0], lines: [
        ['v', 'Zeit. Nicht schätzen, kurz nachzählen.'],
      ] },
    ],

    'kat-Bilder': [
      { id: 'kat-bilder-0', takes: [0], lines: [
        ['h', 'Ein Bild. Ein Blick.'],
        ['v', 'Ich nehm noch einen.'],
      ] },
      { id: 'kat-bilder-1', takes: [0], lines: [
        ['v', 'Bilder. Genau hinschauen hilft hier wirklich.'],
      ] },
      { id: 'kat-bilder-2', takes: [0], lines: [
        ['h', 'Endlich mal was zum Anschauen statt endlos Text.'],
      ] },
      { id: 'kat-bilder-3', lines: [
        ['v', 'Bilder. Was bleibt beim zweiten Blick?'],
      ] },
    ],

    'kat-Logik': [
      { id: 'kat-logik-0', takes: [0], lines: [
        ['h', 'Logik. Bauchgefühl.'],
        ['v', 'Logisch, sagt der Bauch.'],
      ] },
      { id: 'kat-logik-1', takes: [0], lines: [
        ['v', 'Logik. Kein Schulwissen, nur ein ruhiger Kopf.'],
      ] },
      { id: 'kat-logik-2', takes: [0], lines: [
        ['h', 'Logik. Einmal geradeaus denken, fertig.'],
      ] },
      { id: 'kat-logik-3', lines: [
        ['v', 'Logik. Welche Annahme hält stand?'],
      ] },
    ],

    // =========================================================================
    // 3. JULIANS TIPPS („Wer hat was?“)
    // =========================================================================
    tipA: [
      { id: 'tip-a-0', takes: [0], lines: [['h', 'Ganz klar A. Steht ja nicht umsonst ganz oben.']] },
      { id: 'tip-a-1', takes: [0], lines: [['h', 'Ich habe A. Der Rest ergibt keinen Sinn.']] },
      { id: 'tip-a-2', takes: [0], lines: [['h', 'Antwort A. Da muss ich gar nicht lange überlegen.']] },
      { id: 'tip-a-3', lines: [['h', 'A. Ich hör schon die Gegenargumente.']] },
    ],

    tipB: [
      { id: 'tip-b-0', lines: [['h', 'Ich hab B. Die Begründung reiche ich nach.']] },
      { id: 'tip-b-1', takes: [0], lines: [['h', 'Ich bin bei B. Sieht einfach vernünftig aus.']] },
      { id: 'tip-b-2', takes: [0], lines: [['h', 'Antwort B. Habe ich nach zwei Sekunden gesehen.']] },
      { id: 'tip-b-3', takes: [0], lines: [['h', 'B. Wenn das nicht stimmt, weiß ich auch nicht.']] },
    ],

    tipC: [
      { id: 'tip-c-0', lines: [['h', 'Ich nehm C. Und halte mich mit Wetten zurück.']] },
      { id: 'tip-c-1', takes: [0], lines: [['h', 'Ich nehme C. Im Zweifel liegt die Wahrheit da.']] },
      { id: 'tip-c-2', lines: [['h', 'C. Da würde ich jetzt gern die Lösung sehen.']] },
      { id: 'tip-c-3', takes: [0], lines: [['h', 'Antwort C. Kann man selbstbewusst einloggen.']] },
    ],

    tipD: [
      { id: 'tip-d-0', takes: [0], lines: [['h', 'D. Die Lösung verstecken die immer unten.']] },
      { id: 'tip-d-1', takes: [0], lines: [['h', 'Ich liege bei D. Erschreckend eindeutig.']] },
      { id: 'tip-d-2', takes: [0], lines: [['h', 'Antwort D. Klingt am klügsten, also stimmt es.']] },
      { id: 'tip-d-3', takes: [0], lines: [['h', 'Ganz klar D. Alles davor ist nur Ablenkung.']] },
    ],

    tipOffen: [
      { id: 'tip-offen-0', takes: [0], lines: [['h', 'Steht. Habe ich im Kopf sofort gesehen.']] },
      { id: 'tip-offen-1', lines: [['h', 'Eingeloggt. Jetzt bin ich auf den Weg gespannt.']] },
      { id: 'tip-offen-2', takes: [0], lines: [['h', 'Meine Antwort sitzt. Da rüttle ich nicht mehr dran.']] },
      { id: 'tip-offen-3', takes: [0], lines: [['h', 'Fertig getippt. War mir eigentlich sofort klar.']] },
    ],

    // =========================================================================
    // 4. STUFEN-ÜBERGÄNGE & JOKER
    // =========================================================================
    stufeMitte: [
      { id: 'stufe-mitte-0', takes: [0], lines: [
        ['v', 'Das Aufwärmen ist vorbei. Ab jetzt wird ausgesiebt.'],
      ] },
      { id: 'stufe-mitte-1', takes: [0], lines: [
        ['v', 'Mitte der Leiter. Ab hier reicht Bauchgefühl nicht mehr.'],
      ] },
      { id: 'stufe-mitte-2', takes: [0], lines: [
        ['v', 'Es wird spürbar enger.'],
        ['h', 'Merkwürdig. Dabei wird immer mehr Platz frei.'],
      ] },
      { id: 'stufe-mitte-3', lines: [
        ['v', 'Auf halber Strecke. Wer hat noch den ganzen Einsatz?'],
      ] },
    ],

    stufeSchwer: [
      { id: 'stufe-schwer-0', takes: [0], lines: [
        ['v', 'Jetzt wird die Luft dünn. Die leichten Fragen sind durch.'],
      ] },
      { id: 'stufe-schwer-1', lines: [
        ['v', 'Gleich wird es still im Saal.'],
        ['h', 'Ich denk gern laut.'],
      ] },
      { id: 'stufe-schwer-2', takes: [0], lines: [
        ['v', 'Schweres Gelände. Ein falscher Gedanke, und das Geld ist weg.'],
      ] },
      { id: 'stufe-schwer-3', lines: [
        ['v', 'Jetzt wird es spannend. Schon eine Idee, wer bis ins Finale kommt?'],
      ] },
    ],

    jokerFrei: [
      { id: 'joker-frei-0', regel: [0], takes: [0], lines: [
        ['v', 'Ein Joker ist frei. Wer unsicher ist, kann sich vorbeikaufen.'],
      ] },
      { id: 'joker-frei-1', regel: [0], takes: [0], lines: [
        ['v', 'Ab jetzt steht ein Joker bereit. Kostet eigenes Geld, rettet aber die Runde.'],
      ] },
      { id: 'joker-frei-2', takes: [0], lines: [
        ['v', 'Neuer Joker freigeschaltet.'],
        ['h', 'Den hab ich lieber als einen guten Rat.'],
      ] },
      { id: 'joker-frei-3', jokerCost: 500, regel: [0], takes: [0], lines: [
        ['v', 'Joker ist frei. Fünfhundert Euro aus dem eigenen Einsatz, direkt in den Jackpot.'],
      ] },
      { id: 'joker-frei-4', jokerCost: 250, regel: [0], takes: [0], lines: [
        ['v', 'Joker freigeschaltet. Zweihundertfünfzig Euro, und man darf eine Frage auslassen.'],
      ] },
    ],

    jokerGezogen: [
      { id: 'joker-gezogen-0', lines: [
        ['v', 'Ein Joker. Die Neugier ist damit noch lange nicht gestillt.'],
      ] },
      { id: 'joker-gezogen-1', takes: [0], lines: [
        ['v', 'Eingekauft. Das Geld wandert direkt in den Jackpot.'],
      ] },
      { id: 'joker-gezogen-2', lines: [
        ['h', 'Wie teuer ist eigentlich ein Irrtum?'],
        ['v', 'Manchmal teurer als der Joker.'],
      ] },
      { id: 'joker-gezogen-3', takes: [0], lines: [
        ['v', 'Lieber zahlen als raten. Kann man machen.'],
      ] },
      { id: 'joker-gezogen-4', takes: [0], lines: [
        ['v', 'Weitergekauft. Der Jackpot sagt danke.'],
      ] },
      { id: 'joker-gezogen-5', takes: [0, 1], lines: [
        ['h', 'Ein Joker ist nur ein teures Schulterzucken.'],
        ['v', 'Rettet aber die Runde.'],
      ] },
      { id: 'joker-gezogen-6', jokerCost: 500, takes: [0], lines: [
        ['v', 'Fünfhundert Euro für eine Pause. Das muss man sich leisten wollen.'],
      ] },
      { id: 'joker-gezogen-7', jokerCost: 250, takes: [0], lines: [
        ['v', 'Zweihundertfünfzig Euro in den Topf, dafür eine Runde Ruhe.'],
      ] },
    ],

    // =========================================================================
    // 5. HÄUFIGE REAKTIONEN – GRUPPE & ALLGEMEIN
    // =========================================================================
    alleRichtig: [
      { id: 'alle-richtig-0', takes: [0], lines: [
        ['v', 'Alle richtig. Kurz und schmerzlos.'],
      ] },
      { id: 'alle-richtig-1', lines: [
        ['v', 'Kein einziger Patzer. Worüber streiten wir jetzt?'],
      ] },
      { id: 'alle-richtig-2', lines: [
        ['h', 'Alle richtig. Mich interessieren jetzt die Umwege.'],
      ] },
      { id: 'alle-richtig-3', lines: [
        ['v', 'Alle am Tisch richtig. Ob auch alle denselben Weg genommen haben?'],
      ] },
      { id: 'alle-richtig-4', takes: [0, 1], lines: [
        ['v', 'Alle durch.'],
        ['h', 'Sag ich doch, ganz entspannt.'],
      ] },
      { id: 'alle-richtig-5', mode: 'gruppe', lines: [
        ['v', 'Ihr seid euch einig. Und die Lösung gibt euch recht.'],
      ] },
      { id: 'alle-richtig-6', mode: 'gruppe', takes: [0, 1], lines: [
        ['v', 'Sauber gelöst. Niemand verliert Geld.'],
        ['h', 'Noch nicht, ihr Lieben.'],
      ] },
    ],

    alleFalsch: [
      { id: 'alle-falsch-0', takes: [0], lines: [
        ['v', 'Alle falsch. Immerhin konsequent.'],
      ] },
      { id: 'alle-falsch-1', takes: [0], lines: [
        ['v', 'Niemand. Nicht eine einzige richtige Antwort.'],
      ] },
      { id: 'alle-falsch-2', lines: [
        ['h', 'Mich interessiert, wo wir abgebogen sind.'],
        ['v', 'Mal sehen, ob es dieselbe Stelle war.'],
      ] },
      { id: 'alle-falsch-3', takes: [0], lines: [
        ['v', 'Komplett abgeräumt. Die Frage gewinnt zu null.'],
      ] },
      { id: 'alle-falsch-4', takes: [0], lines: [
        ['h', 'Die war aber auch fies gestellt.'],
        ['v', 'Was genau hat uns erwischt?'],
      ] },
      { id: 'alle-falsch-5', lines: [
        ['v', 'Kein Treffer. Waren wir wenigstens aus demselben Grund so sicher?'],
      ] },
      { id: 'alle-falsch-6', mode: 'gruppe', lines: [
        ['v', 'Kein Punkt für euch. Woran lag es?'],
      ] },
    ],

    spielerRaus: [
      { id: 'spieler-raus-0', takes: [0], lines: [
        ['v', 'Und raus. Das Geld geht in den Topf, ab jetzt zählt die Ehre.'],
      ] },
      { id: 'spieler-raus-1', takes: [0], lines: [
        ['v', 'Das war es mit dem Einsatz. Willkommen in der Ehrenrunde.'],
      ] },
      { id: 'spieler-raus-2', takes: [0, 1], lines: [
        ['h', 'Autsch. Aber für die Ehre spielen ist doch auch schön.'],
        ['v', 'Sagt man immer, wenn das Geld weg ist.'],
      ] },
      { id: 'spieler-raus-3', takes: [0], lines: [
        ['v', 'Raus aus dem Rennen. Eine falsche Antwort reicht eben.'],
      ] },
      { id: 'spieler-raus-4', takes: [0], lines: [
        ['v', 'Geld weg, Ehre bleibt. Ab jetzt ohne Druck.'],
      ] },
      { id: 'spieler-raus-5', lines: [
        ['h', 'Und was zählt jetzt noch?'],
        ['v', 'Jede richtige Antwort in der Tischwertung.'],
      ] },
      { id: 'spieler-raus-6', mode: 'solo', takes: [0, 1], lines: [
        ['v', 'Raus. Dein Geld liegt im Topf, ab jetzt Ehrenrunde.'],
        ['h', 'Kopf hoch. Ehre kostet nichts.'],
      ] },
      { id: 'spieler-raus-7', mode: 'gruppe', lines: [
        ['v', 'Am Tisch wird es enger. Auch in der Ehrenrunde zählt ihr weiter mit.'],
      ] },
    ],

    holgerRichtig: [
      { id: 'holger-richtig-0', takes: [0], lines: [
        ['h', 'Gewusst. Gar nicht erst gezuckt.'],
      ] },
      { id: 'holger-richtig-1', takes: [0], lines: [
        ['h', 'Treffer. Ich habe heute einfach einen Lauf.'],
        ['v', 'Wie weit trägt der?'],
      ] },
      { id: 'holger-richtig-2', lines: [
        ['v', 'Julian hat recht. Ob er denselben Weg genommen hat wie ich?'],
      ] },
      { id: 'holger-richtig-3', takes: [0], lines: [
        ['h', 'Bitte sehr. Einfach mal sauber abgeliefert.'],
      ] },
      { id: 'holger-richtig-4', takes: [1], lines: [
        ['v', 'Julian, du hast recht. Interessant.'],
        ['h', 'Warum klingst du dabei so überrascht?'],
      ] },
      { id: 'holger-richtig-5', takes: [0, 1], lines: [
        ['h', 'Jawohl. Genau so hatte ich das im Kopf.'],
        ['v', 'Zufall sieht manchmal genauso aus.'],
      ] },
      { id: 'holger-richtig-6', lines: [
        ['v', 'Ein Treffer für Julian. Jetzt die Probe aufs Exempel.'],
      ] },
    ],

    holgerFalsch: [
      { id: 'holger-falsch-0', lines: [
        ['v', 'Julian liegt daneben. Wer hatte denselben Gedanken?'],
      ] },
      { id: 'holger-falsch-1', lines: [
        ['h', 'Halbe Punkte?'],
        ['v', 'Ganze Fragen, ganze Punkte.'],
      ] },
      { id: 'holger-falsch-2', takes: [1], lines: [
        ['v', 'Diesmal nicht, Julian.'],
        ['h', 'Ich habe halt um eine Ecke zu viel gedacht.'],
      ] },
      { id: 'holger-falsch-3', lines: [
        ['v', 'Julian hätte ich das sofort abgekauft. Es stimmt aber nicht.'],
      ] },
      { id: 'holger-falsch-4', lines: [
        ['h', 'Ich beantrage eine zweite Lesung.'],
        ['v', 'Gern. Das Ergebnis steht schon fest.'],
      ] },
      { id: 'holger-falsch-5', lines: [
        ['v', 'Julians Antwort klingt gut. Wo hakt es?'],
      ] },
      { id: 'holger-falsch-6', lines: [
        ['h', 'Jetzt seh ich meinen Fehler. Zu spät.'],
      ] },
    ],

    holgerRaus: [
      { id: 'holger-raus-0', lines: [
        ['h', 'Ist mein Geld weg?'],
        ['v', 'Ja, Julian.'],
        ['h', 'Ganz?'],
        ['v', 'Im Jackpot. Von hier aus hast du beste Sicht.'],
      ] },
      { id: 'holger-raus-1', takes: [1], lines: [
        ['v', 'Julian ist raus. Sein Restgeld geht in den Jackpot.'],
        ['h', 'Na großartig. Dann eben Ehrenrunde.'],
      ] },
      { id: 'holger-raus-2', lines: [
        ['h', 'Ich hätte da noch eine Frage.'],
        ['v', 'Du darfst alle mitspielen, Julian. Für die Ehre.'],
      ] },
      { id: 'holger-raus-3', takes: [1], lines: [
        ['v', 'Julian, du bist aus dem Rennen um den Jackpot.'],
        ['h', 'Ich bleibe trotzdem sitzen. Aus Prinzip.'],
      ] },
      { id: 'holger-raus-4', lines: [
        ['v', 'Julian ist raus. Ab jetzt darf er ganz entspannt recht haben.'],
      ] },
      { id: 'holger-raus-5', lines: [
        ['h', 'Dann war das wohl mein letzter Auftritt?'],
        ['v', 'In der Tischwertung geht noch was.'],
        ['h', 'Dann bleib ich.'],
      ] },
    ],

    mehrheitFalsch: [
      { id: 'mehrheit-falsch-0', takes: [0], lines: [
        ['v', 'Die Mehrheit liegt daneben. Gut, dass hier nicht abgestimmt wird.'],
      ] },
      { id: 'mehrheit-falsch-1', lines: [
        ['v', 'Die Mehrheit lag daneben. Wem ist der entscheidende Punkt aufgefallen?'],
      ] },
      { id: 'mehrheit-falsch-2', lines: [
        ['h', 'Mehr falsche als richtige Antworten. Jetzt bin ich neugierig.'],
      ] },
      { id: 'mehrheit-falsch-3', lines: [
        ['v', 'Mehr als die Hälfte daneben.'],
        ['h', 'Dann nehmen wir uns die Zeit fürs Warum.'],
      ] },
      { id: 'mehrheit-falsch-4', takes: [0], lines: [
        ['v', 'Die Falle hat geliefert. Der Großteil ist reingetappt.'],
      ] },
      { id: 'mehrheit-falsch-5', mode: 'gruppe', lines: [
        ['v', 'Die meisten von euch lagen daneben. Lasst uns den Knackpunkt suchen.'],
      ] },
      { id: 'mehrheit-falsch-6', mode: 'gruppe', lines: [
        ['v', 'Die meisten von euch lagen falsch.'],
        ['h', 'Knapp oder grundsätzlich?'],
      ] },
    ],

    tischGeteilt: [
      { id: 'tisch-geteilt-0', takes: [0], lines: [
        ['v', 'Halb richtig, halb falsch. Sauber geteilt.'],
      ] },
      { id: 'tisch-geteilt-1', lines: [
        ['v', 'Genau die Hälfte hat es. Jetzt würde ich gern beide Seiten hören.'],
      ] },
      { id: 'tisch-geteilt-2', takes: [0], lines: [
        ['h', 'Unentschieden am Tisch.'],
        ['v', 'Nach Stimmen schon. Nach Punkten nicht.'],
      ] },
      { id: 'tisch-geteilt-3', lines: [
        ['v', 'Die Hälfte von euch hat es. Für eine Mehrheit fehlt genau eine Stimme.'],
      ] },
      { id: 'tisch-geteilt-4', takes: [0], lines: [
        ['v', 'Mitten durch den Tisch. Das gibt gleich noch Diskussionen.'],
      ] },
      { id: 'tisch-geteilt-5', mode: 'gruppe', takes: [0], lines: [
        ['v', 'Ihr seid exakt gespalten. Eine Seite nickt, die andere schaut weg.'],
      ] },
      { id: 'tisch-geteilt-6', mode: 'gruppe', lines: [
        ['h', 'Ihr habt ein Patt. Stichentscheid?'],
        ['v', 'Den hat die Lösung schon gefällt.'],
      ] },
    ],

    alleingang: [
      { id: 'alleingang-0', takes: [0], lines: [
        ['v', 'Genau eine richtige Antwort am ganzen Tisch. Alle anderen daneben.'],
      ] },
      { id: 'alleingang-1', takes: [0], lines: [
        ['v', 'Ein sauberer Alleingang. Der Rest darf jetzt kurz neidisch schauen.'],
      ] },
      { id: 'alleingang-2', lines: [
        ['h', 'Ein einziger Treffer am Tisch. Darf ich applaudieren?'],
        ['v', 'Unbedingt.'],
      ] },
      { id: 'alleingang-3', takes: [0], lines: [
        ['v', 'Alle daneben, bis auf eine Person. Stark.'],
      ] },
      { id: 'alleingang-4', takes: [0], lines: [
        ['v', 'Allein richtig gelegen. Manchmal reicht eben ein klarer Kopf.'],
      ] },
      { id: 'alleingang-5', takes: [0], lines: [
        ['v', 'Nur ein Treffer am Tisch. Der Rest schweigt gerade sehr laut.'],
      ] },
      { id: 'alleingang-6', mode: 'gruppe', lines: [
        ['v', 'Nur eine Person von euch hat es. Lasst euch den Gedankengang erzählen.'],
      ] },
    ],

    // =========================================================================
    // 6. HÄUFIGE REAKTIONEN – SOLO
    // =========================================================================
    soloRichtigLeicht: [
      { id: 'solo-r-leicht-0', takes: [0], lines: [
        ['v', 'Richtig. Pflichtprogramm erledigt.'],
      ] },
      { id: 'solo-r-leicht-1', mode: 'solo', lines: [
        ['v', 'Richtig. Du hast die Stelle erwischt, auf die es ankommt.'],
      ] },
      { id: 'solo-r-leicht-2', takes: [0], lines: [
        ['h', 'Richtig. Gut, das war jetzt auch noch Aufwärmen.'],
      ] },
      { id: 'solo-r-leicht-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Korrekt. Noch kommst du ohne Kratzer durch.'],
      ] },
      { id: 'solo-r-leicht-4', mode: 'solo', lines: [
        ['v', 'Richtig. Jetzt hast du zwei Möglichkeiten.'],
        ['h', 'Feiern oder noch mal nachrechnen?'],
      ] },
      { id: 'solo-r-leicht-5', takes: [1], lines: [
        ['h', 'Und wenn das geraten war?'],
        ['v', 'Stimmt trotzdem.'],
      ] },
    ],

    soloFalschLeicht: [
      { id: 'solo-f-leicht-0', lines: [
        ['v', 'Daneben. Zu schnell entschieden?'],
        ['h', 'Ich kenne den Moment. Erst tippen, dann lesen.'],
      ] },
      { id: 'solo-f-leicht-1', lines: [
        ['v', 'Falsch. An welcher Stelle kippt der erste Gedanke?'],
      ] },
      { id: 'solo-f-leicht-2', mode: 'solo', lines: [
        ['h', 'Daneben. Jetzt hast du Zeit für den zweiten Blick.'],
      ] },
      { id: 'solo-f-leicht-3', mode: 'solo', lines: [
        ['v', 'Leider falsch. Was hättest du als Zweites probiert?'],
      ] },
      { id: 'solo-f-leicht-4', lines: [
        ['h', 'Falsch. Gibt es die Stelle auch in Zeitlupe?'],
        ['v', 'Wir können sie uns ansehen.'],
      ] },
      { id: 'solo-f-leicht-5', lines: [
        ['v', 'Falsch. Im Rückblick sieht die Frage gleich anders aus.'],
      ] },
    ],

    soloRichtigSchwer: [
      { id: 'solo-r-schwer-0', takes: [0], lines: [
        ['v', 'Richtig. Okay, das war stark.'],
      ] },
      { id: 'solo-r-schwer-1', mode: 'solo', takes: [0], lines: [
        ['v', 'Stimmt. Da wären die meisten gerade geflogen, du nicht.'],
      ] },
      { id: 'solo-r-schwer-2', mode: 'solo', lines: [
        ['h', 'Wie hast du das gesehen?'],
        ['v', 'Genau das will ich auch wissen. Richtig.'],
      ] },
      { id: 'solo-r-schwer-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Respekt. Die Frage ist fies, und du löst sie einfach.'],
      ] },
      { id: 'solo-r-schwer-4', lines: [
        ['v', 'Richtig. Was war hier der entscheidende Gedanke?'],
      ] },
      { id: 'solo-r-schwer-5', mode: 'solo', takes: [0], lines: [
        ['h', 'Ernsthaft? Du wusstest das?'],
        ['v', 'Die Antwort stimmt jedenfalls.'],
      ] },
    ],

    soloFalschSchwer: [
      { id: 'solo-f-schwer-0', mode: 'solo', takes: [0], lines: [
        ['v', 'Falsch. Aber bei der Frage bist du in sehr guter Gesellschaft.'],
      ] },
      { id: 'solo-f-schwer-1', takes: [0], lines: [
        ['v', 'Daneben. An der beißen sich die meisten die Zähne aus.'],
      ] },
      { id: 'solo-f-schwer-2', mode: 'solo', takes: [0], lines: [
        ['h', 'Mach dir nichts draus. Die war wirklich brutal.'],
      ] },
      { id: 'solo-f-schwer-3', lines: [
        ['v', 'Leider falsch. Wo wäre der Punkt zum Umdenken gewesen?'],
      ] },
      { id: 'solo-f-schwer-4', lines: [
        ['h', 'Falsch. Die würde ich gern noch mal in Ruhe sehen.'],
        ['v', 'Ich glaube, da lohnt sich der zweite Blick.'],
      ] },
      { id: 'solo-f-schwer-5', lines: [
        ['v', 'Leider daneben. Jetzt ist die Lösung der spannendere Teil.'],
      ] },
    ],

    // =========================================================================
    // 7. QUOTEN-KONTRASTE, ERKLÄR-BÜHNE & SCHLUSSPFIFF
    // =========================================================================
    quoteLeichtVergeigt: [
      { id: 'quote-leicht-0', lines: [
        ['v', 'Die hohe Quote macht den Fehler erst interessant.'],
      ] },
      { id: 'quote-leicht-1', lines: [
        ['v', 'Falsch. Eine hohe Quote ist eben auch nur ein Durchschnitt.'],
      ] },
      { id: 'quote-leicht-2', mode: 'gruppe', lines: [
        ['v', 'Die Quote sah bequem aus. Die meisten von euch hat es trotzdem erwischt.'],
      ] },
      { id: 'quote-leicht-3', lines: [
        ['v', 'Bei der Quote rechnet man kaum mit einem Patzer. Und da ist er.'],
      ] },
      { id: 'quote-leicht-4', mode: 'solo', lines: [
        ['v', 'Die Quote sprach für dich. Wo hat dich die Frage erwischt?'],
      ] },
    ],

    quoteSchwerGeknackt: [
      { id: 'quote-schwer-0', lines: [
        ['v', 'Genau für solche Antworten spielen wir bis hierher.'],
      ] },
      { id: 'quote-schwer-1', takes: [0], lines: [
        ['v', 'Gegen jede Statistik geknackt. Nicht schlecht.'],
      ] },
      { id: 'quote-schwer-2', takes: [0], lines: [
        ['v', 'Daran scheitern normalerweise fast alle. Hier offenbar nicht.'],
      ] },
      { id: 'quote-schwer-3', mode: 'gruppe', lines: [
        ['v', 'Ihr habt hier einen Treffer. Bei der Quote ist das eine Ansage.'],
      ] },
      { id: 'quote-schwer-4', mode: 'solo', takes: [0], lines: [
        ['v', 'Die Statistik war klar gegen dich. Hat dich wenig gestört.'],
      ] },
    ],

    tafelAuf: [
      { id: 'tafel-auf-0', takes: [0], lines: [['v', 'Schauen wir es uns in Ruhe an.']] },
      { id: 'tafel-auf-1', lines: [['v', 'Julian, komm mal mit an die Tafel.']] },
      { id: 'tafel-auf-2', lines: [['v', 'Kurz an die Tafel. Wo fällt die Entscheidung?']] },
      { id: 'tafel-auf-3', takes: [0], lines: [['v', 'Gut, einmal langsam zum Mitdenken.']] },
    ],

    pfiff: [
      { id: 'pfiff-0', takes: [0], lines: [['v', 'Eine Antwort fehlt noch. Die Uhr läuft jetzt runter.']] },
      { id: 'pfiff-1', takes: [0], lines: [['v', 'Letzte Sekunden. Wer jetzt nicht einloggt, verliert die Zeit.']] },
      { id: 'pfiff-2', lines: [['v', 'Noch eine Antwort. Bitte die Uhr im Blick behalten.']] },
      { id: 'pfiff-3', mode: 'gruppe', lines: [['h', 'Denkt ans Einloggen. Die letzten Sekunden laufen.']] },
    ],

    // =========================================================================
    // 8. AUSSTIEG NACH DREISSIG PROZENT & TOTALAUSFALL
    // =========================================================================
    ausstiegAnsage: [
      { id: 'ausstieg-ansage-0', regel: [0], takes: [0, 1], lines: [
        ['v', 'Dreißig Prozent sind geschafft. Wer noch Geld hat, kann jetzt aussteigen und es behalten.'],
        ['h', 'Aussteigen? Jetzt fängt der interessante Teil doch erst an.'],
      ] },
      { id: 'ausstieg-ansage-1', mode: 'gruppe', regel: [0], takes: [0], lines: [
        ['v', 'Ausstieg nach dreißig Prozent. Ihr könnt euer Restgeld sichern oder für den Jackpot drinbleiben.'],
        ['h', 'Wie viel wäre euch die nächste Frage wert?'],
      ] },
      { id: 'ausstieg-ansage-2', mode: 'solo', regel: [0], lines: [
        ['v', 'Dein Restgeld ist zum Greifen nah. Nimmst du es oder bleibst du im Rennen?'],
        ['h', 'Ich würde gern wissen, was als Nächstes kommt.'],
        ['v', 'Das erfährst du in beiden Fällen.'],
      ] },
      { id: 'ausstieg-ansage-3', regel: [0], lines: [
        ['v', 'Dreißig Prozent geschafft. Jetzt lässt sich das Restgeld sichern. Wer bleibt?'],
      ] },
    ],

    ausstiegGenommen: [
      { id: 'ausstieg-genommen-0', takes: [0], lines: [
        ['v', 'Ausgestiegen. Geld gesichert, ab jetzt läuft die Ehrenrunde.'],
      ] },
      { id: 'ausstieg-genommen-1', lines: [
        ['h', 'Also raus aus dem Rennen. Und die nächste Frage?'],
        ['v', 'Gibt es trotzdem. Ab jetzt für die Ehre.'],
      ] },
      { id: 'ausstieg-genommen-2', takes: [0], lines: [
        ['v', 'Vernünftig. Nicht spektakulär, aber immerhin mit Geld nach Hause.'],
      ] },
      { id: 'ausstieg-genommen-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Du nimmst das Geld und gehst kein Risiko mehr ein.'],
        ['h', 'Und morgen weißt du noch, was der Spaß wert war.'],
      ] },
    ],

    ausstiegAbgelehnt: [
      { id: 'ausstieg-abgelehnt-0', lines: [
        ['v', 'Am Tisch bleibt das Geld im Spiel. Der Jackpot lockt.'],
      ] },
      { id: 'ausstieg-abgelehnt-1', lines: [
        ['h', 'Ich hätte vorher gern die nächste Frage gesehen.'],
        ['v', 'Dann wär es keine Entscheidung mehr, Julian.'],
      ] },
      { id: 'ausstieg-abgelehnt-2', takes: [0], lines: [
        ['v', 'Kein Ausstieg. Dann geht es jetzt mit vollem Risiko weiter.'],
      ] },
      { id: 'ausstieg-abgelehnt-3', mode: 'gruppe', lines: [
        ['v', 'Ihr bleibt im Rennen. Dann sehen wir mal, was die nächste Frage bringt.'],
      ] },
    ],

    totalausfall: [
      { id: 'totalausfall-0', lines: [
        ['v', 'Aus dem Rennen um den Jackpot. Was bleibt außer der Ehre?'],
        ['h', 'Die Frage, wer hier wen schlägt.'],
      ] },
      { id: 'totalausfall-1', lines: [
        ['v', 'Für die Ehre geht noch was. Weiterspielen oder gleich zur Wertung?'],
      ] },
      { id: 'totalausfall-2', mode: 'gruppe', takes: [0, 1], lines: [
        ['v', 'Alle von euch sind raus. Für die Ehre weiter oder abbrechen?'],
        ['h', 'Weiterspielen.'],
      ] },
      { id: 'totalausfall-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Damit bist du raus aus dem Geld. Ehrenrunde bis zum Schluss, oder reicht es dir für heute?'],
      ] },
    ],

    // =========================================================================
    // 9. EIN-PROZENT-FINALE
    // =========================================================================
    finaleAnsage: [
      { id: 'finale-ansage-0', regel: [0], takes: [0, 1], lines: [
        ['v', 'Das Finale. Die Ein-Prozent-Frage. Keine Joker mehr, jetzt zählt nur diese eine Antwort.'],
        ['h', 'Mir wird schon vom Zusehen heiß.'],
      ] },
      { id: 'finale-ansage-1', regel: [0], takes: [1], lines: [
        ['v', 'Letzte Stufe. Ein Prozent. Jetzt zählt nur noch diese Frage.'],
        ['h', 'Klingt nach idealen Bedingungen.'],
        ['v', 'Wenn man der Jackpot ist.'],
      ] },
      { id: 'finale-ansage-2', regel: [0], takes: [0], lines: [
        ['v', 'Ein Prozent. Kein Netz, kein Joker, der ganze Topf auf dem Tisch.'],
      ] },
      { id: 'finale-ansage-3', regel: [0], takes: [0, 1], lines: [
        ['v', 'Die letzte Frage des Abends. Ein Prozent Quote. Jetzt zeigt sich, wer Nerven hat.'],
        ['h', 'Nerven habe ich. Ob es für die Antwort reicht, ist eine andere Frage.'],
      ] },
    ],

    finaleWahl: [
      { id: 'finale-wahl-0', regel: [0], takes: [0], lines: [
        ['v', 'Vor der letzten Frage die Wahl: zehntausend Euro sicher teilen oder alles auf den Jackpot setzen.'],
        ['h', 'Ich hätte gern einen Blick auf morgen.'],
      ] },
      { id: 'finale-wahl-1', mode: 'gruppe', regel: [0], takes: [0], lines: [
        ['v', 'Entscheidet geheim: den sicheren Anteil an zehntausend Euro nehmen oder auf die Ein-Prozent-Frage gehen.'],
      ] },
      { id: 'finale-wahl-2', mode: 'solo', regel: [0], takes: [0, 1], lines: [
        ['v', 'Deine Wahl: sicher an zehntausend Euro mitverdienen, oder alles riskieren für den Jackpot.'],
        ['h', 'Spiel durch. Wann kommt man schon so weit?'],
      ] },
      { id: 'finale-wahl-3', regel: [0], takes: [0], lines: [
        ['v', 'Sicher teilen oder voll aufs Ganze. Falsch im Finale bedeutet null Euro.'],
      ] },
    ],

    finaleGewonnen: [
      { id: 'finale-gewonnen-0', takes: [0, 1], lines: [
        ['v', 'Ein Prozent geknackt. Der Jackpot ist weg. Stark.'],
        ['h', 'Ich wollte gerade sagen, das schafft keiner.'],
      ] },
      { id: 'finale-gewonnen-1', takes: [1], lines: [
        ['v', 'Die Ein-Prozent-Frage ist gelöst. Hier am Tisch wird kassiert.'],
        ['h', 'Das gibt heute Abend aber eine Runde.'],
      ] },
      { id: 'finale-gewonnen-2', mode: 'solo', takes: [0], lines: [
        ['v', 'Geschafft. Du holst dir den Jackpot an der Ein-Prozent-Frage. Hut ab.'],
        ['h', 'Darf ich mir deinen Lösungsweg ausleihen?'],
      ] },
      { id: 'finale-gewonnen-3', mode: 'gruppe', takes: [0], lines: [
        ['v', 'Gewonnen. Die härteste Frage des Abends, und ihr räumt den Topf ab. Respekt.'],
      ] },
    ],

    finaleVerloren: [
      { id: 'finale-verloren-0', takes: [0, 1], lines: [
        ['v', 'Falsch im Finale. Alles riskiert, nichts mitgenommen. Null Euro.'],
        ['h', 'Das tut sogar mir kurz weh.'],
      ] },
      { id: 'finale-verloren-1', lines: [
        ['v', 'Am Tisch war der Jackpot zum Greifen nah. Die letzte Antwort war es leider nicht.'],
      ] },
      { id: 'finale-verloren-2', takes: [1], lines: [
        ['v', 'Daneben. Ausgerechnet bei der Ein-Prozent-Frage.'],
        ['h', 'Immerhin mit Haltung untergegangen.'],
      ] },
      { id: 'finale-verloren-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Leider falsch. Du warst so weit, und jetzt gehst du mit null Euro.'],
      ] },
    ],

    finaleTeilen: [
      { id: 'finale-teilen-0', takes: [0], lines: [
        ['v', 'Geteilt. Sicherer Anteil an den zehntausend Euro, und die letzte Frage läuft für die Ehre.'],
      ] },
      { id: 'finale-teilen-1', lines: [
        ['h', 'Das Geld war sicher. Warum war ich trotzdem nervös?'],
        ['v', 'Weil du recht haben willst, Julian.'],
      ] },
      { id: 'finale-teilen-2', takes: [0], lines: [
        ['v', 'Lieber sicher kassieren als leer ausgehen. Keine dumme Wahl.'],
      ] },
      { id: 'finale-teilen-3', mode: 'gruppe', lines: [
        ['v', 'Ihr habt euch Geld gesichert. War die letzte Frage ohne Risiko leichter?'],
        ['h', 'Das Rätsel bleibt ja dasselbe.'],
      ] },
    ],

    // =========================================================================
    // 10. SIEGEREHRUNG & ABSCHIED
    // =========================================================================
    siegerehrung: [
      { id: 'siegerehrung-0', takes: [0, 1], lines: [
        ['v', 'Die Sendung ist durch. Zeit für die Endabrechnung.'],
        ['h', 'Bei mir bitte nicht so genau hinschauen.'],
      ] },
      { id: 'siegerehrung-1', lines: [
        ['v', 'Wer hat das meiste Geld? Und wer die meisten richtigen Antworten?'],
      ] },
      { id: 'siegerehrung-2', takes: [0], lines: [
        ['v', 'Abrechnung. Erst das Geld, dann die Stufe, dann die Ehre.'],
        ['h', 'Dann hätte ich gern die Liste rückwärts.'],
      ] },
      { id: 'siegerehrung-3', mode: 'gruppe', takes: [0], lines: [
        ['v', 'Das war eure Sendung. Hier steht, wer am längsten durchgehalten hat.'],
      ] },
    ],

    abschied: [
      { id: 'abschied-0', takes: [0, 1], lines: [
        ['v', 'Das war Schluss mit lustig. Lust auf eine Revanche?'],
        ['h', 'Ich brauche dringend eine.'],
      ] },
      { id: 'abschied-1', takes: [0, 1], lines: [
        ['v', 'Genug für diese Runde. Bis gleich oder bis bald.'],
        ['h', 'Nächstes Mal nehme ich einfach immer das andere.'],
      ] },
      { id: 'abschied-2', mode: 'gruppe', lines: [
        ['v', 'Welche Frage bleibt euch im Kopf?'],
        ['h', 'Bei mir die, die ich morgen früh unter der Dusche löse.'],
      ] },
      { id: 'abschied-3', mode: 'solo', takes: [0], lines: [
        ['v', 'Das war deine Runde Schluss mit lustig. Wenn du noch eine willst, die nächste Leiter wartet.'],
      ] },
    ],
  };

  root.SML_LINES = L;
})(typeof window !== 'undefined' ? window : globalThis);
