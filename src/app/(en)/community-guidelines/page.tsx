import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "community-guidelines");

export default function Page() {
  return <DocPage locale="en" doc="community-guidelines" />;
}
