/**
 * The part of a markdown-it instance the plugin uses. Typed loosely so it
 * works with markdown-it 14 (with @types/markdown-it) and markdown-it 15.
 */
export type MarkdownItLike = {
  renderer: {
    rules: object;
  };
};

type RendererRules = Record<string, () => string>;

export default function markdownitTableWrap (md: MarkdownItLike): void {
  const rules = md.renderer.rules as RendererRules;

  rules.table_open = function () {
    return '<div class="table-responsive"><table class="table table-striped">';
  }

  rules.table_close = function () {
    return '</table></div>';
  }
}
