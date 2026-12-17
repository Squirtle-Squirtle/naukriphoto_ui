import DocSlot from "./DocSlot";
import ExamLogo from "./ExamLogo";
import { formatDateLabel } from "../services/catalogService";
import { getExamFullName, getExamName } from "../translations";

function DateCard({ label, value, language }) {
  return (
    <div className="rounded-xl border border-border bg-white/80 px-3 py-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-900">
        {formatDateLabel(value, language)}
      </p>
    </div>
  );
}

export default function ExamExpanded({ exam, onProcess, language }) {
  const documentCount = exam.documents.length;

  return (
    <div
      className="rounded-2xl border-2 overflow-hidden"
      style={{ borderColor: exam.color + "40", backgroundColor: exam.bg }}
    >
      {/* Header */}
      <div
        className="px-6 py-4"
        style={{ borderBottom: `1px solid ${exam.color}20` }}
      >
        <div className="flex items-center gap-3">
          <ExamLogo
            src={exam.logoUrl}
            name={getExamName(exam, language)}
            color={exam.color}
            size={40}
          />
          <div>
            <h3
              className="font-bold text-slate-950"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {getExamName(exam, language)} — {language === "hi" ? "इस परीक्षा के लिए दस्तावेज़" : "Documents for this exam"}
            </h3>
            <p className="text-xs text-slate-600">
              {getExamFullName(exam, language)}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {language === "hi"
                ? "केवल ज़रूरी दस्तावेज़ चुनें। एक या सभी तैयार करें."
                : "Choose only what you need. Prepare one document or all of them."}
            </p>
          </div>
          <div className="ml-auto">
            <span className="text-xs font-semibold text-slate-600">
              {language === "hi"
                ? `${documentCount} दस्तावेज़ प्रकार`
                : `${documentCount} document types`}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <DateCard
            label={language === "hi" ? "फॉर्म शुरू" : "Form starts"}
            value={exam.formStartDate}
            language={language}
          />
          <DateCard
            label={language === "hi" ? "फॉर्म आखिरी तारीख" : "Form ends"}
            value={exam.formEndDate}
            language={language}
          />
          <DateCard
            label={language === "hi" ? "परीक्षा तारीख" : "Exam date"}
            value={exam.examDate}
            language={language}
          />
        </div>
      </div>

      {/* Document slots */}
      <div className="p-6 bg-white/70">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {exam.documents.map((doc) => (
            <DocSlot
              key={doc.id}
              doc={doc}
              onProcess={onProcess}
              language={language}
            />
          ))}
        </div>

        {/* Tip banner */}
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-600 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
          <span>⚡</span>
          <span>
            {language === "hi"
              ? "केवल ज़रूरी दस्तावेज़ के लिए “यह तैयार करें” चुनें."
              : "Choose Prepare this only for the documents you need."}
          </span>
        </div>
      </div>
    </div>
  );
}
