import { Credentials } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/certificates/", "Certificates", "Ali Rustem's certifications.");

export default function Page() {
  return <Credentials />;
}
