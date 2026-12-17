export const transfer = [
  {
    prompt:
      'Je rijdt over asfalt. Van rechts komt een fietser uit een onverharde bosweg. Er zijn geen borden, haaientanden of verkeerslichten. Wie moet voorrang verlenen?',
    choices: [
      'Jij, omdat de fietser van rechts komt',
      'Jij, omdat de fietser kwetsbaar is',
      'De fietser, omdat die van een onverharde weg komt',
    ],
    answer: 2,
    explanation:
      'De fietser komt van een onverharde weg en moet jou op de verharde weg voorrang geven. Controleer wel of de fietser je ziet en daadwerkelijk wacht.',
  },
  {
    prompt:
      'Een bestelbus rijdt langzaam vlak voor een zebrapad. Je hebt links ruimte en ziet geen voetgangers. Mag je de bus daar inhalen?',
    choices: [
      'Nee, vlak voor een zebrapad is inhalen verboden',
      'Ja, zolang ik geen voetganger zie',
      'Ja, als ik stapvoets inhaal',
    ],
    answer: 0,
    explanation:
      'De bus kan een overstekende voetganger aan het zicht onttrekken. Blijf erachter. Vlak voor en op het zebrapad mag je geen voertuig inhalen.',
  },
  {
    prompt:
      'Je wilt rechtdoor. Het licht voor rechtdoor staat op rood en naast dat licht brandt een groene pijl naar rechts. Wat doe je?',
    choices: [
      'Ik rijd rechtdoor als de zijweg leeg is',
      'Ik wacht op groen voor rechtdoor',
      'Ik mag tegelijk met de rechtsafslaande auto’s rechtdoor',
    ],
    answer: 1,
    explanation: 'De groene pijl geeft alleen rechtsaf vrij. Voor jouw richting geldt nog steeds rood.',
  },
  {
    prompt:
      'Op een bochtige dijkweg mag je 60 km/u. Je ziet 25 meter vrije weg. Bij je huidige snelheid heb je 35 meter nodig om te stoppen. Wat doe je vóór de bocht?',
    choices: [
      'Ik rem af tot ik binnen het zichtbare vrije stuk kan stoppen',
      'Ik houd 60 km/u aan zolang ik niemand zie',
      'Ik rem pas als er een obstakel verschijnt',
    ],
    answer: 0,
    explanation:
      'Je komt nu tien meter tekort om binnen het zichtbare stuk te stoppen. Verlaag je snelheid al vóór de bocht, ook al laat het bord 60 km/u toe.',
  },
  {
    prompt:
      'Een auto vóór je heeft links voorgesorteerd en geeft richting aan naar links. Rechts is op de rijbaan veilig ruimte. Aan welke kant haal je deze auto in?',
    choices: [
      'Links, zoals bij elke inhaalactie',
      'Aan de kant die je zelf kiest',
      'Rechts, omdat de auto links staat voorgesorteerd en linksaf aangeeft',
    ],
    answer: 2,
    explanation:
      'De auto staat links voorgesorteerd én geeft aan linksaf te willen. Als je in deze situatie inhaalt, doe je dat rechts. Let daarbij ook op fietsers.',
  },
  {
    prompt:
      'Langs een onderbroken gele streep staat je passagier klaar om direct in te stappen. De plek is veilig en er gelden geen andere verboden. Mag je even stoppen?',
    choices: [
      'Nee, elke gele streep verbiedt stilstaan',
      'Ja, voor het direct instappen',
      'Alleen als ik de motor afzet',
    ],
    answer: 1,
    explanation:
      'De onderbroken gele streep verbiedt parkeren. De tijd die je nodig hebt om iemand direct te laten instappen valt onder stilstaan.',
  },
  {
    prompt:
      'In een sneeuwbui nam je zicht af tot 30 meter en zette je het mistachterlicht aan. Het sneeuwt nog, maar je ziet inmiddels 80 meter ver. Wat doe je?',
    choices: [
      'Ik zet het mistachterlicht uit',
      'Ik laat het aan tot het ophoudt met sneeuwen',
      'Ik zet het pas uit bij 100 meter zicht',
    ],
    answer: 0,
    explanation:
      'Bij sneeuwval mag je het mistachterlicht alleen gebruiken bij minder dan 50 meter zicht. Met 80 meter zicht kan het achteropkomend verkeer verblinden.',
  },
  {
    prompt:
      'In je auto zijn achterin twee zitplaatsen met elk een gordel. Drie volwassen vrienden willen achterin mee. Voorin is geen plek meer. Wat doe je?',
    choices: [
      'Ik laat twee vrienden een gordel delen',
      'Ik neem er achterin twee mee en regel ander vervoer voor de derde',
      'Ik laat de derde zonder gordel in het midden zitten',
    ],
    answer: 1,
    explanation:
      'Iedere passagier heeft een eigen zitplaats en gordel nodig. Met twee zitplaatsen en twee gordels is er achterin ruimte voor twee mensen.',
  },
]

export const recall = [
  {
    prompt:
      'Wanneer laat je op een kruispunt zonder voorrangstekens of lichten een bestuurder van links voorgaan? Noem twee situaties.',
    explanation:
      'Ik laat een tram van links voor. Ook als ik zelf van een onverharde weg kom, geef ik bestuurders van links op de verharde weg voorrang.',
  },
  {
    prompt: 'Je wilt rechtsaf. Naar wie kijk je rechts naast en vlak achter je, en waarom?',
    explanation:
      'Ik kijk onder meer naar fietsers en voetgangers. Als ze op dezelfde weg rechtdoor gaan, laat ik ze voorgaan.',
  },
  {
    prompt: 'Wat is het verschil tussen het driehoekige bord ‘Verleen voorrang’ en een stopbord?',
    explanation:
      'Bij beide geef ik bestuurders op de kruisende weg voorrang. Bij een stopbord moet ik ook volledig stoppen als de weg leeg is.',
  },
  {
    prompt: 'Uit welke twee afstanden bestaat je stopafstand?',
    explanation:
      'Ik tel de afstand die ik tijdens mijn reactie afleg op bij de afstand die ik daarna nodig heb om te remmen.',
  },
  {
    prompt: 'Wie laat je voorgaan bij het invoegen en wat verandert er als je richting aangeeft?',
    explanation:
      'Ik laat het verkeer op de doorgaande rijbaan voorgaan. Mijn knipperlicht laat zien wat ik wil doen en geeft me geen voorrang.',
  },
  {
    prompt: 'Hoe zie je aan een gele streep of je iemand direct mag laten uitstappen?',
    explanation:
      'Een onderbroken gele streep laat direct uitstappen toe als er verder geen verbod geldt. Bij een doorgetrokken gele streep mag ik daar niet voor stoppen.',
  },
  {
    prompt: 'Welke twee dingen controleer je voordat je het mistachterlicht aanzet?',
    explanation:
      'Ik kijk waardoor het zicht slecht is en hoe ver ik kan kijken. Het moet gaan om mist of sneeuwval met minder dan 50 meter zicht.',
  },
  {
    prompt: 'Hoe voorkom je dat je onderweg je telefoon moet pakken voor navigatie?',
    explanation:
      'Ik stel mijn route vooraf in en zet meldingen uit. Als ik de route moet aanpassen, parkeer ik eerst op een veilige plek.',
  },
]
