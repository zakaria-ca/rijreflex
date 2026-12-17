export const lessons = [
  {
    title: 'Voorrang op kruispunten',
    intro: 'Een fietser komt van rechts uit een smalle straat. Hoe bepaal je wie er eerst mag?',
    sections: [
      {
        heading: 'Kijk eerst naar de weg',
        text: 'Neem gas terug en kijk of je de kruising vrij kunt maken. Let op aanwijzingen, verkeerslichten, borden en haaientanden. Zie je haaientanden op jouw weghelft? Geef dan voorrang aan bestuurders op de kruisende weg, van beide kanten.',
      },
      {
        heading: 'Wie komt er van rechts?',
        text: 'Op een gelijkwaardig kruispunt geef je als automobilist voorrang aan bestuurders van rechts. Ook iemand die fietst is een bestuurder. De breedte van de straat en de grootte van het voertuig spelen geen rol.',
      },
      {
        heading: 'Let op twee uitzonderingen',
        text: 'Zonder andere voorrangsregeling gaat een tram ook van links voor. En kom je van een onverharde weg, zoals een zandweg? Dan geef je bestuurders op de verharde weg van beide kanten voorrang.',
      },
    ],
    questions: [
      {
        prompt:
          'Je rijdt rechtdoor op een gelijkwaardig kruispunt. Van rechts komt een fietser uit een smallere straat. Wie gaat eerst?',
        choices: ['Jij, want je rijdt rechtdoor', 'De fietser', 'Jij, want jouw straat is breder'],
        answer: 1,
        explanation:
          'Ook een fietser is een bestuurder. Op dit gelijkwaardige kruispunt geef je de fietser van rechts voorrang, ongeacht de breedte van de straat.',
      },
      {
        prompt:
          'Je nadert haaientanden. Op de kruisende weg komt alleen van links een auto aan. Er zijn geen verkeerslichten. Wat doe je?',
        choices: [
          'Ik geef de auto voorrang',
          'Ik rijd eerst omdat ik van rechts kom',
          'Ik stop en rijd dan vóór de auto langs',
        ],
        answer: 0,
        explanation:
          'Haaientanden gelden voor bestuurders op de kruisende weg uit beide richtingen. De auto van links moet ongehinderd verder kunnen.',
      },
      {
        prompt:
          'Je komt van een onverharde zandweg. Van links nadert een motor op de asfaltweg die je wilt oversteken. Er zijn geen borden of lichten. Wie gaat eerst?',
        choices: [
          'Jij, omdat je van rechts komt',
          'Degene die het eerst bij de kruising is',
          'De motorrijder',
        ],
        answer: 2,
        explanation:
          'Vanuit een onverharde weg geef je voorrang aan bestuurders op de verharde weg. De motor komt weliswaar van links, maar rijdt op asfalt.',
      },
      {
        prompt: 'Op een gelijkwaardig kruispunt kruist een tram van links jouw route. Wie gaat voor?',
        choices: ['Jij, omdat je van rechts komt', 'De tram', 'De tram, maar alleen als hij belt'],
        answer: 1,
        explanation:
          'Op een gelijkwaardig kruispunt heeft een tram ook van links voorrang. Daarvoor hoeft de bestuurder geen belsignaal te geven.',
      },
    ],
  },
  {
    title: 'Afslaan en oversteken',
    intro: 'Je wilt rechtsaf. De weg voor je is vrij, maar wie kan er nog naast en achter je rijden?',
    sections: [
      {
        heading: 'Kijk langs je auto',
        text: 'Kijk in je spiegels, geef op tijd richting aan en controleer je dode hoek. Sla je af? Laat verkeer dat op dezelfde weg rechtdoor gaat voorgaan. Denk ook aan de voetganger naast je en de fietser vlak achter je.',
      },
      {
        heading: 'Vergelijk de bochten',
        text: 'Jij wilt linksaf en een tegemoetkomende auto wil rechtsaf dezelfde straat in. Jij maakt de lange bocht. Laat de tegenligger met de korte bocht voorgaan. Let op bij trams, want voor trambestuurders gelden andere afslagregels.',
      },
      {
        heading: 'Kijk tot aan de stoep',
        text: 'Bij een zebrapad zonder verkeerslichten laat je voetgangers voorgaan die oversteken of duidelijk op het punt staan over te steken. Houd genoeg afstand om rustig te stoppen. Haal vlak voor of op het zebrapad geen voertuig in.',
      },
    ],
    questions: [
      {
        prompt:
          'Je slaat rechtsaf. Op de stoep naast je loopt iemand rechtdoor over de zijstraat. Er ligt geen zebrapad. Wie gaat eerst?',
        choices: ['De voetganger', 'Jij, omdat er geen zebrapad is', 'Jij, omdat je richting aangeeft'],
        answer: 0,
        explanation:
          'De voetganger gaat op dezelfde weg rechtdoor. Als afslaande automobilist laat je diegene ook zonder zebrapad voorgaan.',
      },
      {
        prompt:
          'Je wilt linksaf. Een tegenligger in een auto wil rechtsaf dezelfde straat in. Er zijn geen lichten. Wie gaat eerst?',
        choices: [
          'Jij, want je staat al voorgesorteerd',
          'Degene die het eerst richting aangaf',
          'De tegenligger',
        ],
        answer: 2,
        explanation:
          'De tegenligger slaat rechtsaf en maakt de korte bocht. Jij slaat linksaf en laat de tegenligger voorgaan.',
      },
      {
        prompt:
          'Een wandelaar staat bij een zebrapad zonder verkeerslichten en wil duidelijk oversteken. Moet je diegene nu al voor laten gaan?',
        choices: [
          'Pas zodra er een voet op de rijbaan staat',
          'Ja, ook vlak voor het oversteken',
          'Alleen als de wandelaar een teken geeft',
        ],
        answer: 1,
        explanation:
          'De bedoeling om over te steken is duidelijk. Geef de wandelaar ruimte en wacht ook als diegene nog op de stoep staat.',
      },
      {
        prompt:
          'Je wilt rechtsaf. Op de fietsstrook rechts naast je rijdt een fietser rechtdoor. Je hebt al richting aangegeven. Wat doe je?',
        choices: [
          'Ik sla meteen af',
          'Ik laat de fietser voorgaan',
          'Ik stuur naar rechts zodat de fietser wacht',
        ],
        answer: 1,
        explanation:
          'Richting aangeven laat zien wat je van plan bent. De fietser gaat op dezelfde weg rechtdoor en mag eerst.',
      },
    ],
  },
  {
    title: 'Borden en verkeerslichten',
    intro: 'Soms krijg je op één kruising verschillende signalen. Zo bepaal je welk teken je volgt.',
    sections: [
      {
        heading: 'Herken het verschil',
        text: 'Een omgekeerde witte driehoek met rode rand betekent dat je voorrang geeft aan bestuurders op de kruisende weg. Bij het rode achthoekige stopbord moet je bovendien volledig stoppen. Staat er een stopstreep, stop dan daarvoor.',
      },
      {
        heading: 'Reageer op de kleur',
        text: 'Bij rood stop je. Bij geel stop je ook, tenzij je al zo dichtbij bent dat stoppen redelijkerwijs niet meer kan. Bij groen mag je door als je het kruispunt vrij kunt maken. Een verlichte pijl geldt alleen voor die richting.',
      },
      {
        heading: 'Volg de juiste aanwijzing',
        text: 'Een aanwijzing van een bevoegde verkeersregelaar gaat boven het verkeerslicht. Een werkend verkeerslicht gaat op zijn beurt boven de tekens die de voorrang regelen. Kijk dus ook bij een bekend kruispunt wie het verkeer regelt.',
      },
    ],
    questions: [
      {
        prompt:
          'Je nadert een rood achthoekig stopbord met een stopstreep. De kruisende weg is leeg en er zijn geen verkeerslichten. Wat moet je doen?',
        choices: [
          'Stapvoets doorrijden',
          'Alleen stoppen als er verkeer komt',
          'Volledig stoppen vóór de streep',
        ],
        answer: 2,
        explanation:
          'Een stopbord verplicht je ook op een lege kruising tot stilstand. Kijk daarna of je veilig verder kunt.',
      },
      {
        prompt: 'Het verkeerslicht springt op geel. Je kunt ruim op tijd veilig stoppen. Wat doe je?',
        choices: ['Ik stop', 'Ik rijd door tot het rood wordt', 'Ik versnel om nog mee te kunnen'],
        answer: 0,
        explanation:
          'Geel betekent stoppen. Doorrijden mag pas als je al zo dicht bij het licht bent dat stoppen redelijkerwijs niet meer mogelijk is.',
      },
      {
        prompt:
          'Je hebt groen, maar door een file zou je midden op het kruispunt stil komen te staan. Wat doe je?',
        choices: [
          'Ik rijd op tot halverwege',
          'Ik wacht vóór het kruispunt tot er ruimte is',
          'Ik rijd door en zet mijn alarmlichten aan',
        ],
        answer: 1,
        explanation:
          'Je mag het kruispunt niet blokkeren. Wacht tot je er helemaal overheen kunt en controleer opnieuw of je groen hebt.',
      },
      {
        prompt:
          'Een bevoegde verkeersregelaar geeft jou een stopteken terwijl je verkeerslicht groen is. Wat doe je?',
        choices: [
          'Ik volg het groene licht',
          'Ik rijd stapvoets verder',
          'Ik stop op aanwijzing van de verkeersregelaar',
        ],
        answer: 2,
        explanation:
          'De aanwijzing van een bevoegde verkeersregelaar gaat boven het licht. Houd het stopteken aan tot de situatie verandert.',
      },
    ],
  },
  {
    title: 'Snelheid en afstand',
    intro: 'Wat mag je hier rijden en hoeveel ruimte heb je nodig om op tijd stil te staan?',
    sections: [
      {
        heading: 'Herken het wegtype',
        text: 'Met een gewone personenauto zonder aanhanger is de basislimiet binnen de bebouwde kom 50 km/u en op een erf 15 km/u. Buiten de kom is dat 80 km/u op een gewone weg, 100 op een autoweg en 130 op een autosnelweg. Let steeds op afwijkende borden.',
      },
      {
        heading: 'Lees de tijden erbij',
        text: 'Op veel snelwegen geldt overdag een lagere limiet. Staat onder het bord met 100 de tijd 6–19 h? Dan geldt die 100 van 6 uur ’s ochtends tot 7 uur ’s avonds. Bij verschillende limieten op vaste borden en matrixborden geldt de laagste.',
      },
      {
        heading: 'Houd ruimte om te stoppen',
        text: 'Je stopafstand bestaat uit de afstand die je tijdens je reactie aflegt en de afstand die je daarna remt. Je moet kunnen stoppen binnen het vrije stuk weg dat je ziet. Neem bij regen meer afstand en vertraag vóór een onoverzichtelijke bocht.',
      },
    ],
    questions: [
      {
        prompt: 'Je rijdt een erf op. Wat is hier de maximumsnelheid voor je auto?',
        choices: ['15 km/u', '20 km/u', '30 km/u'],
        answer: 0,
        explanation:
          'Op een erf mag je maximaal 15 km/u rijden. Voetgangers mogen er de volle breedte van de weg gebruiken.',
      },
      {
        prompt:
          'Het is twee uur ’s middags. Op de snelweg staat een bord met 100 en daaronder ‘6–19 h’. Er zijn geen andere beperkingen. Hoe hard mag je met je personenauto zonder aanhanger?',
        choices: ['130 km/u', '100 km/u', '120 km/u'],
        answer: 1,
        explanation:
          'Twee uur ’s middags valt binnen de aangegeven uren. De limiet van 100 km/u geldt dus nu.',
      },
      {
        prompt:
          'Een vast bord geeft 100 km/u aan. Het matrixbord boven jouw rijstrook toont 70. Welke maximumsnelheid geldt nu?',
        choices: ['100 km/u', '85 km/u', '70 km/u'],
        answer: 2,
        explanation:
          'Van de twee aangegeven maximumsnelheden geldt de laagste. Pas je snelheid dus aan naar maximaal 70 km/u.',
      },
      {
        prompt:
          'Tijdens je reactie leg je 14 meter af. Vanaf het begin van het remmen heb je nog 18 meter nodig om stil te staan. Wat is je totale stopafstand?',
        choices: ['32 meter', '18 meter', '14 meter'],
        answer: 0,
        explanation:
          'Tel de reactieafstand en de remweg bij elkaar op. In deze situatie is dat 14 plus 18, dus 32 meter.',
      },
    ],
  },
  {
    title: 'Inhalen en invoegen',
    intro:
      'Een vrije plek op de rijstrook naast je kan snel verdwijnen. Zo wissel je met aandacht voor het andere verkeer.',
    sections: [
      {
        heading: 'Kies de juiste kant',
        text: 'Als automobilist haal je normaal links in. Een voertuig dat links heeft voorgesorteerd én richting naar links aangeeft om af te slaan, haal je rechts in als daar veilig ruimte voor is. Bij fileverkeer mag je een file ook rechts inhalen.',
      },
      {
        heading: 'Kijk vóór je verplaatst',
        text: 'Van rijstrook wisselen is een bijzondere manoeuvre. Je laat het overige verkeer voorgaan. Kijk in je spiegels en controleer de dode hoek. Geef op tijd richting aan en controleer nogmaals of je genoeg ruimte hebt.',
      },
      {
        heading: 'Zoek een plek in de stroom',
        text: 'Kijk vanaf de invoegstrook vroeg naar het verkeer op de doorgaande rijbaan. Kies een opening en stem je snelheid daarop af. Laat het verkeer op de doorgaande rijbaan voorgaan. Ook met je richtingaanwijzer aan moet je zelf een veilige opening kiezen.',
      },
    ],
    questions: [
      {
        prompt:
          'Er is geen file. Je rijdt op een gewone tweestrooks snelweg en wilt een auto op de rechterstrook inhalen. Welke kant kies je?',
        choices: [
          'Rechts over de vluchtstrook',
          'Links, zodra dat veilig kan',
          'De kant met de meeste ruimte',
        ],
        answer: 1,
        explanation:
          'In deze situatie geldt de hoofdregel. Kijk of de linkerstrook vrij is en haal links in.',
      },
      {
        prompt:
          'Je rijdt op de invoegstrook met je richtingaanwijzer aan. Een auto rijdt naast je op de doorgaande rijbaan. Wie moet de ander voor laten gaan?',
        choices: [
          'Jij laat de auto op de doorgaande rijbaan voorgaan',
          'De ander moet naar links',
          'De ander moet voor je afremmen',
        ],
        answer: 0,
        explanation:
          'Invoegen is een bijzondere manoeuvre. Pas je snelheid aan en zoek een veilige opening zonder de ander te hinderen.',
      },
      {
        prompt:
          'Op de rijstrook links van je staat een file. Jouw rijstrook in dezelfde richting rijdt langzaam door. Mag je de file rechts voorbijrijden?',
        choices: [
          'Alleen als links niemand rijdt',
          'Nee, ik moet achter de laatste auto blijven',
          'Ja, ik mag een file rechts inhalen',
        ],
        answer: 2,
        explanation:
          'Bij fileverkeer mag je een file rechts inhalen. Houd het snelheidsverschil klein en let op verkeer dat van rijstrook wisselt.',
      },
      {
        prompt:
          'Je wilt naar links. In je spiegels lijkt de rijstrook vrij, maar in je dode hoek rijdt een motor. Wat doe je?',
        choices: [
          'Ik begin alvast op te schuiven',
          'Ik blijf op mijn rijstrook en laat de motor voorgaan',
          'Ik wissel meteen na het aangeven van richting',
        ],
        answer: 1,
        explanation:
          'Een motor kan buiten het bereik van je spiegels vallen. Wissel pas van rijstrook zodra je zeker weet dat de ruimte vrij is.',
      },
    ],
  },
  {
    title: 'Stilstaan en parkeren',
    intro: 'Je zet iemand af of wacht even op een vriend. Voor de verkeersregels maakt dat verschil.',
    sections: [
      {
        heading: 'Wat doe je bij de stoep?',
        text: 'Iemand direct laten in- of uitstappen en onmiddellijk goederen laden of lossen vallen onder stilstaan. Wacht je in de auto op iemand die nog binnen is? Dan parkeer je, ook als je de motor laat draaien.',
      },
      {
        heading: 'Volg de gele lijn',
        text: 'Langs een onderbroken gele streep mag je niet parkeren. Langs een doorgetrokken gele streep mag je zelfs niet even stilstaan om iemand af te zetten. Verplicht stoppen voor het verkeer moet natuurlijk wel.',
      },
      {
        heading: 'Meet vanaf de juiste plek',
        text: 'Parkeer op minstens vijf meter van een kruispunt en houd in- en uitritten vrij. Op een zebrapad en binnen vijf meter aan beide kanten ervan mag je ook niet vrijwillig stilstaan. Zo kunnen anderen de oversteek goed zien.',
      },
    ],
    questions: [
      {
        prompt:
          'Je staat aan de kant met draaiende motor. Je wacht drie minuten tot je vriend het huis uit komt. Wat doe je volgens de regels?',
        choices: ['Alleen stilstaan omdat de motor draait', 'Laden en lossen', 'Parkeren'],
        answer: 2,
        explanation:
          'Je wacht op iemand die nog binnen is. Dat is parkeren, ook als je achter het stuur blijft en de motor draait.',
      },
      {
        prompt: 'Je wilt iemand direct laten uitstappen langs een doorgetrokken gele streep. Mag dat?',
        choices: [
          'Nee, hier mag ik ook niet vrijwillig stilstaan',
          'Ja, als ik in de auto blijf',
          'Ja, met de alarmlichten aan',
        ],
        answer: 0,
        explanation:
          'Een doorgetrokken gele streep verbiedt vrijwillig stilstaan. Zoek een andere veilige plek om je passagier af te zetten.',
      },
      {
        prompt:
          'Er is een vrije plek op drie meter van een kruispunt. Mag je daar je auto parkeren om boodschappen te doen?',
        choices: [
          'Ja, als ik binnen vijf minuten terug ben',
          'Nee, ik moet minstens vijf meter afstand houden',
          'Ja, als ik de zijstraat vrijhoud',
        ],
        answer: 1,
        explanation:
          'Op minder dan vijf meter van het kruispunt mag je niet parkeren. De duur van je bezoek speelt geen rol.',
      },
      {
        prompt:
          'Je wilt een passagier laten instappen op vier meter ná een zebrapad. Mag je daar vrijwillig stilstaan?',
        choices: [
          'Ja, het verbod geldt alleen vóór het zebrapad',
          'Ja, bij direct instappen mag het altijd',
          'Nee, het verbod geldt ook vlak erna',
        ],
        answer: 2,
        explanation:
          'Binnen vijf meter aan beide kanten van het zebrapad geldt een verbod op vrijwillig stilstaan. Rijd verder naar een veilige plek.',
      },
    ],
  },
  {
    title: 'Zicht en verlichting',
    intro:
      'De mist wordt dikker. Welk licht helpt jou om te zien en welk licht helpt de bestuurder achter je?',
    sections: [
      {
        heading: 'Begin met dimlicht',
        text: 'Rijd tussen zonsondergang en zonsopgang met dimlicht. Doe dat overdag ook als het zicht ernstig wordt belemmerd. Controleer of je achterlichten branden. Bij dagrijlicht alleen blijven die bij sommige auto’s uit.',
      },
      {
        heading: 'Voorkom verblinding',
        text: 'Op een donkere weg kun je ’s nachts groot licht gebruiken om verder te kijken. Schakel terug naar dimlicht zodra je een andere weggebruiker tegenkomt of als je een ander voertuig op korte afstand volgt. Denk ook aan fietsers.',
      },
      {
        heading: 'Maak onderscheid tussen voor en achter',
        text: 'Mistlampen vóór mag je gebruiken als mist, sneeuwval of regen het zicht ernstig belemmert. Het mistachterlicht mag alleen bij mist of sneeuwval met minder dan 50 meter zicht. Zet het weer uit zodra het zicht voldoende verbetert.',
      },
    ],
    questions: [
      {
        prompt:
          'Het is donker. Je rijdt met groot licht op een landweg en een fietser komt je tegemoet. Wat doe je?',
        choices: [
          'Ik schakel over op dimlicht',
          'Ik houd groot licht aan',
          'Ik schakel over op alleen stadslicht',
        ],
        answer: 0,
        explanation:
          'Ook een fietser kan verblind raken. Schakel bij een tegemoetkomende weggebruiker tijdig over op dimlicht.',
      },
      {
        prompt:
          'Door zware regen zie je nog maar 40 meter ver. Er is geen mist of sneeuw. Mag het mistachterlicht aan?',
        choices: [
          'Ja, want ik zie minder dan 50 meter',
          'Ja, zodra ik ook de mistlampen vóór gebruik',
          'Nee, regen alleen is geen reden',
        ],
        answer: 2,
        explanation:
          'Voor het mistachterlicht tellen de oorzaak én de afstand. Alleen mist of sneeuwval met minder dan 50 meter zicht voldoet.',
      },
      {
        prompt: 'Door dichte mist is het zicht nog 35 meter. Mag je het mistachterlicht aanzetten?',
        choices: [
          'Alleen ’s nachts',
          'Ja, want door mist is het zicht minder dan 50 meter',
          'Nee, pas bij minder dan 20 meter zicht',
        ],
        answer: 1,
        explanation:
          'Dichte mist beperkt hier het zicht tot minder dan 50 meter. Dan mag het mistachterlicht aan, ook overdag.',
      },
      {
        prompt: 'Je volgt ’s nachts een auto op korte afstand. Welk licht gebruik je bij helder weer?',
        choices: ['Dimlicht', 'Groot licht', 'Alleen dagrijlicht'],
        answer: 0,
        explanation:
          'Groot licht kan via de spiegels verblinden. Gebruik nu dimlicht en vergroot je volgafstand.',
      },
    ],
  },
  {
    title: 'Veilig op weg',
    intro: 'Loop vóór vertrek drie dingen na die tijdens het rijden een groot verschil maken.',
    sections: [
      {
        heading: 'Iedereen in de gordel',
        text: 'Iedereen in een gewone personenauto gebruikt de beschikbare gordel, ook achterin. Laat de band over je schouder en laag over je heupen lopen. Geef iedere passagier een eigen zitplaats met een eigen gordel.',
      },
      {
        heading: 'Kinderen veilig mee',
        text: 'De hoofdregel voor kinderen onder de 18 die kleiner zijn dan 1,35 meter is een passend, goedgekeurd kinderzitje. Gebruik je voorin een achterwaarts gericht babyzitje? Dan moet de bijbehorende voorairbag uitgeschakeld zijn.',
      },
      {
        heading: 'Stel je route vooraf in',
        text: 'Tijdens het rijden mag je geen telefoon of ander mobiel apparaat voor communicatie of informatieverwerking vasthouden. Zet meldingen uit en stel je navigatie in voordat je vertrekt. Moet je onderweg iets aanpassen? Parkeer eerst op een veilige plek.',
      },
    ],
    questions: [
      {
        prompt:
          'Je brengt een volwassen vriend een paar straten verder. Hij zit achterin en heeft een gordel beschikbaar. Moet hij die om?',
        choices: [
          'Alleen buiten de bebouwde kom',
          'Ja, ook op deze korte rit',
          'Alleen als er voorin iemand zit',
        ],
        answer: 1,
        explanation:
          'Ook achterin gebruik je de beschikbare gordel. De lengte van de rit verandert die verplichting niet.',
      },
      {
        prompt:
          'Je brengt dagelijks je eigen kind van zes jaar en 1,20 meter lang naar school. Wat gebruik je in je personenauto?',
        choices: [
          'Alleen de gewone gordel',
          'Een kussen van de bank met de gewone gordel',
          'Een passend, goedgekeurd kinderzitje',
        ],
        answer: 2,
        explanation:
          'Je kind is kleiner dan 1,35 meter. Voor dit dagelijkse vervoer heb je een geschikt en goedgekeurd kinderzitje nodig.',
      },
      {
        prompt:
          'Je zet een achterwaarts gericht babyzitje op de passagiersstoel voorin. Wat moet je controleren vóór vertrek?',
        choices: [
          'Of de voorairbag aan die kant uit staat',
          'Of de voorairbag aan die kant aan staat',
          'Of de achterbank leeg is',
        ],
        answer: 0,
        explanation:
          'Een actieve voorairbag kan het zitje hard raken. Gebruik deze plaats voor een achterwaarts gericht zitje alleen met uitgeschakelde voorairbag.',
      },
      {
        prompt:
          'Je rijdt stapvoets in de file. Mag je je telefoon even vasthouden om op de kaart te kijken?',
        choices: [
          'Ja, zolang ik langzamer dan 10 km/u rijd',
          'Nee, ook stapvoets ben ik aan het rijden',
          'Ja, zolang ik geen bericht typ',
        ],
        answer: 1,
        explanation:
          'Tijdens het rijden mag je de telefoon ook voor navigatie niet vasthouden. Parkeer veilig als je de route moet aanpassen.',
      },
    ],
  },
]
