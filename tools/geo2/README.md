# Dobrodzień 2 – import mapy z danych

Mapa to koło o promieniu 5 000 m (10 km średnicy, 78,54 km²) w skali 1:1. Środek to środek geometryczny Rynku (Plac Wolności) policzony z OpenStreetMap: 50.728497 N, 18.443881 E (EPSG:2180: E 460762, N 318094). Kod gry: `tools/stream.js` i `tools/streamhook.py`. Poziom 8, id `dobrodzien_2`. Stara mapa Dobrodzienia (poziom 6) działa bez zmian.

## Jak odtworzyć
1. `python -X utf8 -I tools/geo2/fetch.py CACHE` – pobiera dane do CACHE (ok. 2,7 GB, można przerwać i wznowić). `--place`, `--only center,osm,bdot,idx,dem,orto`.
2. `orto/*.jpg` zamienić na BMP (`tools/geo2/orto.ps1`).
3. `ELECTRON_RUN_AS_NODE=1 Steel-Path.exe --max-old-space-size=6000 tools/geo2/convert.js CACHE OUT` (ok. 40 s). Słowo `mosty` na końcu wypisuje same mosty.
4. `OUT/dob2.bmp` zapisać jako JPEG (jakość 62) do `tools/geo2/dob2.jpg`, a `OUT/dob2.bin` skopiować do `tools/geo2/`.
5. `python -I tools/build.py`

## Źródła i licencje
| Dane | Źródło | Licencja |
|---|---|---|
| Drogi, kierunki, pasy, limity, zakazy skrętu, znaki, przejścia, nazwy, sklepy, słupy | OpenStreetMap przez Overpass API | © OpenStreetMap contributors, ODbL 1.0 |
| Obrysy i funkcja budynków, szerokości jezdni, wody, rowy, lasy, chodniki, linie, ogrodzenia | BDOT10k (powiaty 1608 i 2407), GUGiK | dane publiczne, podać źródło |
| Teren | NMT 1 m, GUGiK | jak wyżej |
| Wysokości budynków, dachy, pomosty mostów, wysokości drzew | NMPT 1 m, GUGiK | jak wyżej |
| Kolory podłoża, dachów i drzew | ortofotomapa, GUGiK | jak wyżej |

Copernicus DEM nie był potrzebny: NMT 1 m pokrywa 100% mapy.

## Co jest przybliżone
- Elewacje, okna i drzwi: dane ich nie zawierają.
- Pnie w lasach: wysokość i gatunek z pomiaru, miejsca losowe. Pojedyncze drzewa poza lasem są z pomiaru.
- Szerokość jezdni bez wpisu w BDOT10k (głównie drogi serwisowe i polne): wartość domyślna klasy.
- Chodniki poza zasięgiem starej mapy: jedna strona, 1,5 m, tylko w zabudowie.
- Limit prędkości, gdy OSM go nie podaje: według klasy drogi i terenu zabudowanego.
- Rodzaj ogrodzenia i wygląd słupów.
- Na wiadukcie Oleskiej NMT jest starszy niż nasyp, więc poziom drogi pochodzi z NMPT (0,1 km).

## Czego nie ma w danych
- Modele 3D budynków (LOD2): serwer zwracał 404. Kształty dachów wyliczono z NMPT.
- Czynna kolej: w promieniu 5 km jej nie ma (OSM ma dwa odcinki rozebranej linii), więc nie ma też przejazdów kolejowych.
- Tunele drogowe: brak. Przepusty mają wyloty, ale nie da się nimi przejechać.
