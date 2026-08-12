import {
  ArrowLeft,
  Bold,
  Braces,
  Code,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Save,
  Sparkles,
  Underline as UnderlineIcon,
} from "lucide-react";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import LinkExtension from "@tiptap/extension-link";
import UnderlineExtension from "@tiptap/extension-underline";

import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useKnowledge } from "../context/KnowledgeContext";

const EditQuestion = () => {
  const navigate = useNavigate();
  const { questionId } = useParams();

  const { currentUser, updateQuestion } = useKnowledge();

  const existing = currentUser?.questions?.find(
    (item) => item.id === questionId
  );

  const fileInputRef = useRef(null);

  const [question, setQuestion] = useState(existing?.question || "");
  const [error, setError] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      UnderlineExtension,
      Image.configure({ inline: false, allowBase64: true }),
      LinkExtension.configure({ openOnClick: false }),
    ],

    content: existing?.answer || "",

    editorProps: {
      attributes: {
        class:
          "answer-content min-h-[280px] px-6 py-5 outline-none",
      },
    },
  });

  useEffect(() => {
    if (editor && existing?.answer) {
      editor.commands.setContent(existing.answer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, existing?.id]);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      editor?.chain().focus().setImage({ src: reader.result }).run();
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handlePaste = (event) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          editor?.chain().focus().setImage({ src: reader.result }).run();
        };
        reader.readAsDataURL(file);

        event.preventDefault();
        return;
      }
    }
  };

  const insertLink = () => {
    const url = window.prompt("Enter URL");
    if (!url) return;

    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  };

  const saveChanges = () => {
    if (!question.trim()) {
      setError("Please enter your question.");
      return;
    }

    const answerHTML = editor?.getHTML() || "";

    updateQuestion(questionId, {
      question: question.trim(),
      answer: answerHTML,
    });

    navigate(`/read-question/${questionId}`);
  };

  if (!existing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Question not found.
      </div>
    );
  }

  if (!editor) {
    return null;
  }

  const ToolbarButton = ({ onClick, title, active, children }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-all ${
        active
          ? "bg-cyan-500/15 text-cyan-300 shadow-[0_0_0_1px_rgba(34,211,238,0.3)]"
          : "hover:bg-white/5 hover:text-white"
      }`}
    >
      {children}
    </button>
  );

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
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <button
            onClick={() => navigate(`/read-question/${questionId}`)}
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            <h1 className="font-mono text-sm uppercase tracking-[0.2em] text-slate-300">
              edit_entry
            </h1>
          </div>

          <button
            onClick={saveChanges}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </header>

      {/* CONTENT */}
      <main className="relative mx-auto max-w-5xl px-4 py-10">
        {/* QUESTION */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <Braces size={14} className="text-cyan-400" />
            <label className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              question
            </label>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-[1px] transition focus-within:border-cyan-500/50 focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.2)]">
            <textarea
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setError("");
              }}
              placeholder="Type or paste your question here..."
              rows={5}
              className="w-full resize-y rounded-2xl bg-transparent px-5 py-4 text-lg leading-7 text-white outline-none placeholder:text-slate-600"
            />
          </div>

          {error && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-rose-400">
              <span className="h-1 w-1 rounded-full bg-rose-400" />
              {error}
            </p>
          )}
        </section>

        {/* ANSWER */}
        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-violet-400" />
              <label className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                answer
              </label>
            </div>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
              optional
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            {/* TOOLBAR */}
            <div className="flex flex-wrap items-center gap-1 border-b border-white/10 bg-black/20 p-2">
              <ToolbarButton
                onClick={() => editor.chain().focus().toggleBold().run()}
                title="Bold"
                active={editor.isActive("bold")}
              >
                <Bold size={16} />
              </ToolbarButton>

              <ToolbarButton
                onClick={() => editor.chain().focus().toggleItalic().run()}
                title="Italic"
                active={editor.isActive("italic")}
              >
                <Italic size={16} />
              </ToolbarButton>

              <ToolbarButton
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                title="Underline"
                active={editor.isActive("underline")}
              >
                <UnderlineIcon size={16} />
              </ToolbarButton>

              <div className="mx-1.5 h-5 w-px bg-white/10" />

              <ToolbarButton
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                title="Bullet list"
                active={editor.isActive("bulletList")}
              >
                <List size={16} />
              </ToolbarButton>

              <ToolbarButton
                onClick={() =>
                  editor.chain().focus().toggleOrderedList().run()
                }
                title="Numbered list"
                active={editor.isActive("orderedList")}
              >
                <ListOrdered size={16} />
              </ToolbarButton>

              <div className="mx-1.5 h-5 w-px bg-white/10" />

              <ToolbarButton
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                title="Code block"
                active={editor.isActive("codeBlock")}
              >
                <Code size={16} />
              </ToolbarButton>

              <ToolbarButton onClick={insertLink} title="Add link">
                <Link2 size={16} />
              </ToolbarButton>

              <ToolbarButton
                onClick={() => fileInputRef.current?.click()}
                title="Upload image"
              >
                <ImagePlus size={16} />
              </ToolbarButton>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageUpload}
              />
            </div>

            {/* EDITOR */}
            <div onPaste={handlePaste}>
              <EditorContent editor={editor} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EditQuestion;