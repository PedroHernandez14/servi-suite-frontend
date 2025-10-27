import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "react-datepicker/dist/react-datepicker.css";
import "../output.css";
import {AuthProvider, AuthContext} from "../../context/AuthProvider";
import {useContext} from "react";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Módulo de extensión",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
      <AuthProvider>
        <html lang="en">
        <body className={montserrat.className}>{children}</body>
        </html>
      </AuthProvider>

  );
}
