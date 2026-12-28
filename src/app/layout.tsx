import "./globals.css";
import Navbar from "../components/Navbar";
export default function RootLayout({children,}: {children: React.ReactNode;}) 
{
  return (
    <html lang="fr">
      <body>
        <header><Navbar/></header>

        <main>{children}</main>

        <footer>Footer</footer>
      </body>
    </html>
  );
}