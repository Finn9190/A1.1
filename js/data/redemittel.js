// Useful phrases (Redemittel) by situation. [German, English]
window.A1 = window.A1 || {};

A1.PHRASEBOOK = [
  // ---------- A1 ----------
  { id: 'gruss', level: 'A1.1', icon: '👋', title: { en: 'Hello and goodbye', de: 'Begrüßen und verabschieden' }, phrases: [
    ['Guten Morgen! / Guten Tag! / Guten Abend!', 'Good morning / Hello / Good evening'], ['Hallo! / Hi!', 'Hi (informal)'], ['Wie geht es Ihnen? – Danke, gut. Und Ihnen?', 'How are you? (formal) – Fine, thanks. And you?'],
    ['Wie geht\'s? – Es geht. / Nicht so gut.', 'How are things? – OK. / Not so good.'], ['Auf Wiedersehen! / Tschüss!', 'Goodbye (formal / informal)'], ['Bis morgen! / Bis bald!', 'See you tomorrow / soon'], ['Schönes Wochenende!', 'Have a nice weekend!']] },
  { id: 'vorstellen', level: 'A1.1', icon: '🙋', title: { en: 'Introducing yourself', de: 'Sich vorstellen' }, phrases: [
    ['Ich heiße … / Mein Name ist …', 'My name is …'], ['Ich komme aus … und wohne jetzt in …', 'I come from … and now live in …'], ['Ich bin … Jahre alt.', 'I am … years old.'],
    ['Ich spreche …, ein bisschen Englisch und ein bisschen Deutsch.', 'I speak …, a little English and a little German.'], ['Ich bin … von Beruf. / Ich arbeite als …', 'I am a … by profession. / I work as …'],
    ['Ich bin verheiratet und habe zwei Kinder.', 'I am married and have two children.'], ['Mein Hobby ist … / Ich … gern.', 'My hobby is … / I like …']] },
  { id: 'verstehen', level: 'A1.1', icon: '❓', title: { en: 'When you don\'t understand', de: 'Wenn Sie nicht verstehen' }, phrases: [
    ['Wie bitte?', 'Pardon?'], ['Entschuldigung, das verstehe ich nicht.', 'Sorry, I don\'t understand that.'], ['Können Sie das bitte wiederholen?', 'Can you repeat that, please?'],
    ['Sprechen Sie bitte langsamer.', 'Please speak more slowly.'], ['Was bedeutet …?', 'What does … mean?'], ['Wie schreibt man das?', 'How do you spell that?'], ['Können Sie das bitte buchstabieren?', 'Can you spell that, please?']] },
  { id: 'einkaufen', level: 'A1.1', icon: '🛒', title: { en: 'Shopping', de: 'Einkaufen' }, phrases: [
    ['Was kostet das? / Wie viel kostet das?', 'How much is it?'], ['Ich hätte gern ein Kilo Äpfel.', 'I\'d like a kilo of apples.'], ['Haben Sie … auch in Größe 40?', 'Do you have … in size 40?'],
    ['Kann ich mit Karte bezahlen?', 'Can I pay by card?'], ['Das nehme ich.', 'I\'ll take it.'], ['Nein danke, ich schaue nur.', 'No thanks, I\'m just looking.'], ['Wo finde ich …?', 'Where can I find …?']] },
  { id: 'cafe', level: 'A1.1', icon: '☕', title: { en: 'Café and restaurant', de: 'Im Café und Restaurant' }, phrases: [
    ['Ist hier noch frei?', 'Is this seat free?'], ['Die Speisekarte, bitte.', 'The menu, please.'], ['Ich nehme … / Ich hätte gern …', 'I\'ll have … / I\'d like …'],
    ['Einen Kaffee, bitte.', 'A coffee, please.'], ['Die Rechnung, bitte. / Ich möchte bezahlen.', 'The bill, please.'], ['Zusammen oder getrennt?', 'Together or separately?'], ['Stimmt so.', 'Keep the change.']] },
  { id: 'weg', level: 'A1.1', icon: '🗺️', title: { en: 'Asking for and giving directions', de: 'Nach dem Weg fragen' }, phrases: [
    ['Entschuldigung, wie komme ich zum Bahnhof / zur Post?', 'Excuse me, how do I get to the station / post office?'], ['Gibt es hier in der Nähe eine Apotheke?', 'Is there a pharmacy nearby?'],
    ['Gehen Sie geradeaus.', 'Go straight on.'], ['Gehen Sie die erste Straße links / die zweite Straße rechts.', 'Take the first street on the left / second on the right.'],
    ['Sie fahren drei Stationen mit dem Bus / mit der U-Bahn.', 'You go three stops by bus / underground.'], ['Ist das weit? – Nein, nur fünf Minuten zu Fuß.', 'Is it far? – No, only five minutes on foot.'], ['Tut mir leid, ich bin nicht von hier.', 'Sorry, I\'m not from here.']] },
  { id: 'termin', level: 'A1.1', icon: '📅', title: { en: 'Making an appointment', de: 'Einen Termin machen' }, phrases: [
    ['Ich hätte gern einen Termin.', 'I\'d like an appointment.'], ['Haben Sie am Montag Zeit?', 'Do you have time on Monday?'], ['Geht es um 10 Uhr?', 'Is 10 o\'clock OK?'],
    ['Ja, das passt. / Nein, da kann ich leider nicht.', 'Yes, that suits me. / No, I can\'t then, unfortunately.'], ['Ich muss den Termin leider absagen.', 'Unfortunately I have to cancel the appointment.'], ['Können wir den Termin verschieben?', 'Can we move the appointment?']] },
  { id: 'arzt', level: 'A1.2', icon: '🩺', title: { en: 'At the doctor\'s', de: 'Beim Arzt' }, phrases: [
    ['Was fehlt Ihnen?', 'What\'s wrong with you?'], ['Ich habe Kopfschmerzen / Bauchschmerzen / Fieber.', 'I have a headache / stomach ache / fever.'], ['Mein Rücken tut weh. / Meine Füße tun weh.', 'My back hurts. / My feet hurt.'],
    ['Seit wann haben Sie die Schmerzen? – Seit drei Tagen.', 'Since when have you had the pain? – For three days.'], ['Ich brauche eine Krankmeldung.', 'I need a sick note.'], ['Wie oft muss ich die Tabletten nehmen?', 'How often do I have to take the tablets?'], ['Gute Besserung!', 'Get well soon!']] },
  { id: 'einladung', level: 'A1.2', icon: '🎉', title: { en: 'Invitations and congratulations', de: 'Einladen und gratulieren' }, phrases: [
    ['Ich lade dich zu meiner Party ein.', 'I\'m inviting you to my party.'], ['Hast du am Samstag Zeit?', 'Are you free on Saturday?'], ['Gern, ich komme!', 'Gladly, I\'ll come!'],
    ['Tut mir leid, ich kann leider nicht.', 'Sorry, I can\'t, unfortunately.'], ['Herzlichen Glückwunsch zum Geburtstag!', 'Happy birthday!'], ['Alles Gute!', 'All the best!'], ['Frohe Weihnachten! / Frohes neues Jahr!', 'Merry Christmas! / Happy New Year!']] },
  // ---------- A2 ----------
  { id: 'vorschlag', level: 'A2.1', icon: '💡', title: { en: 'Making suggestions', de: 'Vorschläge machen' }, phrases: [
    ['Wie wäre es mit Samstag?', 'How about Saturday?'], ['Wollen wir zusammen ins Kino gehen?', 'Shall we go to the cinema together?'], ['Wir könnten auch in den Park gehen.', 'We could also go to the park.'],
    ['Hast du Lust, …?', 'Do you feel like …?'], ['Ich schlage vor, dass wir um acht gehen.', 'I suggest that we go at eight.'], ['Was hältst du davon?', 'What do you think of that?']] },
  { id: 'reagieren', level: 'A2.1', icon: '👍', title: { en: 'Agreeing and saying no', de: 'Zustimmen und ablehnen' }, phrases: [
    ['Gute Idee! / Das klingt gut!', 'Good idea! / That sounds good!'], ['Einverstanden. / Okay, so machen wir es.', 'Agreed. / OK, let\'s do that.'], ['Da hast du recht.', 'You\'re right.'],
    ['Das geht leider nicht, weil …', 'Unfortunately that doesn\'t work because …'], ['Am Montag kann ich nicht. Geht es auch am Dienstag?', 'I can\'t on Monday. Is Tuesday possible too?'], ['Ich bin nicht sicher.', 'I\'m not sure.'], ['Das finde ich nicht so gut.', 'I don\'t think that\'s so good.']] },
  { id: 'meinung', level: 'A2.1', icon: '💭', title: { en: 'Giving your opinion and reasons', de: 'Meinung sagen und begründen' }, phrases: [
    ['Ich finde, dass …', 'I think that …'], ['Ich glaube, … / Ich denke, …', 'I believe … / I think …'], ['Meiner Meinung nach ist …', 'In my opinion … is …'],
    ['Das ist wichtig, weil …', 'That\'s important because …'], ['Ein Vorteil ist … Ein Nachteil ist …', 'One advantage is … A disadvantage is …'], ['Zum Beispiel …', 'For example …'], ['Deshalb …', 'That\'s why …']] },
  { id: 'erzaehlen', level: 'A2.1', icon: '🗣️', title: { en: 'Talking about yourself (exam part 2)', de: 'Über sich erzählen (Prüfung Teil 2)' }, phrases: [
    ['Ich möchte etwas über … erzählen.', 'I\'d like to tell you something about …'], ['Normalerweise … / Meistens …', 'Normally … / Mostly …'], ['Am Wochenende … / In meiner Freizeit …', 'At the weekend … / In my free time …'],
    ['Früher habe ich …, heute …', 'I used to …, today …'], ['Letztes Jahr bin ich nach … gefahren.', 'Last year I went to …'], ['Am liebsten … / Besonders gern …', 'Most of all I like … / I especially like …'], ['In meinem Land …', 'In my country …']] },
  { id: 'rat', level: 'A2.2', icon: '🤝', title: { en: 'Asking for and giving advice', de: 'Um Rat fragen und Rat geben' }, phrases: [
    ['Was soll ich machen?', 'What should I do?'], ['Was würdest du an meiner Stelle machen?', 'What would you do in my place?'], ['Du solltest zum Arzt gehen.', 'You should go to the doctor.'],
    ['An deiner Stelle würde ich …', 'If I were you, I would …'], ['Du könntest … / Wie wäre es, wenn du …?', 'You could … / How about if you …?'], ['Am besten …', 'The best thing is …']] },
  { id: 'beschwerde', level: 'A2.2', icon: '📣', title: { en: 'Complaining politely', de: 'Sich beschweren' }, phrases: [
    ['Ich möchte mich beschweren.', 'I\'d like to make a complaint.'], ['Leider funktioniert … nicht.', 'Unfortunately … doesn\'t work.'], ['Die Lieferung ist nicht angekommen.', 'The delivery hasn\'t arrived.'],
    ['Ich hätte gern mein Geld zurück.', 'I\'d like my money back.'], ['Könnten Sie das bitte reparieren / umtauschen?', 'Could you repair / exchange it, please?'], ['Ich erwarte eine schnelle Lösung.', 'I expect a quick solution.']] },
  { id: 'entschuldigen', level: 'A2.1', icon: '🙏', title: { en: 'Apologising', de: 'Sich entschuldigen' }, phrases: [
    ['Entschuldigung, dass ich zu spät komme.', 'Sorry I\'m late.'], ['Das tut mir sehr leid.', 'I\'m very sorry.'], ['Das war keine Absicht.', 'That wasn\'t on purpose.'],
    ['Kein Problem. / Das macht nichts.', 'No problem. / That doesn\'t matter.'], ['Ich hoffe, du bist nicht böse.', 'I hope you\'re not angry.']] },
  { id: 'telefon', level: 'A2.1', icon: '📞', title: { en: 'On the phone', de: 'Am Telefon' }, phrases: [
    ['Guten Tag, hier spricht … / Mein Name ist …', 'Hello, this is …'], ['Kann ich bitte mit Frau … sprechen?', 'Can I speak to Ms … please?'], ['Ich rufe an, weil …', 'I\'m calling because …'],
    ['Können Sie mich bitte zurückrufen?', 'Can you call me back, please?'], ['Ich verstehe Sie schlecht. Können Sie lauter sprechen?', 'I can\'t hear you well. Can you speak louder?'], ['Vielen Dank, auf Wiederhören!', 'Thank you, goodbye! (on the phone)']] },
  { id: 'planen', level: 'A2.1', icon: '🗓️', title: { en: 'Planning together (exam part 3)', de: 'Gemeinsam planen (Prüfung Teil 3)' }, phrases: [
    ['Wann hast du Zeit?', 'When are you free?'], ['Am Vormittag habe ich einen Termin, aber am Nachmittag geht es.', 'In the morning I have an appointment, but the afternoon works.'], ['Passt dir Freitag um drei?', 'Does Friday at three suit you?'],
    ['Wer kauft …? / Wer bringt … mit?', 'Who buys …? / Who brings …?'], ['Ich kümmere mich um …', 'I\'ll take care of …'], ['Gut, dann treffen wir uns um … vor dem …', 'Good, then we\'ll meet at … in front of …']] },
  { id: 'bewerbung', level: 'A2.1', icon: '💼', title: { en: 'Work and job applications', de: 'Arbeit und Bewerbung' }, phrases: [
    ['Ich interessiere mich für die Stelle als …', 'I\'m interested in the position as …'], ['Ich habe … Jahre als … gearbeitet.', 'I worked as … for … years.'], ['Ich kann gut mit Kunden umgehen.', 'I\'m good with customers.'],
    ['Ich kann ab … anfangen.', 'I can start from …'], ['Wie sind die Arbeitszeiten?', 'What are the working hours?'], ['Vielen Dank für die Einladung zum Vorstellungsgespräch.', 'Thank you for the invitation to the interview.']] },
  { id: 'email_formal', level: 'A2.1', icon: '✉️', title: { en: 'Formal email', de: 'Formelle E-Mail' }, phrases: [
    ['Sehr geehrte Damen und Herren,', 'Dear Sir or Madam,'], ['Sehr geehrte Frau Weber, / Sehr geehrter Herr Weber,', 'Dear Ms / Mr Weber,'], ['ich schreibe Ihnen, weil …', 'I am writing to you because …'],
    ['Könnten Sie mir bitte mitteilen, …?', 'Could you please let me know …?'], ['Ich würde mich über eine Antwort freuen.', 'I would be glad to receive an answer.'], ['Vielen Dank im Voraus.', 'Thank you in advance.'], ['Mit freundlichen Grüßen', 'Kind regards']] },
  { id: 'email_informal', level: 'A1.2', icon: '💌', title: { en: 'Informal email or message', de: 'Informelle E-Mail oder Nachricht' }, phrases: [
    ['Liebe Anna, / Lieber Paul, / Hallo Maria,', 'Dear Anna / Dear Paul / Hi Maria'], ['wie geht es dir? Mir geht es gut.', 'How are you? I\'m fine.'], ['Danke für deine Nachricht!', 'Thanks for your message!'],
    ['Ich schreibe dir, weil …', 'I\'m writing because …'], ['Schreib mir bald!', 'Write soon!'], ['Ich freue mich auf dich!', 'I look forward to seeing you!'], ['Viele Grüße / Liebe Grüße / Bis bald!', 'Best wishes / Love / See you soon!']] },
  { id: 'zeit_a2', level: 'A2.2', icon: '⏳', title: { en: 'Telling a story in order', de: 'Etwas der Reihe nach erzählen' }, phrases: [
    ['Zuerst … / Am Anfang …', 'First … / At the beginning …'], ['Dann … / Danach …', 'Then … / After that …'], ['Später … / Am Ende …', 'Later … / In the end …'],
    ['Als ich in … ankam, …', 'When I arrived in …, …'], ['Plötzlich …', 'Suddenly …'], ['Zum Schluss …', 'Finally …']] },
];

// Which phrase groups help with which task
A1.PHRASE_HELP = {
  write: ['email_informal', 'email_formal'],
  plan: ['vorschlag', 'reagieren', 'planen'],
  monolog: ['erzaehlen', 'meinung'],
  topic: ['verstehen'],
};
