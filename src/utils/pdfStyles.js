export const PDF_DOC_STYLES = `
  .pdf-doc { color: #1e293b; }

  .pdf-doc h1 { font-size: 24px; color: #6d28d9; margin: 0 0 16px; line-height: 1.4; }
  .pdf-doc h2 { font-size: 19px; color: #7c3aed; margin: 22px 0 10px; padding-left: 10px; border-left: 4px solid #7c3aed; }
  .pdf-doc h3 { font-size: 16px; color: #0891b2; margin: 18px 0 8px; }

  .pdf-doc p { margin: 0 0 14px; line-height: 1.75; }

  .pdf-doc strong { color: #6d28d9; font-weight: 700; }
  .pdf-doc em { color: #0e7490; font-style: italic; }
  .pdf-doc u { text-decoration-color: #f97316; }

  .pdf-doc a { color: #2563eb; text-decoration: underline; }

  .pdf-doc ul, .pdf-doc ol { margin: 0 0 16px; padding-left: 22px; }
  .pdf-doc li { margin-bottom: 6px; color: #1e293b; }

  .pdf-doc blockquote {
    border-left: 4px solid #f97316;
    background: #fff7ed;
    color: #9a3412;
    padding: 10px 16px;
    margin: 16px 0;
    border-radius: 0 10px 10px 0;
    font-style: italic;
  }

  .pdf-doc pre {
    background: #1e1b2e;
    color: #e2e8f0;
    padding: 16px 18px;
    border-radius: 12px;
    overflow-x: auto;
    margin: 18px 0;
    border: 1px solid #7c3aed55;
    font-family: "Courier New", monospace;
    font-size: 13px;
    line-height: 1.65;
  }

  .pdf-doc pre code {
    color: #a5f3fc;
    background: transparent;
    padding: 0;
  }

  .pdf-doc :not(pre) > code {
    background: #ede9fe;
    color: #6d28d9;
    padding: 2px 7px;
    border-radius: 5px;
    font-family: "Courier New", monospace;
    font-size: 0.9em;
  }

  .pdf-doc img {
    max-width: 100%;
    border-radius: 12px;
    margin: 18px 0;
    box-shadow: 0 6px 18px rgba(109, 40, 217, 0.15);
  }

  .pdf-doc hr {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 24px 0;
  }
`;