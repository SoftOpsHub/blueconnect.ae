import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "delete-account");

export default function Page() {
  return <DocPage locale="ar" doc="delete-account" />;
}
