import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sauvage at Home (inspired-by, not Dior)
Batch: 10.00g concentrate + 40.00g 96% perfumer's alcohol = 50.00g: 20% loaded concentrate, ~13.6% aromatics.
Concentrate by weight: Calabrian bergamot FCF oil 2.60g; lavender oil 1.40g; Sichuan pepper CO2 0.50g; star anise oil 0.25g; ambroxan 20% in DPG 2.70g; vanilla absolute 20% in ethanol 1.05g; hedione 0.90g; Iso E Super 0.40g; DPG 0.20g. Total 10.00g.
In amber glass mix ambroxan/vanilla solutions, hedione, Iso E Super, DPG; stir in lavender, anise, pepper; bergamot last. Seal; macerate dark 14 days, swirl daily 7 days, rest 48h. Add alcohol slowly, shake gently, macerate 7 more days, bottle in dark sprayer. Trial small; judge after dilution.
Safety: check supplier/IFRA Cat.4 dermal limits first. Patch-test inner elbow 24h (not proof of safety); stop if burning/rash. Flammable: no flame/heat, ventilate, gloves/eye protection for concentrates; avoid eyes/broken skin/children/pets. Store cool/dark/upright; use within 12 months.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
