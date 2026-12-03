const calculators=[
{id:'area',name:'Fläche · Rechteck',group:'Grundlagen',desc:'Berechnet die Fläche einer rechteckigen Platte oder Fläche.',fields:[['Breite','mm',1000],['Länge','mm',2000]],calc:v=>({value:fmt(v[0]*v[1]/1e6,3)+' m²',formula:'A = Breite × Länge'})},
{id:'volume',name:'Volumen · Quader',group:'Grundlagen',desc:'Volumen von Kantholz, Plattenpaketen oder Werkstücken.',fields:[['Breite','mm',100],['Höhe','mm',50],['Länge','mm',2000]],calc:v=>({value:fmt(v.reduce((a,b)=>a*b,1)/1e9,5)+' m³',formula:'V = Breite × Höhe × Länge'})},
{id:'pyth',name:'Pythagoras',group:'Geometrie',desc:'Berechnet die Diagonale oder eine fehlende Kathete.',fields:[['Kathete a','mm',600],['Kathete b','mm',800]],calc:v=>({value:fmt(Math.hypot(...v),2)+' mm',formula:'c = √(a² + b²)'})},
{id:'circle',name:'Kreis · Fläche & Umfang',group:'Geometrie',desc:'Für runde Werkstücke, Ausschnitte und Tischplatten.',fields:[['Durchmesser','mm',600]],calc:v=>({value:fmt(Math.PI*(v[0]/2)**2/1e6,4)+' m² · Umfang '+fmt(Math.PI*v[0],1)+' mm',formula:'A = π × r² | U = π × d'})},
{id:'triangle',name:'Dreieck · Fläche',group:'Geometrie',desc:'Fläche aus Grundseite und Höhe.',fields:[['Grundseite','mm',800],['Höhe','mm',450]],calc:v=>({value:fmt(v[0]*v[1]/2/1e6,4)+' m²',formula:'A = (g × h) ÷ 2'})},
{id:'waste',name:'Verschnitt berechnen',group:'Material',desc:'Plane Materialbedarf inklusive prozentualem Verschnitt.',fields:[['Nettofläche','m²',4],['Verschnitt','%',15]],calc:v=>({value:fmt(v[0]*(1+v[1]/100),3)+' m² bestellen',formula:'Brutto = Netto × (1 + Verschnitt ÷ 100)'})},
{id:'weight',name:'Holzgewicht schätzen',group:'Material',desc:'Schätzt das Gewicht anhand Volumen und Rohdichte. Dichtewerte sind Näherungen.',fields:[['Länge','mm',2000],['Breite','mm',100],['Stärke','mm',30],['Rohdichte','kg/m³',650]],calc:v=>({value:fmt(v[0]*v[1]*v[2]/1e9*v[3],2)+' kg',formula:'Masse = Volumen (m³) × Rohdichte (kg/m³)'})},
{id:'board',name:'Plattenbedarf',group:'Material',desc:'Berechnet die Fläche einer Platte und wie viele Platten rechnerisch nötig sind.',fields:[['Plattenbreite','mm',2070],['Plattenlänge','mm',2800],['Bedarf gesamt','m²',12]],calc:v=>({value:fmt(v[0]*v[1]/1e6,3)+' m² je Platte · '+Math.ceil(v[2]/(v[0]*v[1]/1e6))+' Platten',formula:'Anzahl = aufrunden(Bedarf ÷ Plattenfläche)'})},
{id:'stair',name:'Treppen · Steigung',group:'Bau & Möbel',desc:'Erste überschlägige Berechnung gleichmäßiger Treppenstufen.',fields:[['Geschosshöhe','mm',2800],['Anzahl Steigungen', 'Stufen',16]],calc:v=>({value:fmt(v[0]/v[1],1)+' mm je Steigung',formula:'Steigungshöhe = Geschosshöhe ÷ Anzahl Steigungen'})},
{id:'angle',name:'Dachneigung · Winkel',group:'Geometrie',desc:'Winkel aus Höhe und waagerechter Länge berechnen.',fields:[['Höhe','mm',1200],['Waagerechte Länge','mm',3000]],calc:v=>({value:fmt(Math.atan2(v[0],v[1])*180/Math.PI,2)+'°',formula:'α = arctan(Höhe ÷ Länge)'})},
{id:'percent',name:'Prozent & Rabatt',group:'Grundlagen',desc:'Berechnet einen prozentualen Zuschlag oder Abzug.',fields:[['Grundwert','€',250],['Prozent','%',19]],calc:v=>({value:fmt(v[0]*v[1]/100,2)+' € · Gesamt '+fmt(v[0]*(1+v[1]/100),2)+' €',formula:'Prozentwert = Grundwert × Prozentsatz ÷ 100'})},
{id:'scale',name:'Maßstab umrechnen',group:'Grundlagen',desc:'Rechnet Zeichnungsmaß in Realmaß um, z. B. 1:10.',fields:[['Zeichnungsmaß','mm',75],['Maßstabsfaktor',':1',10]],calc:v=>({value:fmt(v[0]*v[1],1)+' mm in Wirklichkeit',formula:'Realmaß = Zeichnungsmaß × Maßstabsfaktor'})},
{id:'moisture',name:'Holzfeuchte',group:'Material',desc:'Berechnet Holzfeuchte aus Nass- und Darrgewicht.',fields:[['Nassgewicht','g',1200],['Darrgewicht','g',1000]],calc:v=>({value:fmt((v[0]-v[1])/v[1]*100,2)+' %',formula:'u = (Nassgewicht − Darrgewicht) ÷ Darrgewicht × 100'})},
{id:'boardvolume',name:'Plattenvolumen',group:'Material',desc:'Volumen einer Platte in Kubikmetern.',fields:[['Länge','mm',2500],['Breite','mm',1250],['Stärke','mm',19]],calc:v=>({value:fmt(v[0]*v[1]*v[2]/1e9,5)+' m³',formula:'V = Länge × Breite × Stärke'})},
{id:'time',name:'Arbeitszeit & Stundenlohn',group:'Betrieb',desc:'Berechnet Arbeitskosten aus Zeit und Stundensatz.',fields:[['Zeit','Stunden',3.5],['Stundensatz','€/h',55]],calc:v=>({value:fmt(v[0]*v[1],2)+' € netto',formula:'Kosten = Stunden × Stundensatz'})}
];
const formulas=[
['Grundlagen','Fläche Rechteck','A = a × b','Länge mal Breite. Einheiten vor dem Rechnen angleichen.'],
['Grundlagen','Volumen Quader','V = a × b × c','Drei Seitenlängen multiplizieren.'],
['Grundlagen','Prozentwert','W = G × p ÷ 100','Zum Beispiel Zuschlag, Rabatt oder Aufmaß.'],
['Grundlagen','Dreisatz','x = (b × c) ÷ a','Bei proportionalen Verhältnissen.'],
['Geometrie','Pythagoras','c² = a² + b²','Für rechtwinklige Dreiecke und Diagonalen.'],
['Geometrie','Kreisfläche','A = π × r²','r ist der Radius, π ≈ 3,14159.'],
['Geometrie','Kreisumfang','U = π × d','d ist der Durchmesser.'],
['Geometrie','Dreiecksfläche','A = (g × h) ÷ 2','Grundseite mal Höhe, geteilt durch zwei.'],
['Geometrie','Winkel aus Steigung','α = arctan(h ÷ l)','Ergebnis im Gradmaß.'],
['Material','Verschnitt','B = N × (1 + p ÷ 100)','Netto-Materialbedarf mit Verschnittzuschlag.'],
['Material','Holzgewicht','m = V × ρ','ρ ist die Rohdichte in kg/m³. Holzart und Feuchte beachten.'],
['Material','Holzfeuchte','u = (m₁ − m₀) ÷ m₀ × 100','m₁ Nassmasse, m₀ Darrmasse.'],
['Material','Plattenvolumen','V = L × B × s','Alle Maße in derselben Einheit einsetzen.'],
['Bau & Möbel','Treppensteigung','h = H ÷ n','Geschosshöhe durch Anzahl der Steigungen. Treppenplanung normgerecht prüfen.'],
['Bau & Möbel','Schrank-Innenmaß','Innen = Außen − 2 × Stärke','Bei zwei gleich starken Seiten; Rückwand und Konstruktion zusätzlich berücksichtigen.'],
['Bau & Möbel','Türfuge','Fuge = Öffnungsmaß − Türmaß','Fugen nach Beschlag und Konstruktion festlegen.'],
['Betrieb','Arbeitskosten','K = t × Stundensatz','Zeit in Stunden mal Verrechnungssatz.'],
['Betrieb','Maßstab 1:n','Realmaß = Planmaß × n','Zum Beispiel 1:10 bedeutet 1 mm im Plan = 10 mm real.']
];
const groups=['Alle','Grundlagen','Geometrie','Material','Bau & Möbel','Betrieb'];
let activeCalc=0,activeFilter='Alle',searchTerm='';
const fmt=(n,d=2)=>Number.isFinite(n)?n.toLocaleString('de-DE',{minimumFractionDigits:0,maximumFractionDigits:d}):'–';
const nav=document.getElementById('calcNav'),panel=document.getElementById('calcPanel');
function renderCalc(){nav.innerHTML=calculators.map((c,i)=>'<button class="calc-tab '+(i===activeCalc?'active':'')+'" data-i="'+i+'">'+c.name+'</button>').join('');nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeCalc=+b.dataset.i;renderCalc()});const c=calculators[activeCalc];panel.innerHTML='<h3>'+c.name+'</h3><p class="desc">'+c.desc+'</p><div class="field-grid">'+c.fields.map((f,i)=>'<div class="field"><label for="v'+i+'">'+f[0]+' ('+f[1]+')</label><input id="v'+i+'" type="number" step="any" value="'+f[2]+'"></div>').join('')+'</div><div class="result"><span>Dein Ergebnis</span><strong id="calcResult">–</strong></div><div class="formula-line" id="calcFormula"></div>';const run=()=>{const vals=c.fields.map((_,i)=>Number(document.getElementById('v'+i).value));const out=vals.every(Number.isFinite)&&vals.every(v=>v>=0)?c.calc(vals):{value:'Werte prüfen',formula:'Bitte gültige, nicht negative Zahlen eingeben.'};document.getElementById('calcResult').textContent=out.value;document.getElementById('calcFormula').textContent=out.formula};panel.querySelectorAll('input').forEach(x=>x.addEventListener('input',run));run()}
function renderFormulas(){document.getElementById('formulaFilters').innerHTML=groups.map(g=>'<button class="filter '+(activeFilter===g?'active':'')+'" data-g="'+g+'">'+g+'</button>').join('');document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{activeFilter=b.dataset.g;renderFormulas()});const list=formulas.filter(f=>(activeFilter==='Alle'||f[0]===activeFilter)&&f.join(' ').toLowerCase().includes(searchTerm));document.getElementById('formulaGrid').innerHTML=list.length?list.map(f=>'<article class="formula-card"><span class="tag">'+f[0].toUpperCase()+'</span><h3>'+f[1]+'</h3><p>'+f[3]+'</p><div class="formula">'+f[2]+'</div></article>').join(''):'<div class="empty">Keine passenden Formeln gefunden. Versuche einen anderen Suchbegriff.</div>'}
document.getElementById('globalSearch').addEventListener('input',e=>{searchTerm=e.target.value.toLowerCase().trim();activeFilter='Alle';renderFormulas();if(searchTerm)document.getElementById('formeln').scrollIntoView({behavior:'smooth',block:'start'})});
document.getElementById('menuBtn').onclick=()=>document.querySelector('.topbar nav').classList.toggle('open');
document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar nav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();renderCalc();renderFormulas();
