import { ArrowLeft, Lock, UserRound } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useKnowledge } from "../context/KnowledgeContext";

const CreateProfile = () => {
  const navigate = useNavigate();
  const { createUser } = useKnowledge();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      setError("PIN must contain exactly 4 digits.");
      return;
    }

    createUser(
      name.trim(),
      mobile.trim(),
      pin
    );

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-white">

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="mx-auto flex min-h-[85vh] max-w-md items-center justify-center">

        <div className="w-full">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600">
              <UserRound size={26} />
            </div>

            <h2 className="text-3xl font-bold">
              Create your profile
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Your knowledge will be stored separately in this profile.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
          >

            {/* Name */}
            <label className="text-sm font-medium text-slate-300">
              Your Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-600 focus:border-violet-500"
            />

            {/* Mobile */}
            <label className="mt-5 block text-sm font-medium text-slate-300">
              Mobile Number
              <span className="ml-2 text-xs text-slate-500">
                Optional
              </span>
            </label>

            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter mobile number"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-600 focus:border-violet-500"
            />

            {/* PIN */}
            <label className="mt-5 block text-sm font-medium text-slate-300">
              Create 4-digit PIN
            </label>

            <div className="relative mt-2">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) =>
                  setPin(e.target.value.replace(/\D/g, ""))
                }
                placeholder="••••"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-11 pr-4 tracking-[0.5em] outline-none transition placeholder:tracking-normal placeholder:text-slate-600 focus:border-violet-500"
              />
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-violet-600 py-3.5 font-semibold transition hover:bg-violet-500"
            >
              Create Profile
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              This PIN protects your local knowledge workspace.
            </p>

          </form>

        </div>
      </div>
    </div>
  );
};

export default CreateProfile;