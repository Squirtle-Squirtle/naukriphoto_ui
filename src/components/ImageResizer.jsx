import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ImageIcon,
  Loader2,
  RefreshCw,
  Upload,
  X,
} from "lucide-react";
import { uploadImage, resizeImage } from "../services/imageService";
import { resolvePxTarget } from "../services/catalogService";

function normalizeFormat(formats) {
  const format = formats?.[0]?.toLowerCase();
  return format === "jpg" || format === "jpeg" ? "jpeg" : "png";
}

export default function ImageResizer({
  requirement = null,
  examName = "",
  language = "en",
  onClose,
}) {
  const hi = language === "hi";
  const target = requirement ? resolvePxTarget(requirement) : null;
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [output, setOutput] = useState(null);
  const [width, setWidth] = useState(target?.width ?? 350);
  const [height, setHeight] = useState(target?.height ?? 450);
  const [format, setFormat] = useState(
    requirement ? normalizeFormat(requirement.format) : "jpeg"
  );
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const selectFile = (selected) => {
    if (!selected) return;
    setError("");
    setOutput(null);
    if (!selected.type.startsWith("image/")) {
      setError(hi ? "जेपीजी या पीएनजी फोटो चुनें." : "Please choose a JPG or PNG photo.");
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setError(hi ? "10 MB से छोटी फोटो चुनें." : "Please choose a photo smaller than 10 MB.");
      return;
    }
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const processImage = async () => {
    if (!file) {
      setError(hi ? "पहले अपनी फोटो जोड़ें." : "Please add your photo first.");
      return;
    }
    setProcessing(true);
    setError("");
    setOutput(null);
    try {
      const { imageId } = await uploadImage(file);
      const result = await resizeImage({
        imageId,
        width: Number(width),
        height: Number(height),
        unit: "px",
        dpi: 300,
        format,
        minFileSizeKB: requirement?.minSizeKB,
        maxFileSizeKB: requirement?.maxSizeKB,
      });
      setOutput(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message.includes("identifier") || message.includes("could not be found")) {
        setError(hi ? "अपनी फोटो फिर से जोड़ें." : "Please add your photo again.");
      } else if (message.includes("temporarily unavailable")) {
        setError(hi ? "फोटो सेवा व्यस्त है. थोड़ी देर बाद कोशिश करें." : "The photo service is busy. Please try again in a moment.");
      } else if (message.includes("maximum file size")) {
        setError(hi ? "यह फोटो परीक्षा के आकार में छोटा नहीं किया जा सकता." : "This photo can't be made small enough for the exam.");
      } else {
        setError(hi ? "फोटो तैयार नहीं हो सकी. फिर कोशिश करें." : "We couldn't make your photo. Please try again.");
      }
    } finally {
      setProcessing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview("");
    setOutput(null);
    setError("");
  };

  const download = () => {
    if (!output?.downloadUrl || output.meetsRequirements !== true) return;
    const anchor = document.createElement("a");
    anchor.href = output.downloadUrl;
    anchor.download = output.fileName || `naukriphoto.${format === "jpeg" ? "jpg" : "png"}`;
    anchor.click();
  };

  const outputFormat = output?.format === "jpeg" ? "JPG" : "PNG";
  const requirementFormat = requirement?.format?.some((format) =>
    ["jpg", "jpeg"].includes(format.toLowerCase())
  )
    ? "JPG photo"
    : "PNG photo";
  const outputSize = output ? `${output.fileSizeKB.toFixed(1)} KB` : "";
  const meetsRequirements = output?.meetsRequirements === true;

  return (
    <section
      className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden"
      id={requirement ? undefined : "image-tools"}
    >
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <ImageIcon size={19} className="text-primary" />
        </div>
        <div className="min-w-0">
          <h2 className="font-bold text-foreground">
            {requirement
              ? `${requirement.label} ${hi ? "तैयार करें" : "maker"}`
              : hi ? "फोटो आकार बनाएं" : "Photo size maker"}
          </h2>
          <p className="text-xs text-muted-foreground truncate">
            {requirement
              ? `${hi ? "परीक्षा" : "For"} ${examName}`
              : hi ? "फोटो को ज़रूरी आकार में बनाएं" : "Make a photo fit the size you need"}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto p-2 rounded-lg hover:bg-muted"
            aria-label="Close processor"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="p-5 space-y-5">
        {error && (
          <div className="flex gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle size={17} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {!file ? (
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragOver(false);
              selectFile(event.dataTransfer.files?.[0]);
            }}
            onClick={() => inputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed px-5 py-10 text-center cursor-pointer transition ${
              dragOver
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-muted/30"
            }`}
          >
            <Upload size={28} className="mx-auto text-primary mb-3" />
            <p className="font-semibold">{hi ? "अपनी फोटो जोड़ें" : "Add your photo"}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {hi ? "जेपीजी या पीएनजी फोटो · 10 MB तक" : "JPG or PNG photo · up to 10 MB"}
            </p>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(event) => selectFile(event.target.files?.[0])}
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">
                  {hi ? "आपकी फोटो" : "Your photo"}
                </p>
                <div className="aspect-[4/3] rounded-xl border border-border bg-muted/30 overflow-hidden flex items-center justify-center">
                  <img src={preview} alt="Your photo" className="max-h-full max-w-full object-contain" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {file.name} · {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">
                  {hi ? "तैयार फोटो" : "Ready photo"}
                </p>
                <div className="aspect-[4/3] rounded-xl border border-border bg-muted/30 overflow-hidden flex items-center justify-center">
                  {output ? (
                    <img src={output.downloadUrl} alt="Ready photo" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <ImageIcon size={30} className="mx-auto mb-2" />
                      <p className="text-xs">
                        {hi ? "आपकी तैयार फोटो यहाँ दिखाई देगी" : "Your ready photo will appear here"}
                      </p>
                    </div>
                  )}
                </div>
                {output && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {width} × {height} {hi ? "पिक्सेल" : "pixels"} · {outputFormat} · {outputSize}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="text-xs font-semibold text-muted-foreground">
                {hi ? "फोटो चौड़ाई" : "Photo width"}
                <input
                  type="number"
                  min="1"
                  value={width}
                  disabled={Boolean(requirement)}
                  onChange={(event) => setWidth(Number(event.target.value))}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground disabled:opacity-60"
                />
              </label>
              <label className="text-xs font-semibold text-muted-foreground">
                {hi ? "फोटो ऊँचाई" : "Photo height"}
                <input
                  type="number"
                  min="1"
                  value={height}
                  disabled={Boolean(requirement)}
                  onChange={(event) => setHeight(Number(event.target.value))}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground disabled:opacity-60"
                />
              </label>
              <label className="text-xs font-semibold text-muted-foreground">
                {hi ? "फाइल प्रकार" : "File type"}
                <select
                  value={format}
                  disabled={Boolean(requirement)}
                  onChange={(event) => setFormat(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground disabled:opacity-60"
                >
                  <option value="jpeg">JPG</option>
                  <option value="png">PNG</option>
                </select>
              </label>
              <div className="text-xs font-semibold text-muted-foreground">
                {hi ? "फोटो कैसे बनेगी" : "How it fits"}
                <p className="mt-2 rounded-lg border border-border px-3 py-2 text-foreground">
                  {hi ? "अपने हिसाब से काटें" : "Auto-crop to fit"}
                </p>
              </div>
            </div>

            {requirement && (
              <div className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
                {hi ? "इस परीक्षा के लिए" : "For this exam"}: {width} × {height} {hi ? "पिक्सेल" : "pixels"}
                {requirement.minSizeKB
                  ? ` · ${hi ? `कम से कम ${requirement.minSizeKB}` : `at least ${requirement.minSizeKB}`} KB`
                  : ""}
                {requirement.maxSizeKB
                  ? ` · ${hi ? `${requirement.maxSizeKB} तक` : `up to ${requirement.maxSizeKB}`} KB`
                  : ""}
                {requirement.format?.length ? ` · ${requirementFormat}` : ""}
              </div>
            )}

            {output && (
              <div
                className={`rounded-xl border px-4 py-3 ${
                  meetsRequirements
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-sm font-semibold ${
                    meetsRequirements ? "text-emerald-800" : "text-amber-800"
                  }`}
                >
                  {meetsRequirements ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
                  {meetsRequirements
                    ? hi ? "आपकी फोटो तैयार है" : "Your photo is ready"
                    : hi ? "कृपया जाँच करें" : "Please check"}
                </div>
                <p
                  className={`mt-1 text-xs ${
                    meetsRequirements ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  {width} × {height} {hi ? "पिक्सेल" : "pixels"} · {outputFormat} · {outputSize}
                  {output.warning
                    ? ` · ${output.warning.includes("below")
                        ? hi
                          ? "यह फोटो परीक्षा के लिए बहुत छोटी है. साफ फोटो चुनें."
                          : "This photo is too small for the exam. Try a clearer photo."
                        : output.warning}`
                    : meetsRequirements
                      ? hi
                        ? " · यह परीक्षा के नियमों के अनुसार है."
                        : " · It fits the rules for this exam."
                      : hi
                        ? " · यह फोटो अभी सभी नियमों के अनुसार नहीं है."
                        : " · This photo doesn't fit all the rules yet."}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={processImage}
                disabled={processing}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
              >
                {processing ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
                {processing
                  ? hi ? "तैयार हो रही है…" : "Making it ready…"
                  : hi ? "मेरी फोटो बनाएं" : "Make my photo"}
              </button>
              {output && (
                <button
                  onClick={download}
                  disabled={!meetsRequirements}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={16} />
                  {hi ? "फोटो सेव करें" : "Save photo"}
                </button>
              )}
              <button onClick={reset} className="ml-auto text-sm text-muted-foreground hover:text-foreground">
                {hi ? "दूसरी फोटो चुनें" : "Choose another photo"}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
