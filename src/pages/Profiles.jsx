import {
  ArrowLeft,
  Lock,
  Plus,
  UserRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useKnowledge } from "../context/KnowledgeContext";

const Profiles = () => {
  const navigate = useNavigate();

  const { users } = useKnowledge();

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-white">

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="mx-auto max-w-3xl py-16">

        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600">
            <UserRound size={26} />
          </div>

          <h2 className="text-3xl font-bold">
            Who is using My Knowledge?
          </h2>

          <p className="mt-2 text-slate-400">
            Select your profile to continue.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => navigate(`/unlock/${user.id}`)}
              className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500 hover:bg-slate-800"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                <UserRound size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold">
                  {user.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {user.questions.length} questions
                </p>
              </div>

              <Lock
                size={18}
                className="text-slate-600 transition group-hover:text-violet-400"
              />

            </button>
          ))}

          {/* New profile */}
          <button
            onClick={() => navigate("/create-profile")}
            className="flex min-h-[90px] items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-700 text-slate-400 transition hover:border-violet-500 hover:text-violet-400"
          >
            <Plus size={20} />
            Create New Profile
          </button>

        </div>

        {users.length === 0 && (
          <p className="mt-8 text-center text-sm text-slate-500">
            No profiles yet. Create your first profile.
          </p>
        )}

      </div>
    </div>
  );
};

export default Profiles;