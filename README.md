# Steel Path 2.26.1

Gra 3D na Windows: czołgi (kampania, Król wzgórza, multiplayer) i auta (jazda swobodna, wyścigi, policja) na dziesięciu mapach, wszystkie w obu trybach, w tym Dobrodzień, Hochdorf LU i Dobrodzień 2: miasto z okolicą w promieniu 5 km w skali 1:1, odtworzone z danych, oraz Dobrodzień 3: ten sam teren z rynkiem, Lubliniecką, zalewem i wiaduktami odtworzonymi z nagrań. Budynki można burzyć na wszystkich mapach. Do tego pogoda, pora dnia, ruch uliczny jeżdżący pasami i zgodnie z kierunkami ulic oraz wyścigi bez ruchu.

## Jak zagrać
1. Pobierz cały folder `Gra 2.26.1 (Windows)` i rozpakuj go. Jeśli Dysk poda kilka ZIP-ów, rozpakuj wszystkie w jedno miejsce.
2. Uruchom `Zloz-gre.bat`. Złoży 21 części w `Steel-Path-Windows.zip` i sprawdzi, czy plik jest cały.
3. Rozpakuj `Steel-Path-Windows.zip` i uruchom `Steel-Path.exe`.

Od wersji 2.6.1 gra sama pobiera nowe wersje z folderu `Steel Path OTA` na Dysku. Starsze kopie trzeba raz zainstalować od nowa. Sterowanie Spotify i zapamiętywanie listy plików z muzyką (nowe w 2.7.0) oraz nagrywanie uwag głosem klawiszem F8 (nowe w 2.21.0) działają dopiero po pobraniu całej gry.

## Kod
- `before/` – wersja wyjściowa gry, na którą budowanie nakłada zmiany. Nie edytować.
- `tools/` – cały kod gry, wygląd, tłumaczenia (`words.txt`) i skrypty budowania.
- `game/` – powłoka Electron. Tu powstaje gotowy `index.html`.

Budowanie (Python 3.12):

    python -I tools/build.py
    python -I tools/shell.py
    python -I tools/ota.py FOLDER

Ostatnie polecenie tworzy pliki aktualizacji. Wszystkie trzeba wrzucić do folderu `Steel Path OTA`.

Kod jest w trzech częściach. Po pobraniu trzeba je złożyć w wierszu poleceń:

    copy /b Steel-Path-kod-2.26.1.zip.01+Steel-Path-kod-2.26.1.zip.02+Steel-Path-kod-2.26.1.zip.03 Steel-Path-kod-2.26.1.zip
    copy /b steel-path.bundle.01+steel-path.bundle.02+steel-path.bundle.03 steel-path.bundle

Mapa Dobrodzień 2 powstaje ze skryptów w `tools/geo2/` (opis, źródła i ograniczenia w `tools/geo2/README.md`). Mapy Dobrodzienia i Hochdorfu są w `tools/geo/` i `tools/geomap.js`. Dane: © OpenStreetMap contributors (ODbL), GUGiK (geoportal.gov.pl), © swisstopo. Szerokości ulic: BDOT10k i swissTLM3D. Wygląd wybranych budynków dobrano według zdjęć z Wikimedia Commons (samych zdjęć tu nie ma).

## Czego tu nie ma
Modele i dźwięki z cudzych paczek (McLaren W1, BMW E36, E46, E60, E92, F36, G90 i S1000RR, Golf IV, Vectra, Skyline R32, R33 i R34, GT-R R35, Ferrari 812 i kierowca) nie są częścią repozytorium. Bez nich gra używa własnych modeli i dźwięków.

McLaren W1 od wersji 2.23.0 ma własny, zrobiony od zera model, wnętrze, kierowcę i dźwięk silnika. Są one częścią kodu (`tools/ownw1.js`).

## Nowe w 2.26.1

- Automatyczna kontra w drifcie: gdy kierowca wprowadzi auto w poślizg, koła same ustawiają się w kierunku lotu, a auto po puszczeniu skrętu leci dalej prosto. Skręt i kontra gracza mają pierwszeństwo.
- Kierownica w samochodach obraca się tak samo szybko przy każdej prędkości jazdy. Motocykl bez zmian.

## Nowe w 2.26.0

- Boty jeżdżą głównie po drogach i nie taranują domów.
- Gruz spada pod miejsce, z którego odpadł, i nie da się go przepychać. Przez góry gruzu można przejechać. Wysoki budynek, który straci połowę podpory, przewraca się w stronę ubytku.
- Płynne sterowanie z klawiatury, takie samo przy każdej liczbie klatek.
- Dobrodzień 3: domy ustawione równolegle do ulic, 97 dodanych budynków, wyrównane drogi boczne przy obwodnicy i przy wiadukcie 3.
- Obsługa BMW M5 F90, Mercedesa CLS 63 AMG i CLA 45 AMG (modele nie są częścią repozytorium). Pełne wnętrza w widoku z kabiny.

## Nowe w 2.25.0
- Woda: odbicie drzew, domów i nieba, widoczne dno przy brzegu i światło załamane na dnie (kaustyki).
- Cienie słońca ostre przy samym przedmiocie i coraz bardziej miękkie z odległością.
- Światło prześwieca przez liście, trawę i śnieg, a krawędzie pojazdów pod słońce mają świetlny obrys.
- Kłęby mgły przy ziemi, poświata lamp, faktura tynku i asfaltu, gładkie kałuże.
- Zderzenia bez przycięć: w nocy rozbity reflektor nie zatrzymuje już gry na kilka sekund, a wgniecenia liczą się w ułamku milisekundy.

## Nowe w 2.24.1
- Dobrodzień 3: trójkąt na Wojska Polskiego i Szemrowickiej, wiadukty, droga wzdłuż obwodnicy do Dębowej, rondo Oleska i znaki poprawione według zdjęć.
- Górna droga na wiadukcie nad Wojska Polskiego łączy się z pomostem, więc auta już z niej nie spadają. Auto na moście nie blokuje przejazdu pod spodem.
- Dębowa i Zielona są wąskie i bez pasów. Ławki, kosze i płoty nie stoją na jezdni.
- Sztywniejsze zawieszenie aut sportowych, spokojniejszy przechył motocykla.
- Pełny ekran można nagrywać nakładką NVIDIA (wymaga pobrania całej gry, sama aktualizacja w grze tego nie zmienia).

## Nowe w 2.24.0
- Dobrodzień 3: przebudowane skrzyżowania Wojska Polskiego i Szemrowickiej oraz Szemrowickiej z obwodnicą, dojazdy do ronda, trzy wiadukty i drogi przy nich.
- Mod menu działa też podczas jazdy (F4 albo przycisk w menu Escape, zamyka Backspace).
- Obsługa dodatkowych aut i motocykla z lokalnych plików.
