// Drehbuch des Duos für „Schluss mit lustig“ (show/).
// Jede Gruppe enthält Szenen: { id, lines: [['v'|'h', Text], …], mode?, jokerCost?, laenge?, regel? }.
// v = Vera Brandt, h = Holger Kranz.
// mode: 'solo' (du) | 'gruppe' (ihr); weggelassen = passt in beiden Modi.
// jokerCost: 500 | 250; weggelassen = kostenneutral (passt für 0/1/2/3 Joker).
// laenge: 'lang' (19 Fragen) | 'kurz' (10 Fragen); weggelassen = beide Längen.
// regel: optionales Index-Array der Zeilen, die Spielregeln ansagen.
// Alle Zahlen im gesprochenen Text sind ausgeschrieben (keine Ziffern 0-9).
// Keine Spielernamen, keine Fragentexte, keine Fragen-Zahlen, niemals „Sie“/„Ihnen“.
// Tonspur je Zeile: show/voice/<id>-<zeile>.m4a (Dateinamen-sichere IDs [a-z0-9-]+).
(function (root) {
  const L = {
    // =========================================================================
    // 1. AUFTAKT (Lang 19 Fragen, Kurz 10 Fragen, Folgesendung)
    // =========================================================================
    auftaktLang: [
      { id: 'auftakt-lang-0', laenge: 'lang', regel: [0], lines: [
        ['v', 'So, neunzehn Fragen. Wer falsch liegt, fliegt.'],
        ['h', 'Klingt ja erstmal ganz gemütlich.'],
        ['v', 'Wird es nicht.'],
      ] },
      { id: 'auftakt-lang-1', laenge: 'lang', regel: [0], lines: [
        ['v', 'Neunzehn Fragen, tausend Euro Einsatz. Von neunzig Prozent runter auf eins.'],
        ['h', 'Der Topf gehört mir.'],
        ['v', 'Reden wir nach Frage drei.'],
      ] },
      { id: 'auftakt-lang-2', mode: 'gruppe', laenge: 'lang', regel: [0], lines: [
        ['v', 'Schluss mit lustig. Neunzehn Fragen. Wer fliegt, spielt für die Ehre weiter.'],
        ['h', 'Seid wach. Ehre zahlt die nächste Runde nicht.'],
      ] },
      { id: 'auftakt-lang-3', mode: 'solo', laenge: 'lang', regel: [0], lines: [
        ['v', 'Neunzehn Fragen gegen Holger und das Studio. Ein Patzer, und dein Geld ist weg.'],
        ['h', 'Bis zur Mitte halte ich es dir spannend.'],
      ] },
      { id: 'auftakt-lang-4', laenge: 'lang', regel: [0], lines: [
        ['v', 'Neunzehn Fragen, hundert Leute, ein Jackpot. Am Anfang lächeln noch alle.'],
        ['h', 'Ich lächle immer. Bis es knapp wird.'],
      ] },
    ],

    auftaktKurz: [
      { id: 'auftakt-kurz-0', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Kurze Runde. Zehn Fragen, von neunzig Prozent auf eins.'],
        ['h', 'Gut. Länger schaffe ich es eh nicht.'],
        ['v', 'Merkt man.'],
      ] },
      { id: 'auftakt-kurz-1', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Zehn Fragen, große Schritte. Wer falsch liegt, zahlt ein.'],
        ['h', 'Super. Da fliegt man wenigstens effizient.'],
      ] },
      { id: 'auftakt-kurz-2', mode: 'gruppe', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Zehn Fragen bis zum Jackpot. Versaut es euch nicht.'],
        ['h', 'Da hat man kaum Zeit zum Fliegen.'],
        ['v', 'Unterschätz das nicht.'],
      ] },
      { id: 'auftakt-kurz-3', mode: 'solo', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Zehn Fragen bis ein Prozent. Ein Fehler, und dein Geld ist weg.'],
        ['h', 'Hart, aber immerhin schnell vorbei.'],
      ] },
      { id: 'auftakt-kurz-4', laenge: 'kurz', regel: [0], lines: [
        ['v', 'Schluss mit lustig in kurz. Zehn Fragen, hundert Leute, tausend Euro Einsatz.'],
        ['h', 'Ich bin bereit. Kann losgehen.'],
      ] },
    ],

    auftaktFolge: [
      { id: 'auftakt-folge-0', lines: [
        ['v', 'Neue Runde. Alle wieder bei tausend Euro.'],
      ] },
      { id: 'auftakt-folge-1', lines: [
        ['h', 'Diesmal null Fehler.'],
        ['v', 'Sagst du jedes Mal, Holger.'],
      ] },
      { id: 'auftakt-folge-2', mode: 'gruppe', lines: [
        ['v', 'Ihr wollt es wirklich nochmal wissen. Na gut.'],
      ] },
      { id: 'auftakt-folge-3', mode: 'solo', lines: [
        ['v', 'Neue Runde. Mal sehen, wie weit du kommst.'],
      ] },
      { id: 'auftakt-folge-4', lines: [
        ['h', 'Jetzt bin ich endlich warm.'],
        ['v', 'Das ist ja schon mal was.'],
      ] },
    ],

    // =========================================================================
    // 2. KATEGORIEN (kurze Einwürfe vor der Frage)
    // =========================================================================
    'kat-Sprache': [
      { id: 'kat-sprache-0', lines: [
        ['h', 'Sprache. Mein Ding.'],
        ['v', 'Lies bis zum Punkt.'],
      ] },
      { id: 'kat-sprache-1', lines: [
        ['v', 'Sprache. Hier zählt jedes einzelne Wort.'],
      ] },
      { id: 'kat-sprache-2', lines: [
        ['h', 'Sprache liegt mir. Ich lese sogar Fußnoten.'],
      ] },
      { id: 'kat-sprache-3', lines: [
        ['v', 'Sprache. Wer zu schnell liest, fliegt.'],
      ] },
    ],

    'kat-Zahlen': [
      { id: 'kat-zahlen-0', lines: [
        ['h', 'Zahlen mache ich nebenbei.'],
        ['v', 'Sieht man immer.'],
      ] },
      { id: 'kat-zahlen-1', lines: [
        ['v', 'Zahlen. Klingt nach Rechnen, ist eine Falle.'],
      ] },
      { id: 'kat-zahlen-2', lines: [
        ['h', 'Zahlen. Da gibt es wenigstens kein Hin und Her.'],
      ] },
      { id: 'kat-zahlen-3', lines: [
        ['v', 'Zahlen. Einmal nachdenken, bevor man tippt.'],
      ] },
    ],

    'kat-Zeit': [
      { id: 'kat-zeit-0', lines: [
        ['h', 'Zeit. Uhr, Kalender.'],
        ['v', 'Bis zum Schaltjahr.'],
      ] },
      { id: 'kat-zeit-1', lines: [
        ['v', 'Zeit. Klingt harmlos, bis man kurz nachrechnet.'],
      ] },
      { id: 'kat-zeit-2', lines: [
        ['h', 'Zeitfragen mag ich. Da verliert man Stunden.'],
      ] },
      { id: 'kat-zeit-3', lines: [
        ['v', 'Zeit. Nicht schätzen, kurz nachzählen.'],
      ] },
    ],

    'kat-Bilder': [
      { id: 'kat-bilder-0', lines: [
        ['h', 'Ein Bild. Ein Blick.'],
        ['v', 'Deshalb liegst du falsch.'],
      ] },
      { id: 'kat-bilder-1', lines: [
        ['v', 'Bilder. Genau hinschauen hilft hier wirklich.'],
      ] },
      { id: 'kat-bilder-2', lines: [
        ['h', 'Endlich mal was zum Anschauen statt endlos Text.'],
      ] },
      { id: 'kat-bilder-3', lines: [
        ['v', 'Bilder. Was man zuerst sieht, stimmt selten.'],
      ] },
    ],

    'kat-Logik': [
      { id: 'kat-logik-0', lines: [
        ['h', 'Logik. Bauchgefühl.'],
        ['v', 'Das Gegenteil, Holger.'],
      ] },
      { id: 'kat-logik-1', lines: [
        ['v', 'Logik. Kein Schulwissen, nur ein ruhiger Kopf.'],
      ] },
      { id: 'kat-logik-2', lines: [
        ['h', 'Logik. Einmal geradeaus denken, fertig.'],
      ] },
      { id: 'kat-logik-3', lines: [
        ['v', 'Logik. Der erste Impuls ist meistens falsch.'],
      ] },
    ],

    // =========================================================================
    // 3. HOLGERS TIPPS („Wer hat was?“)
    // =========================================================================
    tipA: [
      { id: 'tip-a-0', lines: [['h', 'Ganz klar A. Steht ja nicht umsonst ganz oben.']] },
      { id: 'tip-a-1', lines: [['h', 'Ich habe A. Der Rest ergibt keinen Sinn.']] },
      { id: 'tip-a-2', lines: [['h', 'Antwort A. Da muss ich gar nicht lange überlegen.']] },
      { id: 'tip-a-3', lines: [['h', 'A. Alles andere wäre mir echt peinlich.']] },
    ],

    tipB: [
      { id: 'tip-b-0', lines: [['h', 'Ganz trocken B. Alles andere ist Quatsch.']] },
      { id: 'tip-b-1', lines: [['h', 'Ich bin bei B. Sieht einfach vernünftig aus.']] },
      { id: 'tip-b-2', lines: [['h', 'Antwort B. Habe ich nach zwei Sekunden gesehen.']] },
      { id: 'tip-b-3', lines: [['h', 'B. Wenn das nicht stimmt, weiß ich auch nicht.']] },
    ],

    tipC: [
      { id: 'tip-c-0', lines: [['h', 'C. Das war doch praktisch geschenkt.']] },
      { id: 'tip-c-1', lines: [['h', 'Ich nehme C. Im Zweifel liegt die Wahrheit da.']] },
      { id: 'tip-c-2', lines: [['h', 'Eindeutig C. Wer was anderes hat, tut mir leid.']] },
      { id: 'tip-c-3', lines: [['h', 'Antwort C. Kann man selbstbewusst einloggen.']] },
    ],

    tipD: [
      { id: 'tip-d-0', lines: [['h', 'D. Die Lösung verstecken die immer unten.']] },
      { id: 'tip-d-1', lines: [['h', 'Ich liege bei D. Erschreckend eindeutig.']] },
      { id: 'tip-d-2', lines: [['h', 'Antwort D. Klingt am klügsten, also stimmt es.']] },
      { id: 'tip-d-3', lines: [['h', 'Ganz klar D. Alles davor ist nur Ablenkung.']] },
    ],

    tipOffen: [
      { id: 'tip-offen-0', lines: [['h', 'Steht. Habe ich im Kopf sofort gesehen.']] },
      { id: 'tip-offen-1', lines: [['h', 'Eingeloggt. Wenn das nicht stimmt, lügt die Frage.']] },
      { id: 'tip-offen-2', lines: [['h', 'Meine Antwort sitzt. Da rüttle ich nicht mehr dran.']] },
      { id: 'tip-offen-3', lines: [['h', 'Fertig getippt. War mir eigentlich sofort klar.']] },
    ],

    // =========================================================================
    // 4. STUFEN-ÜBERGÄNGE & JOKER
    // =========================================================================
    stufeMitte: [
      { id: 'stufe-mitte-0', lines: [
        ['v', 'Das Aufwärmen ist vorbei. Ab jetzt wird ausgesiebt.'],
      ] },
      { id: 'stufe-mitte-1', lines: [
        ['v', 'Mitte der Leiter. Ab hier reicht Bauchgefühl nicht mehr.'],
      ] },
      { id: 'stufe-mitte-2', lines: [
        ['v', 'Es wird spürbar enger.'],
        ['h', 'Endlich. Bis hierhin war es mir fast zu leicht.'],
      ] },
      { id: 'stufe-mitte-3', lines: [
        ['v', 'Ab hier scheitert rund die Hälfte. Schauen wir mal, wer dazugehört.'],
      ] },
    ],

    stufeSchwer: [
      { id: 'stufe-schwer-0', lines: [
        ['v', 'Jetzt wird die Luft dünn. Die leichten Fragen sind durch.'],
      ] },
      { id: 'stufe-schwer-1', lines: [
        ['v', 'Ab hier fliegen die meisten raus.'],
        ['h', 'Die meisten. Nicht ich.'],
      ] },
      { id: 'stufe-schwer-2', lines: [
        ['v', 'Schweres Gelände. Ein falscher Gedanke, und das Geld ist weg.'],
      ] },
      { id: 'stufe-schwer-3', lines: [
        ['v', 'Jetzt trennt sich das Feld. Wer hier noch drin ist, muss wirklich denken.'],
      ] },
    ],

    jokerFrei: [
      { id: 'joker-frei-0', regel: [0], lines: [
        ['v', 'Ein Joker ist frei. Wer unsicher ist, kann sich vorbeikaufen.'],
      ] },
      { id: 'joker-frei-1', regel: [0], lines: [
        ['v', 'Ab jetzt steht ein Joker bereit. Kostet eigenes Geld, rettet aber die Runde.'],
      ] },
      { id: 'joker-frei-2', lines: [
        ['v', 'Neuer Joker freigeschaltet.'],
        ['h', 'Für mich eher Deko, aber ganz nett.'],
      ] },
      { id: 'joker-frei-3', jokerCost: 500, regel: [0], lines: [
        ['v', 'Joker ist frei. Fünfhundert Euro aus dem eigenen Einsatz, direkt in den Jackpot.'],
      ] },
      { id: 'joker-frei-4', jokerCost: 250, regel: [0], lines: [
        ['v', 'Joker freigeschaltet. Zweihundertfünfzig Euro, und man darf eine Frage auslassen.'],
      ] },
    ],

    jokerGezogen: [
      { id: 'joker-gezogen-0', lines: [
        ['v', 'Joker gezogen. Nicht heldenhaft, aber immerhin noch im Spiel.'],
      ] },
      { id: 'joker-gezogen-1', lines: [
        ['v', 'Eingekauft. Das Geld wandert direkt in den Jackpot.'],
      ] },
      { id: 'joker-gezogen-2', lines: [
        ['h', 'Echt jetzt? Bei der Frage ein Joker?'],
        ['v', 'Immer noch klüger als rausfliegen, Holger.'],
      ] },
      { id: 'joker-gezogen-3', lines: [
        ['v', 'Lieber zahlen als raten. Kann man machen.'],
      ] },
      { id: 'joker-gezogen-4', lines: [
        ['v', 'Weitergekauft. Der Jackpot sagt danke.'],
      ] },
      { id: 'joker-gezogen-5', lines: [
        ['h', 'Ein Joker ist nur ein teures Schulterzucken.'],
        ['v', 'Rettet aber die Runde.'],
      ] },
      { id: 'joker-gezogen-6', jokerCost: 500, lines: [
        ['v', 'Fünfhundert Euro für eine Pause. Das muss man sich leisten wollen.'],
      ] },
      { id: 'joker-gezogen-7', jokerCost: 250, lines: [
        ['v', 'Zweihundertfünfzig Euro in den Topf, dafür eine Runde Ruhe.'],
      ] },
    ],

    // =========================================================================
    // 5. HÄUFIGE REAKTIONEN – GRUPPE & ALLGEMEIN
    // =========================================================================
    alleRichtig: [
      { id: 'alle-richtig-0', lines: [
        ['v', 'Alle richtig. Kurz und schmerzlos.'],
      ] },
      { id: 'alle-richtig-1', lines: [
        ['v', 'Kein einziger Patzer. Ich bin fast enttäuscht.'],
      ] },
      { id: 'alle-richtig-2', lines: [
        ['h', 'Alle richtig. Dann war die Frage eindeutig zu nett.'],
      ] },
      { id: 'alle-richtig-3', lines: [
        ['v', 'Geschlossen richtig. Der Jackpot bewegt sich keinen Millimeter.'],
      ] },
      { id: 'alle-richtig-4', lines: [
        ['v', 'Alle durch.'],
        ['h', 'Sag ich doch, ganz entspannt.'],
      ] },
      { id: 'alle-richtig-5', mode: 'gruppe', lines: [
        ['v', 'Ihr seid euch mal einig, und es stimmt sogar.'],
      ] },
      { id: 'alle-richtig-6', mode: 'gruppe', lines: [
        ['v', 'Sauber gelöst. Niemand verliert Geld.'],
        ['h', 'Noch nicht, ihr Lieben.'],
      ] },
    ],

    alleFalsch: [
      { id: 'alle-falsch-0', lines: [
        ['v', 'Alle falsch. Immerhin konsequent.'],
      ] },
      { id: 'alle-falsch-1', lines: [
        ['v', 'Niemand. Nicht eine einzige richtige Antwort.'],
      ] },
      { id: 'alle-falsch-2', lines: [
        ['h', 'Wenigstens stehe ich nicht allein blöd da.'],
        ['v', 'Das tröstet nur dich, Holger.'],
      ] },
      { id: 'alle-falsch-3', lines: [
        ['v', 'Komplett abgeräumt. Die Frage gewinnt zu null.'],
      ] },
      { id: 'alle-falsch-4', lines: [
        ['h', 'Die war aber auch fies gestellt.'],
        ['v', 'Nein. Die war einfach eindeutig.'],
      ] },
      { id: 'alle-falsch-5', lines: [
        ['v', 'Alle in dieselbe Richtung gelaufen. Leider die falsche.'],
      ] },
      { id: 'alle-falsch-6', mode: 'gruppe', lines: [
        ['v', 'Keiner von euch hatte es. Das muss man erstmal hinbekommen.'],
      ] },
    ],

    spielerRaus: [
      { id: 'spieler-raus-0', lines: [
        ['v', 'Und raus. Das Geld geht in den Topf, ab jetzt zählt die Ehre.'],
      ] },
      { id: 'spieler-raus-1', lines: [
        ['v', 'Das war es mit dem Einsatz. Willkommen in der Ehrenrunde.'],
      ] },
      { id: 'spieler-raus-2', lines: [
        ['h', 'Autsch. Aber für die Ehre spielen ist doch auch schön.'],
        ['v', 'Sagt man immer, wenn das Geld weg ist.'],
      ] },
      { id: 'spieler-raus-3', lines: [
        ['v', 'Raus aus dem Rennen. Eine falsche Antwort reicht eben.'],
      ] },
      { id: 'spieler-raus-4', lines: [
        ['v', 'Geld weg, Ehre bleibt. Ab jetzt ohne Druck.'],
      ] },
      { id: 'spieler-raus-5', lines: [
        ['h', 'Schon raus? Das ging jetzt aber fix.'],
        ['v', 'Du sitzt hier genauso wackelig, Holger.'],
      ] },
      { id: 'spieler-raus-6', mode: 'solo', lines: [
        ['v', 'Raus. Dein Geld liegt im Topf, ab jetzt Ehrenrunde.'],
        ['h', 'Kopf hoch. Ehre kostet nichts.'],
      ] },
      { id: 'spieler-raus-7', mode: 'gruppe', lines: [
        ['v', 'Weniger Leute im Rennen, mehr Geld im Topf. Für den Rest von euch lohnt es sich gerade.'],
      ] },
    ],

    holgerRichtig: [
      { id: 'holger-richtig-0', lines: [
        ['h', 'Gewusst. Gar nicht erst gezuckt.'],
      ] },
      { id: 'holger-richtig-1', lines: [
        ['h', 'Treffer. Ich habe heute einfach einen Lauf.'],
        ['v', 'Einen sehr kurzen.'],
      ] },
      { id: 'holger-richtig-2', lines: [
        ['v', 'Holger liegt richtig. Ich notiere mir das Datum.'],
      ] },
      { id: 'holger-richtig-3', lines: [
        ['h', 'Bitte sehr. Einfach mal sauber abgeliefert.'],
      ] },
      { id: 'holger-richtig-4', lines: [
        ['v', 'Holger hat es tatsächlich richtig.'],
        ['h', 'Warum klingst du dabei so überrascht?'],
      ] },
      { id: 'holger-richtig-5', lines: [
        ['h', 'Jawohl. Genau so hatte ich das im Kopf.'],
        ['v', 'Zufall sieht manchmal genauso aus.'],
      ] },
      { id: 'holger-richtig-6', lines: [
        ['v', 'Korrekt von Holger. Kommt tatsächlich vor.'],
      ] },
    ],

    holgerFalsch: [
      { id: 'holger-falsch-0', lines: [
        ['v', 'Holger liegt daneben. Keine große Überraschung.'],
      ] },
      { id: 'holger-falsch-1', lines: [
        ['h', 'Knapp vorbei.'],
        ['v', 'Es war meilenweit falsch, Holger.'],
      ] },
      { id: 'holger-falsch-2', lines: [
        ['v', 'Falsch, Holger.'],
        ['h', 'Ich habe halt um eine Ecke zu viel gedacht.'],
      ] },
      { id: 'holger-falsch-3', lines: [
        ['v', 'Holger war sich wieder sehr sicher. Und lag wieder falsch.'],
      ] },
      { id: 'holger-falsch-4', lines: [
        ['h', 'Moment, das hätte man aber auch anders lesen können.'],
        ['v', 'Nein.'],
      ] },
      { id: 'holger-falsch-5', lines: [
        ['v', 'Daneben von Holger. Wenigstens bleibt er verlässlich.'],
      ] },
      { id: 'holger-falsch-6', lines: [
        ['h', 'Ich wollte eigentlich das andere antippen.'],
      ] },
    ],

    holgerRaus: [
      { id: 'holger-raus-0', lines: [
        ['h', 'Bin ich jetzt echt raus?'],
        ['v', 'Ja.'],
        ['h', 'Wegen der Frage?!'],
        ['v', 'Du hast halt das Falsche genommen, Holger.'],
      ] },
      { id: 'holger-raus-1', lines: [
        ['v', 'Holger ist raus. Sein Geld wandert in den Jackpot.'],
        ['h', 'Na großartig. Dann eben Ehrenrunde.'],
      ] },
      { id: 'holger-raus-2', lines: [
        ['h', 'Das kann doch nicht wahr sein.'],
        ['v', 'Doch. Ab jetzt spielst du für die Ehre, Holger.'],
      ] },
      { id: 'holger-raus-3', lines: [
        ['v', 'Und damit verabschiedet sich Holger aus dem Rennen.'],
        ['h', 'Ich bleibe trotzdem sitzen. Aus Prinzip.'],
      ] },
      { id: 'holger-raus-4', lines: [
        ['v', 'Holger fliegt. Der Jackpot freut sich, ich auch ein bisschen.'],
      ] },
      { id: 'holger-raus-5', lines: [
        ['h', 'Eigentlich wollte ich das Ding heute gewinnen.'],
        ['v', 'Den Plan kannst du streichen.'],
        ['h', 'Danke für die Wärme.'],
      ] },
    ],

    mehrheitFalsch: [
      { id: 'mehrheit-falsch-0', lines: [
        ['v', 'Die Mehrheit liegt daneben. Gut, dass hier nicht abgestimmt wird.'],
      ] },
      { id: 'mehrheit-falsch-1', lines: [
        ['v', 'Die meisten haben es vergeigt. Die wenigen Richtigen dürfen kurz grinsen.'],
      ] },
      { id: 'mehrheit-falsch-2', lines: [
        ['h', 'Wenn fast alle falsch liegen, fällt man wenigstens nicht auf.'],
      ] },
      { id: 'mehrheit-falsch-3', lines: [
        ['v', 'Fast der ganze Tisch daneben.'],
        ['h', 'Das nennt man Gruppengefühl.'],
      ] },
      { id: 'mehrheit-falsch-4', lines: [
        ['v', 'Die Falle hat geliefert. Der Großteil ist reingetappt.'],
      ] },
      { id: 'mehrheit-falsch-5', mode: 'gruppe', lines: [
        ['v', 'Die meisten von euch lagen falsch. Nur ein paar haben genau hingeschaut.'],
      ] },
      { id: 'mehrheit-falsch-6', mode: 'gruppe', lines: [
        ['v', 'Eure Mehrheit war sich sehr einig.'],
        ['h', 'Und sehr daneben.'],
      ] },
    ],

    tischGeteilt: [
      { id: 'tisch-geteilt-0', lines: [
        ['v', 'Halb richtig, halb falsch. Sauber geteilt.'],
      ] },
      { id: 'tisch-geteilt-1', lines: [
        ['v', 'Genau die Hälfte wusste es. Die andere Hälfte sucht jetzt nach Ausreden.'],
      ] },
      { id: 'tisch-geteilt-2', lines: [
        ['h', 'Unentschieden am Tisch.'],
        ['v', 'Nein, Holger. Die eine Hälfte liegt schlicht falsch.'],
      ] },
      { id: 'tisch-geteilt-3', lines: [
        ['v', 'Zwei Lager, eine Lösung. Immerhin fünfzig Prozent am Tisch.'],
      ] },
      { id: 'tisch-geteilt-4', lines: [
        ['v', 'Mitten durch den Tisch. Das gibt gleich noch Diskussionen.'],
      ] },
      { id: 'tisch-geteilt-5', mode: 'gruppe', lines: [
        ['v', 'Ihr seid exakt gespalten. Eine Seite nickt, die andere schaut weg.'],
      ] },
      { id: 'tisch-geteilt-6', mode: 'gruppe', lines: [
        ['h', 'Ihr könntet euch ruhig mal absprechen.'],
        ['v', 'Genau das ist nicht erlaubt, Holger.'],
      ] },
    ],

    alleingang: [
      { id: 'alleingang-0', lines: [
        ['v', 'Genau eine richtige Antwort am ganzen Tisch. Alle anderen daneben.'],
      ] },
      { id: 'alleingang-1', lines: [
        ['v', 'Ein sauberer Alleingang. Der Rest darf jetzt kurz neidisch schauen.'],
      ] },
      { id: 'alleingang-2', lines: [
        ['h', 'Nur eine einzige Person hatte das. Das tut dem Rest weh.'],
        ['v', 'Zurecht.'],
      ] },
      { id: 'alleingang-3', lines: [
        ['v', 'Alle daneben, bis auf eine Person. Stark.'],
      ] },
      { id: 'alleingang-4', lines: [
        ['v', 'Allein richtig gelegen. Manchmal reicht eben ein klarer Kopf.'],
      ] },
      { id: 'alleingang-5', lines: [
        ['v', 'Nur ein Treffer am Tisch. Der Rest schweigt gerade sehr laut.'],
      ] },
      { id: 'alleingang-6', mode: 'gruppe', lines: [
        ['v', 'Nur eine Person von euch wusste es. Alle anderen waren sich aber auch sehr sicher.'],
      ] },
    ],

    // =========================================================================
    // 6. HÄUFIGE REAKTIONEN – SOLO
    // =========================================================================
    soloRichtigLeicht: [
      { id: 'solo-r-leicht-0', lines: [
        ['v', 'Richtig. Pflichtprogramm erledigt.'],
      ] },
      { id: 'solo-r-leicht-1', mode: 'solo', lines: [
        ['v', 'Stimmt. Dafür bekommst du jetzt aber noch keinen Applaus.'],
      ] },
      { id: 'solo-r-leicht-2', lines: [
        ['h', 'Richtig. Gut, das war jetzt auch noch Aufwärmen.'],
      ] },
      { id: 'solo-r-leicht-3', mode: 'solo', lines: [
        ['v', 'Korrekt. Noch kommst du ohne Kratzer durch.'],
      ] },
      { id: 'solo-r-leicht-4', mode: 'solo', lines: [
        ['v', 'Richtig. Die leichten Fragen bringen dich aber nicht ins Finale.'],
        ['h', 'Unten wird es eklig.'],
      ] },
      { id: 'solo-r-leicht-5', lines: [
        ['h', 'Kein Kunststück bei der Frage.'],
        ['v', 'Stimmt trotzdem.'],
      ] },
    ],

    soloFalschLeicht: [
      { id: 'solo-f-leicht-0', lines: [
        ['v', 'Bei so einer leichten Frage daneben. Okay.'],
        ['h', 'Passiert. Also mir jetzt nicht, aber grundsätzlich.'],
      ] },
      { id: 'solo-f-leicht-1', lines: [
        ['v', 'Falsch. Und das bei einer Frage, die fast alle schaffen.'],
      ] },
      { id: 'solo-f-leicht-2', mode: 'solo', lines: [
        ['h', 'Oh. Die hätte ich dir eigentlich zugetraut.'],
      ] },
      { id: 'solo-f-leicht-3', mode: 'solo', lines: [
        ['v', 'Daneben. Hast du überhaupt zu Ende gelesen?'],
      ] },
      { id: 'solo-f-leicht-4', lines: [
        ['h', 'Bei der Frage falsch? Das tut beim Zuschauen weh.'],
        ['v', 'Reiß dich zusammen, Holger.'],
      ] },
      { id: 'solo-f-leicht-5', lines: [
        ['v', 'Falsch. Und das noch in der entspannten Hälfte der Leiter.'],
      ] },
    ],

    soloRichtigSchwer: [
      { id: 'solo-r-schwer-0', lines: [
        ['v', 'Richtig. Okay, das war stark.'],
      ] },
      { id: 'solo-r-schwer-1', mode: 'solo', lines: [
        ['v', 'Stimmt. Da wären die meisten gerade geflogen, du nicht.'],
      ] },
      { id: 'solo-r-schwer-2', mode: 'solo', lines: [
        ['h', 'Das hast du geraten.'],
        ['v', 'Nein, Holger. Das nennt man nachdenken.'],
      ] },
      { id: 'solo-r-schwer-3', mode: 'solo', lines: [
        ['v', 'Respekt. Die Frage ist fies, und du löst sie einfach.'],
      ] },
      { id: 'solo-r-schwer-4', lines: [
        ['v', 'Richtig. Damit lässt man fast das ganze Studio hinter sich.'],
      ] },
      { id: 'solo-r-schwer-5', mode: 'solo', lines: [
        ['h', 'Ernsthaft? Du wusstest das?'],
        ['v', 'Offenbar besser als du.'],
      ] },
    ],

    soloFalschSchwer: [
      { id: 'solo-f-schwer-0', mode: 'solo', lines: [
        ['v', 'Falsch. Aber bei der Frage bist du in sehr guter Gesellschaft.'],
      ] },
      { id: 'solo-f-schwer-1', lines: [
        ['v', 'Daneben. An der beißen sich die meisten die Zähne aus.'],
      ] },
      { id: 'solo-f-schwer-2', mode: 'solo', lines: [
        ['h', 'Mach dir nichts draus. Die war wirklich brutal.'],
      ] },
      { id: 'solo-f-schwer-3', lines: [
        ['v', 'Leider falsch. Nah dran, aber knapp vorbei reicht hier nicht.'],
      ] },
      { id: 'solo-f-schwer-4', lines: [
        ['h', 'So etwas weiß doch kein normaler Mensch.'],
        ['v', 'Doch. Nur eben sehr wenige.'],
      ] },
      { id: 'solo-f-schwer-5', lines: [
        ['v', 'Falsch. Hier unten auf der Leiter wird jeder kleine Fehler bestraft.'],
      ] },
    ],

    // =========================================================================
    // 7. QUOTEN-KONTRASTE, ERKLÄR-BÜHNE & SCHLUSSPFIFF
    // =========================================================================
    quoteLeichtVergeigt: [
      { id: 'quote-leicht-0', lines: [
        ['v', 'Fast alle im Land wussten das. Nur hier am Tisch offenbar nicht.'],
      ] },
      { id: 'quote-leicht-1', lines: [
        ['v', 'Eine der leichtesten Fragen des Abends, und trotzdem verhauen.'],
      ] },
      { id: 'quote-leicht-2', mode: 'gruppe', lines: [
        ['v', 'Draußen lösen das die meisten im Vorbeigehen. Ihr drückt heute den Schnitt.'],
      ] },
      { id: 'quote-leicht-3', lines: [
        ['v', 'Bei der Quote daneben. Das muss man erstmal sacken lassen.'],
      ] },
      { id: 'quote-leicht-4', mode: 'solo', lines: [
        ['v', 'Fast das ganze Land schafft die Frage. Du heute nicht.'],
      ] },
    ],

    quoteSchwerGeknackt: [
      { id: 'quote-schwer-0', lines: [
        ['v', 'Fast niemand im Land löst die Frage. Hier wird sie einfach abgehakt.'],
      ] },
      { id: 'quote-schwer-1', lines: [
        ['v', 'Gegen jede Statistik geknackt. Nicht schlecht.'],
      ] },
      { id: 'quote-schwer-2', lines: [
        ['v', 'Daran scheitern normalerweise fast alle. Hier offenbar nicht.'],
      ] },
      { id: 'quote-schwer-3', mode: 'gruppe', lines: [
        ['v', 'Die Quote sagt nein, ihr sagt ja. Ich bin fast beeindruckt.'],
      ] },
      { id: 'quote-schwer-4', mode: 'solo', lines: [
        ['v', 'Die Statistik war klar gegen dich. Hat dich wenig gestört.'],
      ] },
    ],

    tafelAuf: [
      { id: 'tafel-auf-0', lines: [['v', 'Schauen wir es uns in Ruhe an.']] },
      { id: 'tafel-auf-1', lines: [['v', 'Einmal Schritt für Schritt. Holger, du darfst mitlesen.']] },
      { id: 'tafel-auf-2', lines: [['v', 'Kurz an die Tafel, damit niemand diskutieren muss.']] },
      { id: 'tafel-auf-3', lines: [['v', 'Gut, einmal langsam zum Mitdenken.']] },
    ],

    pfiff: [
      { id: 'pfiff-0', lines: [['v', 'Eine Antwort fehlt noch. Die Uhr läuft jetzt runter.']] },
      { id: 'pfiff-1', lines: [['v', 'Letzte Sekunden. Wer jetzt nicht einloggt, verliert die Zeit.']] },
      { id: 'pfiff-2', lines: [['v', 'Alle anderen sind fertig. Ein bisschen Tempo, bitte.']] },
      { id: 'pfiff-3', mode: 'gruppe', lines: [['h', 'Kommt schon, so schwer ist die Frage auch wieder nicht.']] },
    ],

    // =========================================================================
    // 8. AUSSTIEG NACH DREISSIG PROZENT & TOTALAUSFALL
    // =========================================================================
    ausstiegAnsage: [
      { id: 'ausstieg-ansage-0', regel: [0], lines: [
        ['v', 'Dreißig Prozent sind geschafft. Wer noch Geld hat, kann jetzt aussteigen und es behalten.'],
        ['h', 'Aussteigen? Jetzt fängt der interessante Teil doch erst an.'],
      ] },
      { id: 'ausstieg-ansage-1', mode: 'gruppe', regel: [0], lines: [
        ['v', 'Ausstieg nach dreißig Prozent. Ihr könnt euer Restgeld sichern oder für den Jackpot drinbleiben.'],
        ['h', 'Drinbleiben, klar. Aussteigen ist was für Feiglinge.'],
      ] },
      { id: 'ausstieg-ansage-2', mode: 'solo', regel: [0], lines: [
        ['v', 'Nimmst du dein Restgeld oder zockst du weiter?'],
        ['h', 'Mach nicht. Wegen dem bisschen Geld steigt doch keiner aus.'],
        ['v', 'Sagt der, der sonst leer ausgeht.'],
      ] },
      { id: 'ausstieg-ansage-3', regel: [0], lines: [
        ['v', 'Nach dreißig Prozent gibt es den einzigen sicheren Ausgang. Danach wird es nur noch unangenehm.'],
      ] },
    ],

    ausstiegGenommen: [
      { id: 'ausstieg-genommen-0', lines: [
        ['v', 'Ausgestiegen. Geld gesichert, ab jetzt läuft die Ehrenrunde.'],
      ] },
      { id: 'ausstieg-genommen-1', lines: [
        ['h', 'Echt ausgestiegen? Ich hätte weitergezockt.'],
        ['v', 'Deshalb gewinnst du hier auch nie was, Holger.'],
      ] },
      { id: 'ausstieg-genommen-2', lines: [
        ['v', 'Vernünftig. Nicht spektakulär, aber immerhin mit Geld nach Hause.'],
      ] },
      { id: 'ausstieg-genommen-3', mode: 'solo', lines: [
        ['v', 'Du nimmst das Geld und gehst kein Risiko mehr ein.'],
        ['h', 'Nüchtern, aber vermutlich nicht dumm.'],
      ] },
    ],

    ausstiegAbgelehnt: [
      { id: 'ausstieg-abgelehnt-0', lines: [
        ['v', 'Niemand steigt aus. Alle wollen den Jackpot. Mutig.'],
      ] },
      { id: 'ausstieg-abgelehnt-1', lines: [
        ['h', 'Richtig so. Für Kleingeld sitzt man hier nicht.'],
        ['v', 'Das sagst du bis zur nächsten Frage, Holger.'],
      ] },
      { id: 'ausstieg-abgelehnt-2', lines: [
        ['v', 'Kein Ausstieg. Dann geht es jetzt mit vollem Risiko weiter.'],
      ] },
      { id: 'ausstieg-abgelehnt-3', mode: 'gruppe', lines: [
        ['v', 'Ihr bleibt drin. Wenn es schiefgeht, war es eure eigene Entscheidung.'],
      ] },
    ],

    totalausfall: [
      { id: 'totalausfall-0', lines: [
        ['v', 'Keiner mehr im Rennen. Ab jetzt nur noch Ehre.'],
        ['h', 'Wenigstens alle auf demselben Niveau.'],
      ] },
      { id: 'totalausfall-1', lines: [
        ['v', 'Totalausfall. Das Geld liegt im Jackpot, am Tisch sitzen nur noch Zuschauer.'],
      ] },
      { id: 'totalausfall-2', mode: 'gruppe', lines: [
        ['v', 'Alle von euch sind raus. Für die Ehre weiter oder abbrechen?'],
        ['h', 'Weiterspielen.'],
      ] },
      { id: 'totalausfall-3', mode: 'solo', lines: [
        ['v', 'Damit bist du raus aus dem Geld. Ehrenrunde bis zum Schluss, oder reicht es dir für heute?'],
      ] },
    ],

    // =========================================================================
    // 9. EIN-PROZENT-FINALE
    // =========================================================================
    finaleAnsage: [
      { id: 'finale-ansage-0', regel: [0], lines: [
        ['v', 'Das Finale. Die Ein-Prozent-Frage. Keine Joker mehr, jetzt zählt nur diese eine Antwort.'],
        ['h', 'Mir wird schon vom Zusehen heiß.'],
      ] },
      { id: 'finale-ansage-1', regel: [0], lines: [
        ['v', 'Letzte Stufe. Ein Prozent. Neunundneunzig von hundert Menschen scheitern hier.'],
        ['h', 'Klingt nach idealen Bedingungen.'],
        ['v', 'Für den Jackpot, ja.'],
      ] },
      { id: 'finale-ansage-2', regel: [0], lines: [
        ['v', 'Ein Prozent. Kein Netz, kein Joker, der ganze Topf auf dem Tisch.'],
      ] },
      { id: 'finale-ansage-3', regel: [0], lines: [
        ['v', 'Die letzte Frage des Abends. Ein Prozent Quote. Jetzt zeigt sich, wer Nerven hat.'],
        ['h', 'Nerven habe ich. Ob es für die Antwort reicht, ist eine andere Frage.'],
      ] },
    ],

    finaleWahl: [
      { id: 'finale-wahl-0', regel: [0], lines: [
        ['v', 'Vor der letzten Frage die Wahl: zehntausend Euro sicher teilen oder alles auf den Jackpot setzen.'],
        ['h', 'Wer jetzt teilt, ärgert sich morgen.'],
      ] },
      { id: 'finale-wahl-1', mode: 'gruppe', regel: [0], lines: [
        ['v', 'Entscheidet geheim: den sicheren Anteil an zehntausend Euro nehmen oder auf die Ein-Prozent-Frage gehen.'],
      ] },
      { id: 'finale-wahl-2', mode: 'solo', regel: [0], lines: [
        ['v', 'Deine Wahl: sicher an zehntausend Euro mitverdienen, oder alles riskieren für den Jackpot.'],
        ['h', 'Spiel durch. Wann kommt man schon so weit?'],
      ] },
      { id: 'finale-wahl-3', regel: [0], lines: [
        ['v', 'Sicher teilen oder voll aufs Ganze. Falsch im Finale bedeutet null Euro.'],
      ] },
    ],

    finaleGewonnen: [
      { id: 'finale-gewonnen-0', lines: [
        ['v', 'Ein Prozent geknackt. Der Jackpot ist weg. Stark.'],
        ['h', 'Ich wollte gerade sagen, das schafft keiner.'],
      ] },
      { id: 'finale-gewonnen-1', lines: [
        ['v', 'Richtig im Finale. Kein Glück, einfach eiskalt abgeräumt.'],
        ['h', 'Das gibt heute Abend aber eine Runde.'],
      ] },
      { id: 'finale-gewonnen-2', mode: 'solo', lines: [
        ['v', 'Geschafft. Du holst dir den Jackpot an der Ein-Prozent-Frage. Hut ab.'],
        ['h', 'Okay. Das hätte ich echt nicht gedacht.'],
      ] },
      { id: 'finale-gewonnen-3', mode: 'gruppe', lines: [
        ['v', 'Gewonnen. Die härteste Frage des Abends, und ihr räumt den Topf ab. Respekt.'],
      ] },
    ],

    finaleVerloren: [
      { id: 'finale-verloren-0', lines: [
        ['v', 'Falsch im Finale. Alles riskiert, nichts mitgenommen. Null Euro.'],
        ['h', 'Das tut sogar mir kurz weh.'],
      ] },
      { id: 'finale-verloren-1', lines: [
        ['v', 'So nah am Jackpot und dann daneben. Plötzlich klingt Teilen gar nicht mehr so schlecht.'],
      ] },
      { id: 'finale-verloren-2', lines: [
        ['v', 'Die Ein-Prozent-Frage gewinnt. Der Jackpot bleibt hier.'],
        ['h', 'Immerhin mit Haltung untergegangen.'],
      ] },
      { id: 'finale-verloren-3', mode: 'solo', lines: [
        ['v', 'Leider falsch. Du warst so weit, und jetzt gehst du mit null Euro.'],
      ] },
    ],

    finaleTeilen: [
      { id: 'finale-teilen-0', lines: [
        ['v', 'Geteilt. Sicherer Anteil an den zehntausend Euro, und die letzte Frage läuft für die Ehre.'],
      ] },
      { id: 'finale-teilen-1', lines: [
        ['h', 'Sicher geteilt. Hätte ich anders gemacht.'],
        ['v', 'Deshalb gewinnst du auch nie ein Finale, Holger.'],
      ] },
      { id: 'finale-teilen-2', lines: [
        ['v', 'Lieber sicher kassieren als leer ausgehen. Keine dumme Wahl.'],
      ] },
      { id: 'finale-teilen-3', mode: 'gruppe', lines: [
        ['v', 'Ihr nehmt das sichere Geld. Jetzt schauen wir mal, ob ihr euch gleich ärgert.'],
        ['h', 'Ich hoffe doch sehr.'],
      ] },
    ],

    // =========================================================================
    // 10. SIEGEREHRUNG & ABSCHIED
    // =========================================================================
    siegerehrung: [
      { id: 'siegerehrung-0', lines: [
        ['v', 'Die Sendung ist durch. Zeit für die Endabrechnung.'],
        ['h', 'Bei mir bitte nicht so genau hinschauen.'],
      ] },
      { id: 'siegerehrung-1', lines: [
        ['v', 'Schlussstand. Die Zahlen lügen nicht, auch wenn manche das gern anders hätten.'],
      ] },
      { id: 'siegerehrung-2', lines: [
        ['v', 'Abrechnung. Erst das Geld, dann die Stufe, dann die Ehre.'],
        ['h', 'Irgendwo bin ich bestimmt okay.'],
      ] },
      { id: 'siegerehrung-3', mode: 'gruppe', lines: [
        ['v', 'Das war eure Sendung. Hier steht, wer am längsten durchgehalten hat.'],
      ] },
    ],

    abschied: [
      { id: 'abschied-0', lines: [
        ['v', 'Das war Schluss mit lustig. Lust auf eine Revanche?'],
        ['h', 'Ich brauche dringend eine.'],
      ] },
      { id: 'abschied-1', lines: [
        ['v', 'Genug für diese Runde. Bis gleich oder bis bald.'],
        ['h', 'Nächstes Mal nehme ich einfach immer das andere.'],
      ] },
      { id: 'abschied-2', mode: 'gruppe', lines: [
        ['v', 'Das war es. Streitet euch danach nicht über die Lösungen.'],
        ['h', 'Meine Antworten waren alle logisch.'],
      ] },
      { id: 'abschied-3', mode: 'solo', lines: [
        ['v', 'Das war deine Runde Schluss mit lustig. Wenn du noch eine willst, die nächste Leiter wartet.'],
      ] },
    ],
  };

  root.SML_LINES = L;
})(typeof window !== 'undefined' ? window : globalThis);
