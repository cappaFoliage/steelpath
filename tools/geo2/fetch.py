# Pobiera wszystkie dane mapy w promieniu 5 km od rynku i trzyma je lokalnie (ponowne uruchomienie dociąga tylko braki).
# użycie: python -I fetch.py KATALOG [--place dobrodzien_2] [--only center,osm,bdot,idx,dem,orto]
# Źródła: OpenStreetMap przez Overpass API (ODbL), GUGiK/Geoportal: NMT, NMPT, BDOT10k, ortofotomapa (dane otwarte, art. 40a Pgik)
import json,math,os,re,sys,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
PL={'dobrodzien_2':dict(near=(50.7288597,18.444336),square='Plac Wolności',bdot=('16/1608','24/2407'),R=5000)}
D=sys.argv[1];A=sys.argv[2:];opt=lambda k,d:A[A.index(k)+1] if k in A else d
P=PL[opt('--place','dobrodzien_2')];ONLY=opt('--only','center,osm,bdot,idx,dem,orto').split(',');R=P['R']
UA={'User-Agent':'game-map-builder/1.0'};GP='https://mapy.geoportal.gov.pl/wss/service/PZGIK/';OD='https://opendata.geoportal.gov.pl/'
os.makedirs(D,exist_ok=True);T0=time.time();say=lambda *a:print(f'{time.time()-T0:6.1f}s',*a,flush=True)
def pl92(lat,lon):   # WGS84 -> EPSG:2180 (northing, easting)
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);p=math.radians(lat);l=math.radians(lon-19)
    N=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;q=l*math.cos(p)
    M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p));k=.9993
    return k*(M+N*math.tan(p)*(q*q/2+(5-t+9*c+4*c*c)*q**4/24+(61-58*t+t*t+600*c-330*ep)*q**6/720))-5300000,k*N*(q+(1-t+c)*q**3/6+(5-18*t+t*t+72*c-58*ep)*q**5/120)+500000
def get(u,f,size=None,tries=6,tmo=60,data=None):   # z wznawianiem
    if os.path.exists(f) and (size is None or os.path.getsize(f)==size):return True
    t=f+'.part'
    for i in range(tries):
        try:
            h=dict(UA);o=os.path.getsize(t) if size and os.path.exists(t) else 0
            if o:h['Range']=f'bytes={o}-'
            with urllib.request.urlopen(urllib.request.Request(u,data=data,headers=h),timeout=tmo) as r,open(t,'ab' if o and r.status==206 else 'wb') as w:
                while b:=r.read(1<<20):w.write(b)
            if size and os.path.getsize(t)<size:continue
            os.replace(t,f);return True
        except Exception as e:err=repr(e)[:120];time.sleep(2+3*i)
    say('BRAK',f,err);return False
def over(q,f):
    if os.path.exists(f):return json.load(open(f,encoding='utf-8'))
    get('https://overpass-api.de/api/interpreter',f,data=('data='+urllib.parse.quote(q)).encode(),tmo=170);return json.load(open(f,encoding='utf-8'))
# ---- środek: środek ciężkości zamkniętego obwodu jezdni wokół rynku
cf=D+'/center.json'
if not os.path.exists(cf):
    la,lo=P['near'];E=over(f'[out:json][timeout:60];way(around:400,{la},{lo})["highway"]["name"="{P["square"]}"];out tags geom;',D+'/square.json')['elements']
    q=[pl92(p['lat'],p['lon']) for e in E for p in e['geometry']];H=sorted({(round(e,1),round(n,1)) for n,e in q})
    def half(p):
        o=[]
        for a in p:
            while len(o)>1 and (o[-1][0]-o[-2][0])*(a[1]-o[-2][1])-(o[-1][1]-o[-2][1])*(a[0]-o[-2][0])<=0:o.pop()
            o.append(a)
        return o[:-1]
    h=half(H)+half(H[::-1]);S=cx=cy=0
    for i in range(len(h)):
        (a,b),(c,d)=h[i-1],h[i];w=a*d-c*b;S+=w;cx+=(a+c)*w;cy+=(b+d)*w
    e,n=cx/3/S,cy/3/S;g=[la,lo]
    for _ in range(9):
        y,x=pl92(*g);g[0]+=(n-y)/111200;g[1]+=(e-x)/(111320*math.cos(math.radians(g[0])))
    json.dump(dict(E=round(e),N=round(n),lat=round(g[0],6),lon=round(g[1],6),area=round(abs(S)/2)),open(cf,'w'))
C=json.load(open(cf));E0,N0=C['E'],C['N'];say('srodek rynku',C)
M=R+150;dla=M/111200;dlo=M/(111320*math.cos(math.radians(C['lat'])));BB=f"{C['lat']-dla:.5f},{C['lon']-dlo:.5f},{C['lat']+dla:.5f},{C['lon']+dlo:.5f}"
if 'osm' in ONLY:
    X=over(f'[out:json][timeout:160][maxsize:536870912];(nwr({BB})[~"^(highway|building|building:part|railway|waterway|natural|landuse|leisure|barrier|bridge|man_made|power|amenity|shop|place|tourism|historic|traffic_sign|traffic_calming|crossing|advertising|boundary|parking)$"~"."];rel({BB})["type"="restriction"];);out body geom;',D+'/osm.json')
    say('osm',len(X['elements']),X.get('osm3s',{}).get('timestamp_osm_base'))
if 'bdot' in ONLY:
    for b in P['bdot']:f=D+'/bdot_'+b.split('/')[1]+'.zip';get(f'{OD}bdot10k/schemat2021/SHP/{b}_SHP.zip',f);say(f,os.path.getsize(f))
sf=D+'/sheets.json'
if 'idx' in ONLY and not os.path.exists(sf):
    def q(a):
        k,l,x,y=a;L=f'Skorowidze{k}{l}'
        u=f'{GP}{k}/WMS/SkorowidzeUkladEVRF2007?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&CRS=EPSG:2180&BBOX={y-50},{x-50},{y+50},{x+50}&WIDTH=100&HEIGHT=100&I=50&J=50&LAYERS={L}&QUERY_LAYERS={L}&STYLES=&FORMAT=image/png&INFO_FORMAT=text/html&FEATURE_COUNT=20'
        for i in range(4):
            try:return k,urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read().decode('utf8','replace')
            except Exception as e:time.sleep(1+i)
        raise SystemExit('skorowidz nie odpowiada')
    J=[(k,l,E0+i*1000,N0+j*1000) for k in('NMT','NMPT') for l in('2023iStarsze','2024','2025','2026') for i in range(-5,6) for j in range(-5,6)];b={}
    with ThreadPoolExecutor(8) as ex:
        for k,t in ex.map(q,J):
            for m in re.findall(r'\{[^{}]*url[^{}]*\}',t):
                d=dict(re.findall(r'(\w+)\s*:\s*"([^"]*)"',m));g=(k,d.get('godlo'))
                if g[1] and d['url'].startswith(OD) and (g not in b or d['aktualnosc']>b[g]['aktualnosc']):b[g]={**d,'k':k}
    v=sorted(b.values(),key=lambda d:(d['k'],d['godlo']))
    def hd(d):d['size']=int(urllib.request.urlopen(urllib.request.Request(d['url'],method='HEAD',headers=UA),timeout=40).headers['Content-Length'])
    with ThreadPoolExecutor(8) as ex:list(ex.map(hd,v))
    json.dump(v,open(sf,'w'),indent=0)
if 'dem' in ONLY:
    v=json.load(open(sf));os.makedirs(D+'/dem',exist_ok=True);say('arkusze',len(v),round(sum(d['size'] for d in v)/1e6),'MB')
    with ThreadPoolExecutor(6) as ex:ok=list(ex.map(lambda d:get(d['url'],f"{D}/dem/{d['k']}_{d['godlo']}.asc",d['size']),v))
    say('arkusze gotowe',sum(ok),'z',len(ok))
if 'orto' in ONLY:   # ortofotomapa do koloru podłoża: 5x5 kafli po 2048 m, 1 m/px
    os.makedirs(D+'/orto',exist_ok=True);J=[]
    for i in range(5):
        for j in range(5):x=E0-5120+2048*i;y=N0+5120-2048*(j+1);J.append((f'{GP}ORTO/WMS/StandardResolution?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=Raster&STYLES=&CRS=EPSG:2180&BBOX={y},{x},{y+2048},{x+2048}&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg',f'{D}/orto/{i}{j}.jpg'))
    with ThreadPoolExecutor(4) as ex:say('orto',sum(ex.map(lambda a:get(*a,tmo=120),J)),'z',len(J))
