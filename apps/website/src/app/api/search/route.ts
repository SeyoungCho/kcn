import { source } from "@/lib/source";
import { createFromSource } from "fumadocs-core/search/server";

// The search engine has no Korean language (naming one throws
// LANGUAGE_NOT_SUPPORTED), and its `multilingual` mode splits on hyphens, so a
// query like `t-flavored` matches every word starting with "t". Korean gets a
// custom tokenizer that applies the English rule to any script instead: split on
// everything except letters, marks, digits and `_` `'` `-`, then lowercase.
const separators = /[^\p{L}\p{M}\p{N}_'-]+/u;
const edgePunctuation = /^['-]+|['-]+$/g;

const koreanTokenizer = {
  language: "korean",
  normalizationCache: new Map<string, string>(),
  tokenize(raw: string): string[] {
    const tokens: string[] = [];
    for (const part of raw.toLowerCase().split(separators)) {
      const token = part.replace(edgePunctuation, "");
      if (token) tokens.push(token);
    }
    return tokens;
  },
};

export const { GET } = createFromSource(source, {
  // One search database per locale. A locale sets either a built-in `language`
  // or a custom `tokenizer`, never both.
  localeMap: {
    en: { language: "english" },
    ko: { tokenizer: koreanTokenizer },
  },
});
