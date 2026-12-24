# Odczyt uwag głosowych z gry: python -X utf8 -I tools/uwagi.py FOLDER_WHISPER ROBOCZY [FOLDER_NAGRANIA]
# Wypisuje każdą wypowiedź z miejscem na mapie i numerami zdjęć. Wszystko lokalnie.
import sys,os,json,array,wave,subprocess,glob
WH,O=sys.argv[1:3];B=os.path.join(os.environ['APPDATA'],'Zelazny Szlak','uwagi')
if not os.path.isdir(B):B=os.path.join(os.environ['APPDATA'],'Steel Path','uwagi')
D=sys.argv[3] if len(sys.argv)>3 else sorted(glob.glob(B+'/*/'))[-1];print('nagranie:',D)
b=open(os.path.join(D,'glos.pcm'),'rb').read();a=array.array('h');a.frombytes(b[:len(b)//2*2]);R=16000;F=320
L=[json.loads(l) for l in open(os.path.join(D,'trasa.jsonl'),encoding='utf-8') if l.strip().endswith('}')]
# ciche fragmenty wypadają, żeby rozpoznawanie nie zmyślało słów w ciszy
rm=[(sum(v*v for v in a[i:i+F:4])/(F//4))**.5 for i in range(0,len(a)-F,F)];fl=sorted(rm)[len(rm)//5] if rm else 0;th=max(200,fl*2.2)
G=[]
for i,v in enumerate(rm):
    t=i*F/R
    if v>th:
        if G and t-G[-1][1]<1.2:G[-1][1]=t
        else:G.append([t,t])
G=[[max(0,x-.35),y+.45] for x,y in G if y-x>.12]
out=array.array('h');M=[]
for x,y in G:M.append((len(out)/R,x,y));out.extend(a[int(x*R):int(y*R)]);out.extend([0]*int(.7*R))
print('dlugosc %.0f s, mowa %.0f s, fragmentow %d'%(len(a)/R,sum(y-x for x,y in G),len(G)))
if not G:sys.exit('brak mowy w nagraniu')
os.makedirs(O,exist_ok=True);w=wave.open(O+'/m.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(out.tobytes());w.close()
r=subprocess.run([WH+'/bin/Release/whisper-cli.exe','-m',WH+'/m.bin','-l','pl','-t','8','-oj','-of',O+'/m','-np','-f',O+'/m.wav'],capture_output=True)
if r.returncode:sys.exit(r.stderr.decode('utf-8','replace')[-800:])
def real(t):
    q=[m for m in M if m[0]<=t+.05][-1];return min(q[1]+t-q[0],q[2])
for s in json.loads(open(O+'/m.json','rb').read().decode('utf-8','replace'))['transcription']:
    t0,t1=real(s['offsets']['from']/1e3),real(s['offsets']['to']/1e3);p=min(L,key=lambda q:abs(q['t']-t0)) if L else {}
    im=[q['img'] for q in L if 'img' in q and t0-2<=q['t']<=t1+3]
    print('[%d:%02d] %s\n      '%(t0//60,t0%60,s['text'].strip()),{k:v for k,v in p.items() if k not in('t','img')},'zdjecia',im)
