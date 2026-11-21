// More A2.1 / A2.2 content: grammar points that were missing (dative verbs, possessives in the dative,
// stellen/stehen, adjective endings after ein, deshalb/trotzdem, Futur, jemand/niemand, worauf/darauf),
// extra vocabulary, listening, reading, writing and speaking tasks.
window.A1 = window.A1 || {};

(function () {
  const T = (en, de) => ({ en, de });
  const lines = (s) => s.trim().split('\n').map((l) => l.split('|'));
  const nouns = (s, level) => lines(s).forEach(([topic, art, word, plural, en, emoji]) => A1.nouns.push({ topic, art, word, plural: plural === '-' ? null : plural, en, emoji, level }));

  nouns(`
gesundheit|die|Allergie|Allergien|allergy|🤧
gesundheit|die|Grippe|-|flu|🤒
gesundheit|die|Notaufnahme|Notaufnahmen|A&E; emergency room|🚑
gesundheit|der|Krankenwagen|Krankenwagen|ambulance|🚑
gesundheit|die|Spritze|Spritzen|injection|💉
gesundheit|das|Pflegeheim|Pflegeheime|care home|🏥
wohnen|die|Nebenkostenabrechnung|Nebenkostenabrechnungen|utility bill|🧾
wohnen|der|Hausmeister|Hausmeister|caretaker|🧑‍🔧
wohnen|die|Wohngemeinschaft|Wohngemeinschaften|shared flat (WG)|🏠
wohnen|der|Umzugskarton|Umzugskartons|moving box|📦
wohnen|die|Steckdose|Steckdosen|power socket|🔌
freizeit|die|Veranstaltung|Veranstaltungen|event|🎪
freizeit|das|Ehrenamt|Ehrenämter|voluntary work|🤝
freizeit|die|Freizeit|-|free time|🎈
schule|das|Studium|Studien|university studies|🎓
schule|der|Abschluss|Abschlüsse|qualification; degree|📜
schule|die|Weiterbildung|Weiterbildungen|further training|📚
`, 'A2.1');
  nouns(`
umwelt|die|Mülltrennung|-|waste separation|♻️
umwelt|der|Strom|-|electricity|⚡
umwelt|das|Fahrrad|Fahrräder|bicycle|🚲
umwelt|das|Wetter|-|weather|🌦️
reisen|die|Buchung|Buchungen|booking|🧾
reisen|die|Stornierung|Stornierungen|cancellation|❌
reisen|der|Aufenthalt|Aufenthalte|stay|🏨
reisen|die|Sehenswürdigkeit|Sehenswürdigkeiten|sight; attraction|🗼
amt|der|Aufenthaltstitel|Aufenthaltstitel|residence permit|🪪
amt|der|Termin|Termine|appointment|📅
amt|die|Unterschrift|Unterschriften|signature|✍️
amt|das|Formular|Formulare|form|📝
beruf|die|Bewerbung|Bewerbungen|application|📄
beruf|der|Kollege|Kollegen|colleague|🧑‍💼
beruf|die|Teilzeit|-|part-time|🕐
beruf|die|Vollzeit|-|full-time|🕘
`.split('\n').filter((l) => !/\|(Fahrrad|Wetter|Sehenswürdigkeit|Termin|Unterschrift|Formular|Bewerbung|Kollege)\|/.test(l)).join('\n'), 'A2.2');

  // ---------- Template data for new grammar points ----------
  Object.assign(A1.A2T, {
    DATIV_VERBS: [
      ['Das Kleid gefällt ___ sehr gut.', 'gefallen'], ['Kannst du ___ bitte helfen?', 'helfen'], ['Gehört das Buch ___?', 'gehören'],
      ['Schmeckt ___ die Suppe?', 'schmecken'], ['Ich danke ___ für die Hilfe.', 'danken'], ['Passt ___ der Termin am Montag?', 'passen'],
      ['Wir gratulieren ___ zum Geburtstag.', 'gratulieren'], ['Ich antworte ___ morgen.', 'antworten'],
    ],
    POSS_DAT: ['Bruder', 'Schwester', 'Mutter', 'Vater', 'Sohn', 'Tochter', 'Freund', 'Freundin', 'Kollegin', 'Kind'],
    STELLEN: [
      // object, place (dative after wo / accusative after wohin), the pair
      ['die Vase', 'auf den Tisch', 'auf dem Tisch', 'stellen', 'stehen'], ['das Buch', 'ins Regal', 'im Regal', 'stellen', 'stehen'],
      ['die Jacke', 'aufs Bett', 'auf dem Bett', 'legen', 'liegen'], ['den Schlüssel', 'auf den Tisch', 'auf dem Tisch', 'legen', 'liegen'],
      ['das Kind', 'auf den Stuhl', 'auf dem Stuhl', 'setzen', 'sitzen'], ['die Flasche', 'in den Kühlschrank', 'im Kühlschrank', 'stellen', 'stehen'],
    ],
    FUTUR: ['{S} ___ nächstes Jahr die Prüfung machen.', '{S} ___ morgen früh anrufen.', '{S} ___ im Sommer nach Spanien fahren.', '{S} ___ bald eine neue Wohnung suchen.'],
  });

  // ---------- Handwritten grammar (first option correct) ----------
  A1.A21.GRAMMAR.push(
    ['g_konnektor', 'Es regnet, ___ bleiben wir zu Hause.', ['deshalb', 'trotzdem', 'weil'], 'deshalb = that\'s why (consequence). The verb comes right after it.', 'deshalb = Folge, danach das Verb'],
    ['g_konnektor', 'Ich habe Fieber. Deshalb ___ zum Arzt.', ['gehe ich', 'ich gehe', 'ich gehen'], 'After deshalb (position 1): verb, then subject.', 'Nach deshalb: Verb, dann Subjekt'],
    ['g_konnektor', 'Zuerst frühstücke ich, ___ fahre ich zur Arbeit.', ['dann', 'weil', 'denn'], 'dann = then (order of events), verb follows.', 'dann = danach'],
    ['g_dativ', 'Ich fahre mit ___ Schwester in den Urlaub.', ['meiner', 'meinem', 'meine'], 'mit + dative, die Schwester → meiner.', 'die → meiner'],
    ['g_dativ', 'Er wohnt noch bei ___ Eltern.', ['seinen', 'seine', 'seiner'], 'Dative plural: seinen Eltern.', 'Plural Dativ: seinen'],
    ['g_dativ', 'Die Tasche gehört ___. (er)', ['ihm', 'ihn', 'er'], 'gehören + dative: ihm.', 'gehören + Dativ: ihm'],
    ['g_dativ', 'Hat ___ das Essen geschmeckt? (Sie)', ['Ihnen', 'Sie', 'Ihr'], 'schmecken + dative: Ihnen.', 'schmecken + Dativ: Ihnen'],
    ['g_wechsel', 'Ich ___ die Vase auf den Tisch.', ['stelle', 'stehe', 'steht'], 'stellen (to put upright, movement → accusative).', 'stellen = Wohin?'],
    ['g_wechsel', 'Die Vase ___ jetzt auf dem Tisch.', ['steht', 'stellt', 'stellen'], 'stehen (position → dative).', 'stehen = Wo?'],
    ['g_wechsel', 'Wo ist mein Handy? – Es ___ auf dem Sofa.', ['liegt', 'legt', 'legen'], 'liegen = position.', 'liegen = Wo?'],
    ['g_praep_verb', '___ wartest du? – Auf den Bus.', ['Worauf', 'Wofür', 'Woran'], 'warten auf → worauf?', 'warten auf → worauf?'],
    ['g_praep_verb', '___ interessierst du dich? – Für Musik.', ['Wofür', 'Worauf', 'Woran'], 'sich interessieren für → wofür?', 'für → wofür?'],
    ['g_praep_verb', 'Freust du dich auf den Urlaub? – Ja, ich freue mich sehr ___.', ['darauf', 'dafür', 'daran'], 'sich freuen auf → darauf.', 'auf → darauf'],
    ['g_praep', '___ dem Essen putze ich die Zähne.', ['Nach', 'Seit', 'Bis'], 'nach + dative = after.', 'nach = danach'],
    ['g_praep', '___ einer Woche habe ich Husten.', ['Seit', 'Vor', 'Nach'], 'seit = since/for, still true now.', 'seit = bis jetzt'],
  );
  A1.A22.GRAMMAR.push(
    ['g_konnektor', 'Ich bin müde. ___ gehe ich heute Abend ins Kino.', ['Trotzdem', 'Deshalb', 'Weil'], 'trotzdem = anyway (unexpected).', 'trotzdem = Gegensatz'],
    ['g_konnektor', 'Das Wetter ist schlecht. Trotzdem ___ spazieren.', ['gehen wir', 'wir gehen', 'gehen'], 'After trotzdem: verb, then subject.', 'Nach trotzdem: Verb, Subjekt'],
    ['g_futur', 'Morgen ___ es regnen.', ['wird', 'werden', 'wurde'], 'Futur: werden + infinitive. es → wird.', 'es wird regnen'],
    ['g_futur', 'Ich ___ dich heute Abend anrufen.', ['werde', 'wird', 'würde'], 'ich werde + infinitive (promise).', 'ich werde'],
    ['g_indefinit', 'Ist ___ zu Hause? – Nein, niemand.', ['jemand', 'niemand', 'etwas'], 'jemand = somebody.', 'jemand = eine Person'],
    ['g_indefinit', 'Hast du ___ gegessen? – Nein, nichts.', ['etwas', 'nichts', 'jemand'], 'etwas = something.', 'etwas = eine Sache'],
    ['g_indefinit', 'Ich brauche einen Stift. Hast du ___?', ['einen', 'eins', 'ein'], 'der Stift → einen (accusative, standing alone).', 'der Stift → einen'],
    ['g_indefinit', 'Gibt es hier ein Café? – Ja, da vorne ist ___.', ['eins', 'ein', 'einen'], 'das Café → eins (alone, neuter).', 'das Café → eins'],
    ['g_indefinit', 'Hier darf ___ nicht parken.', ['man', 'jemand', 'niemand'], 'man = people in general.', 'man = alle Menschen'],
    ['g_adjektiv', 'Ich suche einen ___ Job.', ['neuen', 'neuer', 'neues'], 'einen + -en (accusative masculine).', 'einen neuen'],
    ['g_adjektiv', 'Das ist ein ___ Kleid!', ['schönes', 'schöne', 'schönen'], 'ein + neuter → -es.', 'ein schönes'],
    ['g_adjektiv', 'Er ist ein ___ Kollege.', ['netter', 'nette', 'netten'], 'ein + masculine nominative → -er.', 'ein netter'],
  );

  // ---------- More typed gaps ----------
  A1.A21.GAPS.push(
    ['g_konnektor', 'Ich habe keine Zeit, ___ kann ich nicht kommen.', 'deshalb / trotzdem', ['deshalb'], 'Consequence → deshalb.', 'Folge → deshalb'],
    ['g_dativ', 'Wie gefällt ___ die neue Wohnung? (du)', 'Pronomen im Dativ', ['dir'], 'gefallen + dative: dir.', 'du → dir'],
    ['g_dativ', 'Ich telefoniere jeden Tag mit ___ Mutter. (mein)', 'mein- im Dativ', ['meiner'], 'mit + dative, die Mutter → meiner.', 'meiner'],
    ['g_wechsel', 'Ich ___ das Buch ins Regal. (stellen / stehen)', 'stellen oder stehen?', ['stelle'], 'Action (wohin?) → stellen.', 'stellen'],
    ['g_praep_verb', 'Ich freue mich schon ___ die Ferien.', 'Präposition', ['auf'], 'sich freuen auf (future).', 'auf'],
  );
  A1.A22.GAPS.push(
    ['g_konnektor', 'Das Essen war kalt. ___ hat es uns geschmeckt.', 'deshalb / trotzdem', ['Trotzdem'], 'Unexpected → trotzdem.', 'trotzdem'],
    ['g_futur', 'Nächstes Jahr ___ ich die B1-Prüfung machen. (werden)', 'Futur', ['werde'], 'ich werde + infinitive.', 'werde'],
    ['g_adjektiv', 'Wir haben eine ___ Wohnung gefunden. (groß)', 'Adjektivendung nach ein', ['große'], 'eine + -e.', 'eine große'],
    ['g_adjektiv', 'Ich trage heute einen ___ Pullover. (warm)', 'Adjektivendung nach ein', ['warmen'], 'einen + -en.', 'einen warmen'],
    ['g_indefinit', 'Hat ___ meinen Schlüssel gesehen? – Nein, leider niemand.', 'jemand / niemand / etwas', ['jemand'], 'jemand = somebody.', 'jemand'],
  );

  // ---------- More listening ----------
  const iv = (id, level, topic, audio, statements) => statements.map(([q, answer, en, de], i) => ({ id: `${id}-${i + 1}`, part: 4, group: id, topic, type: 'tf', audio, q, answer, ex: T(en, de) }));
  A1.A21.HOEREN.push(
    { id: '21h3-09', part: 3, topic: 'gesundheit', type: 'mc',
      audio: [['A', 'Praxis Doktor Lang, guten Tag.'], ['B', 'Guten Tag, ich habe seit gestern starke Rückenschmerzen. Kann ich heute noch kommen?'], ['A', 'Heute ist leider alles voll. Aber morgen um acht Uhr ist noch ein Termin frei.']],
      q: 'Wann kann die Person zum Arzt kommen?', options: ['Morgen um 8 Uhr', 'Heute noch', 'Morgen am Nachmittag'], answer: 0,
      ex: T('"Heute ist alles voll" – today is full. Tomorrow at 8.', 'Heute voll, morgen um acht.') },
    { id: '21h3-10', part: 3, topic: 'schule', type: 'mc',
      audio: [['A', 'Wie war der Elternabend?'], ['B', 'Ganz gut. Die Lehrerin hat gesagt, dass unser Sohn in Mathe besser geworden ist. Aber in Deutsch soll er mehr lesen.']],
      q: 'Was soll der Sohn machen?', options: ['Mehr lesen', 'Mehr Mathe lernen', 'Weniger fernsehen'], answer: 0,
      ex: T('"in Deutsch soll er mehr lesen".', 'Er soll mehr lesen.') },
  );
  A1.A21.HOEREN.push(...iv('21h4-b', 'A2.1', 'beruf',
    [['A', 'Herr Okafor, Sie machen eine Ausbildung als Koch. Wie gefällt sie Ihnen?'], ['B', 'Sehr gut! Ich lerne jeden Tag etwas Neues. Drei Tage pro Woche arbeite ich im Restaurant, zwei Tage gehe ich in die Berufsschule.'],
      ['A', 'Was ist schwer?'], ['B', 'Die Arbeitszeiten. Am Wochenende und am Abend muss ich oft arbeiten. Deshalb habe ich wenig Zeit für meine Freunde.'],
      ['A', 'Und Ihre Pläne?'], ['B', 'Nach der Ausbildung möchte ich ein paar Jahre in einem Hotel arbeiten. Später will ich ein eigenes Restaurant haben.']],
    [['Herr Okafor geht zwei Tage pro Woche in die Berufsschule.', true, '"zwei Tage gehe ich in die Berufsschule".', 'Zwei Tage Berufsschule.'],
      ['Er arbeitet nie am Wochenende.', false, 'He often works at weekends.', 'Er arbeitet oft am Wochenende.'],
      ['Er hat wenig Zeit für seine Freunde.', true, '"Deshalb habe ich wenig Zeit für meine Freunde."', 'Wenig Zeit für Freunde.'],
      ['Nach der Ausbildung will er sofort ein Restaurant eröffnen.', false, 'First he wants to work in a hotel for some years.', 'Zuerst will er im Hotel arbeiten.'],
      ['Die Ausbildung gefällt ihm.', true, '"Sehr gut!"', '„Sehr gut!“']]));
  A1.A22.HOEREN.push(
    { id: '22h3-09', part: 3, topic: 'amt', type: 'mc',
      audio: [['A', 'Guten Tag, ich möchte meinen Pass verlängern. Was brauche ich dafür?'], ['B', 'Sie brauchen ein aktuelles Foto und Ihren alten Pass. Und Sie müssen online einen Termin machen.']],
      q: 'Was muss man zuerst machen?', options: ['Online einen Termin machen', 'Einen neuen Pass kaufen', 'Ein Formular per Post schicken'], answer: 0,
      ex: T('"Sie müssen online einen Termin machen."', 'Online einen Termin machen.') },
    { id: '22h3-10', part: 3, topic: 'umwelt', type: 'mc',
      audio: [['A', 'Wo kommt denn die Pizzaschachtel hin? In den Papiermüll?'], ['B', 'Nein, wenn sie schmutzig ist, gehört sie in den Restmüll. Nur sauberes Papier kommt in die blaue Tonne.']],
      q: 'Wohin gehört die schmutzige Pizzaschachtel?', options: ['In den Restmüll', 'In die blaue Tonne', 'In den Biomüll'], answer: 0,
      ex: T('Dirty → Restmüll (general waste). Only clean paper goes in the blue bin.', 'Schmutzig → Restmüll.') },
  );
  A1.A22.HOEREN.push(...iv('22h4-b', 'A2.2', 'umwelt',
    [['A', 'Frau Schulz, Sie leben seit einem Jahr fast ohne Plastik. Wie geht das?'], ['B', 'Am Anfang war es schwer. Jetzt kaufe ich auf dem Markt ein und nehme immer meine eigenen Taschen und Dosen mit.'],
      ['A', 'Ist das nicht teurer?'], ['B', 'Manches ist teurer, aber ich kaufe weniger. Ich würde sagen, am Ende gebe ich nicht mehr Geld aus als früher.'],
      ['A', 'Was würden Sie anderen Menschen empfehlen?'], ['B', 'Man muss nicht alles auf einmal ändern. Fangen Sie mit einer Sache an, zum Beispiel mit einer eigenen Flasche für Wasser.']],
    [['Am Anfang war es für Frau Schulz einfach.', false, '"Am Anfang war es schwer."', 'Am Anfang war es schwer.'],
      ['Sie kauft auf dem Markt ein.', true, '"Jetzt kaufe ich auf dem Markt ein".', 'Sie kauft auf dem Markt ein.'],
      ['Sie gibt jetzt viel mehr Geld aus.', false, 'She spends about the same as before.', 'Nicht mehr als früher.'],
      ['Sie findet, man soll alles sofort ändern.', false, '"Man muss nicht alles auf einmal ändern."', 'Nicht alles auf einmal.'],
      ['Sie empfiehlt eine eigene Wasserflasche.', true, '"zum Beispiel mit einer eigenen Flasche".', 'Eine eigene Flasche.']]));

  // ---------- More reading ----------
  const group = (prefix, part, topic, kind, text, qs) => qs.map(([q, opts, en, de], i) => ({ id: `${prefix}-${i + 1}`, part, group: prefix, topic, type: 'mc', kind, text, q, options: opts, answer: 0, ex: T(en, de) }));
  A1.A21.LESEN.push(...group('21l3-b', 3, 'gesundheit', 'E-Mail', 'Liebe Frau Brandt,\nleider kann ich am Mittwoch nicht zum Deutschkurs kommen. Ich muss mit meiner Tochter ins Krankenhaus, weil sie am Montag operiert wird. Ich hoffe, dass ich am Freitag wieder da bin. Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Dann kann ich zu Hause lernen.\nViele Grüße\nNadia Haddad', [
    ['Warum kommt Frau Haddad nicht zum Kurs?', ['Sie muss mit ihrer Tochter ins Krankenhaus.', 'Sie ist selbst krank.', 'Sie muss arbeiten.'], '"Ich muss mit meiner Tochter ins Krankenhaus".', 'Sie geht mit ihrer Tochter ins Krankenhaus.'],
    ['Wann möchte sie wieder in den Kurs kommen?', ['Am Freitag', 'Am Montag', 'Am Mittwoch'], '"dass ich am Freitag wieder da bin".', 'Am Freitag.'],
    ['Worum bittet sie?', ['Um die Hausaufgaben per E-Mail', 'Um einen neuen Kurs', 'Um eine Krankmeldung'], '"Könnten Sie mir bitte die Hausaufgaben … schicken?"', 'Hausaufgaben per E-Mail.'],
  ]));
  A1.A22.LESEN.push(...group('22l1-c', 1, 'freizeit', 'Zeitungsartikel', 'Nachbarn helfen Nachbarn\nIn der Gartenstraße gibt es seit einem Jahr eine besondere Idee: einen „Tauschschrank“. Er steht vor dem Haus Nummer 12. Dort können alle Bücher, Kleidung oder Spielzeug hineinlegen, die sie nicht mehr brauchen. Andere Nachbarn dürfen die Sachen kostenlos mitnehmen. Die Idee kommt von Familie Petrović, die vor zwei Jahren aus Kroatien hierhergezogen ist. „Wir wollten unsere Nachbarn kennenlernen“, sagt Ana Petrović. Inzwischen treffen sich die Nachbarn auch einmal im Monat zum Kaffeetrinken.', [
    ['Was ist ein „Tauschschrank“?', ['Ein Schrank, in dem man Sachen kostenlos tauschen kann', 'Ein Geschäft für gebrauchte Möbel', 'Ein Schrank für Werkzeug'], 'People put in things they don\'t need, others take them for free.', 'Man kann Sachen kostenlos tauschen.'],
    ['Wer hatte die Idee?', ['Eine Familie, die vor zwei Jahren hierhergezogen ist', 'Die Stadt', 'Ein Buchladen'], '"Die Idee kommt von Familie Petrović, die vor zwei Jahren … hierhergezogen ist." (relative clause)', 'Familie Petrović.'],
    ['Was machen die Nachbarn jetzt auch?', ['Sie trinken einmal im Monat zusammen Kaffee.', 'Sie verkaufen Kleidung.', 'Sie machen jede Woche ein Fest.'], '"treffen sich … einmal im Monat zum Kaffeetrinken".', 'Einmal im Monat Kaffee.'],
  ]));

  // ---------- More writing ----------
  const P = (de, en, kw) => ({ de, en, kw });
  A1.A21.MESSAGES.push(
    { id: 's2-c06', part: 1, words: '20–30', topic: 'wohnen',
      situation: T('Your neighbour Herr Klein is away. A parcel for him arrived at your flat. Write him a text message.', 'Ihr Nachbar Herr Klein ist nicht da. Ein Paket für ihn ist bei Ihnen. Schreiben Sie ihm eine SMS.'),
      points: [P('Was ist passiert?', 'What happened', 'paket|post|angenommen|bei mir'), P('Wann kann er es abholen?', 'When he can pick it up', 'abholen|abend|uhr|morgen|zu hause'), P('Etwas Freundliches', 'Something friendly', 'gern|schönen|grüße|kein problem')],
      model: 'Hallo Herr Klein, heute ist ein Paket für Sie gekommen. Ich habe es angenommen. Sie können es heute ab 18 Uhr bei mir abholen. Schönen Abend! Ihre Nachbarin Maria Kovač' },
  );
  A1.A22.MESSAGES.push(
    { id: 's2-d06', part: 2, words: '30–40', topic: 'schule',
      situation: T('You want to take a course at the adult education centre (Volkshochschule). Write an email with questions.', 'Sie möchten an der Volkshochschule einen Kurs machen. Schreiben Sie eine E-Mail mit Fragen.'),
      points: [P('Welcher Kurs und warum?', 'Which course and why', 'kurs|computer|deutsch|englisch|yoga|kochen|weil|interessiere'), P('Fragen Sie nach Zeit und Preis.', 'Ask about time and price', 'wann|uhr|abend|kostet|preis|gebühr'), P('Fragen Sie, ob man noch etwas braucht.', 'Ask whether you need anything', 'brauche|mitbringen|buch|laptop|ob')],
      model: 'Sehr geehrte Damen und Herren,\nich interessiere mich für den Computerkurs für Anfänger, weil ich für meine Arbeit besser mit dem Computer arbeiten möchte. Könnten Sie mir sagen, wann der Kurs stattfindet und was er kostet? Muss ich einen eigenen Laptop mitbringen?\nMit freundlichen Grüßen\nAndrei Popescu' },
  );

  // ---------- More speaking ----------
  A1.A21.MONOLOG.push(['beruf', 'Arbeit und Beruf', [['Was sind Sie von Beruf?', 'Your job', 'beruf|arbeite|bin'], ['Was machen Sie bei der Arbeit?', 'What you do at work', 'mache|helfe|verkaufe|koche|kunden'], ['Was gefällt Ihnen, was nicht?', 'What you like and dislike', 'gefällt|mag|nicht|leider|aber'], ['Was möchten Sie in Zukunft machen?', 'Plans for the future', 'möchte|würde|will|zukunft|später']],
    'Ich bin Verkäuferin in einem Supermarkt. Ich arbeite an der Kasse und helfe den Kunden. Mir gefallen meine Kollegen, aber die Arbeitszeiten sind nicht so gut, weil ich oft am Samstag arbeiten muss. In Zukunft möchte ich eine Weiterbildung machen.']);
  A1.A22.MONOLOG.push(['umwelt', 'Umwelt', [['Was tun Sie für die Umwelt?', 'What you do for the environment', 'trenne|fahrrad|spare|kaufe|plastik'], ['Wie ist das in Ihrem Land?', 'How it is in your country', 'land|heimat|bei uns'], ['Was ist schwierig?', 'What is difficult', 'schwer|schwierig|teuer|zeit'], ['Was sollte man noch tun?', 'What people should do', 'sollte|könnte|man|würde']],
    'Ich trenne meinen Müll und fahre oft mit dem Fahrrad. In meinem Land gibt es noch nicht so viel Mülltrennung. Manchmal ist es schwierig, weil Bio-Produkte teurer sind. Man sollte weniger Plastik kaufen und mehr mit dem Bus fahren.']);
  A1.A21.PLAN.push(['schule', T('Your neighbour\'s child needs help with homework. Plan together when you can help.', 'Das Kind Ihrer Nachbarin braucht Hilfe bei den Hausaufgaben. Planen Sie zusammen, wann Sie helfen können.'),
    'Kannst du am Montag helfen? – Am Montag arbeite ich bis sechs. Wie wäre es mit Dienstag? – Dienstag passt mir gut. Dann mache ich Mathe mit ihm. – Super, und ich übe am Donnerstag Deutsch mit ihm.']);
  A1.A22.PLAN.push(['umwelt', T('Your house wants to clean up the courtyard together. Plan the day: when, who does what, what you need.', 'Ihr Haus möchte zusammen den Hof aufräumen. Planen Sie: wann, wer macht was, was brauchen Sie?'),
    'Wollen wir den Hof am Samstag aufräumen? – Gute Idee, aber lieber am Nachmittag. – Einverstanden, um zwei Uhr. Wer bringt die Müllsäcke mit? – Das mache ich. Und du könntest Kaffee und Kuchen organisieren. – Gern!']);
  A1.A21.TOPIC_CARDS.push(['gesundheit', 'Gesundheit', 'Arztbesuch', 'Wann warst du das letzte Mal beim Arzt?', 'Vor zwei Monaten. Ich hatte eine Erkältung.', 'arzt']);
  A1.A22.TOPIC_CARDS.push(['amt', 'Ämter', 'Formular', 'Hast du schon einmal ein Formular auf Deutsch ausgefüllt?', 'Ja, beim Bürgeramt. Das war schwierig.', 'formular']);
})();
