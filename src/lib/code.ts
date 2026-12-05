// Minimal highlighting for the illustrative code on the Framework page.
// Returns escaped HTML for use with set:html inside <pre><code>.

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (cls: string, text: string) => `<span class="${cls}">${escape(text)}</span>`;

const TS_TOKEN = /(\/\/.*$)|('(?:[^'\\]|\\.)*')|\b(test|async|const|await)\b/g;

export function highlightTs(code: string): string {
  return code
    .split('\n')
    .map((line) => {
      let out = '';
      let last = 0;
      for (const m of line.matchAll(TS_TOKEN)) {
        out += escape(line.slice(last, m.index));
        const [text, comment, str] = m;
        out += span(comment ? 'c-comment' : str ? 'c-string' : 'c-keyword', text);
        last = m.index + text.length;
      }
      return out + escape(line.slice(last));
    })
    .join('\n');
}

/** Repo tree: "# ..." lines and notes after two or more spaces are comments. */
export function highlightTree(tree: string): string {
  return tree
    .split('\n')
    .map((line) => {
      if (line.trimStart().startsWith('#')) return span('c-comment', line);
      const m = line.match(/^(.*\S)(\s{2,})(\S.*)$/);
      return m ? `${escape(m[1] ?? '')}${m[2] ?? ''}${span('c-comment', m[3] ?? '')}` : escape(line);
    })
    .join('\n');
}
