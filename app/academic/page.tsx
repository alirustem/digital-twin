import { Academic } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/academic/", "Academic", "Ali Rustem's degrees, dissertations and publication.");

export default function Page() {
  return <Academic />;
}
