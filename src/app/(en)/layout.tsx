import "../globals.css";
import { inter, plexArabic } from "@/lib/fonts";

export { viewport } from "@/lib/viewport";

// English root layout. Arabic has its own root layout under (ar)/ar so each
// language gets the right <html lang dir> in the static HTML.
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${plexArabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
