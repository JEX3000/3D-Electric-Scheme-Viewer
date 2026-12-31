// Bron: Mercedes-Benz instructieboek T2 (609 D - 814 D, blz. 138-149), vergeleken met het losse schema T2-LN1 (serie 668-670, blz. 122-124).
// Vorm en maten: maattekening 609 D bestelwagen, wielbasis 3150. Kabelboom, accu en relaisplaat: onderdelengids 609 D, groep 54.
// Posities [x naar achteren vanaf de bumper, y omhoog, z naar links] in meters. SURE = plek staat in een boek; de rest is geschat.
const COMP={
G2a:['Accu 1',1.42,.92,.42],G2b:['Accu 2',1.42,.92,.64],Q1:['Accuhoofdschakelaar',1.5,1.0,.9],M1:['Startmotor',1.05,.62,-.22],G1:['Dynamo',.42,.86,.24],
XFC:['Verdeelpunt klem 30 (stekker XF/C)',.72,1.06,-.3],S53:['Contactslot',1.12,1.24,.46],Q2:['Lichtschakelaar',1.005,1.344,0.819],S2:['Combischakelaar stuurkolom',1.14,1.32,.66],
S5:['Schakelaar alarmlichten',1.005,1.474,0.845],S41:['Schakelaar kachelventilator',1.005,1.407,0.113],S45:['Schakelaar laadruimtelicht',1.005,1.414,0.797],S32:['Schakelaar motorrem',1.005,1.42,.27],
S42:['Deurcontact links',1.72,1.0,.97],S93:['Schakelaar binnenverlichting',1.005,1.42,.845],S19:['Schakelaar achteruitrijlicht',1.55,.7,.1],S50:['Bedieningsschakelaar motorrem',.8,.8,.34],
B20:['Remlichtschakelaar',.74,.95,.5],B5:['Schakelaar handrem',1.45,.86,.1],B54:['Schakelaar remvloeistof 1',.55,1.3,.5],B55:['Schakelaar remvloeistof 2',.55,1.3,.6],
B11:['Gever oliedruk',.75,.66,.24],B1:['Gever koelvloeistoftemperatuur',.45,1.0,-.05],B3:['Gever brandstofmeter',2.9,.62,.5],B57:['Vacuümschakelaar voorraad',1.5,.58,.5],B8:['Drukschakelaar voorraaddruk',1.6,.55,.5],
B58:['Schakelaar krachtafnemer',1.6,.66,-.1],B59:['Schakelaar kiepbak',3,.62,.2],
G5:['Remblokslijtage voor links',.82,.4,.8],G6:['Remblokslijtage voor rechts',.82,.4,-.8],G7:['Remblokslijtage achter links',3.97,.4,.6],G8:['Remblokslijtage achter rechts',3.97,.4,-.6],
H41:['Combi-instrument',1.005,1.361,.402],P4:['Tachograaf / snelheidsmeter',1.005,1.361,.688],R1:['Dimmer instrumentenverlichting',1.005,1.453,.352],P9:['Voltmeter',1.005,1.412,.543],P7:['Urenteller',1.005,1.3,.543],
H11:['Controlelampje laadstroom',1.005,1.485,.644],H20:['Controlelampje grootlicht',1.005,1.485,.587],H1:['Controlelampje knipperlicht',1.005,1.485,.616],H40:['Controlelampje remvloeistof / remblokken',1.005,1.485,.7],H6:['Controlelampje handrem',1.005,1.485,.531],
H42:['Controlelampje krachtafnemer',1.005,1.485,.475],H45:['Controlelampje kiepbak',1.005,1.485,.728],V17:['Diode laadstroom',.93,1.3,.36],V12:['Diode remwaarschuwing',.93,1.3,.28],XQ:['Verbindingspunt XQ',.88,1.25,.42],
K6:['Knipperautomaat (achter de zekeringplaat)',.9,1.3,-.66],K20:['Relais ruitenwisserinterval (achter de zekeringplaat)',.9,1.3,-.55],K28:['Relais remwaarschuwing',.985,1.41,-.765],K26:['Relais urenteller',.985,1.2,-.62],K74:['Relais motorrem K74',.985,1.27,-.825],K77:['Relais motorrem K77',.985,1.34,-.825],K78:['Toerenschakelaar motorrem',.985,1.2,-.72],
M7:['Ruitenwissermotor',.62,1.4,.1],M6:['Ruitensproeierpomp',.36,1.02,-.72],M4:['Kachelventilator',.74,1.25,-.06],E35:['Verlichting kachelbediening',1.005,1.407,-.03],E34:['Verlichting kachel en ventilatie',1.005,1.35,-.03],
E25:['Koplamp links',.07,.98,.78],E26:['Koplamp rechts',.07,.98,-.78],E9:['Stadslicht links',.08,.92,.78],E6:['Stadslicht rechts',.08,.92,-.78],H21:['Knipperlicht voor links',.13,.98,.95],H3:['Knipperlicht voor rechts',.13,.98,-.95],H5:['Zijknipperlicht links',.73,.99,1.05],H2:['Zijknipperlicht rechts',.73,.99,-1.05],
E4:['Mistlamp links',0,.4,.72],E5:['Mistlamp rechts',0,.4,-.72],H17:['Claxon',.16,.72,.1],
H18:['Remlicht links',5.25,.557,.88],H19:['Remlicht rechts',5.25,.557,-.88],E8:['Achterlicht links',5.25,.557,.79],E7:['Achterlicht rechts',5.25,.557,-.79],H22:['Knipperlicht achter links',5.25,.557,.98],H4:['Knipperlicht achter rechts',5.25,.557,-.98],E36:['Achteruitrijlicht links',5.25,.557,.7],E1:['Achteruitrijlicht rechts',5.25,.557,-.7],E33:['Mistachterlicht',5.25,.557,.61],
E37:['Contourlicht achter links',5.18,2.5,.77],E40:['Contourlicht achter rechts',5.18,2.5,-.77],E38:['Contourlicht voor links',1.2,2.41,.94],E39:['Contourlicht voor rechts',1.2,2.41,-.94],
V16:['Spanningsomvormer radio',.9,1.16,-.03],V13:['Radio',1.02,1.15,-.03],X1:['Aanstekeraansluiting (stopcontact)',1.005,1.271,0.266],E27:['Binnenlicht cabine',1.35,2.5,0],E45:['Laadruimtelicht E45',2.7,2.62,0],E46:['Laadruimtelicht E46',4.2,2.62,0],Y31:['Magneetklep motorrem',1.15,.58,-.35],
XZ:['Massapunt borstwering (XZ)',.66,1.38,-.3],XV:['Massapunt cabine (XV)',1.4,.8,.85],XX:['Massapunt chassis voor (XX)',1.25,.56,-.46],XXr:['Massapunt chassis achter (XX)',4.8,.6,-.46],XY:['Massapunt traverse voor (XY)',.2,.55,-.25],XYr:['Massapunt traverse achter (XY)',5.0,.6,-.1],
XF:['Stekkerblok chassis-cabine (XF)',.7,1.08,-.45],XH:['Aftakdoos achter (XH)',3.35,.66,-.42],XA:['Stekker opbouw en dak (XA)',.95,1.12,-.9],
K76:['Relais motorrem K76',.985,1.41,-.825],B19:['Drukschakelaar motorrem',.8,.72,.4],H9:['Controlelampje knipperlicht aanhanger',1.005,1.485,.56],X4:['Aanhangerstekkerdoos 12 volt',5.3,.42,-.2],X5:['Aanhangerstekkerdoos 24 volt',5.3,.42,.2],
K60:['Relais laadbalans (plek 18)',.985,1.2,-.8],R6:['Weerstand laadbalans',.9,1.15,-.7],R7:['Weerstand knipperlicht links',4.9,.55,.15],R8:['Weerstand knipperlicht rechts',4.9,.55,.05],K58:['Relais achterlicht rechts 12 volt',4.9,.62,-.3],K59:['Relais achterlicht links 12 volt',4.9,.62,-.2],K21:['Relais motorrem aanhanger',.9,1.38,-.6],K22:['Relais remlicht aanhanger',.9,1.38,-.68],
PTO:['Schakelaar krachtafnemer',1.005,1.474,.821],ZWL:['Schakelaar zwaailicht',1.005,1.414,.844],VLAM:['Schakelaar standkachel',1.005,1.474,.27]
};
// Knoppen (extra opties) waarvan de draden niet in de schema's staan
const NOTE={PTO:'Schakelt de krachtafnemer op de versnellingsbak in. De bedrading van deze schakelaar staat niet in de schema\'s. Het controlelampje (H42) wel, onder Instrumenten en meters.',ZWL:'Extra optie. De bedrading staat niet in de schema\'s. De zekeringsticker noemt hiervoor F25 in de derde zekeringkast.',VLAM:'Extra optie. De bedrading staat niet in de schema\'s. De zekeringsticker noemt voor de standkachel F28 en F29 in de derde zekeringkast.'};
const SURE=new Set('G2a G2b Q1 S53 Q2 S2 S5 S41 S93 S45 H41 P4 R1 P9 H40 H11 H1 H20 H6 E35 E25 E26 E9 E6 H21 H3 H5 H2 K6 K20 E37 E40 E38 E39 K28 K74 K76 K77 K60 X1 XH'.split(' '));for(let i=1;i<37;i++)SURE.add('F'+i);
// Gloeilampen voor 24 volt, uit de handleiding van de 609 D (1990), blz. 76
const BULB={E25:'24 V 55/50 W',E26:'24 V 55/50 W',E4:'24 V 70 W',E5:'24 V 70 W',E9:'24 V 4 W',E6:'24 V 4 W',E8:'24 V 10 W',E7:'24 V 10 W',E27:'24 V 15 W'};
'H2 H3 H4 H5 H21 H22 H18 H19 E1 E36 E33'.split(' ').forEach(i=>BULB[i]='24 V 21 W');'E37 E38 E39 E40'.split(' ').forEach(i=>BULB[i]='24 V 5 W');'H1 H6 H11 H20 H40 E35'.split(' ').forEach(i=>BULB[i]='24 V 1,2 W');
// [ampere volgens zekeringsticker 668 545 01 00, wat eraan hangt, circuit]
const FUSE=[,[5,'Grootlicht links, controlelampje grootlicht','kop'],[5,'Grootlicht rechts','kop'],[5,'Dimlicht links','kop'],[5,'Dimlicht rechts','kop'],[8,'Remlicht, motorrem, achteruitrijlicht','rem'],[5,'Claxon','clax'],[8,'Versnellingsbak, spiegelverwarming en -verstelling',''],[8,'Knipperlichten, snelheidsbegrenzing','knip'],[8,'Ruitenwissers, ruitensproeier','wis'],[8,'Kachel','kach'],[5,'Controlelampjes, zoemer, toerenteller, combi-instrument','inst'],[8,'Stoelverwarming',''],
[5,'Stadslicht en achterlicht links, contourlichten','stad'],[5,'Stadslicht en achterlicht rechts, laadbalans klem 58','stad'],[5,'Instrumentenverlichting, schakelaarverlichting','dash'],[8,'Koplampreiniging',''],[5,'Tachograaf','radio'],[5,'Radio','radio'],[8,'Alarmlichten','knip'],[5,'Cabineverlichting, stopcontact cabine','bin'],[8,'Mistachterlicht, mistlampen','mist'],[5,'Laadbalans (voorschakelweerstand)',''],[8,'Achterlicht rechts 12 V, remlicht 12 V',''],[8,'Achterlicht links 12 V, motorrem 12 V',''],
[8,'Zwaailicht'],[25,'Voorruitverwarming'],[16,'Airco'],[8,'Standkachel (water), laadklep'],[16,'Standkachel: lucht 16 A, water 8 A'],[8,'Binnenverlichting'],[8,'Binnenverlichting'],[0,'Leeg op de sticker'],[0,'Leeg op de sticker'],[8,'Voorruitverwarming'],[8,'Raambediening'],[8,'Airco']];
for(let i=1;i<=36;i++){const r=Math.floor((i-1)/12),k=(i-1)%12;COMP['F'+i]=['Zekering F'+i,1,1.27+r*.07,-.4-k*.027]}
// draad: van:klem>naar:klem | mm² | kleuren | via stekker | o = extra optie | opmerking
const CIRC=[
['start','Starten en accu','145','De accu\'s staan in serie, dus dit schema is 24 volt. De accu\'s zitten onder de bestuurdersstoel: ontgrendel de stoel en kantel hem naar voren. Het contactslot stuurt klem 50 van de startmotor aan. Klem 30 van de startmotor voedt ook de rest van de bus.',`
G2a:+>M1:30|50|sw
G2b:+>G2a:-|0|sw
G2b:->XV|50|sw
M1:31>XX|50|band
XX>XV|6|band
M1:30>XFC|6|rt
XFC>S53:30|4|rt
S53:50>M1:50|2,5|sw/ge|XF A/5/8
S53:15>F8:15|4|sw
G2a:+>Q1|50|sw||o
Q1>M1:30|0|sw||o`],
['laad','Laden (dynamo)','145','B+ laadt via het verdeelpunt en de startmotorkabel. D+ stuurt het laadstroomlampje.',`
G1:B+>XFC|6|rt
G1:D->XX|6|band
G1:D+>K28:85|2,5 → 1|bl|XF A/2/3
K28:85>V17:2|1|bl/ge|||In het losse schema zit de diode aan de andere kant van het lampje, met een draad zwart/blauw/geel.
V17:1>H11|1|bl
H11>F8:15|1|sw
G1:W>K78:3|1|ws/bl|XF B/7/6|o`],
['kop','Koplampen','145','Dimlicht en grootlicht hebben links en rechts elk een eigen zekering. Vallen beide kanten samen uit, kijk dan eerst naar de voeding, Q2 en S2.',`
XFC>Q2:30|4|rt
Q2:56>S2:56|1,5|ws/sw
S53:15>S2:H|1,5|sw
S2:56a>F1|1,5|sw|||In het losse schema is deze draad wit.
S2:56b>F3|1,5|ge
F1>E25:56a|1|ws
F2>E26:56a|1|ws
F3>E25:56b|1|ge
F4>E26:56b|1|ge
F1>H20|1|bl/ws
E25:31>XZ|1,5|br
E26:31>XZ|1,5|br
H20>XZ|1|br
Q2:31>XZ|1|br`],
['stad','Stads- en achterlichten','147','Links loopt via F13, rechts via F14. Contourlicht rechtsvoor (E39) zit op F13.',`
Q2:58>F15:58|1,5|gr
F13>E9|1|gr/sw
F13>E8|1 → 1,5|gr/sw|XF E/1/4, XH 8/8
F13>E38|1|gr/sw|XA 6/1
F13>E39|1|gr/sw → gr/rt|XA 6/5
E8>E37|1|gr/sw||o
F14>E6|1|gr/rt
F14>E7|1 → 1,5|gr/rt|XF E/2/3, XH 8/3
E7>E40|1|gr/rt||o
E9>XZ|1,5|br
E6>XZ|1,5|br
E8>XXr|1|br
E7>XXr|1|br
E37>XXr|1|br||o
E40>XXr|1|br||o
E38>XV|1|br
E39>XV|1|br`],
['knip','Knipper- en alarmlichten','145','Gewoon knipperen loopt via F8, alarmlichten via F19. Werkt maar één van de twee, vergelijk dan die zekeringen. Kijk ook naar de knipperautomaat K6. Die zit achter de zekeringplaat: draai de vier buitenste schroeven los en neem de plaat naar voren. Bij een bus met trekhaak heeft K6 meer draden, zie Aanhanger.',`
F8>S5:15|1|sw/bl
F19>S5:30|1,5|rt/gn/sw
S5:49>K6:49|1,5|sw/bl/li
S5:49a>K6:49a|1,5|sw/gn/ws
K6:49a>S2:54|1,5|sw/gn/ws
S2:R>S5:R|0|sw/gn
S2:L>S5:L|0|sw/ws
S5:R>H3|1|sw/gn
H3>H2|1|sw/gn
S5:R>H4|1 → 1,5|sw/gn|XF D/8/5, XH 8/5
S5:L>H21|1|sw/ws
H21>H5|1|sw/ws
S5:L>H22|1 → 1,5|sw/ws|XF D/7/6, XH 8/1
K6:C2>H1|1|bl/gr
H1>XZ|1|br
K6:31>XZ|1|br
S5:31>XZ|1|br
H2>XZ|1|br
H3>XZ|1|br
H5>XZ|1|br
H21>XZ|1|br
H4>XYr|1|br
H22>XYr|1|br`],
['rem','Remlichten','145','Beide remlichten hangen aan één draad achter schakelaar B20. Doen ze het allebei niet: F5, dan B20.',`
F5>B20|1,5|sw/ge/rt
B20>H18|1,5|sw/rt|XF B/4/1, XH 8/6
H18>H19|1|sw/rt
H18>XYr|1|br
H19>XYr|1|br`],
['achter','Achteruitrijlicht','147','Zelfde zekering als het remlicht: F5.',`
F5>S19|1|sw/ge/rt|XF D/6/7
S19>E1|1|ws/rt|XH 2/2||Het losse schema noemt stekker XH hier niet.
E1>E36|1|ws/rt
E1>XXr|1|br
E36>XXr|1|br`],
['mist','Mistlampen en mistachterlicht','145, 147','Bij een bus zonder mistlampen zit er een brug tussen F20 en F21.',`
Q2:56>F21|1|ws/sw
F21>Q2:NSE|1,5|gr/ge/gn
Q2:NS>E33|1|gr/gn|XF D/5/8, XH 2/1||Het losse schema noemt stekker XH hier niet.
E33>XXr|1|br
Q2:N>E4|1,5|ge/ws||o
Q2:N>E5|1,5|ge/ws||o
E4>XX|1,5|br||o
E5>XX|1,5|br||o`],
['clax','Claxon','145','De knop op de combischakelaar schakelt de plus.',`
F6>S2|1|sw/ge
S2>H17|1|sw/ge
H17>XY|1|br`],
['wis','Ruitenwissers en sproeier','145','Relais K20 regelt de interval. De tussen haakjes gezette nummers zijn stekkerpennen.',`
F9>K20:15|1|sw/li
F9>M7:53a|1|sw/li
F9>S2:1/4|1|sw/li
K20:S>M7:53|1|sw/gr
K20:31b>S2:1/3|1|sw/gn/rs
K20:J>S2:1/7|1|sw/ge/ws
K20:86>S2:1/6|1|br/ge/sw
S2:1/6>M6:2|1|br/ge/sw
S2:1/2>M7:53b|1|sw/gn/rt
S2:1/1>M7:31b|1|br/sw
M6:1>XZ|1|br
M7:31>XZ|1|br
K20:31>XZ|1|br`],
['kach','Kachelventilator','145','De ventilator krijgt vaste plus van F10. De schakelaar S41 zit in de massakant.',`
F10>M4:2|1,5|li
M4:1>S41:3|1,5|br/bl
M4:4>S41:6|1|br/ws
S41:1>XZ|1,5|br
S41:4>XZ|1|br
S41:7>XZ|1|br
R1>S41:8|1|gr/ge
E35:3>XZ|1|br
E34>XZ|1|br`],
['inst','Instrumenten en meters','147','Alle meters krijgen plus van F11. Vallen ze samen uit: F11 of massa XZ. Eén meter weg: kijk naar die gever. Beide schema\'s voeden klem 30 van de tachograaf via F18, de zekeringsticker noemt daarvoor F17.',`
F11>H41:4|1|sw/bl/gn
H41:3>B11|1|bl/gn|XF A/8/5
H41:7>B1|1|bl/li|XF A/7/6
H41:8>B3|1|bl/sw|XF B/3/2
B3>XX|1|br
H41:1>XZ|1|br
F11>P4:15|1|sw/bl/gn
F18>P4:30|1|rt/bl
P4:31>XZ|1|br
H41:2>B8|1|bl/gn/rt|XF B/2/3|o
B8>XX|1|br||o
F11>H42|1|sw/bl/gn||o
F11>H45|1|sw/bl/gn||o
H42>B58|1|bl/ge/gn|XF E/8/5|o
H45>B59|1|bl/ge/sw|XF E/7/6|o
B58>XX|1|br||o
B59>XZ|1|br||o`],
['dash','Dashboardverlichting','145, 147','Loopt van F15 via de lichtschakelaar en dimmer R1. Is alles donker, dan is R1 een logische eerste plek.',`
F15>Q2:30K|1|gr/rt/ws
Q2:K>S5:58|1|gr/ge
Q2:K>R1|1|gr/ge
R1>H41:5|1|gr/gn/rt
R1>P4:58|1|gr/gn/rt
R1>E35:6|1|gr/gn/rt
R1>E34|1|gr/gn/rt
E34>XZ|1|br
E35:3>XZ|1|br`],
['waar','Rem- en handremwaarschuwing','145, 147','Bij XQ komen remvloeistof en remblokslijtage samen op lampje H40.',`
F11>H40|1|sw/bl/gn
H40>XQ|1|ws/rt
XQ>B54|1|ws/ge
XQ>B55|1|ws/ge||o
B54>XV|1|br
XQ>G5|1|br/ws
XQ>G6|1|br/ws
G5>XZ|1|br
G6>XZ|1|br
XQ>G7|1|br/ws|XF B/8/5|o
XQ>G8|1|br/ws|XF B/8/5|o
G7>XX|1|br||o
G8>XX|1|br||o
F11>K28:86|1|sw/bl/gn
K28:87>XQ|1|ws/rt
K28:30>XZ|1|br
F11>H6|1|sw/bl/gn
H6>B5|1|bl/sw/ws
B5>XX|1|br
XQ>V12:1|1|br/ws
V12:2>B57|1|bl/gn/rt|XF B/2/3
B57>XX|1|br`],
['bin','Binnenlicht en stopcontact','147, 149','Het laadruimtelicht kent in het boek twee uitvoeringen. Hier staat de versie met de lampen naast elkaar, bij de andere staan ze in serie. De schakelaar voor het laadruimtelicht (S45) zit links op het dashboard. De aanstekeraansluiting (X1) zit rechtsonder naast het stuur.',`
XFC>F19:30|4|rt
F20>X1|1|rt
X1>XZ|1|br
F20>E27:1|1|rt/ge|XA 6/2
F20>S42|1|rt/ge
S42>E27:2|1|rt/bl|XA 6/6
E27:3>XV|1|br
F20>S45:4|1,5|rt
S45:6>E45|1,5|rt/sw/ws
S45:6>E46|1,5 → 1|rt/sw/ws
E45>XV|1,5|br
E46>XV|1,5|br`],
['radio','Radio','147','Het boek tekent een omvormer (V16) tussen de 24 volt en de radio. Alles hier is een extra optie. Let op: beide schema\'s laten F17 en F18 naar de radio lopen, en F18 ook naar de tachograaf. De zekeringsticker noemt F17 tachograaf en F18 radio.',`
S53:R15>F17|1|rt/gn||o
F17>V16:1|1|rt/sw|XA 6/3|o
F18>V16:2|1|rt/bl|XA 6/4|o
V16:4>XZ|1|br||o
V16>V13:1|0|br||o
V16>V13:2|0|sw||o
V16>V13:3|0|gr||o
V16>V13:4|0|rt||o`],
['mrem','Motorrem','147, 123','Alleen met motorrem. Uitvoering met drie relais (K74, K76 en K77). Die past bij plek 2, 4 en 6 op de zekeringsticker en staat in beide schema\'s.',`
F5>S50|1|sw/ge/rt
S50>S32:4|1|rt/sw|||Het instructieboek noemt aan de kant van S50 rood/wit.
S32:6>K78:1|1|sw/bl
G1:W>K78:3|1|ws/bl|XF B/7/6
B20>K78:5|1|sw/rt
K78:6>XZ|1|br
S50>K74:30|1|rt/sw
S50>K76:87a|1|rt/sw
F19>K77:30|1|rt/gn/sw
G1:D+>K77:86|1|bl
K77:87>K76:30|1|rt/sw/ws
F5>K76:86|1|sw/ge/rt
F5>K74:86|1|sw/ge/rt
K74:85>B57|1|bl/gn/rt|XF B/2/3
B57>XX|1|br
K74:87a>Y31|1|rt/gn/sw|XF D/1/4
Y31>XX|1|br
K76:85>XZ|1|br
K77:85>XZ|1|br
R1>S32:8|1|gr/ge
S32:7>XZ|1|br`],
['aanh','Aanhanger','122, 123','Alleen als er een trekhaak met stekkerdoos op zit. Dan heeft de knipperautomaat K6 aparte uitgangen voor de aanhanger. X5 is de stekkerdoos voor 24 volt, X4 die voor 12 volt.',`
K6:54L>X5:L|1,5|sw/rt/ws|XF D/3/2, XH 6/3|o
K6:54R>X5:R|1,5|sw/gn/rt|XF D/4/1, XH 6/6|o
K6:C2>H9|1|bl/rt||o
H9>XZ|1|br||o
F13>X5:58L|1 → 1,5|gr/sw|XG 6/4|o
F14>X5:58R|1 → 1,5|gr/rt|XH 6/2|o
B20>X5:54|1,5|sw/rt|XG 6/4|o
X5:31>XXr|1,5|br||o
Q2:30>F22|2,5|rt||o
F22>R6|2,5|rt||o
R6>K60:W|2,5|rt||o
G2b:+>K60:12V|2,5|li/rt||o
K60:V12V>F23|2,5|gn||o
F23>F24|1,5|li/gn||o
F5>B19|1|sw/ge/rt||o
B19>K60:54g|1|gn|XF E/6/7|o
B20>K60:54|1|sw/rt||o
F14>K60:58|1|gr/rt||o
F23>K58:30|1,5|li/gr/rt|XF F/2/3|o
F14>K58:86|1|gr/rt||o
K58:87>X4:58R|1,5|gr/rt||o
F24>K59:30|1,5|li/gr/sw|XF F/6/7|o
F13>K59:86|1|gr/sw||o
K59:87>X4:58L|1,5|gr/sw||o
F23>K22:30|1,5|li/rt||o
B20>K22:86|1|sw/rt||o
K22:87>X4:54|1,5|li/rt/sw → sw/rt|XF F/3/2|o
F24>K21:30|1,5|li/gn||o
B19>K21:86|1|gn||o
K21:87>X4:54g|1,5|li/gn → gn|XF F/7/6|o
K6:54L>R7|1,5|sw/rt/ws|XF D/3/2|o
R7>X4:L|1,5|sw/rt/ws||o
K6:54R>R8|1,5|sw/gn/rt|XF D/4/1|o
R8>X4:R|1,5|sw/gn/rt||o
X4:31>XXr|1,5|br||o`],
['extra','Urenteller en voltmeter','145, 147','Extra opties: zitten niet in elke bus.',`
F19>K26:30|2,5|rt||o
G1:D+>K26:86|1|bl||o
K26:85>XZ|1|br||o
K26:87>P7:2|1|rt/bl|XA 2/2|o
P7:1>XZ|1|br|XA 2/1|o
P9:->XZ|1|br||o`]
].map(([id,n,p,t,w])=>({id,n,p,t,w:w.trim().split('\n').map(l=>{const[r,mm,kl,via='',f='',nt='']=l.split('|'),[a,b]=r.split('>'),s=x=>{const i=x.indexOf(':');return i<0?[x,'']:[x.slice(0,i),x.slice(i+1)]};return{a:s(a),b:s(b),mm,kl,via,o:f.includes('o'),nt,k:id+'|'+r+'|'+kl}})}));
