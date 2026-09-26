import { DocPage } from "@/components/Pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "child-safety");

export default function Page() {
  return <DocPage locale="en" doc="child-safety" />;
}
