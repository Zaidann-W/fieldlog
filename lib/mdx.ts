import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { CodeBlock } from "@/components/writeups/CodeBlock";
import { ExternalLink } from "@/components/writeups/ExternalLink";
import { MdxTable } from "@/components/writeups/MdxTable";

export const mdxOptions: NonNullable<MDXRemoteProps["options"]> = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
      [
        rehypePrettyCode,
        {
          theme: "github-dark-default",
          keepBackground: false,
        },
      ],
    ],
  },
};

export const mdxComponents: NonNullable<MDXRemoteProps["components"]> = {
  a: ExternalLink,
  pre: CodeBlock,
  table: MdxTable,
};
