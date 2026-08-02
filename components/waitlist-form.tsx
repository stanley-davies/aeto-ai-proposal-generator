"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";

const BUILDS = [
  "Web apps",
  "Mobile apps",
  "E-commerce",
  "APIs & backend",
  "A bit of everything",
];

type State = { status: "idle" | "sending" | "done" | "error"; message?: string };

export default function WaitlistForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const builds = String(data.get("builds") || "");
    setState({ status: "sending" });

    try {
      const supabase = await getSupabase();
      const { error } = await supabase.from("waitlist").insert({ email, builds });
      // 23505 = unique violation: they already signed up, which is a success from here.
      if (error && error.code !== "23505") throw error;
      setState({ status: "done" });
    } catch (err) {
      setState({
        status: "error",
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  if (state.status === "done") {
    return (
      <p role="status" className="text-[0.9rem] text-[color:var(--color-accept)]">
        <span aria-hidden="true">✓</span> You&rsquo;re in. We&rsquo;ll email when your
        invite is ready — no newsletter spam.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl">
      <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <label htmlFor="email" className="label block mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="builds" className="label block mb-2">
            What do you mostly build?
          </label>
          <select id="builds" name="builds" required defaultValue={BUILDS[0]} className="field">
            {BUILDS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" disabled={state.status === "sending"} className="btn btn-primary mt-5">
        {state.status === "sending" ? "Joining…" : "Join the waitlist"}
      </button>

      {/* Ink, not diff-red: red only ever appears inside a diff artifact. */}
      <p aria-live="polite" className="mt-4 text-[0.82rem]">
        {state.status === "error" &&
          `! Couldn't save that — ${state.message}. Email hello@aeto.ai and you're on the list.`}
      </p>
    </form>
  );
}
