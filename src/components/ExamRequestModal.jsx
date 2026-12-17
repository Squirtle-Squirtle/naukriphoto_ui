import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import { requestExam } from "../services/imageService";
import { getText } from "../translations";

export default function ExamRequestModal({ language, onClose }) {
  const [examName, setExamName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!examName.trim()) {
      setError(language === "hi" ? "परीक्षा का नाम लिखें." : "Please enter the exam name.");
      return;
    }

    setStatus("loading");
    setError("");
    try {
      await requestExam({ examName: examName.trim(), email: email.trim() || null });
      setStatus("success");
    } catch {
      setStatus("error");
      setError(getText(language, "requestError"));
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div>
            <h2 className="text-xl font-bold">{getText(language, "requestTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {getText(language, "requestDescription")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto rounded-lg p-2 hover:bg-muted"
            aria-label={getText(language, "close")}
          >
            <X size={18} />
          </button>
        </div>

        {status === "success" ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 size={18} />
              {getText(language, "requestSent")}
            </div>
            <button
              onClick={onClose}
              className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              {getText(language, "close")}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            {error && (
              <div className="flex gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                <AlertCircle size={17} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <label className="block text-sm font-semibold">
              {getText(language, "examName")}
              <input
                value={examName}
                onChange={(event) => setExamName(event.target.value)}
                className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="block text-sm font-semibold">
              {getText(language, "email")}
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {status === "loading" && <Loader2 size={16} className="animate-spin" />}
              {getText(language, "sendRequest")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
