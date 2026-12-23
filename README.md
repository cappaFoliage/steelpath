# Steel Path 2.6.0

Gra 3D na Windows: czołgi (kampania, Król wzgórza, multiplayer) i auta (jazda swobodna, wyścigi, policja).

## Jak zagrać
Pobierz `Steel-Path-Windows.zip` z tego folderu, rozpakuj i uruchom `Steel-Path.exe`.

## Kod
- `before/` – wersja wyjściowa gry, na którą budowanie nakłada zmiany. Nie edytować.
- `tools/` – cały kod gry, wygląd, tłumaczenia (`words.txt`) i skrypty budowania.
- `game/` – powłoka Electron. Tu powstaje gotowy `index.html`.

Budowanie (Python 3.12):

    python -I tools/build.py
    python -I tools/shell.py

## Czego tu nie ma
Modele i dźwięki z cudzych paczek (McLaren W1, BMW E36) nie są częścią repozytorium. Bez nich gra używa własnych modeli i dźwięków.
