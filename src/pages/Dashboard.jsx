

// import {
//   BookOpen,
//   ChevronRight,
//   Download,
//   Loader2,
//   LogOut,
//   Plus,
//   Trash2,
//   UserRound,
// } from "lucide-react";

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import jsPDF from "jspdf";

// import { useKnowledge } from "../context/KnowledgeContext";
// import { PDF_DOC_STYLES } from "../utils/pdfStyles";

// const Dashboard = () => {
//   const navigate = useNavigate();

//   const { currentUser, logout, deleteQuestion } = useKnowledge();

//   const [downloadingAll, setDownloadingAll] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   const handleDelete = (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this question?"
//     );

//     if (confirmed) {
//       deleteQuestion(id);
//     }
//   };

//   const questions = currentUser?.questions || [];

//   const downloadAllAsPDF = async () => {
//     if (!questions.length || downloadingAll) return;
//     setDownloadingAll(true);

//     const container = document.createElement("div");
//     container.style.width = "800px";
//     container.style.padding = "50px";
//     container.style.background = "#ffffff";
//     container.style.color = "#1a1a1a";
//     container.style.fontFamily = "Georgia, 'Times New Roman', serif";

//     container.innerHTML = `
//   <style>${PDF_DOC_STYLES}</style>

//   <div style="background:linear-gradient(135deg,#6d28d9 0%,#7c3aed 45%,#06b6d4 100%);padding:36px 50px;color:#fff;margin:-50px -50px 30px;">
//     <div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;opacity:0.85;margin-bottom:10px;">
//       Knowledge Book
//     </div>
//     <div style="font-size:26px;font-weight:700;">
//       ${currentUser?.name || "My"}'s Notes
//     </div>
//   </div>

//   ${questions
//     .map(
//       (q, i) => `
//       <div style="margin-bottom:32px;" class="pdf-doc">
//         <div style="display:inline-block;font-size:10px;font-weight:700;letter-spacing:2px;color:#fff;background:linear-gradient(135deg,#7c3aed,#06b6d4);padding:4px 12px;border-radius:999px;margin-bottom:10px;">
//           QUESTION ${i + 1}
//         </div>
//         <h2 style="font-size:19px;color:#6d28d9;margin:8px 0 14px;line-height:1.4;border:none;padding:0;">
//           ${q.question}
//         </h2>
//         <div>
//           ${q.answer || "<p style='color:#94a3b8;font-style:italic;'>No answer added.</p>"}
//         </div>
//       </div>
//       <hr />
//     `
//     )
//     .join("")}
// `;

//     document.body.appendChild(container);

//     try {
//       const doc = new jsPDF("p", "pt", "a4");
//       await doc.html(container, {
//         margin: [30, 30, 30, 30],
//         autoPaging: "text",
//         width: 535,
//         windowWidth: 800,
//         callback: (pdf) => {
//           pdf.save(`${currentUser?.name || "notes"}-knowledge-book.pdf`);
//         },
//       });
//     } finally {
//       document.body.removeChild(container);
//       setDownloadingAll(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
//       {/* AMBIENT BACKGROUND */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-[0.07]"
//         style={{
//           backgroundImage:
//             "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
//           backgroundSize: "42px 42px",
//         }}
//       />
//       <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
//       <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />

//       {/* HEADER */}
//       <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
//               <BookOpen size={21} />
//             </div>

//             <div>
//               <h1 className="font-bold">My Knowledge</h1>
//               <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
//                 learn • save • revise
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 sm:flex">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
//               <UserRound size={15} className="text-cyan-400" />
//               <span className="text-sm">{currentUser?.name}</span>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
//             >
//               <LogOut size={17} />
//               <span className="hidden sm:inline">Logout</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MAIN */}
//       <main className="relative mx-auto max-w-6xl px-4 py-10">
//         {/* TOP */}
//         <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//           <div>
//             <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
//               welcome_back
//             </p>

//             <h2 className="mt-2 text-3xl font-bold">
//               {currentUser?.name}'s Knowledge
//             </h2>

//             <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
//               <span className="h-1 w-1 rounded-full bg-slate-600" />
//               {questions.length}{" "}
//               {questions.length === 1 ? "question" : "questions"} stored
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row">
//             <button
//               onClick={downloadAllAsPDF}
//               disabled={downloadingAll || questions.length === 0}
//               className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-500/40 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               {downloadingAll ? (
//                 <Loader2 size={18} className="animate-spin text-cyan-400" />
//               ) : (
//                 <Download size={18} className="text-cyan-400" />
//               )}
//               {downloadingAll ? "Preparing..." : "Download All"}
//             </button>

//             <button
//               onClick={() => navigate("/create-question")}
//               className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
//             >
//               <Plus size={19} />
//               New Question
//             </button>
//           </div>
//         </div>

//         {/* EMPTY */}
//         {questions.length === 0 && (
//           <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-20 text-center">
//             <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-400">
//               <BookOpen size={36} />
//             </div>

//             <h3 className="mt-6 text-2xl font-semibold">
//               Start building your knowledge
//             </h3>

//             <p className="mt-2 max-w-md text-slate-500">
//               Add your first question. You can add the answer now or come
//               back later and add it.
//             </p>

//             <button
//               onClick={() => navigate("/create-question")}
//               className="mt-7 flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
//             >
//               <Plus size={18} />
//               Create Your First Question
//             </button>
//           </div>
//         )}

//         {/* QUESTIONS */}
//         {questions.length > 0 && (
//           <div className="mt-10 space-y-3">
//             {questions.map((item, index) => (
//               <div
//                 key={item.id}
//                 className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition hover:border-cyan-500/40 hover:bg-white/[0.05] hover:shadow-[0_0_24px_rgba(34,211,238,0.08)]"
//               >
//                 {/* accent bar */}
//                 <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500 opacity-70 transition group-hover:opacity-100" />

//                 {/* NUMBER */}
//                 <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs font-bold text-cyan-400">
//                   {String(index + 1).padStart(2, "0")}
//                 </span>

//                 {/* QUESTION */}
//                 <button
//                   onClick={() => navigate(`/read-question/${item.id}`)}
//                   className="flex-1 text-left"
//                 >
//                   <h3 className="whitespace-pre-wrap text-lg font-medium leading-8 text-white transition group-hover:text-cyan-300">
//                     {item.question}
//                   </h3>

//                   <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
//                     <span
//                       className={`h-1.5 w-1.5 rounded-full ${
//                         item.answer
//                           ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
//                           : "bg-slate-600"
//                       }`}
//                     />
//                     <span
//                       className={
//                         item.answer ? "text-emerald-400" : "text-slate-600"
//                       }
//                     >
//                       {item.answer ? "answered" : "pending"}
//                     </span>
//                   </p>
//                 </button>

//                 {/* DELETE */}
//                 <button
//                   onClick={() => handleDelete(item.id)}
//                   className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-rose-500/10 hover:text-rose-400"
//                   title="Delete"
//                 >
//                   <Trash2 size={17} />
//                 </button>

//                 {/* READ */}
//                 <button
//                   onClick={() => navigate(`/read-question/${item.id}`)}
//                   className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-white/5 hover:text-white"
//                   title="Read"
//                 >
//                   <ChevronRight size={19} />
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Dashboard;


import {
  BookOpen,
  ChevronRight,
  Download,
  Eye,
  Loader2,
  LogOut,
  Plus,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

import { useKnowledge } from "../context/KnowledgeContext";
import { PDF_DOC_STYLES } from "../utils/pdfStyles";

const Dashboard = () => {
  const navigate = useNavigate();

  const { currentUser, logout, deleteQuestion } = useKnowledge();

  const [downloadingAll, setDownloadingAll] = useState(false);
  const [showReadMode, setShowReadMode] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (confirmed) {
      deleteQuestion(id);
    }
  };

  const questions = currentUser?.questions || [];

  // lock background scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = showReadMode ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showReadMode]);

  const downloadAllAsPDF = async () => {
    if (!questions.length || downloadingAll) return;
    setDownloadingAll(true);

    const container = document.createElement("div");
    container.style.width = "800px";
    container.style.padding = "50px";
    container.style.background = "#ffffff";
    container.style.color = "#1a1a1a";
    container.style.fontFamily = "Georgia, 'Times New Roman', serif";

    container.innerHTML = `
  <style>${PDF_DOC_STYLES}</style>

  <div style="background:linear-gradient(135deg,#6d28d9 0%,#7c3aed 45%,#06b6d4 100%);padding:36px 50px;color:#fff;margin:-50px -50px 30px;">
    <div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;opacity:0.85;margin-bottom:10px;">
      Knowledge Book
    </div>
    <div style="font-size:26px;font-weight:700;">
      ${currentUser?.name || "My"}'s Notes
    </div>
  </div>

  ${questions
    .map(
      (q, i) => `
      <div style="margin-bottom:32px;" class="pdf-doc">
        <div style="display:inline-block;font-size:10px;font-weight:700;letter-spacing:2px;color:#fff;background:linear-gradient(135deg,#7c3aed,#06b6d4);padding:4px 12px;border-radius:999px;margin-bottom:10px;">
          QUESTION ${i + 1}
        </div>
        <h2 style="font-size:19px;color:#6d28d9;margin:8px 0 14px;line-height:1.4;border:none;padding:0;">
          ${q.question}
        </h2>
        <div>
          ${q.answer || "<p style='color:#94a3b8;font-style:italic;'>No answer added.</p>"}
        </div>
      </div>
      <hr />
    `
    )
    .join("")}
`;

    document.body.appendChild(container);

    try {
      const doc = new jsPDF("p", "pt", "a4");
      await doc.html(container, {
        margin: [30, 30, 30, 30],
        autoPaging: "text",
        width: 535,
        windowWidth: 800,
        callback: (pdf) => {
          pdf.save(`${currentUser?.name || "notes"}-knowledge-book.pdf`);
        },
      });
    } finally {
      document.body.removeChild(container);
      setDownloadingAll(false);
    }
  };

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
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              <BookOpen size={21} />
            </div>

            <div>
              <h1 className="font-bold">My Knowledge</h1>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                learn • save • revise
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <UserRound size={15} className="text-cyan-400" />
              <span className="text-sm">{currentUser?.name}</span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative mx-auto max-w-6xl px-4 py-10">
        {/* TOP */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              welcome_back
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {currentUser?.name}'s Knowledge
            </h2>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              {questions.length}{" "}
              {questions.length === 1 ? "question" : "questions"} stored
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setShowReadMode(true)}
              disabled={questions.length === 0}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-slate-200 transition hover:border-emerald-500/40 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Eye size={18} className="text-emerald-400" />
              Read Mode
            </button>

            <button
              onClick={downloadAllAsPDF}
              disabled={downloadingAll || questions.length === 0}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-500/40 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {downloadingAll ? (
                <Loader2 size={18} className="animate-spin text-cyan-400" />
              ) : (
                <Download size={18} className="text-cyan-400" />
              )}
              {downloadingAll ? "Preparing..." : "Download All"}
            </button>

            <button
              onClick={() => navigate("/create-question")}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
            >
              <Plus size={19} />
              New Question
            </button>
          </div>
        </div>

        {/* EMPTY */}
        {questions.length === 0 && (
          <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-400">
              <BookOpen size={36} />
            </div>

            <h3 className="mt-6 text-2xl font-semibold">
              Start building your knowledge
            </h3>

            <p className="mt-2 max-w-md text-slate-500">
              Add your first question. You can add the answer now or come
              back later and add it.
            </p>

            <button
              onClick={() => navigate("/create-question")}
              className="mt-7 flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
            >
              <Plus size={18} />
              Create Your First Question
            </button>
          </div>
        )}

        {/* QUESTIONS */}
        {questions.length > 0 && (
          <div className="mt-10 space-y-3">
            {questions.map((item, index) => (
              <div
                key={item.id}
                className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition hover:border-cyan-500/40 hover:bg-white/[0.05] hover:shadow-[0_0_24px_rgba(34,211,238,0.08)]"
              >
                <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500 opacity-70 transition group-hover:opacity-100" />

                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs font-bold text-cyan-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <button
                  onClick={() => navigate(`/read-question/${item.id}`)}
                  className="flex-1 text-left"
                >
                  <h3 className="whitespace-pre-wrap text-lg font-medium leading-8 text-white transition group-hover:text-cyan-300">
                    {item.question}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.answer
                          ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                          : "bg-slate-600"
                      }`}
                    />
                    <span
                      className={
                        item.answer ? "text-emerald-400" : "text-slate-600"
                      }
                    >
                      {item.answer ? "answered" : "pending"}
                    </span>
                  </p>
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-rose-500/10 hover:text-rose-400"
                  title="Delete"
                >
                  <Trash2 size={17} />
                </button>

                <button
                  onClick={() => navigate(`/read-question/${item.id}`)}
                  className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-white/5 hover:text-white"
                  title="Read"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* READ MODE MODAL */}
      {showReadMode && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
            {/* sticky close bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-6 py-4 backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-slate-300">
                  read_mode
                </span>
              </div>

              <button
                onClick={() => setShowReadMode(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* scrollable content */}
            <div className="max-h-[80vh] overflow-y-auto">
              {/* banner */}
              <div className="bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-fuchsia-500/15 px-8 py-8 sm:px-12">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
                  {currentUser?.name}'s knowledge
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {questions.length} {questions.length === 1 ? "Question" : "Questions"}
                </h2>
              </div>

              <div className="divide-y divide-white/10 px-8 py-4 sm:px-12">
                {questions.map((item, index) => (
                  <div key={item.id} className="py-8 first:pt-6">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 font-mono text-xs font-bold text-cyan-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        question {index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                      {item.question}
                    </h3>

                    <div className="my-5 h-px bg-gradient-to-r from-cyan-500/30 via-violet-500/20 to-transparent" />

                    {item.answer ? (
                      <div
                        className="answer-content"
                        dangerouslySetInnerHTML={{ __html: item.answer }}
                      />
                    ) : (
                      <p className="italic text-slate-500">
                        No answer added yet.
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-8 pb-10 pt-2 text-center sm:px-12">
                <button
                  onClick={() => setShowReadMode(false)}
                  className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
                >
                  Close Read Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;