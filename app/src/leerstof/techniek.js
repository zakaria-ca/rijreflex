// Rijhulpsystemen, aanhanger en lading, pech en ongevallen, zuinig rijden. Sleutels 176-207.
export default [
  {
    id: 22,
    slug: 'rijhulpsystemen',
    title: 'Rijhulpsystemen en techniek',
    short: 'Rijhulp',
    intro:
      'Moderne auto’s helpen je met remmen, sturen en afstand houden. Maar jij blijft de bestuurder.',
    sections: [
      {
        heading: 'Systemen die helpen',
        text: 'Noodremhulp remt als er een botsing dreigt. Adaptieve cruise control (ACC) houdt afstand tot je voorligger. Een rijstrookassistent helpt je tussen de strepen te blijven en dodehoekdetectie waarschuwt als er iemand naast je rijdt. Verkeersbordherkenning toont de limiet op je dashboard.',
      },
      {
        heading: 'Jij blijft verantwoordelijk',
        text: 'Rijhulpsystemen kunnen zich vergissen. Een vuile camera, regen, sneeuw of vage strepen maken ze minder betrouwbaar. Blijf zelf kijken, houd je handen aan het stuur en volg de borden langs de weg.',
      },
      {
        heading: 'Snelheidsassistent (ISA)',
        text: 'Nieuwe auto’s hebben sinds 7 juli 2024 een intelligente snelheidsassistent (ISA). Die waarschuwt als je harder rijdt dan de limiet. Je kunt ISA uitzetten, maar bij elke nieuwe rit staat hij weer aan.',
      },
      {
        heading: 'ABS en controlelampjes',
        text: 'Met ABS kun je bij een noodstop vol remmen en toch sturen. Rem dan krachtig door, ook als het pedaal trilt. Gaat er tijdens het rijden een rood lampje branden, zoals voor de oliedruk of de remmen? Stop dan zo snel als het veilig kan.',
      },
    ],
    remember: [
      'Rijhulpsystemen helpen, maar jij blijft verantwoordelijk.',
      'Vuil, regen of sneeuw kan camera’s en sensoren storen.',
      'ABS: bij een noodstop krachtig blijven remmen en sturen.',
      'Rood lampje op het dashboard: stop zo snel als het veilig kan.',
    ],
    recall: {
      prompt: 'Waarom mag je niet blind vertrouwen op een rijstrookassistent?',
      explanation:
        'Het systeem ziet strepen soms niet, bijvoorbeeld bij regen, sneeuw of werkzaamheden. Ik blijf zelf sturen en opletten.',
    },
    questions: [
      {
        key: 176,
        prompt: 'Je auto heeft adaptieve cruise control (ACC). Wat doet dat systeem?',
        choices: [
          'Het houdt automatisch afstand tot de auto voor je',
          'Het stuurt de auto zelf door bochten',
          'Het parkeert de auto',
        ],
        answer: 0,
        explanation:
          'ACC past je snelheid aan zodat je afstand houdt tot je voorligger. Je moet zelf blijven opletten en ingrijpen.',
        hint: 'Adaptief betekent: het past zich aan.',
      },
      {
        key: 177,
        prompt:
          'Het sneeuwt. Op je dashboard staat dat een camera of sensor geblokkeerd is. Wat doe je?',
        choices: [
          'Ik rijd extra oplettend, de systemen werken nu misschien niet',
          'Ik rijd harder, de auto remt toch zelf',
          'Ik negeer de melding',
        ],
        answer: 0,
        explanation:
          'Een geblokkeerde camera of sensor kan betekenen dat noodremhulp en andere systemen niet werken. Rijd extra oplettend en maak de sensor schoon als dat veilig kan.',
        hint: 'Wat kan een systeem nog als het niets ziet?',
      },
      {
        key: 178,
        prompt: 'Het bord langs de weg geeft 50 aan, maar je dashboard toont 70. Welke limiet geldt?',
        choices: [
          '50 km/u, van het bord langs de weg',
          '70 km/u, wat de auto aangeeft',
          'Het gemiddelde: 60 km/u',
        ],
        answer: 0,
        explanation: 'Verkeersbordherkenning kan zich vergissen. Het bord langs de weg geldt.',
        hint: 'Wat gaat voor: het bord of je auto?',
      },
      {
        key: 179,
        prompt: 'Kun je de intelligente snelheidsassistent (ISA) in een nieuwe auto uitzetten?',
        choices: [
          'Ja, maar bij elke nieuwe rit staat hij weer aan',
          'Nee, nooit',
          'Ja, en dan blijft hij altijd uit',
        ],
        answer: 0,
        explanation:
          'Je kunt ISA tijdens een rit uitzetten. Als je de auto opnieuw start, staat het systeem weer aan.',
        hint: 'Wat gebeurt er als je de auto opnieuw start?',
      },
      {
        key: 180,
        prompt: 'Je moet een noodstop maken in een auto met ABS. Hoe rem je?',
        choices: [
          'Zo krachtig mogelijk en blijven remmen, ook als het pedaal trilt',
          'Pompend, steeds even los en weer in',
          'Zacht, zodat de wielen niet blokkeren',
        ],
        answer: 0,
        explanation:
          'ABS voorkomt dat je wielen blokkeren. Rem krachtig door, ook als het pedaal trilt. Je kunt dan nog sturen.',
        hint: 'Wat doet ABS al voor je?',
      },
      {
        key: 181,
        prompt: 'Tijdens het rijden gaat het rode oliedruklampje branden. Wat doe je?',
        choices: [
          'Ik stop zo snel als het veilig kan en zet de motor uit',
          'Ik rijd door tot ik thuis ben',
          'Ik geef extra gas',
        ],
        answer: 0,
        explanation:
          'Een rood lampje betekent een ernstig probleem. Zonder oliedruk kan de motor kapotgaan. Stop zo snel als het veilig kan.',
        hint: 'Wat betekent een rood lampje meestal?',
      },
      {
        key: 182,
        prompt: 'Je auto heeft noodremhulp. Wat betekent dat voor jou?',
        choices: [
          'Ik houd gewoon afstand; het systeem is een vangnet',
          'Ik kan dichter achter mijn voorligger rijden',
          'Ik hoef in de file niet meer zelf te remmen',
        ],
        answer: 0,
        explanation:
          'Noodremhulp grijpt pas in als het bijna te laat is en werkt niet altijd. Houd dus gewoon afstand en rem zelf.',
        hint: 'Is een vangnet bedoeld om op te leunen?',
      },
      {
        key: 183,
        prompt:
          'Je dodehoekdetectie geeft geen waarschuwing. Je wilt van rijstrook wisselen. Wat doe je?',
        choices: [
          'Ik kijk toch zelf in mijn spiegels en over mijn schouder',
          'Ik wissel meteen, het systeem ziet alles',
          'Ik geef pas richting aan als ik al wissel',
        ],
        answer: 0,
        explanation:
          'Ook dodehoekdetectie kan iets missen, zoals een snelle motor. Kijk zelf voordat je wisselt.',
        hint: 'Ziet een systeem altijd alles?',
      },
    ],
  },
  {
    id: 23,
    slug: 'aanhanger-en-lading',
    title: 'Aanhanger, lading en slepen',
    short: 'Aanhanger',
    intro:
      'Met een aanhanger of zware lading verandert je auto. Hij wordt langer en zwaarder en remt slechter.',
    sections: [
      {
        heading: 'Wat mag met rijbewijs B?',
        text: 'Met rijbewijs B mag je een aanhanger tot 750 kilogram trekken. Een zwaardere aanhanger mag ook, als auto en aanhanger samen niet meer dan 3500 kilogram wegen. Met de extra code 96 mag de combinatie tot 4250 kilogram wegen. Voor zwaardere combinaties heb je rijbewijs BE nodig. Je rekent met de toegestane maximummassa.',
      },
      {
        heading: 'Rijden met een aanhanger',
        text: 'Met een aanhanger mag je op autosnelwegen en autowegen maximaal 90 km/u en elders buiten de bebouwde kom 80 km/u. Je remweg is langer en je hebt meer ruimte nodig in bochten. Kies bij invoegen en inhalen een grotere opening.',
      },
      {
        heading: 'Lading',
        text: 'Zet lading altijd goed vast, ook in de auto. Losse spullen vliegen bij een noodstop naar voren. Leg zware dingen laag en boven de as van de aanhanger. Lading mag je zicht, kenteken en verlichting niet blokkeren.',
      },
      {
        heading: 'Slepen',
        text: 'Moet je een auto slepen? Dan mogen de voertuigen maximaal vijf meter uit elkaar zijn. In de gesleepte auto zit iemand die stuurt en remt. Spreek vooraf tekens af.',
      },
    ],
    remember: [
      'Rijbewijs B: aanhanger tot 750 kg, of zwaarder als het geheel maximaal 3500 kg weegt.',
      'Met aanhanger: 90 km/u op snelweg en autoweg, 80 elders buiten de kom.',
      'Zet lading vast. Zwaar laag en boven de as.',
      'Slepen: maximaal 5 meter tussen de voertuigen.',
    ],
    recall: {
      prompt: 'Hoe hard mag je met een aanhanger op de autosnelweg en waarom rijd je anders?',
      explanation:
        'Maximaal 90 km/u. Mijn combinatie is langer en zwaarder, dus ik heb een langere remweg en meer ruimte nodig.',
    },
    questions: [
      {
        key: 184,
        prompt: 'Je rijdt met een aanhanger op de autosnelweg. Hoe hard mag je maximaal?',
        choices: ['80 km/u', '90 km/u', '100 km/u'],
        answer: 1,
        explanation:
          'Met een aanhanger mag je op autosnelwegen en autowegen maximaal 90 km/u, ook als er voor auto’s meer mag.',
        hint: 'Het is minder dan 100 en meer dan 80.',
      },
      {
        key: 185,
        prompt:
          'Je rijdt met een aanhanger op een gewone weg buiten de bebouwde kom. Hoe hard mag je maximaal?',
        choices: ['60 km/u', '80 km/u', '90 km/u'],
        answer: 1,
        explanation:
          'Op gewone wegen buiten de bebouwde kom is het met aanhanger maximaal 80 km/u. De 90 geldt alleen op autosnelwegen en autowegen.',
        hint: 'Op welke wegen geldt 90 voor een aanhanger?',
      },
      {
        key: 186,
        prompt:
          'Je auto heeft een toegestane maximummassa van 1800 kg en je aanhanger van 1500 kg. Mag je deze combinatie met rijbewijs B besturen?',
        choices: [
          'Ja, samen is het niet meer dan 3500 kg',
          'Nee, de aanhanger is zwaarder dan 750 kg',
          'Alleen met rijbewijs BE',
        ],
        answer: 0,
        explanation:
          'Een aanhanger zwaarder dan 750 kg mag met rijbewijs B als de combinatie niet meer dan 3500 kg weegt. Hier is dat 3300 kg.',
        hint: 'Tel de toegestane maximummassa’s op.',
      },
      {
        key: 187,
        prompt:
          'Je auto en je aanhanger hebben elk een toegestane maximummassa van 2000 kg. Je hebt rijbewijs B zonder code 96. Mag je deze combinatie besturen?',
        choices: [
          'Ja, met rijbewijs B mag alles tot 4250 kg',
          'Nee, daarvoor heb ik code 96 of rijbewijs BE nodig',
          'Ja, als ik langzaam rijd',
        ],
        answer: 1,
        explanation:
          'Zonder code 96 mag de combinatie niet meer dan 3500 kg wegen. Met code 96 mag het tot 4250 kg.',
        hint: 'Wat is de grens voor rijbewijs B zonder extra code?',
      },
      {
        key: 188,
        prompt: 'Hoe leg je zware lading in je aanhanger?',
        choices: ['Laag en boven de as', 'Zo hoog mogelijk achterin', 'Los, zodat het kan schuiven'],
        answer: 0,
        explanation: 'Zware lading laag en boven de as maakt de aanhanger stabiel. Zet alles goed vast.',
        hint: 'Wat maakt een aanhanger stabiel?',
      },
      {
        key: 189,
        prompt: 'Je sleept een auto met pech. Hoe ver mogen de voertuigen maximaal uit elkaar zijn?',
        choices: ['2 meter', '5 meter', '10 meter'],
        answer: 1,
        explanation:
          'Bij het slepen zitten er maximaal vijf meter tussen de voertuigen. In de gesleepte auto zit iemand die stuurt en remt.',
        hint: 'Het is ongeveer één autolengte.',
      },
      {
        key: 190,
        prompt: 'Op de achterbank ligt een losse, zware tas. Wat doe je?',
        choices: [
          'Ik zet hem vast of leg hem in de kofferbak',
          'Niets, het is maar een korte rit',
          'Ik leg hem op de hoedenplank',
        ],
        answer: 0,
        explanation:
          'Bij een noodstop vliegen losse spullen met grote kracht naar voren. Zet ze vast of leg ze in de kofferbak.',
        hint: 'Wat gebeurt er met losse spullen bij een noodstop?',
      },
      {
        key: 191,
        prompt: 'Je rijdt voor het eerst met een aanhanger en moet invoegen. Waar let je op?',
        choices: [
          'Ik kies een grotere opening, want mijn combinatie is langer en trekt trager op',
          'Ik voeg in zoals altijd',
          'Ik voeg pas aan het einde van de invoegstrook in',
        ],
        answer: 0,
        explanation:
          'Met een aanhanger ben je langer en trek je trager op. Kies daarom een grotere opening.',
        hint: 'Wat verandert er met een aanhanger achter je auto?',
      },
    ],
  },
  {
    id: 24,
    slug: 'pech-en-ongevallen',
    title: 'Pech en ongevallen',
    short: 'Pech en ongeval',
    intro:
      'Pech of een ongeluk komt altijd onverwacht. Als je weet wat je moet doen, blijf je rustiger.',
    sections: [
      {
        heading: 'Pech langs de weg',
        text: 'Zet de auto zo ver mogelijk van de rijbaan. Waarschuw ander verkeer met je alarmlichten of met een gevarendriehoek op ongeveer 30 meter achter de auto. Een gevarendriehoek is in Nederland niet verplicht, een veiligheidshesje ook niet, maar allebei zijn ze slim om bij je te hebben.',
      },
      {
        heading: 'Bij een ongeval',
        text: 'Stop, zet je alarmlichten aan en zorg eerst voor je eigen veiligheid. Bel 112 als er gewonden zijn of als er gevaar is. Wegrijden na een ongeval waarbij je betrokken bent, is strafbaar.',
      },
      {
        heading: 'Eerste hulp',
        text: 'Verplaats een gewonde niet, tenzij er direct gevaar is, zoals brand of aankomend verkeer. Stel de gewonde gerust, houd die warm en volg de aanwijzingen van de meldkamer.',
      },
      {
        heading: 'Schade regelen',
        text: 'Bij blikschade vul je samen het Europees schadeformulier in. Maak foto’s en noteer kentekens en de gegevens van getuigen. Onderteken alleen wat klopt.',
      },
    ],
    remember: [
      'Pech: de auto zo ver mogelijk van de rijbaan en alarmlichten aan.',
      'Ongeval: eerst je eigen veiligheid, daarna 112 bij gewonden of gevaar.',
      'Nooit doorrijden na een ongeval waarbij je betrokken bent.',
      'Blikschade: samen het Europees schadeformulier invullen.',
    ],
    recall: {
      prompt: 'Wat doe je als eerste als je bij een ongeval stopt?',
      explanation:
        'Ik zorg dat ik veilig sta met de alarmlichten aan, kijk of er gevaar is en bel 112 als er gewonden zijn.',
    },
    questions: [
      {
        key: 192,
        prompt:
          'Je krijgt pech op een gewone weg buiten de bebouwde kom. Je auto staat deels op de rijbaan. Hoe waarschuw je ander verkeer?',
        choices: [
          'Met de alarmlichten of een gevarendriehoek op ongeveer 30 meter',
          'Niet, anderen zien de auto wel',
          'Door alleen de motorkap open te zetten',
        ],
        answer: 0,
        explanation:
          'Waarschuw met je alarmlichten of met een gevarendriehoek op ongeveer 30 meter achter de auto. Zet de auto zo ver mogelijk van de rijbaan.',
        hint: 'Hoe zie je van ver dat er iets aan de hand is?',
      },
      {
        key: 193,
        prompt: 'Is een gevarendriehoek in Nederland verplicht in je auto?',
        choices: [
          'Nee, maar het is slim om er een te hebben',
          'Ja, anders krijg je een boete',
          'Alleen op de snelweg',
        ],
        answer: 0,
        explanation:
          'In Nederland is een gevarendriehoek niet verplicht. Je kunt ook je alarmlichten gebruiken. In sommige andere landen is hij wel verplicht.',
        hint: 'Je kunt ook op een andere manier waarschuwen.',
      },
      {
        key: 194,
        prompt: 'Je komt als eerste bij een ongeval. Wat doe je eerst?',
        choices: [
          'Meteen naar de gewonde rennen',
          'Veilig stoppen en mijn alarmlichten aanzetten',
          'Foto’s maken voor de verzekering',
        ],
        answer: 1,
        explanation:
          'Eerst zorg je dat je zelf geen slachtoffer wordt. Stop veilig en zet de alarmlichten aan. Kijk daarna naar gevaar en gewonden.',
        hint: 'Wie kan er niet meer helpen als die zelf gewond raakt?',
      },
      {
        key: 195,
        prompt: 'Een gewonde ligt op de weg. Er is geen gevaar van verkeer of brand. Wat doe je?',
        choices: [
          'Niet verplaatsen, 112 bellen en de gewonde geruststellen',
          'De gewonde snel naar de berm slepen',
          'De gewonde laten opstaan om te kijken of het gaat',
        ],
        answer: 0,
        explanation:
          'Verplaatsen kan letsel erger maken. Laat de gewonde liggen, bel 112 en stel die gerust tot de hulpdiensten er zijn.',
        hint: 'Wanneer verplaats je een gewonde wel?',
      },
      {
        key: 196,
        prompt:
          'Je rijdt bij het parkeren tegen een geparkeerde auto. Er is niemand in de buurt. Wat doe je?',
        choices: [
          'Ik rijd weg, het is maar een kras',
          'Ik zorg dat de eigenaar mij kan bereiken, bijvoorbeeld via de politie',
          'Ik kom morgen terug om te kijken',
        ],
        answer: 1,
        explanation:
          'Doorrijden na een ongeval is strafbaar. Zorg dat de eigenaar weet wie je bent, bijvoorbeeld door de politie te bellen.',
        hint: 'Mag je wegrijden na een ongeval waarbij je betrokken bent?',
      },
      {
        key: 197,
        prompt:
          'Je hebt een aanrijding met alleen blikschade. Wat vul je samen met de andere bestuurder in?',
        choices: [
          'Het Europees schadeformulier',
          'Een aangifte bij de gemeente',
          'Niets, de verzekering regelt alles',
        ],
        answer: 0,
        explanation:
          'Met het Europees schadeformulier leggen jullie samen vast wat er gebeurd is. Dat helpt de verzekeraars.',
        hint: 'Welk formulier is voor schade tussen twee voertuigen?',
      },
      {
        key: 198,
        prompt:
          'De andere bestuurder wil dat je een schadeformulier tekent waarop staat dat jij schuldig bent. Dat klopt niet. Wat doe je?',
        choices: [
          'Ik teken alleen wat klopt en schrijf mijn eigen kant op',
          'Ik teken om ruzie te voorkomen',
          'Ik gooi het formulier weg',
        ],
        answer: 0,
        explanation:
          'Met je handtekening ga je akkoord met wat er staat. Teken alleen wat klopt en noteer jouw kant van het verhaal.',
        hint: 'Wat betekent jouw handtekening?',
      },
      {
        key: 199,
        prompt: 'Bij een ongeval is iemand gewond. Welk nummer bel je?',
        choices: ['112', '0900-8844', '1-1-8'],
        answer: 0,
        explanation: '112 is het alarmnummer voor spoed. 0900-8844 is voor de politie zonder spoed.',
        hint: 'Het alarmnummer is in heel Europa hetzelfde.',
      },
    ],
  },
  {
    id: 25,
    slug: 'zuinig-rijden',
    title: 'Milieu en zuinig rijden',
    short: 'Zuinig rijden',
    intro: 'Zuinig rijden is goed voor het milieu en je portemonnee, en vaak ook veiliger.',
    sections: [
      {
        heading: 'Rustig en vooruitkijkend',
        text: 'Kijk ver vooruit en laat op tijd het gas los als je moet stoppen. Zo rol je uit en hoef je minder te remmen. Rijd zo veel mogelijk met een gelijkmatige snelheid.',
      },
      {
        heading: 'Schakel vroeg',
        text: 'Schakel bij een handgeschakelde auto vroeg op, rond 2000 tot 2500 toeren. Rijd in de hoogste versnelling die nog soepel loopt.',
      },
      {
        heading: 'Auto en banden',
        text: 'Controleer regelmatig je bandenspanning. Te zachte banden kosten brandstof en grip. Haal een lege dakkoffer en zware spullen uit de auto. Zet de motor uit als je lang stilstaat en het veilig kan.',
      },
      {
        heading: 'Elektrisch en milieuzones',
        text: 'Een elektrische auto wint energie terug als je op tijd het gas loslaat. Veel steden hebben een milieuzone waar oudere, vervuilende auto’s niet in mogen. Controleer vooraf of jouw auto de zone in mag.',
      },
    ],
    remember: [
      'Kijk vooruit en rol uit in plaats van hard te remmen.',
      'Schakel vroeg op en rijd in een hoge versnelling.',
      'Controleer je bandenspanning regelmatig.',
      'Let op milieuzones in steden.',
    ],
    recall: {
      prompt: 'Noem drie manieren om zuiniger te rijden.',
      explanation:
        'Ik kijk ver vooruit en rol uit, ik schakel vroeg op en ik houd mijn banden op de juiste spanning.',
    },
    questions: [
      {
        key: 200,
        prompt: 'Verderop springt een verkeerslicht op rood. Wat is het zuinigst?',
        choices: [
          'Op tijd het gas loslaten en uitrollen',
          'Gas houden en op het laatst hard remmen',
          'Snel optrekken om nog door te kunnen',
        ],
        answer: 0,
        explanation:
          'Door op tijd het gas los te laten, gebruik je minder brandstof en hoef je minder hard te remmen.',
        hint: 'Waar verspil je energie: bij gas geven of bij uitrollen?',
      },
      {
        key: 201,
        prompt: 'Wanneer schakel je op voor zuinig rijden?',
        choices: ['Rond 2000 tot 2500 toeren', 'Pas bij 4000 toeren', 'Zo laat mogelijk'],
        answer: 0,
        explanation:
          'Vroeg opschakelen houdt het toerental laag. Zo verbruikt de motor minder brandstof.',
        hint: 'Een laag toerental is zuiniger.',
      },
      {
        key: 202,
        prompt: 'Wat is het gevolg van een te lage bandenspanning?',
        choices: ['Meer verbruik en minder grip', 'Minder verbruik', 'Een kortere remweg'],
        answer: 0,
        explanation:
          'Zachte banden hebben meer weerstand, slijten sneller en geven minder grip. Controleer de spanning regelmatig.',
        hint: 'Hoe rolt een zachte bal?',
      },
      {
        key: 203,
        prompt: 'Er staat al weken een lege dakkoffer op je auto. Wat doe je?',
        choices: [
          'Ik haal hem eraf, hij kost brandstof',
          'Ik laat hem zitten, dat maakt niets uit',
          'Ik rijd harder om de luchtweerstand te verminderen',
        ],
        answer: 0,
        explanation: 'Een dakkoffer geeft veel luchtweerstand. Haal hem eraf als je hem niet gebruikt.',
        hint: 'Wat doet een dakkoffer met de luchtweerstand?',
      },
      {
        key: 204,
        prompt: 'Je staat lang stil voor een open brug. Wat is zuinig én veilig?',
        choices: [
          'De motor uitzetten als dat veilig kan',
          'Gas geven om de motor warm te houden',
          'De airco op de hoogste stand zetten',
        ],
        answer: 0,
        explanation:
          'Een draaiende motor verbruikt ook als je stilstaat. Zet hem uit als je lang wacht en het veilig kan.',
        hint: 'Verbruikt een stationair draaiende motor brandstof?',
      },
      {
        key: 205,
        prompt: 'Je wilt met je oude dieselauto een stad in die een milieuzone heeft. Wat doe je?',
        choices: [
          'Ik controleer vooraf of mijn auto de zone in mag',
          'Milieuzones gelden alleen voor vrachtauto’s',
          'Ik rijd erin, er wordt toch niet gecontroleerd',
        ],
        answer: 0,
        explanation:
          'In veel milieuzones mogen oudere dieselauto’s niet komen. Controleer het vooraf om een boete te voorkomen.',
        hint: 'Voor welke auto’s zijn milieuzones vaak bedoeld?',
      },
      {
        key: 206,
        prompt: 'Wat is naast brandstof besparen een voordeel van vooruitkijkend rijden?',
        choices: [
          'Je rijdt rustiger en veiliger',
          'Je bent altijd sneller op je bestemming',
          'Je auto heeft geen onderhoud meer nodig',
        ],
        answer: 0,
        explanation:
          'Wie ver vooruitkijkt, ziet situaties eerder aankomen. Je hoeft minder vaak hard te remmen en rijdt rustiger.',
        hint: 'Wat heb je aan meer tijd om te reageren?',
      },
      {
        key: 207,
        prompt: 'Je rijdt elektrisch. Hoe win je energie terug?',
        choices: [
          'Door op tijd het gas los te laten, zodat de motor afremt',
          'Door de airco aan te zetten',
          'Door hard op te trekken',
        ],
        answer: 0,
        explanation:
          'Bij het loslaten van het gas remt de elektromotor af en laadt hij de accu een beetje op.',
        hint: 'Wat gebeurt er als de elektromotor afremt?',
      },
    ],
  },
]
