# BMW M5 E60: V10, siedem biegów SMG
sub("PAINT.e92=PAINT.f36;CARS[2].md='e92'","""PAINT.e92=PAINT.f36;CARS[2].md='e92'
CARS.push({...CARS[1],id:'e60',name:'BMW M5 E60',info:['V10 5,0 l','507 KM','250 km/h','1,83 t'],m:1830,P:373e3,Tm:520,red:8250,vmax:72,mu:1.10,k:.44,cl:.12,cyl:10,gears:[14.44,9.59,6.88,5.25,4.34,3.62,3.00],shift:.09,colors:[['Czarny',0x0b0c0e],['Srebrny',0x8f979d],['Niebieski',0x12294f],['Biały',0xe4e5e3],['Czerwony',0x7c0f14],['Szary',0x3c4146]]});PAINT.e60=PAINT.f36""")
sub("for(let i of [0,1,3,4])CARS[i].ph.T=","""CARS[5].ph={m:1830,wf:.52,h:.52,t:1.58,I:2950,mu:1.10,sy:.125,rf:.56,clf:.04,clr:.08,lk:.62,bf:4400,br:2150,hb:2700,Ie:.14,Iw:1.3,lag:.05,na:1,pre:60,lock:.35,eb:22,launch:3400,
C:[[0,90],[500,150],[1000,250],[1500,337],[2000,393],[2500,428],[3000,449],[3500,466],[4000,478],[5000,495],[5500,511],[6100,520],[6500,506],[7000,490],[7750,466],[8250,395],[8500,180]]}
for(let i of [0,1,3,4,5])CARS[i].ph.T=""")
sub('<option value="4" class="raw">BMW M3 E92</option>','<option value="4" class="raw">BMW M3 E92</option><option value="5" class="raw">BMW M5 E60</option>',2)
sub("RT_.type=[3,0,,4,1][RT_.type]??0","RT_.type=[3,0,,4,5,1][RT_.type]??0")
sub("[0,1,2,3,4].map(t=>carAt(","[0,1,2,3,4,5].map(t=>carAt(")
sub("'driver','e36','w1','e92','f36'","'driver','e36','w1','e92','f36','e60'")
sub("['e36','w1','e92','f36']","['e36','w1','e92','f36','e60']")
sub("'w1','e36','e92','f36']","'w1','e36','e92','f36','e60']")
sub("f36:.32,cop:.32}","f36:.32,cop:.32,e60:.32}")
sub("const NDL={","const NDL={e60:[[[0,0],[9,259]],[[0,0],[120,118],[330,256]]],")
sub("c.type===4?[.36,.33,2.36]:","c.type===4?[.36,.33,2.36]:c.type===5?[.52,.33,2.42]:")
sub("for(let k in M)if(/EMISSIVE|INTdisplay|red_?indicator/i.test(k)","if(M.m_Needles)M.m_Needles.emissive=new T.Color(period?0xff5a30:0xffffff),M.m_Needles.emissiveIntensity=period?1:.7;\nfor(let k in M)if(/EMISSIVE|INTdisplay|red_?indicator/i.test(k)")
