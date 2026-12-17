/* Photo cards, shared by the independent Theo and Anton games. */
(function(){
"use strict";
const train={
"BR 474":["DB-Baureihe 474"],"BR 490":["DB-Baureihe 490"],"BR 472":["DB-Baureihe 472"],"DT3":["HHA Typ DT3"],"DT4":["HHA Typ DT4"],"DT5":["HHA Typ DT5"],"ICE 1":["ICE 1"],"ICE 3":["ICE 3"],"ICE 4":["ICE 4"],"TGV Duplex":["TGV Duplex"],"Shinkansen N700":["Shinkansen-Baureihe N700"],"Eurostar e320":["Eurostar 320","Eurostar e320"]};
const stations={
"Altona":["Bahnhof Hamburg-Altona"],"Othmarschen":["Bahnhof Hamburg-Othmarschen"],"Blankenese":["Bahnhof Hamburg-Blankenese"],"Holstenstraße":["Bahnhof Hamburg Holstenstraße","Bahnhof Hamburg-Holstenstraße"],"Sternschanze":["Bahnhof Hamburg Sternschanze"],"Jungfernstieg":["Bahnhof Hamburg Jungfernstieg","Bahnhof Jungfernstieg"],"Landungsbrücken":["Bahnhof Hamburg Landungsbrücken","U-Bahnhof Landungsbrücken"],"Ohlsdorf":["Bahnhof Hamburg-Ohlsdorf","Bahnhof Hamburg Ohlsdorf"],"Airport":["Bahnhof Hamburg Airport","Bahnhof Hamburg Flughafen"],"Elbbrücken":["Bahnhof Hamburg Elbbrücken","U-Bahnhof Elbbrücken"],"Barmbek":["Bahnhof Hamburg-Barmbek","Bahnhof Hamburg Barmbek"],"Harburg":["Bahnhof Hamburg-Harburg"],"Hagenbecks Tierpark":["U-Bahnhof Hagenbecks Tierpark"],"Niendorf Markt":["U-Bahnhof Niendorf Markt"],"Schlump":["U-Bahnhof Schlump"],"Feldstraße":["U-Bahnhof Feldstraße"],"St. Pauli":["U-Bahnhof St. Pauli"],"Baumwall":["U-Bahnhof Baumwall"],"Klosterstern":["U-Bahnhof Klosterstern"],"Hudtwalckerstraße":["U-Bahnhof Hudtwalckerstraße"],"Saarlandstraße":["U-Bahnhof Saarlandstraße"],"Volksdorf":["U-Bahnhof Volksdorf"]};
const cities={"New York":["New York City"],"Tokio":["Tokio"],"Plymouth":["Plymouth"],"Rom":["Rom"],"Kairo":["Kairo"]};
const cityLandmark={"Hamburg":["Elbphilharmonie"],"Berlin":["Brandenburger Tor"],"Paris":["Eiffelturm"],"London":["Palace of Westminster"],"Rom":["Kolosseum"],"Tokio":["Tokyo Tower"],"New York":["New York City"],"Sydney":["Sydney Opera House"],"Kairo":["Kairo"],"Rio de Janeiro":["Rio de Janeiro"],"Amsterdam":["Amsterdam"],"Plymouth":["Plymouth"]};
const flags={"Deutschland":"Flag of Germany.svg","Frankreich":"Flag of France.svg","Vereinigtes Königreich":"Flag of the United Kingdom.svg","Italien":"Flag of Italy.svg","Japan":"Flag of Japan.svg","USA":"Flag of the United States.svg","Australien":"Flag of Australia.svg","Ägypten":"Flag of Egypt.svg","Brasilien":"Flag of Brazil.svg","Niederlande":"Flag of the Netherlands.svg","Spanien":"Flag of Spain.svg","Portugal":"Flag of Portugal.svg"};
const space={
"Luke Skywalker":"SWCA - Luke Skywalker (16580421784).jpg",
"Darth Vader":"Darth Vader Cosplay at Star Wars Celebration V.jpg",
"Yoda":"DragonCon 2011 - Parade - Yoda Cosplayer.jpg",
"R2-D2":"R2-D2.webp",
"C-3PO":"C-3PO commons flickr.jpg",
"Obi-Wan Kenobi":"Obi-Wan Kenobi Cosplay at Star Wars Celebration 2017.jpg",
"Leia Organa":"SWCA - Princess Leia (17176977836).jpg",
"Chewbacca":"Montreal Comiccon 2016 - Chewbacca (28145483752).jpg",
"Millennium Falke":"Millennium Falcon.jpg",
"X-Wing":"X-Wing render.webp"};
// Product images linked from the official LEGO product pages; no cropping or alteration.
const bricks={
"Polizeistation":["60316","police-station-60316","bltf2fa832d9de1d829/60316.png"],
"Feuerwehrstation":["60320","fire-station-60320","bltd62a29f9c0a8a7c0/60320.png"],
"Personenzug":["60337","express-passenger-train-60337","blt1d4fad9359e63c1d/60337.png"],
"Güterzug":["60336","freight-train-60336","blt8262d24b19cba85b/60336_alt2.png"],
"Rettungshubschrauber":["60405","emergency-rescue-helicopter-60405","blt3361f5fa331020fa/60405.png"],
"Porsche 911":["10295","porsche-911-10295","blt2145af639db324fc/10295_prod.png"],
"Bugatti Bolide":["42151","bugatti-bolide-42151","bltf73564a058fa0425/42151.png"],
"Millennium Falcon":["75375","millennium-falcon-75375","bltea91c53f2609bfa5/75375.png"],
"Nintendo Entertainment System":["71374","nintendo-entertainment-system-71374","bltb832528f1086d663/71374_Prod.png"],
"Titanic":["10294","lego-titanic-10294","blt6cdf0b53146b5519/10294_Prod.png"]};
const css=`
.cp-slot{min-width:0;width:100%;text-align:left}
.cp-frame{position:relative;overflow:hidden;border-radius:11px;width:100%}
.cp-frame>.cp-img{position:absolute;display:block;width:90%;height:62%;top:17%;left:5%;object-fit:contain;background:#101b32;border-radius:8px;opacity:0;transition:opacity .2s ease;z-index:1}
.cp-frame>.cp-img.ready{opacity:1}
.cp-slot[data-cp-layout="anton"] .cp-frame>.cp-img{width:100%;height:100%;top:0;left:0;border-radius:10px}
.cp-slot[data-cp-layout="anton"] .cp-frame>.cp-img.lego-photo{background:#fff}
.cp-credit{color:#d5e0f6;font-size:10px;line-height:1.35;overflow-wrap:anywhere;padding:4px 2px 2px;font-weight:500}
.cp-credit a{color:inherit;text-decoration:underline;text-underline-offset:2px}
.world-album .cp-credit{color:#4b617a}
.world-reward .cp-credit{color:#e2ebfb}
.world-grid{grid-template-columns:repeat(auto-fill,minmax(145px,1fr))!important;align-items:start}
.world-reward>.cp-slot{width:min(235px,100%);flex:0 1 235px}
.world-reward .cp-slot .world-tile{width:100%}
.cp-slot .world-tile{width:100%}
.cp-slot .cp-img.original-card{background:#101b32}
.cp-slot .cp-img.lego-photo{object-fit:contain}
@media(max-width:550px){.world-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}}
@media(prefers-reduced-motion:reduce){.cp-frame>.cp-img{transition:none}}
`;
const style=document.createElement("style");style.textContent=css;document.head.append(style);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function slot(name,cat,fallback,layout){return '<div class="cp-slot" data-cp-name="'+escape(name)+'" data-cp-cat="'+escape(cat)+'" data-cp-layout="'+escape(layout)+'"><div class="cp-frame">'+fallback+'</div><div class="cp-credit" hidden></div></div>';}
const cache=new Map();
let originalPromise;
function originals(){if(window.WORLDCUP_ART)return Promise.resolve(window.WORLDCUP_ART);if(!originalPromise)originalPromise=new Promise(resolve=>{
const s=document.createElement("script");s.src="https://games2learn.github.io/lern-abenteuer/worldcup-assets.js";s.onload=()=>resolve(window.WORLDCUP_ART||{});s.onerror=()=>resolve({});document.head.append(s);
});return originalPromise;}
async function api(host,params){const q=new URLSearchParams({action:"query",format:"json",formatversion:"2",origin:"*",...params});const r=await fetch("https://"+host+"/w/api.php?"+q,{credentials:"omit",referrerPolicy:"no-referrer"});if(!r.ok)throw Error("HTTP "+r.status);return (await r.json()).query?.pages||[];}
function plain(html){return new DOMParser().parseFromString(html||"","text/html").body.textContent.trim();}
function safeURL(s,hosts){try{const u=new URL(s);return u.protocol==="https:"&&hosts.includes(u.hostname)?u.href:null}catch{return null}}
async function commons(file,kind){
const name=file.replace(/^File:/i,"");
const p=(await api("commons.wikimedia.org",{titles:"File:"+name,prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"640",iiextmetadatafilter:"Artist|LicenseShortName|LicenseUrl|AttributionRequired"}))[0];
const ii=p?.imageinfo?.[0],m=ii?.extmetadata;if(!m)return null;
const license=plain(m.LicenseShortName?.value),artist=plain(m.Artist?.value);
const pd=/^(?:CC0|Public domain|PD\b|PDM\b)/i.test(license);
if(!pd&&!/^CC BY(?:-SA)?\s/i.test(license))return null;
if(!pd&&!artist)return null;
const src=safeURL(ii.thumburl||ii.url,["upload.wikimedia.org"]);if(!src)return null;
const filePage=safeURL(ii.descriptionurl,["commons.wikimedia.org"])||"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(name.replace(/ /g,"_"));
const licenseURL=safeURL(m.LicenseUrl?.value,["creativecommons.org","www.creativecommons.org"]);
return {src,credit:[kind,artist,license].filter(Boolean).join(" · "),url:filePage,licenseURL,license,title:name,type:"wiki"};
}
async function fromWikipedia(titles,kind){
for(const title of titles){try{
const p=(await api("de.wikipedia.org",{titles:title,redirects:"1",prop:"pageimages|pageprops",ppprop:"disambiguation",piprop:"name",pilicense:"free"}))[0];
if(p?.pageprops?.disambiguation!==undefined||!p?.pageimage)continue;
const pic=await commons(p.pageimage,kind);if(pic)return pic;
}catch{}}
return null;
}
async function resolve(name,cat){
if(cat==="ball"||cat==="football"){
const art=(await originals())[name];if(typeof art==="string"&&/^data:image\/(?:png|jpeg|webp);base64,/.test(art))return{src:art,credit:"Theo WorldCup · Originalillustration (fiktive Spielwerte)",type:"original"};
return fromWikipedia([name],"Wikimedia Commons · Foto");
}
if(cat==="brick"){const item=bricks[name];if(!item)return null;return{src:"https://www.lego.com/cdn/cs/set/assets/"+item[2]+"?dpr=1&fit=bounds&format=jpg&height=720&quality=85&width=720",credit:"Set "+item[0]+" · © LEGO Gruppe",url:"https://www.lego.com/de-de/product/"+item[1],type:"lego"};}
if(cat==="space"){const file=space[name];if(!file)return null;return commons(file,"Wikimedia Commons · "+(["Millennium Falke","X-Wing","R2-D2"].includes(name)?"Fanmodell":"Figur / Cosplay"));}
if(cat==="country"){return flags[name]?commons(flags[name],"Wikimedia Commons · Flagge"):null;}
if(cat==="train")return fromWikipedia(train[name]||[],"Wikimedia Commons");
if(cat==="sbahn"||cat==="ubahn")return fromWikipedia(stations[name]||[],"Wikimedia Commons");
if(cat==="city")return fromWikipedia([...(cityLandmark[name]||[]),...(cities[name]||[name])],"Wikimedia Commons");
return null;
}
function source(name,cat){const key=cat+"|"+name;if(!cache.has(key))cache.set(key,resolve(name,cat).catch(()=>null));return cache.get(key);}
function link(text,href){const a=document.createElement("a");a.textContent=text;a.href=href;a.target="_blank";a.rel="noopener noreferrer";return a}
function show(slot,info){
if(!info||!slot.isConnected)return;
const frame=slot.querySelector(".cp-frame"),credit=slot.querySelector(".cp-credit");
const img=new Image();img.className="cp-img"+(info.type==="original"?" original-card":info.type==="lego"?" lego-photo":"");img.alt=slot.dataset.cpName;img.referrerPolicy="no-referrer";img.decoding="async";
img.onload=()=>{if(!slot.isConnected)return;img.classList.add("ready");if(info.url){credit.append(link(info.credit,info.url));if(info.licenseURL){credit.append(" · ",link("Lizenz",info.licenseURL));}}else credit.textContent=info.credit;credit.hidden=false;};
img.onerror=()=>img.remove();frame.append(img);img.src=info.src;
}
let running=0;const queue=[];
function enqueue(slot){queue.push(slot);pump()}
function pump(){while(running<4&&queue.length){const slot=queue.shift();if(!slot.isConnected)continue;running++;source(slot.dataset.cpName,slot.dataset.cpCat).then(info=>show(slot,info)).finally(()=>{running--;pump()})}}
const observer=typeof IntersectionObserver==="function"?new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);enqueue(entry.target)}},{rootMargin:"200px"}):null;
function scan(){document.querySelectorAll(".cp-slot:not([data-cp-started])").forEach(s=>{s.dataset.cpStarted="1";if(observer)observer.observe(s);else enqueue(s)})}
window.CardPhotos={slot};new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();