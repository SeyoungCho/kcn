import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { remarkStructureDefaultOptions } from "fumadocs-core/mdx-plugins/remark-structure";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";

// You can customize Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {
    remarkNpmOptions: {
      persist: {
        id: "package-manager",
      },
    },
    remarkStructureOptions: {
      // fumadocs-core 16.19+ keeps every JSX element in search records by
      // default. Limit it to the built-in set (File, TypeTable, Callout, Card)
      // so `<Preview />` embeds don't show up as search results.
      filterElement: remarkStructureDefaultOptions.filterElement,
    },
  },
});
