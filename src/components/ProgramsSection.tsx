"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { 
  Compass, 
  MapPin, 
  Clock, 
  Sparkles, 
  ExternalLink, 
  Users, 
  Mountain, 
  Snowflake, 
  Ticket, 
  Train, 
  Play, 
  Pause,
  Volume2,
  VolumeX,
  Loader2,
  X 
} from "lucide-react";

interface Program {
  id: string;
  title: string;
  region: "smokovec" | "strbske-pleso" | "lomnica" | "other";
  category: "outdoor" | "family" | "ski";
  categoryLabel: string;
  badgeColor: string;
  location: string;
  duration: string;
  description: string;
  tips: string;
  routeInfo?: string;
  link?: string;
  linkText?: string;
  isTicketLink?: boolean;
  secondaryLink?: string;
  secondaryLinkText?: string;
  videoUrl?: string;
  localVideo?: string;
  logo?: string;
}

interface RegionConfig {
  id: "smokovec" | "strbske-pleso" | "lomnica" | "other";
  anchorId: string;
  name: string;
  shortName: string;
  tag: string;
  subtitle: string;
  borderColor: string;
  bgGradient: string;
  badgeClass: string;
  iconBg: string;
}

const REGIONS: RegionConfig[] = [
  {
    id: "smokovec",
    anchorId: "regio-smokovec",
    name: "Ótátrafüred (Starý Smokovec) & Tarajka (Hrebienok)",
    shortName: "Ótátrafüred",
    tag: "Ótátrafüred környéke",
    subtitle: "A Villa Greystone-hoz legközelebbi hegyi központ (1 TEŽ vasúti megálló, alig 10 perc). Tátrai Jégdóm, szánkópálya és családi látnivalók.",
    borderColor: "border-amber-500/50 hover:border-amber-400/80",
    bgGradient: "bg-gradient-to-b from-amber-500/10 via-slate-900/60 to-slate-950/80 shadow-amber-500/5",
    badgeClass: "bg-amber-400/20 text-amber-300 border-amber-400/40",
    iconBg: "bg-amber-500/20 border-amber-400/30 text-amber-300",
  },
  {
    id: "strbske-pleso",
    anchorId: "regio-strbske-pleso",
    name: "Csorba-tó (Štrbské Pleso) környéke",
    shortName: "Csorba-tó",
    tag: "Csorba-tó környéke",
    subtitle: "A Magas-Tátra legmagasabban fekvő tava és síparadicsoma (1346 m), az 53 méteres Tatras Tower kilátótorony és a Solisko libegő. Közvetlen panorámás villamossal (TEŽ) elérhető parkolási díj nélkül!",
    borderColor: "border-sky-500/50 hover:border-sky-400/80",
    bgGradient: "bg-gradient-to-b from-sky-500/10 via-slate-900/60 to-slate-950/80 shadow-sky-500/5",
    badgeClass: "bg-sky-400/20 text-sky-300 border-sky-400/40",
    iconBg: "bg-sky-500/20 border-sky-400/30 text-sky-300",
  },
  {
    id: "lomnica",
    anchorId: "regio-lomnica",
    name: "Tátralomnic (Tatranská Lomnica) & Lomnici-csúcs",
    shortName: "Tátralomnic",
    tag: "Tátralomnic környéke",
    subtitle: "Szlovákia leghosszabb sípályái, modern kabinos felvonók a Kő-pataki tóhoz és a 2634 m magas Lomnici-csúcs legendás piros függővasútja.",
    borderColor: "border-indigo-500/50 hover:border-indigo-400/80",
    bgGradient: "bg-gradient-to-b from-indigo-500/10 via-slate-900/60 to-slate-950/80 shadow-indigo-500/5",
    badgeClass: "bg-indigo-400/20 text-indigo-300 border-indigo-400/40",
    iconBg: "bg-indigo-500/20 border-indigo-400/30 text-indigo-300",
  },
  {
    id: "other",
    anchorId: "regio-kirandulasok",
    name: "További Tátrai Kirándulások & Különleges Élmények",
    shortName: "Egyéb élmények",
    tag: "Poprád, Bélai-Tátra & Hálózat",
    subtitle: "AquaCity Poprad élményfürdője, a Bélai-Tátra lombkorona tanösvénye, alpesi termálfürdő és a hegyi vasúthálózat élménye.",
    borderColor: "border-emerald-500/50 hover:border-emerald-400/80",
    bgGradient: "bg-gradient-to-b from-emerald-500/10 via-slate-900/60 to-slate-950/80 shadow-emerald-500/5",
    badgeClass: "bg-emerald-400/20 text-emerald-300 border-emerald-400/40",
    iconBg: "bg-emerald-500/20 border-emerald-400/30 text-emerald-300",
  },
];

const programs: Program[] = [
  {
    id: "hrebienok-ice",
    title: "Tarajka (Hrebienok) & Tátrai Jégdóm",
    region: "smokovec",
    category: "outdoor",
    categoryLabel: "Kiemelt Téli Csoda",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    location: "Ótátrafüred (Starý Smokovec)",
    duration: "2 - 4 óra",
    description: "A Tátra legnagyobb téli látványossága! Több száz tonna tiszta jégből faragott világhírű katedrális, monumentális jégszobrok és misztikus fényfestés egy fűtött kupola alatt.",
    tips: "Ótátrafüredről a piros siklóvasúttal (kb. 7 perc) vagy gyalog erdei sétaúton érhető el. A jégdóm belépése ingyenes!",
    link: "https://www.vt.sk/hu/aktivitasok/teli-tevekenysegek/tatrai-jegtemplom",
    linkText: "Hivatalos jégdóm infók",
    videoUrl: "https://www.instagram.com/reel/DRG2r9zE0-B/?knvt=MXRxN29qdXMxd3h2YQ%3D%3D",
    localVideo: "/videos/hrebienok-ice.mp4",
  },
  {
    id: "hrebienok-lanovka",
    title: "Tarajkai sikló (Ótátrafüred – Tarajka siklóvasút)",
    region: "smokovec",
    category: "outdoor",
    categoryLabel: "Panorámás Siklóvasút",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    location: "Ótátrafüred (1025 m) ➡️ Tarajka (1285 m)",
    duration: "kb. 5 - 7 perc menetidő",
    description: "A Magas-Tátra ikonikus, sínen futó zárt panorámakocsija (szlovákul: Pozemná lanovka Starý Smokovec – Hrebienok, vagy egyszerűen Lanovka na Hrebienok / funicular). Ótátrafüredről (Starý Smokovec, 1025 m) kapaszkodik fel a Tarajkára (Hrebienok, 1285 m), leküzdve a 247 méteres szintkülönbséget alig 5-7 perc alatt, kényelmes és akadálymentes hegyi utazást nyújtva.",
    tips: "Fent található a téli Tátrai Jégdóm, a vízesések felé induló sétaút és a 2,5 km-es szánkópálya rajtja. A völgyállomás mellett közvetlenül a Koliba Kamzík, pár percre pedig a nyílt parázson sült ételeiről és élő népzenéjéről ismert Koliba Restaurant Penzión várja a megéhezett túrázókat. A siklójegyeket érdemes online a Gopass felületén előre megvenni.",
    link: "https://gopass.travel/HU/gyalogos-jegyek-stary-smokovec-d2_851",
    linkText: "Gopass Tarajkai sikló gyalogos jegyek & menetrend",
    videoUrl: "https://www.instagram.com/reel/CnhJN-avLOV/?knvt=b3F1cmlxOXo0M2xv",
    localVideo: "/videos/hrebienok-lanovka.mp4",
  },
  {
    id: "hrebienok-sanko",
    title: "2,5 km-es Tarajka Szánkópálya",
    region: "smokovec",
    category: "ski",
    categoryLabel: "Szánkózás & Adrenalin",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    location: "Hrebienok ➡️ Ótátrafüred",
    duration: "1 - 2 óra",
    description: "Közép-Európa egyik leghosszabb szánkópályája. Nappal és sötétedés után esti kivilágítás mellett is suhanhatunk a havas fenyvesek között.",
    tips: "A sikló alsó állomásánál komplett szánkóbérlés működik (a sikló felviszi a szánkót). Egy fergeteges lesiklás után a siklóállomás tövében a hangulatos Koliba Kamzík rönkfa étteremben forró fokhagymaleves és juhtúrós sztrapacska vár!",
    link: "https://www.vt.sk/hu/aktivitasok/teli-tevekenysegek/szankozas-tarajkan",
    linkText: "Szánkópálya nyitvatartás & infók",
    videoUrl: "https://www.instagram.com/reel/DgQa3rFD_Ax/?dmpr=MTc0aDBsODcyem42bw%3D%3D",
    localVideo: "/videos/hrebienok-sanko.mp4",
  },
  {
    id: "strbske-pleso",
    title: "Csorba-tó (Štrbské Pleso) Téli Séta",
    region: "strbske-pleso",
    category: "outdoor",
    categoryLabel: "Havas Panoráma",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    location: "Csorba-tó (1346 m)",
    duration: "Félnapos program",
    description: "A Magas-Tátra legkedveltebb tava. Télen a befagyott tó partján futó sétányról festői kilátás nyílik a Solisko és Kriván hófödte csúcsaira.",
    tips: "A tókerülő séta kényelmes tempóban 1-1,5 óra babakocsival vagy szánkóval is. A legegyszerűbben és legkényelmesebben a TEŽ tátrai hegyi vonattal érhető el parkolási gondok nélkül!",
    link: "https://utazasielmenyek.hu/utazasi-magazin-hirek/uti-beszamolo/2542-teli-kirandulas-a-csorba-tohoz",
    linkText: "Téli kirándulás a Csorba-tóhoz (beszámoló)",
    videoUrl: "https://www.instagram.com/reel/DgDg4mfhdLC/?cnvx=YWp3M3NwaW0wY3Iy",
    localVideo: "/videos/strbske-pleso.mp4",
  },
  {
    id: "strbske-pleso-tatras-tower",
    title: "Tatras Tower – Csorba-tói Kilátótorony (Veža snov, 53 m)",
    region: "strbske-pleso",
    category: "family",
    categoryLabel: "53 m Panoráma Kilátótorony",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    location: "Csorba-tó síugrósáncok lába (Areál snov, 1367 m)",
    duration: "1 - 1,5 óra",
    description: "A Magas-Tátra egyik legújabb és legkülönlegesebb építészeti látványossága közvetlenül a Csorba-tó síugrósáncai mellett (Areál snov). Az 53 méter magas, döntött hiperboloid formájú fa-acél építmény teteje 1413 méter tengerszint feletti magasságban nyújt 360 fokos körpanorámát a havas tóra, a Szoliszkó gerincére és a Kriván monumentális csúcsára. A legfelső szinten egy bátorító üvegpadlós kilátóterasz és egy mélység fölé feszített adrenalin sétálóháló várja a látogatókat, lefelé pedig a lépcsők mellett akár egy 61 méter hosszú száraz spirálcsúszdán (tobogan) is leszáguldhatunk. Teljesen akadálymentesített, lankás spirális rámpája babakocsival is kényelmesen bejárható.",
    routeInfo: "A csorba-tói TEŽ vasútállomástól a tó déli partján indulva, majd a síugrósáncok és az Areál snov sportközpont felé haladva kb. 15 perces kellemes gyalogos sétával érhető el. A Villa Greystone szállástól (Pod lesom) a TEŽ villamossal átszállás nélkül vagy ótátrafüredi átszállással kényelmesen megközelíthető.",
    tips: "A toronyba a belépőjegy online, kényelmesen előre megvásárolható a Gopass rendszerén keresztül, így elkerülhető a helyszíni sorban állás a pénztárnál. A 61 méteres spirálcsúszda használatához a helyszínen külön token váltható. Téli látogatáskor a torony tetején szelesebb, hűvösebb időre érdemes számítani, így meleg sapka és szélálló kabát viselése javasolt.",
    link: "https://gopass.travel/HU/kilatotorony-d2_1542658",
    linkText: "Gopass Tatras Tower belépőjegy & infók",
    isTicketLink: true,
    videoUrl: "https://www.instagram.com/reel/DbwJh3BMrB7/?hvrq=MWZidmIyNmk3dTg0ZQ%3D%3D",
    localVideo: "/videos/tatras-tower.mp4?v=2",
  },
  {
    id: "strbske-pleso-solisko-libego",
    title: "Solisko Express libegő & Chata pod Soliskom (1814 m)",
    region: "strbske-pleso",
    category: "outdoor",
    categoryLabel: "4 személyes Ülőlift (Libegő)",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    location: "Csorba-tó síugrósáncok (1380 m) ➡️ Chata pod Soliskom (1814 m)",
    duration: "2 - 3 óra (menetidő fel kb. 8-10 perc)",
    description: "A Csorba-tó melletti sportközpontból, a síugrósáncok lábától induló modern, 4 személyes nyitott ülőlift (Solisko Express). A hófedte sípályák felett lebegve repít fel az Elülső-Szoliszkó hegyi menedékházhoz (Chata pod Soliskom, 1814 m). Fentről lélegzetelállító panoráma nyílik az egész havas Csorba-tóra és az alatta elterülő Poprádi-medencére. Közvetlenül a felvonó felső állomásánál áll a híres Chata pod Soliskom hegyi menedékház, ahol a napfényes teraszon vagy a hangulatos fűtött belső térben forró gőzgombócot (parené buchty), tátrai fokhagymalevest vagy gőzölgő teát kóstolhatunk egy kellemes magashegyi pihenő keretében.",
    routeInfo: "A csorba-tói TEŽ vasútállomástól a tó partján át a síugrósáncok és a sportközpont (Areál snov) felé kb. 15-20 perces kényelmes, festői séta vezet a felvonó völgyállomásához. A szállásunktól (Pod lesom megálló) a TEŽ villamossal átszállás nélkül vagy ótátrafüredi átszállással kényelmesen elérhető.",
    tips: "A felvonóra a Gopass felületén a „Štrbské Pleso – Solisko retúrjegyet” (kétirányú / obojsmerný lístok) érdemes megváltani. A személyek beállításánál a felnőttek mellé a 12–17,99 éves kamaszoknak a „Junior” kedvezményes kategória választandó a kedvezményes árhoz. Mivel nyitott ülőliftről van szó, szélálló, meleg téli réteges öltözet, sapka és kesztyű erősen ajánlott! A turnikéteknél az e-mailben kapott QR-kódot kell beolvasni közvetlenül mobiltelefonról.",
    link: "https://gopass.travel/HU/gyalogos-jegyek-strbske-pleso-d2_849",
    linkText: "Gopass Solisko libegő jegyvásárlás & infók",
    isTicketLink: true,
    videoUrl: "https://www.instagram.com/reel/DV-0h6MDFRU/?utm_source=popular_topic_grid",
    localVideo: "/videos/solisko-express.mp4",
  },
  {
    id: "skalnate-pleso-lanovka",
    title: "Kő-pataki-tó kabinos felvonó (Tatranská Lomnica – Skalnaté pleso)",
    region: "lomnica",
    category: "outdoor",
    categoryLabel: "Zárt Kabinos Panorámafelvonó",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    location: "Tátralomnic (888 m) ➡️ Štart (1173 m) ➡️ Kő-pataki-tó (1751 m)",
    duration: "Félnapos program (menetidő fel kb. 15-20 perc)",
    description: "Kényelmes, modern, zárt kabinos kötélpályával juthatunk fel Tátralomnic völgyállomásáról a Magas-Tátra egyik leghíresebb és legfestőibb tengerszeméhez, a Kő-pataki-tóhoz (Skalnaté pleso, 1751 m). Az utazás két összefüggő szakaszból áll: a völgyből először a Štart középállomásig emelkedik a felvonó, majd onnan a korszerű, szélálló 15 személyes panorámakabinnal érkezünk a magashegyi katlanba. A befagyott tó partján páratlan kilátás nyílik a közvetlenül fölé magasodó Lomnici-csúcs sziklafalaira és a Poprádi-medencére. Fent panorámateraszos hegyi étterem, kávézó, a Szlovák Tudományos Akadémia csillagvizsgáló obszervatóriuma, valamint a gyermekeknek kialakított fedett játszóház várja a kirándulókat.",
    routeInfo: "A tátralomnici TEŽ vasútállomást elhagyva induljunk el észak felé (a hegy és a felvonók irányába), átsétálva a tágas központi parkon (Mestský park). A parkot követően a Kúpeľná utca felé, a Hotel Morava irányába enyhe emelkedőn haladjunk tovább a tiszta aszfaltozott gyalogos sétányon. A Humno Tatry étterem és a nagy központi parkoló mellett érkezünk meg a modern 15 személyes kabinos felvonó alsó állomásához (Údolná stanica). A távolság kb. 800–900 méter, kényelmes tempóban 10–12 perc séta, és a zöld/sárga túrajelzések, valamint a sípálya-táblák is egyértelműen mutatják az utat.",
    tips: "A gyalogos jegyeket (retúrjegy Skalnaté plesoig) érdemes online megváltani előre a Gopass felületén, mert így kedvezőbb az ár és elkerülhető a kasszák előtti sorban állás (a felvonó beléptetőkapuinál közvetlenül a telefonos QR-kóddal vagy chipkártyával lehet áthaladni). A tótól jó időben libegővel a Lomnici-nyeregbe is fel lehet menni, vagy külön jeggyel a Lomnici-csúcsra.",
    link: "https://gopass.travel/HU/gyalogos-jegyek-tatranska-lomnica-d2_848",
    linkText: "Gopass Kő-pataki-tó gyalogos jegyek & menetrend",
    videoUrl: "https://www.youtube.com/shorts/FRLsaf0-yGo",
  },
  {
    id: "lomnic-csucs",
    title: "Lomnici-csúcs felvonó (Lanovka na Lomnický štít)",
    region: "lomnica",
    category: "outdoor",
    categoryLabel: "Zárt Kabinos Csúcsfelvonó",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    location: "Tátralomnic ➡️ Kő-pataki-tó (1761 m) ➡️ Lomnici-csúcs (2634 m)",
    duration: "3 - 5 óra (csúcstartózkodás: 50 perc)",
    description: "A kötélen lebegő, zárt kabinos tátrai kötélpálya (szlovákul és a jegyrendszerben: Kabínková lanovka Tatranská Lomnica – Skalnaté pleso – Lomnický štít). Két szakaszból áll: először Tátralomnicról (Tatranská Lomnica) modern, zárt kabinokkal jutunk fel a Kő-pataki-tóhoz (Skalnaté pleso, 1761 m), onnan pedig a legendás lebegő piros nagykabin repít fel a Magas-Tátra második legmagasabb pontjára, a 2634 méteres Lomnici-csúcsra.",
    routeInfo: "A csúcsfelvonó első szakasza ugyanabból a tátralomnici völgyállomásból indul, mint a Kő-pataki-tó felvonója: a TEŽ vasútállomástól a parkon át észak felé haladva kb. 10–12 perc (850 m) kényelmes sétával érhető el az alsó állomás a Humno étterem és a nagy parkoló mellett.",
    tips: "A Lomnici-csúcsra a nagykabin szigorúan korlátozott létszáma miatt a jegyet kötelező jó előre megváltani a Gopass rendszerében fix idősávra! A csúcson 50 perc tölthető el a kilátóteraszon, a csillagvizsgálónál és a kávézóban. Ha a csúcsra minden hely betelt, a Kő-pataki-tóig tartó első szakaszra aznap is könnyen váltható gyalogos jegy online.",
    link: "https://gopass.travel/HU/lomnicky-stit-ketiranyu-jegy-d2_324",
    linkText: "Lomnici-csúcs lanovka jegyvásárlás (kétirányú csúcsjegy)",
    isTicketLink: true,
    videoUrl: "https://www.youtube.com/shorts/8ra0zIFF1pc",
  },
  {
    id: "lomnic-sedlo-libego",
    title: "Lomnici-nyereg libegő (Sedačková lanovka Lomnické sedlo)",
    region: "lomnica",
    category: "outdoor",
    categoryLabel: "Nyitott Ülőlift (Libegő)",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    location: "Kő-pataki-tó (1761 m) ➡️ Lomnici-nyereg (2190 m)",
    duration: "1 - 2 óra (menetidő kb. 8 perc)",
    description: "A csúcsfelvonó népszerű, alpesi hangulatú libegős alternatívája (szlovákul: Sedačková lanovka Lomnické sedlo). Ez a nyitott kétüléses ülőlift a Kő-pataki-tó (Skalnaté pleso, 1761 m) partjáról repít fel a 2190 méter magasan fekvő sziklás Lomnici-nyeregbe, amely Szlovákia legmagasabb síterepe és az egyik legdrámaibb magashegyi kilátópontja.",
    tips: "Ideális választás akkor is, ha a legfelső csúcsra már elfogytak a jegyek: a nyeregből fantasztikus panoráma tárul a Kis-Tarpataki-völgy sziklafalaira. Mivel teljesen nyitott ülőliftről van szó, szélálló, meleg téli réteges öltözet, sapka és kesztyű erősen ajánlott! A felvonójegyek Gopass kártyával a völgyi kabinnal kombinálva válthatók.",
    link: "https://gopass.travel/HU/resort/tatranska-lomnica",
    linkText: "Gopass Lomnici-nyereg felvonó infók",
    videoUrl: "https://www.instagram.com/reel/DbITifmOTup/",
    localVideo: "/videos/lomnic-sedlo.mp4",
  },
  {
    id: "bachledka",
    title: "Bachledka Lombkorona Tanösvény",
    region: "other",
    category: "outdoor",
    categoryLabel: "Panoráma Séta",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    location: "Zár (Ždiar) - Bachledova dolina",
    duration: "2 - 3 óra",
    description: "A Bélai-Tátra kapujában a fák lombkoronája felett kanyargó faborítású sétaút és 32 méter magas kilátótorony, ahonnan a hófödte tátrai csúcsok láthatók.",
    tips: "Új, kényelmes 10 személyes kabinos felvonó visz fel a hegyre, fent melegített étterem és játszótér várja a családot.",
    link: "https://chodnikkorunamistromov.sk/hu/",
    linkText: "Bachledka hivatalos oldal"
  },
  {
    id: "tez-villamos",
    title: "Tátrai Elektromos Vasút (TEŽ Villamos)",
    region: "other",
    category: "family",
    categoryLabel: "Családi Élményutazás",
    badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    location: "Poprád – Ótátrafüred – Csorba-tó",
    duration: "Rugalmas",
    description: "A tátrai hegyoldalban kanyargó hegyi villamos, amivel autó és hólánc nélkül, fűtött vagonokban lehet bejárni a tátrai üdülővárosokat és a Csorba-tavat.",
    tips: "Jegyeket és időszakos bérleteket (1, 3, 7 napos) az állomásokon vagy online a ZSSK hivatalos oldalán és applikációjában érdemes megvenni.",
    link: "https://www.zssk.sk/casove-listky/",
    linkText: "ZSSK Tátrai bérletek & jegyárak"
  },
  {
    id: "termy-bukovina",
    title: "Termy BUKOVINA – Alpesi Termálfürdő",
    region: "other",
    category: "family",
    categoryLabel: "Prémium Tátrai Wellness",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    location: "ul. Sportowa 22, 34-530 Bukowina Tatrzańska (Lengyelország, kb. 35 perc)",
    duration: "Félnapos / 3 - 4 óra",
    description: "Közép-Európa egyik legmodernebb tátrai élményfürdője: 20 beltéri és kültéri termálmedence (30-38 °C), pezsgőfürdők, sodrófolyosók és fenséges hegyi panoráma a havas tátrai fenyvesekre.",
    tips: "A téli hóesésben a gőzölgő szabadtéri medencékben fürdőzni felejthetetlen élmény! Érdemes online előre megváltani a belépőjegyeket a hivatalos weboldalon.",
    link: "https://www.termybukovina.pl/en/",
    linkText: "Termy BUKOVINA hivatalos oldal",
    logo: "https://babygo.pl/upload/firm/termy-bukovina/Termy%20BUKOVINA.jpg",
  },
  {
    id: "terma-bania",
    title: "Terma Bania – Élmény- és Termálfürdő",
    region: "other",
    category: "family",
    categoryLabel: "Sípálya & Termálfürdő",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    location: "Środkowa 181, 34-405 Białka Tatrzańska, Lengyelország",
    duration: "Félnapos / Egész napos",
    description: "Białka Tatrzańska népszerű élményfürdője a Kotelnica sípályák tövében. Családi vízi csúszdapark, hullámmedence, valamint csendes relaxációs termálzónák fenséges hegyi panorámával.",
    tips: "Közvetlenül a sípályák mellett helyezkedik el, ideális síelés utáni forró fürdőzéshez. Jegyeket érdemes online előre lefoglalni a hivatalos oldalon.",
    link: "https://www.termabania.pl/en/",
    linkText: "Terma Bania hivatalos weboldal & jegyek",
    logo: "https://www.nadwodospadem.info/files/200/logo_277_x_200_px1_4x3.png",
  },
  {
    id: "termy-zakopianskie",
    title: "Termy Zakopiańskie – Panoráma Aquapark",
    region: "other",
    category: "family",
    categoryLabel: "Zakopane Termálfürdője",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    location: "Jagiellońska utca 31, 34-500 Zakopane, Lengyelország",
    duration: "2 - 4 óra",
    description: "Zakopane központi termál- és élményfürdője, kilátással a havas Giewont csúcsra. Kénes termálmedencék, vadvízi sodrófolyosó, csúszdák és wellness szaunavilág a város szívében.",
    tips: "A zakopanei vasútállomástól és a Krupówki sétálóutcától is pár perc sétával megközelíthető, remek program városnézés vagy túrázás után.",
    link: "https://www.termy-zakopianskie.pl/",
    linkText: "Termy Zakopiańskie hivatalos oldal",
    logo: "https://www.termy-zakopianskie.pl/images/termy-logo-300x107.webp",
  },
  {
    id: "aquacity-poprad",
    title: "AquaCity Poprad",
    region: "other",
    category: "family",
    categoryLabel: "Élményfürdő & Családi Lazítás",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    location: "Športová 1397/1, Spišská Sobota, 058 01 Poprad, Szlovákia",
    duration: "Félnapos / Egész napos",
    description: "A Magas-Tátra lábánál fekvő, nemzetközileg elismert élmény- és wellnessközpont: 13 fedett és szabadtéri termálmedence (30–38 °C), pezsgőfürdők, szórakoztató csúszdatornyok és Blue Sapphire medencék esti 3D lézershow-val. Kétszintes Fire & Water Wellness & Spa szaunavilága tökéletes feltöltődést kínál egy havas tátrai túra után a család minden tagjának.",
    tips: "A belépőjegyeket érdemes előre online megváltani a hivatalos webshopban, elkerülve a kasszáknál való sorban állást és kedvezőbb áron hozzájutva a jegyekhez. Poprád belvárosából és a vasútállomásról percek alatt elérhető autóval vagy helyi közlekedéssel.",
    link: "https://shop.aquacity.sk/en/",
    linkText: "AquaCity Poprad hivatalos webshop & jegyek",
    logo: "https://shop.aquacity.sk/wp-content/uploads/2020/03/logo-aquacity.svg",
  }
];

function renderMobileFormattedTitle(text: string): React.ReactNode {
  const parts = text
    .split(/(\s*&\s*|\([^)]+\))/g)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return text;
  }

  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {idx > 0 && <span className="hidden sm:inline"> </span>}
      <span className="block sm:inline">{part}</span>
    </React.Fragment>
  ));
}

function getEmbedUrl(rawUrl: string): string {
  // Instagram reel / post / reels
  const igMatch = rawUrl.match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/);
  if (igMatch) {
    return `https://www.instagram.com/reel/${igMatch[1]}/embed/`;
  }
  // YouTube short
  const ytShortMatch = rawUrl.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]+)/);
  if (ytShortMatch) {
    return `https://www.youtube.com/embed/${ytShortMatch[1]}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`;
  }
  // YouTube watch / share
  const ytWatchMatch = rawUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]+)/);
  if (ytWatchMatch) {
    return `https://www.youtube.com/embed/${ytWatchMatch[1]}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`;
  }
  return rawUrl;
}

export default function ProgramsSection({ isSubpage = false }: { isSubpage?: boolean } = {}) {
  const [activeTab, setActiveTab] = useState<"all" | "outdoor" | "family" | "ski">("all");
  const [selectedVideo, setSelectedVideo] = useState<{ url: string; title: string; localVideo?: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // When selectedVideo changes, reset playback states & attempt muted autoplay
  useEffect(() => {
    if (selectedVideo) {
      setIsMuted(true);
      setIsPlaying(false);
      setIsLoading(true);
      setProgress(0);

      // Attempt immediate play on mount
      const timer = setTimeout(() => {
        const v = videoRef.current;
        if (v) {
          v.muted = true;
          v.defaultMuted = true;
          v.play()
            .then(() => {
              setIsPlaying(true);
              setIsLoading(false);
            })
            .catch(() => {
              setIsLoading(false);
              setIsPlaying(false);
            });
        }
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [selectedVideo]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || isNaN(video.duration)) return;
    const current = video.currentTime;
    const duration = video.duration;
    const pct = Math.min(100, Math.max(0, (current / duration) * 100));
    setProgress(pct);
  };

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const newMuted = !isMuted;
    video.muted = newMuted;
    setIsMuted(newMuted);
  };

  // Body scroll lock & Escape key handling for video modal
  useEffect(() => {
    if (!selectedVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedVideo]);

  const filteredPrograms = activeTab === "all" 
    ? programs 
    : programs.filter(p => p.category === activeTab);

  return (
    <section id="programok" className={`${isSubpage ? "pt-2 pb-16" : "py-20"} px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto`}>
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-[1.65rem] sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          <span className="block sm:inline">Téli Programok</span>
          <span className="block sm:inline sm:mx-2 text-sky-400">&amp;</span>
          <span className="block sm:inline bg-gradient-to-r from-sky-400 to-amber-300 bg-clip-text text-transparent">
            Kirándulások
          </span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg">
          Válogatott tátrai programok a család minden tagjának: szánkózás, jégtemplom, panoráma felvonók és meleg beltéri mókák.
        </p>
      </div>

      {/* ZSSK TEŽ Hegyi Vasút Kiemelt Kártya */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-12 border border-orange-500/30 shadow-2xl relative overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
                <Train className="w-3.5 h-3.5" />
                <span>Tátrai Elektromos Vasút (TEŽ) & Hegyi Vonatok</span>
              </span>
              <span className="text-xs text-sky-300 font-medium">
                🌲 Autó és téli parkolási stressz nélkül
              </span>
            </div>

            <h3 className="text-xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight text-center sm:text-left">
              Kényelmes utazás a Csorba-tóhoz és a Tátra csodáihoz
            </h3>

            <p
              lang="hu"
              className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4 text-justify [text-align:justify] [text-justify:inter-word] hyphens-auto [hyphens:auto] [-webkit-hyphens:auto] w-full"
            >
              A piros hegyi vasúttal (TEŽ) fűtött, panorámás vagonokban kirándulhatunk a hegyekbe. Közvetlen összeköttetést biztosít <strong>Poprád, Ótátrafüred (Starý Smokovec), Tátralomnic és a Csorba-tó (Štrbské Pleso)</strong> között, így nem kell a téli hegyi utakon vezetni vagy parkolóhelyet vadászni a fagyban.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-sky-300 font-medium">
                Poprád
              </span>
              <span className="text-slate-500">↔</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-sky-300 font-medium">
                Ótátrafüred (Starý Smokovec)
              </span>
              <span className="text-slate-500">↔</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-orange-500/40 text-orange-300 font-bold shadow-sm shadow-orange-500/20">
                🏔️ Csorba-tó (Štrbské Pleso)
              </span>
              <span className="text-slate-500">↔</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-sky-300 font-medium">
                Tátralomnic
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.zssk.sk/casove-listky/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 shadow-lg shadow-orange-500/25 transition-all flex items-center gap-2 group"
              >
                <span>ZSSK Tátrai bérletek & időszakos jegyek</span>
                <ExternalLink className="w-4 h-4 text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <span className="text-xs text-slate-400 font-medium">
                💡 1, 3 vagy 7 napos turistabérlettel korlátlanul utazhatunk az egész hálózaton
              </span>
            </div>
          </div>

          {/* Right Logo & Info badge */}
          <div className="flex flex-col items-center justify-center bg-slate-950/90 border border-orange-500/20 rounded-2xl p-6 lg:min-w-[270px] text-center self-center lg:self-stretch">
            <div className="bg-white px-5 py-3 rounded-xl shadow-md mb-4 flex items-center justify-center">
              <img
                src="/pictures/zssk-logo.svg"
                alt="ZSSK Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="text-xs font-bold text-white mb-1">Železničná spoločnosť Slovensko</div>
            <p className="text-[0.875rem] text-slate-400 leading-normal mb-3">
              Hivatalos szlovák vasúttársaság (TEŽ & OŽ hegyi vonalak)
            </p>
            <a
              href="https://www.zssk.sk/casove-listky/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-orange-400 hover:text-orange-300 font-semibold inline-flex items-center gap-1 transition-colors"
            >
              <span>zssk.sk/casove-listky</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "all"
              ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
              : "bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
          }`}
        >
          Összes program ({programs.length})
        </button>
        <button
          onClick={() => setActiveTab("outdoor")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "outdoor"
              ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
              : "bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
          }`}
        >
          🏔️ Havas kalandok & Panoráma
        </button>
        <button
          onClick={() => setActiveTab("family")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "family"
              ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
              : "bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
          }`}
        >
          👨‍👩‍👧‍👦 Családi & Beltéri szórakozás
        </button>
        <button
          onClick={() => setActiveTab("ski")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "ski"
              ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
              : "bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
          }`}
        >
          🛷 Szánkó & Téli sport
        </button>
      </div>

      {/* Quick Jump by Region */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
        <span className="text-xs text-slate-400 font-medium mr-1 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-sky-400" />
          <span>Térségek:</span>
        </span>
        {REGIONS.map((reg) => {
          const count = filteredPrograms.filter((p) => p.region === reg.id).length;
          if (count === 0) return null;
          return (
            <a
              key={reg.id}
              href={`#${reg.anchorId}`}
              className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 text-xs transition-all flex items-center gap-1.5"
            >
              <span>{reg.shortName}</span>
              <span className="text-[0.8125rem] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 font-mono">
                {count}
              </span>
            </a>
          );
        })}
      </div>

      {/* Program Groups by Region */}
      <div className="space-y-12">
        {REGIONS.map((region) => {
          const regionPrograms = filteredPrograms.filter((p) => p.region === region.id);
          if (regionPrograms.length === 0) return null;

          return (
            <div
              key={region.id}
              id={region.anchorId}
              className={`rounded-3xl border-2 ${region.borderColor} ${region.bgGradient} p-4 sm:p-7 shadow-xl transition-all duration-300 scroll-mt-28`}
            >
              {/* Region Header */}
              <div className="w-full mb-6 pb-4 border-b border-white/10">
                <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight w-full mb-2 text-center sm:text-left leading-snug">
                  {renderMobileFormattedTitle(region.name)}
                </h3>
                <p
                  lang="hu"
                  className="text-xs sm:text-sm text-slate-300 leading-relaxed w-full text-justify [text-align:justify] [text-justify:inter-word] hyphens-auto [hyphens:auto] [-webkit-hyphens:auto]"
                >
                  {region.subtitle}
                </p>
              </div>

              {/* Region Cards Grid */}
              <div
                className={`grid grid-cols-1 ${
                  regionPrograms.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
                } gap-6`}
              >
                {regionPrograms.map((program) => (
                  <div
                    key={program.id}
                    className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 bg-slate-950/70"
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 sm:gap-3 mb-3 text-center sm:text-left">
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border text-center ${program.badgeColor}`}>
                          {program.categoryLabel}
                        </span>
                        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 text-center">
                          <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span>{program.duration}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-3 mb-2">
                        <h4 className="text-base sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors text-center sm:text-left leading-snug w-full sm:w-auto">
                          {renderMobileFormattedTitle(program.title)}
                        </h4>
                        {program.logo && (
                          <div className="bg-white p-2 rounded-xl shadow-md border border-slate-200 shrink-0 flex items-center justify-center min-w-[90px] sm:min-w-[105px] h-12">
                            <img
                              src={program.logo}
                              alt={`${program.title} Logo`}
                              className="h-8 sm:h-9 w-auto max-w-[95px] sm:max-w-[110px] object-contain"
                            />
                          </div>
                        )}
                      </div>

                      <div className="flex items-start gap-1.5 text-xs font-medium text-amber-400/90 mb-3">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span className="leading-tight">{program.location}</span>
                      </div>

                      <p
                        lang="hu"
                        className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 text-justify [text-align:justify] [text-justify:inter-word] hyphens-auto [hyphens:auto] [-webkit-hyphens:auto] w-full"
                      >
                        {program.description}
                      </p>

                      {/* Route Info Box: Gyalogos megközelítés a TEŽ vasútállomástól */}
                      {program.routeInfo && (
                        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-sky-500/30 mb-4">
                          <div className="flex items-center gap-2.5 mb-2.5 text-sky-300 font-bold text-xs">
                            <Train className="w-4 h-4 shrink-0 text-sky-400" />
                            <span>Gyalogos útvonal a TEŽ vasútállomástól:</span>
                          </div>
                          <p
                            lang="hu"
                            className="text-xs text-slate-300 leading-relaxed text-justify [text-align:justify] [text-justify:inter-word] hyphens-auto [hyphens:auto] [-webkit-hyphens:auto] w-full"
                          >
                            {program.routeInfo}
                          </p>
                        </div>
                      )}

                      {/* Tip Box: Icon & title in one row, full width justified text in new row */}
                      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-4">
                        <div className="flex items-center gap-2.5 mb-2.5 text-amber-300 font-bold text-xs">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span>Tipp & jótanács:</span>
                        </div>
                        <p
                          lang="hu"
                          className="text-xs text-slate-300 leading-relaxed text-justify [text-align:justify] [text-justify:inter-word] hyphens-auto [hyphens:auto] [-webkit-hyphens:auto] w-full"
                        >
                          {program.tips}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    {(program.link || program.secondaryLink || program.videoUrl) && (
                      <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center sm:justify-start gap-2.5">
                        {program.videoUrl && (() => {
                          const isYt = program.videoUrl.includes("youtube.com") || program.videoUrl.includes("youtu.be");
                          return (
                            <button
                              type="button"
                              onClick={() => setSelectedVideo({ url: program.videoUrl!, title: program.title, localVideo: program.localVideo })}
                              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                isYt
                                  ? "bg-gradient-to-r from-red-500/25 via-rose-500/25 to-amber-500/25 hover:from-red-500/40 hover:via-rose-500/40 hover:to-amber-500/40 text-red-200 hover:text-white border-red-500/50 hover:border-red-400 animate-video-pulse-yt"
                                  : "bg-gradient-to-r from-pink-500/25 via-rose-500/25 to-purple-500/25 hover:from-pink-500/40 hover:via-rose-500/40 hover:to-purple-500/40 text-pink-200 hover:text-white border-pink-500/50 hover:border-pink-400 animate-video-pulse-ig"
                              }`}
                              title={`${program.title} videó megtekintése`}
                            >
                              <Play className={`w-3.5 h-3.5 shrink-0 ${isYt ? "fill-red-400 text-red-400" : "fill-pink-400 text-pink-400"} animate-pulse`} />
                              <span>Videó ({isYt ? "YouTube" : "Instagram"})</span>
                            </button>
                          );
                        })()}
                        {program.link && (
                          <a
                            href={program.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center text-center gap-1.5 text-xs font-semibold transition-all ${
                              program.isTicketLink
                                ? "px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 hover:text-amber-100 border border-amber-500/35 shadow-sm"
                                : "text-sky-400 hover:text-sky-200"
                            }`}
                          >
                            {program.isTicketLink && <Ticket className="w-3.5 h-3.5 shrink-0" />}
                            <span>{program.linkText || "Részletek és hivatalos oldal"}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          </a>
                        )}
                        {program.secondaryLink && (
                          <a
                            href={program.secondaryLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center text-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 hover:text-amber-100 border border-amber-500/35 transition-all shadow-sm"
                          >
                            <Ticket className="w-3.5 h-3.5 shrink-0" />
                            <span>{program.secondaryLinkText || "Jegyvásárlás"}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Video Modal for Programs (Rendered via Portal to break free from parent CSS transforms) */}
      {mounted && selectedVideo && typeof document !== "undefined" && createPortal((() => {
        const isYt = selectedVideo.url.includes("youtube.com") || selectedVideo.url.includes("youtu.be");
        const platformAction = isYt ? "Megnyitás YouTube-on" : "Megnyitás Instagramon";
        const hasLocalVideo = !!selectedVideo.localVideo;

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedVideo.title} videó`}
            className="fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className={`relative w-full max-w-[380px] sm:max-w-[420px] h-[86vh] sm:h-[88vh] max-h-[760px] aspect-[9/16] rounded-3xl overflow-hidden bg-black border ${
                isYt ? "border-red-500/40 shadow-2xl shadow-red-500/25" : "border-pink-500/40 shadow-2xl shadow-pink-500/25"
              } flex flex-col select-none animate-in zoom-in-95 duration-200`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dynamic Progress Line (for local video) */}
              {hasLocalVideo && (
                <div className="absolute top-0 inset-x-0 h-1 bg-white/10 z-50 overflow-hidden pointer-events-none">
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-300 transition-all duration-150 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {/* Top Bar with Program Title & Direct Link & Controls */}
              <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
                <a
                  href={selectedVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 hover:bg-black border border-white/20 backdrop-blur-md text-[0.875rem] transition-all shadow-lg group max-w-[calc(100%-85px)] truncate ${
                    isYt ? "text-red-200 hover:text-white hover:border-red-500/60" : "text-pink-200 hover:text-white hover:border-pink-500/60"
                  }`}
                  title={`${selectedVideo.title} – ${platformAction}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Sparkles className={`w-3.5 h-3.5 group-hover:rotate-12 transition-transform shrink-0 ${isYt ? "text-red-400" : "text-pink-400"}`} />
                  <span className="font-semibold tracking-wide truncate">{selectedVideo.title}</span>
                  <ExternalLink className={`w-3 h-3 text-slate-400 transition-colors ml-0.5 shrink-0 ${isYt ? "group-hover:text-red-300" : "group-hover:text-pink-300"}`} />
                </a>

                <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
                  {/* Sound Toggle (for local video) */}
                  {hasLocalVideo && (
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="p-2 rounded-full bg-black/85 hover:bg-slate-800 text-white border border-white/25 hover:border-pink-400 shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                      aria-label={isMuted ? "Hang bekapcsolása" : "Némítás"}
                      title={isMuted ? "Hang bekapcsolása" : "Némítás"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 text-slate-300" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-emerald-400" />
                      )}
                    </button>
                  )}

                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(null)}
                    className="p-2 rounded-full bg-black/85 hover:bg-rose-500 text-white border border-white/25 hover:border-rose-400 shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                    aria-label="Videó bezárása"
                    title="Bezárás (ESC)"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              {/* Video Content: Local HTML5 Video (starts muted & auto-plays) or YouTube Embed */}
              {hasLocalVideo ? (
                <div
                  className="w-full h-full relative bg-black cursor-pointer overflow-hidden flex items-center justify-center"
                  onClick={togglePlayPause}
                >
                  <video
                    ref={(el) => {
                      videoRef.current = el;
                      if (el) {
                        el.muted = isMuted;
                        el.defaultMuted = true;
                        el.play().then(() => setIsPlaying(true)).catch(() => {});
                      }
                    }}
                    key={selectedVideo.localVideo}
                    src={selectedVideo.localVideo}
                    autoPlay
                    playsInline
                    loop
                    muted={isMuted}
                    preload="auto"
                    onLoadedData={(e) => {
                      e.currentTarget.muted = isMuted;
                      e.currentTarget.play().then(() => setIsPlaying(true)).catch(() => {});
                    }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onTimeUpdate={handleTimeUpdate}
                    className="w-full h-full object-cover"
                  />

                  {/* Play/Pause Overlay Indicator on click */}
                  {!isPlaying && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none transition-opacity">
                      <div className="p-4 rounded-full bg-black/70 border border-white/30 text-white shadow-2xl">
                        <Play className="w-8 h-8 fill-white translate-x-0.5" />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-full relative bg-black flex items-center justify-center pt-11 pb-14">
                  <iframe
                    src={getEmbedUrl(selectedVideo.url)}
                    className="w-full h-full border-0 rounded-2xl bg-black"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    title={`${selectedVideo.title} videó`}
                  />
                </div>
              )}

              {/* Bottom Bar: Direct platform jump & Close */}
              <div className="absolute bottom-3 inset-x-3 z-30 flex items-center gap-2">
                <a
                  href={selectedVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 py-2 px-3 rounded-xl border text-xs transition-all text-center backdrop-blur-md font-semibold shadow-lg flex items-center justify-center gap-1.5 ${
                    isYt
                      ? "bg-red-600/90 hover:bg-red-600 border-red-500 text-white shadow-red-600/20"
                      : "bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 border-pink-400/50 text-white shadow-pink-500/20"
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{platformAction}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 hover:text-white transition-all cursor-pointer font-medium"
                >
                  Bezárás
                </button>
              </div>
            </div>
          </div>
        );
      })(), document.body)}
    </section>
  );
}
