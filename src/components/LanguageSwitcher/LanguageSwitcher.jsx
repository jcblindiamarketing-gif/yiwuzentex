"use client";

import { useEffect, useRef, useState } from "react";
import { FaGlobe, FaChevronDown } from "react-icons/fa";

// Languages shown in the switcher, A–Z: the jcblhandtools.com list plus 11 newer
// Google Translate languages (Cantonese, Kurdish Sorani, Lingala and others).
// Codes are Google Translate codes. To add or remove a language, edit this list only.
const LANGUAGES = [
  { code: "af", label: "Afrikaans" },
  { code: "sq", label: "Albanian" },
  { code: "am", label: "Amharic" },
  { code: "ar", label: "Arabic" },
  { code: "hy", label: "Armenian" },
  { code: "az", label: "Azerbaijani" },
  { code: "eu", label: "Basque" },
  { code: "be", label: "Belarusian" },
  { code: "bn", label: "Bengali" },
  { code: "bs", label: "Bosnian" },
  { code: "bg", label: "Bulgarian" },
  { code: "ca", label: "Catalan" },
  { code: "ceb", label: "Cebuano" },
  { code: "ny", label: "Chichewa" },
  { code: "yue", label: "Chinese (Cantonese)" },
  { code: "zh-CN", label: "Chinese (Simplified)" },
  { code: "zh-TW", label: "Chinese (Traditional)" },
  { code: "co", label: "Corsican" },
  { code: "hr", label: "Croatian" },
  { code: "cs", label: "Czech" },
  { code: "da", label: "Danish" },
  { code: "nl", label: "Dutch" },
  { code: "en", label: "English" },
  { code: "eo", label: "Esperanto" },
  { code: "et", label: "Estonian" },
  { code: "tl", label: "Filipino" },
  { code: "fi", label: "Finnish" },
  { code: "fr", label: "French" },
  { code: "fy", label: "Frisian" },
  { code: "gl", label: "Galician" },
  { code: "ka", label: "Georgian" },
  { code: "de", label: "German" },
  { code: "el", label: "Greek" },
  { code: "gn", label: "Guarani" },
  { code: "gu", label: "Gujarati" },
  { code: "ht", label: "Haitian Creole" },
  { code: "ha", label: "Hausa" },
  { code: "haw", label: "Hawaiian" },
  { code: "iw", label: "Hebrew" },
  { code: "hi", label: "Hindi" },
  { code: "hmn", label: "Hmong" },
  { code: "hu", label: "Hungarian" },
  { code: "is", label: "Icelandic" },
  { code: "ig", label: "Igbo" },
  { code: "id", label: "Indonesian" },
  { code: "ga", label: "Irish" },
  { code: "it", label: "Italian" },
  { code: "ja", label: "Japanese" },
  { code: "jw", label: "Javanese" },
  { code: "kn", label: "Kannada" },
  { code: "kk", label: "Kazakh" },
  { code: "km", label: "Khmer" },
  { code: "rw", label: "Kinyarwanda" },
  { code: "ko", label: "Korean" },
  { code: "ku", label: "Kurdish (Kurmanji)" },
  { code: "ckb", label: "Kurdish (Sorani)" },
  { code: "ky", label: "Kyrgyz" },
  { code: "lo", label: "Lao" },
  { code: "la", label: "Latin" },
  { code: "lv", label: "Latvian" },
  { code: "ln", label: "Lingala" },
  { code: "lt", label: "Lithuanian" },
  { code: "lb", label: "Luxembourgish" },
  { code: "mk", label: "Macedonian" },
  { code: "mg", label: "Malagasy" },
  { code: "ms", label: "Malay" },
  { code: "ml", label: "Malayalam" },
  { code: "mt", label: "Maltese" },
  { code: "mi", label: "Maori" },
  { code: "mr", label: "Marathi" },
  { code: "mn", label: "Mongolian" },
  { code: "my", label: "Myanmar (Burmese)" },
  { code: "ne", label: "Nepali" },
  { code: "no", label: "Norwegian" },
  { code: "om", label: "Oromo" },
  { code: "ps", label: "Pashto" },
  { code: "fa", label: "Persian" },
  { code: "pl", label: "Polish" },
  { code: "pt", label: "Portuguese" },
  { code: "pa", label: "Punjabi" },
  { code: "qu", label: "Quechua" },
  { code: "ro", label: "Romanian" },
  { code: "ru", label: "Russian" },
  { code: "sm", label: "Samoan" },
  { code: "gd", label: "Scottish Gaelic" },
  { code: "sr", label: "Serbian" },
  { code: "st", label: "Sesotho" },
  { code: "sn", label: "Shona" },
  { code: "sd", label: "Sindhi" },
  { code: "si", label: "Sinhala" },
  { code: "sk", label: "Slovak" },
  { code: "sl", label: "Slovenian" },
  { code: "so", label: "Somali" },
  { code: "es", label: "Spanish" },
  { code: "su", label: "Sundanese" },
  { code: "sw", label: "Swahili" },
  { code: "sv", label: "Swedish" },
  { code: "tg", label: "Tajik" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "th", label: "Thai" },
  { code: "ti", label: "Tigrinya" },
  { code: "tr", label: "Turkish" },
  { code: "tk", label: "Turkmen" },
  { code: "ak", label: "Twi (Akan)" },
  { code: "uk", label: "Ukrainian" },
  { code: "ur", label: "Urdu" },
  { code: "ug", label: "Uyghur" },
  { code: "uz", label: "Uzbek" },
  { code: "vi", label: "Vietnamese" },
  { code: "cy", label: "Welsh" },
  { code: "xh", label: "Xhosa" },
  { code: "yi", label: "Yiddish" },
  { code: "yo", label: "Yoruba" },
  { code: "zu", label: "Zulu" },
];

const COOKIE = "googtrans";

function readLanguage() {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
  if (!match) return "en";
  const code = decodeURIComponent(match[1]).split("/").pop();
  return LANGUAGES.some((l) => l.code === code) ? code : "en";
}

function writeLanguage(code) {
  const host = window.location.hostname;
  const root = host.replace(/^www\./, "");
  const domains = ["", `; domain=${host}`, `; domain=.${root}`];

  domains.forEach((d) => {
    if (code === "en") {
      document.cookie = `${COOKIE}=; path=/; max-age=0${d}`;
    } else {
      document.cookie = `${COOKIE}=/en/${code}; path=/; max-age=31536000${d}`;
    }
  });
}

// Google Translate changes page text directly. React can then fail to update
// those nodes during client-side navigation. This keeps such updates from
// crashing the page. It only runs when a non-English language is active.
function patchDomForTranslation() {
  if (typeof Node === "undefined" || Node.prototype.__zentrexPatched) return;
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return removeChild.apply(this, arguments);
  };
  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, ref) {
    if (ref && ref.parentNode !== this) return newNode;
    return insertBefore.apply(this, arguments);
  };
  Node.prototype.__zentrexPatched = true;
}

function loadGoogleTranslate() {
  if (document.getElementById("google-translate-script")) return;

  window.googleTranslateElementInit = function () {
    if (!window.google?.translate?.TranslateElement) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: LANGUAGES.map((l) => l.code).join(","),
        autoDisplay: false,
      },
      "google_translate_element"
    );
  };

  const script = document.createElement("script");
  script.id = "google-translate-script";
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}

export default function LanguageSwitcher({ align = "right" }) {
  const [current, setCurrent] = useState("en");
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  // On load: read the saved language and start Google Translate if needed
  useEffect(() => {
    const lang = readLanguage();
    setCurrent(lang);
    if (lang !== "en") {
      patchDomForTranslation();
      loadGoogleTranslate();
    }
  }, []);

  // Close the menu when clicking outside it
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const choose = (code) => {
    setOpen(false);
    if (code === current) return;
    writeLanguage(code);
    window.location.reload();
  };

  const short = current === "zh-CN" ? "ZH" : current === "zh-TW" ? "ZH-TW" : current.toUpperCase();

  return (
    <div ref={boxRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-gray-200 text-sm text-gray-700 hover:border-[#10797C] hover:text-[#10797C] transition-colors cursor-pointer"
      >
        <FaGlobe className="text-[#10797C]" />
        <span className="font-medium">{short}</span>
        <FaChevronDown className={`text-[10px] transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className={`absolute ${align === "left" ? "left-0" : "right-0"} mt-2 w-60 max-h-80 overflow-y-auto bg-white shadow-lg rounded-md py-1 z-[1000] border border-gray-100`}
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === current}
                onClick={() => choose(l.code)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${
                  l.code === current ? "text-[#10797C] font-semibold" : "text-gray-700"
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Hidden Google element and styles that hide Google's own top bar */}
      <div id="google_translate_element" style={{ display: "none" }} />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .goog-te-banner-frame, iframe.skiptranslate, .skiptranslate > iframe,
            #goog-gt-tt, .goog-te-balloon-frame, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
            body { top: 0 !important; position: static !important; }
            .goog-text-highlight { background: none !important; box-shadow: none !important; }
            font { background: transparent !important; box-shadow: none !important; }
          `,
        }}
      />
    </div>
  );
}