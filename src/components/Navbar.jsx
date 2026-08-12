// src/components/Navbar.jsx
import { BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ rightSlot }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-6 py-5 backdrop-blur-xl">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-3 text-left"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
          <BookOpen size={22} />
        </div>

        <div>
          <h1 className="font-bold text-white">My Knowledge</h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            learn • save • revise
          </p>
        </div>
      </button>

      {rightSlot && <div className="flex items-center gap-3">{rightSlot}</div>}
    </header>
  );
};

export default Navbar;