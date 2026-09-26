import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "delete-account");

export default function Page() {
  return <DocPage locale="en" doc="delete-account" />;
}
