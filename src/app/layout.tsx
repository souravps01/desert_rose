import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "Desert Rose General Trading LLC | Premium Food Distribution UAE",
  description:
    "Desert Rose General Trading LLC — premier frozen, chilled, and dry food distribution company in Ajman, UAE. Supplying restaurants, hotels, supermarkets, and retailers across the GCC region.",
  keywords:
    "food trading UAE, frozen food supplier Ajman, wholesale food distribution, general trading company UAE, Desert Rose Trading, chicken supplier UAE, seafood wholesale, Filipino food UAE",
  openGraph: {
    title: "Desert Rose General Trading LLC",
    description:
      "Premium frozen, chilled, and dry food distribution in the UAE.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
