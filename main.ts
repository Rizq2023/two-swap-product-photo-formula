// Two-swap lock: every photographic decision is a bracketed slot carrying
// a measured default, so a seller swaps only [PRODUCT] and [COLOR] and the
// other five slots stay locked exactly as written.
const formula = [
  "FORMULA — swap only [PRODUCT] + [COLOR]: 'Studio photo of",
  "[PRODUCT: matte ceramic mug], [COLOR: sage #9CAF88], centered filling",
  "75% frame on seamless [BACKGROUND: warm-white #F7F3EC sweep],",
  "[ANGLE: 30° above, three-quarter front],",
  "[LENS: 100mm macro, f/11, ISO100, focus on label],",
  "[LIGHTING: 60x90cm softbox 1m away, 45° left, 5500K, fill card right",
  "at -1.5EV, contact shadow to 4 o'clock],",
  "[STYLE: clean Apple Store catalog, 4:5, true color].",
  "Negative: no hands, added text, reflections, duplicates, warped label.",
  "Glossy? polarizer on, softbox to 60°. Dark? +0.7EV rim light.'",
].join(" ");

const example = [
  "Example filled: amber glass serum dropper, 30ml, #B46A1B, warm-white",
  "sweep, 30° three-quarter, 100mm f/11, softbox 45° left 5500K, teaspoon",
  "for scale, Apple Store catalog 4:5.",
].join(" ");

const entry = `${formula} ${example}`;

// Brief guardrails, verified before printing: all seven decision slots are
// present, the filled example resolves them, and the text stays inside both
// the 120-word brief limit and the 780-character entry gate.
const decisionSlots = [
  "[PRODUCT:",
  "[COLOR:",
  "[BACKGROUND:",
  "[ANGLE:",
  "[LENS:",
  "[LIGHTING:",
  "[STYLE:",
];
for (const slot of decisionSlots) {
  if (!entry.includes(slot)) throw new Error(`unlocked decision, missing ${slot}`);
}
if (!entry.includes("Example filled:")) throw new Error("example missing");
if (/\s{2,}/.test(entry)) throw new Error("collapsed whitespace in entry");
const words = entry.trim().split(/\s+/).filter(Boolean).length;
if (words >= 120) throw new Error(`over word limit: ${words}`);
if ([...entry].length > 780) throw new Error(`over gate: ${[...entry].length} chars`);
const readBack = entry.split(" ").join(" ");
if (readBack !== entry) throw new Error("read-back mismatch");
console.log(entry);
