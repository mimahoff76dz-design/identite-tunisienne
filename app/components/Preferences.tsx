"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
import type {Lang} from "../data/sahwa";
type Preferences={lang:Lang;setLang:(v:Lang)=>void;dark:boolean;setDark:(v:boolean)=>void};
const Context=createContext<Preferences|null>(null);
export function PreferencesProvider({children}:{children:ReactNode}){const [lang,setLang]=useState<Lang>("fr"),[dark,setDark]=useState(false),[ready,setReady]=useState(false);useEffect(()=>{try{const l=localStorage.getItem("sahwa-lang");if(l==="fr"||l==="ar"||l==="en")setLang(l);setDark(localStorage.getItem("sahwa-theme")==="dark")}catch{}setReady(true)},[]);useEffect(()=>{if(!ready)return;document.documentElement.dataset.theme=dark?"dark":"light";document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";try{localStorage.setItem("sahwa-lang",lang);localStorage.setItem("sahwa-theme",dark?"dark":"light")}catch{}},[lang,dark,ready]);return <Context.Provider value={{lang,setLang,dark,setDark}}>{children}</Context.Provider>}
export function usePreferences(){const value=useContext(Context);if(!value)throw new Error("usePreferences must be used inside PreferencesProvider");return value}
