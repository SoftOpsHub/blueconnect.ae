import { SupportPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "support");

export default function Page() {
  return <SupportPage locale="en" />;
}
