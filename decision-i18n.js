/* English for `decision.html`, for ideating with the team — see `proto-i18n.js`.
 *
 * WHAT THIS IS AND IS NOT. It is a reading aid, the same category as the English
 * glosses on the spec pages: it exists so the team can read the decision page in
 * English instead of pasting it into a translator. **It is not product copy and
 * none of it is approved.** Production's own English comes from Laravel and
 * vue-i18n, and for several of these strings prod has no English at all —
 * `tender.rejection_reason_for_seller.*` has no `en` entry in any dump.
 *
 * WHAT IS NOT IN HERE, because it already translates:
 *  - the FAQ — `faq-content.js` carries both languages and the page re-renders
 *    it on `av:langchange`;
 *  - the nav and the footer — `site-nav.js` and `layout.js` use `data-i18n`.
 *
 * A STRING WITH NO ENTRY STAYS FINNISH, which is the right failure: a page in
 * two languages reads as unfinished, where one Finnish line among English reads
 * as a gap to fill. Add the entry rather than working around it.
 *
 * Strings carrying a figure live in `patterns` — the amount, the countdown and
 * the bid counts are rendered, so an exact key could never match them.
 */
window.DECISION_I18N = {
  patterns: [
    { re: /^(\d+)\+ kauppaa AutoVexissä$/,            en: '$1+ deals on AutoVex' },
    { re: /^(\d+) pv sitten$/,                        en: '$1 d ago' },
    { re: /^Toimita liikkeeseen \((\d+) km\)$/,       en: 'Deliver to the dealership ($1 km)' },
    { re: /^Korkein suositeltava vastatarjous on (.+)\.$/, en: 'The highest recommended counter offer is $1.' },
    { re: /^Autoliikkeet pyrkivät tekemään jo huutokaupan aikana kilpailukykyisiä tarjouksia\. Vastatarjouksesi tämän hintaluokan autossa voi olla enintään (.+)\.$/,
      en: 'Dealerships aim to make competitive offers already during the auction. For a car in this price range, your counter offer can be at most $1.' },
    { re: /^Lähetä vastatarjous \((\d+) jäljellä\)$/, en: 'Send counter offer ($1 left)' },
    { re: /^Vastatarjouksia jäljellä (\d+)$/,         en: 'Counter offers left: $1' },
    /* Decision onboarding v1 */
    { re: /^Vastatarjous (\d[\d\s\u00a0]*€)$/,       en: 'Counter offer $1' },
    { re: /^Vaihe (\d)\/(\d)$/,                     en: 'Step $1/$2' }
  ],

  strings: {
    /* Sections */
    'Tarjouskilpailun tulos':             'Auction result',
    'Tarjouskilpailun tiedot':            'Auction details',

    /* Informed decision v6 — the Nettiauto comparison and its warm-up note */
    'Tarjouksesi vs. Nettiauton pyyntihinta': 'Your offer vs. a Nettiauto asking price',
    'Nettiautossa näkyvä':                'The',
    'pyyntihinta':                        'asking price',
    'ei ole sama asia kuin saamasi tarjous.': 'shown on Nettiauto is not the same thing as the offer you received.',
    'AutoVex-tarjouksesi on kilpailutettu summa, jonka autoliike on valmis maksamaan sinulle autostasi.':
      'Your AutoVex offer is an amount set by competition, which the dealership is ready to pay you for your car.',
    'Pyyntihintaan sisältyvät autoliikkeen kulut, kate ja tinkimisvara.':
      'An asking price includes the dealership’s costs, margin and room for haggling.',
    'Esimerkki pyyntihinnasta: 15 000 €': 'An example asking price: €15,000',
    'n. 3 000 €':                         'approx. €3,000',
    '12 000 €':                           '€12,000',
    'Sisäänosto:':                        'Purchase:',
    'maksetaan myyjälle':                 'paid to the seller',
    'Kulut, kate ja tinkimisvara:':       'Costs, margin and room for haggling:',
    'sisällytetään pyyntihintaan':        'included in the asking price',
    '*Esimerkkilaskelma. Luvut eivät liity autoosi.': '*An example calculation. The figures are not about your car.',
    'Autosi kävi läpi tarjouskilpailun ja tavoitti satojen autoliikkeiden verkoston.':
      'Your car went through the auction and reached a network of hundreds of dealerships.',
    'Vertailetko tarjouksia Nettiauton hintoihin?': 'Comparing your offers to Nettiauto prices?',
    'Saamasi tarjous on summa, jonka autoliike on valmis maksamaan autostasi. Nettiauton pyyntihinta ei ole sama kuin myyjälle maksettu summa.':
      'Your offer is the amount the dealership is ready to pay for your car. A Nettiauto asking price is not the same as the amount paid to the seller.',

    'Tarvitsetko apua?':                  'Need help?',
    'Usein kysytyt kysymykset':           'Frequently asked questions',
    'Muuta kysyttävää?':                  'Anything else?',

    /* The auction result */
    'Autoliikkeitä':                       'Dealerships',
    'Tarjouksia yhteensä':                 'Offers in total',
    'Tarjoajat':                           'Bidders',
    'Tarjousta':                           'Offers',
    'Autoliikettä':                        'Dealerships',
    'Nähneet ostajat':                     'Buyers who saw it',
    'Odotettu hinta':                      'Expected price',

    /* The warm-up screen */
    'Hyvä tarjouskilpailu takana!':        'A good auction behind you!',
    'Autosi kävi läpi koko tarjouskilpailun ja tavoitti satojen autoliikkeiden verkoston.':
      'Your car went through the whole auction and reached a network of hundreds of dealerships.',
    /* AutoVex exclusive v2: a yes-seller's warm-up and hero */
    'Kiitos sitoutumisestasi!':
      'Thanks for your commitment!',
    'Koska pidit autosi myynnissä vain AutoVexissä tarjouskilpailun ajan, annoimme ilmoituksellesi ilmaista lisänäkyvyyttä. Tavoitit satojen autoliikkeiden verkoston.':
      'Because you kept your car on sale only in AutoVex during the auction, we gave your listing free extra visibility. You reached a network of hundreds of dealerships.',
    'Ilmoituksesi sai lisänäkyvyyttä, koska pidit autosi myynnissä vain AutoVexissä. Kun hyväksyt tarjouksen, autoliike ottaa sinuun yhteyttä. Sovitte yhdessä auton luovutuksesta, aikataulusta, kauppasopimuksesta ja maksusta.':
      'Your listing got extra visibility because you kept your car on sale only in AutoVex. When you accept the offer, the dealership will contact you. Together you agree on the handover of the car, the schedule, the purchase agreement and the payment.',
    /* Seller protection — "AutoVex-turva" is a name and stays as it is. */
    'Me olemme tukenasi myös tarjouksen hyväksymisen jälkeen':
      'We support you after accepting the offer too',
    'AutoVexin asiantuntijat auttavat sinua koko matkan, aina auton luovutukseen asti. Jos jokin mietityttää, ota meihin yhteyttä.':
      "AutoVex's experts help you all the way, right up to handing over the car. If anything is on your mind, get in touch.",
    'Autamme sinua esimerkiksi auton luovutukseen, maksuaikatauluun ja kaupan ehtoihin liittyvissä kysymyksissä sekä mahdollisissa ongelmatilanteissa. Olemme tukenasi kauppojen loppuun asti.':
      'We help you with, for example, questions about handing over the car, the payment schedule and the terms of the sale, and with any problems that come up. We support you until the deal is done.',
    'Ilmaiseksi sinulle':                  'Free for you',
    'Asiantuntijamme ovat tukenasi koko kaupan ajan, ennen tarjouksen hyväksymistä ja sen jälkeen.':
      'Our experts support you throughout the sale, before and after you accept the offer.',
    'Autamme esimerkiksi näissä asioissa:': 'We can help with, for example:',
    'Suora myynti vai vaihtokauppa':       'A direct sale or a trade-in',
    'Auton luovutus ja aikataulut':        'Handing over the car and the schedule',
    'Mistä tarjouksen hinta muodostuu':    'How the offer price is made up',
    'Jäljellä oleva autolaina':            'A remaining car loan',
    'Asiointi autoliikkeen kanssa':        'Dealing with the dealership',
    'Ota yhteyttä asiantuntijaamme':       'Contact our experts',
    'Tarjouskilpailu on päättynyt':         'The auction has ended',
    'Katso tulokset':                      'See the results',

    'Sisäänosto':                          'Purchase price',
    'Saamasi tarjous':                     'The offer you received',
    'Tarjouksesi':                         'Your offer',

    /* The offer cards */
    'Korkein tarjous':                     'Highest offer',
    'Toiseksi korkein':                    'Second highest',
    'Hyväksy korkein tarjous':             'Accept the highest offer',
    'Hyväksy alhaisempi tarjous':          'Accept the lower offer',
    'Tee vastatarjous':                    'Make a counter offer',
    'Vastatarjous':                        'Counter offer',
    'Vastatarjous lähetetty':              'Counter offer sent',
    'Näytä vastaus':                       'Show the reply',
    'Nouto pihasta':                       'Collected from your home',
    'Umpeutuu:':                           'Expires in:',
    'Paras tarjous:':                      'Best offer:',
    'Luotettavuus:':                       'Reliability:',
    'Vaivattomuus:':                       'Convenience:',
    'Odotetaan liikkeen vastausta':        'Waiting for the dealership to reply',
    'Liikkeeltä on tullut vastaus':        'The dealership has replied',
    'Hylätty':                             'Rejected',
    'Umpeutunut':                          'Expired',

    /* Hero and warm-up */
    'Nyt on aikasi toimia!':               'Now is your time to act!',
    'Tarjouskilpailu on päättynyt':        'The auction has ended',
    'Katso tulokset':                      'See the results',
    'Neuvottelu päättyi':                  'The negotiation has ended',

    /* The negotiation modal */
    'Tee vielä vastatarjous autoliikkeelle?': 'Make one more counter offer to the dealership?',
    'Korkein tarjoaja haluaa ostaa autosi, älä jätä peliä vielä kesken. Nyt sinun kannattaa kertoa autoliikkeelle summa, jolla olisit valmis myymään autosi.':
      'The highest bidder wants to buy your car, so do not leave it here. Now is the time to tell the dealership the amount you would be willing to sell for.',
    'Autostasi ei valitettavasti syntynyt tarjouskilpailua. Nyt sinun kannattaa kertoa autoliikkeelle summa, jolla olisit valmis myymään autosi.':
      'Unfortunately no auction developed for your car. Now is the time to tell the dealership the amount you would be willing to sell for.',
    'Autoliike voi hyväksyä vastatarjouksesi, jolloin kaupat syntyvät. Se voi myös nostaa tai pitäytyä tarjouksessaan.':
      'The dealership can accept your counter offer, which closes the sale. It can also raise its offer or stand by it.',
    'Voit hyväksyä tarjouksen myös neuvottelujen aikana.': 'You can accept the offer during the negotiation too.',
    'Tee uusi vastatarjous': 'Make a new counter offer',
    'Hyvä! Nyt odotellaan autoliikkeen vastausta.': 'Good! Now we wait for the dealership\'s reply.',
    'Useimmiten saat sen saman päivän aikana (arkisin kello 10–16 välillä).': 'You usually get it the same day (weekdays between 10 and 16).',
    'Useimmiten saat vastauksen saman päivän aikana (arkisin kello 10–16 välillä).': 'You usually get a reply the same day (weekdays between 10 and 16).',
    'Jos sinulla on kysyttävää, ota meihin yhteyttä osoitteessa tiimi@autovex.fi': 'If you have questions, contact us at tiimi@autovex.fi',
    'Nyt odotellaan taas autoliikkeen vastausta. Tämän jälkeen voit hyväksyä tai hylätä autoliikkeen tarjouksen, vastatarjouksia ei tehdä enempää. Toivottavasti pääsette kauppoihin!': 'Now we wait for the dealership\'s reply again. After that you can accept or reject the dealership\'s offer; no more counter offers are made. We hope you reach a deal!',
    'Eikö autoliike ole ollut yhteydessä?': 'Hasn\'t the dealership been in touch?',
    'Oletko varma että haluat hylätä tarjouksen?': 'Are you sure you want to reject the offer?',
    'Suosittelemme tekemään vastatarjouksen autoliikkeelle jos haluat autollesi noudon, paremman hinnan tai muuta lisätietoa.': 'We recommend making a counter offer to the dealership if you want pickup for your car, a better price or more information.',
    'Suosittelemme tekemään vastatarjouksen autoliikkeelle jos haluat autollesi noudon, paremman hinnan tai muuta lisätietoa. Asiakaspalvelumme auttaa myös mielellään tarvittaessa.': 'We recommend making a counter offer to the dealership if you want pickup for your car, a better price or more information. Our customer service is also happy to help if needed.',
    'Hyväksy tarjous': 'Accept offer',
    'Liikkeet vastaavat arkisin klo 10–16.': 'Dealerships reply on weekdays between 10 and 16.',
    'Liikkeet vastaavat arkisin klo 10–16 (viim. 24 h kuluessa). Voit hyväksyä nykyisen tarjouksen myös neuvottelun aikana.': 'Dealerships reply on weekdays between 10 and 16 (within 24 h at the latest). You can also accept the current offer while the negotiation is running.',
    'Autoliike vastasi':                   'The dealership replied',
    'Autoliike on päättänyt neuvottelun. Voit edelleen hyväksyä voimassa olevan tarjouksen tai jatkaa myyntiä kanssamme.': 'The dealership has ended the negotiation. You can still accept the standing offer or continue selling with us.',
    'Autoliike on päättänyt neuvottelun. Voit edelleen hyväksyä voimassa olevan tarjouksen.': 'The dealership has ended the negotiation. You can still accept the standing offer.',
    'Avaa neuvottelu ja katso liikkeen tarjous. Voit hyväksyä sen tai tehdä vielä yhden vastatarjouksen.': 'Open the negotiation and see their offer. You can accept it or make one more counter offer.',
    'Avaa neuvottelu ja katso liikkeen tarjous. Vastatarjouksia ei tehdä enempää, joten voit hyväksyä tarjouksen tai hylätä sen.': 'Open the negotiation and see their offer. No further counter offers can be made, so you can accept or reject it.',
    'Hyväksyttyäsi tarjouksen, autoliike ottaa sinuun yhteyttä.': 'Once you accept the offer, the dealership will contact you.',
    'Voit hyväksyä tarjouksen':            'You can accept the offer',
    'Viesti':                              'Message',
    '(Älä lisää yhteystietojasi)':         '(Do not add your contact details)',
    'Lähetä':                              'Send',
    'Pakollinen tieto':                    'Required',
    'Vastatarjouksesi ei voi olla edellistä tarjoustasi korkeampi': 'Your counter offer cannot be higher than your previous one',
    'Sulje':                               'Close',
    'Hylkää tarjous':                      'Reject the offer',
    'Hylkää tarjouskilpailu':              'Reject the auction',
    'Kun hyväksyt tarjouksen, autoliike ottaa sinuun yhteyttä. Sovitte yhdessä auton luovutuksesta, aikataulusta, kauppasopimuksesta ja maksusta.': 'When you accept the offer, the dealership will contact you. Together you agree on the handover of the car, the schedule, the purchase agreement and the payment.',
    'Autoliike ottaa sinuun yhteyttä kaupan viimeistelyä varten.': 'The dealership will contact you to finalise the sale.',

    /* The reject survey */
    'Olet hylkäämässä tarjouksen autostasi.': 'You are about to reject the offer for your car.',
    'Hylättyäsi tuloksen et voi enää hyväksyä sitä myöhemmin.': 'Once you reject the result you cannot accept it later.',
    'Ennen kuin vahvistat hylkäyksen, vastaisitko alla olevaan kysymykseen:':
      'Before you confirm, would you answer the question below:',
    'Miksi haluat hylätä tämän tarjouksen?': 'Why do you want to reject this offer?',
    'En halua myydä tarjotulla hinnalla.':   'I do not want to sell at the price offered.',
    'Olen epävarma siitä, onko tarjous tarpeeksi hyvä.': 'I am unsure whether the offer is good enough.',
    'Sain paremman tarjouksen muualta.':     'I got a better offer elsewhere.',
    'Olen jo myynyt autoni.':                'I have already sold my car.',
    'En voi myydä autoani juuri nyt.':       'I cannot sell my car right now.',
    'En ollut myymässä autoani.':            'I was not selling my car.',
    'Muu syy':                               'Other reason',
    'Kiitos kun käytit palveluamme!':        'Thank you for using our service!',

    /* Decision rejection survey v1 (Timo's copy, a draft) */
    'Mikä on tärkein syy siihen, että haluat hylätä tarjouksen?':
      'What is the main reason you want to reject the offer?',
    'Tarjous on liian alhainen':             'The offer is too low',
    'Olen epävarma kaupanteosta':            'I am unsure about making the deal',
    'Haluan myydä autoni, mutten vielä':     'I want to sell my car, but not yet',
    'En ole myymässä autoani lainkaan':      'I am not selling my car at all',
    'Olen jo myynyt autoni':                 'I have already sold my car',
    'Jokin muu syy':                         'Some other reason',
    'Mihin verrattuna tarjous on liian alhainen?': 'Too low compared with what?',
    'Omaan arviooni autoni arvosta':         'My own estimate of my car’s value',
    'Vastaavien autojen hintoihin netissä, esim. Nettiautossa':
      'Prices of similar cars online, e.g. on Nettiauto',
    'Autoliikkeen tekemään parempaan tarjoukseen': 'A better offer from a dealership',
    'Yksityisen ostajan tekemään parempaan tarjoukseen': 'A better offer from a private buyer',
    'Jäljellä olevaan autolainaani':         'My remaining car loan',
    'Siihen, mitä olen hiljattain käyttänyt autoni huoltoon tai varusteisiin':
      'What I have recently spent on servicing or equipment for my car',
    'Johonkin muuhun':                       'Something else',
    'Mikä kaupanteossa mietityttää sinua?':  'What about the deal is on your mind?',
    'En tiedä, mihin sitoudun hyväksymällä tarjouksen':
      'I do not know what I commit to by accepting the offer',
    'En tiedä, miten jäljellä oleva autolainani hoidetaan':
      'I do not know how my remaining car loan is handled',
    'Olen epävarma auton luovutuksesta tai kuljetuksesta':
      'I am unsure about the handover or transport of the car',
    'Olen epävarma maksun saamisesta tai kaupan turvallisuudesta':
      'I am unsure about getting paid or about the safety of the deal',
    'Olen epävarma kaupan paperitöistä, kuten omistajanvaihdoksesta':
      'I am unsure about the paperwork, such as the change of ownership',
    'Miksi haluat myydä autosi vasta myöhemmin?': 'Why do you want to sell your car only later?',
    'En ole vielä löytänyt seuraavaa autoani': 'I have not found my next car yet',
    'Seuraavaa autoani ei ole vielä toimitettu': 'My next car has not been delivered yet',
    'Ennen autosta kokonaan luopumista tarvitsen nykyistä autoani vielä hetken':
      'Before giving up the car for good, I still need my current car for a while',
    'Miksi et ole myymässä autoasi?':        'Why are you not selling your car?',
    'Tilanteeni muuttui, ja tarvitsen nykyistä autoani sittenkin':
      'My situation changed, and I need my current car after all',
    'Puolisoni tai auton toinen omistaja ei halua myydä autoa':
      'My spouse or the car’s other owner does not want to sell the car',
    'Halusin vain selvittää autoni arvon':   'I only wanted to find out my car’s value',
    'Halusin vain tutustua palveluun':       'I only wanted to try the service',
    'Miten myit autosi?':                    'How did you sell your car?',
    'Myin autoni autoliikkeelle':            'I sold my car to a dealership',
    'Annoin autoni vaihdossa autoliikkeelle': 'I traded my car in at a dealership',
    'Myin autoni yksityiselle ostajalle':     'I sold my car to a private buyer',
    'Jollakin muulla tavalla':               'Some other way',
    'Kertoisitko tarkemmin, miksi haluat hylätä tarjouksen?':
      'Could you tell us more about why you want to reject the offer?',
    'Kerro tarkemmin':                       'Tell us more',

    /* The page's own footer — decision.html inlines it rather than using
       layout.js, so these three carry no `data-i18n` key and only this
       dictionary reaches them. */
    'Käyttöehdot':                           'Terms of service',
    'Tietosuojakäytäntö':                    'Privacy policy',
    'Evästekäytäntö':                        'Cookie policy',
    'Kieli':                                 'Language',

    /* The support banner */
    'Asiantuntijamme auttavat mielellään! Soita numeroon': 'Our experts are happy to help. Call',
    'Etkö saanut toivomiasi tarjouksia?':    'Didn\'t get the offers you hoped for?',
    'Jos haluat julkaista myynti-ilmoituksesi vielä kerran ja kokeilla tarjouskilpailua uudestaan, lähetä meille sähköpostia osoitteeseen':
                                             'If you\'d like to publish your listing once more and try the auction again, email us at',
    'Vieraile tukisivulla':                  'Visit the support page',
    '(arkisin klo 10–16)':                   '(weekdays 10–16)',

    /* Decision onboarding v1 (the PM's sketch) */
    'Näin luet tuloksiasi':                  'How to read your results',
    'Ennen kuin katsot tarjouksesi, käydään lyhyesti läpi, miten päätössivu toimii.':
      'Before you look at your offers, let\'s briefly go through how the decision page works.',
    'Näet sivulla yhden tai kaksi korkeinta tarjousta, jotka autosi sai.':
      'The page shows the one or two highest offers your car received.',
    'Voit hyväksyä kumman tahansa tarjouksen.': 'You can accept either offer.',
    'Korkeimman tarjoajan kanssa voit myös neuvotella tekemällä vastatarjouksen.':
      'With the highest bidder you can also negotiate by making a counter offer.',
    'Kun hyväksyt tarjouksen':               'When you accept an offer',
    'Kauppa etenee suoraan autoliikkeen kanssa.': 'The sale continues directly with the dealership.',
    'Autoliike ottaa sinuun yhteyttä, ja sovitte yhdessä auton luovutuksen tai noudon aikataulusta.':
      'The dealership contacts you, and together you agree on the schedule for handing over or collecting the car.',
    'Jos autossasi on loppuvelkaa, autoliike auttaa hoitamaan sen rahoitusyhtiön kanssa.':
      'If your car has a remaining loan, the dealership helps settle it with the finance company.',
    'Kun teet vastatarjouksen':              'When you make a counter offer',
    'Neuvottelet korkeimman tarjoajan kanssa.': 'You negotiate with the highest bidder.',
    'Kaikki saamasi tarjoukset pysyvät voimassa, vaikka tekisit vastatarjouksen.':
      'All the offers you received stay valid even if you make a counter offer.',
    'Autoliike voi hyväksyä vastatarjouksesi tai tehdä sinulle oman vastatarjouksensa.':
      'The dealership can accept your counter offer or make you a counter offer of its own.',
    'Neuvottelukierroksia on kaksi. Toisella kierroksella tekemäsi vastatarjous on lopullinen.':
      'There are two rounds of negotiation. The counter offer you make in the second round is final.',
    'Hyväksy':                               'Accept',
    'Tarjous hyväksytty':                    'Offer accepted',
    'Autoliike ottaa yhteyttä':              'The dealership gets in touch',
    'Luovutus tai nouto':                    'Handover or collection',
    'Loppuvelka':                            'Remaining loan',
    'Aiemmat tarjoukset voimassa':           'Earlier offers still valid',
    'Kierros 1/2 · Sinä':                    'Round 1/2 · You',
    'Autoliike':                             'Dealership',
    'Kierros 2/2 · Lopullinen':              'Round 2/2 · Final',
    'Opastuksen vaiheet':                    'Guide steps',
    'Takaisin':                              'Back',
    /* Strings also used elsewhere on the page */
    'Voit tehdä enintään kaksi vastatarjousta.': 'You can make at most two counter offers.',
    'Autoliike ottaa sinuun yhteyttä.':      'The dealership contacts you.',
    'Sovitte yhdessä auton luovutuksesta, aikataulusta, kauppasopimuksesta ja maksusta.':
      'Together you agree on the handover of the car, the schedule, the purchase agreement and the payment.',
    'Autoliike ottaa sinuun yhteyttä':       'The dealership contacts you',
    'Auton luovutus':                        'Handover of the car',
    /* Decision onboarding, variant 3 (Claude's draft from Jussi's topics). */
    'Hyväksyttyäsi tarjouksen':            'After you accept the offer',
    'Voit tehdä vastatarjouksen, korkein tarjous pysyy silti voimassa':
      'You can make a counter offer, and the highest offer still stays valid',
    'Autoliike voi hyväksyä vastatarjouksesi tai nostaa tarjoustaan, useimmiten saman päivän aikana. Voit tehdä enintään kaksi vastatarjousta.':
      'The dealership can accept your counter offer or raise its offer, most often the same day. You can make at most two counter offers.',
    'Autoliike ottaa sinuun yhteyttä. Olemme tukenasi ilmaiseksi, jos tarvitset apua.':
      'The dealership contacts you. We support you free of charge if you need help.',
    /* Decision onboarding, variant 4 */
    'Näet korkeimman tarjouksen. Jos siihen ei kuulu auton noutoa, näet myös toiseksi korkeimman. Voit hyväksyä tarjouksen tai tehdä vastatarjouksen.':
      'You see the highest offer. If it does not include pickup of the car, you also see the second highest. You can accept an offer or make a counter offer.',
    'Hyväksyttyäsi tarjouksen autoliike ottaa sinuun yhteyttä': 'After you accept an offer, the dealership contacts you',
    'Sovitte yhdessä luovutus- tai noutopäivän, ja auto pysyy sinulla siihen asti. Jos autossa on loppuvelkaa, autoliike maksaa sen pois ja vähentää summan kauppahinnasta.':
      'Together you agree on a handover or pickup day, and the car stays with you until then. If there is a loan left on the car, the dealership pays it off and deducts the amount from the purchase price.',
    'Jos teet vastatarjouksen, korkein tarjous pysyy voimassa': 'If you make a counter offer, the highest offer stays valid',
    'Autoliike voi hyväksyä vastatarjouksesi tai nostaa tarjoustaan. Voit tehdä enintään kaksi vastatarjousta.':
      'The dealership can accept your counter offer or raise its offer. You can make at most two counter offers.',
    /* Decision onboarding, variant 5 */
    'Näet korkeimman tarjouksen':            'You see the highest offer',
    'Jos siihen ei kuulu auton noutoa, näet myös toiseksi korkeimman tarjouksen.':
      'If it does not include pickup of the car, you also see the second highest offer.',
    'tai neuvotella hinnasta tekemällä vastatarjouksen.': 'or negotiate the price by making a counter offer.',
    'Jos teet vastatarjouksen':              'If you make a counter offer',
    'Et menetä korkeinta tarjousta':         'You do not lose the highest offer',
    'Korkein tarjous pysyy voimassa myös neuvottelun aikana.': 'It stays valid during the negotiation too.',
    'Autoliike voi hyväksyä vastatarjouksesi': 'The dealership can accept your counter offer',
    'tai tehdä oman vastatarjouksensa.':     'or make its own.',
    'Voit tehdä enintään kaksi vastatarjousta': 'You can make at most two counter offers',
    'Toisella kierroksella tekemäsi vastatarjous on lopullinen.': 'The one you make in the second round is final.',
    'Sovitte yhdessä auton luovutuksesta':   'Together you agree on the handover of the car',
    'Auto pysyy sinulla sovittuun luovutus- tai noutopäivään asti.':
      'The car stays with you until the agreed handover or pickup day.',
    'Loppuvelka ei estä auton myyntiä':      'A remaining loan does not prevent the sale',
    'Autoliike maksaa mahdollisen loppuvelan pois ja vähentää summan kauppahinnasta.':
      'The dealership pays off any remaining loan and deducts the amount from the purchase price.',
    /* Decision page survey (Contentsquare mock). The real survey is Finnish
       only. */
    'Anna palautetta: Mietityttääkö jokin päätöksenteossa?': 'Give feedback: Is anything on your mind as you decide?',
    'Seuraava':                              'Next',
    'Ohita':                                 'Skip',
    'Kiitos vastauksestasi!':                'Thank you for your answer!',
    'Kysely':                                'Survey'
  }
};

if (window.protoI18n) window.protoI18n.register(window.DECISION_I18N);
