import { Doc } from "@/components/Doc";
import { docMeta, docs } from "@/lib/docs";

export const metadata = docMeta(docs.deletion, "/delete-data");
export default function Page() {
  return <Doc doc={docs.deletion} />;
}
