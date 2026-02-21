function convertMarkdown() {
  const inputEl = document.getElementById("markdown-input");
  let text = inputEl.value;

  // Normalize newlines
  text = text.replace(/\r\n?/g, "\n");

 
  text = text.replace(/^[ \t]*>\s+(.+)$/gm, "<blockquote>$1</blockquote>");

 
  text = text.replace(/^[ \t]*###\s+(.+)$/gm, "<h3>$1</h3>");
  text = text.replace(/^[ \t]*##\s+(.+)$/gm, "<h2>$1</h2>");
  text = text.replace(/^[ \t]*#\s+(.+)$/gm, "<h1>$1</h1>");

  
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');

  // Links
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  
  text = text.replace(/(?<!\*)\*([^\n*]+?)\*/g, "<em>$1</em>");
  text = text.replace(/(?<!_)_([^\n_]+?)_/g, "<em>$1</em>");

  
  text = text.replace(/\*\*([^\n]+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/__([^\n]+?)__/g, "<strong>$1</strong>");

 
  text = text.replace(/\n/g, "");

  return text;
}


const md = document.getElementById("markdown-input");
const htmlOut = document.getElementById("html-output");
const preview = document.getElementById("preview");

md.addEventListener("input", () => {
  const html = convertMarkdown();


  htmlOut.textContent = html;

  // Rendered preview
  preview.innerHTML = html;
});
