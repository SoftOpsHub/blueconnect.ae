import { HomePage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar");

export default function Page() {
  return <HomePage locale="ar" />;
}
