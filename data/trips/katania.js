/* Katania 2026/27 — Sycylia, 23.12.2026–01.01.2027
   Dane wyjazdu. Silnik aplikacji siedzi w index.html i czyta je przez registerTrip().
   Dodanie kolejnego wyjazdu = nowy plik obok tego + jeden <script> w index.html. */

const KATANIA_SEED = {
    targetDate: "2026-12-23T04:30",
    isReturnMode: false,
    splitExpenses: [],
    removedBagSeedIds: [],
    startBari: [
        {id: 'ks0', text: '📦 <b>Walizka już czeka w Katanii.</b> Automat <b>ITCAT037695F</b>, Piazza Risorgimento, stacja ENI, czynny całą dobę. Odbiór <b>najpóźniej w środę 30.12 o 09:27</b> — potem paczka wraca do nadawcy. Kod i QR są w mailu InPost, nie w tej apce. Numer przesyłki jest w panelu InPost w zakładce Bagaże.', checked: false},
        {id: 'ks1', text: '<b>Lot tam: FR2726 · śr. 23.12 · 07:10 Kraków → 09:40 Katania</b> (2 godz. 30 min). Rezerwacja <b>B5MZJA</b>. Miejsca: Dawid <b>26E</b>, Gosia <b>26F</b>. Kolejka bez pierwszeństwa, wejście <b>tylnymi drzwiami</b>. Bramki zamykają się <b>06:40</b>.', checked: false},
        {id: 'ks2', text: '<b>Lot powrotny: FR2727 · pt. 01.01 · 10:05 Katania → 12:35 Kraków</b>. Te same miejsca: Dawid <b>26E</b>, Gosia <b>26F</b>, tylne drzwi. Bramki zamykają się <b>09:35</b>.', checked: false},
        {id: 'ks3', text: '⚠️ <b>CHECK-IN Ryanair</b> — otwiera się <b>22.12 o 07:10</b> (24h przed). Boarding passy na telefon! <a href="https://www.ryanair.com/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-yellow-400 text-slate-900 px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-plane"></i> Ryanair</a>', checked: false},
        {id: 'ks4', text: '<b>04:30 wyjazd na lotnisko</b> (Uber/taxi) — na miejscu ok. 05:00. <b>Bramki zamykają się 06:40!</b> Zimą doliczcie czas na odladzanie i korki.', checked: false},
        {id: 'ks5', text: 'Dokumenty: dowód/paszport, EKUZ, polisa <b>AXA 4585328846</b>. Pomoc 24h: <b>+48 22 575 97 28</b>. Powerbank i płyny 100ml do <b>podręcznego</b>.', checked: false},
        {id: 'ks6', text: 'Po wylądowaniu (09:40): <b>Alibus</b> z <b>Terminalu Bus</b> (dawny parking P2, zachodnia strona Terminalu A). Z hali przylotów idźcie za tablicami „Bus”. Bilet <b>4€</b> w apce <b>AMTS Smart Ticketing</b> — „Biglietto Alibus + linee urbane 90 minuti”. Skasuj go przy kasowniku od razu po wejściu. Każda osoba potrzebuje własnego biletu. <b>23.12 zwykłe autobusy są darmowe, Alibus nie.</b> Wysiądźcie na <b>Piazza Stesicoro</b>.', checked: false},
        {id: 'ks6b', text: '🎫 Na cały wyjazd potrzeba <b>4 biletów Alibus</b>: Ty i Gosia, tam i z powrotem. Bilet z apki trzeba wykorzystać w ciągu <b>15 dni od zakupu</b>. Jeden bilet działa 90 minut od skasowania, więc na powrót 1.01 kupcie nowe.', checked: false},
        {id: 'ks7', text: '⚠️ <b>Check-in dopiero 16:00–22:00</b>, a w mieście jesteście ok. 10:30. Najpierw odbierzcie walizkę na Piazza Risorgimento, potem Duomo i zakupy. Napisz gospodarzowi o godzinie przyjazdu. Instrukcje meldunku są w apce Booking.', checked: false},
        {id: 'ks8', text: '🎄 <b>Zakupy zrób 23 i 24 grudnia.</b> 25 i 26 grudnia sklepy i większość lokali są zamknięte, 1 stycznia też.', checked: false},
        {id: 'ks9', text: '🥂 <b>Sylwester:</b> zarezerwuj kolację (cenone) z wyprzedzeniem — w Katanii restauracje 31.12 działają tylko na rezerwacje i stałe menu.', checked: false},
        {id: 'ks10', text: '🚕 <b>Powrót 1 stycznia:</b> check-out do 10:00, a samolot startuje 10:05 — musicie wyjść ok. <b>06:45</b>. Walizkę nadajcie InPostem <b>31.12 po południu</b> w tym samym automacie, w którym ją odbieracie. Etykieta powrotna musi być <b>wydrukowana</b>. Zamów transport na lotnisko dzień wcześniej.', checked: false},
        {id: 'ks11', text: '🖨️ <b>Przed wyjazdem z Krakowa:</b> kup przesyłkę powrotną Katania → Polska i <b>wydrukuj etykietę</b>. We Włoszech automat nie przyjmie paczki bez wydruku. Weź też taśmę.', checked: false}
    ],
    shopData: [
        {id: 'ksh1', text: 'Zgrzewka wody mineralnej', checked: false},
        {id: 'ksh2', text: 'Śniadania: pieczywo, owoce, kawa', checked: false},
        {id: 'ksh3', text: '🎄 Zapasy na 25–26.12 (sklepy zamknięte!)', checked: false},
        {id: 'ksh4', text: 'Kolacja wigilijna — ryba z Pescherii, panettone/panforte', checked: false},
        {id: 'ksh5', text: 'Wino z Etny (Etna Rosso / Nerello Mascalese)', checked: false},
        {id: 'ksh6', text: '🥂 Prosecco/spumante na sylwestra', checked: false},
        {id: 'ksh7', text: '🧲 Magnesy na pamiątkę (Taormina — dzień 4)', checked: false},
        {id: 'ksh8', text: '🧲 Magnesy i pamiątki — ostatnia szansa (Katania, 29–31.12)', checked: false},
        {id: 'ksh9', text: 'Pistacje z Bronte, marcepan, cannoli na prezenty', checked: false},
        {id: 'ksh10', text: 'Zapasy na 1 stycznia (sklepy zamknięte, wylot rano)', checked: false}
    ],
    checkoutData: [
        {id: 'kco1', text: 'Wyrzucone śmieci', checked: false},
        {id: 'kco2', text: 'Sprawdzone szuflady i sejf (dokumenty!)', checked: false},
        {id: 'kco3', text: 'Ładowarki z gniazdek', checked: false},
        {id: 'kco4', text: '<b>NAGRAĆ WIDEO CAŁEGO MIESZKANIA</b> przy wyjściu', checked: false},
        {id: 'kco5', text: 'Klucze zwrócone według instrukcji gospodarza', checked: false},
        {id: 'kco6', text: 'Walizka nadana InPostem 31.12 — rano tylko plecaki', checked: false},
        {id: 'kco7', text: 'Wyjście <b>06:45</b> — sprawdź, czy transport na lotnisko czeka', checked: false}
    ],
    bagsData: [
        {
            id: 'bagTemp', name: 'Tymczasowa', icon: 'fa-hourglass-half', color: 'text-amber-600', temp: true,
            items: []
        },
        {
            id: 'bag1', name: 'Walizka (Główna)', icon: 'fa-suitcase', color: 'text-slate-600',
            items: []
        },
        {
            id: 'bag2', name: 'Plecak Dawida (Pod fotel)', icon: 'fa-backpack', color: 'text-blue-600',
            items: []
        },
        {
            id: 'bag3', name: 'Plecak Gosi (Pod fotel)', icon: 'fa-backpack', color: 'text-pink-600',
            items: []
        }
    ],
    planBari: [
        {
            id: 'kt1', date: 'Dzień 1 (23.12) - Przylot 09:40, Katania, check-in 16:00',
            items: [
                {id: 'kt1i0', text: '<b>04:30</b> — wyjazd z domu na lotnisko w Krakowie. <b>Bramki zamykają się 06:40!</b> Grudzień = odladzanie, wyjedź z zapasem.', checked: false},
                {id: 'kt1ryanair', text: '⚠️ <b>CHECK-IN Ryanair</b> zrobiony? Boarding passy w telefonie (lot FR2726, rezerwacja B5MZJA). Dawid <b>26E</b>, Gosia <b>26F</b>, wejście tylnymi drzwiami. <a href="https://www.ryanair.com/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-yellow-400 text-slate-900 px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-plane"></i> Ryanair</a>', checked: false, checkin: true},
                {id: 'kt1i1', text: '<b>07:10 → 09:40 — lot FR2726 Kraków → Katania</b> (2 godz. 30 min). Miejsca 26E i 26F.', checked: false},
                {id: 'kt1i2', text: '<b>Alibus</b> do centrum: z hali przylotów idźcie za tablicami „Bus” do <b>Terminalu Bus</b> (dawny parking P2, zachodnia strona Terminalu A). Bilet <b>4€</b> w apce <b>AMTS Smart Ticketing</b>. Status „Da validare” znaczy, że bilet jest kupiony, ale nieskasowany — <b>skasuj go przy kasowniku zaraz po wejściu</b>. Wysiądźcie na <b>Piazza Stesicoro</b>, ok. 10 min pieszo od apartamentu. 23.12 zwykłe autobusy są darmowe, Alibus zostaje płatny. <button type="button" onclick="event.stopPropagation();focusMapPoi(\'kat-stesicoro\')" class="inline-block mt-1 bg-slate-700 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-map"></i> Stesicoro</button>', checked: false},
                {id: 'kt1inpost', text: '📦 <b>Odbierz walizkę</b> z automatu <b>ITCAT037695F</b>, Piazza Risorgimento, stacja ENI. Czynny całą dobę. Z Piazza Stesicoro ok. 20 min pieszo albo taxi. Zeskanuj QR albo wpisz PIN z maila InPost. <b>Termin: środa 30.12, 09:27.</b> <a href="https://maps.google.com/?q=Piazza+Risorgimento,+95122+Catania" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-location-arrow"></i> Nawiguj</a> <button type="button" onclick="event.stopPropagation();focusMapPoi(\'kat-inpost\')" class="inline-block mt-1 bg-slate-700 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-map"></i> Pinezka</button>', checked: false},
                {id: 'kt1i3', text: '⏳ <b>Check-in dopiero 16:00–22:00</b>. Z walizką nie chodźcie pół dnia po mieście: po odbiorze zostawcie ją u gospodarza, jeśli się zgodzi, albo w przechowalni. Do 16:00 Duomo, arancino i zakupy.', checked: false},
                {id: 'kt1i4', text: 'Pierwszy posiłek: <b>arancino</b> i <b>cipollina</b> w barze na Via Etnea — sycylijskie śniadanie na stojąco.', checked: false},
                {id: 'kt1siesta', text: '13:00–16:30 — <b>SJESTA</b>: część sklepów i lokali zamknięta. Zaplanuj lunch przed 13:00 albo po 16:30.', checked: false, siesta: true},
                {id: 'kt1i5', text: '<b>Piazza del Duomo</b>, fontanna <b>u Liotru</b> (słoń z lawy) i katedra św. Agaty — 10 min pieszo od apartamentu.', checked: false},
                {id: 'kt1i6', text: '🎄 <b>ZAKUPY DZIŚ I JUTRO!</b> 25 i 26 grudnia wszystko zamknięte. Woda, śniadania, kolacja wigilijna, zapasy na dwa dni świąt. Najbliższy większy sklep: <b>Lidl, Corso Sicilia 64</b>, przy Piazza Stesicoro. <button type="button" onclick="event.stopPropagation();focusMapPoi(\'kat-lidl\')" class="inline-block mt-1 bg-slate-700 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-map"></i> Lidl</button>', checked: false},
                {id: 'kt1i7', text: '<b>16:00–22:00 CHECK-IN</b> — „Karizza Home”, Via Zappalà-Gemelli 4. Instrukcje zameldowania masz w apce Booking. <a href="https://maps.google.com/?q=Via+Zappal%C3%A0-Gemelli+4,+95121+Catania+CT" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-location-arrow"></i> Apartament</a>', checked: false},
                {id: 'kt1i8', text: 'Weź <b>gotówkę na taksę klimatyczną</b>. W apartamencie to <b>3€ od osoby za noc, maksymalnie 4 noce</b> — przy Was dwojgu do <b>24€</b>. Płaci się ją zwykle na miejscu, poza rezerwacją Booking. Jeśli gospodarz poda inną kwotę, zapytaj dlaczego.', checked: false},
                {id: 'kt1i9', text: 'Wieczorem: świąteczne iluminacje na <b>Via Etnea</b> i kolacja w starym mieście.', checked: false}
            ]
        },
        {
            id: 'kt2', date: 'Dzień 2 (24.12) - Wigilia w Katanii',
            items: [
                {id: 'kt2i1', text: 'Rano <b>Pescheria (A Piscaria)</b> — targ rybny tuż za Piazza Duomo. W Wigilię największy ruch w roku, świeże ryby i owoce morza. Czynny <b>tylko rano</b>, do ~14:00.', checked: false},
                {id: 'kt2i2', text: '⚠️ <b>Ostatnie zakupy przed świętami</b> — 24.12 sklepy zamykają wcześniej (ok. 13:00–14:00), 25 i 26 grudnia są zamknięte.', checked: false},
                {id: 'kt2siesta', text: '13:00–16:30 — <b>SJESTA</b>, a w Wigilię miasto zamyka się jeszcze wcześniej.', checked: false, siesta: true},
                {id: 'kt2i3', text: 'Popołudniowy spacer: <b>Via Etnea</b>, <b>Villa Bellini</b> i szopki (presepi) w kościołach starego miasta.', checked: false},
                {id: 'kt2i4', text: '🎄 <b>Wigilia w apartamencie</b> — kolacja z tego, co kupiliście na targu.', checked: false},
                {id: 'kt2i5', text: '<b>Pasterka</b> w katedrze św. Agaty ok. północy — godzinę sprawdź na tablicy przy wejściu.', checked: false}
            ]
        },
        {
            id: 'kt3', date: 'Dzień 3 (25.12) - Boże Narodzenie, miasto zamknięte',
            items: [
                {id: 'kt3i1', text: '⚠️ <b>Wszystko zamknięte:</b> sklepy, muzea, targ. <b>Autobus AST na Etnę dziś NIE kursuje.</b> Otwarte są tylko nieliczne restauracje — i tylko z rezerwacją.', checked: false},
                {id: 'kt3i2', text: 'Msza w <b>katedrze św. Agaty</b> — świąteczne msze przez cały dzień.', checked: false},
                {id: 'kt3i3', text: 'Spacer po pustym mieście: <b>Via Crociferi</b> (najpiękniejsza barokowa uliczka), <b>Teatro Romano</b> z zewnątrz, plac Duomo bez tłumów — najlepsze zdjęcia w roku.', checked: false},
                {id: 'kt3i4', text: 'Dłuższy spacer nad morze: <b>Lungomare</b> i port. Grudzień w Katanii to zwykle 15–17°C w dzień.', checked: false},
                {id: 'kt3i5', text: 'Świąteczny obiad w apartamencie — z zapasów zrobionych 23–24.12.', checked: false}
            ]
        },
        {
            id: 'kt4', date: 'Dzień 4 (26.12) - Taormina (Santo Stefano)',
            items: [
                {id: 'kt4i1', text: '<b>Pociąg Catania Centrale → Taormina-Giardini</b> — regionale, zwykle 40–60 min, około <b>5,50€</b>. 26.12 to sobota i święto, kursów jest mniej — sprawdź rozkład rano. <a href="https://www.trenitalia.com/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-train"></i> Trenitalia</a>', checked: false},
                {id: 'kt4checkin', text: '⚠️ <b>Bilet Trenitalia</b>: w apce bilet regionalny aktywuje się sam o godzinie odjazdu. Papierowy skasuj w kasowniku na stacji przed wejściem do pociągu.', checked: false, checkin: true},
                {id: 'kt4i2', text: '⚠️ <b>Stacja jest na poziomie morza</b>, a Taormina wysoko na skale. Najprościej kupić bilet Trenitalia do <b>Taormina Centro</b> — wtedy w cenie jest autobus <b>Taormina Link za 2€</b> spod stacji. Można też wziąć autobus Interbus albo taxi. Pieszo to męcząca wspinaczka.', checked: false},
                {id: 'kt4i3', text: '<b>Teatro Antico</b> — grecki teatr z Etną w tle. Bilet <b>14€</b>. W grudniu zwiedzanie mniej więcej do <b>16:45</b>, kasa do 16:00. Wejdźcie przed 15:00. Sentiero Goethe i Antiquarium są zamknięte.', checked: false},
                {id: 'kt4i4', text: '<b>Corso Umberto</b> — główny deptak, punkty widokowe na <b>Isola Bella</b> i zatokę.', checked: false},
                {id: 'kt4magnet', text: '🧲 <b>Magnesy na pamiątkę!</b> Sklepiki przy Corso Umberto — najlepszy wybór na całym wyjeździe.', checked: false, magnet: true},
                {id: 'kt4i5', text: 'Powrót pociągiem przed wieczorem — <b>sprawdź godzinę ostatniego kursu</b>, zimą jeżdżą rzadziej.', checked: false}
            ]
        },
        {
            id: 'kt5', date: 'Dzień 5 (27.12) - Etna ❄️',
            items: [
                {id: 'kt5i1', text: '⚠️ <b>Potwierdź wczoraj wieczorem:</b> czy autobus kursuje (astsicilia.it) i jaka jest pogoda na górze. Zimą kursy bywają odwoływane, a funivia zamykana przy wietrze.', checked: false},
                {id: 'kt5i2', text: '<b>07:45</b> — bądźcie na <b>Piazza Papa Giovanni XXIII</b> (plac przed Catania Centrale). Przystanek AST po wschodniej stronie placu.', checked: false},
                {id: 'kt5i3', text: '<b>08:15 — autobus AST → Rifugio Sapienza</b> (~2 godz., na miejscu ok. 10:15). Bilet <b>6,60€ w obie strony u kierowcy — miej gotówkę</b>. Kupno wcześniej NIE rezerwuje miejsca, więc przyjdź wcześniej.', checked: false},
                {id: 'kt5i4', text: '🧥 <b>UBIERZ SIĘ JAK W GÓRY:</b> na 1900 m będzie około zera lub mniej, wiatr i śnieg. Czapka, rękawiczki, kurtka, ciepłe buty, okulary przeciwsłoneczne (śnieg oślepia).', checked: false, sec: true},
                {id: 'kt5i5', text: '<b>Crateri Silvestri</b> — krater tuż przy parkingu, ~10 min pieszo, za darmo. Zimą często w śniegu.', checked: false},
                {id: 'kt5i6', text: '<b>Funivia dell\'Etna</b> (opcjonalnie) — kolejka na 2500 m, <b>54€</b> w obie strony. Oficjalnie 8:30–16:45, ostatni zjazd 17:15, ale zimą godziny zależą od wiatru. <b>Kursuje tylko przy dobrej pogodzie</b> — status i godziny sprawdź rano na funiviaetna.com.', checked: false},
                {id: 'kt5i7', text: 'Lunch w <b>Rifugio Sapienza</b> — gorąca zupa i coś na rozgrzewkę.', checked: false},
                {id: 'kt5i8', text: '⚠️ <b>16:30 — autobus wraca punktualnie</b>. Spóźnienie = taxi za bardzo duże pieniądze albo nocleg na górze. W Katanii ok. 18:30.', checked: false, sec: true}
            ]
        },
        {
            id: 'kt6', date: 'Dzień 6 (28.12) - Syrakuzy i Ortygia',
            items: [
                {id: 'kt6i1', text: '⚠️ <b>Do Syrakuz nie jedzie pociąg.</b> Do 31.01.2027 linia jest w remoncie. Trenitalia podstawia <b>autobus z Catania Centrale</b>. Bilet kupujecie jak na pociąg, do Siracusa, około <b>8–9€</b>. Czas sprawdźcie przy zakupie: część kursów trwa około godziny, część około dwóch. <a href="https://www.trenitalia.com/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-train"></i> Trenitalia</a>', checked: false},
                {id: 'kt6checkin', text: '⚠️ <b>Bilet Trenitalia</b>: w apce bilet aktywuje się sam o godzinie odjazdu. Na autobus zastępczy wsiądźcie o godzinie z biletu. Autobus staje przy <b>via On. Giuseppe Rubino</b>, nie na placu przed stacją.', checked: false, checkin: true},
                {id: 'kt6i2', text: 'Z via Rubino na <b>Ortygię</b> idźcie pieszo albo autobusem miejskim — wyspa to najstarsza część Syrakuz. Czas dojścia sprawdźcie na mapie po wyjściu z autobusu.', checked: false},
                {id: 'kt6i3', text: '<b>Duomo na Ortygii</b> — katedra zbudowana w kolumnach greckiej świątyni Ateny. Obok <b>Fonte Aretusa</b> z papirusami.', checked: false},
                {id: 'kt6siesta', text: '13:00–16:30 — <b>SJESTA</b>: część lokali i sklepów zamknięta, muzea mają krótsze godziny zimowe.', checked: false, siesta: true},
                {id: 'kt6i4', text: '<b>Parco Archeologico della Neapolis</b> — Ucho Dionizosa i grecki teatr. 28.12 to poniedziałek: <b>8:30–16:40</b>, ostatni bilet o <b>15:30</b>. Bilet <b>14€</b>.', checked: false},
                {id: 'kt6i5', text: 'Powrót autobusem Trenitalia wieczorem — ostatnie kursy sprawdźcie rano przy zakupie biletu.', checked: false}
            ]
        },
        {
            id: 'kt7', date: 'Dzień 7 (29.12) - Katania na spokojnie',
            items: [
                {id: 'kt7i1', text: 'Rano <b>Pescheria</b> — targ rybny w pełnej krasie (czynny rano, w niedziele nieczynny). Zaraz obok targ warzywny.', checked: false},
                {id: 'kt7i2', text: '<b>Katedra św. Agaty</b> i <b>Piazza del Duomo</b> na spokojnie, bez świątecznego pośpiechu.', checked: false},
                {id: 'kt7i3', text: '<b>Monastero dei Benedettini</b> — jeden z największych klasztorów w Europie, dziś uniwersytet. Zwiedzanie tylko z przewodnikiem, około 75 min. Bilet <b>10€</b>, <b>rezerwacja obowiązkowa</b> na monasterodeibenedettini.it. 29.12 wizyty 10:00–17:00. <a href="https://www.monasterodeibenedettini.it/percorsi-guidati/visita-il-monastero-dei-benedettini/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-amber-600 text-white px-2 py-1 rounded text-xs font-bold">Rezerwacja</a>', checked: false},
                {id: 'kt7siesta', text: '13:00–16:30 — <b>SJESTA</b>: zaplanuj lunch przed 13:00.', checked: false, siesta: true},
                {id: 'kt7i4', text: '<b>Castello Ursino</b> jest zamknięty na remont, otwarcie zapowiadane na 2027. Zamek obejrzyjcie z zewnątrz. Część zbiorów jest w <b>Pinakotece Santa Chiara</b> przy via Castello Ursino. Potem <b>Teatro Romano</b> — rzymski teatr wciśnięty między kamienice.', checked: false},
                {id: 'kt7i5', text: 'Kawa i <b>cannolo</b> na Via Etnea, o zachodzie widok na Etnę z <b>Villa Bellini</b>.', checked: false},
                {id: 'kt7magnet', text: '🧲 <b>Magnesy i pamiątki</b> — pistacje z Bronte, marcepan, wino z Etny.', checked: false, magnet: true}
            ]
        },
        {
            id: 'kt8', date: 'Dzień 8 (30.12) - Acireale i Riviera dei Ciclopi',
            items: [
                {id: 'kt8inpost', text: '📦 <b>Jeśli walizki jeszcze nie macie: odbierzcie ją dziś rano.</b> Automat ITCAT037695F, Piazza Risorgimento. Termin: <b>środa 30.12, 09:27</b>. Potem paczka wraca do nadawcy. Na Acireale wyjedźcie dopiero po odbiorze.', checked: false, sec: true},
                {id: 'kt8i1', text: '<b>Acireale</b> — pociąg regionale z Catania Centrale, około 15–20 min. Cenę pokaże Trenitalia. Stacja jest poza barokowym centrum: dalej pieszo albo lokalnym autobusem. Cel: <b>Piazza Duomo</b>.', checked: false},
                {id: 'kt8checkin', text: '⚠️ <b>Bilet Trenitalia</b>: w apce aktywuje się sam o godzinie odjazdu. Papierowy skasuj na stacji.', checked: false, checkin: true},
                {id: 'kt8i2', text: '<b>Aci Trezza</b> — skały Cyklopów wystające z morza. Z Acireale nie ma tu stacji kolejowej: autobus albo taxi. Rozkład sprawdźcie w Moovit wieczorem wcześniej.', checked: false},
                {id: 'kt8siesta', text: '13:00–16:30 — <b>SJESTA</b>: w mniejszych miastach zamykają dokładniej niż w Katanii.', checked: false, siesta: true},
                {id: 'kt8i3', text: '<b>Aci Castello</b> — normański zamek na czarnej lawie nad samym morzem. Z Aci Trezza to krótki przejazd autobusem albo taxi, potem powrót do Katanii.', checked: false},
                {id: 'kt8i4', text: '🥂 <b>Ostatni moment na rezerwację kolacji sylwestrowej</b>, jeśli jeszcze jej nie macie. Sprawdź też, czy potrzebujecie biletów na koncert na Piazza Duomo.', checked: false, sec: true},
                {id: 'kt8i5', text: 'Powrót do Katanii na kolację.', checked: false}
            ]
        },
        {
            id: 'kt9', date: 'Dzień 9 (31.12) - Sylwester 🥂',
            items: [
                {id: 'kt9i1', text: '<b>Zakupy rano</b> — 1 stycznia wszystko zamknięte, a wy wychodzicie o świcie. Weźcie coś na śniadanie w podróż.', checked: false},
                {id: 'kt9i2', text: '🚕 <b>NAJWAŻNIEJSZE DZIŚ: zamów transport na lotnisko na jutro rano.</b> Wyjazd ok. 06:45. Alibus kursuje też w święta (od 04:40, co ~20–25 min, 4€), ale 1 stycznia nad ranem pewniejsze jest zamówione taxi.', checked: false, sec: true},
                {id: 'kt9inpost', text: '📦 <b>Po południu nadajcie walizkę</b> w tym samym automacie: <b>ITCAT037695F</b>, Piazza Risorgimento, stacja ENI. Czynny całą dobę. Naklejcie <b>wydrukowaną etykietę</b> powrotną, kod dobrze widoczny. Powerbank, płyny, leki i dokumenty wyjmijcie do plecaka. Na ekranie wybierzcie nadanie, zeskanujcie etykietę i zamknijcie skrytkę. <a href="https://maps.google.com/?q=Piazza+Risorgimento,+95122+Catania" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-location-arrow"></i> Nawiguj</a> <button type="button" onclick="event.stopPropagation();focusMapPoi(\'kat-inpost\')" class="inline-block mt-1 bg-slate-700 text-white px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-map"></i> Pinezka</button>', checked: false, sec: true},
                {id: 'kt9i3', text: '<b>Spakujcie plecaki przed wyjściem na sylwestra</b> — jutro rano nie będzie na to czasu ani siły. Walizka ma już być nadana.', checked: false, sec: true},
                {id: 'kt9ryanair', text: '⚠️ <b>CHECK-IN Ryanair na powrót</b> — otwiera się dziś o <b>10:05</b> (24h przed lotem FR2727). Zrób go od razu rano. <a href="https://www.ryanair.com/" target="_blank" onclick="event.stopPropagation()" class="inline-block mt-1 bg-yellow-400 text-slate-900 px-2 py-1 rounded text-xs font-bold"><i class="fa-solid fa-plane"></i> Ryanair</a>', checked: false, checkin: true},
                {id: 'kt9i4', text: 'Popołudnie na spokojnie — ostatnia kawa na Via Etnea, ostatnie pamiątki.', checked: false},
                {id: 'kt9magnet', text: '🧲 <b>Ostatnia szansa na magnesy</b> — jutro nic nie będzie otwarte.', checked: false, magnet: true},
                {id: 'kt9i5', text: '<b>Cenone</b> — sylwestrowa kolacja (tylko z rezerwacją, stałe menu) albo kolacja w apartamencie.', checked: false},
                {id: 'kt9i6', text: '🎆 <b>Północ na Piazza del Duomo</b> — koncert i fajerwerki. Program miasto ogłasza w grudniu. Uwaga na petardy w bocznych uliczkach.', checked: false}
            ]
        },
        {
            id: 'kt10', date: 'Dzień 10 (01.01) - Check-out 06:45, wylot 10:05 ✈️',
            items: [
                {id: 'kt10i1', text: '⚠️ <b>Check-out jest „do 10:00”, ale samolot startuje 10:05</b> — wychodzicie dużo wcześniej. Pobudka ok. <b>05:45</b>.', checked: false, sec: true},
                {id: 'kt10i2', text: '<b>06:45 — wyjście z apartamentu.</b> <b>NAGRAJ WIDEO</b> całego mieszkania, wyrzuć śmieci, klucze według instrukcji gospodarza.', checked: false, sec: true},
                {id: 'kt10inpost', text: '📦 <b>Walizka powinna być nadana wczoraj</b> w automacie ITCAT037695F na Piazza Risorgimento. Dziś wychodzicie o 06:45 tylko z plecakami. Jeśli wczoraj nie zdążyliście, automat działa całą dobę, ale nadanie rano zjada zapas czasu przed lotem.', checked: false, sec: true},
                {id: 'kt10i3', text: '<b>Transport na lotnisko</b> — zamówione taxi albo Alibus z <b>Piazza Stesicoro</b> / Catania Centrale. Bilet Alibus <b>4€</b> w apce AMTS, skasowany przy wejściu. Kursuje też w święta od 04:40. Na lotnisku bądźcie <b>ok. 07:45</b>.', checked: false},
                {id: 'kt10ryanair', text: '⚠️ <b>Boarding passy FR2727</b> w telefonie (rezerwacja B5MZJA)? Dawid <b>26E</b>, Gosia <b>26F</b>, tylne drzwi. Check-in otworzył się wczoraj o 10:05.', checked: false, checkin: true},
                {id: 'kt10i4', text: 'Walizka wraca InPostem, więc na lotnisku od razu na kontrolę z plecakami. Nadanie bagażu Was nie dotyczy.', checked: false},
                {id: 'kt10i5', text: '<b>KONTROLA BEZPIECZEŃSTWA</b>: płyny 100ml w worku, elektronika i powerbank osobno. Wino i likiery zostały w walizce nadanej InPostem — do plecaka ich nie bierzcie.', checked: false, sec: true},
                {id: 'kt10i6', text: '🇪🇺 Włochy → Polska = <b>Schengen</b>, bez kontroli granicznej. Dowód/paszport do linii i przy bramce.', checked: false},
                {id: 'kt10i7', text: 'Tablica odlotów — <b>numer gate</b> pojawia się ~40–60 min przed odlotem. <b>Bramki zamykają się 09:35.</b>', checked: false},
                {id: 'kt10i8', text: '<b>10:05 → 12:35 — lot FR2727 Katania → Kraków.</b> Szczęśliwego Nowego Roku! 🎉', checked: false}
            ]
        }
    ],
    transportStopPhotos: [],
    ticketPhotos: [],
    customMapPins: [],
    foodSpots: [],
    journalEntries: [],
    cashStart: { dawid: 50, gosia: 50 },
    bagLayoutVersion: 1,
    planVersion: 3,
    planDayMeta: {
        kt1: { outbound: '04:30 wyjazd · 07:10 lot', return: '09:40 przylot' },
        kt2: { outbound: '', return: '' },
        kt3: { outbound: '', return: '' },
        kt4: { outbound: 'pociąg do Taormina-Giardini', return: 'pociąg do Katanii' },
        kt5: { outbound: '08:15 AST na Etnę', return: '16:30 zjazd' },
        kt6: { outbound: 'autobus Trenitalia do Syrakuz', return: 'autobus do Katanii' },
        kt7: { outbound: '', return: '' },
        kt8: { outbound: 'pociąg do Acireale', return: 'powrót do Katanii' },
        kt9: { outbound: 'nadanie walizki po południu', return: '' },
        kt10: { outbound: '06:45 wyjście', return: '10:05 wylot' }
    }
};

registerTrip('katania', {
    theme: { primary: '#1f6b45', accent: '#d4a017', dark: '#123524', light: '#f3f8f4', bar: '#123524' },
    mapZoneOrder: ['katania', 'etna', 'taormina', 'siracusa', 'acireale'],
    planDays: {
        kt1: { date: '2026-12-23', lat: 37.502, lng: 15.087, label: 'Przylot · Katania', mapZones: ['katania'], mapHint: 'Przylot · lotnisko, przystanek Alibus i apartament na mapie Katanii.' },
        kt2: { date: '2026-12-24', lat: 37.502, lng: 15.087, label: 'Wigilia · Katania', mapZones: ['katania'], mapHint: 'Targ Pescheria i katedra tuż obok apartamentu.' },
        kt3: { date: '2026-12-25', lat: 37.502, lng: 15.087, label: 'Boże Narodzenie', mapZones: ['katania'], mapHint: 'Miasto zamknięte · spacer po starówce i nad morze.' },
        kt4: { date: '2026-12-26', lat: 37.852, lng: 15.292, label: 'Taormina', mapZones: ['taormina', 'katania'], mapHint: 'Pociąg ~45 min · stacja jest nad morzem, miasto wysoko — autobus pod górę.' },
        kt5: { date: '2026-12-27', lat: 37.700, lng: 14.999, label: 'Etna (1900 m)', mapZones: ['etna', 'katania'], mapHint: 'Autobus AST 08:15 z placu przed Centrale · Rifugio Sapienza i kratery na mapie.' },
        kt6: { date: '2026-12-28', lat: 37.059, lng: 15.293, label: 'Syrakuzy · Ortygia', mapZones: ['siracusa', 'katania'], mapHint: 'Autobus Trenitalia z Catania Centrale · przystanek via Rubino, Ortygia i Neapolis na mapie.' },
        kt7: { date: '2026-12-29', lat: 37.502, lng: 15.087, label: 'Katania', mapZones: ['katania'], mapHint: 'Dzień w mieście · targ, klasztor, zamek i Villa Bellini.' },
        kt8: { date: '2026-12-30', lat: 37.613, lng: 15.166, label: 'Acireale · Aci Trezza', mapZones: ['acireale', 'katania'], mapHint: 'Barok Acireale i skały Cyklopów nad morzem.' },
        kt9: { date: '2026-12-31', lat: 37.502, lng: 15.087, label: 'Sylwester', mapZones: ['katania'], mapHint: 'Piazza del Duomo · koncert i fajerwerki o północy.' },
        kt10: { date: '2027-01-01', lat: 37.467, lng: 15.068, label: 'Katania → lotnisko', mapZones: ['katania'], mapHint: 'Powrót · apartament, Catania Centrale i lotnisko na mapie.' }
    },
    def: {
        id: 'katania',
        roomId: 'katania-2026',
        lsPrefix: 'kataniaApp_',
        name: 'Katania 2026/27',
        short: 'Katania',
        subtitle: 'Sycylia · Via Zappalà-Gemelli 4',
        icon: 'fa-mountain-sun',
        appTitle: 'Katania Autopilot ✈️',
        greetings: {
            morning: 'Buongiorno Dawid! ☕',
            afternoon: 'Buon pomeriggio! Uwaga na sjestę 🌞',
            evening: 'Buonasera! Czas na winko z Etny 🍷'
        },
        start: '2026-12-23',
        end: '2027-01-01',
        departureAt: '2026-12-23T04:30:00',
        returnLabel: 'do Krakowa',
        seed: KATANIA_SEED,
        inpost: {
            sendFrom: '2026-12-10',
            sendBy: '2026-12-20',
            arrivalWindow: 'już w automacie',
            pickupFrom: '2026-12-21',
            pickupUntil: '30.12, 09:27',
            pickupUntilDate: '2026-12-30',
            pickupCity: 'Katanii',
            returnDate: '2026-12-31',
            returnWhen: '31.12 po południu',
            returnArrival: 'zwykle w ciągu kilku dni roboczych',
            returnTransit: 'InPost podaje maksymalnie 11 dni roboczych',
            transit: 'dostarczona',
            holdNote: 'Termin z maila InPost: środa 30.12.2026, 09:27. Potem paczka wraca do nadawcy.',
            maxSize: 'gabaryt Duża',
            maxWeight: '25 kg',
            defaultTrackingOut: '200000053638000967575119',
            trackingOutLabel: 'Przesyłka tam (Polska → Katania)',
            trackingBackLabel: 'Przesyłka powrotna (Katania → Polska)',
            point: {
                code: 'ITCAT037695F',
                name: 'InPost Locker · Stazione di Servizio ENI',
                address: 'Piazza Risorgimento, 95122 Katania',
                hours: 'całą dobę, 7 dni w tygodniu',
                walk: '~20 min pieszo od apartamentu przy Duomo · automat stoi na zewnątrz',
                mapsQuery: 'Piazza+Risorgimento,+95122+Catania',
                poiId: 'kat-inpost',
                returnHint: 'Nadanie 31.12 po południu, w tym samym automacie. Etykieta musi być wydrukowana.'
            }
        },
        preDepartureChecklist: [
            'Check-in Ryanair zrobiony? Boarding passy FR2726 w telefonie (rezerwacja B5MZJA), miejsca 26E i 26F',
            'Wyjazd z domu 04:30 — bramki na lotnisku zamykają się 06:40, a w grudniu dochodzi odladzanie',
            'Paszporty / dowody, EKUZ i polisa AXA 4585328846 w podręcznym plecaku',
            'Powerbank i płyny 100ml do kuwety — powerbank nie może jechać w nadanej walizce',
            'Bilety Alibus w apce AMTS: po jednym na osobę, status ma być gotowy do skasowania',
            'Mail InPost z QR i PIN-em zapisany w telefonie — walizka czeka do 30.12, 09:27',
            'Ciepłe rzeczy na Etnę spakowane? Czapka, rękawiczki, kurtka i porządne buty',
            'Check-in w Katanii dopiero 16:00–22:00 — ustal z gospodarzem, gdzie zostawić bagaże',
            'Etykieta powrotna InPost kupiona i WYDRUKOWANA — we Włoszech bez wydruku nie nadacie walizki',
            'Kolacja sylwestrowa zarezerwowana? W Katanii 31.12 wchodzi się tylko z rezerwacją'
        ],
        magnetDays: ['2026-12-26', '2026-12-29', '2026-12-31'],
        checkoutVideoDate: '2027-01-01',
        checkoutDayLabel: 'dzień 10',
        startTabTitle: 'Start (23 grudnia)',
        siestaNote: 'Sjesta na Sycylii: <b>13:00 - 16:30</b>. Zimą część lokali zamyka się na dłużej, a 25–26.12 i 1.01 nie działa prawie nic.',
        planZonesNote: '<b>Różne dni = różne miejsca.</b> Pogoda przy każdym dniu jest lokalna — uwaga, na Etnie jest znacznie zimniej niż w mieście. <b>Mapa w Bazie</b> ma strefy: Katania, Etna, Taormina, Syrakuzy, Acireale.',
        apartment: {
            title: 'Via Zappalà-Gemelli 4',
            name: 'Karizza Home',
            address: 'Via Zappalà-Gemelli 4, 95121 Katania (CT)',
            mapsQuery: 'Via+Zappal%C3%A0-Gemelli+4,+95121+Catania+CT',
            checkinTitle: 'Check-in 16:00–22:00',
            checkinLines: [
                'Rezerwacja <b>Booking.com — potwierdzona</b> (2 625,31 zł). Instrukcje zameldowania są w apce Booking („Instrukcje zameldowania → Zobacz szczegóły”).',
                'Napisz gospodarzowi <b>godzinę przyjazdu</b> — lądujecie 9:40, a check-in jest dopiero od 16:00.',
                'Check-out: <b>do 10:00</b> w dniu 01.01, ale samolot startuje 10:05 — realnie wychodzicie ok. <b>06:45</b>. Nagraj wideo mieszkania!'
            ],
            hostLabel: 'Gospodarz (WhatsApp)',
            hostDefaultPhone: '',
            hostMessage: 'Buongiorno, siamo la prenotazione Booking per Karizza Home, Via Zappalà-Gemelli 4. '
        },
        transportNotesDefault: 'Alibus lotnisko ↔ Piazza Stesicoro (4€, apka AMTS) · Taormina i Acireale pociągiem · Syrakuzy autobusem Trenitalia — wpisz godziny',
        transportLinks: [
            { href: 'https://www.amts.ct.it/', title: 'AMTS · Alibus', note: 'Lotnisko ↔ centrum, 4€, kasowanie w autobusie', icon: 'fa-bus' },
            { href: 'https://www.astsicilia.it/', title: 'AST · Etna', note: 'Autobus 08:15 z Piazza Giovanni XXIII, bilet 6,60€ u kierowcy', icon: 'fa-mountain-sun' },
            { href: 'https://www.funiviaetna.com/', title: 'Funivia dell\'Etna', note: 'Kolejka na 2500 m, 54€, kursuje przy dobrej pogodzie', icon: 'fa-cable-car' }
        ],
        ticketRules: [
            '<b>Alibus (apka AMTS):</b> status „Da validare” znaczy, że bilet jest kupiony. Skasuj go przy kasowniku zaraz po wejściu. Każda osoba ma własny bilet.',
            '<b>Trenitalia, bilet w apce:</b> bilet regionalny aktywuje się sam o godzinie odjazdu. Na tej samej trasie można jechać innym pociągiem w ciągu 4 godzin.',
            '<b>Trenitalia, bilet papierowy:</b> skasuj w kasowniku na stacji przed wejściem do pociągu.',
            '<b>Syrakuzy:</b> do 31.01.2027 zamiast pociągu jedzie autobus Trenitalia. Bilet kupujesz jak na pociąg, do Siracusa.',
            '<b>AST na Etnę:</b> bilet 6,60€ w obie strony kupujesz u kierowcy, najlepiej gotówką.'
        ],
        insuranceNote: '23.12.2026–01.01.2027 · Europa · ochrona rozszerzona · 2 osoby · 156,60 PLN',
        insurance: {
            provider: 'AXA Assistance',
            shortProvider: 'AXA',
            helpLabel: 'AXA Pomoc 24h',
            policyNumber: '4585328846',
            helpPhone: '+48225759728',
            helpPhoneLabel: '+48 22 575 97 28',
            facts: [
                { label: 'Okres ochrony', value: '23.12.2026 od 00:00 → 01.01.2027' },
                { label: 'Liczba dni', value: '10' },
                { label: 'Wariant', value: 'Rozszerzona ochrona' },
                { label: 'Zakres terytorialny', value: 'Europa poza Polską' },
                { label: 'Liczba osób', value: '2' },
                { label: 'Składka', value: '156,60 zł · płatność jednorazowa' }
            ],
            insured: [
                'Dawid Rek — ur. 29.04.1994 (też ubezpieczający)',
                'Małgorzata Zięba — ur. 20.09.1993'
            ],
            coverage: [
                { label: 'Koszty leczenia i assistance', value: '500 000 zł' },
                { label: 'Następstwa nieszczęśliwych wypadków', value: '50 000 zł' },
                { label: 'Bagaż', value: '3 000 zł' },
                { label: 'Odpowiedzialność cywilna', value: '500 000 zł' }
            ],
            warnings: [
                'Ochrona zaczyna się <b>23.12 o 00:00</b>, jeszcze przed wyjazdem z domu o 04:30. Powrót jest 01.01.',
                'Przy lekarzu <b>najpierw dzwoń na +48 22 575 97 28</b> i podaj numer polisy 4585328846. W zagrożeniu życia najpierw 112.',
                'Planowana Etna (Rifugio Sapienza ok. 1900 m, kolejka do ok. 2500 m) jest poniżej progu 3500 m dla zwykłego trekkingu w warunkach AXA. Wejście ze sprzętem specjalistycznym albo powyżej 3500 m to już sport wysokiego ryzyka.',
                'Bagaż 3 000 zł dotyczy bagażu, który jedzie z Wami. Walizka w automacie InPost jest przesyłką — reklamację składasz w InPost.'
            ],
            images: [
                { src: 'assets/polisa-axa-katania-1.jpg', alt: 'Polisa AXA 4585328846 — strona 1' },
                { src: 'assets/polisa-axa-katania-2.jpg', alt: 'Polisa AXA 4585328846 — strona 2' }
            ]
        },
        cashNote: 'Odejmuje tylko wydatki <b>Gotówka</b> tej osoby z rozliczeń. Pamiętaj: bilet AST na Etnę (6,60€) kupujesz u kierowcy za gotówkę.',
        trainLinkNote: 'Wycieczki: Taormina, Syrakuzy, Acireale, Etna',
        features: { aptBus: false, falAlert: false, muvt: false },
        baggageFallback: {
            panelTitle: 'Plan B: walizka · Alibus · klucze',
            intro: 'Walizka już jest w automacie na Piazza Risorgimento. Tu jest odbiór, dojazd Alibusem i meldunek, gdy coś pójdzie nie tak.',
            parcelDelay: {
                heading: 'Walizka jeszcze nieodebrana',
                lead: 'Automat działa całą dobę. Odbiór najpóźniej <b>30.12 o 09:27</b>. Kod i QR są w mailu InPost.',
                steps: [
                    'Otwórz mail InPost i sprawdź, czy status nadal jest „gotowa do odbioru”.',
                    'Idź albo jedź na <b>Piazza Risorgimento</b>, automat <b>ITCAT037695F</b> przy stacji ENI.',
                    'Zeskanuj QR albo wpisz PIN z maila. Nie wpisuj kodu w tej apce.',
                    'Jeśli automat nie otwiera skrytki, zadzwoń na infolinię InPost i podaj numer przesyłki z panelu powyżej.'
                ],
                essentials: [
                    'Telefon z mailem InPost i naładowaną baterią',
                    'Dokument, gdyby punkt wymagał potwierdzenia odbiorcy'
                ],
                shopsHeading: 'Zakupy przed świętami',
                shopsNote: '<b>Lidl, Corso Sicilia 64</b> jest przy Piazza Stesicoro. 25 i 26 grudnia sklepy są zamknięte.',
                shopPoiIds: ['kat-lidl', 'kat-inpost']
            },
            checkIn: {
                heading: 'Check-in 16:00–22:00',
                lead: 'Apartament <b>Karizza Home</b>, Via Zappalà-Gemelli 4. Szczegóły zameldowania są w aplikacji Booking.',
                steps: [
                    { title: 'Rano napisz godzinę', detail: 'Podaj, że lądujecie o 9:40 i będziecie przy mieszkaniu około 16:00. Skopiuj wiadomość poniżej.' },
                    { title: 'Miej Booking pod ręką', detail: 'Rezerwacja jest potwierdzona. Instrukcje wejścia są w aplikacji Booking.' },
                    { title: 'Przy Via Zappalà-Gemelli 4', detail: 'Napisz, że jesteście pod drzwiami. Zapytaj o klucze, Wi-Fi, śmieci i kontakt w razie awarii.' },
                    { title: 'Check-out 01.01', detail: 'Oficjalnie do 10:00, ale samolot startuje o 10:05, więc wychodzicie około 06:45. Walizkę nadajcie 31.12. Nagraj wideo mieszkania.' }
                ],
                bring: [
                    'Dowód albo paszport',
                    'Telefon z Bookingiem',
                    'Gotówka na ewentualną taksę klimatyczną'
                ],
                messages: [
                    {
                        label: 'Wiadomość do gospodarza (IT)',
                        text: 'Buongiorno, siamo Dawid e Małgorzata, prenotazione Booking per Karizza Home, Via Zappalà-Gemelli 4. Arriviamo a Catania verso le 10:30 e vorremmo fare il check-in alle 16:00. Grazie!'
                    },
                    {
                        label: 'PL — co to znaczy',
                        text: 'Dzień dobry, jesteśmy Dawid i Małgorzata, rezerwacja Booking Karizza Home, Via Zappalà-Gemelli 4. Przylatujemy do Katanii około 10:30 i chcemy zameldować się o 16:00. Dziękujemy!'
                    },
                    {
                        label: 'Pod drzwiami (IT)',
                        text: 'Buongiorno, siamo la prenotazione Booking per Via Zappalà-Gemelli 4. Siamo qui davanti all\'ingresso.'
                    }
                ]
            },
            phrasesHeading: 'Przy automacie InPost',
            phrasesLead: 'Automat jest samoobsługowy. Te zdania przydadzą się, gdy trzeba zapytać obsługę stacji ENI.',
            pickupPhrases: [
                {
                    label: 'Gdzie jest automat',
                    pl: 'Dzień dobry, gdzie jest automat InPost?',
                    it: 'Buongiorno, dov\'è il locker InPost, per favore?',
                    en: 'Hello, where is the InPost locker, please?'
                },
                {
                    label: 'Skrytka się nie otwiera',
                    pl: 'Skrytka się nie otwiera. Mam kod z maila.',
                    it: 'Il locker non si apre. Ho il codice nell\'email.',
                    en: 'The locker will not open. I have the code in the email.'
                }
            ],
            supportSteps: [
                'Numer przesyłki jest w panelu InPost powyżej.',
                'Infolinia InPost Włochy: <b>+39 02 3858 2894</b>, pon–sob 8:00–20:00.',
                'Po 30.12, 09:27 paczka wraca do nadawcy — wtedy kontakt z InPost Polska.'
            ]
        },
        bagOverrides: {
            bag1: { name: 'Walizka InPost — to jest w środku', icon: 'fa-box-open', color: 'text-amber-700' },
            bag2: { name: 'Plecak Dawida (na pokład)' },
            bag3: { name: 'Plecak Gosi (na pokład)' }
        },
        bagSeedItems: {
            bagTemp: [
                { id: 'kmtemp-note', text: '📋 <b>Z Monopoli: rzeczy z list plecaków Dawida i Gosi.</b> Przenieś ręcznie to, co bierzecie do Katanii.', qty: 1, checked: false },
                { id: 'kmtemp-d1', text: 'Paszporty / Dowody', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kmtemp-d2', text: 'Portfel (Karty płatnicze, EKUZ)', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kmtemp-d3', text: 'Powerbank (Musi być w podręcznym!)', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kmtemp-d4', text: 'Majtki', qty: 6, checked: false },
                { id: 'kmtemp-d5', text: 'Spodenki krótkie', qty: 3, checked: false },
                { id: 'kmtemp-d6', text: 'Spodnie długie', qty: 1, checked: false },
                { id: 'kmtemp-d7', text: 'Koszula', qty: 1, checked: false },
                { id: 'kmtemp-d8', text: 'T-shirty', qty: 3, checked: false },
                { id: 'kmtemp-d9', text: 'Kosmetyczka z płynami (work 100ml!)', sec: true, qty: 1, checked: false },
                { id: 'kmtemp-g1', text: 'Okulary przeciwsłoneczne', qty: 1, checked: false },
                { id: 'kmtemp-g2', text: 'Płyny/Błyszczyki Gosi (do worka 100ml!)', sec: true, qty: 1, checked: false }
            ],
            bag1: [
                { id: 'kb1n1', text: 'Kurtka czarna', qty: 1, checked: false },
                { id: 'kb1n2', text: 'Kurtka beżowa', qty: 1, checked: false },
                { id: 'kb1n3', text: 'Spodenki krótkie', qty: 1, checked: false },
                { id: 'kb1n4', text: 'Majty Dawid', qty: 8, checked: false },
                { id: 'kb1n5', text: 'Skarpety Dawid', qty: 7, checked: false },
                { id: 'kb1n6', text: 'Spodnie długie', qty: 1, checked: false },
                { id: 'kb1n7', text: 'Koszulki Dawid', qty: 7, checked: false },
                { id: 'kb1n8', text: 'Ręczniki do włosów', qty: 1, checked: false },
                { id: 'kb1n9', text: 'Ręcznik do mycia', qty: 2, checked: false },
                { id: 'kb1n10', text: 'Klapki', qty: 1, checked: false },
                { id: 'kb1n11', text: 'Majty Gosia', qty: 8, checked: false },
                { id: 'kb1n12', text: 'Skarpetki Gosia', qty: 6, checked: false },
                { id: 'kb1n13', text: 'Spodnie dres', qty: 1, checked: false },
                { id: 'kb1n14', text: 'Bluza Imila różowy rękaw', qty: 1, checked: false },
                { id: 'kb1n15', text: 'Sweter zimowy', qty: 1, checked: false },
                { id: 'kb1n16', text: 'Top szary', qty: 1, checked: false },
                { id: 'kb1n17', text: 'Shirt Gosia', qty: 2, checked: false },
                { id: 'kb1n18', text: 'Spodnie dres Dawid', qty: 1, checked: false },
                { id: 'kb1n19', text: 'Buty Dawid', qty: 1, checked: false }
            ],
            bag2: [
                { id: 'kb2i1', text: 'Paszporty / Dowody', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kb2i2', text: 'Portfel (karty, EKUZ)', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kb2i3', text: 'Powerbank (tylko w podręcznym!)', sec: true, pocket: true, qty: 1, checked: false },
                { id: 'kb2i4', text: 'Kosmetyczka z płynami (worek 100ml!)', sec: true, qty: 1, checked: false },
                { id: 'kb2i5', text: 'Gotówka na start (taksa klimatyczna do 24€, bilet AST na Etnę)', qty: 1, checked: false },
                { id: 'kb2i6', text: 'Wydrukowana etykieta powrotna InPost + taśma', sec: true, pocket: true, qty: 1, checked: false }
            ],
            bag3: [
                { id: 'kb3i1', text: 'Okulary przeciwsłoneczne (śnieg na Etnie oślepia)', qty: 2, checked: false },
                { id: 'kb3i2', text: 'Płyny/kosmetyki Gosi (worek 100ml!)', sec: true, qty: 1, checked: false },
                { id: 'kb3i3', text: 'Krem z filtrem i balsam do ust (góry!)', sec: true, qty: 1, checked: false },
                { id: 'kb3i4', text: 'Leki i apteczka podróżna', qty: 1, checked: false }
            ]
        }
    }
});
