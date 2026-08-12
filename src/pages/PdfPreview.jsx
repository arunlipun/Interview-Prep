// import { ArrowLeft, Download } from "lucide-react";
// import { useNavigate, useParams } from "react-router-dom";
// import { useRef, useState } from "react";
// import jsPDF from "jspdf";
// import { useKnowledge } from "../context/KnowledgeContext";

// const PdfPreview = () => {
//   const { questionId } = useParams();
//   const navigate = useNavigate();
//   const { currentUser } = useKnowledge();
//   const printRef = useRef(null);
//   const [downloading, setDownloading] = useState(false);

//   const question = currentUser?.questions?.find((q) => q.id === questionId);

//   const downloadPdf = async () => {
//     if (!printRef.current) return;
//     setDownloading(true);

//     const doc = new jsPDF("p", "pt", "a4");

//     await doc.html(printRef.current, {
//       margin: [30, 30, 30, 30],
//       autoPaging: "text",
//       width: 535,
//       windowWidth: 800,
//       callback: (pdf) => {
//         pdf.save(`${question.question.slice(0, 40).replace(/\s+/g, "_")}.pdf`);
//         setDownloading(false);
//       },
//     });
//   };

//   if (!question) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
//         Question not found.
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 px-4 py-4 backdrop-blur">
//         <div className="mx-auto flex max-w-3xl items-center justify-between">
//           <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white">
//             <ArrowLeft size={18} /> Back
//           </button>
//           <button
//             onClick={downloadPdf}
//             disabled={downloading}
//             className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60"
//           >
//             <Download size={16} />
//             {downloading ? "Generating..." : "Download PDF"}
//           </button>
//         </div>
//       </header>

//       <main className="mx-auto max-w-3xl px-4 py-10">
//         {/* Hidden-from-app-theme, print-styled node that jsPDF captures */}
//         <div
//           ref={printRef}
//           style={{
//             width: "800px",
//             padding: "50px",
//             background: "#ffffff",
//             color: "#1a1a1a",
//             fontFamily: "Georgia, 'Times New Roman', serif",
//           }}
//         >
//           <div style={{ fontSize: 12, fontWeight: "bold", letterSpacing: 2, color: "#c2410c", marginBottom: 8 }}>
//             QUESTION
//           </div>
//           <h1 style={{ fontSize: 24, color: "#c2410c", marginBottom: 24, lineHeight: 1.4 }}>
//             {question.question}
//           </h1>
//           <div style={{ borderTop: "1px solid #eee", marginBottom: 24 }} />
//           <div
//             style={{ fontSize: 14, lineHeight: 1.8 }}
//             dangerouslySetInnerHTML={{ __html: question.answer || "<i>No answer added.</i>" }}
//           />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default PdfPreview;

import { ArrowLeft, Download, FileText } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useRef, useState } from "react";
import jsPDF from "jspdf";
import { useKnowledge } from "../context/KnowledgeContext";
import { PDF_DOC_STYLES } from "../utils/pdfStyles";

const PdfPreview = () => {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useKnowledge();
  const printRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const question = currentUser?.questions?.find((q) => q.id === questionId);

  const downloadPdf = async () => {
    if (!printRef.current) return;
    setDownloading(true);

    const doc = new jsPDF("p", "pt", "a4");

    await doc.html(printRef.current, {
      margin: [24, 24, 24, 24],
      autoPaging: "text",
      width: 547,
      windowWidth: 800,
      callback: (pdf) => {
        pdf.save(`${question.question.slice(0, 40).replace(/\s+/g, "_")}.pdf`);
        setDownloading(false);
      },
    });
  };

  if (!question) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Question not found.
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* AMBIENT BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 px-4 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={18} /> Back
          </button>

          <div className="flex items-center gap-2">
            <FileText size={14} className="text-violet-400" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              pdf_preview
            </span>
          </div>

          <button
            onClick={downloadPdf}
            disabled={downloading}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(139,92,246,0.25)] transition hover:shadow-[0_0_28px_rgba(139,92,246,0.4)] disabled:opacity-60"
          >
            <Download size={16} />
            {downloading ? "Generating..." : "Download PDF"}
          </button>
        </div>
      </header>

      {/* PREVIEW STAGE */}
      <main className="relative mx-auto max-w-3xl px-4 py-10">
        <div className="overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
          {/* This exact node is what jsPDF captures — style it to look good both on screen and in PDF */}
          <div
            ref={printRef}
            style={{
              width: "800px",
              minHeight: "400px",
              background: "#ffffff",
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            <style>{PDF_DOC_STYLES}</style>

            {/* Gradient banner */}
            <div
              style={{
                background: "linear-gradient(135deg, #6d28d9 0%, #7c3aed 45%, #06b6d4 100%)",
                padding: "36px 50px",
                color: "#ffffff",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  opacity: 0.85,
                  marginBottom: 10,
                }}
              >
                {currentUser?.name || "My"}'s Knowledge
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.4 }}>
                {question.question}
              </div>
            </div>

            {/* Content card */}
            <div style={{ padding: "40px 50px 50px" }}>
              <div
                style={{
                  display: "inline-block",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#ffffff",
                  background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                  padding: "5px 14px",
                  borderRadius: 999,
                  marginBottom: 20,
                }}
              >
                ANSWER
              </div>

              {question.answer ? (
                <div
                  className="pdf-doc"
                  dangerouslySetInnerHTML={{ __html: question.answer }}
                />
              ) : (
                <p style={{ color: "#94a3b8", fontStyle: "italic" }}>
                  No answer added yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PdfPreview;