"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {Moon,Sun,Globe2,Menu,X,ArrowUpRight} from "lucide-react";
import {usePreferences} from "./Preferences";

const nav:Array<[string,{fr:string;ar:string;en:string}]>=[
["/",{fr:"Accueil",ar:"الرئيسية",en:"Home"}],
["/#piliers",{fr:"Les piliers",ar:"الركائز",en:"Pillars"}],
["/bibliotheque",{fr:"Bibliothèque",ar:"المكتبة",en:"Library"}],
["/outils",{fr:"Outils",ar:"الأدوات",en:"Tools"}],
["/#aide",{fr:"Aide et sécurité",ar:"المساعدة والحماية",en:"Help & safety"}],
["/#defi",{fr:"Défi 7 jours",ar:"تحدي 7 أيام",en:"7-day challenge"}],
["/tests",{fr:"Tests du foyer",ar:"اختبارات الأسرة",en:"Family assessments"}],
["/forum",{fr:"Forum",ar:"المنتدى",en:"Forum"}]
];

export function SiteHeader(){
 const {lang,setLang,dark,setDark}=usePreferences();
 const [menuOpen,setMenuOpen]=useState(false);
 const headerRef=useRef<HTMLElement>(null);
 const pathname=usePathname();
 const ar=lang==="ar";
 const labels={open:ar?"فتح القائمة":lang==="en"?"Open menu":"Ouvrir le menu",close:ar?"إغلاق القائمة":lang==="en"?"Close menu":"Fermer le menu"};
 useEffect(()=>{
  if(!menuOpen)return;
  const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setMenuOpen(false)};
  const onPointer=(event:PointerEvent)=>{if(headerRef.current&&!headerRef.current.contains(event.target as Node))setMenuOpen(false)};
  document.addEventListener("keydown",onKey);
  document.addEventListener("pointerdown",onPointer);
  const previous=document.body.style.overflow;
  document.body.style.overflow="hidden";
  return ()=>{document.removeEventListener("keydown",onKey);document.removeEventListener("pointerdown",onPointer);document.body.style.overflow=previous};
 },[menuOpen]);
 useEffect(()=>{setMenuOpen(false)},[pathname]);
 return <header ref={headerRef} className="sahwa-header">
  <Link href="/" className="sahwa-brand" aria-label="Sahwa — accueil">
   <span className="brand-mark">صحوة</span><span className="brand-name">Sahwa</span>
  </Link>
  <nav id="sahwa-navigation" className={`sahwa-nav ${menuOpen?"is-open":""}`} aria-label={ar?"التنقل الرئيسي":"Navigation principale"} aria-hidden={!menuOpen&&typeof window!=="undefined"&&window.matchMedia("(max-width: 1024px)").matches}>
   {nav.map(([href,title])=><Link key={href} href={href} onClick={()=>setMenuOpen(false)} aria-current={pathname===href?"page":undefined}>{title[lang]||title.fr}<ArrowUpRight className="nav-link-arrow" size={13}/></Link>)}
  </nav>
  <div className="header-actions">
   <label className="lang-select"><Globe2 size={16}/><select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value as "fr"|"ar"|"en")}><option value="fr">FR</option><option value="ar">عربي</option><option value="en">EN</option></select></label>
   <button className="theme-toggle" onClick={()=>setDark(!dark)} aria-label={dark?(ar?"تفعيل الوضع الفاتح":"Activer le thème clair"):(ar?"تفعيل الوضع الداكن":"Activer le thème sombre")}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
   <button type="button" className="mobile-menu-toggle" aria-label={menuOpen?labels.close:labels.open} aria-expanded={menuOpen} aria-controls="sahwa-navigation" onClick={()=>setMenuOpen(v=>!v)}><span className="menu-toggle-label">{menuOpen?(ar?"إغلاق":lang==="en"?"Close":"Fermer"):(ar?"القائمة":lang==="en"?"Menu":"Menu")}</span>{menuOpen?<X size={21}/>:<Menu size={22}/>}</button>
  </div>
 </header>
}

export function SiteFooter(){const {lang}=usePreferences();return <footer className="sahwa-footer"><div><b>صحوة · Sahwa</b><p>{lang==="ar"?"ذاكرة عملية وقيم تبني الحياة المشتركة.":"Mémoire vivante, pratiques et valeurs pour une vie commune plus juste."}</p></div><div className="footer-links"><Link href="/bibliotheque">Bibliothèque</Link><Link href="/outils">Outils</Link><Link href="/tests">Évaluations</Link><Link href="/forum">Forum</Link></div><small>© {new Date().getFullYear()} Sahwa · {lang==="ar"?"مشروع مدني مستقل":"Projet citoyen indépendant"}</small></footer>}

export function Cartoon({variant=0}:{variant?:number}){
 const scene=((variant%4)+4)%4;
 const label=["Une famille échange autour d'une table","Un couple dialogue calmement","Une grand-mère transmet un récit","Un voisinage partage un geste solidaire"][scene];
 return <div className={`cartoon-frame sahwa-art scene-${scene}`}>
 <svg viewBox="0 0 520 330" role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="sahwa-sky" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f9e9c9"/><stop offset="1" stopColor="#f4d9b8"/></linearGradient>
  <linearGradient id="sahwa-blue" x1="0" x2="1"><stop stopColor="#0b5678"/><stop offset="1" stopColor="#2c88a4"/></linearGradient>
  <linearGradient id="sahwa-terracotta" x1="0" x2="1"><stop stopColor="#ad493d"/><stop offset="1" stopColor="#d56c52"/></linearGradient>
  <pattern id="sahwa-tile" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 2L20 11 11 20 2 11Z" fill="none" stroke="#d2ad76" strokeWidth="1.2" opacity=".55"/></pattern>
  <filter id="sahwa-soft"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 <rect width="520" height="330" rx="24" fill="url(#sahwa-sky)"/>
 <circle cx="420" cy="62" r="43" fill="#fff6d9" opacity=".88"/>
 <path d="M0 246Q110 220 210 244T520 238V330H0Z" fill="#d6b17d"/>
 <path d="M0 270H520V330H0Z" fill="url(#sahwa-tile)" opacity=".65"/>
 <path d="M28 228V88Q28 38 79 38H155Q206 38 206 88V228Z" fill="#f8f2e6" stroke="#d8c7a5" strokeWidth="4"/>
 <path d="M52 226V98Q52 61 87 61H147Q181 61 181 98V226Z" fill="#1b6889"/>
 <path d="M68 225V111Q68 80 97 80H138Q165 80 165 111V225Z" fill="#2c87a2"/>
 <path d="M52 220H181" stroke="#f6e4c5" strokeWidth="7"/>
 <path d="M0 245Q30 210 56 245M4 238Q24 207 42 232" stroke="#527b51" strokeWidth="7" fill="none" strokeLinecap="round"/>
 <path d="M15 212Q0 179 27 164Q42 196 15 212M33 220Q38 185 69 186Q61 215 33 220" fill="#63885c"/>
 {scene===0&&<>
  <ellipse cx="290" cy="266" rx="155" ry="20" fill="#9f7656" opacity=".23" filter="url(#sahwa-soft)"/>
  <path d="M205 230Q205 184 261 184Q317 184 317 230V267H205Z" fill="#ad5a45"/>
  <path d="M196 269H330L315 284H209Z" fill="#80523e"/>
  <g transform="translate(212 73)"><path d="M-6 65Q-7 26 24 26Q55 26 56 65V137H-6Z" fill="#24769a"/><circle cx="24" cy="4" r="25" fill="#c98261"/><path d="M0 -4Q-6 -37 25 -34Q53 -30 50 1Q31 -18 2 0" fill="#e6dfd2"/><path d="M14 13Q25 22 36 12" fill="none" stroke="#74483a" strokeWidth="3" strokeLinecap="round"/></g>
  <g transform="translate(335 88)"><path d="M-6 64Q-5 29 23 29Q52 29 53 64V133H-6Z" fill="#d3a044"/><circle cx="23" cy="4" r="23" fill="#d99b70"/><path d="M0 -1Q-2 -29 25 -29Q47 -24 48 -2L39 -9Q17 -17 1 3" fill="#302d2b"/><path d="M15 12Q23 18 33 12" fill="none" stroke="#704438" strokeWidth="2.6"/></g>
  <g transform="translate(270 125)"><path d="M-20 58Q-20 34 0 34Q21 34 21 58V104H-20Z" fill="#c64f4c"/><circle cy="9" r="18" fill="#d99c78"/><path d="M-18 5Q-20 -17 1 -15Q19 -12 17 7" fill="#392f2e"/></g>
  <path d="M265 166Q286 145 306 165" stroke="#fff5e1" strokeWidth="5" fill="none" strokeLinecap="round"/>
  <path d="M145 244Q268 220 390 244L378 264Q265 282 158 264Z" fill="#a96c48" stroke="#744f3b" strokeWidth="4"/>
  <path d="M176 252Q263 241 360 252" stroke="#e8bd7e" strokeWidth="5" fill="none"/>
  <ellipse cx="265" cy="245" rx="27" ry="12" fill="#fff3d6" stroke="#2f748c" strokeWidth="3"/>
  <path d="M251 239Q265 230 279 239V247Q265 255 251 247Z" fill="#c65d42"/>
  <path d="M264 228Q270 217 274 228" fill="none" stroke="#fff" strokeWidth="3"/>
 </>}
 {scene===1&&<>
  <path d="M225 246Q230 194 282 194Q335 194 340 246V278H225Z" fill="#286f91"/>
  <path d="M370 246Q374 192 425 192Q474 192 480 246V278H370Z" fill="#b84d52"/>
  <g transform="translate(282 106)"><circle cx="0" cy="0" r="30" fill="#c98564"/><path d="M-30 -3Q-26 -42 5 -36Q31 -31 30 -3Q9 -21 -22 0" fill="#2b2828"/><path d="M-7 11Q2 21 12 11" stroke="#653b35" strokeWidth="3" fill="none" strokeLinecap="round"/></g>
  <g transform="translate(425 106)"><circle cx="0" cy="0" r="30" fill="#d99b73"/><path d="M-31 -4Q-24 -42 5 -37Q33 -32 31 2L20 -8Q-4 -22 -25 3" fill="#342d2c"/><path d="M-8 11Q2 20 13 11" stroke="#653b35" strokeWidth="3" fill="none" strokeLinecap="round"/></g>
  <path d="M320 45Q320 25 341 25H420Q442 25 442 45V78Q442 96 424 96H380L358 113V96H341Q320 96 320 78Z" fill="#fffaf0" stroke="#2c7389" strokeWidth="4"/>
  <path d="M350 62Q360 50 371 62T392 62T413 62" fill="none" stroke="#c45b50" strokeWidth="4" strokeLinecap="round"/>
  <path d="M344 160C331 144 310 162 344 185C377 163 357 144 344 160Z" fill="#cb5156"/>
  <path d="M208 284Q346 264 496 284" stroke="#8e654b" strokeWidth="8" strokeLinecap="round"/>
 </>}
 {scene===2&&<>
  <path d="M245 238Q245 186 303 186Q357 186 359 238V276H245Z" fill="#c45a45"/>
  <path d="M370 244Q372 206 412 206Q452 206 455 244V280H370Z" fill="#24769a"/>
  <g transform="translate(306 95)"><circle cx="0" cy="0" r="34" fill="#c98768"/><path d="M-34 -7Q-30 -48 2 -42Q33 -35 33 -5Q16 -24 -25 -1" fill="#f1e6d2"/><path d="M-20 -16Q-5 -34 20 -17" stroke="#e5dbc8" strokeWidth="10" fill="none"/><path d="M-12 13Q0 24 14 12" stroke="#75493c" strokeWidth="3" fill="none" strokeLinecap="round"/></g>
  <g transform="translate(411 145)"><circle cx="0" cy="0" r="24" fill="#d99c78"/><path d="M-24 -6Q-20 -35 2 -32Q25 -28 25 -5L12 -14Q-4 -20 -22 0" fill="#302a28"/><path d="M-8 10Q0 17 9 10" stroke="#704438" strokeWidth="2.5" fill="none"/></g>
  <path d="M280 178L389 185L380 214L272 207Z" fill="#fff2d4" stroke="#a6784f" strokeWidth="4"/>
  <path d="M291 185L368 190" stroke="#347b8f" strokeWidth="3"/>
  <path d="M294 197Q332 185 365 201" stroke="#c55b4c" strokeWidth="3" fill="none"/>
  <path d="M248 43Q248 22 269 22H389Q411 22 411 43V70Q411 88 392 88H335L315 105V88H269Q248 88 248 70Z" fill="#fffaf0" stroke="#ad784c" strokeWidth="4"/>
  <path d="M279 55Q301 42 321 55T365 55" fill="none" stroke="#2c7389" strokeWidth="4" strokeLinecap="round"/>
 </>}
 {scene===3&&<>
  <circle cx="292" cy="119" r="54" fill="#e4c890"/>
  <path d="M228 254Q230 204 284 204Q337 204 340 254V283H228Z" fill="#26738f"/>
  <path d="M366 255Q367 213 408 213Q450 213 451 255V283H366Z" fill="#ce6b4e"/>
  <g transform="translate(286 111)"><circle cx="0" cy="0" r="27" fill="#ce8a69"/><path d="M-28 -7Q-23 -38 3 -34Q29 -30 28 -2Q10 -16 -24 3" fill="#302d2b"/><path d="M-9 10Q0 17 11 10" stroke="#71483b" strokeWidth="3" fill="none"/></g>
  <g transform="translate(411 157)"><circle cx="0" cy="0" r="22" fill="#d99b73"/><path d="M-22 -5Q-16 -31 5 -28Q25 -22 21 -1" fill="#e9e0ce"/><path d="M-7 8Q0 14 8 7" stroke="#71483b" strokeWidth="2.5" fill="none"/></g>
  <path d="M213 179Q257 145 294 178L278 212Q245 224 213 198Z" fill="#d6a047" stroke="#845b3f" strokeWidth="4"/>
  <path d="M236 180Q253 165 272 180" stroke="#fff0ca" strokeWidth="4" fill="none"/>
  <path d="M339 168Q363 146 383 168L373 189Q352 199 339 168Z" fill="#fff0d0" stroke="#397b85" strokeWidth="3"/>
  <path d="M353 167Q360 157 369 167" stroke="#c45b50" strokeWidth="3" fill="none"/>
  <path d="M198 284Q322 268 474 284" stroke="#8e654b" strokeWidth="8" strokeLinecap="round"/>
 </>}
 <path d="M465 230Q483 202 497 220Q512 237 490 252" fill="none" stroke="#59835a" strokeWidth="7" strokeLinecap="round"/>
 <path d="M482 222Q463 199 477 187Q497 195 482 222M491 234Q505 213 517 220Q513 241 491 234" fill="#6c9562"/>
 <path d="M38 285Q59 266 79 285M29 298Q55 280 85 298" stroke="#b17a4e" strokeWidth="4" fill="none" strokeLinecap="round"/>
 <circle cx="106" cy="280" r="5" fill="#c45a4b"/><circle cx="120" cy="292" r="4" fill="#e2aa47"/><circle cx="94" cy="296" r="4" fill="#2c7890"/>
 </svg>
 </div>
}
