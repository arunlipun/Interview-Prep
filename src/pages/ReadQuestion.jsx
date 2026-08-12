import { ArrowLeft, Download, Edit3, BookOpen } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useKnowledge } from "../context/KnowledgeContext";

const ReadQuestion = () => {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useKnowledge();

  const questions = currentUser?.questions || [];
  const index = questions.findIndex((item) => item.id === questionId);
  const question = questions[index];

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
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/edit-question/${question.id}`)}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500/40 hover:bg-white/[0.06]"
            >
              <Edit3 size={16} />
              Edit
            </button>

            <button
              onClick={() => navigate(`/pdf-preview/${question.id}`)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
            >
              <Download size={16} />
              PDF
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT CARD */}
      <main className="relative mx-auto max-w-4xl px-4 py-10 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-sm">
          {/* gradient banner */}
          <div className="bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-fuchsia-500/15 px-8 py-6 sm:px-12">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
              <BookOpen size={14} />
              Question {String(index + 1).padStart(2, "0")}
            </div>
          </div>

          <div className="px-8 py-8 sm:px-12 sm:py-10">
            <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {question.question}
            </h1>

            <div className="my-8 h-px bg-gradient-to-r from-cyan-500/40 via-violet-500/30 to-transparent" />

            <div className="mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                answer
              </span>
            </div>

            {question.answer ? (
              <div
                className="answer-content"
                dangerouslySetInnerHTML={{ __html: question.answer }}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-10 text-center">
                <p className="text-slate-500">No answer has been added yet.</p>
                <button
                  onClick={() => navigate(`/edit-question/${question.id}`)}
                  className="mt-5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
                >
                  Add Answer
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReadQuestion;