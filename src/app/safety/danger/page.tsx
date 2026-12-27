import { Doc } from "@/components/Doc";
import { docMeta, docs } from "@/lib/docs";

export const metadata = docMeta(docs.danger, "/safety/danger");
export default function Page() {
  return <Doc doc={docs.danger} />;
}
