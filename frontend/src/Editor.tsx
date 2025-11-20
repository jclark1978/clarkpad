import React from "react";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true
});

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const Editor: React.FC<Props> = ({ value, onChange }) => {
  const rendered = md.render(value || "");

  return (
    <div className="editor-container">
      <div className="editor-split">
        <textarea
          className="editor editor-raw"
          value={value}
          placeholder="Write Markdown here..."
          onChange={e => onChange(e.target.value)}
        />
        <div
          className="editor editor-preview"
          dangerouslySetInnerHTML={{ __html: rendered }}
        />
      </div>
    </div>
  );
};
