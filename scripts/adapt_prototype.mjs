import { readFileSync, writeFileSync } from "fs";

let src = readFileSync("src/prototype-reference.tsx", "utf8");

// Drop speech synthesis cancel on stop (AGENTS: no speech API)
src = src.replace(
  /if \(typeof window !== 'undefined' && 'speechSynthesis' in window\) \{\s*window\.speechSynthesis\.cancel\(\);\s*\}/,
  "// Speech API intentionally unused (AGENTS.md)."
);

// Drop speechSynthesis speak block; keep progress-bar timer only
src = src.replace(
  /if \(lang === 'en' && typeof window !== 'undefined' && 'speechSynthesis' in window\) \{[\s\S]*?\}\n\n    audioTimerRef/,
  "// Progress-bar simulation only — no speechSynthesis.\n\n    audioTimerRef"
);

// Remove Google Fonts CDN @import from the inline <style> block
src = src.replace(
  /@import url\('https:\/\/fonts\.googleapis\.com[^']+'\);\s*/,
  ""
);

// Demo / placeholder phones: never style as a live call affordance
src = src.replace(
  `{p.publicContact ? (
                      <div className="p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold flex items-center justify-center gap-2">
                        <PhoneCall className="w-4 h-4 text-[#E85D04]" />
                        <span>{p.publicContact}</span>
                      </div>
                    ) : (`,
  `{p.publicContact && !String(p.publicContact).includes("000") && !p.isDemoRecord ? (
                      <div className="p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold flex items-center justify-center gap-2">
                        <PhoneCall className="w-4 h-4 text-[#E85D04]" />
                        <span>{p.publicContact}</span>
                      </div>
                    ) : p.publicContact ? (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center justify-center gap-2">
                        <PhoneOff className="w-4 h-4" />
                        <span>{p.publicContact}</span>
                      </div>
                    ) : (`
);

writeFileSync("src/App.jsx", src);
console.log("Wrote src/App.jsx (" + src.length + " chars)");
