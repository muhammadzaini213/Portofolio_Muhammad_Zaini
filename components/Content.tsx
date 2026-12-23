import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Konten dari editor admin berupa HTML, sedangkan konten seed berupa Markdown. */
export function Content({ content, className = "" }: { content: string; className?: string }) {
  if (content.trimStart().startsWith("<")) {
    return (
      <article
        className={`prose-content ${className}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <article className={`prose-content ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}
