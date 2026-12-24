# build + kopia kodu bez danych do czytania i sprawdzenia składni
python -I tools/build.py && python -I tools/shell.py && python -I - <<'P'
import re
s=open('game/index.html',encoding='utf-8').read();i=s.rindex('<script>');j=s.rindex('</script>')
t=re.sub(r"const GEOD=\{6:.*\n","const GEOD={},GEOJ={}\n",s[i+8:j]);t=re.sub(r"GEOD\[8\]=.*\n","\n",t);t=re.sub(r"base64,[A-Za-z0-9+/=]{300,}","base64,",t);t=re.sub(r"const TREEDATA=.*\n","const TREEDATA={}\n",t)
open('tools/check.js','w',encoding='utf-8').write(t);print('check',len(t))
P
