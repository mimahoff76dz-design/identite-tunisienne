import type {Metadata} from "next";
import "./globals.css";
import {PreferencesProvider} from "./components/Preferences";
export const metadata:Metadata={title:"Sahwa | صحوة — La mémoire vivante de la société tunisienne",description:"Sahwa rassemble des pratiques familiales, des valeurs de respect, des récits de mémoire et des outils de dialogue pour toutes les générations tunisiennes."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body><PreferencesProvider>{children}</PreferencesProvider></body></html>}
