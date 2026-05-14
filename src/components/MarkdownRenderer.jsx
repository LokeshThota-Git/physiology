function parseMarkdown(text) {
  const lines = text.trim().split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("### ")) {
      elements.push({ type: "h3", content: line.slice(4) });
    } else if (line.startsWith("## ")) {
      elements.push({ type: "h2", content: line.slice(3) });
    } else if (line.startsWith("| ")) {
      const tableLines = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      elements.push({ type: "table", lines: tableLines });
      continue;
    } else if (line.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push({ type: "ul", items });
      continue;
    } else if (line.startsWith("> ")) {
      elements.push({ type: "blockquote", content: line.slice(2) });
    } else if (line.trim() !== "") {
      elements.push({ type: "p", content: line });
    }
    i++;
  }

  return elements;
}

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export default function MarkdownRenderer({ text }) {
  const elements = parseMarkdown(text || "");

  return (
    <div className="markdown-content">
      {elements.map((el, idx) => {
        if (el.type === "h2") {
          return <h2 key={idx}>{el.content}</h2>;
        }
        if (el.type === "h3") {
          return <h3 key={idx}>{el.content}</h3>;
        }
        if (el.type === "p") {
          return <p key={idx}>{renderInline(el.content)}</p>;
        }
        if (el.type === "blockquote") {
          return (
            <blockquote key={idx}>
              <p>{renderInline(el.content)}</p>
            </blockquote>
          );
        }
        if (el.type === "ul") {
          return (
            <ul key={idx}>
              {el.items.map((item, itemIdx) => (
                <li key={itemIdx}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (el.type === "table") {
          const rows = el.lines.filter((l) => !l.match(/^\|[-\s|]+\|$/));
          const headers =
            rows[0]
              ?.split("|")
              .filter((cell) => cell.trim())
              .map((cell) => cell.trim()) || [];
          const body = rows.slice(1).map((row) =>
            row
              .split("|")
              .filter((cell) => cell.trim())
              .map((cell) => cell.trim()),
          );
          return (
            <div key={idx} className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    {headers.map((header, hi) => (
                      <th key={hi}>{renderInline(header)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci}>{renderInline(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
