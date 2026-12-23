# Steel Path 2.7.0

Gra 3D na Windows: czołgi (kampania, Król wzgórza, multiplayer) i auta (jazda swobodna, wyścigi, policja).

## Jak zagrać
1. Pobierz cały folder `Gra 2.7.0 (Windows)` i rozpakuj go. Jeśli Dysk poda kilka ZIP-ów, rozpakuj wszystkie w jedno miejsce.
2. Uruchom `Zloz-gre.bat`. Złoży 20 części w `Steel-Path-Windows.zip` i sprawdzi, czy plik jest cały.
3. Rozpakuj `Steel-Path-Windows.zip` i uruchom `Steel-Path.exe`.

Od wersji 2.6.1 gra sama pobiera nowe wersje z folderu `Steel Path OTA` na Dysku. Starsze kopie trzeba raz zainstalować od nowa. Sterowanie Spotify i zapamiętywanie listy plików z muzyką (nowe w 2.7.0) działają dopiero po pobraniu całej gry.

## Kod
- `before/` – wersja wyjściowa gry, na którą budowanie nakłada zmiany. Nie edytować.
- `tools/` – cały kod gry, wygląd, tłumaczenia (`words.txt`) i skrypty budowania.
- `game/` – powłoka Electron. Tu powstaje gotowy `index.html`.

Budowanie (Python 3.12):

    python -I tools/build.py
    python -I tools/shell.py
    python -I tools/ota.py FOLDER

Ostatnie polecenie tworzy pliki aktualizacji. Wszystkie trzeba wrzucić do folderu `Steel Path OTA`.

## Czego tu nie ma
Modele i dźwięki z cudzych paczek (McLaren W1, BMW E36) nie są częścią repozytorium. Bez nich gra używa własnych modeli i dźwięków.
