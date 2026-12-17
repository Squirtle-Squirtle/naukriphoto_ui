import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Library,
  Plane,
  Scale,
  Shield,
  Ship,
  Stethoscope,
  Train,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const LOGO_ASSETS = {
  "ssc.svg": "/logos/ssc.webp",
  "upsc.svg": "/logos/upsc.jpg",
  "ibps.svg": "/logos/ibps.png",
  "sbi.svg": "/logos/sbi.png",
  "rbi.svg": "/logos/rbi.png",
  "nabard.svg": "/logos/nabard.png",
  "lic.svg": "/logos/lic.svg",
  "niacl.svg": "/logos/niacl.webp",
  "epfo.svg": "/logos/epfo.svg",
  "nta.svg": "/logos/nta.png",
  "army.svg": "/logos/army.png",
  "navy.svg": "/logos/navy.png",
  "airforce.svg": "/logos/airforce.png",
  "afcat.svg": "/logos/airforce.png",
  "coastguard.svg": "/logos/coastguard.png",
  "delhi-police.svg": "/logos/delhi-police.png",
  "crpf.svg": "/logos/crpf.png",
  "bsf.svg": "/logos/bsf.png",
  "cisf.svg": "/logos/cisf.png",
  "itbp.svg": "/logos/itbp.png",
  "nbe.svg": "/logos/nbe.png",
  "aiims.svg": "/logos/aiims.png",
  "rrb.svg": "/logos/rrb.jpg",
};

/**
 * Renders an exam/service logo from the path declared in exams.xml.
 *
 * Props: { src, name, color, size?, rounded? }
 *
 * Falls back to a colored initials badge automatically if the image file
 * hasn't been dropped into /public/logos/ yet — so the UI never breaks
 * while real logo assets are being added.
 */
function getExamIcon(name) {
  const value = name.toLowerCase();
  if (value.includes("railway") || value.includes("rrb")) return Train;
  if (value.includes("bank") || value.includes("ibps") || value.includes("rbi")
      || value.includes("sbi") || value.includes("nabard") || value.includes("lic")
      || value.includes("niacl")) return Building2;
  if (value.includes("police") || value.includes("crpf") || value.includes("bsf")
      || value.includes("cisf") || value.includes("itbp") || value.includes("paramilitary")) {
    return Shield;
  }
  if (value.includes("army")) return Shield;
  if (value.includes("navy") || value.includes("coast guard")) return Ship;
  if (value.includes("air force") || value.includes("afcat")) return Plane;
  if (value.includes("neet") || value.includes("aiims") || value.includes("niper")
      || value.includes("gpat") || value.includes("medical")) return Stethoscope;
  if (value.includes("clat") || value.includes("ailet") || value.includes("law")) return Scale;
  if (value.includes("jee") || value.includes("gate") || value.includes("bits")
      || value.includes("vit") || value.includes("srm") || value.includes("comedk")
      || value.includes("wbjee") || value.includes("kcet") || value.includes("eamcet")
      || value.includes("cet") || value.includes("keam") || value.includes("cusat")) {
    return Zap;
  }
  if (value.includes("psc") || value.includes("state")) return Library;
  if (value.includes("cat") || value.includes("xat") || value.includes("cmat")
      || value.includes("mat") || value.includes("nmat") || value.includes("snap")) {
    return GraduationCap;
  }
  if (value.includes("upsc") || value.includes("ssc") || value.includes("cds")
      || value.includes("nda") || value.includes("capf") || value.includes("epfo")
      || value.includes("ese") || value.includes("cms")) return Landmark;
  if (value.includes("health") || value.includes("nursing")) return HeartPulse;
  return Landmark;
}

export default function ExamLogo({
  src,
  name,
  color,
  size = 44,
  rounded = "rounded-xl",
}) {
  const [failed, setFailed] = useState(false);
  const Icon = getExamIcon(name);
  const logoFile = src?.split("/").pop();
  const logoSrc = LOGO_ASSETS[logoFile] || src;
  const shortName = name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  useEffect(() => {
    setFailed(false);
  }, [logoSrc]);

  if (logoSrc && !failed) {
    return (
      <div
        className={`relative flex items-center justify-center shrink-0 overflow-hidden border border-border bg-white ${rounded}`}
        style={{
          width: size,
          height: size,
          boxShadow: `0 5px 14px ${color}26`,
        }}
        aria-label={`${name} logo`}
        role="img"
      >
        <img
          src={logoSrc}
          alt=""
          className="h-full w-full object-contain p-1.5"
          onError={() => setFailed(true)}
        />
        <span
          className="absolute bottom-1 right-1 flex h-[38%] min-w-[38%] items-center justify-center rounded-md bg-white px-1 text-[7px] font-black leading-none shadow-sm"
          style={{ color }}
        >
          {shortName}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 overflow-hidden ${rounded}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color} 0%, ${color}cc 100%)`,
        boxShadow: `0 5px 14px ${color}26`,
      }}
      aria-label={`${name} icon`}
      role="img"
    >
      <Icon
        size={size * 0.48}
        strokeWidth={2}
        className="text-white"
        aria-hidden="true"
      />
      <span
        className="absolute bottom-1 right-1 flex h-[43%] min-w-[43%] items-center justify-center rounded-md bg-white px-1 text-[8px] font-black leading-none"
        style={{ color }}
      >
        {shortName}
      </span>
    </div>
  );
}
