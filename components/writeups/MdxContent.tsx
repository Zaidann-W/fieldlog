import { compileMDX } from "next-mdx-remote/rsc";
import { mdxComponents, mdxOptions } from "@/lib/mdx";

export async function MdxContent({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: mdxOptions,
    components: mdxComponents,
  });

  return content;
}
