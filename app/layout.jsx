import "./globals.css";
import localFont from "next/font/local";

import LanguageWrapper from "./LanguageWrapper"; 
import Navbar from "../components/navbar/Navbar";
import LanguageSwitcher from "../components/lang/LanguageSwitcher";
import Footer from "../components/footer/Footer";

const abeezee = localFont({
  src: [
    {
      path: "../public/fonts/ABeeZee-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-abeezee",
});

export const metadata = {
  title: "Polskamp",
  description: "Polskamp Meat Industry",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={abeezee.variable}>
      <body>
        <LanguageWrapper>
          <LanguageSwitcher />
          <Navbar />
          {children}
          <Footer />
        </LanguageWrapper>
      </body>
    </html>
  );
}
