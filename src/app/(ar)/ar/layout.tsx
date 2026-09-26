import "../../globals.css";
import { inter, plexArabic } from "@/lib/fonts";

export { viewport } from "@/lib/viewport";

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${plexArabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
