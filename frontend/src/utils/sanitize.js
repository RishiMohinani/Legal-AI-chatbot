import DOMPurify from "dompurify";
import { marked } from "marked";

const ALLOWED_TAGS = ["b", "i", "strong", "em", "p", "br", "ul", "ol", "li", "code", "pre", "h1", "h2", "h3", "h4", "blockquote", "hr", "table", "thead", "tbody", "tr", "th", "td"];

// AI replies are markdown: render to HTML, then strip anything outside the allowlist
export const renderMarkdown = (markdown) =>
  DOMPurify.sanitize(marked.parse(markdown, { async: false }), { ALLOWED_TAGS });
