import { Contact } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/ping/", "Ping", "Get in touch with Ali Rustem.");

export default function Page() {
  return <Contact />;
}
