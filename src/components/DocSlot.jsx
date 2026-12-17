import { Camera, CreditCard, FileText, PenLine, Upload } from "lucide-react";
import { formatFileSpec } from "../services/catalogService";

const ICON_BY_KIND = {
  photo: Camera,
  signature: PenLine,
  id: CreditCard,
  document: FileText,
};

const HINDI_LABELS = {
  Photograph: "फोटो",
  Signature: "हस्ताक्षर",
  "Left Thumb Impression": "बाएँ अंगूठे का निशान",
  "Right Thumb Impression": "दाएँ अंगूठे का निशान",
  "Handwritten Declaration": "हस्तलिखित घोषणा",
};

export default function DocSlot({ doc, onProcess, language }) {
  const Icon = ICON_BY_KIND[doc.type] || FileText;
  const label = language === "hi" ? HINDI_LABELS[doc.label] || doc.label : doc.label;

  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <Icon size={18} className="text-primary" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-bold text-foreground">{label}</h4>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {formatFileSpec(doc, language)}
          </p>
        </div>
      </div>

      {doc.background && (
        <p className="mt-4 rounded-xl bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          Photo background: {doc.background}
        </p>
      )}

      {doc.notes && (
        <p className="mt-2 text-xs text-muted-foreground">{doc.notes}</p>
      )}

      <button
        onClick={() => onProcess(doc)}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
      >
        <Upload size={16} />
        {language === "hi" ? "यह तैयार करें" : "Prepare this"}
      </button>
    </article>
  );
}
