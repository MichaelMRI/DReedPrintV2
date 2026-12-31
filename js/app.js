const h = htm.bind(React.createElement), { useState, useEffect } = React;
const W = "https://static.wixstatic.com/media/", MAIL = "richtermichael1985@icloud.com";
const IMG = {
 logo:["logo.png","1fb255_502f7bd6ea9646f4b84c405a0989b17b~mv2.png"],
 hero:["hero.png","1fb255_49b3132504cb40c895ff497f91634fd2~mv2.png"],
 praezision:["praezision.webp","1fb255_8042b1189a6d4dcb8c586b042c16e277~mv2.webp"],
 leistung:["leistungen.webp","1fb255_3d2b64aefba149c7a87cb6c917d0855e~mv2.webp"],
 nest:["targetnest-1.jpg","1fb255_739c158e789a4e62af641e4fd2640b66~mv2.jpg"],
 nest2:["targetnest-2.jpg","1fb255_a62fe65d44a74332bbcc655cda24b56a~mv2.jpg"],
 backe:["schaftbacke.jpg","1fb255_cb8b591977a04e9b9fb608e5427052ae~mv2.jpg"],
 verein:["sv-frickenhausen.jpg","989f98_0a996686539344ab8f406d6a4c7cb404~mv2.jpg"],
 guck:["matthias-guck.jpg","989f98_5b95037a101d4a56a5c32b97ebf37321~mv2.jpg"],
 gau:["gau-rhoen-grabfeld.jpg","989f98_5b358a737fbf4c269f3d798b073fee17~mv2.jpg"],
 ich:["michael.jpg","c837a6_bb5b3c8a1cd442e1b35892348cae6a69~mv2.jpg"],
 kontakt:["kontakt.webp","1fb255_17b140776a2e426198ff8cb74069c832~mv2.webp"]};
// Lokales Bild aus images/, sonst Original von Wix
const Img = ({n, alt="", c}) => h`<img className=${c} alt=${alt} src=${"images/"+IMG[n][0]}
 onError=${e=>{e.target.onerror=null; if(!e.target.src.startsWith(W)) e.target.src=W+IMG[n][1]}}/>`;
const Btn = ({to, children, alt}) => h`<a className=${"btn"+(alt?" alt":"")} href=${"#/"+to}>${children}</a>`;

const Start = () => h`<${React.Fragment}>
 <section className="hero"><${Img} n="hero" c="banner"/><div className="wrap">
  <h1>Ob Schießstand oder Alltag: maßgefertigte Präzision für JEDERMANN.</h1>
  <p>Deine Anlaufstelle in Sachen 3D-Druck</p>
  <${Btn} to="kontakt">Kontakt aufnehmen<//> <${Btn} to="produkte" alt>Produkte<//></div></section>
 <ul className="facts">${["Individuelle Ergonomie","Ultraleichte & stabile Bauteile","Ersatzteile nach Muster oder Skizze","Schnelle Fertigung ab Stückzahl 1"].map(t=>h`<li key=${t}>${t}</li>`)}</ul>
 <section className="wrap split"><${Img} n="praezision"/><div><h2>Maßgefertigte Präzision für Sport und Alltag.</h2>
  <p>Individuelle CAD-Konstruktion und 3D-Druck: von der ergonomischen Passform für Luftgewehr und Luftpistole (Anschütz, Feinwerkbau, Walther, Steyr u. a.) bis zum passenden Teil für Haushalt und Hobby.</p>
  <${Btn} to="wer-bin-ich">Mehr erfahren<//></div></section>
 <section className="band"><div className="wrap split"><${Img} n="leistung"/><div className="grid2">${[
  ["CAD-Konstruktion & Beratung","Von der ersten Skizze bis zum fertigen Bauteil: Wir konstruieren Sonderlösungen nach Kundenwunsch und unterstützen Sie bei der Umsetzung."],
  ["Ersatzteile nach Maß","Ein Teil ist gebrochen oder nicht mehr lieferbar? Wir rekonstruieren defekte Kunststoffteile anhand des Originals und drucken kurzfristig Ersatz."],
  ["Bezahlbare Maßarbeit","Individuelle Schaftteile müssen kein Vermögen kosten. Durch effizienten 3D-Druck erhalten Sie Ergonomie zu fairen Preisen."],
  ["Gespeicherte 3D-Daten","Ihre fertige CAD-Konstruktion bleibt bei uns archiviert. Benötigen Sie später ein zweites Teil oder eine Anpassung, drucken wir einfach nach."]
 ].map(([a,b])=>h`<div key=${a}><h3>${a}</h3><p>${b}</p></div>`)}</div></div></section>
 <section className="wrap"><div className="grid2">${[["nest","TargetNest","Perfekt für das DISAG Lichtziel zur Aufnahme in den Kugelfang"],["backe","Schaftbacke","Schaftbacke nach Vorgabe des Schützen, mit scharfer Kante. Liegt jetzt sehr gut an der Backe an."]].map(([n,a,b])=>h`<figure key=${n}><${Img} n=${n} alt=${a}/><figcaption><h3>${a}</h3><p>${b}</p></figcaption></figure>`)}</div>
  <p className="center"><${Btn} to="produkte">Eigene Produkte<//></p></section>
 <section className="band"><div className="wrap"><h2>Referenzen</h2><div className="grid3">${[
  ["verein","Schützenverein Frickenhausen","Matthias Guck, B-Trainer","Die Halterung für unsere DISAG Lichtaufnahme sitzt absolut spielfrei und stabil. Im Trainings- und Wettkampfbetrieb wackelt nichts – eine saubere, praxisgerechte Lösung für unseren Stand."],
  ["guck","Matthias Guck","Waffensachkunde & Sportschützenausbildung","Die Standard-Schaftbacke hat mir nicht richtig gepasst. Nach Maß konstruiert und in einem angenehmen Material gedruckt, liegt der Kopf jetzt deutlich ruhiger und reproduzierbarer."],
  ["gau","Schützengau Rhön Grabfeld","","Unser Gau-Standarten-Ständer steht absolut sicher und gibt der Standarte einen würdigen, stabilen Halt. Sauber verarbeitet, durchdacht konstruiert und sowohl im Vereinsheim als auch bei Veranstaltungen zuverlässig im Einsatz."]
 ].map(([n,a,b,q])=>h`<blockquote key=${n}><p>„${q}“</p><footer><${Img} n=${n} c="avatar"/><span><b>${a}</b><br/>${b}</span></footer></blockquote>`)}</div></div></section><//>`;

const Ich = () => h`<section className="wrap split top"><div><h1>Wer bin ich?</h1><h3>Michael Richter</h3>${[
 "Ihr habt eine Idee, sucht eine individuelle Lösung oder benötigt eine Sonderanfertigung? Dann seid ihr hier genau richtig!",
 "Durch meine berufliche Erfahrung im Sondermaschinenbau bringe ich umfangreiches Know-how in den Bereichen Konstruktion, Entwicklung und Umsetzung individueller technischer Lösungen mit.",
 "Als leidenschaftlicher Sportschütze konnte ich bereits für meine Schützenkollegen und natürlich auch für mich die eine oder andere praktische Sonderlösung entwickeln, die den Alltag erleichtert hat.",
 "Meine Interessen und Möglichkeiten beschränken sich dabei natürlich nicht nur auf den Schießsport. Auch für Projekte aus anderen Bereichen bin ich offen und setze gerne unterschiedlichste Ideen um.",
 "Von praktischen Alltagshelfern über technische Problemlösungen bis hin zu ausgefallenen Ideen. Ich freue mich auf eure Ideen, Wünsche und Anfragen!"
].map((t,i)=>h`<p key=${i}>${t}</p>`)}</div><${Img} n="ich" alt="Michael Richter"/></section>`;

const Produkte = () => h`<section className="wrap"><h1>Eigene Produkte</h1><div className="split top"><div className="grid2"><${Img} n="nest" alt="TargetNest"/><${Img} n="nest2" alt="TargetNest, zweite Ansicht"/></div>
 <div><h2>TargetNest</h2><p>Strammer Sitz, dadurch guter Halt im DISAG Kugelfang</p><ul><li>Für Lichtgewehr-Ziel geeignet</li><li>Für Lichtpistolen-Ziel geeignet (ohne Beleuchtung)</li><li>Material: weißes PETG</li></ul><${Btn} to="kontakt">Angebot anfordern<//></div></div></section>`;

function Kontakt(){
 const [s,set]=useState("");
 async function send(e){e.preventDefault(); const f=e.target;
  if(f.website.value) return;
  if(EMAILJS.publicKey.startsWith("DEIN")) return set("Das Formular ist noch nicht eingerichtet. Bitte schreiben Sie an "+MAIL+".");
  set("Wird gesendet …");
  try{await emailjs.sendForm(EMAILJS.serviceId,EMAILJS.templateId,f,{publicKey:EMAILJS.publicKey}); f.reset(); set("Nachricht gesendet. Vielen Dank!")}
  catch{set("Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie an "+MAIL+".")}}
 const F=(n,l,t="text",r)=>h`<label>${l}${r?" *":""}<input name=${n} type=${t} required=${r}/></label>`;
 return h`<section className="wrap split top"><div><h1>Kontakt aufnehmen</h1><p>Es ist Zeit, etwas zu schaffen.</p><${Img} n="kontakt"/></div>
 <form onSubmit=${send}><div className="grid2">${F("vorname","Vorname","text",true)}${F("nachname","Nachname","text",true)}${F("email","E-Mail-Adresse","email",true)}${F("telefon","Telefon","tel")}</div>
 ${F("beruf","Berufsbezeichnung")}${F("betreff","Betreff")}<label>Nachricht *<textarea name="nachricht" rows="6" required></textarea></label>
 <input name="website" className="hp" tabIndex="-1" autoComplete="off"/>
 <label className="check"><input type="checkbox" required/><span>Ich habe die <a href="#/datenschutz">Datenschutzerklärung</a> gelesen. *</span></label>
 <button className="btn">Absenden</button><p role="status">${s}</p></form></section>`}

function Text({file,title,children}){
 const [t,set]=useState("");
 useEffect(()=>{set("");fetch("texte/"+file+".txt").then(r=>r.text()).then(set)},[file]);
 return h`<article className="wrap legal"><h1>${title}</h1>${t.startsWith("PLATZHALTER")
  ? h`<p>Der Text wird noch eingefügt.</p>`
  : t.split(/\n\s*\n/).map((p,i)=>/^(§|##)/.test(p)&&p.length<90?h`<h2 key=${i}>${p.replace("## ","")}</h2>`:h`<p key=${i}>${p}</p>`)}${children}</article>`}

const Impressum = () => h`<article className="wrap legal"><h1>Impressum</h1><p>Angaben gemäß § 5 DDG</p><p>DreeD Print CAD & 3D-Druckservice\nInhaber: Michael Richter\nMilzgasse 2\n97633 Saal an der Saale</p>
 <h2>Kontakt</h2><p>Telefon: +49 (0) 173 4450006\nE-Mail: ${MAIL}</p><h2>Umsatzsteuer</h2><p>Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen.</p>
 <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>Michael Richter, Anschrift wie oben</p><h2>Verbraucherstreitbeilegung</h2><p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p></article>`;
const Daten = () => h`<article className="wrap legal"><h1>Datenschutzerklärung</h1><p><b>Entwurf, vor Veröffentlichung prüfen lassen.</b></p>
 <p>Verantwortlich: Michael Richter, Milzgasse 2, 97633 Saal an der Saale, ${MAIL}</p>
 <h2>Hosting und Skripte</h2><p>Die Seite wird über GitHub Pages bereitgestellt. Skripte werden von cdnjs (Cloudflare) und jsDelivr geladen, Bilder gegebenenfalls von Wix. Dabei wird Ihre IP-Adresse übertragen.</p>
 <h2>Kontaktformular</h2><p>Ihre Angaben werden über den Dienst EmailJS per E-Mail an uns übermittelt und nur zur Bearbeitung der Anfrage verwendet (Art. 6 Abs. 1 lit. b und f DSGVO).</p>
 <h2>Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit sowie auf Beschwerde bei einer Aufsichtsbehörde.</p></article>`;

const NAV=[["","Start"],["wer-bin-ich","Wer bin ich?"],["produkte","Produkte"],["kontakt","Kontakt"]];
function App(){
 const get=()=>location.hash.replace(/^#\/?/,"");
 const [r,set]=useState(get),[open,setOpen]=useState(false);
 useEffect(()=>{const f=()=>{set(get());setOpen(false);scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
 const page = {"":h`<${Start}/>`,"wer-bin-ich":h`<${Ich}/>`,produkte:h`<${Produkte}/>`,kontakt:h`<${Kontakt}/>`,impressum:h`<${Impressum}/>`,datenschutz:h`<${Daten}/>`,
  widerrufsbelehrung:h`<${Text} file="widerruf" title="Widerrufsbelehrung"><p><a href="https://1123125f-2cf4-4ca5-bba4-05f7f7fc4864.filesusr.com/ugd/989f98_c95f8e89f9794b6eab53744d39f5b201.pdf">Widerrufsformular (PDF)</a></p><//>`,
  agbs:h`<${Text} file="agb" title="Allgemeine Geschäftsbedingungen"/>`}[r] || h`<${Start}/>`;
 return h`<${React.Fragment}><header><a href="#/"><${Img} n="logo" alt="DreeD Print" c="logo"/></a>
  <button className="menu" aria-expanded=${open} onClick=${()=>setOpen(!open)}>Menü</button>
  <nav className=${open?"open":""}>${NAV.map(([u,l])=>h`<a key=${l} href=${"#/"+u} aria-current=${r===u?"page":undefined}>${l}</a>`)}<${Btn} to="kontakt">Angebot anfordern<//></nav></header>
 <main>${page}</main>
 <footer className="site"><div className="wrap grid3"><div><h3>Kontakt</h3><p>Milzgasse 2<br/>97633 Saal an der Saale</p></div>
  <div><p><a href=${"mailto:"+MAIL}>${MAIL}</a><br/><a href="tel:+491734450006">+49 (0) 173 445 000 6</a></p><${Btn} to="kontakt">Angebot anfordern<//></div>
  <div className="links">${[["impressum","Impressum"],["datenschutz","Datenschutz"],["widerrufsbelehrung","Widerrufsbelehrung"],["agbs","AGB"]].map(([u,l])=>h`<a key=${u} href=${"#/"+u}>${l}</a>`)}</div></div>
  <p className="wrap small">© ${new Date().getFullYear()} DreeD Print. Hintergrundbilder dieser Website wurden teilweise mit KI erstellt.</p></footer><//>`}
ReactDOM.createRoot(document.getElementById("root")).render(h`<${App}/>`);

