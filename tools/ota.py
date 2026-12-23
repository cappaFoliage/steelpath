# pliki aktualizacji OTA na Dysk Google: python -I tools/ota.py FOLDER (krótka ścieżka; wrzucić wszystkie do folderu "Steel Path OTA")
import os,sys,json,gzip,hashlib,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=sys.argv[1];P=6500000
v=json.load(open(os.path.join(R,'github/version.json')));b=open(os.path.join(R,'github/index.html'),'rb').read()
assert hashlib.sha256(b).hexdigest()==v['sha256']
z=gzip.compress(b,9,mtime=0);n=(len(z)-1)//P+1
os.makedirs(O,exist_ok=True)
for f in glob.glob(os.path.join(O,'steelpath_*.gz')):os.remove(f)
for i in range(n):
    f=f"steelpath_{v['version']}_{v['shell']}_{v['sha256']}_{i+1}of{n}.gz";d=z[i*P:i*P+P];open(os.path.join(O,f),'wb').write(d);print(len(d),hashlib.sha256(d).hexdigest(),f)
