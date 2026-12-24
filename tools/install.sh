# zapis na dysku: kopia w GAMESCLAUDE + czysty ZIP bez cudzych modów
set -e
G=/c/Users/craso/Desktop/GAMESCLAUDE/Steel-Path;GI=$G
# otwartej gry nie ruszamy: reszta wydania powstaje, a kopia w GAMESCLAUDE czeka na zamknięcie (install.sh sama)
if tasklist | grep -qi "steel-path.exe" ; then echo "GRA DZIALA - kopia w GAMESCLAUDE bez zmian"; GI=; fi
if [ "$1" = sama ]; then [ -n "$GI" ] && for f in discord.js index.html main.js package.json preload.js server.js spotify.js spotify.ps1 update.json updater.js; do cp game/$f $G/resources/app/; done; exit 0; fi
for f in discord.js index.html main.js package.json preload.js server.js spotify.js spotify.ps1 update.json updater.js; do cp game/$f dist/Steel-Path/resources/app/; [ -z "$GI" ] || cp game/$f $G/resources/app/; done
for d in $(ls -d /c/Users/craso/Desktop/GAMESCLAUDE/Steel-Path.html Steel-Path.html 2>/dev/null); do cp game/index.html "$d"; done
python -I - <<'P'
import zipfile,os
z=zipfile.ZipFile('Steel-Path-Windows.zip.new','w',zipfile.ZIP_DEFLATED,compresslevel=5)
for r,_,fs in os.walk('dist/Steel-Path'):
    for f in fs:
        p=os.path.join(r,f);a=os.path.relpath(p,'dist').replace('\\','/');assert '/mods/' not in a,a;z.write(p,a)
z.close();os.replace('Steel-Path-Windows.zip.new','Steel-Path-Windows.zip');print('zip',os.path.getsize('Steel-Path-Windows.zip')>>20,'MB')
P
grep -o '"version": *"[^"]*"' $G/resources/app/package.json; ls $G/resources/app/mods
# strona do pobierania (GAMESCLAUDE/Strona): nowa wersja jest tam od razu widoczna, zostaje jedna poprzednia
W=/c/Users/craso/Desktop/GAMESCLAUDE/Strona/pliki
if [ -d "$W" ]; then V=$(grep -o '"version": *"[^"]*"' game/package.json | grep -o '[0-9][0-9.]*'); cp Steel-Path-Windows.zip "$W/nowa.tmp" && mv -f "$W/nowa.tmp" "$W/Steel-Path-$V.zip" && echo "strona: $V"
ls "$W" | grep -E '^Steel-Path-[0-9.]+\.zip$' | sort -V | head -n -2 | while read f; do rm -f "$W/$f"; done; fi
