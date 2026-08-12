import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useKnowledge } from "../context/KnowledgeContext";

const Unlock = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const { users, loginUser } = useKnowledge();

  const user = users.find((item) => item.id === userId);

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        User not found.
      </div>
    );
  }

  const handleUnlock = (e) => {
    e.preventDefault();

    const result = loginUser(userId, pin);

    if (!result.success) {
      setError(result.message);
      setPin("");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">

      <div className="w-full max-w-md">

        <button
          onClick={() => navigate("/profiles")}
          className="mb-8 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Choose another profile
        </button>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
            <Lock size={28} />
          </div>

          <h2 className="text-2xl font-bold">
            Welcome back, {user.name}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Enter your PIN to unlock your knowledge.
          </p>

          <form onSubmit={handleUnlock}>

            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              autoFocus
              value={pin}
              onChange={(e) =>
                setPin(e.target.value.replace(/\D/g, ""))
              }
              placeholder="••••"
              className="mt-8 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 text-center text-2xl tracking-[0.7em] outline-none focus:border-violet-500"
            />

            {error && (
              <p className="mt-4 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-violet-600 py-3.5 font-semibold transition hover:bg-violet-500"
            >
              Unlock Workspace
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default Unlock;