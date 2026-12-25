// Drehbuch des Duos (docs/FORMAT.md Abschnitt 8). Jede Gruppe hat Szenen; eine Szene ist { id, lines: [[Sprecher, Text], …] }.
// v = Vera Brandt, h = Holger Kranz. Die Tonspur einer Zeile liegt unter voice/<id>-<zeile>.m4a; welche Zeilen vertont
// sind, steht mit ihrer Länge in voice-dur.js (tools/voice-dur.js). Zeilen ohne Tonspur laufen als Untertitel.
// Die IDs sind fest (sie benennen die Tondateien) – eine Szene zu streichen ändert die übrigen IDs nicht.
// Zahlen stehen ausgeschrieben im Text, damit Sprachausgabe und Spracherkennungs-Prüfung sie gleich lesen.
// Das Duo spricht keine Spielernamen, keine Fragen und keine Zahlen aus Fragen.
(function (root) {
  const L = {
    // ---- Vorprogramm (Lobby und Solo-Vorraum) – nie vor der ersten Frage ----
    intro: [
      { id: 'intro-0', lines: [
        ['v', 'Guten Abend und willkommen bei Besserwisser! Ich bin Vera Brandt.'],
        ['h', 'Und ich bin Holger Kranz. Siebenundzwanzig Jahre Wetteransage, nie einen Schirm vergessen.'],
        ['v', 'Holger ist heute Abend unser Vergleichswert. Statistisch gesehen ist er exakt der Durchschnitt.'],
        ['h', 'Danke, Vera.'],
        ['v', 'Das war kein Kompliment.'],
      ] },
      { id: 'intro-2', lines: [
        ['h', 'Meine Damen und Herren, willkommen zur einzigen Quizshow, bei der der Moderator klüger ist als die Fragen!'],
        ['v', 'Holger meint mich.'],
        ['h', 'Ich meinte nicht dich.'],
        ['v', 'Ich weiß. Deshalb habe ich es korrigiert. Viel Spaß!'],
      ] },
    ],
    lobby: [
      { id: 'lobby-0', lines: [
        ['v', 'Scannen Sie den Code mit dem Handy, dann sind Sie dabei.'],
        ['h', 'Das ist wie Fernsehen, nur dass man mitreden darf. Furchtbar.'],
      ] },
    ],

    // ---- Auftakt: erste Sendung des Abends (höchstens 9 s) und Folgesendung (höchstens 3,5 s) ----
    // regel: Indizes der Zeilen, die eine Spielregel ansagen (zählen für F11 „davon Regeln ≤ 12 s“; Begrüßung und Holgers
    // Einwürfe nicht). Nur Kennzeichnung – Text und Ton bleiben unverändert.
    auftakt1: [
      { id: 'auftakt1-0', regel: [0, 2], lines: [
        ['v', 'Willkommen bei Besserwisser. Wer sicher ist, legt eine Karte dazu.'],
        ['h', 'Ich bin immer sicher.'],
        ['v', 'Deshalb kostet falsch Punkte.'],
      ] },
      { id: 'auftakt1-1', regel: [1], lines: [
        ['h', 'Guten Abend! Ich weiß heute alles.'],
        ['v', 'Dann leg eine Karte dazu. Richtig zählt doppelt, falsch kostet.'],
        ['h', 'Kostet? Mich?'],
      ] },
      { id: 'auftakt1-2', regel: [0, 2], lines: [
        ['v', 'Guten Abend. Zehn Fragen, drei Karten. Mit Karte zählt richtig doppelt.'],
        ['h', 'Und falsch?'],
        ['v', 'Falsch kostet. Holger führt es gleich vor.'],
      ] },
    ],
    auftaktN: [
      { id: 'auftaktN-0', lines: [['v', 'Neue Sendung, neue Karten, alte Schwächen.']] },
      { id: 'auftaktN-1', lines: [['h', 'Diesmal gewinne ich.'], ['v', 'Statistisch eher nicht.']] },
      { id: 'auftaktN-2', lines: [['v', 'Willkommen zurück. Alles steht wieder auf null.']] },
      { id: 'auftaktN-3', lines: [['h', 'Ich war gerade so gut drin.'], ['v', 'Worin?']] },
    ],
    nochmal: [
      { id: 'nochmal-0', lines: [['h', 'Man kriegt einfach nicht genug von mir.'], ['v', 'Doch.']] },
      { id: 'nochmal-1', lines: [['v', 'Noch eine Sendung. Sie haben es so gewollt.']] },
      { id: 'nochmal-2', lines: [['v', 'Auf ein Neues. Holger, bleib sitzen.']] },
    ],

    // ---- Ansage vor der Frage (höchstens 3,5 s): Kategorie, Wert vor Frage 4 und 8, ohne Kategorie ----
    'kat-Sprache': [
      { id: 'kat-Sprache-0', lines: [['h', 'Sprache! Reden kann ich.'], ['v', 'Ohne Pause.']] },
      { id: 'kat-Sprache-1', lines: [['h', 'Wörter! Ich kenne fast alle.']] },
      { id: 'kat-Sprache-2', lines: [['h', 'Sprache! Ich höre mich so gern.']] },
      { id: 'kat-Sprache-3', lines: [['h', 'Sprache! Mir fehlen nie die Worte.']] },
    ],
    'kat-Zahlen': [
      { id: 'kat-Zahlen-0', lines: [['h', 'Zahlen kann ich im Schlaf.'], ['v', 'Man merkt es.']] },
      { id: 'kat-Zahlen-1', lines: [['h', 'Zahlen! Mit denen bin ich per Du.']] },
      { id: 'kat-Zahlen-2', lines: [['h', 'Zahlen. Ich sage nur: Temperaturen.']] },
      { id: 'kat-Zahlen-3', lines: [['h', 'Zahlen sind ehrlich. Wie ich.']] },
    ],
    'kat-Zeit': [
      { id: 'kat-Zeit-0', lines: [['h', 'Zeit! Ich bin immer pünktlich.'], ['v', 'Seit wann?']] },
      { id: 'kat-Zeit-1', lines: [['h', 'Uhr und Kalender. Ich besitze beides.']] },
      { id: 'kat-Zeit-2', lines: [['h', 'Zeit ist mein Thema. Ich habe viel davon.']] },
      { id: 'kat-Zeit-3', lines: [['h', 'Zeit! Ich bin meiner weit voraus.']] },
    ],
    'kat-Bilder': [
      { id: 'kat-Bilder-0', lines: [['h', 'Bilder! Ich habe ein Auge dafür.'], ['v', 'Eines.']] },
      { id: 'kat-Bilder-1', lines: [['h', 'Bilder. Endlich muss ich nichts lesen.']] },
      { id: 'kat-Bilder-2', lines: [['h', 'Ein Bild. Da reicht mir ein Blick.']] },
      { id: 'kat-Bilder-3', lines: [['h', 'Bilder. Ich war jahrelang selbst im Bild.']] },
    ],
    'kat-Logik': [
      { id: 'kat-Logik-0', lines: [['h', 'Logik! Ich denke, also habe ich recht.']] },
      { id: 'kat-Logik-1', lines: [['h', 'Logik. Mein zweiter Vorname.']] },
      { id: 'kat-Logik-2', lines: [['h', 'Logik liegt mir. Fragen Sie nicht, warum.']] },
      { id: 'kat-Logik-3', lines: [['h', 'Logik. Da gibt es nur eine Antwort: meine.']] },
    ],
    akt2: [
      { id: 'akt2-0', lines: [['v', 'Ab jetzt zweihundert Punkte je Frage.']] },
      { id: 'akt2-1', lines: [['v', 'Zweihundert Punkte. Hier scheitert jeder Zweite.']] },
      { id: 'akt2-2', lines: [['v', 'Jetzt zweihundert Punkte.'], ['h', 'Na endlich.']] },
    ],
    akt3: [
      { id: 'akt3-0', lines: [['v', 'Dreihundert Punkte. Das schafft nur jeder Vierte.']] },
      { id: 'akt3-1', lines: [['v', 'Ab jetzt dreihundert. Die Luft wird dünn.']] },
      { id: 'akt3-2', lines: [['v', 'Dreihundert Punkte je Frage.'], ['h', 'Kinderspiel.']] },
    ],
    next: [
      { id: 'next-0', lines: [['v', 'Nächste Frage.']] },
      { id: 'next-1', lines: [['v', 'Weiter geht es.']] },
      { id: 'next-2', lines: [['v', 'Und die nächste, bitte.']] },
    ],

    // ---- Finale (höchstens 6 s) und „Wer hat was?“ im Finale ----
    finale: [
      { id: 'finale-0', regel: [0], lines: [['v', 'Das Finale. Vierhundert Punkte. Die Karte ist für alle frei.'], ['h', 'Ich spiele sie. Immer.']] },
      { id: 'finale-1', regel: [0], lines: [['v', 'Letzte Frage, vierhundert Punkte. Jeder hat eine Karte frei.'], ['h', 'Auch ich?'], ['v', 'Leider.']] },
      { id: 'finale-2', regel: [0], lines: [['v', 'Finale. Vierhundert Punkte, die Karte ist frei. Hier kippt jede Tabelle.'], ['h', 'Hoffentlich.']] },
    ],
    stakeMax: [
      { id: 'stakeMax-0', lines: [['h', 'Alles auf eine Karte! So mag ich das!'], ['v', 'Holger mag auch Lotto.']] },
    ],
    finalPlay: [
      { id: 'finalPlay-0', lines: [['h', 'Mutig! Trommelwirbel, bitte. Haben wir einen Trommelwirbel?'], ['v', 'Wir haben ein Budget, Holger.']] },
      { id: 'finalPlay-1', lines: [['h', 'Alles auf eine Karte! Wie im Kleingartenverein.'], ['v', 'Dort geht es um Würstchen, Holger.']] },
      { id: 'finalPlay-2', lines: [['v', 'Mut im Finale. Das sehe ich gern – von weitem.'], ['h', 'Ich stehe direkt daneben.']] },
    ],
    finalTake: [
      { id: 'finalTake-0', lines: [['v', 'Vernünftig. Das ist selten in dieser Sendung.'], ['h', 'Langweilig ist das.']] },
      { id: 'finalTake-1', lines: [['v', 'Keine Karte von Ihnen. Vorsicht ist auch eine Meinung.'], ['h', 'Aber keine spannende.']] },
      { id: 'finalTake-2', lines: [['h', 'Keine Karte? Ich habe meine gespielt.'], ['v', 'Das weiß ich. Leider.']] },
    ],
    finaleErgebnis: [
      { id: 'finaleErgebnis-0', lines: [['v', 'Die letzte Karte dreht die ganze Sendung. Dafür ist sie da.']] },
      { id: 'finaleErgebnis-1', lines: [['h', 'Die letzte Karte dreht alles. Sage ich immer.'], ['v', 'Du sagst vieles immer.']] },
      { id: 'finaleErgebnis-2', lines: [['v', 'Vierhundert Punkte, und niemand holt sie ab.']] },
      { id: 'finaleErgebnis-3', lines: [['h', 'Alle daneben. Ich auch, aus Solidarität.'], ['v', 'Natürlich.']] },
      { id: 'finaleErgebnis-4', lines: [['v', 'Holger spielt im Finale die Karte und verliert. Ein würdiger Abschluss.']] },
      { id: 'finaleErgebnis-5', lines: [['h', 'Finale, Karte, Treffer! Wer ist jetzt der Durchschnitt?'], ['v', 'Immer noch du.']] },
    ],

    // ---- Antwortphase: Schlusspfiff ----
    pfiff: [
      { id: 'pfiff-0', lines: [['v', 'Eine Antwort fehlt. Die Uhr läuft.']] },
      { id: 'pfiff-1', lines: [['v', 'Letzte Sekunden. Jetzt oder nie.']] },
      { id: 'pfiff-2', lines: [['v', 'Jemand denkt noch. Wie rührend.']] },
    ],
    waiting: [
      { id: 'waiting-0', lines: [['v', 'Wir warten noch auf ein paar Antworten.'], ['h', 'Ich warte nie. Ich weiß es immer sofort.']] },
      { id: 'waiting-1', lines: [['h', 'Kommen Sie, so schwer ist das nicht.'], ['v', 'Sagt der Mann, der an der Drehtür gescheitert ist.']] },
    ],

    // ---- „Wer hat was?“: Holger legt sich fest ----
    tipA: [
      { id: 'tipA-0', lines: [['h', 'Ganz klar A. Bauchgefühl.']] },
      { id: 'tipA-2', lines: [['h', 'Ich habe A. A wie Ahnung.']] },
    ],
    tipB: [
      { id: 'tipB-0', lines: [['h', 'Ich sag B. Ganz sicher B.']] },
      { id: 'tipB-1', lines: [['h', 'B. Hundert Prozent. Na gut, achtzig.']] },
    ],
    tipC: [
      { id: 'tipC-0', lines: [['h', 'C! Das sieht man doch sofort.']] },
      { id: 'tipC-1', lines: [['h', 'Ich nehme C. Das hat mir noch nie geschadet.']] },
    ],
    tipD: [
      { id: 'tipD-0', lines: [['h', 'D. Ich bin mir sicher wie beim Wetter.']] },
      { id: 'tipD-1', lines: [['h', 'Antwort D. Glauben Sie einem Profi.']] },
    ],
    tipOffen: [
      { id: 'tipOffen-0', lines: [['h', 'Meine Antwort steht. Felsenfest.']] },
      { id: 'tipOffen-1', lines: [['h', 'Das stimmt. Ich spüre es im Knie.']] },
      { id: 'tipOffen-2', lines: [['h', 'Ich musste nicht mal überlegen.']] },
      { id: 'tipOffen-3', lines: [['h', 'Eingetippt, abgehakt, gewonnen.']] },
    ],

    // ---- Nach der Lösung: Karten ----
    kartePatzer: [
      { id: 'kartePatzer-0', lines: [['v', 'Die Karte war sicher. Die Antwort leider nicht.']] },
      { id: 'kartePatzer-1', lines: [['v', 'Wer Besserwisser spielt, sollte es besser wissen.']] },
      { id: 'kartePatzer-2', lines: [['h', 'Mit Karte daneben! Das tut nur kurz weh.'], ['v', 'Bei dir seit Jahren.']] },
      { id: 'kartePatzer-3', lines: [['v', 'Sicher gewesen, falsch gelegen. Die teuerste Art, sich zu irren.']] },
      { id: 'kartePatzer-4', lines: [['v', 'Die Karte ist weg. Die Sicherheit auch.'], ['h', 'Aber die Haltung stimmte.']] },
      { id: 'kartePatzer-5', lines: [['v', 'Mit Karte falsch. Schadenfreude ist hier ausdrücklich erlaubt.']] },
    ],
    holgerKartePatzer: [
      { id: 'holgerKartePatzer-0', lines: [['h', 'Die Karte war ein Versehen.'], ['v', 'Die Antwort auch.']] },
      { id: 'holgerKartePatzer-1', lines: [['v', 'Holgers Karte. Durchgestrichen. Es ist mir ein Vergnügen.']] },
      { id: 'holgerKartePatzer-2', lines: [['h', 'Ich war mir so sicher!'], ['v', 'Das ist ja das Schlimme.']] },
      { id: 'holgerKartePatzer-3', lines: [['v', 'Eine Besserwisser-Karte von Holger. Ein Widerspruch in sich.']] },
    ],
    karteTreffer: [
      { id: 'karteTreffer-0', lines: [['v', 'Karte gespielt, recht behalten. Das wird heute noch öfter erwähnt.']] },
      { id: 'karteTreffer-1', lines: [['v', 'Besserwisser mit Beleg. Die gefährlichste Sorte.']] },
      { id: 'karteTreffer-2', lines: [['h', 'Mit Karte richtig. Angeber.'], ['v', 'Das sagt der Richtige.']] },
      { id: 'karteTreffer-3', lines: [['v', 'Die Karte sitzt. Doppelte Punkte, doppelt unerträglich.']] },
      { id: 'karteTreffer-4', lines: [['v', 'Sicher gewesen und richtig gelegen. Das ist seltener, als man denkt.']] },
    ],
    holgerKarteTreffer: [
      { id: 'holgerKarteTreffer-0', lines: [['h', 'Karte gespielt, Karte getroffen. Kranz liefert.'], ['v', 'Einmal.']] },
      { id: 'holgerKarteTreffer-1', lines: [['v', 'Holgers Karte stimmt. Auch ein Mittelwert hat gute Tage.']] },
      { id: 'holgerKarteTreffer-2', lines: [['h', 'Doppelte Punkte! Und ich habe kaum geraten.']] },
    ],

    // ---- Nach der Lösung: wer lag richtig ----
    nurEiner: [
      { id: 'nurEiner-0', lines: [['v', 'Eine einzige Person wusste es. Der Name steht da.']] },
      { id: 'nurEiner-1', lines: [['v', 'Nur eine Antwort stimmt. Alle anderen waren sich auch sicher.']] },
      { id: 'nurEiner-2', lines: [['h', 'Einer hat es gewusst? Das war ich.'], ['v', 'Du stehst bei den anderen.']] },
      { id: 'nurEiner-3', lines: [['v', 'Ein Alleingang. Das bringt Ruhm und kostet Freunde.']] },
      { id: 'nurEiner-4', lines: [['v', 'Genau eine richtige Antwort. Der Rest schaut jetzt bitte unauffällig.']] },
      { id: 'nurEiner-5', lines: [['h', 'Allein gegen alle. Respekt.'], ['v', 'Dir imponiert auch ein Kreisverkehr.']] },
    ],
    nurHolger: [
      { id: 'nurHolger-0', lines: [['h', 'Nur ich! Haben das alle gesehen?'], ['v', 'Es ließ sich nicht vermeiden.']] },
      { id: 'nurHolger-1', lines: [['v', 'Nur Holger lag richtig. Ich muss mich kurz setzen.']] },
      { id: 'nurHolger-2', lines: [['v', 'Der Durchschnitt hat gewonnen. Denken Sie in Ruhe darüber nach.']] },
      { id: 'nurHolger-3', lines: [['h', 'Glückwünsche nehme ich auch schriftlich entgegen.']] },
      { id: 'nurHolger-4', lines: [['v', 'Nur Holger. Statistisch ein Ausreißer.'], ['h', 'Ich nenne es Können.']] },
    ],
    alleFalsch: [
      { id: 'alleFalsch-0', lines: [['v', 'Alle falsch. Das nenne ich Zusammenhalt.']] },
      { id: 'alleFalsch-1', lines: [['h', 'Wenigstens war ich nicht allein.'], ['v', 'Kein Trost, Holger. Ein Befund.']] },
      { id: 'alleFalsch-2', lines: [['v', 'Null Treffer. Die Frage geht als Siegerin vom Platz.']] },
      { id: 'alleFalsch-3', lines: [['v', 'Alle reingefallen. Die Falle bedankt sich.']] },
      { id: 'alleFalsch-4', lines: [['h', 'Vielleicht ist die Lösung falsch.'], ['v', 'Die ist geprüft. Du nicht.']] },
    ],
    alleRichtig: [
      { id: 'alleRichtig-0', lines: [['v', 'Alle richtig. Der Rotstift hat Pause.']] },
      { id: 'alleRichtig-1', lines: [['v', 'Einstimmig richtig. Ich bin fast gerührt.']] },
      { id: 'alleRichtig-2', lines: [['h', 'Alle richtig? Dann war das zu leicht.']] },
      { id: 'alleRichtig-3', lines: [['v', 'Alle richtig. Bitte nicht daran gewöhnen.']] },
    ],
    timeout: [
      { id: 'timeout-0', lines: [['v', 'Die Zeit ist um.'], ['h', 'Nachdenken wird überschätzt.']] },
      { id: 'timeout-1', lines: [['v', 'Zu spät. Holger kennt das, er kommt auch immer zu spät.']] },
    ],
    rightEasy: [
      { id: 'rightEasy-0', lines: [['v', 'Richtig. Das war auch nicht schwer.']] },
      { id: 'rightEasy-1', lines: [['v', 'Stimmt. Holger ist stolz auf Sie.'], ['h', 'Bin ich nicht.']] },
      { id: 'rightEasy-2', lines: [['v', 'Richtig. Drei Schnipsel Konfetti, bitte.']] },
      { id: 'rightEasy-3', lines: [['v', 'Korrekt. So kann es weitergehen.']] },
    ],
    wrongEasy: [
      { id: 'wrongEasy-0', lines: [['v', 'Oh. Das hätten fast alle gewusst.']] },
      { id: 'wrongEasy-1', lines: [['h', 'Willkommen im Club! Wir treffen uns donnerstags.']] },
      { id: 'wrongEasy-2', lines: [['v', 'Falsch. Und das bei einer leichten Frage. Holger, sag was Nettes.'], ['h', 'Morgen wird es sonnig.']] },
    ],
    rightHard: [
      { id: 'rightHard-0', lines: [['v', 'Richtig! Das schaffen nur wenige. Ich bin beeindruckt.']] },
      { id: 'rightHard-1', lines: [['h', 'Das hätte ich auch gewusst.'], ['v', 'Hast du aber nicht.']] },
      { id: 'rightHard-2', lines: [['v', 'Respekt. Sie dürfen ab sofort Holger korrigieren.'], ['h', 'Das darf niemand.']] },
    ],
    wrongHard: [
      { id: 'wrongHard-0', lines: [['v', 'Falsch, aber in bester Gesellschaft. Die meisten liegen hier daneben.']] },
      { id: 'wrongHard-1', lines: [
        ['h', 'Die Frage war unfair. Ich habe sie auch nicht verstanden.'],
        ['v', 'Du verstehst auch die Mikrowelle nicht, Holger.'],
      ] },
      { id: 'wrongHard-2', lines: [['v', 'Knapp daneben ist auch daneben. Aber elegant.']] },
    ],
    soloRichtigLeicht: [
      { id: 'soloRichtigLeicht-0', lines: [['v', 'Richtig. Ich hake das ab, ganz ohne Begeisterung.']] },
      { id: 'soloRichtigLeicht-1', lines: [['h', 'Richtig! Aber das war noch Schonkost.']] },
    ],
    soloFalschLeicht: [
      { id: 'soloFalschLeicht-0', lines: [['v', 'Falsch. Fragen Sie beim nächsten Mal jemanden auf der Straße.']] },
      { id: 'soloFalschLeicht-1', lines: [['h', 'Falsch? Bei der Frage? Die schaffe ja sogar ich.'], ['v', 'Meistens.']] },
    ],
    soloRichtigSchwer: [
      { id: 'soloRichtigSchwer-0', lines: [['v', 'Richtig. Damit lassen Sie die meisten im Land hinter sich.']] },
      { id: 'soloRichtigSchwer-1', lines: [['h', 'Richtig geraten!'], ['v', 'Gewusst, Holger. Das Wort heißt gewusst.']] },
    ],
    soloFalschSchwer: [
      { id: 'soloFalschSchwer-0', lines: [['v', 'Falsch. Aber an dieser Frage scheitern ganz andere.']] },
      { id: 'soloFalschSchwer-1', lines: [['h', 'Kopf hoch. So etwas weiß doch niemand.'], ['v', 'Einige schon.']] },
    ],

    // ---- Nach der Lösung: Nachsatz zur Quoten-Zeile (ohne Zahl) ----
    quoteLeichtVergeigt: [
      { id: 'quoteLeichtVergeigt-0', lines: [['v', 'Nur eben nicht hier.']] },
      { id: 'quoteLeichtVergeigt-1', lines: [['v', 'Die saßen heute woanders.']] },
      { id: 'quoteLeichtVergeigt-2', lines: [['v', 'Sie drücken heute den Schnitt.']] },
    ],
    quoteSchwerGeknackt: [
      { id: 'quoteSchwerGeknackt-0', lines: [['v', 'Und hier sitzt offenbar die Elite.']] },
      { id: 'quoteSchwerGeknackt-1', lines: [['v', 'Das Land darf sich ruhig schämen.']] },
      { id: 'quoteSchwerGeknackt-2', lines: [['v', 'Sie verderben mir die Statistik.']] },
    ],

    // ---- Nach der Lösung: Holger und der Tisch ----
    gleicheFalle: [
      { id: 'gleicheFalle-0', lines: [['v', 'Dieselbe Antwort wie Holger. Das gäbe mir zu denken.']] },
      { id: 'gleicheFalle-1', lines: [['h', 'Große Geister denken gleich.'], ['v', 'Und irren gleich.']] },
      { id: 'gleicheFalle-2', lines: [['v', 'In Holgers Falle getappt. Er hält Ihnen einen Platz frei.']] },
    ],
    followedWrong: [
      { id: 'followedWrong-1', lines: [['h', 'Wir sitzen im selben Boot!'], ['v', 'Und es sinkt.']] },
    ],
    mehrheitFalsch: [
      { id: 'mehrheitFalsch-0', lines: [['v', 'Die Mehrheit lag falsch. Zum Glück stimmen wir hier nicht ab.']] },
      { id: 'mehrheitFalsch-1', lines: [['v', 'Die meisten daneben. Die wenigen dürfen jetzt milde lächeln.']] },
      { id: 'mehrheitFalsch-2', lines: [['h', 'Die meisten falsch. Da fühle ich mich gleich zu Hause.']] },
      { id: 'mehrheitFalsch-3', lines: [['h', 'So viele falsch? Das kenne ich gar nicht.'], ['v', 'Doch. Vom Wetterbericht.']] },
      { id: 'mehrheitFalsch-4', lines: [['v', 'Die Mehrheit irrt gemeinsam. Das ist gesellig, aber falsch.']] },
    ],
    geteilt: [
      { id: 'geteilt-0', lines: [['v', 'Halb und halb. Eine Hälfte hat recht, die andere hat Argumente.']] },
      { id: 'geteilt-1', lines: [['v', 'Der Tisch ist gespalten. Das wird eine lange Heimfahrt.']] },
      { id: 'geteilt-2', lines: [['h', 'Unentschieden!'], ['v', 'Nein. Eine Hälfte liegt einfach falsch.']] },
      { id: 'geteilt-3', lines: [['v', 'Die Hälfte wusste es. Die andere Hälfte weiß es jetzt auch.']] },
    ],
    holgerWrong: [
      { id: 'holgerWrong-0', lines: [['v', 'Und Holger lag daneben. Rotstift.']] },
      { id: 'holgerWrong-1', lines: [['v', 'Holger: falsch. Ich streiche das mal eben durch.'], ['h', 'Das war ein Test!']] },
    ],
    holgerRight: [
      { id: 'holgerRight-0', lines: [['h', 'Sehen Sie? Erfahrung!']] },
      { id: 'holgerRight-1', lines: [['h', 'Holger hat es gewusst. Schreib das auf, Vera.'], ['v', 'Ich notiere: Ausnahme.']] },
    ],
    soloHolgerFalsch: [
      { id: 'soloHolgerFalsch-0', lines: [['v', 'Holger liegt daneben. Ich tue kurz so, als wäre ich überrascht.']] },
    ],
    soloHolgerRichtig: [
      { id: 'soloHolgerRichtig-0', lines: [['v', 'Holger liegt richtig. Das stand so nicht im Ablaufplan.']] },
    ],

    // ---- Zwischenstand ----
    stand: [
      { id: 'stand-0', lines: [['v', 'Vorn liegt Holger. Ich habe zweimal nachgezählt.'], ['h', 'Applaus ist erlaubt.']] },
      { id: 'stand-1', lines: [['v', 'Holger liegt hinten. Er nennt das Anlauf.']] },
      { id: 'stand-2', lines: [['v', 'Es ist eng da vorn. Tausend Punkte sind noch zu holen.']] },
      { id: 'stand-3', lines: [['v', 'Klare Führung. Der Rest hofft jetzt aufs Finale.'], ['h', 'Hoffen kann ich.']] },
      { id: 'stand-4', lines: [['v', 'Neue Führung. Die alte darf sich jetzt ärgern.']] },
    ],
    playerAhead: [
      { id: 'playerAhead-0', lines: [['v', 'Zwischenstand: Sie liegen vor Holger. Wie erwartet.'], ['h', 'Noch.']] },
    ],
    holgerAhead: [
      { id: 'holgerAhead-0', lines: [['h', 'Zwischenstand: Ich führe! Gegen einen echten Menschen!'], ['v', 'Das wird sich ändern.']] },
    ],
    lokal: [
      { id: 'lokal-0', lines: [['h', 'Damals beim Lokalsender hatten wir nur eine Frage pro Woche.']] },
      { id: 'lokal-1', lines: [['h', 'Beim Lokalsender hatte ich übrigens eine eigene Quizsendung. Drei Folgen.']] },
      { id: 'lokal-2', lines: [['h', 'Das erinnert mich an den Lokalsender. Da war ich ein Star.']] },
    ],
    lokalCount: [
      { id: 'lokalCount-0', lines: [['v', 'Lokalsender. Das war Nummer eins heute.']] },
      { id: 'lokalCount-1', lines: [['v', 'Lokalsender, Nummer zwei.']] },
      { id: 'lokalCount-2', lines: [['v', 'Nummer drei. Ich hole schon mal die Strichliste.']] },
    ],

    // ---- Tafel ----
    tafelAuf: [
      { id: 'tafelAuf-0', lines: [['v', 'Für Holger noch einmal langsam.']] },
      { id: 'tafelAuf-1', lines: [['v', 'An die Tafel. Holger, mitschreiben.']] },
      { id: 'tafelAuf-2', lines: [['v', 'Jemand fragt. Ich tippe auf Holger.']] },
      { id: 'tafelAuf-3', lines: [['v', 'Gut. Dann Schritt für Schritt.']] },
    ],

    // ---- Siegerehrung ----
    sieger: [
      { id: 'sieger-0', lines: [['v', 'Ein knapper Sieg. Auf der Urkunde steht aber nicht, wie knapp.']] },
      { id: 'sieger-1', lines: [['v', 'Ein deutlicher Sieg. Die anderen waren eher zur Zierde da.']] },
      { id: 'sieger-2', lines: [['h', 'Gewonnen! Gegen alle!'], ['v', 'Alle hinter Holger. Das bleibt bitte unter uns.']] },
      { id: 'sieger-3', lines: [['v', 'Gleichstand an der Spitze. Der Sieg wird geteilt, der Ruhm halbiert.']] },
      { id: 'sieger-4', lines: [['v', 'Und Letzter wird Holger.'], ['h', 'Ich habe mich nur zurückgehalten.']] },
    ],
    title0: [
      { id: 'title0-0', lines: [['v', 'Sie haben ungefähr so gespielt wie Holger. Ich sage dazu nichts weiter.']] },
      { id: 'title0-1', lines: [['v', 'Das war nah an Holgers Niveau. Ich meine das nicht als Kompliment.'], ['h', 'Ich schon.']] },
      { id: 'title0-2', lines: [['v', 'Sagen wir so: Die Fragen haben heute gewonnen.'], ['h', 'Gegen mich gewinnen sie immer.']] },
    ],
    title1: [
      { id: 'title1-0', lines: [['v', 'Solide. Nicht spektakulär, aber solide. Wie ein Kombi.']] },
      { id: 'title1-1', lines: [['v', 'Ordentlich. Kein Feuerwerk, aber auch kein Brand.'], ['h', 'Bei mir brennt es öfter.']] },
      { id: 'title1-2', lines: [['v', 'Gute Mitte. Dort ist es übrigens am vollsten.'], ['h', 'Ich komme da nie hin.']] },
    ],
    title2: [
      { id: 'title2-0', lines: [['v', 'Da ist Potenzial. Holger, nimm dir ein Beispiel.'], ['h', 'Woran denn?']] },
      { id: 'title2-1', lines: [['v', 'Das kann sich sehen lassen. Noch zwei Sendungen, und Sie korrigieren mich.'], ['h', 'Das traut sich keiner.']] },
      { id: 'title2-2', lines: [['v', 'Stark gespielt. Holger, schreib mit.'], ['h', 'Ich habe keinen Stift.']] },
    ],
    title3: [
      { id: 'title3-0', lines: [['v', 'Ein echter Besserwisser. Ihre Familie hat es sicher nicht leicht mit Ihnen.']] },
      { id: 'title3-1', lines: [['v', 'Ein echter Besserwisser. Auf Feiern stehen Sie vermutlich allein am Buffet.'], ['h', 'Da ist es am schönsten.']] },
      { id: 'title3-2', lines: [['v', 'Besserwisser mit Auszeichnung. Sie haben bestimmt auch diese Sendung schon korrigiert.'], ['h', 'Ich hätte da auch Anmerkungen.']] },
    ],
    title4: [
      { id: 'title4-0', lines: [
        ['v', 'Amtlich geprüft. Ich stelle Ihnen eine Urkunde aus. Holger, unterschreib als Zeuge.'],
        ['h', 'Mit Vergnügen. Wo ist der Stift?'],
        ['v', 'Der rote ist meiner.'],
      ] },
      { id: 'title4-1', lines: [['v', 'Amtlich geprüft, zum Nachlesen auf der Urkunde. Holger bezeugt es.'], ['h', 'Ich bezeuge alles, wenn es Kuchen gibt.']] },
      { id: 'title4-2', lines: [['v', 'Das gibt die Urkunde. Mit Stempel, mit Zeuge, mit meinem Respekt.'], ['h', 'Und mit meiner Unterschrift. Die ist die schönste.']] },
    ],
    bye: [
      { id: 'bye-0', lines: [['v', 'Das war Besserwisser. Schalten Sie wieder ein.'], ['h', 'Und bleiben Sie durchschnittlich!']] },
      { id: 'bye-1', lines: [['v', 'Das war Besserwisser. Bis zur nächsten Sendung.'], ['h', 'Ich übe bis dahin.']] },
      { id: 'bye-2', lines: [['v', 'Das war es für heute. Bleiben Sie neugierig.'], ['h', 'Und im Zweifel: einfach raten!']] },
    ],

    // ---- Zugabe ----
    zugabeAnsage: [
      { id: 'zugabeAnsage-0', lines: [['v', 'Die Zugabe. Fast niemand löst sie. Reden ist diesmal erlaubt.'], ['h', 'Endlich.']] },
      { id: 'zugabeAnsage-1', lines: [['v', 'Eine Frage noch. Ohne Punkte, nur für die Ehre.'], ['h', 'Ehre habe ich genug. Aber bitte.']] },
      { id: 'zugabeAnsage-2', lines: [['v', 'Zugabe. Viel Zeit, und Hilfe ist erlaubt. Beides wird wenig nützen.']] },
    ],
    zugabeErgebnis: [
      { id: 'zugabeErgebnis-0', lines: [['v', 'Gelöst. Das schafft fast niemand. Der Stempel kommt auf die Urkunde.']] },
      { id: 'zugabeErgebnis-1', lines: [['v', 'Nicht gelöst. Bei dieser Frage ist das der Normalfall.'], ['h', 'Dann bin ich ja normal.']] },
    ],
    finalWin: [
      { id: 'finalWin-0', lines: [
        ['v', 'Richtig! Sie gehören zu den ganz wenigen. Holger, das Konfetti.'],
        ['h', 'Das ganze?'],
        ['v', 'Das ganze.'],
      ] },
    ],
    finalLose: [
      { id: 'finalLose-0', lines: [
        ['v', 'Leider falsch. Aber Sie haben es versucht, und das ist mehr, als Holger je versucht hat.'],
        ['h', 'Ich war beim Lokalsender!'],
      ] },
    ],
  };

  // Quoten-Zeile, je Stufe eine („Gelöst haben das etwa … Prozent“) – gesprochen nur als Kontrast, mit Nachsatz.
  const WORD = { 90: 'neunzig', 85: 'fünfundachtzig', 80: 'achtzig', 75: 'fünfundsiebzig', 70: 'siebzig', 65: 'fünfundsechzig', 60: 'sechzig',
    55: 'fünfundfünfzig', 50: 'fünfzig', 45: 'fünfundvierzig', 40: 'vierzig', 35: 'fünfunddreißig', 30: 'dreißig', 25: 'fünfundzwanzig',
    20: 'zwanzig', 15: 'fünfzehn', 10: 'zehn', 5: 'fünf', 1: 'ein' };
  for (const t of Object.keys(WORD)) L['quote' + t] = [{ id: `quote${t}-0`, lines: [['v', `Gelöst haben das etwa ${WORD[t]} Prozent.`]] }];

  root.BW_LINES = L;
})(typeof window !== 'undefined' ? window : globalThis);
