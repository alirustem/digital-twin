import { Journey } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/journey/", "Journey", "Ali Rustem's work history, newest first.");

export default function Page() {
  return <Journey />;
}
