// B1 grammar explanations, phrases and exam guides (Goethe-Zertifikat B1, DTZ).
window.A1 = window.A1 || {};

(function () {
  const T = (en, de) => ({ en, de });
  const add = (id, level, title, rule, parts, ex, oops) => { A1.LESSONS[id] = { id, level, title, rule, parts, ex, oops: oops || [] }; A1.LESSON_ORDER.push(id); };

  add('g_plusquam', 'B1.1', T('Past perfect (Plusquamperfekt)', 'Plusquamperfekt'),
    T('hatte/war + past participle: for something that happened BEFORE another past event. Often with nachdem.', 'hatte/war + Partizip II: für etwas, das VOR einem anderen Ereignis in der Vergangenheit passiert ist. Oft mit nachdem.'),
    [{ en: 'Form it like the Perfekt, but with the past tense of haben/sein:', de: 'Wie das Perfekt, aber mit hatte/war:', table: [['', 'Perfekt', 'Plusquamperfekt'], ['haben-Verben', 'ich habe gegessen', 'ich **hatte** gegessen'], ['sein-Verben', 'ich bin gefahren', 'ich **war** gefahren'], ['er/sie', 'er hat gearbeitet', 'er **hatte** gearbeitet'], ['wir', 'wir sind angekommen', 'wir **waren** angekommen']] },
      { en: '**Order of events:** Nachdem ich gegessen **hatte** (1st), **ging** ich spazieren (2nd, Präteritum/Perfekt). With **bevor** it is the other way round: Bevor ich spazieren ging, **hatte** ich gegessen.', de: '**Zeitfolge:** Nachdem ich gegessen hatte (zuerst), ging ich spazieren (danach). Mit **bevor** umgekehrt.' }],
    [['Nachdem wir angekommen waren, haben wir gegessen.', 'After we had arrived, we ate.'], ['Als ich zum Bahnhof kam, war der Zug schon abgefahren.', 'When I got to the station the train had already left.']],
    [['Nachdem ich esse, gehe ich.', 'Nachdem ich gegessen habe, gehe ich. / Nachdem ich gegessen hatte, ging ich.', 'nachdem needs an earlier tense than the main clause.', 'Nach nachdem eine frühere Zeitform.']]);

  add('g_nebensatz_b1', 'B1.1', T('More conjunctions: obwohl, damit, nachdem, während, falls, indem …', 'Weitere Nebensätze: obwohl, damit, nachdem, während, falls, indem …'),
    T('All these conjunctions send the verb to the END of the clause, just like weil and dass.', 'Alle diese Konjunktionen schicken das Verb ans ENDE – wie weil und dass.'),
    [{ en: 'Meaning and examples:', de: 'Bedeutung und Beispiele:', table: [['Konjunktion', 'meaning', 'Beispiel'], ['obwohl', 'although', 'Ich gehe zur Arbeit, obwohl ich krank **bin**.'], ['damit', 'so that (purpose)', 'Ich spreche langsam, damit alle mich **verstehen**.'], ['um … zu', 'in order to (same subject)', 'Ich lerne, um die Prüfung **zu bestehen**.'], ['nachdem', 'after', 'Nachdem ich gegessen **hatte**, …'], ['bevor', 'before', 'Bevor ich gehe, **rufe** ich dich an.'], ['während', 'while', 'Während er kocht, …'], ['seit', 'since', 'Seit ich hier wohne, …'], ['bis', 'until', 'Warte, bis ich **komme**.'], ['falls', 'in case / if', 'Falls es regnet, …'], ['indem', 'by (doing)', 'Ich lerne, indem ich viel lese.'], ['so … dass / sodass', 'so … that', 'Es regnete so stark, dass …']] },
      { en: '**obwohl vs. trotzdem:** Obwohl es regnet, gehen wir spazieren. = Es regnet. Trotzdem gehen wir spazieren. (trotzdem = position 1, verb next)', de: '**obwohl / trotzdem:** gleiche Bedeutung, andere Satzstellung.' },
      { en: '**damit vs. um … zu:** same subject → um … zu (Ich lerne, um … zu arbeiten). Different subjects → damit (Ich erkläre es, damit **du** es verstehst).', de: '**damit / um … zu:** gleiches Subjekt → um … zu; verschiedene Subjekte → damit.' }],
    [['Obwohl ich müde war, habe ich weitergearbeitet.', 'Although I was tired I kept working.'], ['Ich spare, um ein Auto zu kaufen.', 'I\'m saving in order to buy a car.'], ['Falls du Hilfe brauchst, ruf mich an.', 'If you need help, call me.']],
    [['Ich lerne, damit ich die Prüfung zu bestehen.', 'Ich lerne, um die Prüfung zu bestehen.', 'zu only with um.', 'zu nur mit um.'], ['Obwohl es regnet, wir gehen spazieren.', 'Obwohl es regnet, gehen wir spazieren.', 'Verb right after the comma.', 'Verb nach dem Komma.']]);

  add('g_genitiv', 'B1.1', T('Genitive (des, der) and wegen, trotz, während', 'Genitiv'),
    T('Genitive shows belonging: des + noun-(e)s (masc./neut.), der (fem./plural). wegen, trotz, während, statt take the genitive.', 'Genitiv zeigt Zugehörigkeit: des + Nomen-(e)s, der. wegen, trotz, während, statt + Genitiv.'),
    [{ en: 'Articles in the genitive:', de: 'Artikel im Genitiv:', table: [['', 'masc.', 'fem.', 'neut.', 'plural'], ['bestimmt', '**des** Mann**es**', '**der** Frau', '**des** Kind**es**', '**der** Kinder'], ['unbestimmt', 'eines Mann**es**', 'einer Frau', 'eines Kind**es**', '–'], ['mein-', 'meines Bruder**s**', 'meiner Schwester', 'meines Auto**s**', 'meiner Eltern']] },
      { en: 'Short masculine/neuter nouns usually add **-es** (des Tisches, des Hauses), longer ones **-s** (des Computers). Names: Marias Auto. In speaking, people often use **von + dative**: das Auto von meinem Bruder.', de: 'Kurze Nomen meist **-es**, lange **-s**. Namen: Marias Auto. Gesprochen oft **von + Dativ**.' },
      { en: 'Prepositions: **wegen** (because of), **trotz** (despite), **während** (during), **statt** (instead of), **innerhalb/außerhalb** (inside/outside).', de: 'Präpositionen: wegen, trotz, während, statt, innerhalb, außerhalb.' }],
    [['Das ist das Auto meines Vaters.', 'That is my father\'s car.'], ['Wegen des Regens fällt das Fest aus.', 'Because of the rain the party is cancelled.'], ['Während der Arbeit telefoniere ich nicht privat.', 'During work I don\'t make private calls.']],
    [['wegen dem Regen (written)', 'wegen des Regens', 'Standard German: wegen + genitive.', 'Standard: wegen + Genitiv.']]);

  add('g_ndekl', 'B1.1', T('n-declension (der Kollege → den Kollegen)', 'n-Deklination'),
    T('Some masculine nouns add -(e)n in every case except the nominative singular: der Kollege, den/dem/des Kollegen.', 'Einige maskuline Nomen bekommen -(e)n in allen Fällen außer Nominativ Singular.'),
    [{ en: 'Which nouns? Masculine nouns ending in **-e** for people/animals (Kollege, Kunde, Junge, Löwe), ending in **-ent, -ant, -ist** (Student, Praktikant, Tourist) and some others (Mensch, Nachbar, Herr → Herrn).', de: 'Welche? Maskulin auf **-e** (Kollege, Kunde, Junge), auf **-ent, -ant, -ist** (Student, Praktikant, Tourist) und Mensch, Nachbar, Herr.',
      table: [['', 'Singular'], ['Nominativ', 'der Kollege'], ['Akkusativ', 'den Kollege**n**'], ['Dativ', 'dem Kollege**n**'], ['Genitiv', 'des Kollege**n**']] }],
    [['Ich kenne den neuen Kollegen.', 'I know the new colleague.'], ['Sehr geehrter Herr Braun, … – Ich schreibe Herrn Braun.', 'Dear Mr Braun – I\'m writing to Mr Braun.']],
    [['Ich helfe dem Kunde.', 'Ich helfe dem Kunden.', 'n-declension: -n.', 'n-Deklination: -n.']]);

  add('g_adjektiv2', 'B1.1', T('Adjectives without an article', 'Adjektive ohne Artikel'),
    T('With no article, the adjective takes the endings of der/die/das itself: frischer Kaffee, frische Milch, frisches Brot.', 'Ohne Artikel übernimmt das Adjektiv die Endungen von der/die/das: frischer Kaffee, frische Milch, frisches Brot.'),
    [{ en: 'Endings without an article (like the definite article):', de: 'Endungen ohne Artikel:', table: [['', 'masc.', 'fem.', 'neut.', 'plural'], ['Nom.', 'heiß**er** Tee', 'warm**e** Milch', 'frisch**es** Brot', 'frisch**e** Brötchen'], ['Akk.', 'heiß**en** Tee', 'warm**e** Milch', 'frisch**es** Brot', 'frisch**e** Brötchen'], ['Dat.', 'mit heiß**em** Tee', 'mit warm**er** Milch', 'mit frisch**em** Brot', 'mit frisch**en** Brötchen']] },
      { en: 'Typical in menus, ads and greetings: "Liebe Grüße", "Herzlichen Glückwunsch", "Kaffee mit warmer Milch".', de: 'Typisch in Speisekarten, Anzeigen, Grüßen: Liebe Grüße, Herzlichen Glückwunsch.' }],
    [['Ich trinke gern schwarzen Tee.', 'I like black tea.'], ['Frisches Obst ist gesund.', 'Fresh fruit is healthy.'], ['Zimmer mit großem Balkon zu vermieten.', 'Room with a large balcony to let.']],
    [['Ich trinke kalt Wasser.', 'Ich trinke kaltes Wasser.', 'The adjective needs an ending.', 'Das Adjektiv braucht eine Endung.']]);

  add('g_relativ2', 'B1.1', T('Relative clauses with prepositions, wo and was', 'Relativsätze mit Präposition, wo, was'),
    T('The preposition goes in front of the relative pronoun (mit dem, in der). For places you can use wo; after alles, nichts, etwas, das Beste use was.', 'Die Präposition steht vor dem Relativpronomen (mit dem, in der). Bei Orten auch wo; nach alles, nichts, etwas, das Beste: was.'),
    [{ en: 'The preposition decides the case:', de: 'Die Präposition bestimmt den Kasus:', table: [['Satz', 'Relativsatz'], ['Ich fahre mit dem Freund in Urlaub.', 'der Freund, **mit dem** ich in Urlaub fahre'], ['Ich wohne in der Stadt.', 'die Stadt, **in der** (= **wo**) ich wohne'], ['Ich warte auf den Brief.', 'der Brief, **auf den** ich warte'], ['Ich weiß alles.', 'alles, **was** ich weiß']] }],
    [['Das ist die Kollegin, mit der ich zusammenarbeite.', 'That is the colleague I work with.'], ['Das ist das Beste, was mir passiert ist.', 'That\'s the best thing that has happened to me.']],
    [['Das ist alles, das ich weiß.', 'Das ist alles, was ich weiß.', 'After alles → was.', 'Nach alles → was.']]);

  add('g_passiv2', 'B1.2', T('Passive in the past and with modal verbs', 'Passiv: Vergangenheit und mit Modalverben'),
    T('Präteritum: wurde + participle. Perfekt: ist + participle + worden. With a modal: muss + participle + werden.', 'Präteritum: wurde + Partizip. Perfekt: ist + Partizip + worden. Mit Modalverb: muss + Partizip + werden.'),
    [{ en: 'All passive forms you need at B1:', de: 'Alle Passivformen für B1:', table: [['Zeit', 'Beispiel'], ['Präsens', 'Das Haus **wird** gebaut.'], ['Präteritum', 'Das Haus **wurde** 1950 gebaut.'], ['Perfekt', 'Das Haus **ist** 1950 gebaut **worden**.'], ['mit Modalverb', 'Das Haus **muss** renoviert **werden**.'], ['Plural', 'Die Häuser **wurden** gebaut.']] },
      { en: 'In the passive Perfekt it is **worden** (not geworden). The person who does it: **von + dative** (von der Firma), the cause: **durch + accusative** (durch den Sturm).', de: 'Passiv Perfekt: **worden** (nicht geworden). Person: von + Dativ, Ursache: durch + Akkusativ.' }],
    [['Der Brief wurde gestern verschickt.', 'The letter was sent yesterday.'], ['Die Rechnung muss bis Freitag bezahlt werden.', 'The bill must be paid by Friday.']],
    [['Das Paket ist geliefert geworden.', 'Das Paket ist geliefert worden.', 'Passive Perfekt: worden.', 'Passiv Perfekt: worden.']]);

  add('g_konjunktiv2', 'B1.2', T('Konjunktiv II in the past (hätte gemacht)', 'Konjunktiv II der Vergangenheit'),
    T('hätte/wäre + past participle: for unreal situations in the past – things that did NOT happen.', 'hätte/wäre + Partizip II: für irreale Situationen in der Vergangenheit – was NICHT passiert ist.'),
    [{ en: 'Use hätte with haben-verbs and wäre with sein-verbs (like the Perfekt):', de: 'hätte bei haben-Verben, wäre bei sein-Verben:', table: [['Wirklichkeit', 'Irreal (Konjunktiv II Vergangenheit)'], ['Ich hatte keine Zeit.', 'Wenn ich Zeit **gehabt hätte**, **wäre** ich **gekommen**.'], ['Ich habe es nicht gewusst.', 'Wenn ich es **gewusst hätte**, **hätte** ich dir **geholfen**.'], ['Der Bus kam zu spät.', 'Wenn der Bus pünktlich **gewesen wäre**, …']] },
      { en: 'Also for regret and criticism: Ich **hätte** früher anfangen **sollen**. Du **hättest** mich anrufen **können**!', de: 'Auch für Bedauern/Kritik: Ich hätte früher anfangen sollen. Du hättest anrufen können!' }],
    [['Wenn ich das gewusst hätte, wäre ich zu Hause geblieben.', 'If I had known that, I would have stayed at home.'], ['Ich hätte gern mehr Zeit gehabt.', 'I would have liked more time.']],
    [['Wenn ich Zeit hatte, wäre ich gekommen.', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.', 'Both parts need Konjunktiv II.', 'Beide Teile im Konjunktiv II.']]);

  add('g_doppelkonj', 'B1.2', T('Two-part conjunctions (sowohl … als auch, je … desto)', 'Zweiteilige Konnektoren'),
    T('Learn them as pairs: sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber, je … desto.', 'Als Paare lernen: sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber, je … desto.'),
    [{ en: 'Meanings:', de: 'Bedeutung:', table: [['Paar', 'meaning', 'Beispiel'], ['sowohl … als auch', 'both … and', 'Ich spreche sowohl Englisch als auch Spanisch.'], ['weder … noch', 'neither … nor', 'Ich habe weder Zeit noch Geld.'], ['entweder … oder', 'either … or', 'Wir fahren entweder mit dem Zug oder mit dem Auto.'], ['nicht nur … sondern auch', 'not only … but also', 'Sie ist nicht nur klug, sondern auch nett.'], ['zwar … aber', 'admittedly … but', 'Die Wohnung ist zwar klein, aber gemütlich.'], ['je … desto', 'the more … the more', 'Je mehr ich übe, desto besser spreche ich.']] },
      { en: '**je … desto:** the je-part has the verb at the end, the desto-part has the verb right after the comparative: Je **älter** ich werde, desto **ruhiger** **bin** ich.', de: '**je … desto:** Je-Teil Verb am Ende, desto-Teil Verb direkt nach dem Komparativ.' }],
    [['Je früher du buchst, desto billiger ist die Reise.', 'The earlier you book, the cheaper the trip.']],
    [['Ich habe weder Zeit oder Geld.', 'Ich habe weder Zeit noch Geld.', 'weder goes with noch.', 'weder … noch.']]);

  add('g_lassen', 'B1.2', T('lassen (have something done)', 'lassen'),
    T('lassen + infinitive: someone else does it for you (Ich lasse mein Auto reparieren) or you allow something (Lass mich gehen!).', 'lassen + Infinitiv: jemand anderes macht es (Ich lasse mein Auto reparieren) oder erlauben (Lass mich gehen!).'),
    [{ en: 'Forms: ich lasse, du lässt, er lässt, wir lassen, ihr lasst, sie lassen. Perfekt: Ich habe mein Auto reparieren **lassen** (not gelassen).', de: 'Formen: lasse, lässt, lässt, lassen, lasst, lassen. Perfekt: … reparieren **lassen**.' }],
    [['Ich lasse mir die Haare schneiden.', 'I\'m having my hair cut.'], ['Lass mich bitte ausreden!', 'Please let me finish speaking!']],
    [['Ich habe mein Auto reparieren gelassen.', 'Ich habe mein Auto reparieren lassen.', 'With another infinitive: lassen, not gelassen.', 'Mit Infinitiv: lassen.']]);

  add('g_infinitiv', 'B1.2', T('ohne … zu, statt … zu, um … zu', 'ohne … zu, statt … zu, um … zu'),
    T('These constructions use zu + infinitive at the end and need the same subject in both parts.', 'Diese Konstruktionen haben zu + Infinitiv am Ende und dasselbe Subjekt.'),
    [{ en: 'Meanings:', de: 'Bedeutung:', table: [['Konstruktion', 'meaning', 'Beispiel'], ['um … zu', 'in order to', 'Ich lerne, um besser zu sprechen.'], ['ohne … zu', 'without doing', 'Er ging, ohne Tschüss zu sagen.'], ['statt … zu', 'instead of doing', 'Statt zu lernen, spielt er.']] }],
    [['Sie fuhr los, ohne zu tanken.', 'She drove off without filling up.']],
    [['ohne sagen', 'ohne zu sagen', 'zu is needed.', 'zu ist nötig.']]);

  add('g_partizip', 'B1.2', T('Participles as adjectives', 'Partizipien als Adjektiv'),
    T('Partizip I (infinitive + d: weinend) = happening now, active. Partizip II (gemacht) = finished or passive. Both take adjective endings.', 'Partizip I (Infinitiv + d) = gleichzeitig, aktiv. Partizip II = abgeschlossen/passiv. Beide mit Adjektivendung.'),
    [{ en: 'Comparison:', de: 'Vergleich:', table: [['Partizip I', 'Partizip II'], ['das weinend**e** Kind (the child is crying)', 'die renoviert**e** Wohnung (the flat has been renovated)'], ['kochend**es** Wasser (water that is boiling)', 'gekocht**e** Eier (eggs that have been boiled)'], ['die steigend**en** Preise', 'die gestiegen**en** Preise']] }],
    [['Vorsicht, kochendes Wasser!', 'Careful, boiling water!'], ['Wir suchen eine möblierte Wohnung.', 'We\'re looking for a furnished flat.']],
    [['die renovierende Wohnung', 'die renovierte Wohnung', 'The flat doesn\'t renovate itself → Partizip II.', 'Passiv/fertig → Partizip II.']]);

  // ===================== Phrases =====================
  A1.PHRASEBOOK.push(
    { id: 'praesentation', level: 'B1.1', icon: '📊', title: { en: 'Giving a presentation (B1 speaking part 2)', de: 'Präsentation halten (B1 Sprechen Teil 2)' }, phrases: [
      ['Ich möchte heute über das Thema … sprechen.', 'Today I would like to talk about …'], ['Zuerst erzähle ich von meinen eigenen Erfahrungen.', 'First I\'ll talk about my own experiences.'], ['In meinem Heimatland ist das so: …', 'In my home country it is like this: …'],
      ['Ein Vorteil ist … Ein Nachteil ist …', 'One advantage is … A disadvantage is …'], ['Meiner Meinung nach …', 'In my opinion …'], ['Zum Schluss möchte ich sagen, dass …', 'Finally I would like to say that …'], ['Vielen Dank fürs Zuhören. Haben Sie Fragen?', 'Thank you for listening. Do you have any questions?']] },
    { id: 'feedback', level: 'B1.1', icon: '🗨️', title: { en: 'Reacting to a presentation (B1 speaking part 3)', de: 'Auf eine Präsentation reagieren (B1 Sprechen Teil 3)' }, phrases: [
      ['Vielen Dank für deine interessante Präsentation.', 'Thank you for your interesting presentation.'], ['Besonders gut fand ich …', 'I particularly liked …'], ['Ich habe eine Frage: …', 'I have a question: …'],
      ['Das kenne ich auch aus meinem Land.', 'I know that from my country too.'], ['Bei uns ist das ganz anders.', 'With us it\'s quite different.'], ['Kannst du noch etwas genauer erklären, …?', 'Can you explain a bit more precisely …?']] },
    { id: 'diskutieren', level: 'B1.1', icon: '⚖️', title: { en: 'Discussing and arguing', de: 'Diskutieren und argumentieren' }, phrases: [
      ['Einerseits …, andererseits …', 'On the one hand …, on the other hand …'], ['Da bin ich anderer Meinung.', 'I disagree.'], ['Das stimmt zwar, aber …', 'That\'s true, but …'],
      ['Ich bin dafür / dagegen, weil …', 'I am for / against it because …'], ['Ein wichtiges Argument ist …', 'An important argument is …'], ['Was meinst du dazu?', 'What do you think about it?'], ['Lass uns einen Kompromiss finden.', 'Let\'s find a compromise.']] },
    { id: 'forum', level: 'B1.1', icon: '💻', title: { en: 'Writing an opinion (forum post)', de: 'Meinung schreiben (Forumsbeitrag)' }, phrases: [
      ['Ich habe den Beitrag von … gelesen und möchte meine Meinung sagen.', 'I read …\'s post and would like to give my opinion.'], ['Ich bin der Meinung, dass …', 'I am of the opinion that …'], ['Dafür spricht, dass …', 'In favour of it is that …'],
      ['Dagegen spricht, dass …', 'Against it is that …'], ['Aus eigener Erfahrung weiß ich, dass …', 'From my own experience I know that …'], ['Zusammenfassend kann man sagen, dass …', 'In summary one can say that …']] },
    { id: 'struktur', level: 'B1.1', icon: '🧱', title: { en: 'Structuring a text', de: 'Einen Text gliedern' }, phrases: [
      ['Erstens … zweitens … drittens …', 'Firstly … secondly … thirdly …'], ['Außerdem … / Darüber hinaus …', 'Besides … / Moreover …'], ['Zum Beispiel … / Beispielsweise …', 'For example …'],
      ['Im Gegensatz dazu …', 'In contrast …'], ['Deshalb … / Aus diesem Grund …', 'That\'s why … / For this reason …'], ['Zum Schluss … / Abschließend …', 'Finally … / In conclusion …']] },
    { id: 'bild', level: 'B1.1', icon: '🖼️', title: { en: 'Describing a picture (DTZ speaking)', de: 'Ein Bild beschreiben (DTZ Sprechen)' }, phrases: [
      ['Auf dem Bild sieht man …', 'In the picture you can see …'], ['Im Vordergrund / Im Hintergrund …', 'In the foreground / background …'], ['Links / Rechts / In der Mitte …', 'On the left / right / in the middle …'],
      ['Die Personen sind wahrscheinlich …', 'The people are probably …'], ['Ich glaube, die Situation ist …', 'I think the situation is …'], ['Das erinnert mich an …', 'That reminds me of …']] },
    { id: 'formell_b1', level: 'B1.2', icon: '📨', title: { en: 'Formal letters and complaints (B1)', de: 'Formelle Briefe und Beschwerden (B1)' }, phrases: [
      ['Ich wende mich an Sie, weil …', 'I am contacting you because …'], ['Leider muss ich Ihnen mitteilen, dass …', 'Unfortunately I have to inform you that …'], ['Ich bitte Sie, … / Ich möchte Sie bitten, …', 'I ask you to … / I would like to ask you to …'],
      ['Ich erwarte, dass …', 'I expect that …'], ['Für eine baldige Antwort wäre ich Ihnen dankbar.', 'I would be grateful for a prompt reply.'], ['Ich hoffe auf Ihr Verständnis.', 'I hope for your understanding.']] },
    { id: 'vermuten', level: 'B1.2', icon: '🤔', title: { en: 'Guessing, doubting, being sure', de: 'Vermuten, zweifeln, sicher sein' }, phrases: [
      ['Ich vermute, dass …', 'I suspect that …'], ['Wahrscheinlich / Vielleicht …', 'Probably / Perhaps …'], ['Ich bin mir nicht sicher, ob …', 'I\'m not sure whether …'],
      ['Ich bezweifle, dass …', 'I doubt that …'], ['Ich bin überzeugt, dass …', 'I am convinced that …'], ['Es kann sein, dass …', 'It may be that …']] },
  );
  Object.assign(A1.PHRASE_HELP, { praes: ['praesentation', 'struktur'], react: ['feedback'], plan: ['vorschlag', 'reagieren', 'planen', 'diskutieren'] });

  // ===================== Exam guides =====================
  A1.EXAMS.push(
    { id: 'b1', title: 'Goethe-Zertifikat B1', level: 'B1', total: T('Four separate modules, about 3 hours in total. Each module is passed with 60 of 100 points – you can take and repeat modules separately.', 'Vier Module, insgesamt circa 3 Stunden. Jedes Modul ist mit 60 von 100 Punkten bestanden – Module kann man einzeln machen und wiederholen.'),
      parts: [
        ['Lesen', '65 min', T('5 parts: a blog (richtig/falsch), two newspaper articles (a/b/c), matching ads to people, opinions in a forum (for or against?), rules such as a house or pool rules (a/b/c).', '5 Teile: Blog (richtig/falsch), zwei Zeitungsartikel (a/b/c), Anzeigen zuordnen, Meinungen im Forum (dafür/dagegen?), Regeln (a/b/c).'),
          T('Manage your time: about 12 minutes per part. In the ads part, one situation has no matching ad – don\'t force one.', 'Zeit einteilen: circa 12 Minuten pro Teil. Bei den Anzeigen passt eine Situation zu keiner Anzeige.')],
        ['Hören', '~40 min', T('4 parts: short announcements and messages (richtig/falsch + a/b/c), a guided tour or talk (a/b/c), a conversation (richtig/falsch), a radio discussion – who says what?', '4 Teile: kurze Ansagen (richtig/falsch + a/b/c), Führung oder Vortrag (a/b/c), Gespräch (richtig/falsch), Radiodiskussion – wer sagt was?'),
          T('In the discussion, write the names of the speakers on your sheet and listen for opinion words: dafür, dagegen, ich finde, das sehe ich anders.', 'Bei der Diskussion Namen notieren und auf Meinungswörter achten: dafür, dagegen, ich finde, das sehe ich anders.')],
        ['Schreiben', '60 min', T('3 texts: an informal email (~80 words, 3 points), an opinion in a forum (~80 words), a short formal email (~40 words).', '3 Texte: informelle E-Mail (circa 80 Wörter, 3 Punkte), Meinung im Forum (circa 80 Wörter), kurze formelle E-Mail (circa 40 Wörter).'),
          T('Use connectors (weil, obwohl, deshalb, außerdem) – they get points. Leave 5 minutes to check verb position and endings.', 'Konnektoren benutzen (weil, obwohl, deshalb, außerdem) – das gibt Punkte. 5 Minuten zum Korrigieren lassen.')],
        ['Sprechen', '~15 min (pairs)', T('Part 1: plan something together (e.g. a party, a visit). Part 2: present a topic with 5 slides (topic, your experience, your home country, pros and cons + opinion, conclusion). Part 3: react to your partner\'s presentation and answer questions.', 'Teil 1: gemeinsam etwas planen. Teil 2: Präsentation mit 5 Folien (Thema, eigene Erfahrung, Heimatland, Vor- und Nachteile + Meinung, Abschluss). Teil 3: auf die Präsentation des Partners reagieren, Fragen beantworten.'),
          T('Prepare a standard sentence for every slide (see "Useful phrases → Presentation"). In Part 3 always give feedback AND ask a question.', 'Für jede Folie einen Standardsatz vorbereiten. In Teil 3 immer Rückmeldung UND eine Frage.')],
      ] },
    { id: 'dtz', title: 'Deutsch-Test für Zuwanderer (DTZ)', level: 'A2–B1', total: T('The final exam of the integration course in Germany. One exam with two possible results: A2 or B1. Written part about 100 minutes, speaking about 15 minutes in pairs.', 'Abschlussprüfung des Integrationskurses. Eine Prüfung, zwei mögliche Ergebnisse: A2 oder B1. Schriftlich circa 100 Minuten, mündlich circa 15 Minuten zu zweit.'),
      parts: [
        ['Hören', '~25 min', T('Announcements, phone messages, radio texts and short conversations from everyday life.', 'Durchsagen, Telefonansagen, Radiotexte und kurze Gespräche aus dem Alltag.'),
          T('Everyday situations from the integration course: authorities, doctor, school, work, housing.', 'Alltagssituationen aus dem Kurs: Amt, Arzt, Schule, Arbeit, Wohnen.')],
        ['Lesen', '~45 min', T('Ads, information boards, letters, forms and short texts.', 'Anzeigen, Infotafeln, Briefe, Formulare und kurze Texte.'),
          T('Hören and Lesen are counted together: about 33 of 45 points gives B1, about 20 gives A2.', 'Hören und Lesen zählen zusammen: circa 33 von 45 Punkten = B1, circa 20 = A2.')],
        ['Schreiben', '~30 min', T('One letter or email (choose one of two topics), e.g. to an office, a landlord, a school or your employer.', 'Ein Brief oder eine E-Mail (eines von zwei Themen), z. B. an ein Amt, den Vermieter, die Schule oder den Arbeitgeber.'),
          T('Cover all the points, use a formal greeting and sign-off, and write clear reasons and requests.', 'Alle Punkte bearbeiten, formelle Anrede und Gruß, klare Gründe und Bitten.')],
        ['Sprechen', '~15 min (pairs)', T('Part 1: introduce yourself. Part 2: describe a picture and talk about your experiences with the topic. Part 3: plan something together with your partner.', 'Teil 1: sich vorstellen. Teil 2: ein Bild beschreiben und über eigene Erfahrungen sprechen. Teil 3: gemeinsam etwas planen.'),
          T('For B1 overall you need B1 in speaking plus B1 in Hören/Lesen or Schreiben.', 'Für B1 gesamt: B1 im Sprechen und B1 in Hören/Lesen oder Schreiben.')],
      ] },
  );
})();
