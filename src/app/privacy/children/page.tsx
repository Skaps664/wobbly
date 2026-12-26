import { Doc } from "@/components/Doc";
import { docMeta, docs } from "@/lib/docs";

export const metadata = docMeta(docs.children, "/privacy/children");
export default function Page() {
  return <Doc doc={docs.children} />;
}
