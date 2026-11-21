// Grammar explanations ("Lernen"). One lesson per grammar topic.
// rule: one-sentence summary (shown as a tip during practice)
// parts: [{ en, de, table? }] – table rows, first row is the header
// ex: example sentences [German, English]
// oops: typical mistakes [wrong, right, why EN, why DE]
window.A1 = window.A1 || {};

(function () {
  const T = (en, de) => ({ en, de });
  const L = {};
  const add = (id, level, title, rule, parts, ex, oops) => { L[id] = { id, level, title, rule, parts, ex, oops: oops || [] }; };

  // ===================== A1.1 =====================
  add('g_fragen', 'A1.1', T('Question words (W-Fragen)', 'W-Fragen'),
    T('The question word comes first, the verb second. Yes/no questions start with the verb.', 'Das Fragewort steht auf Position 1, das Verb auf Position 2. Ja/Nein-Fragen beginnen mit dem Verb.'),
    [
      { en: 'Each question word asks for one kind of information:', de: 'Jedes Fragewort fragt nach einer Information:',
        table: [['Fragewort', 'asks for / fragt nach', 'Beispiel'], ['Wer?', 'person', 'Wer ist das?'], ['Was?', 'thing', 'Was machst du?'], ['Wo?', 'place', 'Wo wohnen Sie?'], ['Woher?', 'origin', 'Woher kommst du?'], ['Wohin?', 'direction', 'Wohin fährst du?'], ['Wann?', 'time', 'Wann beginnt der Kurs?'], ['Wie?', 'manner / name', 'Wie heißen Sie?'], ['Wie viel?', 'amount / price', 'Wie viel kostet das?'], ['Welche?', 'which one', 'Welche Sprachen sprichst du?'], ['Warum?', 'reason', 'Warum lernst du Deutsch?']] },
      { en: 'Yes/no questions have no question word: the verb comes first.', de: 'Ja/Nein-Fragen haben kein Fragewort: Das Verb steht am Anfang.' },
    ],
    [['Woher kommen Sie? – Aus Polen.', 'Where are you from? – From Poland.'], ['Wohnst du in Köln? – Ja.', 'Do you live in Cologne? – Yes.'], ['Wann hast du Geburtstag?', 'When is your birthday?']],
    [['Wo kommst du?', 'Woher kommst du?', 'Origin needs "woher".', 'Herkunft: „woher“.'], ['Wie viel Uhr beginnt der Kurs?', 'Um wie viel Uhr beginnt der Kurs?', 'At what time = um wie viel Uhr / wann.', 'Uhrzeit: „um wie viel Uhr“ oder „wann“.']]);

  add('g_verben', 'A1.1', T('Verbs in the present tense', 'Verben im Präsens'),
    T('Take the stem (infinitive without -en) and add -e, -st, -t, -en, -t, -en.', 'Verbstamm + Endung: -e, -st, -t, -en, -t, -en.'),
    [
      { en: 'Regular verbs:', de: 'Regelmäßige Verben:', table: [['', 'wohnen', 'arbeiten', 'heißen'], ['ich', 'wohne', 'arbeite', 'heiße'], ['du', 'wohnst', 'arbeitest', 'heißt'], ['er / sie / es', 'wohnt', 'arbeitet', 'heißt'], ['wir', 'wohnen', 'arbeiten', 'heißen'], ['ihr', 'wohnt', 'arbeitet', 'heißt'], ['sie / Sie', 'wohnen', 'arbeiten', 'heißen']] },
      { en: '**Stem ends in -t or -d** (arbeiten, finden): add an extra e → du arbeit**e**st, er find**e**t. **Stem ends in -s, -ß, -z** (heißen, tanzen): du only adds -t → du heißt.', de: '**Stamm auf -t/-d**: zusätzliches e → du arbeit**e**st. **Stamm auf -s/-ß/-z**: du + -t → du heißt.' },
      { en: '**Stem-changing verbs** change their vowel only with **du** and **er/sie/es**:', de: '**Verben mit Vokalwechsel** ändern den Vokal nur bei **du** und **er/sie/es**:',
        table: [['change', 'Beispiele'], ['e → i', 'sprechen → du sprichst, er spricht · essen → isst · nehmen → nimmt · geben → gibt · helfen → hilft'], ['e → ie', 'lesen → liest · sehen → sieht'], ['a → ä', 'fahren → fährst · schlafen → schläft · tragen → trägt'], ['au → äu', 'laufen → läufst, läuft']] },
    ],
    [['Ich wohne in Hamburg.', 'I live in Hamburg.'], ['Du sprichst sehr gut Deutsch.', 'You speak German very well.'], ['Er fährt mit dem Bus.', 'He goes by bus.']],
    [['Du sprechst Deutsch.', 'Du sprichst Deutsch.', 'sprechen changes e → i with du.', 'sprechen: e → i bei du.'], ['Er arbeit viel.', 'Er arbeitet viel.', 'Stems ending in -t need an extra e.', 'Stamm auf -t: zusätzliches e.']]);

  add('g_seinhaben', 'A1.1', T('sein and haben', 'sein und haben'),
    T('sein and haben are irregular – learn them by heart. Age uses sein: Ich bin 50.', 'sein und haben sind unregelmäßig – auswendig lernen. Alter mit sein: Ich bin 50.'),
    [{ en: 'The two most important verbs:', de: 'Die zwei wichtigsten Verben:', table: [['', 'sein', 'haben'], ['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er / sie / es', 'ist', 'hat'], ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie / Sie', 'sind', 'haben']] },
      { en: 'German uses **haben** for hunger, thirst, time, fever: Ich habe Hunger. English "to be hungry" → German "Hunger haben".', de: '**haben** bei Hunger, Durst, Zeit, Fieber: Ich habe Hunger.' }],
    [['Ich bin 54 Jahre alt.', 'I am 54 years old.'], ['Hast du heute Zeit?', 'Do you have time today?'], ['Wir sind verheiratet.', 'We are married.']],
    [['Ich habe 54 Jahre.', 'Ich bin 54 Jahre alt.', 'Age uses sein.', 'Alter mit sein.'], ['Ich bin Hunger.', 'Ich habe Hunger.', 'Hunger haben.', 'Hunger haben.']]);

  add('g_artikel', 'A1.1', T('Articles: der, die, das', 'Artikel: der, die, das'),
    T('Every noun has a gender. Always learn the noun with its article.', 'Jedes Nomen hat ein Genus. Lernen Sie Nomen immer mit Artikel.'),
    [{ en: 'Definite (the) and indefinite (a) articles:', de: 'Bestimmter und unbestimmter Artikel:', table: [['', 'masculine', 'feminine', 'neuter', 'plural'], ['the', 'der Tisch', 'die Lampe', 'das Bett', 'die Tische'], ['a', 'ein Tisch', 'eine Lampe', 'ein Bett', '– Tische'], ['no', 'kein Tisch', 'keine Lampe', 'kein Bett', 'keine Tische']] },
      { en: 'Helpful patterns: words ending in **-ung, -heit, -keit, -ei, -ion, -in** are always **die**. Words ending in **-chen** are **das**. Days, months and seasons are **der**. Many words ending in **-e** are **die**.', de: 'Hilfen: **-ung, -heit, -keit, -ei, -ion, -in** → **die**. **-chen** → **das**. Tage, Monate, Jahreszeiten → **der**. Viele Wörter auf **-e** → **die**.' }],
    [['der Mann, die Frau, das Kind', 'the man, the woman, the child'], ['die Wohnung, die Bäckerei', 'the flat, the bakery (-ung, -ei → die)'], ['das Brötchen', 'the bread roll (-chen → das)']],
    [['der Mädchen', 'das Mädchen', '-chen words are always das.', '-chen → das.']]);

  add('g_plural', 'A1.1', T('Plural', 'Plural'),
    T('The plural article is always "die". The ending varies – learn it with the word.', 'Im Plural ist der Artikel immer „die“. Die Endung lernt man mit dem Wort.'),
    [{ en: 'The most common plural patterns:', de: 'Die häufigsten Pluralformen:', table: [['Endung', 'Beispiele'], ['-e (often with umlaut)', 'der Tisch → die Tische · der Stuhl → die Stühle'], ['-(e)n', 'die Lampe → die Lampen · die Frau → die Frauen'], ['-er (with umlaut)', 'das Kind → die Kinder · das Buch → die Bücher'], ['-s', 'das Auto → die Autos · das Hotel → die Hotels'], ['no change', 'das Zimmer → die Zimmer · der Lehrer → die Lehrer']] },
      { en: 'Tip: feminine nouns usually add **-(e)n**. Words ending in **-er, -el, -chen** often stay the same.', de: 'Tipp: Feminine Nomen meist **-(e)n**. Wörter auf **-er, -el, -chen** bleiben oft gleich.' }],
    [['Ich habe zwei Kinder.', 'I have two children.'], ['Drei Äpfel, bitte.', 'Three apples, please.']],
    [['zwei Kinds', 'zwei Kinder', 'das Kind → die Kinder.', 'das Kind → die Kinder.']]);

  add('g_negation', 'A1.1', T('kein or nicht?', 'kein oder nicht?'),
    T('Use kein instead of ein/no article before a noun; use nicht for everything else.', '„kein“ statt „ein“ oder ohne Artikel vor Nomen; sonst „nicht“.'),
    [{ en: '**kein** replaces **ein** (or no article). It has the same endings as ein: kein Auto, keine Zeit, keinen Kaffee (accusative masc.).', de: '**kein** ersetzt **ein** oder „ohne Artikel“: kein Auto, keine Zeit, keinen Kaffee.' },
      { en: '**nicht** negates verbs, adjectives, adverbs and nouns with der/die/das or names: Ich arbeite nicht. Das ist nicht teuer. Das ist nicht mein Buch.', de: '**nicht** verneint Verben, Adjektive, Adverbien und Nomen mit bestimmtem Artikel: Ich arbeite nicht.' }],
    [['Ich habe kein Auto.', 'I don\'t have a car.'], ['Ich trinke keinen Kaffee.', 'I don\'t drink coffee.'], ['Das ist nicht teuer.', 'That isn\'t expensive.'], ['Ich komme heute nicht.', 'I\'m not coming today.']],
    [['Ich habe nicht Zeit.', 'Ich habe keine Zeit.', 'Noun without article → kein.', 'Nomen ohne Artikel → kein.'], ['Das ist kein teuer.', 'Das ist nicht teuer.', 'Adjective → nicht.', 'Adjektiv → nicht.']]);

  add('g_akkusativ', 'A1.1', T('Accusative', 'Akkusativ'),
    T('In the accusative only masculine changes: der → den, ein → einen, kein → keinen.', 'Im Akkusativ ändert sich nur das Maskulinum: der → den, ein → einen, kein → keinen.'),
    [{ en: 'The accusative is the object of many verbs: haben, brauchen, kaufen, möchten, suchen, nehmen, sehen, es gibt …', de: 'Den Akkusativ brauchen viele Verben: haben, brauchen, kaufen, möchten, suchen, nehmen, sehen, es gibt …',
      table: [['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominativ', 'der / ein Tisch', 'die / eine Lampe', 'das / ein Bett', 'die Tische'], ['Akkusativ', '**den / einen** Tisch', 'die / eine Lampe', 'das / ein Bett', 'die Tische']] },
      { en: 'Prepositions **für, durch, gegen, ohne, um** always take the accusative.', de: 'Die Präpositionen **für, durch, gegen, ohne, um** haben immer Akkusativ.' }],
    [['Ich brauche einen Stuhl.', 'I need a chair.'], ['Gibt es hier einen Supermarkt?', 'Is there a supermarket here?'], ['Das Geschenk ist für den Lehrer.', 'The present is for the teacher.']],
    [['Ich kaufe ein Tisch.', 'Ich kaufe einen Tisch.', 'der Tisch → einen Tisch (accusative).', 'der → einen.']]);

  add('g_possessiv', 'A1.1', T('mein, dein, Ihr …', 'Possessivartikel'),
    T('Possessive articles take the same endings as ein/kein: mein Vater, meine Mutter.', 'Possessivartikel haben die Endungen von ein/kein: mein Vater, meine Mutter.'),
    [{ en: 'Which word for whom:', de: 'Welches Wort für wen:', table: [['Person', 'masc./neut.', 'fem./plural'], ['ich', 'mein', 'meine'], ['du', 'dein', 'deine'], ['er / es', 'sein', 'seine'], ['sie', 'ihr', 'ihre'], ['wir', 'unser', 'unsere'], ['ihr', 'euer', 'eure'], ['sie / Sie', 'ihr / Ihr', 'ihre / Ihre']] },
      { en: 'Accusative masculine adds -en: Ich besuche **meinen** Bruder. Dative (A2): mit mein**em** Bruder, mit mein**er** Schwester, mit mein**en** Eltern.', de: 'Akkusativ maskulin: mein**en** Bruder. Dativ: mein**em**, mein**er**, mein**en**.' }],
    [['Das ist meine Tochter.', 'This is my daughter.'], ['Wie ist Ihr Name?', 'What is your name? (formal)'], ['Ich rufe meinen Sohn an.', 'I\'m calling my son.']],
    [['Das ist mein Mutter.', 'Das ist meine Mutter.', 'die Mutter → meine.', 'die → meine.']]);

  add('g_pronomen', 'A1.1', T('er, sie, es for things', 'er, sie, es'),
    T('der-words become er, die-words become sie, das-words become es – also for things.', 'der → er, die → sie, das → es – auch für Dinge.'),
    [{ en: 'German pronouns follow the grammatical gender, not "it":', de: 'Das Pronomen richtet sich nach dem Artikel:', table: [['Artikel', 'Pronomen', 'Beispiel'], ['der Tisch', 'er', 'Der Tisch ist neu. Er kostet 80 Euro.'], ['die Lampe', 'sie', 'Die Lampe ist schön. Sie ist aus Italien.'], ['das Buch', 'es', 'Das Buch ist gut. Es ist spannend.'], ['die Bücher (Plural)', 'sie', 'Die Bücher sind teuer. Sie kosten 30 Euro.']] }],
    [['Wo ist der Schlüssel? – Er ist hier.', 'Where is the key? – It\'s here.']],
    [['Der Tisch ist neu. Es ist schön.', 'Der Tisch ist neu. Er ist schön.', 'der → er.', 'der → er.']]);

  add('g_modal', 'A1.1', T('Modal verbs', 'Modalverben'),
    T('The modal verb is in position 2, the second verb goes to the END as infinitive.', 'Das Modalverb steht auf Position 2, das zweite Verb am Ende im Infinitiv.'),
    [{ en: 'Forms (ich and er/sie/es have no ending!):', de: 'Formen (ich und er/sie/es ohne Endung!):', table: [['', 'können', 'müssen', 'möchten', 'wollen', 'dürfen', 'sollen'], ['ich', 'kann', 'muss', 'möchte', 'will', 'darf', 'soll'], ['du', 'kannst', 'musst', 'möchtest', 'willst', 'darfst', 'sollst'], ['er/sie', 'kann', 'muss', 'möchte', 'will', 'darf', 'soll'], ['wir', 'können', 'müssen', 'möchten', 'wollen', 'dürfen', 'sollen'], ['ihr', 'könnt', 'müsst', 'möchtet', 'wollt', 'dürft', 'sollt'], ['sie/Sie', 'können', 'müssen', 'möchten', 'wollen', 'dürfen', 'sollen']] },
      { en: 'Meanings: **können** = can, be able to · **müssen** = must, have to · **möchten** = would like · **wollen** = want · **dürfen** = may, be allowed · **sollen** = should (someone else says so).', de: '**können** = Fähigkeit/Möglichkeit · **müssen** = Pflicht · **möchten** = Wunsch (höflich) · **wollen** = Wille · **dürfen** = Erlaubnis · **sollen** = Auftrag von anderen.' }],
    [['Ich kann gut kochen.', 'I can cook well.'], ['Du musst heute arbeiten.', 'You have to work today.'], ['Hier darf man nicht rauchen.', 'You may not smoke here.'], ['Der Arzt sagt, ich soll viel trinken.', 'The doctor says I should drink a lot.']],
    [['Ich kann kochen gut.', 'Ich kann gut kochen.', 'The infinitive goes to the very end.', 'Infinitiv ganz am Ende.'], ['Er kannt schwimmen.', 'Er kann schwimmen.', 'er/sie/es has no ending.', 'er/sie/es ohne Endung.']]);

  add('g_trennbar', 'A1.1', T('Separable verbs', 'Trennbare Verben'),
    T('The prefix goes to the end of the sentence: aufstehen → Ich stehe um 7 Uhr auf.', 'Die Vorsilbe geht ans Satzende: aufstehen → Ich stehe um 7 Uhr auf.'),
    [{ en: 'Common separable prefixes: **an, auf, aus, ein, mit, zu, ab, fern, zurück, vor**. They are stressed: AUFstehen.', de: 'Trennbare Vorsilben: **an, auf, aus, ein, mit, zu, ab, fern, zurück, vor**. Sie sind betont.',
      table: [['Infinitiv', 'Satz'], ['aufstehen', 'Ich **stehe** jeden Tag um 6 Uhr **auf**.'], ['einkaufen', 'Wir **kaufen** am Samstag **ein**.'], ['anrufen', '**Rufst** du mich morgen **an**?'], ['fernsehen', 'Er **sieht** am Abend **fern**.']] },
      { en: 'With a modal verb the verb stays together at the end: Ich muss früh **aufstehen**. Perfekt: auf**ge**standen. zu-infinitive: auf**zu**stehen.', de: 'Mit Modalverb zusammen am Ende: Ich muss früh **aufstehen**. Perfekt: auf**ge**standen.' }],
    [['Der Zug kommt um 8 Uhr an.', 'The train arrives at 8.'], ['Kommst du mit?', 'Are you coming along?']],
    [['Ich aufstehe um 7 Uhr.', 'Ich stehe um 7 Uhr auf.', 'The prefix goes to the end.', 'Vorsilbe ans Ende.']]);

  add('g_praep', 'A1.1', T('Prepositions of time and place', 'Präpositionen: Zeit und Ort'),
    T('Time: am (days), um (clock), im (months, seasons). Place: in (where), nach (cities/countries), aus (from), zu (to people/places).', 'Zeit: am (Tag), um (Uhrzeit), im (Monat). Ort: in, nach, aus, zu.'),
    [{ en: 'Time:', de: 'Zeit:', table: [['Präposition', 'wofür', 'Beispiel'], ['am', 'days, parts of the day, dates', 'am Montag, am Abend, am 3. Mai'], ['um', 'clock time', 'um 8 Uhr'], ['im', 'months, seasons', 'im Mai, im Sommer'], ['von … bis', 'from … to', 'von 9 bis 17 Uhr'], ['seit', 'since / for (still true)', 'seit zwei Jahren'], ['vor', 'ago', 'vor einer Woche'], ['in', 'in (future)', 'in einer Stunde']] },
      { en: 'Place:', de: 'Ort:', table: [['Frage', 'Präposition', 'Beispiel'], ['Wo?', 'in', 'Ich wohne in Berlin.'], ['Woher?', 'aus', 'Ich komme aus Syrien.'], ['Wohin? (city, country)', 'nach', 'Ich fahre nach Wien.'], ['Wohin? (person, place)', 'zu / zum / zur', 'Ich gehe zum Arzt, zur Post.'], ['How?', 'mit', 'Ich fahre mit dem Bus.']] }],
    [['Der Kurs ist am Montag um 9 Uhr.', 'The course is on Monday at 9.'], ['Im Sommer fahren wir nach Spanien.', 'In summer we go to Spain.']],
    [['Ich fahre zu Berlin.', 'Ich fahre nach Berlin.', 'Cities and countries: nach.', 'Städte, Länder: nach.'], ['in Montag', 'am Montag', 'Days: am.', 'Tage: am.']]);

  add('g_satzbau', 'A1.1', T('Word order', 'Satzbau'),
    T('The conjugated verb is always in position 2. A yes/no question starts with the verb.', 'Das konjugierte Verb steht immer auf Position 2. Ja/Nein-Fragen beginnen mit dem Verb.'),
    [{ en: 'Position 1 can be the subject, a time, a place … but the verb stays in position 2. The subject then comes right after the verb.', de: 'Position 1: Subjekt, Zeit, Ort … – das Verb bleibt auf Position 2. Das Subjekt steht dann nach dem Verb.',
      table: [['Position 1', 'Position 2 (Verb)', 'Rest', 'Ende'], ['Ich', 'gehe', 'heute ins Kino.', ''], ['Heute', 'gehe', 'ich ins Kino.', ''], ['Ich', 'kann', 'heute nicht', 'kommen.'], ['Wir', 'haben', 'gestern Pizza', 'gegessen.']] },
      { en: 'Satzklammer: with modal verbs, separable verbs and the Perfekt, the second part goes to the end.', de: 'Satzklammer: Bei Modalverben, trennbaren Verben und Perfekt steht der zweite Teil am Ende.' }],
    [['Am Montag habe ich einen Termin.', 'On Monday I have an appointment.'], ['Hast du Kinder?', 'Do you have children?']],
    [['Heute ich gehe ins Kino.', 'Heute gehe ich ins Kino.', 'Verb in position 2.', 'Verb auf Position 2.']]);

  add('g_imperativ', 'A1.1', T('Imperative (commands and requests)', 'Imperativ'),
    T('Sie: Kommen Sie! · du: Komm! (no -st, no du) · ihr: Kommt!', 'Sie: Kommen Sie! · du: Komm! (ohne -st, ohne du) · ihr: Kommt!'),
    [{ en: 'Three forms:', de: 'Drei Formen:', table: [['Infinitiv', 'Sie', 'du', 'ihr'], ['kommen', 'Kommen Sie!', 'Komm!', 'Kommt!'], ['warten', 'Warten Sie!', 'Warte!', 'Wartet!'], ['sprechen', 'Sprechen Sie!', 'Sprich!', 'Sprecht!'], ['nehmen', 'Nehmen Sie!', 'Nimm!', 'Nehmt!'], ['fahren', 'Fahren Sie!', 'Fahr!', 'Fahrt!'], ['sein', 'Seien Sie!', 'Sei!', 'Seid!'], ['aufstehen', 'Stehen Sie auf!', 'Steh auf!', 'Steht auf!']] },
      { en: 'du-form = du-present without -st: du nimmst → Nimm! (e→i stays, but a→ä does not: du fährst → Fahr!). Add **bitte** or **doch** to sound friendly.', de: 'du-Form = Präsens ohne -st: du nimmst → Nimm! (aber: du fährst → Fahr!). Mit **bitte** oder **doch** freundlicher.' }],
    [['Sprechen Sie bitte langsam!', 'Please speak slowly!'], ['Mach bitte das Fenster zu!', 'Close the window, please!'], ['Kinder, seid leise!', 'Children, be quiet!']],
    [['Nimmst das Buch!', 'Nimm das Buch!', 'No -st and no du.', 'Ohne -st und ohne du.']]);

  // ===================== A1.2 =====================
  add('g_perfekt', 'A1.2', T('Perfect tense (Perfekt)', 'Perfekt'),
    T('haben/sein (position 2) + past participle at the END. Movement or change → sein.', 'haben/sein (Position 2) + Partizip II am Ende. Bewegung oder Veränderung → sein.'),
    [{ en: 'How to form the past participle (Partizip II):', de: 'So bildet man das Partizip II:', table: [['Typ', 'Regel', 'Beispiele'], ['regular', 'ge- + stem + -t', 'machen → gemacht · kaufen → gekauft'], ['irregular', 'ge- + (changed) stem + -en', 'schreiben → geschrieben · trinken → getrunken'], ['separable', 'prefix + ge + …', 'einkaufen → eingekauft · aufstehen → aufgestanden'], ['be-, ver-, er-, ent-', 'no ge-', 'besuchen → besucht · vergessen → vergessen'], ['-ieren', 'no ge-', 'telefonieren → telefoniert']] },
      { en: '**sein** with verbs of movement (gehen, fahren, fliegen, kommen, laufen) and change (aufstehen, einschlafen, werden) plus sein and bleiben. All others use **haben**.', de: '**sein** bei Bewegung (gehen, fahren, kommen …) und Veränderung (aufstehen, werden) sowie bei sein und bleiben. Sonst **haben**.' }],
    [['Ich habe gestern Pizza gegessen.', 'I ate pizza yesterday.'], ['Wir sind nach Berlin gefahren.', 'We went to Berlin.'], ['Hast du schon eingekauft?', 'Have you done the shopping yet?']],
    [['Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahren.', 'Movement → sein.', 'Bewegung → sein.'], ['Ich habe getelefoniert.', 'Ich habe telefoniert.', '-ieren verbs have no ge-.', '-ieren ohne ge-.']]);

  add('g_praeteritum', 'A1.2', T('Simple past (Präteritum)', 'Präteritum'),
    T('In speaking, use the Präteritum for sein, haben and modal verbs (war, hatte, konnte); for other verbs use the Perfekt.', 'Beim Sprechen: Präteritum für sein, haben und Modalverben (war, hatte, konnte); sonst Perfekt.'),
    [{ en: 'sein and haben (A1.2):', de: 'sein und haben (A1.2):', table: [['', 'sein', 'haben'], ['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er/sie', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie/Sie', 'waren', 'hatten']] },
      { en: 'Modal verbs (A2.1) – no umlaut in the past: können → konnte, müssen → musste, dürfen → durfte, wollen → wollte, sollen → sollte.', de: 'Modalverben (A2.1) – ohne Umlaut: konnte, musste, durfte, wollte, sollte.' },
      { en: 'Other verbs (A2.2, mostly in written stories): regular verbs add **-te** (sagte, machte, wohnte); irregular verbs change the vowel (ging, kam, sah, gab, nahm, las, schrieb, fuhr, blieb).', de: 'Andere Verben (A2.2, vor allem geschrieben): regelmäßig **-te** (sagte); unregelmäßig mit Vokalwechsel (ging, kam, sah).' }],
    [['Gestern war ich krank.', 'Yesterday I was ill.'], ['Als Kind konnte ich nicht schwimmen.', 'As a child I couldn\'t swim.'], ['Sie ging nach Hause.', 'She went home.']],
    [['Gestern ich war krank.', 'Gestern war ich krank.', 'Verb in position 2.', 'Verb auf Position 2.'], ['Ich könnte nicht kommen. (past)', 'Ich konnte nicht kommen.', 'Past = konnte (könnte = could/would be able).', 'Vergangenheit: konnte.']]);

  add('g_dativ', 'A1.2', T('Dative', 'Dativ'),
    T('Dative articles: dem (der/das), der (die), den + -n (plural). After mit, bei, aus, von, zu, nach, seit, gegenüber – always dative.', 'Dativ: dem (der/das), der (die), den …-n (Plural). Nach mit, bei, aus, von, zu, nach, seit, gegenüber – immer Dativ.'),
    [{ en: 'Articles and pronouns in the dative:', de: 'Artikel und Pronomen im Dativ:', table: [['', 'masc.', 'fem.', 'neut.', 'plural'], ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die'], ['Dativ', '**dem / einem**', '**der / einer**', '**dem / einem**', '**den** + -n'], ['mein-', 'meinem', 'meiner', 'meinem', 'meinen']] },
      { en: 'Personal pronouns: ich → **mir**, du → **dir**, er/es → **ihm**, sie → **ihr**, wir → **uns**, ihr → **euch**, sie → **ihnen**, Sie → **Ihnen**.', de: 'Pronomen: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.' },
      { en: 'Short forms: zu dem → **zum**, zu der → **zur**, bei dem → **beim**, von dem → **vom**, in dem → **im**.', de: 'Kurzformen: zum, zur, beim, vom, im.' },
      { en: 'Verbs with dative (A2.1): **helfen, gefallen, gehören, schmecken, danken, passen, gratulieren, antworten**: Das Kleid gefällt **mir**. Ich helfe **dir**.', de: 'Verben mit Dativ (A2.1): helfen, gefallen, gehören, schmecken, danken, passen, gratulieren: Das gefällt **mir**.' }],
    [['Ich fahre mit dem Bus.', 'I go by bus.'], ['Ich wohne bei meiner Schwester.', 'I live with my sister.'], ['Wie geht es dir?', 'How are you?'], ['Das Buch gehört mir.', 'The book belongs to me.']],
    [['mit den Bus', 'mit dem Bus', 'mit + dative: dem.', 'mit + Dativ: dem.'], ['Das Kleid gefällt mich.', 'Das Kleid gefällt mir.', 'gefallen takes the dative.', 'gefallen + Dativ.']]);

  add('g_wechsel', 'A1.2', T('Wo? or Wohin? (two-way prepositions)', 'Wechselpräpositionen'),
    T('in, an, auf, unter, über, vor, hinter, neben, zwischen: Wo? (no movement) → dative · Wohin? (movement to a place) → accusative.', 'in, an, auf, unter, über, vor, hinter, neben, zwischen: Wo? → Dativ · Wohin? → Akkusativ.'),
    [{ en: 'The same preposition, two cases:', de: 'Eine Präposition, zwei Fälle:', table: [['Wo? (Dativ)', 'Wohin? (Akkusativ)'], ['Das Buch liegt auf **dem** Tisch.', 'Ich lege das Buch auf **den** Tisch.'], ['Die Lampe steht neben **dem** Sofa.', 'Ich stelle die Lampe neben **das** Sofa.'], ['Das Bild hängt an **der** Wand.', 'Ich hänge das Bild an **die** Wand.'], ['Die Kinder sind in **der** Schule.', 'Die Kinder gehen in **die** Schule.']] },
      { en: 'Verb pairs (A2.1): position → dative · putting something somewhere → accusative.', de: 'Verbpaare (A2.1): Position → Dativ · Bewegung → Akkusativ.', table: [['Wo? (Position)', 'Wohin? (Handlung)'], ['stehen (steht)', 'stellen (stellt)'], ['liegen (liegt)', 'legen (legt)'], ['sitzen (sitzt)', 'setzen (setzt)'], ['hängen (hängt)', 'hängen (hängt)']] }],
    [['Ich stelle die Vase auf den Tisch. – Jetzt steht sie auf dem Tisch.', 'I put the vase on the table. – Now it is on the table.'], ['Wir gehen ins (in das) Kino.', 'We are going to the cinema.']],
    [['Ich lege das Buch auf dem Tisch.', 'Ich lege das Buch auf den Tisch.', 'legen = movement → accusative.', 'legen → Wohin? → Akkusativ.']]);

  add('g_komparativ', 'A1.2', T('Comparing: größer, am größten', 'Komparativ und Superlativ'),
    T('Comparative: adjective + -er (+ als). Superlative: am …-sten. Short words often get an umlaut.', 'Komparativ: Adjektiv + -er (+ als). Superlativ: am …-sten. Kurze Wörter oft mit Umlaut.'),
    [{ en: 'Regular and special forms:', de: 'Regelmäßige und besondere Formen:', table: [['Grundform', 'Komparativ', 'Superlativ'], ['schnell', 'schneller', 'am schnellsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['teuer', 'teurer', 'am teuersten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten']] },
      { en: 'Comparing: **größer als** (bigger than) · **so groß wie** (as big as). Before a noun (A2.1): das größt**e** Haus, die best**e** Idee.', de: '**größer als** · **so groß wie**. Vor Nomen: das größte Haus.' },
      { en: 'Adjectives ending in -t, -d, -s, -z add **-esten**: am interessantesten, am kältesten.', de: 'Auf -t, -d, -s, -z: **-esten**: am interessantesten.' }],
    [['Mein Bruder ist älter als ich.', 'My brother is older than me.'], ['Ich trinke lieber Tee.', 'I prefer tea.'], ['Im Juli ist es am wärmsten.', 'It is warmest in July.']],
    [['Er ist größer wie ich.', 'Er ist größer als ich.', 'Comparative + als.', 'Komparativ + als.'], ['gerner', 'lieber', 'gern – lieber – am liebsten.', 'gern – lieber – am liebsten.']]);

  add('g_konj', 'A1.2', T('und, aber, oder, denn', 'und, aber, oder, denn'),
    T('und, aber, oder, denn join two main clauses and do not change the word order (position 0).', 'und, aber, oder, denn verbinden zwei Hauptsätze und ändern die Wortstellung nicht (Position 0).'),
    [{ en: 'Meaning: **und** = and · **aber** = but · **oder** = or · **denn** = because. Memory trick: **ADUSO** = aber, denn, und, sondern, oder – all on position 0.', de: '**und** = Addition · **aber** = Gegensatz · **oder** = Alternative · **denn** = Grund. Merkwort: **ADUSO** (aber, denn, und, sondern, oder).',
      table: [['Satz 1', 'Pos. 0', 'Satz 2 (normal)'], ['Ich möchte kommen,', 'aber', 'ich habe keine Zeit.'], ['Ich bleibe zu Hause,', 'denn', 'ich bin krank.'], ['Trinkst du Tee', 'oder', 'möchtest du Kaffee?']] },
      { en: 'Compare **denn** (verb stays in position 2) with **weil** (A2.1, verb at the end): …, denn ich **bin** krank. / …, weil ich krank **bin**.', de: '**denn**: Verb Position 2 · **weil**: Verb am Ende.' }],
    [['Ich lerne Deutsch, denn ich wohne hier.', 'I learn German because I live here.']],
    [['…, denn ich krank bin.', '…, denn ich bin krank.', 'After denn normal word order.', 'Nach denn normale Wortstellung.']]);

  // ===================== A2.1 =====================
  add('g_nebensatz', 'A2.1', T('Subordinate clauses: weil, dass, wenn, ob, als', 'Nebensätze: weil, dass, wenn, ob, als'),
    T('After weil, dass, wenn, ob, als and question words the conjugated verb goes to the END. Always a comma.', 'Nach weil, dass, wenn, ob, als und W-Wörtern steht das konjugierte Verb am ENDE. Immer mit Komma.'),
    [{ en: 'Meaning of the conjunctions:', de: 'Bedeutung:', table: [['Konjunktion', 'meaning', 'Beispiel'], ['weil', 'because', 'Ich komme nicht, weil ich krank **bin**.'], ['dass', 'that', 'Ich glaube, dass er recht **hat**.'], ['wenn', 'if / when (repeated, present, future)', 'Wenn ich Zeit **habe**, koche ich.'], ['ob', 'whether (yes/no question)', 'Ich weiß nicht, ob er **kommt**.'], ['als', 'when (once in the past)', 'Als ich Kind **war**, …'], ['W-Wort', 'indirect question', 'Weißt du, wann der Zug **kommt**?']] },
      { en: 'Several verbs at the end: the conjugated verb comes last: …, weil ich arbeiten **muss**. / …, weil ich gestern krank gewesen **bin**. Separable verbs stay together: …, wenn der Zug **ankommt**.', de: 'Mehrere Verben: das konjugierte Verb ganz am Ende: …, weil ich arbeiten **muss**. Trennbare Verben zusammen: …, wenn der Zug **ankommt**.' },
      { en: 'If the subordinate clause comes first, the main clause starts with the verb: **Wenn** es regnet, **bleiben** wir zu Hause. (verb – comma – verb)', de: 'Nebensatz zuerst → Hauptsatz beginnt mit dem Verb: Wenn es regnet, **bleiben** wir zu Hause. (Verb, Verb)' }],
    [['Ich lerne Deutsch, weil ich hier arbeite.', 'I learn German because I work here.'], ['Wenn ich müde bin, gehe ich früh ins Bett.', 'When I\'m tired I go to bed early.'], ['Als ich jung war, habe ich in Polen gewohnt.', 'When I was young I lived in Poland.'], ['Können Sie mir sagen, wo der Bahnhof ist?', 'Can you tell me where the station is?']],
    [['…, weil ich bin krank.', '…, weil ich krank bin.', 'Verb at the end after weil.', 'Verb ans Ende.'], ['Wenn ich ein Kind war, …', 'Als ich ein Kind war, …', 'Once in the past → als.', 'Einmal in der Vergangenheit → als.'], ['Wenn es regnet, wir bleiben zu Hause.', 'Wenn es regnet, bleiben wir zu Hause.', 'After the comma comes the verb.', 'Nach dem Komma das Verb.']]);

  add('g_reflexiv', 'A2.1', T('Reflexive verbs (sich freuen)', 'Reflexive Verben'),
    T('Reflexive verbs need a pronoun that refers back to the subject: ich freue mich, du freust dich, er freut sich.', 'Reflexive Verben brauchen ein Pronomen, das auf das Subjekt zurückzeigt: ich freue mich, du freust dich.'),
    [{ en: 'Reflexive pronouns – only er/sie/es and sie/Sie differ from the normal pronouns (sich):', de: 'Reflexivpronomen – nur 3. Person ist anders (sich):', table: [['Person', 'Akkusativ', 'Dativ'], ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er / sie / es', 'sich', 'sich'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sich', 'sich']] },
      { en: 'Common reflexive verbs: sich freuen (auf/über), sich treffen, sich interessieren für, sich ärgern über, sich beeilen, sich erinnern an, sich fühlen, sich entschuldigen, sich anmelden, sich ausruhen, sich setzen, sich waschen, sich verabreden, sich bewerben.', de: 'Häufig: sich freuen, sich treffen, sich interessieren, sich ärgern, sich beeilen, sich erinnern, sich fühlen, sich anmelden, sich ausruhen, sich bewerben …' },
      { en: 'With a body part or object the pronoun is dative: Ich wasche **mir** die Hände. Ich putze **mir** die Zähne.', de: 'Mit Körperteil/Objekt Dativ: Ich wasche **mir** die Hände.' }],
    [['Ich freue mich auf das Wochenende.', 'I\'m looking forward to the weekend.'], ['Wir treffen uns um acht.', 'We\'re meeting at eight.'], ['Beeil dich!', 'Hurry up!']],
    [['Ich freue mir.', 'Ich freue mich.', 'Accusative pronoun: mich.', 'Akkusativ: mich.'], ['Er freut ihn.', 'Er freut sich.', 'Third person: sich.', '3. Person: sich.']]);

  add('g_praep_verb', 'A2.1', T('Verbs with prepositions', 'Verben mit Präpositionen'),
    T('Many verbs come with a fixed preposition – learn them together: warten auf + Akk., Angst haben vor + Dat.', 'Viele Verben haben eine feste Präposition – zusammen lernen: warten auf + Akk., Angst haben vor + Dat.'),
    [{ en: 'The most important ones:', de: 'Die wichtigsten:', table: [['Verb', 'Kasus', 'Beispiel'], ['warten auf', 'Akk.', 'Ich warte auf den Bus.'], ['sich freuen auf', 'Akk.', 'Ich freue mich auf den Urlaub. (future)'], ['sich freuen über', 'Akk.', 'Ich freue mich über das Geschenk. (now/past)'], ['sich interessieren für', 'Akk.', 'Er interessiert sich für Sport.'], ['denken an', 'Akk.', 'Ich denke an dich.'], ['sich ärgern über', 'Akk.', 'Sie ärgert sich über den Lärm.'], ['sprechen über / mit', 'Akk. / Dat.', 'Wir sprechen über die Arbeit / mit dem Chef.'], ['sich erinnern an', 'Akk.', 'Erinnerst du dich an mich?'], ['Angst haben vor', 'Dat.', 'Sie hat Angst vor Hunden.'], ['träumen von', 'Dat.', 'Ich träume von einem Haus.'], ['telefonieren mit', 'Dat.', 'Ich telefoniere mit meiner Mutter.']] },
      { en: 'Questions and answers about things: **wo(r)- + preposition** / **da(r)- + preposition**: Worauf wartest du? – Auf den Bus. Ich warte schon lange **darauf**. For people: Auf wen wartest du? – Auf Maria.', de: 'Fragen/Antworten bei Sachen: **wo(r)-** / **da(r)-**: Worauf wartest du? – Darauf. Bei Personen: Auf wen …?' }],
    [['Worauf freust du dich? – Auf die Ferien.', 'What are you looking forward to? – The holidays.'], ['Hast du Angst vor dem Arzt?', 'Are you afraid of the doctor?']],
    [['Ich warte für den Bus.', 'Ich warte auf den Bus.', 'warten auf.', 'warten auf.'], ['Ich interessiere mich auf Musik.', 'Ich interessiere mich für Musik.', 'sich interessieren für.', 'sich interessieren für.']]);

  add('g_adjektiv', 'A2.1', T('Adjective endings', 'Adjektivendungen'),
    T('After der/die/das: -e (singular nominative, fem./neut. accusative), otherwise -en. After ein: the adjective shows the gender (-er, -e, -es).', 'Nach der/die/das: -e oder -en. Nach ein: das Adjektiv zeigt das Genus (-er, -e, -es).'),
    [{ en: 'After the definite article (A2.1) – the article already shows the gender, so the adjective just adds -e or -en:', de: 'Nach dem bestimmten Artikel (A2.1):', table: [['', 'masc.', 'fem.', 'neut.', 'plural'], ['Nom.', 'der neu**e** Tisch', 'die neu**e** Lampe', 'das neu**e** Bett', 'die neu**en** Stühle'], ['Akk.', 'den neu**en** Tisch', 'die neu**e** Lampe', 'das neu**e** Bett', 'die neu**en** Stühle'], ['Dat.', 'dem neu**en** Tisch', 'der neu**en** Lampe', 'dem neu**en** Bett', 'den neu**en** Stühlen']] },
      { en: 'After ein/kein/mein (A2.2) – "ein" does not show the gender in three places, so the adjective does it (-er, -es):', de: 'Nach ein/kein/mein (A2.2) – das Adjektiv zeigt das Genus (-er, -es):', table: [['', 'masc.', 'fem.', 'neut.', 'plural (keine)'], ['Nom.', 'ein neu**er** Tisch', 'eine neu**e** Lampe', 'ein neu**es** Bett', 'keine neu**en** Stühle'], ['Akk.', 'einen neu**en** Tisch', 'eine neu**e** Lampe', 'ein neu**es** Bett', 'keine neu**en** Stühle'], ['Dat.', 'einem neu**en** Tisch', 'einer neu**en** Lampe', 'einem neu**en** Bett', 'keinen neu**en** Stühlen']] },
      { en: 'Shortcut: if the article word ends in -r, -e, -s (der, die, das), the adjective takes -e; after dem, den, der (dat.) and in the plural: -en.', de: 'Merkhilfe: Nach dem, den, der (Dativ) und im Plural fast immer -en.' }],
    [['Der neue Kollege ist nett.', 'The new colleague is nice.'], ['Ich suche einen kleinen Tisch.', 'I\'m looking for a small table.'], ['Das ist ein schönes Kleid.', 'That is a beautiful dress.']],
    [['der neuen Tisch (Nom.)', 'der neue Tisch', 'Nominative after der: -e.', 'Nominativ nach der: -e.'], ['ein neue Tisch', 'ein neuer Tisch', 'After ein the adjective shows masculine: -er.', 'Nach ein: -er.']]);

  add('g_konnektor', 'A2.1', T('deshalb, trotzdem, dann', 'deshalb, trotzdem, dann'),
    T('deshalb (so/that\'s why) and trotzdem (anyway/still) are in position 1 – the verb follows immediately.', 'deshalb und trotzdem stehen auf Position 1 – danach kommt sofort das Verb.'),
    [{ en: 'These words count as position 1, so the subject goes after the verb:', de: 'Diese Wörter sind Position 1, das Subjekt steht nach dem Verb:', table: [['Satz 1', 'Pos. 1', 'Verb', 'Rest'], ['Es regnet.', 'Deshalb', 'bleiben', 'wir zu Hause.'], ['Ich bin müde.', 'Trotzdem', 'gehe', 'ich ins Kino.'], ['Zuerst frühstücke ich.', 'Dann', 'fahre', 'ich zur Arbeit.']] },
      { en: 'Compare: **weil** = reason (verb at the end) · **deshalb** = consequence (verb next) · **trotzdem** = unexpected consequence · **obwohl** (B1) = although.', de: '**weil** = Grund (Verb am Ende) · **deshalb** = Folge (Verb direkt danach) · **trotzdem** = Gegensatz.' }],
    [['Ich habe Fieber, deshalb bleibe ich im Bett.', 'I have a fever, so I\'m staying in bed.'], ['Das Wetter ist schlecht. Trotzdem gehen wir spazieren.', 'The weather is bad. We\'re going for a walk anyway.']],
    [['Deshalb ich bleibe zu Hause.', 'Deshalb bleibe ich zu Hause.', 'Verb right after deshalb.', 'Verb direkt nach deshalb.']]);

  add('g_konjunktiv', 'A2.1', T('Konjunktiv II (würde, hätte, wäre, könnte)', 'Konjunktiv II'),
    T('Use würde + infinitive for wishes and unreal ideas; hätte, wäre, könnte, sollte directly. It makes requests polite.', 'würde + Infinitiv für Wünsche und Irreales; hätte, wäre, könnte, sollte direkt. Macht Bitten höflich.'),
    [{ en: 'The forms you need:', de: 'Die wichtigen Formen:', table: [['', 'würde', 'hätte', 'wäre', 'könnte', 'sollte'], ['ich', 'würde', 'hätte', 'wäre', 'könnte', 'sollte'], ['du', 'würdest', 'hättest', 'wärst', 'könntest', 'solltest'], ['er/sie', 'würde', 'hätte', 'wäre', 'könnte', 'sollte'], ['wir', 'würden', 'hätten', 'wären', 'könnten', 'sollten'], ['ihr', 'würdet', 'hättet', 'wärt', 'könntet', 'solltet'], ['sie/Sie', 'würden', 'hätten', 'wären', 'könnten', 'sollten']] },
      { en: 'Uses: **polite request** – Könnten Sie mir helfen? · **wish** – Ich hätte gern einen Kaffee. Ich würde gern reisen. · **advice** – Du solltest zum Arzt gehen. An deiner Stelle würde ich … · **unreal condition** – Wenn ich reich wäre, würde ich ein Haus kaufen.', de: '**Höflich**: Könnten Sie …? · **Wunsch**: Ich hätte gern … · **Rat**: Du solltest … · **Irreal**: Wenn ich reich wäre, würde ich …' },
      { en: 'Watch the umlaut: hatte (past) ≠ hätte (would have), war ≠ wäre, wurde ≠ würde, konnte ≠ könnte.', de: 'Achtung Umlaut: hatte ≠ hätte, war ≠ wäre, wurde ≠ würde, konnte ≠ könnte.' }],
    [['Könnten Sie das bitte wiederholen?', 'Could you repeat that, please?'], ['Wenn ich Zeit hätte, würde ich mehr lesen.', 'If I had time, I would read more.'], ['Du solltest mehr schlafen.', 'You should sleep more.']],
    [['Wenn ich reich war, …', 'Wenn ich reich wäre, …', 'Unreal → wäre (with umlaut).', 'Irreal → wäre.'], ['Ich würde haben mehr Zeit.', 'Ich hätte mehr Zeit.', 'Use hätte/wäre directly, not würde haben/sein.', 'hätte/wäre direkt.']]);

  // ===================== A2.2 =====================
  add('g_relativ', 'A2.2', T('Relative clauses', 'Relativsätze'),
    T('The relative pronoun (der, die, das …) agrees with the noun in gender and takes the case of its role in the relative clause. Verb at the end.', 'Das Relativpronomen richtet sich im Genus nach dem Nomen und im Kasus nach seiner Rolle im Relativsatz. Verb am Ende.'),
    [{ en: 'Relative pronouns – mostly like der/die/das:', de: 'Relativpronomen – fast wie der/die/das:', table: [['', 'masc.', 'fem.', 'neut.', 'plural'], ['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', '**den**', 'die', 'das', 'die'], ['Dativ', '**dem**', '**der**', '**dem**', '**denen**']] },
      { en: 'How to find the case: make a simple sentence. Der Mann wohnt neben mir → **der** (subject). Ich habe **den** Film gesehen → der Film, **den** ich gesehen habe. Ich helfe **dem** Kollegen → der Kollege, **dem** ich helfe. With a preposition: das Hotel, **in dem** wir gewohnt haben.', de: 'Kasus finden: einfachen Satz bilden. Der Mann wohnt … → **der**. Ich habe den Film gesehen → **den**. Mit Präposition: das Hotel, **in dem** …' }],
    [['Das ist die Frau, die neben mir wohnt.', 'That\'s the woman who lives next to me.'], ['Der Film, den wir gesehen haben, war gut.', 'The film we saw was good.'], ['Das ist der Freund, mit dem ich Deutsch lerne.', 'That\'s the friend I learn German with.']],
    [['Der Film, der ich gesehen habe …', 'Der Film, den ich gesehen habe …', 'ich habe den Film gesehen → accusative.', 'Akkusativ → den.'], ['Der Mann, der wohnt neben mir', 'Der Mann, der neben mir wohnt', 'Verb at the end.', 'Verb am Ende.']]);

  add('g_passiv', 'A2.2', T('Passive (wird gemacht)', 'Passiv'),
    T('Passive = werden (position 2) + past participle at the end. The action is important, not the person.', 'Passiv = werden (Position 2) + Partizip II am Ende. Die Handlung ist wichtig, nicht die Person.'),
    [{ en: 'werden in the present + participle:', de: 'werden im Präsens + Partizip II:', table: [['', 'werden', 'Beispiel'], ['ich', 'werde', 'Ich werde abgeholt.'], ['du', 'wirst', 'Du wirst gefragt.'], ['er/sie/es', 'wird', 'Das Paket wird geliefert.'], ['wir', 'werden', 'Wir werden eingeladen.'], ['ihr', 'werdet', 'Ihr werdet gesucht.'], ['sie/Sie', 'werden', 'Die Briefe werden gebracht.']] },
      { en: 'Active → passive: Der Postbote **bringt** das Paket. → Das Paket **wird** (vom Postboten) **gebracht**. The person (if needed) comes with **von + dative**. Typical signs: Hier **wird** Deutsch **gesprochen**.', de: 'Aktiv → Passiv: Der Postbote bringt das Paket. → Das Paket wird gebracht. Person mit **von + Dativ**.' }],
    [['Das Paket wird morgen geliefert.', 'The parcel will be delivered tomorrow.'], ['In Deutschland wird viel Brot gegessen.', 'A lot of bread is eaten in Germany.']],
    [['Das Paket ist morgen geliefert.', 'Das Paket wird morgen geliefert.', 'Passive uses werden.', 'Passiv mit werden.'], ['Die Briefe wird abgeholt.', 'Die Briefe werden abgeholt.', 'Plural → werden.', 'Plural → werden.']]);

  add('g_zu', 'A2.2', T('zu + infinitive', 'zu + Infinitiv'),
    T('After expressions like Lust haben, vergessen, versuchen, anfangen, es ist wichtig the second verb comes at the end with zu.', 'Nach Lust haben, vergessen, versuchen, anfangen, es ist wichtig … steht das zweite Verb mit zu am Ende.'),
    [{ en: 'Typical triggers: Ich habe (keine) Lust, … · Ich habe keine Zeit, … · Vergiss nicht, … · Ich versuche, … · Ich fange an, … · Es ist wichtig/schön/schwer, … · Ich hoffe, …', de: 'Typisch: Lust haben, Zeit haben, vergessen, versuchen, anfangen, es ist wichtig/schön, hoffen …',
      table: [['Verb', 'zu-Infinitiv'], ['kochen', 'Ich habe keine Lust, heute **zu kochen**.'], ['einkaufen (separable)', 'Vergiss nicht, **einzukaufen**.'], ['anrufen', 'Ich versuche, dich morgen **anzurufen**.']] },
      { en: 'Separable verbs: zu goes between prefix and verb: an**zu**rufen, mit**zu**kommen. **No zu** after modal verbs: Ich muss kochen (not: zu kochen).', de: 'Trennbar: an**zu**rufen. **Kein zu** nach Modalverben: Ich muss kochen.' }],
    [['Es ist wichtig, viel Wasser zu trinken.', 'It\'s important to drink a lot of water.'], ['Hast du Lust, mitzukommen?', 'Do you feel like coming along?']],
    [['Ich muss zu arbeiten.', 'Ich muss arbeiten.', 'No zu after modal verbs.', 'Kein zu nach Modalverb.'], ['zu anrufen', 'anzurufen', 'Separable: zu in the middle.', 'Trennbar: zu in der Mitte.']]);

  add('g_futur', 'A2.2', T('Future (werden + infinitive)', 'Futur I'),
    T('werden (position 2) + infinitive at the end. In everyday German the present tense + a time word is often enough.', 'werden (Position 2) + Infinitiv am Ende. Im Alltag reicht oft Präsens + Zeitangabe.'),
    [{ en: 'Forms of werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.', de: 'werden: werde, wirst, wird, werden, werdet, werden.' },
      { en: 'Use it for plans and promises (Ich werde dich anrufen), predictions (Morgen wird es regnen) and assumptions (Er wird krank sein). Often simply: Morgen fahre ich nach Berlin.', de: 'Für Pläne, Versprechen, Vorhersagen, Vermutungen. Oft einfach: Morgen fahre ich nach Berlin.' }],
    [['Ich werde nächstes Jahr die B1-Prüfung machen.', 'Next year I will take the B1 exam.'], ['Morgen wird es regnen.', 'It will rain tomorrow.']],
    [['Ich werde gehe.', 'Ich werde gehen.', 'werden + infinitive.', 'werden + Infinitiv.']]);

  add('g_indefinit', 'A2.2', T('jemand, niemand, etwas, nichts, man', 'Indefinitpronomen'),
    T('jemand = somebody, niemand = nobody, etwas = something, nichts = nothing, alle = everybody, man = one/people.', 'jemand, niemand, etwas, nichts, alle, man.'),
    [{ en: 'Overview:', de: 'Übersicht:', table: [['Wort', 'meaning', 'Beispiel'], ['jemand', 'somebody', 'Ist jemand zu Hause?'], ['niemand', 'nobody', 'Niemand war da.'], ['etwas', 'something', 'Möchtest du etwas trinken?'], ['nichts', 'nothing', 'Ich habe nichts gegessen.'], ['alle', 'everybody', 'Alle sind da.'], ['man', 'one / people / you', 'Hier darf man nicht parken.'], ['einer / eine / eins', 'one (of them)', 'Ich brauche einen Stift. Hast du einen?'], ['keiner / keine / keins', 'none', 'Nein, ich habe keinen.']] }],
    [['Hast du einen Kuli? – Ja, hier ist einer.', 'Do you have a pen? – Yes, here\'s one.'], ['Man sagt, das Wetter wird morgen schön.', 'They say the weather will be nice tomorrow.']],
    [['Ich habe niemand gesehen und nicht gehört.', 'Ich habe niemanden gesehen und nichts gehört.', 'nothing = nichts.', 'nichts, nicht etwas.']]);

  A1.LESSONS = L;
  A1.LESSON_ORDER = Object.keys(L);

  // ===================== Exam guides =====================
  A1.EXAMS = [
    { id: 'a1', title: 'Goethe-Zertifikat A1: Start Deutsch 1', level: 'A1', total: T('About 80 minutes. Pass with 60 of 100 points.', 'Circa 80 Minuten. Bestanden ab 60 von 100 Punkten.'),
      parts: [
        ['Hören', '~20 min', T('3 parts: short dialogues (you hear them twice), announcements (once), phone messages (twice). Choose a/b/c or richtig/falsch.', '3 Teile: kurze Gespräche (2×), Durchsagen (1×), Telefonnachrichten (2×). a/b/c oder richtig/falsch.'),
          T('Read the questions BEFORE the recording starts. Write numbers and times down while you listen.', 'Lesen Sie die Aufgaben VOR dem Hören. Notieren Sie Zahlen und Uhrzeiten.')],
        ['Lesen', '~25 min', T('3 parts: short letters or emails (richtig/falsch), two ads – choose a or b, signs and notices (richtig/falsch).', '3 Teile: kurze Briefe/E-Mails (richtig/falsch), Anzeigen a oder b, Schilder (richtig/falsch).'),
          T('You don\'t need to understand every word. Look for the key information: times, days, places, prices.', 'Sie müssen nicht jedes Wort verstehen. Suchen Sie Zeiten, Tage, Orte, Preise.')],
        ['Schreiben', '~20 min', T('Part 1: fill in a form with 5 pieces of information. Part 2: write a short message (about 30 words) with 3 points.', 'Teil 1: Formular mit 5 Informationen. Teil 2: kurze Nachricht (circa 30 Wörter) zu 3 Punkten.'),
          T('Write about ALL three points – each one gives points. Start with "Liebe/Lieber …" or "Sehr geehrte …" and end with "Viele Grüße".', 'Schreiben Sie zu ALLEN drei Punkten. Anrede und Gruß nicht vergessen.')],
        ['Sprechen', '~15 min (group)', T('Part 1: introduce yourself (name, age, country, home, languages, job, hobby), spell a word, say a number. Part 2: ask and answer questions with a topic card. Part 3: make requests with picture cards.', 'Teil 1: sich vorstellen, buchstabieren, Zahl sagen. Teil 2: Fragen und Antworten mit Themenkarten. Teil 3: Bitten mit Bildkarten.'),
          T('Learn your introduction by heart. In Part 3 always use "bitte": "Können Sie mir bitte … geben?"', 'Lernen Sie Ihre Vorstellung auswendig. In Teil 3 immer „bitte“ sagen.')],
      ] },
    { id: 'a2', title: 'Goethe-Zertifikat A2', level: 'A2', total: T('About 105 minutes. Written parts: at least 45 of 75 points; speaking: at least 15 of 25 points.', 'Circa 105 Minuten. Schriftlich mindestens 45 von 75 Punkten, mündlich mindestens 15 von 25.'),
      parts: [
        ['Lesen', '~30 min', T('4 parts: a newspaper article, an information board (which floor/room?), an email, short ads to match to situations.', '4 Teile: Zeitungsartikel, Informationstafel, E-Mail, Anzeigen zuordnen.'),
          T('Read the questions first, then look for the matching place in the text. For ads: underline the key word in each situation (cheap, evening, children …).', 'Zuerst die Aufgaben lesen, dann im Text suchen. Bei Anzeigen das wichtigste Wort in der Situation markieren.')],
        ['Hören', '~30 min', T('4 parts: short radio texts and phone messages, everyday conversations, a matching task, a radio interview (richtig/falsch).', '4 Teile: Radiotexte und Ansagen, Alltagsgespräche, Zuordnung, Radiointerview (richtig/falsch).'),
          T('Expect "traps": the first thing you hear is often not the answer ("nicht um neun, sondern um zehn"). Listen for nicht, sondern, aber, doch.', 'Achtung Fallen: „nicht …, sondern …“. Achten Sie auf nicht, sondern, aber, doch.')],
        ['Schreiben', '~30 min', T('Part 1: a short text message (20–30 words) about 3 points. Part 2: a semi-formal email (30–40 words), e.g. to a teacher, landlord or colleague.', 'Teil 1: SMS (20–30 Wörter) zu 3 Punkten. Teil 2: halbformelle E-Mail (30–40 Wörter).'),
          T('Use connectors (weil, deshalb, aber, dann) and polite forms (Könnten Sie …? Ich würde gern …). Check the verb position in every sentence.', 'Benutzen Sie Konnektoren (weil, deshalb, aber) und höfliche Formen (Könnten Sie …?). Verbposition prüfen.')],
        ['Sprechen', '~15 min (pairs)', T('Part 1: ask and answer questions with word cards. Part 2: talk about your life with 4 prompts (about 1 minute). Part 3: plan something together (find a time, agree).', 'Teil 1: Fragen und Antworten mit Wortkarten. Teil 2: über sich erzählen (4 Punkte, circa 1 Minute). Teil 3: etwas gemeinsam planen.'),
          T('Part 3: make suggestions, react to your partner, and agree at the end ("Gut, dann treffen wir uns um …"). Keep talking – short pauses are fine.', 'Teil 3: Vorschläge machen, reagieren, am Ende einigen. Weiterreden – kurze Pausen sind okay.')],
      ] },
  ];

  // How to write an email (shown in writing tasks and the exam guide)
  A1.EMAIL_GUIDE = {
    formal: { title: T('Formal (Sie): teacher, landlord, office, company', 'Formell (Sie): Lehrer, Vermieter, Amt, Firma'),
      start: ['Sehr geehrte Damen und Herren,', 'Sehr geehrte Frau …,', 'Sehr geehrter Herr …,', 'Liebe Frau … (semi-formal)'],
      lines: ['ich schreibe Ihnen, weil …', 'Ich möchte …', 'Könnten Sie mir bitte sagen, …?', 'Leider kann ich nicht …', 'Vielen Dank für Ihre Hilfe.'],
      end: ['Mit freundlichen Grüßen', 'Viele Grüße'] },
    informal: { title: T('Informal (du): friends, family, colleagues you know well', 'Informell (du): Freunde, Familie, Kollegen'),
      start: ['Liebe Anna,', 'Lieber Paul,', 'Hallo Maria,'],
      lines: ['wie geht es dir?', 'Danke für deine Nachricht!', 'Hast du Lust, …?', 'Leider kann ich nicht kommen, weil …', 'Ich freue mich auf dich!'],
      end: ['Viele Grüße', 'Liebe Grüße', 'Bis bald!'] },
    steps: T('1. Greeting  2. Why you write  3. One or two sentences for EACH point  4. A closing sentence  5. Sign-off and your name', '1. Anrede  2. Warum Sie schreiben  3. Zu JEDEM Punkt ein bis zwei Sätze  4. Schlusssatz  5. Gruß und Name'),
  };
})();
