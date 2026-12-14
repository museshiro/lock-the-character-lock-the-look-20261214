// Lock the Character, Lock the Look — writes the entry formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `CHARACTER LOCK: Make a 6-panel reference sheet (front/side/back; neutral/smile/surprised; outfit) + 3 identity anchors: face shape, hair silhouette, signature color/prop. Use that sheet as image reference in EVERY shot, never text-only. IDENTITY STRING (paste verbatim): '[Name], [age], [face], [hair], [outfit], [prop], [palette], flat 2D storybook style, thick outline'. SHOT TEMPLATE: '[identity string] + [one action] + [one expression] + [wide/medium/close-up] + [reused background] + same lighting/proportions'. CONTINUITY: fixed seed, reference strength 0.75-0.9, character LoRA 0.6-0.8 if available; change only action/expression/camera between shots; regenerate any frame where an anchor drifts. VOICE LOCK: one TTS voice ID + pitch/speed preset for every line, same EQ/reverb, -14 LUFS. NEGATIVE: 'different face, new hairstyle, outfit change, extra fingers, morphing, style shift, watermark, subtitles'. FINISH: upscale, color LUT, 24fps, check first/last frame of each cut vs anchors.`;

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", entry, "utf8");
  } catch {
    // Keep exit code 0 even if the local filesystem is read-only.
  }
}

console.log(entry);
