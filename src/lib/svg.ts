// Prepare an inline SVG string: set its accessible name and let CSS size it.
const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function inlineSvg(svg: string, label: string, className = ''): string {
  return svg.replace(/^\s*<svg\b([^>]*)>/, (_, attrs: string) => {
    const kept = attrs
      .replace(/\s(width|height|aria-label|role|class)="[^"]*"/g, '')
      .trim();
    const cls = className ? ` class="${escapeAttr(className)}"` : '';
    return `<svg ${kept}${cls} role="img" aria-label="${escapeAttr(label)}">`;
  });
}
