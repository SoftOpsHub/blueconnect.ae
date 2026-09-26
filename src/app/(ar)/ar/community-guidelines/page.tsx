import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "community-guidelines");

export default function Page() {
  return <DocPage locale="ar" doc="community-guidelines" />;
}
