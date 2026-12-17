// Fragenkatalog "Familien-Spiegel" (Arbeitstitel) – Stand 17.12.2026
// type: role   = eine Person antwortet in einer zugelosten Rolle ([Rolle])
//       person = Frage über einen echten Mitspieler ([Person]), alle raten laut
//       group  = Frage an alle, wird gemeinsam besprochen
//       anon   = alle schreiben anonym auf dem Handy, Antworten werden gemischt gezeigt
//       vote   = anonyme Ja/Nein-Abstimmung
//       poll   = Festtags-Umfrage (Multiple Choice + Info danach)
// stage: 1 leicht, 2 Perspektivwechsel, 3 tief
window.QUESTIONS = [
  // ---------- Paket 1: Gute-Laune-Druck ----------
  {id:"1-01",pkg:1,stage:1,type:"role",de:"Was gehört für [Rolle] an Heiligabend auf den Tisch: etwas ganz Neues oder ein Gericht aus der Kindheit?",en:"What belongs on the table for [role] on Christmas Eve: something new or a dish from childhood?"},
  {id:"1-02",pkg:1,stage:1,type:"role",de:"Wie viele Plätzchen isst [Rolle] heimlich, bevor die Bescherung beginnt?",en:"How many cookies does [role] secretly eat before presents are opened?"},
  {id:"1-03",pkg:1,stage:1,type:"group",de:"Welches Familienrezept darf nur eine bestimmte Person zubereiten, und warum eigentlich?",en:"Which family recipe is only one person allowed to make, and why, really?"},
  {id:"1-04",pkg:1,stage:1,type:"group",de:"Wer bekommt bei euch immer das größte Stück vom Braten oder Kuchen, und warum?",en:"Who always gets the biggest piece of roast or cake in your family, and why?"},
  {id:"1-05",pkg:1,stage:2,type:"role",de:"„Nimm doch noch was!“ Welchen gut gemeinten Kommentar am Esstisch kann [Rolle] nicht mehr hören?",en:"\"Have some more!\" Which well-meant comment at the dinner table can [role] no longer stand?"},
  {id:"1-06",pkg:1,stage:1,type:"role",de:"Was war das schlimmste Geschenk, das [Rolle] je bekommen hat, und wurde es weiterverschenkt?",en:"What was the worst present [role] ever got, and was it regifted?"},
  {id:"1-07",pkg:1,stage:1,type:"group",de:"Welcher Satz fällt bei euch jedes Jahr garantiert?",en:"Which sentence is guaranteed to come up in your family every year?"},
  {id:"1-08",pkg:1,stage:1,type:"group",de:"Welches Weihnachtslied darf bei euch auf keinen Fall fehlen, und welches sollte verboten werden?",en:"Which Christmas song is a must in your family, and which should be banned?"},
  {id:"1-09",pkg:1,stage:1,type:"group",de:"Welche Panne an Weihnachten erzählt eure Familie bis heute?",en:"Which Christmas mishap does your family still talk about?"},
  {id:"1-10",pkg:1,stage:1,type:"group",de:"Erfindet eine neue Weihnachtstradition, die ab nächstem Jahr Pflicht ist.",en:"Invent a new Christmas tradition that becomes mandatory next year."},
  {id:"1-11",pkg:1,stage:2,type:"role",de:"Welche Erwartung an Weihnachten hat [Rolle] von den eigenen Eltern übernommen?",en:"Which Christmas expectation did [role] inherit from their own parents?"},
  {id:"1-12",pkg:1,stage:2,type:"role",de:"„Das haben wir schon immer so gemacht.“ Verteidige als [Rolle] eine Tradition, die du eigentlich selbst albern findest.",en:"\"We've always done it this way.\" As [role], defend a tradition you actually find silly yourself."},
  {id:"1-13",pkg:1,stage:3,type:"group",de:"Welche Tradition sollte die Familie loslassen, und welche unbedingt behalten?",en:"Which tradition should the family let go of, and which must it keep?"},
  {id:"1-14",pkg:1,stage:2,type:"role",de:"Was nervt [Rolle] an Heiligabend, schluckt es aber jedes Jahr runter?",en:"What annoys [role] on Christmas Eve that they swallow every year?"},
  {id:"1-15",pkg:1,stage:2,type:"role",de:"Welches Thema sollte an Heiligabend verboten sein, aus Sicht von [Rolle]?",en:"Which topic should be banned on Christmas Eve, from [role]'s point of view?"},
  {id:"1-16",pkg:1,stage:3,type:"anon",decoys:true,de:"Welches Thema ist bei euch so heikel, dass es nie angesprochen wird? Danach entscheidet ihr gemeinsam, ob ihr darüber sprecht.",en:"Which topic is so touchy in your family that it never gets raised? Afterwards, decide together whether to talk about it."},
  {id:"1-17",pkg:1,stage:3,type:"role",de:"Welchen Satz eines anderen Familienmitglieds würde [Rolle] an Weihnachten gern mal hören?",en:"Which sentence would [role] love to hear from another family member at Christmas?"},
  {id:"1-18",pkg:1,stage:1,type:"role",de:"Wohin würde [Rolle] an Weihnachten flüchten, wenn es erlaubt wäre?",en:"Where would [role] escape to at Christmas if they could?"},
  {id:"1-19",pkg:1,stage:2,type:"role",de:"Wie sähe für [Rolle] ein perfekter Weihnachtstag aus, ganz ohne Geschenke?",en:"What would a perfect Christmas Day look like for [role], without any presents?"},
  {id:"1-20",pkg:1,stage:3,type:"group",de:"Was darf an Weihnachten auch mal schiefgehen, ohne dass es schlimm ist?",en:"What is allowed to go wrong at Christmas without it being a big deal?"},
  {id:"1-21",pkg:1,stage:3,type:"role",de:"Wann hat sich [Rolle] an einem Weihnachtsfest einsam gefühlt, obwohl alle da waren?",en:"When did [role] feel lonely at Christmas even though everyone was there?"},
  {id:"1-22",pkg:1,stage:3,type:"role",de:"Welcher Streit an Weihnachten hängt [Rolle] bis heute nach?",en:"Which Christmas argument still weighs on [role] today?"},
  {id:"1-23",pkg:1,stage:3,type:"role",de:"Wen vermisst [Rolle] an Weihnachten am meisten? Antworten ist freiwillig.",en:"Whom does [role] miss most at Christmas? Answering is optional."},
  {id:"1-24",pkg:1,stage:2,type:"role",de:"Handy am Esstisch: Verteidige als [Rolle] in 3 Sätzen, warum das völlig in Ordnung ist.",en:"Phones at the dinner table: as [role], defend in 3 sentences why it's totally fine."},
  {id:"1-25",pkg:1,stage:2,type:"role",de:"Gendern, Jugendsprache, Anglizismen: Welches Wort der anderen Generation versteht [Rolle] nicht, und wer erklärt es?",en:"Slang and new words: which word of the other generation does [role] not get, and who explains it?"},
  {id:"1-26",pkg:1,stage:2,type:"role",de:"„Früher war alles besser.“ Nenne als [Rolle] eine Sache, die früher wirklich besser war, und eine, die heute besser ist.",en:"\"Everything was better in the old days.\" As [role], name one thing that really was better and one that is better today."},
  {id:"1-27",pkg:1,stage:2,type:"role",de:"„Die Jugend von heute …“ Vervollständige den Satz als [Rolle] einmal kritisch und einmal lobend.",en:"\"Young people today …\" As [role], finish the sentence once critically and once with praise."},
  {id:"1-28",pkg:1,stage:2,type:"role",de:"Wer hat es heute am schwersten: Schüler, Berufstätige oder Rentner? Verteidige als [Rolle] eine Gruppe, zu der du nicht gehörst.",en:"Who has it hardest today: students, workers or pensioners? As [role], defend a group you don't belong to."},
  {id:"1-29",pkg:1,stage:2,type:"role",de:"Ratschläge, die keiner hören will: Welchen gut gemeinten Tipp gibt [Rolle] jedes Jahr ungefragt?",en:"Unwanted advice: which well-meant tip does [role] give every year without being asked?"},
  {id:"1-30",pkg:1,stage:2,type:"role",de:"Braten oder vegan? Überzeuge als [Rolle] die anderen vom Weihnachtsessen der Gegenpartei.",en:"Roast or vegan? As [role], convince the others of the other side's Christmas dinner."},
  {id:"1-31",pkg:1,stage:2,type:"role",de:"Klimaschutz unterm Weihnachtsbaum: echter Baum, Plastikbaum oder gar keiner? Überzeuge als [Rolle] die anderen.",en:"Climate at Christmas: real tree, plastic tree or none at all? Convince the others as [role]."},
  {id:"1-32",pkg:1,stage:2,type:"vote",de:"Wer räumt nach dem Essen eigentlich auf? Stimmt anonym ab: Ist die Arbeit bei euch fair verteilt?",en:"Who actually tidies up after dinner? Vote anonymously: is the work fairly shared in your family?"},
  {id:"1-33",pkg:1,stage:3,type:"group",de:"Streitet euch 60 Sekunden in euren getauschten Rollen über ein echtes Familienthema. Danach sagt jeder, was er Neues verstanden hat.",en:"Argue for 60 seconds in your swapped roles about a real family topic. Afterwards, everyone says what they newly understood."},
  {id:"1-34",pkg:1,stage:1,type:"role",de:"Singe oder summe 5 Sekunden ein Weihnachtslied so, wie [Rolle] es tun würde.",en:"Sing or hum a Christmas song for 5 seconds the way [role] would."},
  {id:"1-35",pkg:1,stage:1,type:"role",de:"Spiele ohne Worte vor, wie [Rolle] auf ein Paar Wollsocken als Geschenk reagiert.",en:"Act out without words how [role] reacts to a pair of wool socks as a present."},
  {id:"1-36",pkg:1,stage:1,type:"role",de:"Erzähle als [Rolle] in 30 Sekunden, wie Weihnachten „früher“ war. Die anderen rufen „Stimmt!“ oder „Erfunden!“.",en:"As [role], tell in 30 seconds what Christmas was like \"back then\". The others shout \"True!\" or \"Made up!\"."},
  {id:"1-37",pkg:1,stage:1,type:"group",de:"Die Gans kann plötzlich sprechen. Was würde sie über diese Familie sagen?",en:"The roast goose can suddenly talk. What would it say about this family?"},
  {id:"1-38",pkg:1,stage:1,type:"group",de:"Der Weihnachtsbaum führt ein geheimes Tagebuch. Was schreibt er heute Abend über seinen Schmuck und über euch?",en:"The Christmas tree keeps a secret diary. What does it write tonight about its decorations and about you?"},
  {id:"1-39",pkg:1,stage:1,type:"group",de:"Ihr seid alle 24 Stunden in einer Schneehütte eingeschneit. Wer dreht zuerst durch?",en:"You're all snowed in at a cabin for 24 hours. Who loses it first?"},
  {id:"1-40",pkg:1,stage:1,type:"group",de:"Wenn eure Familie eine Weihnachts-Streamingserie wäre, wie hieße sie?",en:"If your family were a Christmas streaming series, what would it be called?"},
  {id:"1-41",pkg:1,stage:1,type:"group",de:"Eure Familie bekommt eine eigene Briefmarke. Was ist darauf zu sehen?",en:"Your family gets its own postage stamp. What's on it?"},
  {id:"1-42",pkg:1,stage:1,type:"role",de:"[Rolle] darf eine Familienregel für einen Tag außer Kraft setzen. Welche?",en:"[Role] may suspend one family rule for a day. Which one?"},
  {id:"1-43",pkg:1,stage:1,type:"role",de:"Jeder bekommt eine Superkraft, die nur an Weihnachten funktioniert. Welche bekommt [Rolle]?",en:"Everyone gets a superpower that only works at Christmas. Which one does [role] get?"},

  // ---------- Paket 2: Nicht gesehen werden ----------
  {id:"2-01",pkg:2,stage:1,type:"person",de:"Was hat [Person] dieses Jahr Neues angefangen?",en:"What did [person] start doing this year?"},
  {id:"2-02",pkg:2,stage:1,type:"person",de:"Welches Lied, welcher Film oder welche Serie begeistert [Person] gerade?",en:"Which song, film or series is [person] excited about right now?"},
  {id:"2-03",pkg:2,stage:1,type:"person",de:"Wovor hatte [Person] als Kind am meisten Angst?",en:"What was [person] most afraid of as a child?"},
  {id:"2-04",pkg:2,stage:1,type:"person",de:"Was war der erste Berufswunsch von [Person]?",en:"What was [person]'s first dream job?"},
  {id:"2-06",pkg:2,stage:1,type:"person",de:"Womit kann man [Person] eine riesige Freude machen, die nichts kostet?",en:"How can you make [person] really happy without spending money?"},
  {id:"2-07",pkg:2,stage:1,type:"role",de:"Was weiß [Rolle] über die Jugend der anderen Generation am wenigsten?",en:"What does [role] know least about the other generation's youth?"},
  {id:"2-08",pkg:2,stage:2,type:"role",de:"Welche Frage würde [Rolle] sich von den Jüngeren wünschen?",en:"Which question would [role] love to be asked by the younger ones?"},
  {id:"2-09",pkg:2,stage:2,type:"role",de:"Welche Frage würde [Rolle] sich von den Älteren wünschen?",en:"Which question would [role] love to be asked by the older ones?"},
  {id:"2-10",pkg:2,stage:2,type:"role",de:"Worüber würde [Rolle] gern mal eine halbe Stunde erzählen dürfen, ohne unterbrochen zu werden?",en:"What would [role] love to talk about for half an hour without being interrupted?"},
  {id:"2-11",pkg:2,stage:2,type:"role",de:"Wann fühlt sich [Rolle] in der Familie übersehen?",en:"When does [role] feel overlooked in the family?"},
  {id:"2-12",pkg:2,stage:2,type:"role",de:"Was missversteht die Familie an [Rolle] am häufigsten?",en:"What does the family most often misunderstand about [role]?"},
  {id:"2-15",pkg:2,stage:3,type:"role",de:"Was beschäftigt [Rolle] gerade, wovon die Familie nichts ahnt?",en:"What is on [role]'s mind right now that the family has no idea about?"},
  {id:"2-16",pkg:2,stage:3,type:"role",de:"Was würde [Rolle] den anderen gern sagen, traut sich aber nicht?",en:"What would [role] like to tell the others but doesn't dare to?"},
  {id:"2-17",pkg:2,stage:3,type:"role",de:"Woran merkt [Rolle], dass er oder sie in der Familie wichtig ist?",en:"How can [role] tell that they matter in the family?"},

  // ---------- Paket 3: Rückblick und Ausblick ----------
  {id:"3-01",pkg:3,stage:1,type:"person",de:"Was war der schönste Moment von [Person] in diesem Jahr?",en:"What was [person]'s best moment this year?"},
  {id:"3-02",pkg:3,stage:1,type:"role",de:"Welches Foto des Jahres würde [Rolle] einrahmen?",en:"Which photo of the year would [role] frame?"},
  {id:"3-03",pkg:3,stage:1,type:"role",de:"Worüber hat [Rolle] dieses Jahr am meisten gelacht?",en:"What made [role] laugh the most this year?"},
  {id:"3-04",pkg:3,stage:1,type:"person",de:"Welche neue Sache hat [Person] dieses Jahr gelernt?",en:"What new thing did [person] learn this year?"},
  {id:"3-05",pkg:3,stage:1,type:"role",de:"Was nimmt sich [Rolle] fürs nächste Jahr vor und hält es garantiert nicht durch?",en:"What resolution will [role] make for next year and definitely not keep?"},
  {id:"3-06",pkg:3,stage:1,type:"role",de:"Welches Ereignis in der Welt hat [Rolle] dieses Jahr am meisten bewegt?",en:"Which world event moved [role] the most this year?"},
  {id:"3-08",pkg:3,stage:2,type:"role",de:"Wofür ist [Rolle] einem anderen hier am Tisch dankbar?",en:"What is [role] grateful to someone at this table for?"},
  {id:"3-09",pkg:3,stage:2,type:"role",de:"Welche Sorge nimmt [Rolle] mit ins neue Jahr?",en:"Which worry does [role] carry into the new year?"},
  {id:"3-11",pkg:3,stage:2,type:"group",de:"Was sollte die Familie nächstes Jahr gemeinsam unternehmen?",en:"What should the family do together next year?"},
  {id:"3-12",pkg:3,stage:3,type:"role",de:"Was hätte [Rolle] dieses Jahr gern anders gemacht?",en:"What would [role] have liked to do differently this year?"},
  {id:"3-13",pkg:3,stage:3,type:"group",de:"Was soll im nächsten Jahr in der Familie anders werden?",en:"What should change in the family next year?"},
];

// Fester Abschluss jeder Partie
window.CLOSING = {id:"3-14",type:"anon",stage:3,de:"Zum Abschluss: Schreib anonym einen Wunsch an die Familie fürs neue Jahr.",en:"To finish: write an anonymous wish to the family for the new year."};

// Festtags-Umfragen: niemand verliert, Ergebnis + Info danach
window.POLLS = [
  {id:"U1",de:"Wann sollte die Bescherung sein?",en:"When should presents be opened?",
   opts:{de:["Heiligabend am Abend","25. Dezember am Morgen","Erst am 6. Januar","Ist mir egal"],en:["Christmas Eve, evening","25 December, morning","Not until 6 January","I don't mind"]},
   info:{de:"In Deutschland wird meist am 24. abends beschert, in Großbritannien und den USA am Morgen des 25. In Spanien bringen traditionell die Heiligen Drei Könige am 6. Januar die Geschenke.",en:"In Germany presents are usually opened on the evening of the 24th, in Britain and the US on the morning of the 25th. In Spain, the Three Kings traditionally bring presents on 6 January."}},
  {id:"U2",de:"Wer bringt bei euch die Geschenke?",en:"Who brings the presents in your family?",
   opts:{de:["Christkind","Weihnachtsmann","Niemand, wir schenken uns direkt","Wechselt jedes Jahr"],en:["The Christ Child","Father Christmas","Nobody, we give them directly","It changes every year"]},
   info:{de:"Im Süden Deutschlands und in Österreich ist es eher das Christkind, im Norden und Osten der Weihnachtsmann. In den Niederlanden kommt Sinterklaas schon am 5. Dezember, in Italien die Hexe Befana am 6. Januar.",en:"In southern Germany and Austria it's usually the Christ Child, in the north and east Father Christmas. In the Netherlands Sinterklaas comes on 5 December, in Italy the witch Befana on 6 January."}},
  {id:"U3",de:"Was gehört an Heiligabend auf den Tisch?",en:"What belongs on the table on Christmas Eve?",
   opts:{de:["Kartoffelsalat mit Würstchen","Gans oder Ente","Fisch","Etwas ganz anderes"],en:["Potato salad with sausages","Goose or duck","Fish","Something else entirely"]},
   info:{de:"Kartoffelsalat mit Würstchen liegt in Umfragen regelmäßig vorn als häufigstes Heiligabend-Essen in Deutschland. Ein Grund: Heiligabend war früher ein Fastentag, das Festessen gab es erst am 25.",en:"In surveys, potato salad with sausages regularly comes out as the most common Christmas Eve meal in Germany. One reason: Christmas Eve used to be a day of fasting, and the feast came on the 25th."}},
  {id:"U4",de:"Echter Baum, künstlicher Baum oder gar keiner?",en:"Real tree, artificial tree or none at all?",
   opts:{de:["Echter Baum","Künstlicher Baum","Gar keiner","Etwas Selbstgebasteltes"],en:["Real tree","Artificial tree","None at all","Something home-made"]},
   info:{de:"Geschmückte Weihnachtsbäume sind seit dem 16. Jahrhundert belegt, zuerst im deutschsprachigen Raum. In England wurden sie erst in den 1840er-Jahren populär, durch Prinz Albert, den deutschen Ehemann von Königin Victoria.",en:"Decorated Christmas trees are recorded from the 16th century, first in German-speaking lands. In England they only became popular in the 1840s, thanks to Prince Albert, Queen Victoria's German husband."}},
  {id:"U5",de:"Welches Weihnachtslied geht euch am meisten ans Herz?",en:"Which Christmas song touches you most?",
   opts:{de:["Stille Nacht","O du fröhliche","Ein Popsong aus dem Radio","Ein anderes"],en:["Silent Night","O How Joyfully","A pop song from the radio","Another one"]},
   info:{de:"„Stille Nacht“ wurde an Heiligabend 1818 in Oberndorf bei Salzburg zum ersten Mal gesungen, begleitet von einer Gitarre. Heute gibt es das Lied in über 300 Sprachen und Dialekten.",en:"\"Silent Night\" was first sung on Christmas Eve 1818 in Oberndorf near Salzburg, accompanied by a guitar. Today it exists in more than 300 languages and dialects."}},
  {id:"U6",de:"Wie viele Kerzen hat ein Adventskranz?",en:"How many candles does an Advent wreath have?",
   opts:{de:["4","7","Über 20","So viele, wie man mag"],en:["4","7","More than 20","As many as you like"]},
   info:{de:"Der erste Adventskranz von 1839 hatte eine Kerze für jeden Tag bis Weihnachten: kleine rote für die Werktage und große weiße für die Sonntage. Erfunden hat ihn der Hamburger Theologe Johann Hinrich Wichern für die Kinder in seinem Rauhen Haus.",en:"The first Advent wreath, in 1839, had a candle for every day until Christmas: small red ones for weekdays and large white ones for Sundays. It was invented by the Hamburg theologian Johann Hinrich Wichern for the children in his care."}},
  {id:"U7",de:"Warum trägt der Weihnachtsmann Rot?",en:"Why does Father Christmas wear red?",
   opts:{de:["Wegen einer Getränkewerbung","Wegen des Bischofsgewands des Heiligen Nikolaus","Zufall","Keine Ahnung"],en:["Because of a soft-drink advert","Because of St Nicholas's bishop's robes","Pure chance","No idea"]},
   info:{de:"Ein verbreiteter Mythos: Rote Weihnachtsmänner gab es schon lange vor der berühmten Getränkewerbung ab 1931. Das Rot geht auf das Bischofsgewand des Heiligen Nikolaus zurück, die Werbung hat das Bild nur weltweit verbreitet.",en:"A popular myth: red Santas existed long before the famous soft-drink adverts from 1931. The red goes back to St Nicholas's bishop's robes; the adverts only spread the image worldwide."}},
  {id:"U8",de:"Welches Fest anderer Kulturen würdet ihr gern einmal mitfeiern?",en:"Which festival of another culture would you like to join once?",
   opts:{de:["Chanukka","Diwali","Chinesisches Neujahr","Das Zuckerfest"],en:["Hanukkah","Diwali","Chinese New Year","Eid al-Fitr"]},
   info:{de:"Viele Kulturen feiern in der dunklen Jahreszeit ein Lichterfest. Chanukka dauert acht Tage, an jedem Abend wird ein Licht mehr angezündet. Diwali, das hinduistische Lichterfest, fällt meist in den Oktober oder November.",en:"Many cultures celebrate a festival of light in the dark season. Hanukkah lasts eight days, with one more light lit each evening. Diwali, the Hindu festival of lights, usually falls in October or November."}},
];

// Fremdantworten für anonyme Runden, damit man bei kleinen Gruppen nicht errät, wer was schrieb
window.DECOYS = {
  de:["Geld","Politik","Wer wie viel im Haushalt hilft","Alte Geschichten aus der Kindheit","Erbschaft","Beruf und Zukunftspläne","Wer wen öfter besucht"],
  en:["Money","Politics","Who helps how much at home","Old stories from childhood","Inheritance","Jobs and future plans","Who visits whom more often"]
};

// Erinnerungsrunden: eine liebe Person, die nicht mehr da ist, spielt mit. [Name] = ihr Name.
// tone "light" = heiter-erinnernd, "warm" = berührend (höchstens eine pro Spiel, gegen Ende)
window.MEMORY_QS = [
  {id:"M01",tone:"light",de:"Was hätte [Name] zu diesem Festessen gesagt?",en:"What would [Name] have said about this festive meal?"},
  {id:"M02",tone:"light",de:"Welchen typischen Spruch hätte [Name] heute Abend gebracht?",en:"What typical saying would [Name] have come out with tonight?"},
  {id:"M03",tone:"light",de:"Was hätte sich [Name] dieses Jahr unbedingt zu Weihnachten gewünscht?",en:"What would [Name] have absolutely wanted for Christmas this year?"},
  {id:"M04",tone:"light",de:"Worüber hätte sich [Name] an unserem Fest heute am meisten amüsiert?",en:"What would [Name] have found funniest about our celebration today?"},
  {id:"M05",tone:"light",de:"Welches Lied hätte [Name] heute angestimmt, ob wir wollten oder nicht?",en:"Which song would [Name] have started singing today, whether we liked it or not?"},
  {id:"M06",tone:"light",de:"Was hätte [Name] dazu gesagt, dass wir heute mit Handys am Tisch spielen?",en:"What would [Name] have said about us playing with phones at the table today?"},
  {id:"M07",tone:"light",de:"Welche Geschichte von früher hätte [Name] heute zum hundertsten Mal erzählt?",en:"Which old story would [Name] have told for the hundredth time today?"},
  {id:"M08",tone:"light",de:"Was hätte [Name] vom Festessen auf keinen Fall angerührt?",en:"What on the festive table would [Name] never have touched?"},
  {id:"M09",tone:"warm",de:"Was würde [Name] uns heute wünschen?",en:"What would [Name] wish for us today?"},
  {id:"M10",tone:"warm",de:"Worauf wäre [Name] bei uns heute besonders stolz?",en:"What would [Name] be especially proud of in us today?"},
  {id:"M11",tone:"warm",de:"Welchen Rat hätte [Name] uns fürs neue Jahr mitgegeben?",en:"What advice would [Name] have given us for the new year?"},
  {id:"M12",tone:"warm",de:"Was hat uns [Name] mitgegeben, das wir heute noch weitertragen?",en:"What did [Name] pass on to us that we still carry today?"}
];
