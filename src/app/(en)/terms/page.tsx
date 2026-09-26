import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "terms");

export default function Page() {
  return <DocPage locale="en" doc="terms" />;
}
