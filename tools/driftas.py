# wspomaganie driftu: po wejściu w poślizg koła same ustawiają się w kierunku lotu auta, bez trzymania skrętu auto leci prosto przed siebie
sub("else c.dh=min(c.dh||0,a+.06)*Math.exp(-dt*(k.st*c.dd<-.2?3.2:c.brk>.3?1.6:.22+(1-gas)*1.2))",
"else c.dh=min(c.dh||0,a+.06)*Math.exp(-dt*(k.st*c.dd<-.2?3.2:c.brk>.3?1.6:.06+(1-gas)*1.2));{let t=d>.3&&abs(b)>.12?1:0;c.da=(c.da||0)+(t-(c.da||0))*(1-Math.exp(-dt*(t?10:5)))}")
sub("let df=p.fd>=1||s.bike?0:drift(c,k,dt,gas,rev),","let df=p.fd>=1||s.bike?0:drift(c,k,dt,gas,rev),da=df?c.da||0:c.da=0,")
sub("lk=p.lk+df*.14,","lk=p.lk+df*.14+da*.14,")
sub("+be*(esc?.75+.15*df:.9)+(c.pull||0),-lk,lk),","*(1-da*.35)+(be*(esc?.75+.15*df:.9)*(1-da)+(da&&av>2?atan2(v+lf*w,av)*da:0))+(c.pull||0),-lk,lk),")
sub("*(s.bike?clamp(.62-V2*.006,.34,.62):1);c.st+=","*(s.bike?clamp(.62-V2*.006,.34,.62):1)*(1-da)+da*9;c.st+=")
sub("py+=y*u/V2}","py+=y*u/V2;let la=(1-min(1,abs(k.st)*1.6))*da*.85*(Y*u-X*v)/V2/m;px+=la*v/V2;py-=la*u/V2}")
# kierownica jak w GTA 5: ta sama szybkość przy każdej prędkości jazdy, motocykl bez zmian
sub("let up=(5.2-2.5*sl)*(1-D)+13*D,bk=(5.6-1.2*sl)*(1-D)+13*D,ac=(34-14*sl)*(1-D)+260*D","if(!c.s.bike)sl=0;let up=(c.s.bike?5.2-2.5*sl:7.5)*(1-D)+13*D,bk=(c.s.bike?5.6-1.2*sl:8.5)*(1-D)+13*D,ac=(c.s.bike?34-14*sl:75)*(1-D)+260*D")
sub("let q=.30*sl*(1-D);","let q=(c.s.bike?.30*sl:.12*clamp(V/42,0,1))*(1-D);")
sub("rate=((k.st?3.3:4.8)+df*4.5)/(1+V2*.010)*","rate=((k.st?3.3:4.8)+df*4.5)/(s.bike?1+V2*.010:1)*")
