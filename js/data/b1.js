// B1.1 and B1.2 content. Exam format: Goethe-Zertifikat B1 (modular: Lesen 65 min, Hören ~40 min, Schreiben 60 min, Sprechen ~15 min in pairs).
// B1.1 grammar: Präteritum, Plusquamperfekt with nachdem/bevor, obwohl, damit / um … zu, genitive + wegen/trotz/während,
//   n-declension, adjectives without article, relative clauses with prepositions, wo, was.
// B1.2 grammar: passive in the past / Perfekt / with modal verbs, Konjunktiv II in the past, two-part conjunctions,
//   je … desto, lassen, ohne/statt … zu, indem, sodass, falls, participles as adjectives.
window.A1 = window.A1 || {};

(function () {
  const T = (en, de) => ({ en, de });
  const lines = (s) => s.trim().split('\n').map((l) => l.split('|'));
  const nouns = (s, level) => lines(s).forEach(([topic, art, word, plural, en, emoji]) => A1.nouns.push({ topic, art, word, plural: plural === '-' ? null : plural, en, emoji, level }));
  const verbs = (s, level) => lines(s).forEach(([topic, inf, en]) => A1.verbs.push({ topic, inf, en, level }));
  const adjs = (s, level) => lines(s).forEach(([word, en, opp]) => A1.adjectives.push({ word, en, opp: opp || null, level }));

  // ================= Vocabulary =================
  nouns(`
beruf|der|Arbeitsvertrag|Arbeitsverträge|employment contract|📃
beruf|die|Probezeit|Probezeiten|probation period|⏳
beruf|der|Lohn|Löhne|wage|💶
beruf|die|Gewerkschaft|Gewerkschaften|trade union|✊
beruf|die|Arbeitslosigkeit|-|unemployment|📉
beruf|die|Fortbildung|Fortbildungen|further training|📚
beruf|die|Qualifikation|Qualifikationen|qualification|🎓
beruf|das|Team|Teams|team|👥
beruf|die|Verantwortung|-|responsibility|🧭
beruf|die|Leistung|Leistungen|performance; achievement|🏆
medien|die|Nachrichten|-|news|📰
medien|das|soziale Netzwerk|sozialen Netzwerke|social network|🌐
medien|der|Datenschutz|-|data protection|🔒
medien|die|Werbung|-|advertising|📢
medien|der|Artikel|Artikel|article|📰
gesellschaft|die|Gesellschaft|Gesellschaften|society|🏛️
gesellschaft|die|Politik|-|politics|🗳️
gesellschaft|die|Wahl|Wahlen|election|🗳️
gesellschaft|das|Recht|Rechte|right; law|⚖️
gesellschaft|die|Pflicht|Pflichten|duty|📋
gesellschaft|die|Integration|-|integration|🤝
gesellschaft|die|Heimat|-|home country; homeland|🏡
gesellschaft|die|Kultur|Kulturen|culture|🎭
gesellschaft|das|Vorurteil|Vorurteile|prejudice|🚫
gesellschaft|die|Gleichberechtigung|-|equal rights|⚖️
gesundheit|der|Stress|-|stress|😩
gesundheit|die|Vorsorge|-|preventive care|🩺
gesundheit|das|Gewicht|Gewichte|weight|⚖️
`, 'B1.1');
  nouns(`
umwelt|der|Klimawandel|-|climate change|🌡️
umwelt|der|Umweltschutz|-|environmental protection|🌱
umwelt|die|Energie|Energien|energy|⚡
umwelt|die|Verpackung|Verpackungen|packaging|📦
umwelt|das|Verkehrsmittel|Verkehrsmittel|means of transport|🚌
umwelt|die|Nachhaltigkeit|-|sustainability|♻️
gesellschaft|die|Demokratie|Demokratien|democracy|🏛️
gesellschaft|die|Regierung|Regierungen|government|🏛️
gesellschaft|der|Bürger|Bürger|citizen|🧑
gesellschaft|das|Ehrenamt|Ehrenämter|voluntary work|🤝
gesellschaft|die|Generation|Generationen|generation|👪
gesellschaft|die|Erziehung|-|upbringing; education|👶
gesellschaft|die|Rente|Renten|pension|👵
konsum|der|Verbraucher|Verbraucher|consumer|🛍️
konsum|die|Qualität|Qualitäten|quality|⭐
konsum|der|Vertrag|Verträge|contract|📃
konsum|die|Kündigung|Kündigungen|cancellation; notice|📄
konsum|die|Beschwerde|Beschwerden|complaint|📣
konsum|der|Kredit|Kredite|loan|💳
konsum|die|Versicherung|Versicherungen|insurance|🛡️
freizeit|die|Erfahrung|Erfahrungen|experience|⭐
freizeit|die|Erinnerung|Erinnerungen|memory|💭
freizeit|das|Erlebnis|Erlebnisse|experience; event|🎢
freizeit|die|Gewohnheit|Gewohnheiten|habit|🔁
`.split('\n').filter((l) => !/\|(Energie|Vertrag|Kündigung|Versicherung|Erfahrung|Ernährung|Meinung|Ehrenamt)\|/.test(l)).join('\n'), 'B1.2');

  verbs(`
beruf|verhandeln|to negotiate
beruf|kündigen|to resign; to give notice
gesellschaft|wählen|to vote; to choose
gesellschaft|diskutieren|to discuss
gesellschaft|unterstützen|to support
gesellschaft|teilnehmen|to take part
alltag|erledigen|to get done
alltag|vermeiden|to avoid
alltag|sich beschäftigen|to deal with
alltag|überzeugen|to convince
`.split('\n').filter((l) => !/\|(kündigen|diskutieren|teilnehmen|sich beschäftigen)\|/.test(l)).join('\n'), 'B1.1');
  verbs(`
umwelt|recyceln|to recycle
umwelt|verschwenden|to waste
konsum|reklamieren|to complain about (goods)
konsum|vergleichen|to compare
alltag|behaupten|to claim
alltag|bezweifeln|to doubt
alltag|erwähnen|to mention
alltag|vorschlagen|to suggest
`.split('\n').filter((l) => !/\|(vergleichen|vorschlagen)\|/.test(l)).join('\n'), 'B1.2');
  Object.assign(A1.IRREGULAR, {
    vermeiden: ['vermeide', 'vermeidest', 'vermeidet', 'vermeiden', 'vermeidet', 'vermeiden'],
    recyceln: ['recycle', 'recycelst', 'recycelt', 'recyceln', 'recycelt', 'recyceln'],
  });
  adjs(`
selbstbewusst|self-confident|unsicher
zuverlässig|reliable|unzuverlässig
flexibel|flexible|
gerecht|fair; just|ungerecht
erfolgreich|successful|erfolglos
abhängig|dependent|unabhängig
unabhängig|independent|abhängig
`, 'B1.1');
  adjs(`
nachhaltig|sustainable|
umweltschädlich|harmful to the environment|umweltfreundlich
sinnvoll|sensible; meaningful|sinnlos
überzeugend|convincing|
wahrscheinlich|probable; probably|unwahrscheinlich
`, 'B1.2');

  // ================= Template data =================
  A1.B1T = {
    // conjunction sentences: main | conj | subject | rest | verb(s) at the end
    NEBENSATZ: [
      ['Er geht zur Arbeit', 'obwohl', 'er', 'krank', 'ist'], ['Ich lerne jeden Tag', 'damit', 'ich', 'die Prüfung', 'bestehe'],
      ['Wir gingen spazieren', 'nachdem', 'wir', 'gegessen', 'hatten'], ['Ich putze die Wohnung', 'bevor', 'die Gäste', 'am Abend', 'kommen'],
      ['Sie hört Musik', 'während', 'sie', 'das Essen', 'kocht'], ['Warte bitte hier', 'bis', 'ich', 'wieder', 'komme'],
      ['Ruf mich an', 'falls', 'du', 'Hilfe', 'brauchst'], ['Es regnete stark', 'sodass', 'das Spiel', 'nicht', 'stattfand'],
      ['Sie kauft kein Auto', 'obwohl', 'sie', 'genug Geld', 'hat'], ['Ich spreche langsam', 'damit', 'alle', 'mich', 'verstehen'],
      ['Seit er in Berlin', '', '', '', ''],
    ].filter((r) => r[1]),
    PLUSQ_FRAMES: ['Als ich nach Hause kam, ___ {s} schon {rest} ___.', 'Nachdem {s} {rest} ___ ___, ging alles schneller.'],
    GENITIV: [
      // noun | article | genitive form | frame type (p = person, t = thing)
      ['Tisch', 'der', 'Tisches', 't'], ['Auto', 'das', 'Autos', 't'], ['Zimmer', 'das', 'Zimmers', 't'], ['Computer', 'der', 'Computers', 't'],
      ['Haus', 'das', 'Hauses', 't'], ['Buch', 'das', 'Buches', 't'], ['Wohnung', 'die', 'Wohnung', 't'], ['Lampe', 'die', 'Lampe', 't'],
      ['Firma', 'die', 'Firma', 't'], ['Stadt', 'die', 'Stadt', 't'], ['Vater', 'der', 'Vaters', 'p'], ['Bruder', 'der', 'Bruders', 'p'],
      ['Lehrer', 'der', 'Lehrers', 'p'], ['Kind', 'das', 'Kindes', 'p'], ['Mutter', 'die', 'Mutter', 'p'], ['Schwester', 'die', 'Schwester', 'p'],
      ['Kollegin', 'die', 'Kollegin', 'p'], ['Chefin', 'die', 'Chefin', 'p'],
    ],
    NDEKL: [['Kollege', 'Kollegen', 'colleague'], ['Nachbar', 'Nachbarn', 'neighbour'], ['Junge', 'Jungen', 'boy'], ['Mensch', 'Menschen', 'human being'], ['Student', 'Studenten', 'student'], ['Kunde', 'Kunden', 'customer'], ['Herr', 'Herrn', 'Mr; gentleman'], ['Praktikant', 'Praktikanten', 'intern'], ['Patient', 'Patienten', 'patient'], ['Tourist', 'Touristen', 'tourist']],
    ADJ0_NOUNS: [['Kaffee', 'der'], ['Tee', 'der'], ['Käse', 'der'], ['Saft', 'der'], ['Reis', 'der'], ['Milch', 'die'], ['Butter', 'die'], ['Suppe', 'die'], ['Wasser', 'das'], ['Brot', 'das'], ['Obst', 'das'], ['Gemüse', 'das'], ['Fleisch', 'das']],
    ADJ0_WORDS: ['frisch', 'gut', 'billig'],
    PRAET_B1: `gehen|ging
kommen|kam
sehen|sah
geben|gab
nehmen|nahm
finden|fand
sprechen|sprach
schreiben|schrieb
lesen|las
essen|aß
trinken|trank
fahren|fuhr
fliegen|flog
laufen|lief
schlafen|schlief
bleiben|blieb
stehen|stand
sitzen|saß
liegen|lag
verlieren|verlor
vergessen|vergaß
verstehen|verstand
beginnen|begann
gewinnen|gewann
helfen|half
treffen|traf
ziehen|zog
tun|tat
werden|wurde
bringen|brachte
denken|dachte
wissen|wusste
kennen|kannte
sagen|sagte
machen|machte
wohnen|wohnte
arbeiten|arbeitete
lernen|lernte
kaufen|kaufte
leben|lebte`.split('\n').map((l) => l.split('|')),
    PASSIV_PRAET: [
      ['Das Haus', true, '1950', 'gebaut'], ['Die Briefe', false, 'gestern', 'verschickt'], ['Der Dieb', true, 'schnell', 'gefunden'],
      ['Die Gäste', false, 'herzlich', 'begrüßt'], ['Das Fest', true, 'wegen des Regens', 'abgesagt'], ['Die Fenster', false, 'letzte Woche', 'repariert'],
      ['Der Vertrag', true, 'am Montag', 'unterschrieben'], ['Die Kinder', false, 'um vier Uhr', 'abgeholt'],
    ],
  };

  // ================= Helpers for groups =================
  const grpMC = (prefix, part, topic, kind, text, qs, extra) => qs.map(([q, opts, en, de], i) => Object.assign({ id: `${prefix}-${i + 1}`, part, group: prefix, topic, type: 'mc', kind, text, q, options: opts, answer: 0, ex: T(en, de) }, extra || {}));
  const grpTF = (prefix, part, topic, kind, text, qs) => qs.map(([q, answer, en, de], i) => ({ id: `${prefix}-${i + 1}`, part, group: prefix, topic, type: 'tf', kind, text, q, answer, ex: T(en, de) }));
  const hGrpMC = (prefix, part, topic, audio, qs) => qs.map(([q, opts, en, de], i) => ({ id: `${prefix}-${i + 1}`, part, group: prefix, topic, type: 'mc', audio, q, options: opts, answer: 0, ex: T(en, de) }));
  const hGrpTF = (prefix, part, topic, audio, qs) => qs.map(([q, answer, en, de], i) => ({ id: `${prefix}-${i + 1}`, part, group: prefix, topic, type: 'tf', audio, q, answer, ex: T(en, de) }));
  const P = (de, en, kw) => ({ de, en, kw });

  // =================================================================
  // ============================ B1.1 ===============================
  // =================================================================
  const B11 = {};
  B11.HOEREN = [
    // Teil 1: short texts, richtig/falsch
    { id: 'b11h1-01', part: 1, topic: 'reisen', type: 'tf', audio: [['A', 'Liebe Fahrgäste, wegen eines technischen Problems fährt der ICE nach Frankfurt heute ausnahmsweise von Gleis zwölf ab. Wir bitten um Ihr Verständnis.']],
      q: 'Der Zug nach Frankfurt fährt heute von einem anderen Gleis ab.', answer: true, ex: T('"ausnahmsweise von Gleis zwölf" = exceptionally from platform 12.', '„ausnahmsweise von Gleis zwölf“.') },
    { id: 'b11h1-02', part: 1, topic: 'gesundheit', type: 'tf', audio: [['A', 'Guten Tag, hier ist die Praxis Doktor Engel. Ihre Laborwerte sind leider noch nicht da. Wir melden uns, sobald wir die Ergebnisse haben. Sie müssen also nicht anrufen.']],
      q: 'Die Patientin soll in der Praxis anrufen.', answer: false, ex: T('"Sie müssen also nicht anrufen" – the surgery will call her.', 'Sie muss nicht anrufen.') },
    { id: 'b11h1-03', part: 1, topic: 'beruf', type: 'tf', audio: [['A', 'Hallo Jana, hier ist Ralf. Die Teambesprechung morgen findet nicht im Konferenzraum statt, sondern bei mir im Büro, weil der Raum renoviert wird. Bring bitte den Bericht mit, den du letzte Woche geschrieben hast.']],
      q: 'Jana soll einen Bericht mitbringen.', answer: true, ex: T('"Bring bitte den Bericht mit".', 'Sie soll den Bericht mitbringen.') },
    { id: 'b11h1-04', part: 1, topic: 'wetter', type: 'tf', audio: [['A', 'Das Wetter: Nachdem es in der Nacht kräftig geregnet hatte, wird es heute im ganzen Land freundlich. Erst am Wochenende ziehen wieder Wolken auf.']],
      q: 'Heute regnet es im ganzen Land.', answer: false, ex: T('The rain was in the night ("Nachdem es in der Nacht geregnet hatte"); today is friendly.', 'Heute wird es freundlich.') },
    { id: 'b11h1-05', part: 1, topic: 'konsum', type: 'tf', audio: [['A', 'Achtung, liebe Kundinnen und Kunden: Unser Geschäft schließt heute wegen einer Betriebsfeier schon um sechzehn Uhr. Morgen sind wir wie gewohnt bis zwanzig Uhr für Sie da.']],
      q: 'Das Geschäft hat heute kürzer geöffnet.', answer: true, ex: T('"wegen einer Betriebsfeier schon um sechzehn Uhr" – closes earlier because of a staff party.', 'Es schließt früher.') },
    { id: 'b11h1-06', part: 1, topic: 'freizeit', type: 'tf', audio: [['A', 'Hallo Mama, hier ist Lukas. Ich wollte dir nur sagen, dass das Konzert ausverkauft war. Wir sind deshalb ins Kino gegangen. Ich bin um elf zu Hause.']],
      q: 'Lukas war im Konzert.', answer: false, ex: T('The concert was sold out (ausverkauft), so they went to the cinema.', 'Das Konzert war ausverkauft.') },
  ];
  B11.HOEREN.push(...hGrpMC('b11h2-a', 2, 'stadt', [['A', 'Herzlich willkommen zu unserer Stadtführung durch die Altstadt! Wir beginnen hier am Rathaus, das im Jahr fünfzehnhundertzwanzig gebaut wurde. Danach gehen wir zum Dom. Bitte beachten Sie: Im Dom darf man während des Gottesdienstes nicht fotografieren. Gegen zwölf Uhr machen wir eine Pause am Marktplatz. Dort können Sie in einem der Cafés etwas essen. Die Führung endet um vierzehn Uhr am Museum. Mit Ihrer Eintrittskarte für die Führung bekommen Sie dort zehn Prozent Ermäßigung.']], [
    ['Wo beginnt die Führung?', ['Am Rathaus', 'Am Dom', 'Am Museum'], '"Wir beginnen hier am Rathaus".', 'Am Rathaus.'],
    ['Was ist im Dom verboten?', ['Fotografieren während des Gottesdienstes', 'Sprechen', 'Essen'], '"während des Gottesdienstes nicht fotografieren".', 'Fotografieren im Gottesdienst.'],
    ['Wann ist die Pause?', ['Gegen 12 Uhr', 'Um 14 Uhr', 'Um 15:20 Uhr'], '"Gegen zwölf Uhr machen wir eine Pause".', 'Gegen zwölf Uhr.'],
    ['Was bekommt man im Museum?', ['Zehn Prozent Ermäßigung', 'Einen Kaffee', 'Eine kostenlose Führung'], '"zehn Prozent Ermäßigung" = 10 % discount.', '10 % Ermäßigung.'],
  ]));
  B11.HOEREN.push(...hGrpTF('b11h3-a', 3, 'beruf', [['A', 'Hey Selin, wie war dein erster Monat in der neuen Firma?'], ['B', 'Ehrlich gesagt anstrengend. Obwohl ich vorher schon in einer Bank gearbeitet hatte, ist hier alles anders. Ich muss viel Neues lernen.'], ['A', 'Und die Kollegen?'], ['B', 'Die sind super. Besonders meine Kollegin Marta hilft mir sehr. Wir essen jeden Tag zusammen in der Kantine.'], ['A', 'Und die Arbeitszeiten?'], ['B', 'Ich arbeite Gleitzeit. Ich kann zwischen sieben und neun anfangen. Das ist praktisch, weil ich meinen Sohn morgens in den Kindergarten bringe. Nur die Probezeit macht mich nervös, die dauert noch fünf Monate.']], [
    ['Selin hat vorher in einer Bank gearbeitet.', true, '"Obwohl ich vorher schon in einer Bank gearbeitet hatte".', 'Sie hat in einer Bank gearbeitet.'],
    ['Selin findet die Kollegen unfreundlich.', false, '"Die sind super."', 'Die Kollegen sind super.'],
    ['Marta isst jeden Tag mit Selin.', true, '"Wir essen jeden Tag zusammen in der Kantine."', 'Sie essen zusammen.'],
    ['Selin muss immer um sieben Uhr anfangen.', false, 'Flexible hours (Gleitzeit): she can start between 7 and 9.', 'Gleitzeit: zwischen sieben und neun.'],
    ['Die Probezeit ist schon vorbei.', false, 'It lasts five more months.', 'Noch fünf Monate.'],
  ]));
  B11.HOEREN.push(...hGrpMC('b11h4-a', 4, 'medien', [['A', 'Herzlich willkommen zu unserer Diskussion: Sollten Kinder ein eigenes Handy haben? Bei mir sind Frau Wagner, Lehrerin, und Herr Demir, Vater von zwei Kindern. Frau Wagner?'], ['B', 'Ich finde, Kinder unter zwölf brauchen kein Smartphone. In der Schule sehe ich jeden Tag, dass sie sich nicht mehr konzentrieren können.'], ['C', 'Das sehe ich anders. Meine Tochter fährt allein mit dem Bus zur Schule. Mit dem Handy kann sie mich anrufen, wenn etwas passiert. Das gibt mir Sicherheit.'], ['B', 'Für Notfälle reicht doch ein einfaches Handy ohne Internet.'], ['A', 'Und wie lange dürfen Ihre Kinder das Handy benutzen, Herr Demir?'], ['C', 'Höchstens eine Stunde am Tag. Und beim Essen gibt es bei uns keine Handys, auch nicht für mich.']], [
    ['Wer sagt, dass Kinder sich wegen Handys schlechter konzentrieren?', ['Frau Wagner', 'Herr Demir', 'Die Moderatorin'], 'The teacher sees it at school every day.', 'Frau Wagner.'],
    ['Wer fühlt sich sicherer, weil das Kind ein Handy hat?', ['Herr Demir', 'Frau Wagner', 'Die Moderatorin'], '"Das gibt mir Sicherheit." – Herr Demir.', 'Herr Demir.'],
    ['Wer findet ein Handy ohne Internet genug?', ['Frau Wagner', 'Herr Demir', 'Die Moderatorin'], '"Für Notfälle reicht doch ein einfaches Handy ohne Internet."', 'Frau Wagner.'],
    ['Wer erzählt von einer Regel beim Essen?', ['Herr Demir', 'Frau Wagner', 'Die Moderatorin'], '"beim Essen gibt es bei uns keine Handys".', 'Herr Demir.'],
  ]));

  B11.LESEN = [].concat(
    grpTF('b11l1-a', 1, 'freizeit', 'Blog', 'Mein Jahr ohne Auto\nLetzten Januar habe ich mein Auto verkauft. Viele Freunde haben gelacht: „Das hältst du keinen Monat durch!“ Am Anfang war es tatsächlich schwierig. Bevor ich mein Fahrrad richtig repariert hatte, kam ich zweimal zu spät zur Arbeit. Aber nach ein paar Wochen hatte ich mich daran gewöhnt. Jetzt fahre ich jeden Tag acht Kilometer mit dem Rad, auch wenn es regnet. Für größere Einkäufe leihe ich mir manchmal das Auto meiner Nachbarin. Ich habe in diesem Jahr fast zweitausend Euro gespart und fünf Kilo abgenommen. Nur im Winter vermisse ich mein Auto manchmal.', [
      ['Die Freunde der Autorin glaubten an ihren Plan.', false, 'They laughed and said she wouldn\'t last a month.', 'Sie haben gelacht.'],
      ['Am Anfang kam sie zu spät zur Arbeit.', true, '"kam ich zweimal zu spät zur Arbeit".', 'Zweimal zu spät.'],
      ['Bei Regen fährt sie mit dem Bus.', false, '"auch wenn es regnet" she cycles.', 'Sie fährt auch bei Regen Rad.'],
      ['Für große Einkäufe benutzt sie manchmal ein anderes Auto.', true, 'She borrows her neighbour\'s car.', 'Das Auto ihrer Nachbarin.'],
      ['Sie hat Geld gespart.', true, '"fast zweitausend Euro gespart".', 'Fast 2000 Euro.'],
      ['Im Winter vermisst sie ihr Auto nie.', false, '"Nur im Winter vermisse ich mein Auto manchmal."', 'Im Winter manchmal.'],
    ]),
    grpMC('b11l2-a', 2, 'beruf', 'Zeitungsartikel', 'Vier Tage arbeiten, fünf Tage Lohn?\nEine Softwarefirma in Leipzig testet seit einem Jahr die Vier-Tage-Woche. Die 60 Mitarbeiter arbeiten nur noch von Montag bis Donnerstag, bekommen aber denselben Lohn. Die Firma wollte damit erreichen, dass die Mitarbeiter gesünder und zufriedener sind. Das Ergebnis: Die Zahl der Krankheitstage ist um ein Drittel gesunken. Außerdem bewerben sich jetzt viel mehr Fachkräfte bei der Firma. Kritiker sagen allerdings, dass das Modell nicht für alle Branchen passt. Im Krankenhaus oder im Supermarkt müsse jeden Tag jemand da sein.', [
      ['Was ist das Ziel der Firma?', ['Gesündere und zufriedenere Mitarbeiter', 'Mehr Geld verdienen', 'Weniger Mitarbeiter'], '"damit … die Mitarbeiter gesünder und zufriedener sind".', 'Gesündere, zufriedenere Mitarbeiter.'],
      ['Was hat sich verändert?', ['Die Mitarbeiter sind seltener krank.', 'Die Mitarbeiter verdienen weniger.', 'Es gibt weniger Bewerbungen.'], 'Sick days fell by a third.', 'Weniger Krankheitstage.'],
      ['Was sagen Kritiker?', ['Das Modell passt nicht für jeden Beruf.', 'Die Firma zahlt zu wenig.', 'Vier Tage sind zu viel.'], '"nicht für alle Branchen".', 'Nicht für alle Branchen.'],
    ]),
    [
      { id: 'b11l3-01', part: 3, topic: 'freizeit', type: 'ad', q: 'Frau Kaya möchte in einem Chor singen, hat aber nur am Wochenende Zeit.', options: ['Chor „Klangfarben“\nProbe jeden Samstag 10–12 Uhr – neue Stimmen willkommen!', 'Chor der Volkshochschule\nProbe dienstags 19 Uhr'], answer: 0, ex: T('Only the first choir rehearses at the weekend.', 'Samstag = Wochenende.') },
      { id: 'b11l3-02', part: 3, topic: 'beruf', type: 'ad', q: 'Herr Ivanov sucht eine Fortbildung in Buchhaltung, die er neben der Arbeit machen kann.', options: ['Abendkurs Buchhaltung\nmontags und mittwochs 18–21 Uhr, mit Zertifikat', 'Vollzeitkurs Buchhaltung\n6 Monate, Mo–Fr 8–16 Uhr'], answer: 0, ex: T('"neben der Arbeit" = alongside work → evening course.', 'Abendkurs neben der Arbeit.') },
      { id: 'b11l3-03', part: 3, topic: 'wohnen', type: 'ad', q: 'Familie Rossi sucht eine Wohnung in der Nähe einer Schule. Sie haben einen Hund.', options: ['4-Zimmer-Wohnung, Grundschule in 5 Minuten zu Fuß, Haustiere erlaubt', '4-Zimmer-Wohnung im Zentrum, keine Haustiere'], answer: 0, ex: T('Near a school and pets allowed.', 'Schule in der Nähe, Haustiere erlaubt.') },
      { id: 'b11l3-04', part: 3, topic: 'gesundheit', type: 'ad', q: 'Lena möchte nach einer Knieoperation wieder fit werden.', options: ['Physiotherapie Praxis Gesund – Termine auch abends', 'Fitnessstudio PowerGym – Muskeltraining für Profis'], answer: 0, ex: T('After an operation → physiotherapy.', 'Nach einer OP → Physiotherapie.') },
      { id: 'b11l3-05', part: 3, topic: 'medien', type: 'ad', q: 'Tom möchte lernen, wie man seine Daten im Internet besser schützt.', options: ['Workshop „Sicher im Netz“ – Passwörter, Datenschutz, Betrug erkennen', 'Online-Kurs „Erfolgreich auf Instagram“ – mehr Follower in 30 Tagen'], answer: 0, ex: T('Datenschutz = data protection.', 'Datenschutz = Schutz der Daten.') },
      { id: 'b11l3-06', part: 3, topic: 'gesellschaft', type: 'ad', q: 'Familie Nguyen möchte sich in ihrer Stadt ehrenamtlich engagieren.', options: ['Tafel e. V. sucht Helferinnen und Helfer für die Essensausgabe', 'Firma Müller sucht Aushilfen, 12 € pro Stunde'], answer: 0, ex: T('ehrenamtlich = voluntary, unpaid. The food bank (Tafel) needs volunteers.', 'Ehrenamt = ohne Bezahlung.') },
    ],
    grpTF('b11l4-a', 4, 'medien', 'Forum: Sollten Kinder ein eigenes Smartphone haben?', 'Markus, 41: „Mein Sohn hat mit zehn ein Handy bekommen. Ich finde das richtig, denn so kann ich ihn immer erreichen.“\nAyşe, 35: „Ich bin dagegen. Kinder sollten draußen spielen und nicht stundenlang auf einen Bildschirm schauen.“\nPeter, 58: „Ein Handy ja, aber ohne Internet. Dann ist es sicher und die Kinder können trotzdem anrufen.“\nLena, 29: „Ich halte nichts von Verboten. Wichtig ist, dass die Eltern erklären, wie man das Handy richtig benutzt.“', [
      ['Markus ist dafür, dass Kinder ein Handy haben.', true, 'He thinks it\'s right ("Ich finde das richtig").', 'Markus ist dafür.'],
      ['Ayşe ist für ein Handy für Kinder.', false, '"Ich bin dagegen."', 'Ayşe ist dagegen.'],
      ['Peter möchte, dass Kinder kein Internet auf dem Handy haben.', true, '"ohne Internet".', 'Ohne Internet.'],
      ['Lena findet Verbote am besten.', false, '"Ich halte nichts von Verboten." = I don\'t think much of bans.', 'Sie hält nichts von Verboten.'],
    ]),
    grpMC('b11l5-a', 5, 'wohnen', 'Hausordnung', 'Hausordnung – Wohnanlage Sonnenhof\n1. Ruhezeiten: Von 22 bis 7 Uhr und sonntags ganztägig bitte keine laute Musik und keine Handwerkerarbeiten.\n2. Müll: Bitte trennen Sie Papier, Glas, Bio- und Restmüll. Sperrmüll darf nicht im Hof abgestellt werden.\n3. Treppenhaus: Fahrräder und Kinderwagen gehören in den Keller, nicht ins Treppenhaus.\n4. Grillen auf dem Balkon ist nur mit einem Elektrogrill erlaubt.', [
      ['Wann darf man nicht bohren?', ['Am Sonntag', 'Am Samstag um 10 Uhr', 'Am Montag um 15 Uhr'], 'Sunday all day is a quiet time (ganztägig).', 'Sonntags ganztägig Ruhe.'],
      ['Wo sollen die Fahrräder stehen?', ['Im Keller', 'Im Treppenhaus', 'Im Hof'], '"gehören in den Keller".', 'Im Keller.'],
      ['Was ist auf dem Balkon erlaubt?', ['Grillen mit einem Elektrogrill', 'Grillen mit Holzkohle', 'Laute Musik nach 22 Uhr'], '"nur mit einem Elektrogrill".', 'Nur Elektrogrill.'],
    ]),
  );

  B11.GRAMMAR = [
    ['g_plusquam', 'Nachdem ich gegessen ___, ging ich spazieren.', ['hatte', 'habe', 'war'], 'nachdem + Plusquamperfekt: hatte + participle.', 'nachdem → Plusquamperfekt'],
    ['g_plusquam', 'Als wir ankamen, ___ der Zug schon abgefahren.', ['war', 'hatte', 'ist'], 'abfahren → sein → war abgefahren.', 'abfahren → war abgefahren'],
    ['g_plusquam', 'Er hatte die Prüfung bestanden, ___ er die Stelle bekam.', ['bevor', 'nachdem', 'seit'], 'The exam (earlier, Plusquamperfekt) happened before he got the job.', 'bevor = vorher'],
    ['g_nebensatz_b1', 'Ich gehe zur Arbeit, ___ ich Fieber habe.', ['obwohl', 'weil', 'damit'], 'obwohl = although (unexpected).', 'obwohl = Gegensatz'],
    ['g_nebensatz_b1', 'Ich habe Fieber. ___ gehe ich zur Arbeit.', ['Trotzdem', 'Obwohl', 'Deshalb'], 'trotzdem (position 1, verb next) – same meaning as obwohl in a new sentence.', 'trotzdem + Verb'],
    ['g_nebensatz_b1', 'Ich spare Geld, ___ ich ein Auto kaufen kann.', ['damit', 'um', 'weil'], 'damit = so that (purpose).', 'damit = Ziel'],
    ['g_nebensatz_b1', 'Ich spare Geld, um ein Auto ___.', ['zu kaufen', 'kaufen', 'kaufe'], 'um … zu + infinitive (same subject).', 'um … zu + Infinitiv'],
    ['g_nebensatz_b1', 'Ich erkläre es noch einmal, damit ___ es versteht.', ['jeder', 'um', 'zu'], 'Different subjects → damit + full clause.', 'verschiedene Subjekte → damit'],
    ['g_nebensatz_b1', 'Bitte warte, ___ ich zurückkomme.', ['bis', 'seit', 'während'], 'bis = until.', 'bis = bis zu diesem Moment'],
    ['g_nebensatz_b1', '___ ich in Deutschland wohne, lerne ich Deutsch.', ['Seit', 'Bis', 'Bevor'], 'seit = since (still true).', 'seit = bis heute'],
    ['g_nebensatz_b1', '___ du kochst, decke ich den Tisch.', ['Während', 'Nachdem', 'Bis'], 'während = while (at the same time).', 'während = gleichzeitig'],
    ['g_genitiv', 'Das ist das Auto ___ Nachbarn.', ['des', 'dem', 'den'], 'Genitive masculine: des (+ noun ending).', 'Genitiv maskulin: des'],
    ['g_genitiv', 'Die Farbe ___ Wohnung gefällt mir.', ['der', 'des', 'die'], 'Genitive feminine: der.', 'Genitiv feminin: der'],
    ['g_genitiv', '___ des Regens bleiben wir zu Hause.', ['Wegen', 'Trotz', 'Während'], 'wegen + genitive = because of.', 'wegen = Grund'],
    ['g_genitiv', '___ des Regens gehen wir spazieren.', ['Trotz', 'Wegen', 'Statt'], 'trotz + genitive = despite.', 'trotz = Gegensatz'],
    ['g_genitiv', '___ der Arbeit darf man nicht privat telefonieren.', ['Während', 'Wegen', 'Trotz'], 'während + genitive = during.', 'während = in dieser Zeit'],
    ['g_ndekl', 'Ich helfe dem neuen ___.', ['Kollegen', 'Kollege', 'Kolleges'], 'n-declension: Kollege → den/dem/des Kollegen.', 'n-Deklination: -n'],
    ['g_ndekl', 'Kennst du den ___ von nebenan?', ['Nachbarn', 'Nachbar', 'Nachbars'], 'n-declension: Nachbar → den Nachbarn.', 'den Nachbarn'],
    ['g_ndekl', 'Ich habe einen Brief an ___ Müller geschrieben.', ['Herrn', 'Herr', 'Herren'], 'Herr → Herrn (singular, not nominative).', 'Herr → Herrn'],
    ['g_adjektiv2', 'Ich trinke gern ___ Kaffee.', ['heißen', 'heißer', 'heißes'], 'No article, accusative masculine: -en.', 'ohne Artikel, Akk. mask.: -en'],
    ['g_adjektiv2', '___ Obst ist gesund.', ['Frisches', 'Frische', 'Frischer'], 'No article, neuter nominative: -es.', 'ohne Artikel, neutral: -es'],
    ['g_adjektiv2', 'Mit ___ Milch schmeckt der Tee besser.', ['warmer', 'warme', 'warmem'], 'No article, dative feminine: -er.', 'Dativ feminin: -er'],
    ['g_relativ2', 'Das ist die Stadt, in ___ ich geboren bin.', ['der', 'die', 'dem'], 'in + dative, die Stadt → in der.', 'in + Dativ: der'],
    ['g_relativ2', 'Das ist der Freund, mit ___ ich in den Urlaub fahre.', ['dem', 'den', 'der'], 'mit + dative, der Freund → dem.', 'mit + Dativ: dem'],
    ['g_relativ2', 'Hamburg ist die Stadt, ___ ich am liebsten wohne.', ['wo', 'was', 'wer'], 'Places → wo is also possible.', 'Ort → wo'],
    ['g_relativ2', 'Das ist alles, ___ ich weiß.', ['was', 'das', 'wo'], 'After alles, nichts, etwas, das Beste → was.', 'alles → was'],
    ['g_praeteritum', 'Früher ___ wir in einem kleinen Dorf.', ['wohnten', 'wohnen', 'gewohnt'], 'Regular Präteritum: -te + ending (wir wohnten).', 'wir wohnten'],
    ['g_praeteritum', 'Plötzlich ___ das Telefon.', ['klingelte', 'klingelt', 'klang'], 'klingeln → klingelte (regular).', 'klingelte'],
    ['g_praeteritum', 'Sie ___ den Brief und lachte.', ['las', 'lest', 'lies'], 'lesen → las.', 'las'],
  ];
  B11.GAPS = [
    ['g_plusquam', 'Nachdem ich die Hausaufgaben ___ ___, sah ich fern. (machen)', 'Plusquamperfekt (zwei Wörter)', ['gemacht hatte'], 'nachdem + hatte + participle (verb at the end, hatte last).', 'gemacht hatte'],
    ['g_plusquam', 'Als ich am Bahnhof ankam, ___ der Zug schon ___. (abfahren)', 'Plusquamperfekt (zwei Wörter)', ['war abgefahren', 'war … abgefahren'], 'abfahren → war abgefahren.', 'war … abgefahren'],
    ['g_nebensatz_b1', 'Er kommt mit, ___ er keine Lust hat.', 'obwohl / weil / damit', ['obwohl'], 'Unexpected → obwohl.', 'obwohl'],
    ['g_nebensatz_b1', 'Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', 'um / damit', ['um'], 'um … zu (same subject, zu-infinitive).', 'um … zu'],
    ['g_nebensatz_b1', 'Ich lerne viel, ___ meine Eltern stolz sind.', 'um / damit', ['damit'], 'Different subject → damit.', 'damit'],
    ['g_genitiv', 'Das ist das Fahrrad ___ Kindes.', 'Artikel im Genitiv', ['des'], 'das Kind → des Kindes.', 'des'],
    ['g_genitiv', '___ des Streiks fahren heute keine Busse.', 'wegen / trotz', ['Wegen'], 'because of → wegen.', 'wegen'],
    ['g_ndekl', 'Wir haben einen neuen ___. (Kollege)', 'n-Deklination', ['Kollegen'], 'Accusative: den/einen Kollegen.', 'einen Kollegen'],
    ['g_adjektiv2', 'Ich esse gern ___ Brot. (frisch)', 'Adjektiv ohne Artikel', ['frisches'], 'Neuter accusative without article: -es.', 'frisches'],
    ['g_relativ2', 'Das ist das Hotel, in ___ wir gewohnt haben.', 'Relativpronomen', ['dem'], 'in + dative: dem.', 'in dem'],
    ['g_praeteritum', 'Gestern ___ ich meinen Schlüssel. (verlieren)', 'Präteritum', ['verlor'], 'verlieren → verlor.', 'verlor'],
  ];
  B11.PAIRS = [
    ['beruf', 'Warum haben Sie sich bei uns beworben?', 'Weil mich die Arbeit im Team interessiert und ich mich weiterentwickeln möchte.', 'Weil ich mich bewerbe.', 'Give a real reason.', 'Einen echten Grund nennen.'],
    ['gesellschaft', 'Was hältst du von der Idee?', 'Ich finde sie gut, obwohl sie nicht ganz billig ist.', 'Ich halte sie fest.', '"Was hältst du von …?" asks for an opinion.', 'Frage nach der Meinung.'],
    ['medien', 'Hast du den Artikel über das neue Gesetz gelesen?', 'Ja, aber ich habe nicht alles verstanden. Kannst du es mir erklären?', 'Ja, das Gesetz ist ein Artikel.', 'React naturally.', 'Natürlich reagieren.'],
    ['gesundheit', 'Warum warst du gestern nicht beim Training?', 'Ich hatte so viel zu tun, dass ich es vergessen habe.', 'Ich war beim Training.', 'Give a reason.', 'Grund nennen.'],
    ['freizeit', 'Erzähl mal, wie war die Reise?', 'Toll! Nachdem wir angekommen waren, haben wir sofort die Altstadt besichtigt.', 'Die Reise ist eine Reise.', 'Tell about the trip.', 'Von der Reise erzählen.'],
    ['beruf', 'Könnten Sie mir bitte bis Freitag den Bericht schicken?', 'Selbstverständlich, ich schicke ihn Ihnen bis Donnerstag.', 'Ja, ich könnte.', 'Agree politely and concretely.', 'Höflich und konkret zusagen.'],
  ];
  B11.SENTENCES = `
Nachdem ich gefrühstückt hatte, fuhr ich zur Arbeit.|After I had had breakfast, I drove to work.|alltag
Obwohl es regnete, gingen wir spazieren.|Although it was raining, we went for a walk.|freizeit
Ich lerne Deutsch, um in Deutschland zu studieren.|I learn German in order to study in Germany.|schule
Wegen des Streiks fahren heute keine Züge.|Because of the strike there are no trains today.|reisen
Das ist die Stadt, in der ich geboren bin.|That is the city where I was born.|person
Ich spreche langsam, damit alle mich verstehen.|I speak slowly so that everyone understands me.|alltag
Während ich koche, hört mein Mann Radio.|While I cook, my husband listens to the radio.|alltag
Der Kollege, dem ich helfe, ist neu.|The colleague I am helping is new.|beruf
`.trim().split('\n').map((l) => { const [de, en, topic] = l.split('|'); return { de, en, topic }; });
  B11.FORMS = [];
  B11.MESSAGES = [
    { id: 'b11s1-01', part: 1, words: '80', topic: 'freizeit',
      situation: T('Your friend Jana invited you to her birthday party, but you were ill and could not come. Write her an email.', 'Ihre Freundin Jana hat Sie zu ihrer Geburtstagsfeier eingeladen, aber Sie waren krank und konnten nicht kommen. Schreiben Sie ihr eine E-Mail.'),
      points: [P('Entschuldigen Sie sich und sagen Sie, warum Sie nicht kommen konnten.', 'Apologise and explain why you couldn\'t come', 'entschuldig|tut mir leid|krank|fieber|konnte'), P('Fragen Sie, wie die Feier war.', 'Ask how the party was', 'wie war|feier|party|gefeiert'), P('Machen Sie einen Vorschlag für ein Treffen.', 'Suggest a meeting', 'treffen|wie wäre|vorschlag|lust|lade|einladen')],
      model: 'Liebe Jana,\nes tut mir wirklich leid, dass ich am Samstag nicht zu deiner Feier kommen konnte. Ich hatte hohes Fieber und musste im Bett bleiben. Wie war die Feier? Habt ihr lange getanzt? Ich würde dich gern nachträglich zum Essen einladen. Wie wäre es mit nächstem Freitag? Ich kenne ein neues italienisches Restaurant in der Stadt.\nLiebe Grüße\nMaria' },
    { id: 'b11s2-01', part: 2, words: '80', topic: 'medien',
      situation: T('In an online forum people discuss: "Should children have their own smartphone?" Write your opinion.', 'In einem Online-Forum wird diskutiert: „Sollten Kinder ein eigenes Smartphone haben?“ Schreiben Sie Ihre Meinung.'),
      points: [P('Ihre Meinung', 'Your opinion', 'finde|meine|meiner meinung|glaube|denke'), P('Gründe (Vorteile / Nachteile)', 'Reasons (pros / cons)', 'weil|denn|vorteil|nachteil|einerseits|andererseits|deshalb'), P('Beispiel aus Ihrer Erfahrung', 'An example from your experience', 'mein sohn|meine tochter|bei uns|ich habe|erfahrung|zum beispiel')],
      model: 'Meiner Meinung nach sollten Kinder erst ab zwölf Jahren ein eigenes Smartphone haben. Einerseits ist es praktisch, weil man die Kinder immer erreichen kann. Andererseits verbringen viele Kinder zu viel Zeit am Bildschirm und bewegen sich zu wenig. Bei uns hat meine Tochter mit zehn ein einfaches Handy ohne Internet bekommen. Damit kann sie uns anrufen, aber sie spielt nicht stundenlang. Ich finde, das ist ein guter Kompromiss.' },
    { id: 'b11s3-01', part: 3, words: '40', topic: 'beruf',
      situation: T('You have a meeting with your boss, Frau Hoffmann, next Monday, but you cannot come. Write a polite email.', 'Sie haben am Montag einen Termin mit Ihrer Chefin, Frau Hoffmann, aber Sie können nicht kommen. Schreiben Sie eine höfliche E-Mail.'),
      points: [P('Entschuldigen Sie sich höflich.', 'Apologise politely', 'leider|entschuldig|tut mir leid'), P('Nennen Sie den Grund.', 'Give the reason', 'weil|denn|arzt|termin|krank|kind'), P('Schlagen Sie einen neuen Termin vor.', 'Suggest a new time', 'neuen termin|dienstag|mittwoch|donnerstag|freitag|uhr|passen|würde')],
      model: 'Sehr geehrte Frau Hoffmann,\nleider kann ich am Montag nicht zu unserem Termin kommen, weil ich einen Arzttermin habe, den ich nicht verschieben kann. Würde Ihnen Dienstag um 10 Uhr passen?\nMit freundlichen Grüßen\nAnna Kovač' },
  ];
  B11.PLAN = [
    ['beruf', T('A colleague is leaving after 20 years. Plan a farewell party together: when, where, food, present.', 'Eine Kollegin geht nach 20 Jahren in Rente. Planen Sie zusammen eine Abschiedsfeier: wann, wo, Essen, Geschenk.'),
      'Wann wollen wir feiern? – Am besten an ihrem letzten Arbeitstag, also am Freitag. – Gute Idee. Und wo? Im Büro ist es zu eng. – Wir könnten den Raum im Restaurant gegenüber reservieren. – Einverstanden. Was schenken wir ihr? – Sie reist gern. Wie wäre es mit einem Gutschein für eine Städtereise? – Super, dann sammle ich das Geld ein.'],
  ];
  B11.PRAES = [
    ['medien', 'Brauchen Kinder ein Smartphone?', 'Ich möchte über das Thema „Brauchen Kinder ein Smartphone?“ sprechen. Ich habe selbst zwei Kinder: Mein Sohn hat mit elf ein Handy bekommen. In meinem Heimatland haben viele Kinder schon mit acht Jahren ein Smartphone. Ein Vorteil ist, dass man die Kinder immer erreichen kann. Ein Nachteil ist, dass sie oft zu viel Zeit damit verbringen. Meiner Meinung nach sollten Eltern klare Regeln machen. Vielen Dank fürs Zuhören! Haben Sie Fragen?'],
    ['beruf', 'Homeoffice – Vor- und Nachteile', 'Mein Thema ist das Arbeiten im Homeoffice. Ich selbst arbeite zwei Tage pro Woche zu Hause. In meinem Heimatland ist Homeoffice noch nicht so verbreitet. Ein großer Vorteil ist, dass man keine Zeit im Verkehr verliert. Ein Nachteil ist, dass man weniger Kontakt mit den Kollegen hat. Ich finde eine Mischung aus Büro und Homeoffice am besten. Danke für Ihre Aufmerksamkeit.'],
  ];
  B11.REACT = [
    ['freizeit', 'Ihre Partnerin hat über das Thema „Urlaub zu Hause oder im Ausland?“ gesprochen.', 'Vielen Dank für deine interessante Präsentation. Besonders gut fand ich dein Beispiel aus deinem letzten Urlaub. Ich habe eine Frage: Was ist für dich der wichtigste Vorteil von einem Urlaub zu Hause?'],
  ];

  // =================================================================
  // ============================ B1.2 ===============================
  // =================================================================
  const B12 = {};
  B12.HOEREN = [
    { id: 'b12h1-01', part: 1, topic: 'umwelt', type: 'tf', audio: [['A', 'Ab dem ersten März werden in unserer Stadt neue Biotonnen verteilt. Die alten Tonnen werden in der ersten Aprilwoche abgeholt. Bitte stellen Sie sie an diesem Tag an die Straße.']],
      q: 'Die alten Tonnen werden im März abgeholt.', answer: false, ex: T('Passive: "werden in der ersten Aprilwoche abgeholt" – in April.', 'Im April.') },
    { id: 'b12h1-02', part: 1, topic: 'konsum', type: 'tf', audio: [['A', 'Guten Tag, hier ist der Kundenservice von Stromplus. Ihr Vertrag wurde wie gewünscht zum dreißigsten Juni gekündigt. Die letzte Rechnung bekommen Sie per Post.']],
      q: 'Der Vertrag des Kunden wurde gekündigt.', answer: true, ex: T('Passive past: "wurde … gekündigt" = was cancelled.', '„wurde gekündigt“.') },
    { id: 'b12h1-03', part: 1, topic: 'gesellschaft', type: 'tf', audio: [['A', 'Hallo Herr Schmidt, hier ist Frau Lange vom Elternbeirat. Wenn ich gewusst hätte, dass Sie nächste Woche im Urlaub sind, hätte ich das Treffen verschoben. Könnten Sie mir Ihre Ideen per E-Mail schicken?']],
      q: 'Das Treffen wird verschoben.', answer: false, ex: T('Konjunktiv II past: "hätte ich … verschoben" = I would have postponed (but didn\'t).', 'Sie hätte verschoben – hat es aber nicht.') },
    { id: 'b12h1-04', part: 1, topic: 'reisen', type: 'tf', audio: [['A', 'Liebe Gäste, sowohl das Frühstück als auch das Abendessen finden heute im Wintergarten statt, weil das Restaurant renoviert werden muss.']],
      q: 'Heute gibt es nur das Frühstück im Wintergarten.', answer: false, ex: T('"sowohl … als auch" = both breakfast and dinner.', 'Sowohl Frühstück als auch Abendessen.') },
    { id: 'b12h1-05', part: 1, topic: 'beruf', type: 'tf', audio: [['A', 'Hallo Kerstin, ich lasse mein Auto heute in der Werkstatt reparieren. Kannst du mich morgen früh zur Arbeit mitnehmen? Ich wäre um halb acht fertig.']],
      q: 'Der Anrufer repariert sein Auto selbst.', answer: false, ex: T('"ich lasse mein Auto reparieren" = I\'m having my car repaired (by someone else).', 'lassen = jemand anderes macht es.') },
    { id: 'b12h1-06', part: 1, topic: 'freizeit', type: 'tf', audio: [['A', 'Je früher Sie buchen, desto günstiger wird Ihre Reise! Bis Ende Januar bekommen Sie zwanzig Prozent Frühbucherrabatt.']],
      q: 'Wer früh bucht, bezahlt weniger.', answer: true, ex: T('"je früher … desto günstiger" = the earlier, the cheaper.', 'je früher, desto günstiger.') },
  ];
  B12.HOEREN.push(...hGrpMC('b12h2-a', 2, 'umwelt', [['A', 'Guten Tag und willkommen im Recyclingzentrum! Ich zeige Ihnen heute, was mit Ihrem Müll passiert. Zuerst wird der Müll hier in der großen Halle sortiert. Das meiste wird inzwischen von Maschinen gemacht, aber zwölf Mitarbeiter kontrollieren alles. Danach wird Papier gepresst und an Papierfabriken verkauft. Aus alten Plastikflaschen werden zum Beispiel neue Flaschen oder Kleidung hergestellt. Am Ende der Führung bekommen alle Besucher eine Stofftasche als Geschenk. Bitte tragen Sie während der Führung immer die gelben Westen.']], [
    ['Wer sortiert den Müll heute meistens?', ['Maschinen', 'Zwölf Mitarbeiter', 'Die Besucher'], 'Passive: "wird von Maschinen gemacht".', 'Maschinen.'],
    ['Was passiert mit dem Papier?', ['Es wird an Papierfabriken verkauft.', 'Es wird verbrannt.', 'Es wird zu Kleidung.'], '"an Papierfabriken verkauft".', 'An Papierfabriken verkauft.'],
    ['Was wird aus alten Plastikflaschen hergestellt?', ['Neue Flaschen oder Kleidung', 'Papier', 'Taschen aus Stoff'], '"neue Flaschen oder Kleidung".', 'Flaschen oder Kleidung.'],
    ['Was müssen die Besucher tragen?', ['Gelbe Westen', 'Handschuhe', 'Eine Stofftasche'], '"die gelben Westen".', 'Gelbe Westen.'],
  ]));
  B12.HOEREN.push(...hGrpTF('b12h3-a', 3, 'konsum', [['A', 'Du, ich habe mir endlich ein neues Handy gekauft.'], ['B', 'Online oder im Geschäft?'], ['A', 'Im Geschäft. Ich wollte mich beraten lassen. Online wäre es zwar etwas billiger gewesen, aber der Verkäufer hat mir alles erklärt und die Daten von meinem alten Handy übertragen.'], ['B', 'Und was machst du mit dem alten Handy?'], ['A', 'Weder verkaufen noch wegwerfen. Ich gebe es meiner Nichte. Sie fängt nächste Woche ihre Ausbildung an und braucht eins.'], ['B', 'Gute Idee. Je länger man ein Handy benutzt, desto besser für die Umwelt.']], [
    ['Die Person hat das Handy online gekauft.', false, 'In the shop ("Im Geschäft").', 'Im Geschäft.'],
    ['Online wäre das Handy günstiger gewesen.', true, '"Online wäre es zwar etwas billiger gewesen".', 'Online billiger.'],
    ['Der Verkäufer hat die Daten übertragen.', true, '"die Daten … übertragen".', 'Ja, die Daten übertragen.'],
    ['Die Person verkauft das alte Handy.', false, '"Weder verkaufen noch wegwerfen" – she gives it to her niece.', 'Weder verkaufen noch wegwerfen.'],
    ['Die Nichte beginnt bald eine Ausbildung.', true, '"fängt nächste Woche ihre Ausbildung an".', 'Nächste Woche.'],
  ]));
  B12.HOEREN.push(...hGrpMC('b12h4-a', 4, 'umwelt', [['A', 'Unser Thema heute: Sollten Autos aus der Innenstadt verbannt werden? Ich begrüße Frau Krause vom Umweltverein und Herrn Lehmann, Besitzer eines Modegeschäfts.'], ['B', 'Ich bin klar dafür. Die Luft wäre sauberer und die Kinder könnten sicherer zur Schule gehen. In anderen Städten hat man gute Erfahrungen gemacht.'], ['C', 'Das klingt schön, aber viele meiner Kunden kommen mit dem Auto. Wenn sie nicht mehr parken können, kaufen sie im Internet ein.'], ['B', 'Dann müssen Busse und Bahnen besser und billiger werden.'], ['A', 'Herr Lehmann, gäbe es für Sie einen Kompromiss?'], ['C', 'Ja, man könnte zum Beispiel am Stadtrand große Parkplätze bauen und von dort kostenlose Busse anbieten.']], [
    ['Wer glaubt, dass die Luft besser würde?', ['Frau Krause', 'Herr Lehmann', 'Der Moderator'], '"Die Luft wäre sauberer" – Frau Krause.', 'Frau Krause.'],
    ['Wer hat Angst, Kunden zu verlieren?', ['Herr Lehmann', 'Frau Krause', 'Der Moderator'], 'His customers might shop online.', 'Herr Lehmann.'],
    ['Wer fordert einen besseren Nahverkehr?', ['Frau Krause', 'Herr Lehmann', 'Der Moderator'], '"Busse und Bahnen besser und billiger".', 'Frau Krause.'],
    ['Wer schlägt Parkplätze am Stadtrand vor?', ['Herr Lehmann', 'Frau Krause', 'Der Moderator'], 'His compromise.', 'Herr Lehmann.'],
  ]));

  B12.LESEN = [].concat(
    grpTF('b12l1-a', 1, 'gesellschaft', 'Blog', 'Mein Ehrenamt im Sprachcafé\nVor zwei Jahren hätte ich nie gedacht, dass ich einmal Deutsch unterrichten würde. Damals war ich selbst neu in Deutschland und verstand fast nichts. Heute leite ich jeden Mittwoch ein Sprachcafé in der Stadtbibliothek. Die Teilnehmer kommen nicht nur aus Syrien und der Ukraine, sondern auch aus Brasilien und Vietnam. Wir sprechen über Alltagsthemen, je nachdem, was die Leute gerade brauchen: Arzttermine, Briefe von Ämtern oder Elternabende. Ich werde dafür nicht bezahlt, aber ich bekomme viel zurück: Freundschaften, Dankbarkeit und das Gefühl, dass ich gebraucht werde. Wenn ich früher so ein Angebot gehabt hätte, hätte ich schneller Deutsch gelernt.', [
      ['Die Autorin hat schon immer Deutsch unterrichtet.', false, '"Vor zwei Jahren hätte ich nie gedacht …" – it\'s new for her.', 'Das ist neu für sie.'],
      ['Das Sprachcafé findet jede Woche statt.', true, '"jeden Mittwoch".', 'Jeden Mittwoch.'],
      ['Alle Teilnehmer kommen aus Europa.', false, '"nicht nur aus Syrien und der Ukraine, sondern auch aus Brasilien und Vietnam".', 'Aus vielen Ländern.'],
      ['Die Themen hängen von den Bedürfnissen der Teilnehmer ab.', true, '"je nachdem, was die Leute gerade brauchen".', 'Je nachdem, was sie brauchen.'],
      ['Die Autorin bekommt Geld für ihre Arbeit.', false, '"Ich werde dafür nicht bezahlt".', 'Nicht bezahlt.'],
      ['Sie hatte selbst früher ein Sprachcafé besucht.', false, '"Wenn ich früher so ein Angebot gehabt hätte" – she didn\'t have one.', 'Sie hatte kein solches Angebot.'],
    ]),
    grpMC('b12l2-a', 2, 'umwelt', 'Zeitungsartikel', 'Reparieren statt wegwerfen\nIn immer mehr Städten gibt es sogenannte Repair-Cafés. Dort treffen sich Menschen, um kaputte Dinge gemeinsam zu reparieren, statt sie wegzuwerfen. Ehrenamtliche Helfer mit technischem Wissen zeigen, wie man Toaster, Fahrräder oder Kleidung wieder in Ordnung bringt. Die Reparatur ist kostenlos, nur Ersatzteile müssen bezahlt werden. „Je mehr Menschen mitmachen, desto weniger Müll entsteht“, sagt Organisatorin Petra Lindner. Etwa 70 Prozent der mitgebrachten Gegenstände konnten im letzten Jahr repariert werden. Viele Besucher kommen aber nicht nur wegen der Reparatur, sondern auch, weil sie Leute kennenlernen wollen.', [
      ['Was macht man in einem Repair-Café?', ['Man repariert kaputte Dinge zusammen.', 'Man kauft neue Geräte.', 'Man verkauft alte Sachen.'], '"um kaputte Dinge gemeinsam zu reparieren".', 'Gemeinsam reparieren.'],
      ['Was muss man bezahlen?', ['Nur die Ersatzteile', 'Die Reparatur', 'Den Eintritt'], '"nur Ersatzteile müssen bezahlt werden".', 'Nur Ersatzteile.'],
      ['Warum kommen manche Besucher außerdem?', ['Sie möchten Leute kennenlernen.', 'Sie bekommen Geld.', 'Sie lernen einen Beruf.'], '"weil sie Leute kennenlernen wollen".', 'Leute kennenlernen.'],
    ]),
    [
      { id: 'b12l3-01', part: 3, topic: 'konsum', type: 'ad', q: 'Herr Petrov möchte seinen teuren Handyvertrag kündigen und einen günstigeren finden.', options: ['Verbraucherzentrale – kostenlose Beratung zu Verträgen und Tarifen', 'Handyladen MobilPlus – neue Smartphones ab 0 €*'], answer: 0, ex: T('The consumer advice centre helps compare contracts.', 'Verbraucherzentrale berät zu Verträgen.') },
      { id: 'b12l3-02', part: 3, topic: 'umwelt', type: 'ad', q: 'Frau Silva möchte ihren kaputten Toaster nicht wegwerfen.', options: ['Repair-Café – jeden ersten Samstag im Monat, Reparatur kostenlos', 'Elektromarkt – Toaster jetzt 30 % billiger'], answer: 0, ex: T('Repair instead of throwing away.', 'Reparieren statt wegwerfen.') },
      { id: 'b12l3-03', part: 3, topic: 'gesellschaft', type: 'ad', q: 'Familie Weber möchte sich über die Wahl in ihrer Stadt informieren.', options: ['Infoabend im Rathaus: Die Kandidaten stellen sich vor – Eintritt frei', 'Stadtfest am Rathaus – Musik und Essen'], answer: 0, ex: T('An information evening with the candidates.', 'Kandidaten stellen sich vor.') },
      { id: 'b12l3-04', part: 3, topic: 'beruf', type: 'ad', q: 'Ali möchte seinen Lebenslauf von einem Profi prüfen lassen.', options: ['Bewerbungsberatung der Arbeitsagentur – Termine nach Vereinbarung', 'Jobmesse – über 100 Firmen stellen sich vor'], answer: 0, ex: T('"prüfen lassen" = have it checked → application advice.', 'Bewerbungsberatung.') },
      { id: 'b12l3-05', part: 3, topic: 'gesundheit', type: 'ad', q: 'Frau Ahmadi möchte weniger Stress haben und besser schlafen.', options: ['Kurs „Entspannt durch den Alltag“ – Atemübungen und Meditation', 'Marathon-Training für Fortgeschrittene'], answer: 0, ex: T('Relaxation course against stress.', 'Entspannung gegen Stress.') },
      { id: 'b12l3-06', part: 3, topic: 'freizeit', type: 'ad', q: 'Jonas möchte am Wochenende mit anderen Leuten wandern, kennt aber niemanden.', options: ['Wandergruppe „Unterwegs“ – jeden Sonntag, neue Mitglieder willkommen', 'Wanderschuhe im Angebot – nur diese Woche'], answer: 0, ex: T('A hiking group welcomes new members.', 'Eine Wandergruppe.') },
    ],
    grpTF('b12l4-a', 4, 'umwelt', 'Forum: Sollte die Innenstadt autofrei werden?', 'Sabine, 44: „Unbedingt! Je weniger Autos, desto besser die Luft. Ich fahre sowieso nur mit dem Rad.“\nKlaus, 67: „Für ältere Menschen wie mich ist das ein Problem. Ich kann weder weit laufen noch Fahrrad fahren.“\nMehmet, 32: „Ich bin dafür, aber nur, wenn die Busse öfter fahren und billiger werden.“\nJulia, 25: „Als Verkäuferin habe ich Angst, dass die Kunden wegbleiben. Deshalb bin ich eher dagegen.“', [
      ['Sabine ist für eine autofreie Innenstadt.', true, '"Unbedingt!" = absolutely.', 'Sabine ist dafür.'],
      ['Klaus kann gut Fahrrad fahren.', false, '"weder weit laufen noch Fahrrad fahren".', 'Er kann weder laufen noch Rad fahren.'],
      ['Mehmet ist unter einer Bedingung dafür.', true, '"aber nur, wenn die Busse öfter fahren".', 'Nur mit besseren Bussen.'],
      ['Julia ist eher für die Idee.', false, '"Deshalb bin ich eher dagegen."', 'Eher dagegen.'],
    ]),
    grpMC('b12l5-a', 5, 'freizeit', 'Regeln im Schwimmbad', 'Badeordnung – Hallenbad Mitte\n1. Kinder unter 10 Jahren dürfen das Bad nur in Begleitung eines Erwachsenen besuchen.\n2. Vor dem Schwimmen muss geduscht werden.\n3. Das Springen vom Beckenrand ist nur im Sprungbecken erlaubt.\n4. Glasflaschen dürfen nicht mitgebracht werden.\n5. Wer die Regeln nicht beachtet, kann aus dem Bad verwiesen werden.', [
      ['Wer darf nur mit einem Erwachsenen kommen?', ['Kinder unter 10 Jahren', 'Alle Jugendlichen', 'Kinder unter 14 Jahren'], 'Rule 1.', 'Kinder unter 10.'],
      ['Was muss man vor dem Schwimmen machen?', ['Duschen', 'Eine Prüfung machen', 'Sich anmelden'], 'Passive with modal: "muss geduscht werden".', 'Duschen.'],
      ['Was darf man nicht mitbringen?', ['Glasflaschen', 'Handtücher', 'Wasser in Plastikflaschen'], '"Glasflaschen dürfen nicht mitgebracht werden".', 'Glasflaschen.'],
    ]),
  );

  B12.GRAMMAR = [
    ['g_passiv2', 'Das Haus ___ 1950 gebaut.', ['wurde', 'wird', 'würde'], 'Passive past: wurde + participle.', 'Passiv Präteritum: wurde'],
    ['g_passiv2', 'Die Fenster ___ letzte Woche repariert.', ['wurden', 'wurde', 'werden'], 'Plural past: wurden.', 'Plural: wurden'],
    ['g_passiv2', 'Der Brief ist gestern verschickt ___.', ['worden', 'geworden', 'werden'], 'Passive Perfekt: ist + participle + worden (not geworden).', 'Passiv Perfekt: ist … worden'],
    ['g_passiv2', 'Die Rechnung muss bis Freitag bezahlt ___.', ['werden', 'worden', 'wird'], 'Passive with modal verb: participle + werden.', 'Modalverb + Partizip + werden'],
    ['g_konjunktiv2', 'Wenn ich Zeit gehabt ___, wäre ich gekommen.', ['hätte', 'hatte', 'wäre'], 'Konjunktiv II past: hätte/wäre + participle.', 'hätte + Partizip'],
    ['g_konjunktiv2', 'Wenn der Bus pünktlich gewesen wäre, ___ ich nicht zu spät gekommen.', ['wäre', 'hätte', 'war'], 'kommen → sein → wäre gekommen.', 'wäre gekommen'],
    ['g_konjunktiv2', 'Ich ___ das Kleid gekauft, aber es war zu teuer.', ['hätte', 'wäre', 'habe'], 'Unreal past wish: hätte gekauft.', 'hätte gekauft'],
    ['g_doppelkonj', 'Ich spreche ___ Englisch als auch Spanisch.', ['sowohl', 'weder', 'entweder'], 'sowohl … als auch = both … and.', 'sowohl … als auch'],
    ['g_doppelkonj', 'Er trinkt weder Kaffee ___ Tee.', ['noch', 'oder', 'als auch'], 'weder … noch = neither … nor.', 'weder … noch'],
    ['g_doppelkonj', 'Wir fahren entweder mit dem Zug ___ mit dem Auto.', ['oder', 'noch', 'als auch'], 'entweder … oder = either … or.', 'entweder … oder'],
    ['g_doppelkonj', 'Sie ist nicht nur klug, ___ auch sehr nett.', ['sondern', 'aber', 'oder'], 'nicht nur … sondern auch = not only … but also.', 'nicht nur … sondern auch'],
    ['g_doppelkonj', 'Je mehr ich übe, ___ besser spreche ich.', ['desto', 'als', 'so'], 'je … desto = the more … the better.', 'je … desto'],
    ['g_doppelkonj', 'Die Wohnung ist zwar klein, ___ sehr gemütlich.', ['aber', 'sondern', 'oder'], 'zwar … aber = admittedly … but.', 'zwar … aber'],
    ['g_lassen', 'Ich ___ mein Auto in der Werkstatt reparieren.', ['lasse', 'lässt', 'lassen'], 'lassen = have something done by someone else. ich lasse.', 'ich lasse'],
    ['g_lassen', 'Er ___ sich die Haare schneiden.', ['lässt', 'lasst', 'lasse'], 'lassen: er lässt (a → ä).', 'er lässt'],
    ['g_infinitiv', 'Er ging aus dem Haus, ___ sich zu verabschieden.', ['ohne', 'um', 'statt'], 'ohne … zu = without doing.', 'ohne … zu'],
    ['g_infinitiv', '___ zu lernen, spielt er Computer.', ['Statt', 'Ohne', 'Um'], 'statt … zu = instead of doing.', 'statt … zu'],
    ['g_nebensatz_b1', 'Man lernt eine Sprache am besten, ___ man viel spricht.', ['indem', 'damit', 'obwohl'], 'indem = by (doing).', 'indem = wie? Mittel'],
    ['g_nebensatz_b1', 'Es regnete so stark, ___ wir zu Hause blieben.', ['dass', 'damit', 'obwohl'], 'so … dass = so … that (consequence).', 'so … dass = Folge'],
    ['g_nebensatz_b1', '___ es morgen regnet, fällt das Fest aus.', ['Falls', 'Obwohl', 'Damit'], 'falls = in case / if.', 'falls = Bedingung'],
    ['g_partizip', 'Das ___ Kind schläft endlich.', ['weinende', 'geweinte', 'weinen'], 'Partizip I (-end) = action happening now: das weinende Kind.', 'Partizip I: weinend'],
    ['g_partizip', 'Wir haben die ___ Wohnung gemietet.', ['renovierte', 'renovierende', 'renoviert'], 'Partizip II as adjective (passive/finished): die renovierte Wohnung.', 'Partizip II: renoviert'],
  ];
  B12.GAPS = [
    ['g_passiv2', 'Der Vertrag ___ gestern unterschrieben. (werden, Präteritum)', 'Passiv Präteritum', ['wurde'], 'wurde + participle.', 'wurde'],
    ['g_passiv2', 'Die Kinder sind schon abgeholt ___.', 'Passiv Perfekt', ['worden'], 'Perfekt passive: ist … worden.', 'worden'],
    ['g_konjunktiv2', 'Wenn ich das gewusst ___, hätte ich dir geholfen.', 'Konjunktiv II Vergangenheit', ['hätte'], 'hätte + gewusst.', 'hätte'],
    ['g_doppelkonj', 'Ich habe ___ Zeit noch Geld für einen Urlaub.', 'zweiteilige Konnektoren', ['weder'], 'weder … noch.', 'weder'],
    ['g_doppelkonj', 'Je länger ich in Deutschland lebe, ___ besser verstehe ich die Kultur.', 'je … desto', ['desto'], 'je … desto.', 'desto'],
    ['g_lassen', 'Wir ___ unsere Küche renovieren. (lassen)', 'lassen', ['lassen'], 'wir lassen.', 'lassen'],
    ['g_infinitiv', 'Sie ist gegangen, ohne ein Wort ___ ___. (sagen)', 'ohne … zu (zwei Wörter)', ['zu sagen'], 'ohne … zu + infinitive.', 'zu sagen'],
    ['g_nebensatz_b1', 'Ich halte mich fit, ___ ich jeden Tag zu Fuß zur Arbeit gehe.', 'indem / damit / sodass', ['indem'], 'How? → indem.', 'indem'],
    ['g_partizip', 'Vorsicht, ___ Wasser! (kochen, Partizip I)', 'Partizip als Adjektiv', ['kochendes'], 'kochend + neuter ending -es.', 'kochendes'],
  ];
  B12.PAIRS = [
    ['konsum', 'Ich möchte mich über die Lieferung beschweren.', 'Das tut mir leid. Was genau ist denn passiert?', 'Gern geschehen, auf Wiederhören.', 'React to a complaint and ask for details.', 'Auf Beschwerde eingehen.'],
    ['gesellschaft', 'Was würdest du tun, wenn du Bürgermeisterin wärst?', 'Ich würde mehr Radwege bauen lassen.', 'Ich bin keine Bürgermeisterin.', 'Hypothetical → würde.', 'Irreal → würde.'],
    ['umwelt', 'Findest du, dass man auf Inlandsflüge verzichten sollte?', 'Ja, weil der Zug oft genauso schnell und viel umweltfreundlicher ist.', 'Ja, ich fliege.', 'Opinion + reason.', 'Meinung + Grund.'],
    ['beruf', 'Wie haben Sie von der Stelle erfahren?', 'Die Anzeige wurde mir von einer Bekannten geschickt.', 'Ich habe die Stelle erfahren.', 'Answer how you found out.', 'Wie erfahren?'],
    ['freizeit', 'Hättest du Lust, am Wochenende mitzukommen?', 'Ich wäre gern dabei, aber ich muss leider arbeiten.', 'Ich hätte Lust gehabt.', 'Polite refusal with a reason.', 'Höflich absagen.'],
    ['gesundheit', 'Was hätten Sie anders gemacht?', 'Ich wäre früher zum Arzt gegangen.', 'Ich gehe zum Arzt.', 'Konjunktiv II past.', 'Konjunktiv II Vergangenheit.'],
  ];
  B12.SENTENCES = `
Das Haus wurde vor hundert Jahren gebaut.|The house was built a hundred years ago.|wohnen
Wenn ich mehr Zeit gehabt hätte, hätte ich dich besucht.|If I had had more time, I would have visited you.|freizeit
Ich spreche sowohl Arabisch als auch Französisch.|I speak both Arabic and French.|person
Je öfter ich übe, desto sicherer werde ich.|The more often I practise, the more confident I become.|schule
Ich lasse meine Wohnung renovieren.|I am having my flat renovated.|wohnen
Er ging, ohne sich zu verabschieden.|He left without saying goodbye.|alltag
Die Rechnung muss bis Freitag bezahlt werden.|The bill must be paid by Friday.|konsum
Man lernt am besten, indem man viel spricht.|You learn best by speaking a lot.|schule
`.trim().split('\n').map((l) => { const [de, en, topic] = l.split('|'); return { de, en, topic }; });
  B12.FORMS = [];
  B12.MESSAGES = [
    { id: 'b12s1-01', part: 1, words: '80', topic: 'reisen',
      situation: T('You recently moved to a new city. Write an email to your friend Paul.', 'Sie sind vor Kurzem in eine neue Stadt gezogen. Schreiben Sie Ihrem Freund Paul eine E-Mail.'),
      points: [P('Beschreiben Sie Ihre neue Wohnung und die Stadt.', 'Describe your new flat and the city', 'wohnung|zimmer|stadt|groß|schön|hell'), P('Was war beim Umzug schwierig?', 'What was difficult about the move', 'umzug|schwierig|schwer|problem|kartons'), P('Laden Sie Paul ein.', 'Invite Paul', 'besuch|komm|einlad|wochenende|lust|zeit')],
      model: 'Lieber Paul,\nseit zwei Wochen wohne ich jetzt in Freiburg. Meine Wohnung ist zwar klein, aber sehr hell und hat einen Balkon mit Blick auf die Berge. Die Stadt gefällt mir sehr, weil sie so grün ist. Der Umzug war allerdings anstrengend: Der Aufzug war kaputt und wir mussten alle Kartons in den vierten Stock tragen. Hättest du Lust, mich bald zu besuchen? Am ersten Dezemberwochenende hätte ich Zeit.\nViele Grüße\nNadia' },
    { id: 'b12s2-01', part: 2, words: '80', topic: 'umwelt',
      situation: T('In a forum people discuss: "Should city centres be car-free?" Write your opinion.', 'In einem Forum wird diskutiert: „Sollten Innenstädte autofrei sein?“ Schreiben Sie Ihre Meinung.'),
      points: [P('Ihre Meinung', 'Your opinion', 'finde|meine|meiner meinung|bin dafür|bin dagegen|glaube'), P('Vor- und Nachteile', 'Advantages and disadvantages', 'vorteil|nachteil|einerseits|andererseits|zwar|aber'), P('Ein Vorschlag', 'A suggestion', 'sollte|könnte|würde|vorschlag|man müsste')],
      model: 'Ich bin für autofreie Innenstädte, aber nicht sofort. Einerseits wäre die Luft sauberer und es wäre ruhiger. Andererseits haben ältere Menschen und Geschäfte Probleme, wenn niemand mehr mit dem Auto in die Stadt fahren kann. Deshalb sollte man zuerst Busse und Bahnen ausbauen und Parkplätze am Stadtrand anbieten. Je besser der Nahverkehr ist, desto weniger Menschen brauchen ein Auto. In meiner Heimatstadt hat das sehr gut funktioniert.' },
    { id: 'b12s3-01', part: 3, words: '40', topic: 'konsum',
      situation: T('Your internet has not worked for a week. Write a formal email to your provider.', 'Ihr Internet funktioniert seit einer Woche nicht. Schreiben Sie eine formelle E-Mail an Ihren Anbieter.'),
      points: [P('Beschreiben Sie das Problem.', 'Describe the problem', 'internet|funktioniert nicht|seit|woche|problem'), P('Was haben Sie schon versucht?', 'What you have already tried', 'angerufen|versucht|neu gestartet|router|niemand'), P('Was erwarten Sie?', 'What you expect', 'erwarte|bitte|techniker|schnell|lösung|geld|rabatt')],
      model: 'Sehr geehrte Damen und Herren,\nseit einer Woche funktioniert mein Internet nicht. Ich habe den Router mehrmals neu gestartet und dreimal angerufen, aber niemand konnte mir helfen. Ich erwarte, dass schnell ein Techniker geschickt wird.\nMit freundlichen Grüßen\nIgor Smirnov' },
  ];
  B12.PLAN = [
    ['umwelt', T('Your German class wants to do something for the environment. Plan a project together: what, when, who does what.', 'Ihr Deutschkurs möchte etwas für die Umwelt tun. Planen Sie zusammen ein Projekt: was, wann, wer macht was.'),
      'Was könnten wir machen? – Wie wäre es, wenn wir den Park sauber machen? – Gute Idee, aber vielleicht könnten wir auch einen Kleidertausch organisieren. – Warum nicht beides? Zuerst den Park am Samstag, dann den Kleidertausch im nächsten Monat. – Einverstanden. Ich frage bei der Stadt nach Müllsäcken und Handschuhen. – Und ich schreibe eine Einladung für die anderen Kurse.'],
  ];
  B12.PRAES = [
    ['umwelt', 'Plastik vermeiden – aber wie?', 'Mein Thema heute ist „Plastik vermeiden“. Ich selbst versuche seit einem Jahr, weniger Plastik zu kaufen: Ich nehme immer eine Stofftasche mit. In meinem Heimatland wird leider noch viel Plastik verwendet, und Müll wird oft nicht getrennt. Ein Vorteil von weniger Plastik ist natürlich der Umweltschutz. Ein Nachteil ist, dass unverpackte Produkte manchmal teurer sind. Meiner Meinung nach sollte der Staat Plastik teurer machen. Vielen Dank fürs Zuhören.'],
    ['gesellschaft', 'Ehrenamt – lohnt sich das?', 'Ich möchte über das Ehrenamt sprechen. Ich helfe seit zwei Jahren einmal pro Woche bei der Tafel. In meinem Heimatland gibt es kaum organisierte ehrenamtliche Arbeit, man hilft eher in der Familie. Ein großer Vorteil ist, dass man neue Menschen kennenlernt und etwas Sinnvolles tut. Ein Nachteil ist, dass man dafür Freizeit braucht. Ich finde, jeder sollte sich ein bisschen engagieren. Danke für Ihre Aufmerksamkeit.'],
  ];
  B12.REACT = [
    ['umwelt', 'Ihr Partner hat über das Thema „Plastik vermeiden“ gesprochen.', 'Danke für die Präsentation, das Thema ist sehr wichtig. Ich fand interessant, dass du selbst seit einem Jahr weniger Plastik kaufst. Meine Frage: Was ist für dich am schwierigsten, wenn du ohne Plastik einkaufst?'],
  ];

  A1.B11 = B11;
  A1.B12 = B12;
})();
