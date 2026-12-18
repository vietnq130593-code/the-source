// ĐỢT 8 CH7 — ASSEMBLE DRAFT §7.8+§7.9: skeleton bytes từ c7-r6-body.md (program slice — câu
// skeleton nguyên văn 100%) + prose mới từ c7-r7-parts.json. Output: c7-r7-draft.md.
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
const body = fs.readFileSync(`${T}/c7-r6-body.md`, "utf-8");
const parts = JSON.parse(fs.readFileSync(`${T}/c7-r7-parts.json`, "utf-8"));
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H79 = "## 7.9 Agentic Frameworks and Subgraph Retrieval\n";
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
const i78 = body.indexOf(H78), i79 = body.indexOf(H79), i710 = body.indexOf(H710);
if (i78 < 0 || i79 < 0 || i710 < 0 || !(i78 < i79 && i79 < i710)) throw new Error("ranh giới §7.8/§7.9/§7.10 sai");
const s78 = body.slice(i78 + H78.length, i79).trim();
const s79 = body.slice(i79 + H79.length, i710).trim();
const paras = (s) => s.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
const P = paras(s78), Q = paras(s79);
if (P.length !== 4) throw new Error(`§7.8 skeleton phải 4 đoạn, thực ${P.length}`);
if (Q.length !== 3) throw new Error(`§7.9 skeleton phải 3 đoạn, thực ${Q.length}`);
const p4 = P[3];
const cutA = p4.indexOf("Applications follow the failure modes:");
if (cutA < 0) throw new Error("không thấy điểm cắt P4 'Applications follow'");
const P4A = p4.slice(0, cutA).trimEnd(), P4B = p4.slice(cutA).trim();
const q3 = Q[2];
const c1 = q3.indexOf("The synergy of the two is the point:");
const c2 = q3.indexOf("The unsolved problem is scale:");
if (c1 < 0 || c2 < 0 || !(c1 < c2)) throw new Error("điểm cắt Q3 sai");
const Q3A = q3.slice(0, c1).trimEnd(), Q3B = q3.slice(c1, c2).trimEnd(), Q3C = q3.slice(c2).trim();
const c3 = Q3C.indexOf("Multimodal knowledge graphs extend");
if (c3 < 0) throw new Error("không thấy điểm cắt S4/S5 'Multimodal knowledge graphs extend'");
const S4 = Q3C.slice(0, c3).trimEnd(), S5 = Q3C.slice(c3).trim();
const curly = body.includes("’");
const fix = (s) => (curly ? s.replace(/'/g, "’") : s);
const merge = (sk, prose) => (sk + " " + fix(prose)).replace(/ {2,}/g, " ");
const G = [
  merge(P[0], parts.G11.post),
  merge(P[1], parts.G12.post),
  merge(P[2], parts.G13.post),
  merge(P4A, parts.G14.post),
  merge(P4B, parts.G15.post),
];
const H = [
  merge(Q[0], parts.H11.post),
  merge(Q[1], parts.H12.post),
  merge(Q3A, parts.H13.post),
  merge(Q3B, parts.H14.post),
  S4 + " " + fix(parts.H15.pre) + " " + S5 + " " + fix(parts.H15.post),
];
const draft = H78 + "\n" + G.join("\n\n") + "\n\n" + H79 + "\n" + H.join("\n\n") + "\n";
fs.writeFileSync(`${T}/c7-r7-draft.md`, draft);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
console.log(`curly apostrophe trong body: ${curly ? "CÓ (’ — prose đã convert)" : "KHÔNG (straight ')"}`);
console.log(`§7.8: ${wc(s78)} → ${wc(draft.slice(H78.length, draft.indexOf(H79)))} (5 khối: ${G.map(wc).join("/")}) — band đích 2000-2100, khối 369-450`);
console.log(`§7.9: ${wc(s79)} → ${wc(draft.slice(draft.indexOf(H79) + H79.length))} (5 khối: ${H.map(wc).join("/")}) — band đích 1450-1550, khối 270-330`);
const region = wc(draft);
console.log(`vùng: ${wc(s78) + wc(s79)} → ${region} (delta +${region - wc(s78) - wc(s79)} — band +2500-2900) · body sau: ${15344 - wc(s78) - wc(s79) + region}`);
console.log(`ĐÃ GHI c7-r7-draft.md (${draft.length} chars)`);
