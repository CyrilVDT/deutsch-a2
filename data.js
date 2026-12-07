// Společná data pro konspekt i hru (Deutsch A2, Deutsch/Tschechisch)

// [člen, slovo, česky, téma]
const NOUNS = [
  // Dům
  ["die","Treppe","schodiště","Dům"],["der","Boden","podlaha","Dům"],["die","Decke","strop","Dům"],
  ["das","Dach","střecha","Dům"],["das","Bad","koupelna","Dům"],["das","Wohnzimmer","obývák","Dům"],
  ["das","Schlafzimmer","ložnice","Dům"],["das","Kinderzimmer","dětský pokoj","Dům"],["das","Gebäude","budova","Dům"],
  ["die","Wohnung","byt","Dům"],["der","Flur","chodba","Dům"],["der","Schrank","skříň","Dům"],
  ["der","Stock","patro","Dům"],["der","Schlüssel","klíč","Dům"],["die","Tür","dveře","Dům"],
  ["das","Licht","světlo","Dům"],["der","Eingang","vchod","Dům"],["die","Spülmaschine","myčka nádobí","Dům"],
  ["das","Fenster","okno","Dům"],["das","Haus","dům","Dům"],["das","Wochenendhaus","chata","Dům"],
  // Město
  ["der","Hafen","přístav","Město"],["der","Flughafen","letiště","Město"],["die","Flugkarte","letenka","Město"],
  ["der","Weg","cesta","Město"],["die","Straße","ulice","Město"],["die","Autobahn","dálnice","Město"],
  ["die","Haltestelle","zastávka","Město"],["die","Kunsthalle","galerie","Město"],["die","Eishalle","zimní stadion","Město"],
  ["der","Supermarkt","supermarket","Město"],["der","Wald","les","Město"],["die","Brücke","most","Město"],
  ["das","Theater","divadlo","Město"],["die","Post","pošta","Město"],["die","Schule","škola","Město"],
  ["das","Krankenhaus","nemocnice","Město"],["die","Botschaft","velvyslanectví","Město"],["das","Café","kavárna","Město"],
  ["der","Staat","stát","Město"],["die","Arbeit","práce","Město"],
  // Doprava
  ["der","Zug","vlak","Doprava"],["der","Bus","autobus","Doprava"],["das","Auto","auto","Doprava"],
  ["der","Wagen","vůz, auto","Doprava"],["das","Schiff","loď","Doprava"],["die","Straßenbahn","tramvaj","Doprava"],
  ["der","Rollstuhl","vozík","Doprava"],
  // Jídlo
  ["die","Suppe","polévka","Jídlo"],["der","Käse","sýr","Jídlo"],["die","Butter","máslo","Jídlo"],
  ["das","Brot","chléb","Jídlo"],["die","Semmel","houska","Jídlo"],["die","Speise","pokrm","Jídlo"],
  ["die","Vorspeise","předkrm","Jídlo"],["das","Eis","zmrzlina","Jídlo"],["das","Frühstück","snídaně","Jídlo"],
  ["das","Mittagessen","oběd","Jídlo"],["der","Kaffee","káva","Jídlo"],["das","Bier","pivo","Jídlo"],
  ["die","Tasse","hrnek","Jídlo"],
  ["das","Schweinefleisch","vepřové maso","Jídlo"],["das","Rindfleisch","hovězí maso","Jídlo"],
  ["das","Kalbfleisch","telecí maso","Jídlo"],["der","Fisch","ryba","Jídlo"],["das","Hähnchen","kuře","Jídlo"],
  ["das","Huhn","slepice","Jídlo"],["die","Ente","kachna","Jídlo"],["die","Gans","husa","Jídlo"],
  ["der","Reis","rýže","Jídlo"],["das","Gemüse","zelenina","Jídlo"],["der","Apfel","jablko","Jídlo"],
  ["die","Zitrone","citron","Jídlo"],["die","Birne","hruška","Jídlo"],["die","Pflaume","švestka","Jídlo"],
  ["die","Erdbeere","jahoda","Jídlo"],["die","Blaubeere","borůvka","Jídlo"],["die","Banane","banán","Jídlo"],
  ["die","Mandarine","mandarinka","Jídlo"],["die","Tomate","rajče","Jídlo"],["die","Gurke","okurka","Jídlo"],
  ["der","Blumenkohl","květák","Jídlo"],["der","Salat","salát","Jídlo"],["die","Zwiebel","cibule","Jídlo"],
  // Rodina a čas
  ["die","Tante","teta","Rodina a čas"],["der","Sohn","syn","Rodina a čas"],["der","Bruder","bratr","Rodina a čas"],
  ["die","Schwester","sestra","Rodina a čas"],["die","Stunde","hodina","Rodina a čas"],["die","Woche","týden","Rodina a čas"],
  ["das","Jahr","rok","Rodina a čas"],["der","Frühling","jaro","Rodina a čas"],["der","Sommer","léto","Rodina a čas"],
  ["der","Herbst","podzim","Rodina a čas"],["der","Winter","zima","Rodina a čas"],["die","Freizeit","volný čas","Rodina a čas"],
  ["der","Urlaub","dovolená","Rodina a čas"],
  // Ostatní
  ["der","Kugelschreiber","propiska","Ostatní"],["der","Bleistift","tužka","Ostatní"],["das","Papier","papír","Ostatní"],
  ["der","Brief","dopis","Ostatní"],["das","Geschenk","dárek","Ostatní"],["das","Geheimnis","tajemství","Ostatní"],
  ["die","Pflicht","povinnost","Ostatní"],["die","Kohle","uhlí","Ostatní"],["das","Kraftwerk","elektrárna","Ostatní"],
  ["das","Erdbeben","zemětřesení","Ostatní"],["der","Krieg","válka","Ostatní"],["das","Glas","sklo","Ostatní"],
];

// [německy, česky]
const ADJ = [
  ["lang / kurz","dlouhý / krátký"],["falsch / richtig","špatný / správný"],["laut / leise","hlasitý / tichý"],
  ["faul / fleißig","líný / pilný"],["klein / groß","malý / velký"],["männlich / weiblich","mužský / ženský"],
  ["feindlich / freundlich","nepřátelský / přátelský"],["wolkig / sonnig","zataženo / slunečno"],
  ["warm / kalt","teplý / studený"],["dick / schlank","tlustý / štíhlý"],["reich / arm","bohatý / chudý"],
  ["sauber / schmutzig","čistý / špinavý"],["süß / bitter","sladký / hořký"],["sauer / salzig","kyselý / slaný"],
  ["traurig / lustig","smutný / veselý"],["hell / dunkel","světlý / tmavý"],["geöffnet / geschlossen","otevřeno / zavřeno"],
  ["durstig / hungrig","žíznivý / hladový"],["satt","sytý"],["nah / weit","blízko / daleko"],["tot / lebendig","mrtvý / živý"],
  ["niedrig / hoch","nízký / vysoký"],["tief","hluboký"],["teuer / billig","drahý / levný"],["heiß / kalt","horký / studený"],
  ["leicht / schwer","lehký / těžký"],["nass / trocken","mokrý / suchý"],["langweilig / interessant","nudný / zajímavý"],
  ["hässlich / schön","ošklivý / hezký"],["voll / leer","plný / prázdný"],["stark / schwach","silný / slabý"],
  ["bequem / unbequem","pohodlný / nepohodlný"],["angenehm / unangenehm","příjemný / nepříjemný"],
  ["glücklich / unglücklich","šťastný / nešťastný"],["weich / hart","měkký / tvrdý"],
  ["günstig / ungünstig","výhodný / nevýhodný"],["höflich / unhöflich","zdvořilý / nezdvořilý"],
];

// [německy, česky] – slovíčka a výrazy
const WORDS = [
  ["besetzt","obsazeno"],["immer","pořád, vždy"],["ab und zu","občas"],["windig","větrno"],
  ["Licht machen","rozsvítit"],["die Tür öffnen","otevřít dveře"],["die Tür schließen","zavřít dveře"],
  ["duzen","tykat"],["siezen","vykat"],["ohne euch","bez vás"],["zwischen","mezi"],
  ["unauffällig","nenápadný"],["fest","pevný"],["umsteigen","přestupovat"],["spazieren gehen","jít na procházku"],
  ["dieser","tento"],["jeder","každý"],["manche","někteří, mnozí"],["einige","několik, někteří"],["beide","oba"],
  ["viele","mnoho"],["mehrere","několik, více"],["wenige","málo"],["irgendwer","kdokoliv"],["irgendein","nějaký"],
  ["irgendwas","cokoliv"],["irgendwo","kdekoliv"],["jemand","někdo"],["niemand","nikdo"],["alle","všichni"],
  ["kein","žádný"],["etwas","něco"],["nichts","nic"],["ein paar","několik, pár"],
  ["seit 6 Monaten","už 6 měsíců"],["mit 60 Jahren","v 60 letech"],["vor zwei Jahren","před dvěma lety"],
  ["am Montag","v pondělí"],["am Morgen","ráno"],["um 6 Uhr","v 6 hodin"],["im Juli","v červenci"],
  ["an Weihnachten","o Vánocích"],["nach Hause","domů"],["zur Arbeit","do práce"],
  ["elf","jedenáct"],["zwölf","dvanáct"],["dreizehn","třináct"],["mal","krát"],["durch","děleno"],
  ["drei Komma fünf","tři celá pět"],
];

// Všechna nepravidelná slovesa z výtisku (B–Z): "infinitiv|přítomný čas|préteritum|perfektum|česky"
const VERBS = `
backen|er bäckt|er backte|er hat gebacken|péci
bedürfen|er bedarf|er bedurfte|er hat bedurft|potřebovat
befehlen|er befiehlt|er befahl|er hat befohlen|rozkazovat
beginnen|er beginnt|er begann|er hat begonnen|začít
beißen|er beißt|er biss|er hat gebissen|kousat
bergen|er birgt|er barg|er hat geborgen|skrýt
bersten|er birst|er barst|er ist geborsten|puknout
betrügen|er betrügt|er betrog|er hat betrogen|podvádět
bewegen|er bewegt|er bewog|er hat bewogen|přimět, donutit
biegen|er biegt|er bog|er hat gebogen|ohýbat
bieten|er bietet|er bot|er hat geboten|nabízet
binden|er bindet|er band|er hat gebunden|vázat
bitten|er bittet|er bat|er hat gebeten|prosit
blasen|er bläst|er blies|er hat geblasen|foukat
bleiben|er bleibt|er blieb|er ist geblieben|zůstat
braten|er brät|er briet|er hat gebraten|péci, smažit
brechen|er bricht|er brach|er hat gebrochen|zlomit
brennen|er brennt|er brannte|er hat gebrannt|hořet
bringen|er bringt|er brachte|er hat gebracht|přinést
denken|er denkt|er dachte|er hat gedacht|myslet
dreschen|er drischt|er drosch|er hat gedroschen|mlátit
dringen|er dringt|er drang|er hat gedrungen|naléhat
dürfen|er darf|er durfte|er hat gedurft|smět
empfangen|er empfängt|er empfing|er hat empfangen|přijmout
empfehlen|er empfiehlt|er empfahl|er hat empfohlen|doporučit
empfinden|er empfindet|er empfand|er hat empfunden|pocítit
erklimmen|er erklimmt|er erklomm|er hat erklommen|vyšplhat se
erlöschen|er erlischt|er erlosch|er ist erloschen|uhasnout
erschrecken|er erschrickt|er erschrak|er ist erschrocken|leknout se
erwägen|er erwägt|er erwog|er hat erwogen|uvažovat
essen|er isst|er aß|er hat gegessen|jíst
fahren|er fährt|er fuhr|er ist gefahren|jet
fallen|er fällt|er fiel|er ist gefallen|spadnout
fangen|er fängt|er fing|er hat gefangen|chytat
fechten|er ficht|er focht|er hat gefochten|šermovat
finden|er findet|er fand|er hat gefunden|najít
flechten|er flicht|er flocht|er hat geflochten|plést
fliegen|er fliegt|er flog|er ist geflogen|letět
fliehen|er flieht|er floh|er ist geflohen|prchat
fließen|er fließt|er floss|er ist geflossen|téct
fressen|er frisst|er fraß|er hat gefressen|žrát
frieren|er friert|er fror|er hat gefroren|mrznout
gären|er gärt|er gärte|er hat gegoren|kvasit
gebären|sie gebärt|sie gebar|sie hat geboren|rodit
geben|er gibt|er gab|er hat gegeben|dát
gedeihen|er gedeiht|er gedieh|er ist gediehen|dařit se
gehen|er geht|er ging|er ist gegangen|jít
gelingen|es gelingt|es gelang|es ist gelungen|podařit se
gelten|er gilt|er galt|er hat gegolten|platit
genesen|er genest|er genas|er ist genesen|uzdravit se
genießen|er genießt|er genoss|er hat genossen|vychutnávat
geraten|er gerät|er geriet|er ist geraten|octnout se
geschehen|es geschieht|es geschah|es ist geschehen|stát se (událost)
gewinnen|er gewinnt|er gewann|er hat gewonnen|vyhrát
gießen|er gießt|er goss|er hat gegossen|lít
gleichen|er gleicht|er glich|er hat geglichen|rovnat se
gleiten|er gleitet|er glitt|er ist geglitten|klouzat se
glimmen|er glimmt|er glomm|er hat geglommen|doutnat
graben|er gräbt|er grub|er hat gegraben|kopat
greifen|er greift|er griff|er hat gegriffen|sáhnout, chytit
haben|er hat|er hatte|er hat gehabt|mít
halten|er hält|er hielt|er hat gehalten|držet
hängen|er hängt|er hing|er hat gehangen|viset
hauen|er haut|er haute|er hat gehauen|sekat
heben|er hebt|er hob|er hat gehoben|zdvíhat
heißen|er heißt|er hieß|er hat geheißen|jmenovat se
helfen|er hilft|er half|er hat geholfen|pomoci
kennen|er kennt|er kannte|er hat gekannt|znát
klingen|er klingt|er klang|er hat geklungen|znít
kneifen|er kneift|er kniff|er hat gekniffen|štípat
kommen|er kommt|er kam|er ist gekommen|přijít
können|er kann|er konnte|er hat gekonnt|moci
kriechen|er kriecht|er kroch|er ist gekrochen|lézt
laden|er lädt|er lud|er hat geladen|nakládat
lassen|er lässt|er ließ|er hat gelassen|nechat
laufen|er läuft|er lief|er ist gelaufen|běžet
leiden|er leidet|er litt|er hat gelitten|trpět
leihen|er leiht|er lieh|er hat geliehen|půjčit
lesen|er liest|er las|er hat gelesen|číst
liegen|er liegt|er lag|er hat/ist gelegen|ležet
lügen|er lügt|er log|er hat gelogen|lhát
mahlen|er mahlt|er mahlte|er hat gemahlen|mlít
meiden|er meidet|er mied|er hat gemieden|vyhýbat se
melken|er melkt|er melkte|er hat gemolken|dojit
messen|er misst|er maß|er hat gemessen|měřit
misslingen|es misslingt|es misslang|es ist misslungen|nepodařit se
mögen|er mag|er mochte|er hat gemocht|mít rád
müssen|er muss|er musste|er hat gemusst|muset
nehmen|er nimmt|er nahm|er hat genommen|vzít
nennen|er nennt|er nannte|er hat genannt|jmenovat
pfeifen|er pfeift|er pfiff|er hat gepfiffen|pískat
preisen|er preist|er pries|er hat gepriesen|velebit
quellen|er quillt|er quoll|er ist gequollen|prýštit
raten|er rät|er riet|er hat geraten|radit
reiben|er reibt|er rieb|er hat gerieben|třít
reißen|er reißt|er riss|er hat gerissen|trhat
reiten|er reitet|er ritt|er ist geritten|jezdit (na koni)
rennen|er rennt|er rannte|er ist gerannt|běžet
riechen|er riecht|er roch|er hat gerochen|vonět, čichat
ringen|er ringt|er rang|er hat gerungen|zápasit
rinnen|er rinnt|er rann|er ist geronnen|téct
rufen|er ruft|er rief|er hat gerufen|volat
salzen|er salzt|er salzte|er hat gesalzen|solit
saufen|er säuft|er soff|er hat gesoffen|chlastat
saugen|er saugt|er sog|er hat gesogen|sát
schaffen|er schafft|er schuf|er hat geschaffen|tvořit
scheiden|er scheidet|er schied|er hat geschieden|oddělit, loučit se
scheinen|er scheint|er schien|er hat geschienen|svítit
schieben|er schiebt|er schob|er hat geschoben|sunout
schießen|er schießt|er schoss|er hat geschossen|střílet
schinden|er schindet|er schindete|er hat geschunden|stahovat
schlafen|er schläft|er schlief|er hat geschlafen|spát
schlagen|er schlägt|er schlug|er hat geschlagen|bít
schleichen|er schleicht|er schlich|er ist geschlichen|plížit se
schleifen|er schleift|er schliff|er hat geschliffen|brousit
schließen|er schließt|er schloss|er hat geschlossen|zavřít
schlingen|er schlingt|er schlang|er hat geschlungen|polykat
schmeißen|er schmeißt|er schmiss|er hat geschmissen|házet
schmelzen|er schmilzt|er schmolz|er ist geschmolzen|tát
schneiden|er schneidet|er schnitt|er hat geschnitten|řezat
schreiben|er schreibt|er schrieb|er hat geschrieben|psát
schreien|er schreit|er schrie|er hat geschrien|křičet
schreiten|er schreitet|er schritt|er ist geschritten|kráčet
schweigen|er schweigt|er schwieg|er hat geschwiegen|mlčet
schwellen|er schwillt|er schwoll|er ist geschwollen|bobtnat
schwimmen|er schwimmt|er schwamm|er ist geschwommen|plavat
schwinden|er schwindet|er schwand|er ist geschwunden|mizet
schwingen|er schwingt|er schwang|er hat geschwungen|mávat
schwören|er schwört|er schwor|er hat geschworen|přísahat
sehen|er sieht|er sah|er hat gesehen|vidět
sein|er ist|er war|er ist gewesen|být
senden|er sendet|er sendete|er hat gesendet|posílat
singen|er singt|er sang|er hat gesungen|zpívat
sinken|er sinkt|er sank|er ist gesunken|klesat
sinnen|er sinnt|er sann|er hat gesonnen|přemýšlet
sitzen|er sitzt|er saß|er hat gesessen|sedět
sollen|er soll|er sollte|er hat gesollt|mít (povinnost)
spalten|er spaltet|er spaltete|er hat gespalten|štípat
speien|er speit|er spie|er hat gespien|plivat
spinnen|er spinnt|er spann|er hat gesponnen|příst
sprechen|er spricht|er sprach|er hat gesprochen|mluvit
sprießen|er sprießt|er spross|er ist gesprossen|vyrazit (rostlina)
springen|er springt|er sprang|er ist gesprungen|skákat
stechen|er sticht|er stach|er hat gestochen|píchat
stecken|er steckt|er steckte|er hat gesteckt|vězet
stehen|er steht|er stand|er hat gestanden|stát
stehlen|er stiehlt|er stahl|er hat gestohlen|krást
steigen|er steigt|er stieg|er ist gestiegen|stoupat
sterben|er stirbt|er starb|er ist gestorben|zemřít
stinken|er stinkt|er stank|er hat gestunken|páchnout
stoßen|er stößt|er stieß|er hat gestoßen|strkat
streichen|er streicht|er strich|er hat gestrichen|hladit, natírat
streiten|er streitet|er stritt|er hat gestritten|hádat se
tragen|er trägt|er trug|er hat getragen|nosit
treffen|er trifft|er traf|er hat getroffen|potkat
treiben|er treibt|er trieb|er hat getrieben|hnát
treten|er tritt|er trat|er hat getreten|šlápnout
trinken|er trinkt|er trank|er hat getrunken|pít
trügen|er trügt|er trog|er hat getrogen|klamat
tun|er tut|er tat|er hat getan|dělat
verderben|er verdirbt|er verdarb|er ist verdorben|kazit se
verdrießen|es verdrießt|es verdross|es hat verdrossen|mrzet
vergessen|er vergisst|er vergaß|er hat vergessen|zapomenout
verlieren|er verliert|er verlor|er hat verloren|ztratit, prohrát
verlöschen|er verlischt|er verlosch|er ist verloschen|zhasnout
verzeihen|er verzeiht|er verzieh|er hat verziehen|odpustit
wachsen|er wächst|er wuchs|er ist gewachsen|růst
wägen|er wägt|er wog|er hat gewogen|vážit
waschen|er wäscht|er wusch|er hat gewaschen|prát, mýt
weben|er webt|er webte|er hat gewebt|tkát
weichen|er weicht|er wich|er ist gewichen|ustoupit
weisen|er weist|er wies|er hat gewiesen|ukázat
wenden|er wendet|er wendete|er hat gewendet|obrátit
werben|er wirbt|er warb|er hat geworben|najímat, dělat reklamu
werden|er wird|er wurde|er ist geworden|stát se
werfen|er wirft|er warf|er hat geworfen|hodit
wiegen|er wiegt|er wog|er hat gewogen|vážit
winden|er windet|er wand|er hat gewunden|vinout, kroutit
wissen|er weiß|er wusste|er hat gewusst|vědět
wollen|er will|er wollte|er hat gewollt|chtít
ziehen|er zieht|er zog|er hat gezogen|táhnout
zwingen|er zwingt|er zwang|er hat gezwungen|nutit
`.trim().split('\n').map(l=>l.split('|'));

// Základní slovesa pro A2 (★)
const A2_VERBS = new Set(("beginnen bitten bleiben bringen denken dürfen empfehlen essen fahren fallen finden fliegen geben gehen " +
  "gewinnen haben halten heißen helfen kennen kommen können lassen laufen lesen liegen mögen müssen nehmen nennen rufen " +
  "schlafen schließen schreiben schwimmen sehen sein singen sitzen sollen sprechen stehen stehlen steigen sterben tragen " +
  "treffen trinken tun vergessen verlieren waschen werden wissen wollen ziehen").split(' '));

// Předložky: [předložka, česky, pád]
const PREPS = [
  ["aus","z","Dativ"],["bei","u, při","Dativ"],["gegenüber","naproti","Dativ"],["mit","s","Dativ"],
  ["nach","po, do, podle","Dativ"],["seit","od (časově), už","Dativ"],["von","od, o, z","Dativ"],["zu","k","Dativ"],
  ["bis","do (časově)","Akkusativ"],["durch","skrz","Akkusativ"],["für","pro, za","Akkusativ"],
  ["gegen","proti","Akkusativ"],["ohne","bez","Akkusativ"],["um","okolo, za","Akkusativ"],
  ["an","na, u, k","Dativ + Akkusativ"],["auf","na","Dativ + Akkusativ"],["hinter","za","Dativ + Akkusativ"],
  ["in","v, do","Dativ + Akkusativ"],["neben","vedle","Dativ + Akkusativ"],["über","nad, přes","Dativ + Akkusativ"],
  ["unter","pod, mezi","Dativ + Akkusativ"],["vor","před","Dativ + Akkusativ"],["zwischen","mezi","Dativ + Akkusativ"],
];


// Cvičení na pády: [věta s ___, předložka ('' = bez), člen 'def'/'ind', rod m/f/n, podstatné jméno, vodítko, česky]
// vodítko: '' = předložka má pevný pád · 'wo' = kde? · 'wohin' = kam? · 'obj' = přímý předmět (koho/co?) · 'dat:<sloveso>' = sloveso s 3. pádem
const CASE_ITEMS = [
  ["Ich fahre ___ Zug.","mit","def","m","Zug","","Jedu vlakem."],
  ["Er fährt ___ Auto.","mit","def","n","Auto","","Jede autem."],
  ["Ich spreche ___ Lehrerin.","mit","def","f","Lehrerin","","Mluvím s učitelkou."],
  ["Ich trinke Kaffee ___ Freund.","mit","ind","m","Freund","","Piju kávu s kamarádem."],
  ["Ich wohne ___ Tante.","bei","def","f","Tante","","Bydlím u tety."],
  ["Ich bin ___ Arzt.","bei","def","m","Arzt","","Jsem u lékaře."],
  ["Ich komme ___ Supermarkt.","aus","def","m","Supermarkt","","Jdu ze supermarketu."],
  ["Er kommt ___ Haus.","aus","def","n","Haus","","Vychází z domu."],
  ["Sie kommt ___ Arbeit.","von","def","f","Arbeit","","Jde z práce."],
  ["Das Geschenk ist ___ Bruder.","von","def","m","Bruder","","Dárek je od bratra."],
  ["Wir gehen ___ Arzt.","zu","def","m","Arzt","","Jdeme k lékaři."],
  ["Die Kinder gehen ___ Schule.","zu","def","f","Schule","","Děti jdou do školy."],
  ["___ Frühstück gehe ich spazieren.","nach","def","n","Frühstück","","Po snídani jdu na procházku."],
  ["___ Jahr lerne ich Deutsch.","seit","ind","n","Jahr","","Už rok se učím německy."],
  ["Die Post ist ___ Theater.","gegenüber","def","n","Theater","","Pošta je naproti divadlu."],
  ["Das Geschenk ist ___ Schwester.","für","def","f","Schwester","","Dárek je pro sestru."],
  ["Das ist ___ Sohn.","für","def","m","Sohn","","To je pro syna."],
  ["Ich kaufe Eis ___ Kind.","für","ind","n","Kind","","Kupuji zmrzlinu pro dítě."],
  ["Wir gehen ___ Wald.","durch","def","m","Wald","","Jdeme lesem."],
  ["Ich gehe nicht ___ Schlüssel.","ohne","def","m","Schlüssel","","Nejdu bez klíče."],
  ["Er ist ___ Krieg.","gegen","def","m","Krieg","","Je proti válce."],
  ["Wir sitzen ___ Tisch.","um","def","m","Tisch","","Sedíme kolem stolu."],
  ["Ich trinke ___ Kaffee.","","def","m","Kaffee","obj","Piju (tu) kávu."],
  ["Hast du ___ Kugelschreiber?","","ind","m","Kugelschreiber","obj","Máš propisku?"],
  ["Ich habe ___ Schwester.","","ind","f","Schwester","obj","Mám sestru."],
  ["Ich sehe ___ Haus.","","def","n","Haus","obj","Vidím ten dům."],
  ["Ich esse ___ Apfel.","","ind","m","Apfel","obj","Jím jablko."],
  ["Ich brauche ___ Schlüssel.","","def","m","Schlüssel","obj","Potřebuji ten klíč."],
  ["Ich helfe ___ Mann.","","def","m","Mann","dat:helfen","Pomáhám tomu muži."],
  ["Das Buch gehört ___ Frau.","","def","f","Frau","dat:gehören","Kniha patří té ženě."],
  ["Ich danke ___ Lehrer.","","def","m","Lehrer","dat:danken","Děkuji učiteli."],
  ["Das gefällt ___ Kind.","","def","n","Kind","dat:gefallen","To se líbí dítěti."],
  ["Ich gehe ___ Schule.","in","def","f","Schule","wohin","Jdu do školy."],
  ["Ich bin ___ Schule.","in","def","f","Schule","wo","Jsem ve škole."],
  ["Ich gehe ___ Bad.","in","def","n","Bad","wohin","Jdu do koupelny."],
  ["Ich bin ___ Bad.","in","def","n","Bad","wo","Jsem v koupelně."],
  ["Ich gehe ___ Supermarkt.","in","def","m","Supermarkt","wohin","Jdu do supermarketu."],
  ["Ich kaufe Brot ___ Supermarkt.","in","def","m","Supermarkt","wo","Kupuji chleba v supermarketu."],
  ["Wir wohnen ___ Stadt.","in","def","f","Stadt","wo","Bydlíme ve městě."],
  ["Das Bild hängt ___ Sofa.","über","def","n","Sofa","wo","Obraz visí nad pohovkou."],
  ["Er geht ___ Brücke.","über","def","f","Brücke","wohin","Jde přes most."],
  ["Ich lege das Buch ___ Tisch.","auf","def","m","Tisch","wohin","Dávám knihu na stůl."],
  ["Das Buch liegt ___ Tisch.","auf","def","m","Tisch","wo","Kniha leží na stole."],
  ["Das Auto steht ___ Haus.","vor","def","n","Haus","wo","Auto stojí před domem."],
  ["Ich stelle das Fahrrad ___ Haus.","hinter","def","n","Haus","wohin","Stavím kolo za dům."],
  ["Die Katze schläft ___ Bett.","unter","def","n","Bett","wo","Kočka spí pod postelí."],
  ["Der Hund läuft ___ Bett.","unter","def","n","Bett","wohin","Pes běží pod postel."],
  ["Ich hänge das Bild ___ Wand.","an","def","f","Wand","wohin","Věším obraz na zeď."],
  ["Das Bild hängt ___ Wand.","an","def","f","Wand","wo","Obraz visí na zdi."],
  ["Wir fahren ___ Meer.","an","def","n","Meer","wohin","Jedeme k moři."],
  ["Wir sind ___ Meer.","an","def","n","Meer","wo","Jsme u moře."],
  ["Ich warte ___ Haltestelle.","an","def","f","Haltestelle","wo","Čekám na zastávce."],
  ["Die Lampe steht ___ Sofa.","neben","def","n","Sofa","wo","Lampa stojí vedle pohovky."],
  ["Ich setze mich ___ Frau.","neben","def","f","Frau","wohin","Sedám si vedle té ženy."],
  ["Die Post ist ___ Bank und dem Café.","zwischen","def","f","Bank","wo","Pošta je mezi bankou a kavárnou."],
];
