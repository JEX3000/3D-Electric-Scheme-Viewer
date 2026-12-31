// Alle bussen. De 609 D komt uit data.js; hieronder de 207/307 D, 208/308 en 508/608 D (twee uitvoeringen).
// Onderdeel: code|naam|x naar achteren|y omhoog|z naar links|soort|b = plek staat in een boek (leeg = geschat)
const leesDelen=t=>{const c={},s=new Set(),k={};for(const l of t.trim().split('\n')){const[i,n,x,y,z,a,b]=l.split('|');c[i]=[n,+x,+y,+z];k[i]=a;if(b)s.add(i)}return{comp:c,sure:s,kind:k}};
// Draad: van:klem>naar:klem | mm² | kleuren | via stekker | o = extra optie | opmerking
const leesDraden=L=>L.map(([id,n,p,t,w])=>({id,n,p,t,w:w.trim().split('\n').map(l=>{const[r,mm,kl,via='',f='',nt='']=l.split('|'),[a,b]=r.split('>'),s=x=>{const i=x.indexOf(':');return i<0?[x,'']:[x.slice(0,i),x.slice(i+1)]};return{a:s(a),b:s(b),mm,kl,via,o:f.includes('o'),nt,k:id+'|'+r+'|'+kl}})}));
const VANS=[];

/* ================= 609 D ================= */
{
 const T=[[/^F\d/,'fuse'],[/^G2/,'bat'],[/^E2[56]$/,'head'],[/^E[45]$/,'fog'],[/^(M1|G1)$/,'big'],[/^M/,'mot'],[/^(H41|P4)$/,'gauge'],[/^H(1|6|9|11|20|40|42|45)$|^E3[45]$/,'ind'],[/^(X[XYZV]r?)$/,'gnd'],[/^X(F|H|A|FC|Q)$/,'conn'],[/^(X1|X4|X5|V13)$/,'sock'],[/^H17$/,'horn'],[/^(H21|H22|H2|H3|H4|H5)$/,'turn'],[/^(H18|H19|E8|E7|E33)$/,'tail'],[/^E(27|45|46)$/,'room'],[/^E/,'lamp'],[/^(K|V|R[678])/,'rel'],[/^(B|G|Y)/,'sens']];
 const kind={};for(const i in COMP)kind[i]=(T.find(t=>t[0].test(i))||[0,'sw'])[1];
 VANS.push({id:'609',naam:'609 D / 709 D',jaar:'1986-1996',volt:'24 volt',comp:COMP,sure:SURE,kind,circ:CIRC,fuse:FUSE,bulb:BULB,note:NOTE,
  info:['24 volt, twee accu\'s in serie onder de bestuurdersstoel.','Zekeringen: twee kasten van 12, plus een derde kast als extra optie.','De knipperautomaat zit achter de zekeringplaat.'],
  data:'609 D t/m 814 D, serie 668 t/m 670.',hide:{mrem:'Alleen met motorrem.',aanh:'Alleen met trekhaak.',extra:'Extra opties: urenteller en voltmeter.'},
  bron:['<b>Draden:</b> uit het instructieboek van de 609 D t/m 814 D, vergeleken met het losse schema voor serie 668 t/m 670. Verschillen staan bij de draad.','<b>Zekeringen:</b> van de gele zekeringsticker 668 545 01 00. Vergelijk de waarden met de sticker in je eigen bus.','<b>Vorm en kabelboom:</b> nagemeten van de maattekening. De kabelboom volgt de onderdelengids: langs de rechter chassisbalk naar achteren en door de rechter voorstijl naar het dak.','<b>Onderdeelnummers:</b> uit de onderdelengids van de 609 D, groep 54. Die gids is van een legeruitvoering, dus controleer het nummer op je eigen onderdeel.','<b>Weggelaten:</b> deurbediening, luidsprekers en interieurlampen van de personenbus.'],
  jobs:{kop:'Koplampen',start:'Contact en starten',dash:'Dashboard',laad:'Laden'},
  kastTxt:'Achter de klep in het dashboardkastje aan de passagierskant. Van links naar rechts lopen de nummers op.',
  kast:[{n:'Derde kast (c), extra optie',a:25,b:36,br:[]},{n:'Bovenste kast (b)',a:13,b:24,pn:'000 545 84 01',br:[[13,16,'58'],[18,20,'30']]},{n:'Onderste kast (a)',a:1,b:12,pn:'000 545 85 01',br:[[1,2,'56a'],[3,4,'56b'],[5,11,'15']]}],
  pn:{K6:'24 volt: 002 544 59 32 (Hella), 002 544 64 32 (Bosch) of 003 544 06 32 (Stribel)',K20:'005 545 06 24, 005 545 14 24 of 005 545 16 24'},fpn:{5:'000 545 81 34',8:'000 545 82 34',16:'000 545 83 34'},
  zones:[['Voor',0,.7,22],['Dashboard',.7,1.28,34],['Stoelen',1.28,2,12],['Laadruimte',2,4.4,18],['Achter',4.4,5.4,14]],
  col:0xd2551f,xD:1,tex609:1,
  shape:{end:5.2,slope:.075,wid:[[.4,1],[.7,1.025],[1.5,1.03],[2.4,.925],[2.6,.88]],
   top:[[.055,1.14],[.09,1.27],[.35,1.37],[.62,1.465],[.9,2.36],[.97,2.48],[1.1,2.58],[1.35,2.65],[1.91,2.69],[4.96,2.69],[5.1,2.64],[5.2,2.52]],
   bot:[[.055,.68],[.36,.68],[.38,.7],[.5,.88],[.63,.95],[1.01,.95],[1.13,.88],[1.31,.45],[1.36,.43],[3.4,.43],[3.6,.85],[3.75,.91],[4.17,.91],[4.33,.85],[4.52,.45],[4.56,.43],[5.2,.43]],
   win:[[[1.045,2.305],[1.805,2.305],[1.80,2.145],[1.03,2.125]],[[1.02,2.08],[1.165,2.085],[1.155,1.525],[.905,1.515]],[[1.195,2.1],[1.79,2.105],[1.785,1.6],[1.195,1.53]]],
   pan:[[[1.92,2.33],[4.99,2.33],[5.01,1.47],[1.92,1.47]]],
   lin:[[[.8,.95],[.8,1.5],[1.0,2.36],[1.87,2.37],[1.87,.44]],[[1.96,2.37],[1.96,.44]],[[3.26,2.37],[3.26,.45]],[[4.94,2.37],[4.94,.45]],[[.13,1.03],[.36,1.03],[1.87,1.03],[5.18,1.03]],[[.95,2.385],[2.4,2.385],[5.15,2.385]],[[.22,1.28],[.62,1.35],[1.87,1.49]],[[2.02,2.2],[4.92,2.2]],[[2.02,1.93],[4.92,1.93]],[[2.02,1.63],[4.92,1.63]],[[1.62,1.26],[1.8,1.26]]],
   ruit:[[.625,1.5,.96],[.884,2.33,.875]],grille:[.045,1.145,.905,.6,8],lamp:[.045,1.15,.875,.95],bump:[.02,.56,.2,2.04],kent:.58,ach:[2.33,1.63,.09,.75],wf:.823,wr:3.973,r:.363,dub:1,sp:.94},
  net:{N:{fL:[.22,.86,.86],fR:[.22,.86,-.86],fm:[.22,.6,0],kL:[.5,1.05,.9],kR:[.5,1.05,-.9],wL:[.68,1.14,.75],wM:[.68,1.14,0],wR:[.68,1.14,-.45],dL:[.9,1.24,.62],dM:[.9,1.24,0],dR:[.93,1.24,-.38],bR:[.93,1.22,-.72],en:[.85,.78,-.26],eL:[.6,.8,.24],r1:[1.1,.66,-.42],rc:[1.25,.66,.1],sb:[1.42,.76,.5],r2:[2.3,.66,-.42],xh:[3.35,.66,-.42],r3:[4.4,.66,-.42],re:[5.0,.64,-.42],rC:[5.05,.64,0],rL:[5.15,.6,.8],rR:[5.15,.6,-.8],pR:[.95,1.35,-.97],oR:[1.15,2.42,-.86],oF:[1.2,2.52,0],oL:[1.2,2.42,.86],om:[1.6,2.55,-.8],oC:[2.7,2.56,-.8],oB:[4.2,2.56,-.8],oE:[5.0,2.5,-.78],oG:[5.0,2.54,0],oH:[5.0,2.5,.78],dl:[1.3,1.0,.97],sd:[1.95,1.0,-.95]}}
 });
}
// kabelboom voor de andere bussen: zelfde takken, eigen maten (geschat)
const net=(D,Y,E,T,F=.62)=>({N:{fL:[.16,.95,.8],fR:[.16,.95,-.8],fm:[.2,.68,0],kL:[.42,Y-.2,.86],kR:[.42,Y-.2,-.86],wL:[D-.3,Y-.1,.7],wM:[D-.3,Y-.1,0],wR:[D-.3,Y-.1,-.45],dL:[D-.08,Y,.62],dM:[D-.08,Y,0],dR:[D-.08,Y,-.38],bR:[D-.08,Y-.02,-.72],en:[D-.12,.78,-.24],eL:[.55,.82,.24],r1:[D+.12,F,-.42],rc:[D+.25,F,.1],sb:[1.36,F+.1,.5],r2:[2.1,F,-.42],xh:[E-1.6,F,-.42],r3:[E-.75,F,-.42],re:[E-.2,F,-.42],rC:[E-.15,F,0],rL:[E-.1,F,.8],rR:[E-.1,F,-.8],pR:[D-.05,Y+.1,-.9],oR:[1.0,T-.14,-.8],oF:[1.02,T-.08,0],oL:[1.0,T-.14,.8],om:[1.5,T-.1,-.74],oC:[2.5,T-.1,-.74],oB:[E-1,T-.1,-.74],oE:[E-.22,T-.18,-.72],oG:[E-.22,T-.12,0],oH:[E-.22,T-.18,.72],dl:[1.2,.95,.92],sd:[1.85,.95,-.92]}});

/* ================= 207 D / 307 D en 208 / 308 ================= */
const D207=`1|Knipperlicht voor links|.16|.98|.9|turn|b
2|Koplamp links|.1|.98|.7|head|b
3|Mistlamp links|0|.415|.62|fog
4|Claxon|.2|.72|.15|horn
5|Mistlamp rechts|0|.415|-.62|fog
6|Koplamp rechts|.1|.98|-.7|head|b
7|Knipperlicht voor rechts|.16|.98|-.9|turn|b
8|Relais mistlampen|.94|.98|-.7|rel
9|Ruitenwissermotor|.6|1.16|.28|mot|b
10|Binnenlicht voor met schakelaar|1.2|2.22|0|room
11|Tachograaf|.94|1.36|.62|gauge
12|Snelheidsmeter|.94|1.36|.46|gauge
13|Koelvloeistoftemperatuurmeter|.94|1.4|.33|ind
14|Brandstofmeter|.94|1.32|.33|ind
15|Gever brandstofmeter|2.9|.6|-.55|sens
16|Gever koelvloeistoftemperatuur|.45|1.0|-.08|sens
17|Stopcontact|.95|1.22|.1|sock
18|Deurcontact|1.6|.9|.92|sens
19|Kachelventilator|.62|1.12|-.12|mot
20|Schakelaar kachelventilator|.95|1.32|0|sw
21|Schakelaar mistlampen|.95|1.44|.05|sw
22|Schakelaar mistachterlicht|.95|1.44|-.02|sw
23|Schakelaar achterruitverwarming|.95|1.44|-.09|sw
24|Lichtschakelaar|.95|1.32|.8|sw
25|Schakelaar ruitenwissers|.95|1.24|.8|sw
27|Schakelaar alarmlichten|.95|1.44|.12|sw
28|Remlichtschakelaar|.72|1.0|.45|sens
29|Stekker cabine-chassis|.82|1.02|.2|conn
31|Combischakelaar stuurkolom|1.08|1.34|.56|sw|b
32|Elektronische knipperautomaat|.94|.98|-.62|rel|b
33|Laadruimtelicht met schakelaar|2.6|2.24|0|room
34a|Controlelampje knipperlicht aanhanger|.94|1.47|.7|ind
34b|Controlelampje knipperlicht|.94|1.47|.65|ind
34c|Controlelampje remvloeistof|.94|1.47|.6|ind
34d|Controlelampje grootlicht|.94|1.47|.55|ind
34e|Controlelampje oliedruk|.94|1.47|.5|ind
34f|Controlelampje achterruitverwarming|.94|1.47|.45|ind
34g|Controlelampje mistachterlicht|.94|1.47|.4|ind
34h|Controlelampje laadstroom|.94|1.47|.35|ind
35|Tweede laadruimtelicht|3.7|2.24|0|room
36|Relais achterruitverwarming|.94|1.08|-.7|rel
37|Relais remvloeistofcontrole|.94|1.08|-.62|rel
40|Schakelaar remvloeistof|.42|1.12|.5|sens
42|Schakelaar achteruitrijlicht|1.5|.62|0|sens
43|Verdeeldoos achter|3.6|.6|.42|conn|b
44|Contact- en stuurslot|1.0|1.18|.48|sw|b
45|Dynamo|.35|.82|.24|big
46|Startmotor|.95|.62|-.2|big
47|Schakelaar oliedruk|.65|.68|.22|sens
48|Accu|1.35|.78|.5|bat|b
49a|Achteruitrijlicht rechts|4.64|.98|-.86|lamp|b
49b|Remlicht rechts|4.64|1.07|-.86|tail|b
49c|Achterlicht rechts|4.64|1.16|-.86|tail|b
49d|Knipperlicht achter rechts|4.64|1.25|-.86|turn|b
50|Achterruitverwarming|4.6|1.85|-.4|room
51L|Kentekenlicht links|4.68|.72|.12|lamp
51R|Kentekenlicht rechts|4.68|.72|-.12|lamp
52|Aanhangerstekkerdoos|4.7|.45|-.25|sock
53|Mistachterlicht|4.68|.52|.5|tail
54a|Achteruitrijlicht links|4.64|.98|.86|lamp|b
54b|Remlicht links|4.64|1.07|.86|tail|b
54c|Achterlicht links|4.64|1.16|.86|tail|b
54d|Knipperlicht achter links|4.64|1.25|.86|turn|b
MV|Massapunt voor|.3|.8|.5|gnd
MD|Massapunt dashboard|.7|1.25|-.3|gnd
MM|Massa motorblok|.7|.72|-.1|gnd
MA|Massapunt laadruimte|2.2|2.2|-.7|gnd`;
const D207D=D207+`
30|Gloeibougies|.65|1.0|.12|sens
38|Controlelampje voorgloeien|.94|1.47|.75|ind
39|Voorschakelweerstand gloeien|.6|1.1|.5|rel
41|Voorgloei- en startschakelaar|.95|1.22|.66|sw`;
const D208=D207+`
BOU|Bougies|.65|1.0|.12|sens
WST|Voorschakelweerstand 1,8 ohm|.55|1.1|.5|rel
VEN|Stationair-afsluitklep|.6|1.05|-.15|sens
BOB|Bobine|.45|1.1|.62|big
VER|Stroomverdeler|.5|.95|.2|big`;
const W207=[
['laad','Laden (dynamo)','185','B+ loopt naar de startmotor en naar het contactslot. D+ stuurt het laadstroomlampje.',`
45:B+>46:30|6|rt
45:B+>44:30|6|rt
45:D+>34h|1|bl
44:15>34h|1|bl`],
['kop','Koplampen','185','Dimlicht en grootlicht hebben links en rechts elk een eigen zekering (F1 t/m F4). Vallen beide kanten samen uit, kijk dan eerst naar lichtschakelaar 24 en combischakelaar 31.',`
44:30>24:30|2,5|rt
24:56>31:56|2,5|ws/sw
31:56a>F1|2,5|ws
31:56b>F3|2,5|ge
F9>31:15|1,5|sw/rs
31:LH>31:56a|1,5|sw/rs|||Brug in de stekker voor het lichtsignaal.
F1>2:56a|1,5|ws
F2>6:56a|1,5|ws
F3>2:56b|1,5|ge
F4>6:56b|1,5|ge
F1>34d|1|bl/ws
34d>MD|1|br
2:31>MV|1,5|br
6:31>MV|1,5|br`],
['stad','Stads- en achterlichten','185','Links loopt via F5, rechts en de kentekenlampen via F6.',`
24:58>F5|1,5|gr
F5>2:58|1|gr/sw
F6>6:58|1|gr/rt
F5>54c:58L|1|gr/sw|29, 43
F6>49c:58R|1|gr/rt|29, 43
F6>51L|1|gr/rt|29, 43
F6>51R|1|gr/rt|29, 43
2:31>MV|1|br
6:31>MV|1|br
54c:31>MV|1,5|br|43, 29
49c:31>MV|1,5|br|43, 29
51L>MV|1,5|br|43, 29
51R>MV|1,5|br|43, 29`],
['knip','Knipper- en alarmlichten','185','Gewoon knipperen loopt via F9, alarmlichten via F7. De knipperautomaat zit naast de zekeringen.',`
F9>27:15|1|sw/bl
F7>27:30|1,5|rt/ws
27:49>32:49|1|sw
32:49a>27:49a|1|sw/ws/gn
27:49a>31:49a|1|sw/ws/gn
31:R>27:R|1|sw/gn
31:L>27:L|1|sw/ws
27:L>1|1|sw/ws
27:R>7|1|sw/gn
27:L>54d:L|1|sw/ws|29, 43
27:R>49d:R|1|sw/gn|29, 43
32:49a>34b|1|sw/ws/gn
34b>27:49|1|sw
32:C2>34a|1|bl/rt||o
34a>MD|1|br||o
27:31>MD|1|br
32:31>MD|1|br
1>MV|1|br
7>MV|1|br
54d:31>MV|1,5|br|43, 29
49d:31>MV|1,5|br|43, 29`],
['rem','Remlichten','185','Beide remlichten hangen aan schakelaar 28 en F8. Doen ze het allebei niet: F8, dan de schakelaar.',`
F8>28|1|sw/rt
28>54b:54|1|sw/rt|29, 43
28>49b:54|1|sw/rt|29, 43
54b:31>MV|1,5|br|43, 29
49b:31>MV|1,5|br|43, 29`],
['achter','Achteruitrijlicht','185','In het boek een extra optie. Gevoed via F10.',`
F10>42|1|sw|29|o
42>54a|1|sw||o
42>49a|1|sw||o`],
['mist','Mistlampen en mistachterlicht','185','Extra optie. Relais 8 schakelt de mistlampen. De spoel ligt aan de grootlichtzekering, zodat de mistlampen uitgaan bij grootlicht.',`
F6>21:7|1|ge/ws||o
21:8>8:85|1|ge/ws||o
F2>8:86|1|br||o
F7>8:30|2,5|rt||o|Met een losse zekering van 16 ampère in de draad.
8:87>3|1,5|ge/ws||o
8:87>5|1,5|ge/ws||o
F6>22:7|1|ge/ws||o
22:8>53|1|sw|29|o
22:8>34g|1|ge/sw/ws||o
34g>MD|1|br||o`],
['clax','Claxon','185','De claxon krijgt vaste plus van F8. De knop op de combischakelaar schakelt de massa.',`
F8>4|1|sw/ge
4>31:71a|1|br/gn
31:31>MD|1|br`],
['wis','Ruitenwissers','185','De ruitensproeier is een voetpomp zonder elektra.',`
F9>9:53a|1,5|sw/li
9:53a>25:53a|1,5|sw/li
9:53>25:53|1,5|sw/gr
9:53b>25:53b|1,5|sw/ws/rt
9:31b>25:53e|1,5|br
9:31>MD|0|onb`],
['kach','Kachelventilator','185','Schakelaar 20 zit in de plus.',`
F10>20:4|1|li
20:8>19|1|rt
20:6>19|1|sw
19>MD|1|br`],
['inst','Instrumenten en meters','185','De meters krijgen plus van F10. Vallen ze samen uit met de kachelventilator, dan is F10 de eerste plek.',`
F10>14:15|1|sw/li
F10>13:15|1|sw/li
14:G>15|1|bl/sw
13:G>16|1|bl/li
15>MA|1|br
14:31>MD|1|br
13:31>MD|1|br
F7>11:30|1|rt||o
11:31>MD|1|br||o
11:31a>MD|1|br||o`],
['dash','Dashboardverlichting','185','Loopt van F5 via de snelheidsmeter naar de andere meters.',`
F5>12:58|1|gr/gn
12:58>13:58|1|gr/gn
13:58>14:58|1|gr/gn
14:58>11:58|1|gr/gn/rt||o
12>MD|1|br`],
['waar','Oliedruk en remvloeistof','185','Beide lampjes krijgen plus van F9 en worden aan massa gelegd.',`
F9>34c|1|sw → bl
F9>34e|1|sw
34e>47|1|br/bl
34c>37:87|1|br/ws
37:87>40|1|br/ws
40>MD|1|br
37:30>MD|1|br
37:86>MD|1|br`],
['bin','Binnenlicht en stopcontact','185','Alles via F7, altijd onder spanning.',`
F7>10|1|rt/ge
10>33|1|sw
33>35|1|sw||o
10>18|1|br/ws
10>MD|1|br
33>MA|0|onb
35>MA|0|onb||o
F7>17|1|rt||o
17>MD|1|br||o`],
['ruit','Achterruitverwarming','185','Extra optie. Het relais werkt alleen als de dynamo laadt.',`
F7>36:30|2,5|rt||o
45:D+>36:85|1|bl||o
36:86>23:8|1|li/ws||o
23:7>MD|1|br||o
36:87>34f|1|li/ws||o
34f>23:8|1|br/bl||o
36:87>50|2,5|gr||o
50>MA|1,5|br||o`],
['aanh','Aanhanger','185','Extra optie. De draden komen uit de verdeeldoos achter (43).',`
43>52:L|1|sw/ws||o
43>52:58L|1|gr/sw||o
43>52:54|1|sw/rt||o
43>52:58R|1|gr/rt||o
43>52:R|1|sw/gn||o
43>52:31|0|onb||o|Dikte en kleur staan niet in het schema.`]];
const V207={
 fuse:[,[8,'Grootlicht links, controlelampje grootlicht','kop'],[8,'Grootlicht rechts','kop'],[8,'Dimlicht links','kop'],[8,'Dimlicht rechts','kop'],[8,'Stadslicht links, achterlicht links, instrumentenverlichting','stad'],[8,'Stadslicht rechts, achterlicht rechts','stad'],[0,'Alarmlichten','knip'],[8,'Claxon, remlicht','rem'],[8,'Knipperlicht, ruitenwissers, controle remvloeistof en olie','knip'],[0,'Kachelventilator, temperatuur- en brandstofmeter','inst']].map(f=>f&&[0,f[1],f[2]]),
 note:{},pn:{},fpn:{},kastTxt:'Aan de passagierskant onder het dashboardkastje. Draai de kartelschroef los, dan klapt de plaat naar beneden. F10 zit bovenaan. De knipperautomaat en relais zitten rechts naast de zekeringen.',
 kast:[{n:'Zekeringplaat',a:1,b:10,rev:1,br:[[1,2,'56a'],[3,4,'56b'],[5,6,'58'],[7,7,'30'],[8,10,'15']]}],
 bulbB:{1:'12 V 21 W',2:'12 V 45/40 W',6:'12 V 45/40 W',7:'12 V 21 W','49a':'12 V 21 W','49b':'12 V 21 W','49d':'12 V 21 W','54a':'12 V 21 W','54b':'12 V 21 W','54d':'12 V 21 W',53:'12 V 21 W','49c':'12 V 5 W','54c':'12 V 5 W','51L':'12 V 5 W','51R':'12 V 5 W',10:'12 V 10 W',33:'12 V 10 W',35:'12 V 10 W'},
 zones:[['Voor',0,.62,22],['Dashboard',.62,1.15,34],['Stoelen',1.15,1.85,12],['Laadruimte',1.85,3.9,18],['Achter',3.9,4.8,14]],
 col:0x6f8f3a,xD:.93,fpos:n=>[.96,.9+n*.024,-.5],
 shape:{end:4.6,slope:-.06,wid:[[.38,.94],[.7,.985],[1.3,.985],[2.2,.86],[2.4,.82]],
  top:[[.068,1.2],[.085,1.3],[.454,1.385],[.49,1.45],[.877,2.2],[.98,2.285],[1.285,2.34],[1.815,2.355],[4.4,2.35],[4.52,2.33],[4.6,2.27]],
  bot:[[.068,.63],[.385,.63],[.45,.77],[.58,.85],[.72,.87],[.88,.85],[1.02,.76],[1.13,.56],[1.19,.4],[3.3,.4],[3.4,.6],[3.58,.76],[3.79,.79],[4,.76],[4.12,.6],[4.2,.41],[4.6,.41]],
  win:[[[1.02,2.05],[1.13,2.05],[1.14,1.5],[.93,1.5]],[[1.19,2.06],[1.663,2.1],[1.61,1.56],[1.18,1.5]]],
  pan:[[[1.852,2.15],[2.99,2.15],[2.99,1.55],[1.852,1.55]],[[3.12,2.14],[4.377,2.13],[4.36,1.55],[3.12,1.55]]],
  lin:[[[.748,.86],[.748,1.42],[1.0,2.18],[1.72,2.2],[1.784,2.2],[1.784,.4]],[[.748,.95],[1.784,.9],[3.4,.89],[4.55,.89]],[[1.0,2.25],[1.784,2.29],[4.5,2.28]],[[4.45,2.28],[4.45,.42]],[[.12,1.25],[.45,1.33],[.76,1.36],[1.68,1.46]],[[1.51,1.32],[1.68,1.32]]],
  ruit:[[.455,1.47,.9],[.825,2.17,.8]],grille:[.055,1.1,.87,.5,8],lamp:[.06,1.12,.85,.92],bump:[.03,.55,.16,1.9],kent:.55,ach:[2.1,1.55,.09,.72],wf:.735,wr:3.785,r:.335,dub:0,sp:.86},
 net:net(.93,1.2,4.68,2.35,.6)};
const bron207=['<b>Draden:</b> uit de Einführungsschrift 601-602 van Mercedes-Benz (april 1977), blz. 184 t/m 187.','<b>Zekeringen:</b> indeling uit hetzelfde boek, blz. 27. De ampèrewaarden staan daar niet bij.','<b>Vorm:</b> nagemeten van de zijaanzicht-tekening op blz. 15, korte wielbasis van 3,05 meter met laag dak. De breedte is geschat.','<b>Plek uit het boek:</b> accu, zekeringplaat, ruitenwissermotor, combischakelaar, contactslot, koplampen en de volgorde van het achterlicht.','<b>Geschat:</b> alle andere onderdelen, de kabelboom en de massapunten. Het boek nummert geen massapunten.','<b>Let op het bouwjaar:</b> dit schema is van 1977. Latere bussen kunnen afwijken.'];
VANS.push({...V207,id:'207',naam:'207 D / 307 D',jaar:'vanaf 1977, diesel',volt:'12 volt',...leesDelen(D207D),bulb:V207.bulbB,
 info:['12 volt, één accu van 66 Ah onder de bestuurdersstoel.','Tien zekeringen op een klapplaat onder het dashboardkastje.','Dieselmotor met voorgloeien (schakelaar 41).'],data:'207 D (601.3) en 307 D (602.3), boek uit 1977.',hide:{aanh:'Alleen met trekhaak.',ruit:'Extra optie.'},bron:bron207,jobs:{kop:'Koplampen',start:'Contact en gloeien',dash:'Dashboard',laad:'Laden'},
 circ:leesDraden([['start','Starten en voorgloeien','185','Stand I van schakelaar 41 gloeit voor, stand II start. Het gloeilampje brandt via de voorschakelweerstand.',`
48:+>46:30|35|sw
48:->MM|35|sw
44:15>41:15|6|sw
41:19>39:+|6|gr
41:17>39|6|gn
39>30|6|gn
39>38|1|bl/ge
38>MD|1|br
30>MM|0|onb|||De bougies staan in serie; de laatste ligt aan massa.
41:50>46:50|2,5|sw
41:50>37:85|1|sw
44:15>F8|2,5|sw
44:30>F7|2,5|rt`],...W207])});
const nr208={29:30,31:32,32:33,33:34,35:36,36:37,37:38,40:41,42:43,43:44,44:45,45:46,46:47,47:48,48:49,50:51,'51L':52,'51R':52,52:53,53:54,BOU:29,WST:39,VEN:40,BOB:42,VER:31};
for(const l of'abcdefgh')nr208['34'+l]='35'+l;for(const l of'abcd'){nr208['49'+l]='50'+l;nr208['54'+l]='55'+l}
const via208=W207.map(([i,n,p,t,w])=>[i,n,'187',t.replace('lichtschakelaar 24','de lichtschakelaar').replace(' en combischakelaar 31',' en de combischakelaar').replace('(43)','(44)'),w.replace(/\|29, 43/g,'|30, 44').replace(/\|43, 29/g,'|44, 30').replace(/\|29\|/g,'|30|')]);
VANS.push({...V207,id:'208',naam:'208 / 308',jaar:'vanaf 1977, benzine',volt:'12 volt',...leesDelen(D208),bulb:V207.bulbB,nr:nr208,col:0x3f7fa8,
 info:['12 volt, één accu van 66 Ah onder de bestuurdersstoel.','Tien zekeringen op een klapplaat onder het dashboardkastje.','Benzinemotor met bobine en stroomverdeler.'],data:'208 (601.0) en 308 (602.0), boek uit 1977.',hide:{aanh:'Alleen met trekhaak.',ruit:'Extra optie.'},bron:bron207,jobs:{kop:'Koplampen',start:'Contact en starten',ont:'Ontsteking',laad:'Laden'},
 circ:leesDraden([['start','Starten en contactslot','187','Het contactslot stuurt klem 50 van de startmotor direct aan.',`
48:+>46:30|35|sw
48:->MM|35|sw
44:50>46:50|2,5|sw
44:50>37:85|1|sw
44:15>F8|2,5|sw
44:30>F7|2,5|rt`],['ont','Ontsteking','187','Bij het starten overbrugt klem 16 van de startmotor de voorschakelweerstand.',`
44:15>WST|1|sw
WST>BOB:15|1|sw
WST>46:16|1|gn
WST>VEN|1|gn
BOB:1>VER|1|gn
BOB:4>VER|0|onb|||Bougiekabel (hoogspanning).
VER>BOU|0|onb|||Vier bougiekabels (hoogspanning).`],...via208])});

/* ================= L 508 D / L 608 D ================= */
const S508={end:4.86,slope:-.03,wid:[[.4,.98],[.8,1.04],[1.4,1.03],[2.1,.92],[2.35,.86]],
 top:[[.03,1.19],[.06,1.26],[.13,1.33],[.31,1.42],[.36,1.44],[.47,2.09],[.53,2.18],[.68,2.24],[.87,2.283],[1.556,2.324],[4.29,2.336],[4.57,2.29],[4.75,2.23],[4.86,2.15]],
 bot:[[.03,.54],[.34,.54],[.42,.74],[.52,.845],[.72,.865],[.93,.845],[1.06,.72],[1.13,.52],[1.17,.41],[3.24,.42],[3.3,.68],[3.42,.8],[3.67,.825],[3.92,.8],[4.03,.64],[4.08,.43],[4.86,.5]],
 win:[[[.51,2.05],[.745,2.04],[.735,1.46],[.4,1.46]],[[.93,2.04],[1.616,2.04],[1.616,1.51],[.905,1.52]]],
 pan:[[[1.82,2.05],[2.59,2.05],[2.6,1.51],[1.82,1.51]],[[2.68,2.05],[3.64,2.05],[3.65,1.51],[2.68,1.51]],[[3.75,2.05],[4.68,2.05],[4.7,1.51],[3.75,1.51]]],
 lin:[[[.86,.86],[.85,2.12],[1.7,2.12],[1.7,.42]],[[.06,1.2],[.85,1.2],[4.82,1.21]],[[.06,1.125],[.85,1.125],[4.82,1.13]],[[.33,1.4],[.85,1.4],[4.8,1.41]],[[1.12,.69],[3.28,.7]],[[1.12,.6],[3.26,.61]],[[4.08,.7],[4.8,.7]],[[.5,2.13],[1.7,2.14],[4.8,2.14]],[[4.7,2.13],[4.75,.52]],[[1.44,1.26],[1.64,1.26]]],
 ruit:[[.35,1.46,.93],[.46,2.06,.84]],grille:[.02,1.05,.7,.52,5],lamp:[.02,1.0,.7,.96],bump:[-.02,.55,.14,2.02],kent:.55,ach:[2.02,1.5,.09,.7],wf:.72,wr:3.67,r:.345,dub:1,sp:.96,rond:1};
const Z508=[['Voor',0,.45,20],['Dashboard',.45,.98,36],['Stoelen',.98,1.75,12],['Laadruimte',1.75,4.05,18],['Achter',4.05,5,14]];
const vorm508='<b>Vorm:</b> nagemeten van de zijaanzicht-tekening op de kaft van het 508-boekje, met een aangenomen wielbasis van 2,95 meter. De breedte is geschat.';
VANS.push({id:'508n',naam:'508 D / 608 D nieuw',jaar:'24 zekeringen',volt:'24 volt',...leesDelen(`a1|Accuhoofdschakelaar|1.5|.85|.85|sw
a2|Schakelkast (contact en licht)|.86|1.21|.2|sw|b
b1|Combischakelaar stuurkolom|.95|1.3|.5|sw|b
b2|Startknop|.86|1.46|.16|sw|b
b3|Remlichtschakelaar|.55|.95|.45|sens
b4|Drukknop motorrem|.85|.75|.35|sw
b5|Schakelaar motorrem b5|.7|.8|.38|sens
b6|Schakelaar motorrem b6|.86|1.2|.72|sw
b7|Schakelaar motorrem b7|.6|.85|.2|sens
b8|Schakelaar handrem|1.3|.8|.15|sens
b9|Schakelaar remvoering|.7|.6|.7|sens
b10|Schakelaar alarmlichten|.86|1.24|.68|sw|b
b11|Voetschakelaar ruitensproeier|.7|.7|.72|sw|b
b12|Schakelaar kachelventilator|.86|1.34|-.02|sw|b
b14|Drukschakelaar luchtdruk|1.6|.6|.5|sens
b15|Schakelaar achteruitrijlicht|1.4|.62|0|sens
b16|Dimmer instrumentenverlichting|.86|1.24|.61|sw|b
b17|Schakelaar binnenlicht links (bus)|.86|1.34|.75|sw|b
b18|Schakelaar mistachterlicht|.86|1.41|.68|sw|b
b19|Schakelaar binnenlicht rechts (bus)|.86|1.34|.68|sw|b
b20|Schakelaar mistlampen|.86|1.41|.75|sw|b
b21|Schakelaar cabinelicht|.86|1.34|.61|sw|b
b22|Aanhangerstekkerdoos|4.95|.45|.25|sock
b23|Stopcontact|.86|1.24|.75|sock|b
d1|Relais binnenlicht links (bus)|.8|1.05|-.3|rel
d2|Relais binnenlicht rechts (bus)|.8|1.05|-.4|rel
d3|Relais mistlampen|.8|1.05|-.5|rel
f1|Gever oliedrukmeter|.7|.7|.24|sens
f2|Gever koelvloeistoftemperatuur|.35|1.0|-.05|sens
f3|Gever brandstofmeter|2.4|.6|.6|sens
g1|Combi-instrument|.86|1.36|.28|gauge|b
g2|Tachograaf|.86|1.37|.5|gauge|b
h1|Controlelampje laadstroom|.86|1.49|.52|ind|b
h2|Controlelampje grootlicht|.86|1.49|.44|ind|b
h3|Koplamp links|.06|.86|.72|head|b
h4|Koplamp rechts|.06|.86|-.72|head|b
h5|Remlicht links|4.9|.8|.8|tail
h6|Remlicht rechts|4.9|.8|-.8|tail
h7|Claxon|.15|.72|.2|horn
h8|Controlelampje handrem|.86|1.49|.6|ind|b
h9|Controlelampje remvoering|.86|1.49|.32|ind|b
h11|Controlelampje knipperlicht|.86|1.49|.48|ind|b
h12|Controlelampje knipperlicht aanhanger|.86|1.49|.4|ind|b
h13|Knipperlicht zijkant rechts|.5|1.16|-1.03|turn
h14|Knipperlicht voor rechts|.1|1.15|-.86|turn
h15|Knipperlicht achter rechts|4.9|.8|-.92|turn
h16|Knipperlicht achter links|4.9|.8|.92|turn
h17|Knipperlicht voor links|.1|1.15|.86|turn
h18|Knipperlicht zijkant links|.5|1.16|1.03|turn
h22|Achteruitrijlicht rechts|4.9|.68|-.7|lamp
h23|Achteruitrijlicht links|4.9|.68|.7|lamp
h24|Stadslicht links|.08|.86|.6|lamp
h25|Contourlicht voor links|.7|2.24|.78|lamp
h26|Achterlicht links|4.9|.8|.7|tail
h27|Contourlicht achter links|4.8|2.2|.75|lamp
h28|Contourlicht achter rechts|4.8|2.2|-.75|lamp
h29|Achterlicht rechts|4.9|.8|-.7|tail
h30|Contourlicht voor rechts|.7|2.24|-.78|lamp
h31|Stadslicht rechts|.08|.86|-.6|lamp
h33|Binnenlichten links (bus)|2.8|2.26|.5|room
h35|Mistachterlicht|4.92|.52|.45|tail
h37|Binnenlichten rechts (bus)|2.8|2.26|-.5|room
h39|Mistlamp links|-.03|.425|.62|fog
h40|Mistlamp rechts|-.03|.425|-.62|fog
h41|Cabinelicht|1.1|2.24|0|room
m1|Dynamo|.35|.85|.24|big
m2|Startmotor|1.0|.62|-.22|big
m3|Ruitenwissermotor|.42|1.35|.1|mot
m4|Kachelventilator|.5|1.15|-.3|mot
n11|Accu I|1.35|.82|.42|bat
n12|Accu II|1.35|.82|.64|bat
s1|Magneetklep motorrem|1.1|.58|-.35|sens
u1|Knipperautomaat alarmlichten|.78|1.12|.3|rel
u2|Intervalschakelaar ruitenwissers|.78|1.12|.2|rel
F|Stekkerblok chassis-cabine (F)|.62|1.05|-.25|conn
AD|Aftakdoos achter (AD)|3.4|.62|-.42|conn
A|Stekker opbouw (A)|.75|1.15|-.85|conn
Z|Massapunt borstwering (Z)|.45|1.36|-.35|gnd
V|Massapunt cabine (V)|1.15|.75|.8|gnd
X|Massapunt chassis (X)|1.3|.55|-.45|gnd
Y|Massapunt traverse achter (Y)|4.7|.6|-.1|gnd`),
 fuse:[,...['Grootlicht links, controlelampje grootlicht|kop','Grootlicht rechts|kop','Dimlicht links|kop','Dimlicht rechts|kop','Remlicht, achteruitrijlicht, motorrem|rem','Claxon|clax','Handrem en remvoering (controlelampjes), stoelverwarming|waar','Knipperlichten|knip','Ruitenwissers|wis','Kachelventilator|kach','Controlelampjes, oliedruk-, temperatuur- en brandstofmeter|inst','Vrij voor extra\'s|','Stadslicht, achterlicht en contourlicht links|stad','Stadslicht, achterlicht en contourlicht rechts|stad','Instrumenten- en schakelaarverlichting|dash','Mistachterlicht, binnenlicht rechts (bus)|mist','Tachograaf, klok|inst','Mistlampen, radio|mist','Alarmlichten|knip','Cabinelicht, stopcontact|bin','Binnenlicht links (bus)|busl','Binnenlicht rechts (bus)|busl','Standkachel|','Standkachel|'].map((t,i)=>{const[a,b]=t.split('|');return[i===22?16:i===23?25:8,a,b]})],
 fpos:n=>[.87,1.1,(n<13?.98:.95)-n*.024],bulb:{},note:{},pn:{},fpn:{},kastTxt:'Links onder het dashboard, bij een bus met het stuur links. Kast I zit links, kast II rechts ernaast.',
 kast:[{n:'Kast I',a:1,b:12,br:[[1,2,'56a'],[3,4,'56b'],[5,11,'15']]},{n:'Kast II',a:13,b:24,br:[[13,16,'58'],[17,22,'30'],[23,24,'30']]}],
 info:['Nieuwere uitvoering met 24 zekeringen in twee kasten.','24 volt: twee accu\'s in serie.','Starten met een aparte startknop.'],data:'L 508 D, L 608 D, L 613 D en O 309 D, instructieboek (Engels).',hide:{mrem:'Alleen met motorrem.',busl:'Alleen de personenbus.',aanh:'Alleen met trekhaak.'},
 bron:['<b>Draden:</b> uit het Engelstalige instructieboek L 508 D, L 608 D, L 613 D en O 309 D, blz. 116 t/m 119.','<b>Zekeringen:</b> uit hetzelfde boek, blz. 86. De ampèrewaarden komen uit het schema.',vorm508,'<b>Plek uit het boek:</b> zekeringkasten en de schakelaars en meters op het dashboard (blz. 9 en 11).','<b>Geschat:</b> alle andere onderdelen, ook de accu\'s, de kabelboom en de massapunten.','<b>Weggelaten:</b> airco, stoelverwarming en het luchtfilterlampje van de zescilinder.'],
 jobs:{kop:'Koplampen',start:'Contact en starten',dash:'Dashboard',laad:'Laden'},zones:Z508,col:0x3d6ea5,xD:.84,shape:S508,net:net(.84,1.22,4.95,2.33,.6),
 circ:leesDraden([
['start','Starten en accu','117','De accu\'s staan in serie: 24 volt. De schakelkast a2 geeft klem 15 door aan de startknop b2, die de startmotor bekrachtigt.',`
n12:+>m2:30|70|sw
n11:+>n12:-|70|sw
n11:->V|70|sw
n11:->a1|70|sw||o
a1>V|70|sw||o
m2>Y|70|band|||Massaband, met een extra band van 25 mm² naar het chassis (X).
m2:30>m1:B+|10|rt
m1:B+>a2:30|4× 2,5|rt|F II/1-2-4-5
a2:15>b2|4|sw
b2>m2:50|4|sw
a2:15>F8|2,5|sw
a2:30>F19|2,5|rt
a2:30>F23|4|rt`],
['laad','Laden (dynamo)','117','D+ stuurt het laadstroomlampje h1.',`
m1:B+>m2:30|10|rt
m1:B+>a2:30|4× 2,5|rt|F II/1-2-4-5
m1:D->Y|6|band
m1:D+>h1|1|bl|F I/1
h1>F8|1|sw`],
['kop','Koplampen','117','Dimlicht en grootlicht hebben links en rechts elk een eigen zekering.',`
a2:56>b1:56|2,5|ws/sw|b1 8/7
b1:56a>F2|2,5|ws|b1 8/5
b1:56b>F4|2,5|ge|b1 8/6
a2:15>b1:LH|2,5|sw/rs|b1 8/4
F1>h3:56a|1,5|ws
F2>h4:56a|1,5|ws
F3>h3:56b|1,5|ge
F4>h4:56b|1,5|ge
F1>h2|1|bl/ws
h2>Z|1|br
h3:31>Z|1,5|br
h4:31>Z|1,5|br`],
['stad','Stads- en achterlichten','119','Links loopt via F13, rechts via F14.',`
a2:58>F15|2,5|gr
F13>h24|1|gr
F13>h25|1|gr|F
F13>h26|1,5 → 1|gr|F IV/4, AD
F13>h27|1,5 → 1|gr|F IV/4, AD
F14>h31|1|gr/rt
F14>h30|1|gr/rt|F
F14>h29|1,5 → 1|gr/rt|F IV/1, AD
F14>h28|1,5 → 1|gr/rt|F IV/1, AD
h24>Z|1|br
h31>Z|1|br
h25>V|1|br
h30>V|1|br
h26>Y|1|br
h27>Y|1|br
h28>Y|1|br
h29>Y|1|br`],
['knip','Knipper- en alarmlichten','117','Gewoon knipperen loopt via F8, alarmlichten via F19.',`
F8>b10:15|1,5|sw/bl
F19>b10:30|1,5|rt/gn/sw
b10:30b>u1:30b|1,5|rt/br
b10:49>u1:49|0|onb
u1:49a>b10:49a|1,5|sw/gn/ws
b10:49a>b1:54|1,5|sw/gn/ws|b1 8/2
b1:R>b10:R|1,5|sw/gn|b1 8/3
b1:L>b10:L|1,5|sw/ws|b1 8/1
b1:R>h14|1|sw/gn
b1:R>h13|1|sw/gn
b1:R>h15|1,5 → 1|sw/gn|F IV/6, AD
b1:L>h17|1|sw/ws
b1:L>h18|1|sw/ws
b1:L>h16|1,5 → 1|sw/ws|F IV/3, AD
u1:C>h11|1|sw/bl
u1:C2>h12|1|bl/rt||o
h11>Z|1|br
h12>Z|1|br||o
b10:31>Z|1|br
u1:31>Z|1,5|br
h13>Z|1|br
h14>Z|1|br
h15>Z|1|br
h16>Z|1|br
h17>Z|1|br
h18>Z|1|br`],
['rem','Remlichten','117','Beide remlichten hangen aan schakelaar b3 en F5.',`
F5>b3|1,5|sw/rt
b3>h5|1,5|sw/rt|F IV/2, AD
b3>h6|1,5|sw/rt|F IV/2, AD
h5>Y|1,5|br
h6>Y|1,5|br`],
['achter','Achteruitrijlicht','119','Zelfde zekering als het remlicht: F5.',`
F5>b15|1|gn → ws/rt|F I/6
b15>h22|1|ws/rt
b15>h23|1|ws/rt
h22>Y|1|br
h23>Y|1|br`],
['mist','Mistlampen en mistachterlicht','119','Relais d3 schakelt de mistlampen. De spoel ligt aan de grootlichtkring.',`
F16>b18|1,5|bl/gr
b18>h35|1,5|ge/sw/ws|F I/3
h35>V|1,5|br
a2:58>b20|1|gr/rt/ws||o
b20>d3:86|1|gr/ws||o
d3:85>F2|1|ws||o
F18>d3:30|1,5|rt/sw||o
d3:87>h39|1,5|ge/ws||o
d3:87>h40|1,5|ge/ws||o
h39>Z|1,5|br||o
h40>Z|1,5|br||o`],
['clax','Claxon','117','De knop op de combischakelaar schakelt de massa.',`
F6>h7|1,5|sw/ge|F III/1
h7>b1:71a|1,5|br/gn|F III/4, b1 6/4
b1:31>Z|1,5|br|b1 6/5`],
['wis','Ruitenwissers','117','Schakelaar u2 regelt de interval. Voetschakelaar b11 laat de wissers meelopen met de sproeier.',`
F9>u2:15|1,5|sw/li
F9>b11|1,5|sw/li
b11>u2:86|1,5|ge/rt
F9>b1:11|1,5|sw/li|b1 6/1
F9>m3:53a|1,5|sw/li
b1:12>u2:31b|1,5|sw/gr/gn|b1 6/2
b1:15>u2:J|1,5|sw/ge|b1 8/8
b1:13>m3:53b|1,5|sw/gr/rt|b1 6/3
b1:14>m3:31b|1,5|br/sw|b1 6/6
u2:S>m3:53|1,5|sw/gr
u2:31>Z|1|br
m3:31>Z|1,5|br`],
['kach','Kachelventilator','117','',`
F10>b12|1,5|sw/ge/rt
b12>m4|1,5|sw
b12>m4|1,5|rt
m4>Z|1,5|br`],
['inst','Instrumenten en meters','119','De meters krijgen plus van F11, de tachograaf van F17.',`
F11>g1:4|1|sw/bl/gn
g1:3>f1|1|bl/gn|F III/6
g1:7>f2|1|bl/li
g1:8>f3|1|bl/sw|F III/3
g1:2>b14|1|bl/gn/rt|F II/5|o
f3>X|1|br
b14>X|1|br||o
g1:1>Z|1|br
F17>g2:30|1|rt/bl
g2:31>Z|1|br
g2:31a>n11:-|1|br/rt`],
['dash','Dashboardverlichting','119','Loopt van F15 via dimmer b16.',`
F15>b16|1|gr/ge
b16>g1:5|1|gr/gn/rt
b16>g2:58|1|gr/gn/rt
F15>b10:58|1|gr/ge
F15>b20|1|gr/ge||o
F15>b18|1|gr/ge
F15>b21|1|gr/ge`],
['waar','Handrem en remvoering','117','',`
F7>h8|1|sw/bl
h8>b8|1|sw/bl/ws|F
b8>X|1|br
F7>h9|1|sw/bl
h9>b9|1|br/sw|F III/5
b9>X|1|br`],
['bin','Cabinelicht en stopcontact','119','',`
F20>b23|1,5|rt
b23>Z|1,5|br
F20>b21|1|rt
b21>h41|1|rt/ge|A
h41>V|1|br
b21>Z|1|br`],
['busl','Binnenlicht personenbus','119','Alleen de O 309 D. Links via F21 en relais d1, rechts via F22 en relais d2.',`
F15>b17|1|gr/ge||o
b17>d1:86|1|gr/gn||o
d1:85>Z|1|br||o
F21>d1:30|1,5|rt/gr||o
d1:87>h33|1,5|rt/gr/sw|A|o
h33>V|1,5|br||o
F16>b19|1|bl/gr||o
b19>d2:86|1|bl/gn||o
d2:85>Z|1|br||o
F22>d2:30|1,5|rt/gn||o
d2:87>h37|1,5|rt/gn/sw|A|o
h37>V|1,5|br||o`],
['mrem','Motorrem','117','Uitlaatmotorrem met magneetklep s1.',`
F5>b4|1|sw/gn/li||o
b4>b5|1|sw/gn||o
b5>b6|1|sw/rs||o
F5>b6|1|sw/gn/li||o
b6>s1|1|sw/bl/li||o
s1>b7|1|br/ge/sw||o
b7>X|1|br||o`],
['aanh','Aanhanger','117, 119','De draden komen uit de aftakdoos achter (AD).',`
b3>b22:54|1,5|sw/rt|F IV/2, AD|o
b1:R>b22:R|1,5|sw/gn|F IV/6, AD|o
b1:L>b22:L|1,5|sw/ws|F IV/3, AD|o
F13>b22:58L|1,5|gr|F IV/4, AD|o
F14>b22:58R|1,5|gr/rt|F IV/1, AD|o`]])});

VANS.push({id:'508o',naam:'408 D / 508 D / 608 D oud',jaar:'10 zekeringen',volt:'12 volt, start op 24 volt',...leesDelen(`1|Knipperlicht voor links|.1|1.15|.86|turn
2|Koplamp links|.06|.86|.72|head|b
3|Mistlamp links|-.03|.425|.62|fog
4|Claxon|.15|.72|.2|horn
5|Massapunt voor|.45|1.3|-.1|gnd
6|Ruitenwissermotor|.42|1.35|.1|mot
7|Mistlamp rechts|-.03|.425|-.62|fog
8|Koplamp rechts|.06|.86|-.72|head|b
9|Knipperlicht voor rechts|.1|1.15|-.86|turn
10|Cabinelicht|1.1|2.24|0|room
11a|Controlelampje grootlicht|.86|1.49|.44|ind
11b|Controlelampje laadstroom|.86|1.49|.52|ind
11c|Controlelampje knipperlicht aanhanger|.86|1.49|.4|ind
11d|Controlelampje knipperlicht|.86|1.49|.48|ind
12|Combi-instrument|.86|1.36|.28|gauge
13|Tachograaf / snelheidsmeter|.86|1.37|.5|gauge
14|Wisserschakelaar snel-langzaam|.86|1.42|.7|sw
15|Wisserschakelaar aan-uit|.86|1.36|.7|sw
16|Schakelaar mistlampen|.86|1.42|.78|sw
17|Schakelaar cabinelicht|.86|1.36|.78|sw
18|Stopcontact|.86|1.24|.05|sock
19|Dimmer instrumentenverlichting|.86|1.24|.68|sw
20|Kachelventilator|.5|1.15|-.3|mot
21|Schakelaar kachelventilator|.86|1.34|0|sw
22|Gever koelvloeistoftemperatuur|.35|1.0|-.05|sens
23|Knipperautomaat met alarmlichten|.78|1.12|.25|rel
25|Combischakelaar stuurkolom|.95|1.3|.5|sw
26|Stekkerverbindingen voor|.62|1.05|.1|conn
27|Gever oliedrukmeter|.7|.7|.24|sens
28|Gever brandstofmeter|2.4|.6|.6|sens
29|Spanningsregelaar|.4|1.15|.6|rel
30|Schakelkast (contact en licht)|.86|1.21|.2|sw
31|Startknop|.86|1.3|.12|sw
32|Schakelaar alarmlichten|.86|1.24|.78|sw
33|Accu-omschakelaar|1.45|.95|.88|big
34|Accuhoofdschakelaar|1.6|.85|.85|sw
35a|Accu 1|1.35|.82|.42|bat
35b|Accu 2|1.35|.82|.64|bat
36|Startmotor|1.0|.62|-.22|big
37|Dynamo|.35|.85|.24|big
38|Schakelaar achteruitrijlicht|1.4|.62|0|sens
39|Remlichtschakelaar|.55|.8|.45|sens
40|Verdeeldoos achter|3.9|.62|.42|conn
41a|Knipperlicht achter links|4.9|.8|.92|turn
41b|Achterlicht links|4.9|.8|.8|tail
41c|Remlicht links|4.9|.8|.68|tail
42|Achteruitrijlicht|4.92|.6|.4|lamp
43|Aanhangerstekkerdoos|4.95|.45|-.25|sock
44|Massapunt achter|4.7|.6|0|gnd
45a|Knipperlicht achter rechts|4.9|.8|-.92|turn
45b|Achterlicht rechts|4.9|.8|-.8|tail
45c|Remlicht rechts|4.9|.8|-.68|tail
MM|Massa motor en chassis|1.2|.55|-.4|gnd`),
 fuse:[,[8,'Grootlicht links','kop'],[8,'Grootlicht rechts, controlelampje grootlicht','kop'],[8,'Dimlicht links','kop'],[8,'Dimlicht rechts','kop'],[8,'Achterlicht links, stadslicht links, schakelaar mistlampen','stad'],[8,'Achterlicht rechts, stadslicht rechts, dimmer instrumentenverlichting, kentekenlicht (bestelwagen)','stad'],[16,'Alarmlichten, tachograaf, cabinelicht, stopcontact','bin'],[8,'Claxon, ruitenwissers','wis'],[8,'Knipperlicht, instrumenten','inst'],[8,'Remlicht, kachelventilator','rem']],
 fpos:n=>[.87,1.1,.9-n*.026],bulb:{},note:{33:'Zet de twee accu\'s tijdens het starten in serie, zodat de startmotor 24 volt krijgt. Daarna staan ze weer parallel op 12 volt.'},pn:{},fpn:{},kastTxt:'De plek van de zekeringkast staat niet in het schema. Volgens het handboek begint de nummering achteraan, gezien in de rijrichting.',
 kast:[{n:'Zekeringkast',a:1,b:10,br:[[1,2,'56a'],[3,4,'56b'],[5,6,'58'],[7,7,'30'],[8,10,'15']]}],
 info:['Oudere uitvoering met tien zekeringen.','12 volt aan boord. Een omschakelaar zet twee accu\'s in serie om op 24 volt te starten.','Losse schakelaars voor de ruitenwissers en een aparte spanningsregelaar.'],data:'L 408 D, 508 D en 608 D, werkplaatshandboek 1977.',hide:{aanh:'Alleen met trekhaak.'},
 bron:['<b>Draden:</b> uit het losse schema L 408 D, 508 D, 608 D (blz. 54-1/7), dat ook in het werkplaatshandboek 309-310 staat.','<b>Zekeringen:</b> uit het werkplaatshandboek 309-310, blz. 15.54.82-0/4.',vorm508,'<b>Geschat:</b> bijna alle plekken. Het schema zegt niet waar onderdelen in de bus zitten.','<b>Kleur niet vermeld:</b> gestippelde draden (extra opties) staan zonder kleur in het schema.'],
 jobs:{kop:'Koplampen',start:'Contact en starten',dash:'Dashboard',laad:'Laden'},zones:Z508,col:0x8c8f86,xD:.84,shape:S508,net:net(.84,1.22,4.95,2.33,.6),
 circ:leesDraden([
['start','Starten en accu','54-1/7','Omschakelaar 33 zet de accu\'s bij het starten in serie: de startmotor krijgt dan 24 volt, de rest van de bus blijft op 12 volt.',`
35a:+>36:30|70|sw
35a:->33:31a|70|sw
35b:+>33:30|70|sw
35b:->MM|50|band
35b:->34|0|onb||o
33:31>MM|6|br
36:30>33:30a|6|rt
33:50>36:50|2,5|sw/ge
33:51>30:30|6|gn
30:15>31|2,5|sw
31>33:50a|2,5|sw
36>MM|70|band
30:30>F7|2,5|rt
30:15>F9|2,5|sw`],
['laad','Laden (dynamo)','54-1/7','De spanningsregelaar (29) zit los van de dynamo.',`
37:B+>33:51|6|ge
29:D+>37:D+|1,5|rt/sw
29:D->37:D-|1,5|br
29:DF>37:DF|1,5|sw
29:D+>11b|1|bl
11b>F10|1,5|bl
37:D->MM|0|onb`],
['kop','Koplampen','54-1/7','Dimlicht en grootlicht hebben links en rechts elk een eigen zekering.',`
30:56>25:56|2,5|ws/sw
25:56a>F2|2,5|ws
25:56b>F4|2,5|ge
F1>2:56a|2,5|ws
F2>8:56a|2,5|ws
F3>2:56b|2,5|ge
F4>8:56b|2,5|ge
F2>11a|1,5|bl/ws
11a>11c|1,5|br
11c>11d|1,5|br
11d>5|1,5|br
2:31>5|2,5|br
8:31>5|2,5|br
F8>25:15|0|onb||o|Voor het lichtsignaal.
25:LH>F1|0|onb||o|Voor het lichtsignaal.`],
['stad','Stads- en achterlichten','54-1/7','Links loopt via F5, rechts via F6.',`
30:58>F6|2,5|gr
F5>2:58|1,5|gr
F6>8:58|1,5|gr/rt
F5>41b|1,5|gr|26, 40
F6>45b|1,5|gr/rt|26, 40
41b>44|1,5|br
45b>44|1,5|br`],
['knip','Knipper- en alarmlichten','54-1/7','Gewoon knipperen loopt via F9, alarmlichten via F7.',`
F9>32:15|1,5|sw/bl
F7>32:30|2,5|rt
32:49>23:49|1,5|sw/bl
32:30b>23:30b|1,5|rt/br
23:49a>32:49a|1,5|sw/ws/gn
23:49a>25:54|1,5|sw/ws/gn
25:L>32:L|1,5|sw/ws
25:R>32:R|1,5|sw/gn
25:L>1|1,5|sw/ws|26
25:R>9|1,5|sw/gn|26
25:L>41a|1,5|sw/ws|26, 40
25:R>45a|1,5|sw/gn|26, 40
23:C>11d|1|bl/gr
23:C2>11c|1|bl/rt
23:31>5|1,5|br
32:31>5|1,5|br
1>5|1,5|br
9>5|1,5|br
41a>44|1,5|br
45a>44|1,5|br`],
['rem','Remlichten','54-1/7','Beide remlichten hangen aan schakelaar 39 en F10.',`
F10>39|1,5|sw/rt|26
39>41c|1,5|sw/rt|40
39>45c|1,5|sw/rt|40
41c>44|1,5|br
45c>44|1,5|br`],
['achter','Achteruitrijlicht','54-1/7','Extra optie, op dezelfde zekering als het remlicht.',`
F10>38|1,5|ws/rt|26|o
38>42|0|onb||o
42>44|0|onb||o`],
['mist','Mistlampen','54-1/7','Extra optie. Dikte en kleur staan niet in het schema.',`
F5>16|0|onb||o
16>3|0|onb||o
16>7|0|onb||o
3>5|0|onb||o
7>5|0|onb||o`],
['clax','Claxon','54-1/7','De knop op de combischakelaar schakelt de massa.',`
F8>4|2,5|sw/ge|26
4>25:71a|2,5|br/gn|26
25:31>5|2,5|br`],
['wis','Ruitenwissers','54-1/7','Twee losse schakelaars: 15 zet aan en uit, 14 kiest snel of langzaam.',`
F8>15|1,5|sw/li
15>6:53a|1,5|sw/li
15>6:31b|1,5|br/sw
15>6:53|1,5|sw/gr
15>14|1,5|sw/li/ge
15>14|1,5|sw/gr
14>6:53b|1,5|sw/rt/gr
6:31>5|1,5|br`],
['kach','Kachelventilator','54-1/7','',`
F10>21|1,5|sw/rt/ge
21>20|1,5|rt
21>20|1,5|sw
20>5|1,5|br`],
['inst','Instrumenten en meters','54-1/7','De meters krijgen plus van F9, de tachograaf van F7.',`
F9>12:4|1,5|sw/bl/gn
12:3>27|1,5|bl/gn
12:7>22|1,5|bl/li
12:8>28|1 → 1,5|bl/sw|26
28>MM|0|onb
12:1>5|1,5|br
F7>13|1,5|rt/bl
13>5|1,5|br`],
['dash','Dashboardverlichting','54-1/7','Loopt van F6 via dimmer 19.',`
F6>19|1,5|gr/rt/gn
19>13|1|gr/rt/gn
13>12:5|1|gr/rt/gn`],
['bin','Cabinelicht en stopcontact','54-1/7','',`
F7>17|1,5|rt/ge
17>10|1,5|rt/ge
10>5|0|onb
F7>18|1,5|rt
18>5|1,5|br`],
['aanh','Aanhanger','54-1/7','Extra optie. De draden komen uit de verdeeldoos achter (40) en staan zonder kleur in het schema.',`
40>43:L|0|onb||o
40>43:58|0|onb||o
40>43:54|0|onb||o
40>43:R|0|onb||o
43:31>44|0|onb||o`]])});
for(const v of VANS){v.fuse.forEach((f,n)=>{if(!f)return;const i='F'+n;v.kind[i]='fuse';if(v.fpos){v.comp[i]=['Zekering F'+n,...v.fpos(n)];if(v.id!=='508o')v.sure.add(i)}})}
// volgorde in het menu: op jaar van uitkomen
{const o=['508o','508n','207','208','609'];VANS.sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id))}
