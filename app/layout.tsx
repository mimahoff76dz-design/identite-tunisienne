import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata = {title:"Identité tunisienne | الهوية التونسية",description:"Un espace de mémoire, de transmission et de débat pour toutes les Tunisiennes et tous les Tunisiens."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="fr"><body>{children}</body></html>; }