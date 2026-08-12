import {
  ArrowRight,
  BookOpen,
  Minus,
  ShieldCheck,
  Square,
  Terminal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  help        show this help message",
    "  about       what is My Knowledge?",
    "  features    list core features",
    "  whoami      show current session",
    "  neofetch    show system info",
    "  clear       clear the terminal",
    "  start       jump to profile creation",
  ],
  about: () => [
    "My Knowledge — a local-first notes app.",
    "Save questions, rich answers, images and code.",
    "Everything stays on your device. No backend, no database.",
  ],
  features: () => [
    "✓ Rich text answers (bold, italic, code, links, images)",
    "✓ Paste or upload images directly into notes",
    "✓ Read Mode — distraction-free, book-style reading",
    "✓ Export any note, or all notes, as a styled PDF",
    "✓ PIN-protected local profiles, per-device",
  ],
  whoami: () => ["guest@my-knowledge  (not signed in)"],
  neofetch: () => [
    "  ███╗   ███╗██╗  ██╗    guest@my-knowledge",
    "  ████╗ ████║██║ ██╔╝    ────────────────────",
    "  ██╔████╔██║█████╔╝     OS........ Local-first",
    "  ██║╚██╔╝██║██╔═██╗     Storage... Browser (LocalStorage)",
    "  ██║ ╚═╝ ██║██║  ██╗    Backend... None",
    "  ╚═╝     ╚═╝╚═╝  ╚═╝    Uptime.... since page load",
  ],
};

const TerminalWindow = ({ os, autoScript }) => {
  const navigate = useNavigate();
  const [lines, setLines] = useState([]);
  const [typingCmd, setTypingCmd] = useState("");
  const [autoDone, setAutoDone] = useState(false);
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);

  const pushLine = (line) => setLines((prev) => [...prev, line]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "start" || cmd === "get-started") {
      pushLine({ type: "out", text: "→ opening create profile..." });
      setTimeout(() => navigate("/create-profile"), 600);
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      handler().forEach((text) => pushLine({ type: "out", text }));
    } else {
      pushLine({ type: "out", text: `command not found: ${cmd}` });
      pushLine({ type: "out", text: `type 'help' to see available commands` });
    }
  };

  useEffect(() => {
    let cancelled = false;

    const playScript = async () => {
      for (const cmdStr of autoScript) {
        if (cancelled) return;
        setTypingCmd("");

        for (let i = 0; i < cmdStr.length; i++) {
          if (cancelled) return;
          await sleep(40);
          setTypingCmd((prev) => prev + cmdStr[i]);
        }

        await sleep(300);
        if (cancelled) return;
        pushLine({ type: "cmd", text: cmdStr });
        setTypingCmd("");
        runCommand(cmdStr);
        await sleep(900);
      }
      if (!cancelled) setAutoDone(true);
    };

    playScript();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, typingCmd]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    pushLine({ type: "cmd", text: input });
    runCommand(input);
    setInput("");
  };

  const isMac = os === "mac";
  const prompt = isMac ? "➜" : "PS>";

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
      {/* TITLE BAR */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
        {isMac ? (
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
        ) : (
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <Terminal size={13} className="text-cyan-400" />
            PowerShell
          </div>
        )}

        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          {isMac ? "zsh — macOS" : "windows terminal"}
        </span>

        {isMac ? (
          <span className="w-[54px]" />
        ) : (
          <div className="flex items-center gap-2 text-slate-500">
            <Minus size={13} />
            <Square size={10} />
            <X size={13} />
          </div>
        )}
      </div>

      {/* BODY */}
      <div
        ref={bodyRef}
        className="h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-6"
      >
        {lines.map((line, i) =>
          line.type === "cmd" ? (
            <div key={i} className="flex gap-2 text-slate-200">
              <span className="shrink-0 text-emerald-400">{prompt}</span>
              <span className="break-all">{line.text}</span>
            </div>
          ) : (
            <div key={i} className="whitespace-pre text-cyan-300/90">
              {line.text}
            </div>
          )
        )}

        {!autoDone && (
          <div className="flex gap-2 text-slate-200">
            <span className="shrink-0 text-emerald-400">{prompt}</span>
            <span>
              {typingCmd}
              <span className="animate-pulse text-cyan-400">▍</span>
            </span>
          </div>
        )}

        {autoDone && (
          <form onSubmit={handleSubmit} className="flex items-center gap-2 text-slate-200">
            <span className="shrink-0 text-emerald-400">{prompt}</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type a command... try 'help'"
              className="flex-1 bg-transparent outline-none placeholder:text-slate-600"
            />
          </form>
        )}
      </div>
    </div>
  );
};

const CodeLine = ({ width, color }) => (
  <div
    className="h-1.5 rounded-full"
    style={{ width, backgroundColor: color }}
  />
);

const FloatingLaptop = ({ className, duration = "6s", delay = "0s" }) => (
  <div
    className={`hidden lg:block ${className}`}
    style={{
      animation: `floatY ${duration} ease-in-out infinite`,
      animationDelay: delay,
    }}
  >
    <div className="w-44 rounded-t-xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl backdrop-blur-md">
      <div className="mb-2 flex gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
      </div>
      <div className="space-y-1.5">
        <CodeLine width="70%" color="#a78bfa" />
        <CodeLine width="45%" color="#22d3ee" />
        <CodeLine width="85%" color="#67e8f9" />
        <CodeLine width="55%" color="#c4b5fd" />
        <CodeLine width="35%" color="#22d3ee" />
      </div>
    </div>
    <div className="mx-auto h-2 w-48 rounded-b-lg bg-gradient-to-b from-slate-700 to-slate-800" />
  </div>
);

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
      `}</style>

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

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col">
        {/* NAVBAR */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-6 py-5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              <BookOpen size={22} />
            </div>

            <div>
              <h1 className="font-bold">My Knowledge</h1>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                learn • save • revise
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/profiles")}
            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            Existing User
          </button>
        </header>

        {/* HERO */}
        <main className="relative flex flex-1 flex-col items-center justify-center px-6 py-16">
          {/* floating laptops */}
          <FloatingLaptop
            className="absolute left-[-40px] top-6"
            duration="7s"
            delay="0s"
          />
          <FloatingLaptop
            className="absolute right-[-30px] top-24 rotate-3"
            duration="8s"
            delay="1.2s"
          />
          <FloatingLaptop
            className="absolute bottom-4 left-16 -rotate-2"
            duration="6.5s"
            delay="0.6s"
          />

          <div className="relative max-w-3xl text-center">
            <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
              <ShieldCheck size={16} />
              Your knowledge stays on your device
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Your personal
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                {" "}knowledge workspace
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Save questions, detailed answers, images and code in one
              beautiful place. Read your notes anytime and generate an
              updated PDF whenever you want.
            </p>

            <button
              onClick={() => navigate("/create-profile")}
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-7 py-4 font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.3)] transition hover:shadow-[0_0_35px_rgba(34,211,238,0.45)]"
            >
              Get Started
              <ArrowRight size={20} />
            </button>

            <p className="mt-4 text-sm text-slate-500">
              No account • No database • No backend
            </p>
          </div>

          {/* TERMINALS */}
          <div className="relative mt-20 grid w-full gap-6 md:grid-cols-2">
            <TerminalWindow
              os="mac"
              autoScript={["neofetch", "help"]}
            />
            <TerminalWindow
              os="windows"
              autoScript={["about", "features"]}
            />
          </div>

          <p className="relative mt-4 font-mono text-xs text-slate-600">
            try typing your own command above — 'help' for a list
          </p>
        </main>
      </div>
    </div>
  );
};

export default Home;