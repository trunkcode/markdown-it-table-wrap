/**
 * The part of a markdown-it instance the plugin uses. Typed loosely so it
 * works with markdown-it 14 (with @types/markdown-it) and markdown-it 15.
 */
export type MarkdownItLike = {
  renderer: {
    rules: object;
  };
};

export default function markdownitTableWrap (md: MarkdownItLike): void;
