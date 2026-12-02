import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import ClientShell from "@/components/layout/ClientShell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "FreshCart — Fresh Neighborhood Groceries in 30 Minutes",
  description:
    "A fresh, light, friendly neighborhood grocery store delivering farm-picked vegetables, fruits, dairy, and daily staples in 30 minutes.",
  openGraph: {
    title: "FreshCart — Fresh Neighborhood Groceries in 30 Minutes",
    description:
      "Farm-fresh vegetables, seasonal fruits, morning A2 milk, and warm bakery delivered in 30 minutes.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased bg-bg text-ink">
        <StoreProvider>
          <ClientShell>{children}</ClientShell>
        </StoreProvider>
      </body>
    </html>
  );
}
