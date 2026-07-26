import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "poster", "output");
const PPTX = path.join(OUT, "TC_Therapy_Poster_A2_v1.pptx");
const PREVIEW = path.join(OUT, "TC_Therapy_Poster_preview.png");
const W = 1587;
const H = 2245;

const C = {
  navy: "#12324A", blue: "#1769AA", blueLt: "#EAF4FB",
  green: "#2E7D5A", greenLt: "#EAF6EF",
  orange: "#D86D18", orangeLt: "#FFF1E5",
  red: "#C62828", redLt: "#FDECEC",
  ink: "#18242D", muted: "#54636E", rule: "#C9D2D8",
  paper: "#F7F5F0", white: "#FFFFFF", pale: "#EEF2F4",
};
const FONT = "Noto Sans JP";

function shape(slide, name, x, y, w, h, fill = "none", line = "none", width = 0, geometry = "rect") {
  return slide.shapes.add({
    geometry, name, position: { left: x, top: y, width: w, height: h },
    fill, line: { style: "solid", fill: line, width },
  });
}

function text(slide, name, value, x, y, w, h, size, color = C.ink, bold = false, align = "left") {
  const s = shape(slide, name, x, y, w, h);
  s.text = value;
  s.text.style = {
    fontFamily: FONT, fontSize: size, color, bold, alignment: align,
    verticalAlignment: "middle",
  };
  return s;
}

function label(slide, value, x, y, w, color, pale) {
  shape(slide, `label-${value}-${x}-${y}`, x, y, w, 34, pale);
  text(slide, `label-text-${value}-${x}-${y}`, value, x + 8, y, w - 16, 34, 19, color, true);
}

function diseaseCard(slide, cfg) {
  const { x, y, w, h, title, code, points, criteria, devices, material, caution, mandatory } = cfg;
  shape(slide, `card-${title}`, x, y, w, h, C.white, C.rule, 2);
  shape(slide, `card-head-${title}`, x, y, w, 68, C.navy);
  text(slide, `card-title-${title}`, title, x + 20, y + 7, w - 40, 54, 27, C.white, true);
  let cy = y + 88;
  if (mandatory) {
    shape(slide, `mandatory-${title}`, x + 20, cy, w - 40, 48, C.red);
    text(slide, `mandatory-text-${title}`, mandatory, x + 28, cy, w - 56, 48, 22, C.white, true, "center");
    cy += 64;
  }
  label(slide, "診療報酬", x + 20, cy, 118, C.blue, C.blueLt);
  text(slide, `code-${title}`, `${code}　${points}`, x + 150, cy - 2, w - 170, 38, 23, C.blue, true);
  cy += 48;
  text(slide, `criteria-${title}`, criteria, x + 22, cy, w - 44, mandatory ? 56 : 94, 21, C.ink, false);
  cy += mandatory ? 64 : 106;
  label(slide, "デバイス", x + 20, cy, 118, C.green, C.greenLt);
  text(slide, `devices-${title}`, devices, x + 150, cy - 2, w - 170, 54, 20, C.green, true);
  cy += mandatory ? 46 : 64;
  label(slide, "材料償還", x + 20, cy, 118, C.orange, C.orangeLt);
  text(slide, `material-${title}`, material, x + 150, cy - 3, w - 170,
    mandatory ? 34 : h - (cy - y) - 22, mandatory ? 20 : 19, C.orange, true);
  if (caution) {
    const ch = mandatory ? 40 : 52;
    const cautionY = y + h - ch - (mandatory ? 8 : 18);
    shape(slide, `caution-${title}`, x + 20, cautionY, w - 40, ch, C.redLt, C.red, 1);
    text(slide, `caution-text-${title}`, caution, x + 30, cautionY, w - 60, ch, 17, C.red, true, "center");
  }
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const deck = Presentation.create({ slideSize: { width: W, height: H } });
  const slide = deck.slides.add();
  slide.background.fill = C.paper;

  shape(slide, "top-rule", 0, 0, W, 24, C.navy);
  text(slide, "title", "体温管理療法", 72, 65, 930, 105, 66, C.navy, true);
  text(slide, "subtitle", "疾患別 保険適応・デバイスガイド", 78, 172, 900, 54, 30, C.ink, true);
  shape(slide, "year-box", 1165, 72, 350, 74, C.blue);
  text(slide, "year-text", "令和8年度診療報酬対応", 1180, 78, 320, 62, 24, C.white, true, "center");
  text(slide, "header-note", "診療報酬名称：L008-2 体温維持療法 ／ L008-3 体温調節療法", 78, 230, 1180, 42, 23, C.muted, true);
  shape(slide, "header-rule", 72, 292, 1443, 3, C.navy);

  text(slide, "section-disease", "疾患別一覧", 72, 320, 420, 50, 31, C.navy, true);
  text(slide, "section-disease-note", "青：処置料　 緑：デバイス　 橙：材料償還　 赤：必須・注意", 830, 326, 685, 38, 20, C.muted, false, "right");

  diseaseCard(slide, {
    x: 72, y: 386, w: 700, h: 400,
    title: "心停止・心拍再開後",
    code: "L008-2", points: "12,200点／日（最大3日）",
    criteria: "直腸温36℃以下を24時間以上維持",
    devices: "ICY ／ Arctic Sun ／ Medi-Therm",
    material: "ICY 81,100円\n体表面機器：個別材料償還なし",
  });
  diseaseCard(slide, {
    x: 815, y: 386, w: 700, h: 400,
    title: "重症頭部外傷（体温維持）",
    code: "L008-2", points: "12,200点／日（最大3日）",
    criteria: "GCS 8以下／脳浮腫または頭蓋内血腫\n直腸温36℃以下を24時間以上維持",
    devices: "ICY ／ COOL LINE ／ Arctic Sun ／ Medi-Therm",
    material: "ICY 81,100円　 COOL LINE 77,400円",
    caution: "COOL LINE：算定実績あり／厚労省正式見解待ち",
    mandatory: "ICP monitoring 必須",
  });
  diseaseCard(slide, {
    x: 72, y: 824, w: 455, h: 390,
    title: "SAH／頭部外傷の発熱管理",
    code: "L008-3①", points: "5,000点／一連",
    criteria: "急性重症脳障害を伴う発熱",
    devices: "COOL LINE",
    material: "77,400円",
  });
  diseaseCard(slide, {
    x: 566, y: 824, w: 455, h: 390,
    title: "重症熱中症",
    code: "L008-3", points: "①5,000点／②11,000点",
    criteria: "深部体温40℃以上 かつ GCS 8以下",
    devices: "① COOL LINE\n② Arctic Sun／Medi-Therm",
    material: "COOL LINE 77,400円\n体表面機器：個別材料償還なし",
  });
  diseaseCard(slide, {
    x: 1060, y: 824, w: 455, h: 390,
    title: "偶発性低体温症",
    code: "L008-3", points: "①5,000点／②11,000点",
    criteria: "深部体温32℃以下",
    devices: "① 血管内\n② Arctic Sun／Medi-Therm",
    material: "血管内カテーテル：要確認\n体表面機器：個別材料償還なし",
  });

  shape(slide, "divider", 72, 1255, 1443, 3, C.navy);
  text(slide, "device-section", "院内採用物品｜デバイス比較", 72, 1280, 700, 48, 30, C.navy, true);
  const tx = [72, 392, 772, 1102];
  const tw = [320, 380, 330, 413];
  const headers = ["デバイス", "方式／使用", "材料償還", "関連する処置料"];
  headers.forEach((v, i) => {
    shape(slide, `th-${i}`, tx[i], 1340, tw[i], 50, C.navy, C.white, 1);
    text(slide, `tht-${i}`, v, tx[i] + 8, 1340, tw[i] - 16, 50, 20, C.white, true, "center");
  });
  const rows = [
    ["ICY", "血管内／4日", "81,100円", "L008-2"],
    ["COOL LINE", "血管内／7日", "77,400円", "L008-3①\nL008-2は治療要件で判断"],
    ["Arctic Sun", "体表面／単回使用パッド", "個別材料償還なし", "L008-2／L008-3②"],
    ["Medi-Therm", "体表面／再使用型", "個別材料償還なし", "L008-2／L008-3②"],
  ];
  rows.forEach((row, r) => row.forEach((v, i) => {
    const y = 1390 + r * 72;
    shape(slide, `td-${r}-${i}`, tx[i], y, tw[i], 72, r % 2 ? C.white : C.pale, C.rule, 1);
    text(slide, `tdt-${r}-${i}`, v, tx[i] + 12, y + 3, tw[i] - 24, 66, i === 3 && r === 1 ? 18 : 20,
      i === 0 ? C.green : i === 2 ? C.orange : C.ink, i === 0 || i === 2);
  }));

  text(slide, "important-title", "重要ポイント", 72, 1712, 420, 48, 30, C.navy, true);
  const points = [
    ["L008-2", "デバイスを問わない処置料。患者・治療条件で判断", C.blue, C.blueLt],
    ["必須", "重症頭部外傷でL008-2算定時は ICP monitoring 必須", C.red, C.redLt],
    ["別判定", "診療報酬（処置料）と材料償還は分けて確認", C.orange, C.orangeLt],
    ["COOL LINE", "L008-2併算定：算定実績あり／厚労省正式見解待ち", C.red, C.redLt],
  ];
  points.forEach((p, i) => {
    const y = 1775 + i * 76;
    shape(slide, `point-${i}`, 72, y, 990, 60, p[3]);
    text(slide, `point-key-${i}`, p[0], 92, y + 4, 150, 52, 20, p[2], true);
    text(slide, `point-body-${i}`, p[1], 250, y + 4, 790, 52, 21, C.ink, i === 1);
  });

  const qrPx = 189; // 5 cm at 96 dpi
  const qx = 1260, qy = 1775;
  shape(slide, "qr-frame", qx, qy, qrPx, qrPx, C.white, C.navy, 3);
  shape(slide, "qr-inner", qx + 16, qy + 16, qrPx - 32, qrPx - 32, "none", C.rule, 1);
  text(slide, "qr-label", "TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm", qx + 14, qy + 46, qrPx - 28, 96, 18, C.navy, true, "center");

  shape(slide, "footer-rule", 72, 2114, 1443, 2, C.rule);
  text(slide, "disclaimer",
    "診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",
    72, 2130, 1050, 38, 17, C.muted);
  text(slide, "date", "2026年8月 大政作成", 1180, 2118, 335, 35, 16, C.ink, true, "right");
  text(slide, "credit", "Created by Kosei Omasa", 1180, 2155, 335, 28, 13, C.muted, false, "right");

  const preview = await deck.export({ slide, format: "png", scale: 1 });
  await fs.writeFile(PREVIEW, new Uint8Array(await preview.arrayBuffer()));
  const layout = await slide.export({ format: "layout" });
  await fs.writeFile(path.join(ROOT, "poster", ".build", "poster.layout.json"), await layout.text());
  const pptx = await PresentationFile.exportPptx(deck);
  await pptx.save(PPTX);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
