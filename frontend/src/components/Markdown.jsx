import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Note bodies are user content. Raw HTML is not rendered (react-markdown escapes it
// without rehype-raw), and only http(s) links become clickable.
function isSafeHref(href) {
  try {
    const url = new URL(href);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

const components = {
  a({ href, children }) {
    if (!isSafeHref(href)) return <span>{children}</span>;
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline underline-offset-2">
        {children}
      </a>
    );
  },
  img({ alt }) {
    return <span>{alt}</span>;
  },
};

export default function Markdown({ children }) {
  return (
    <div className="space-y-3 text-sm leading-6 text-slate-700 [&_blockquote]:border-l-2 [&_blockquote]:border-slate-300 [&_blockquote]:pl-3 [&_blockquote]:text-slate-500 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_h1]:text-lg [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_td]:border-b [&_td]:border-slate-100 [&_td]:py-1 [&_th]:border-b [&_th]:border-slate-200 [&_th]:py-1 [&_th]:text-left [&_table]:w-full [&_table]:border-collapse [&_ul]:list-disc [&_ul]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children ?? ''}
      </ReactMarkdown>
    </div>
  );
}
