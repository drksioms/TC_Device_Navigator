# Codex Build Prompt

Build a Japanese Next.js + TypeScript app named “TC Device Navigator”.

Requirements:
- Read data from `devices.json` and `scenarios.json`.
- First screen: select disease/clinical scenario.
- Then show reimbursement code, points, criteria, candidate devices, material reimbursement, cautions.
- Colors:
  blue = procedure reimbursement
  green = device
  orange = material reimbursement/cost
  red = mandatory criteria/uncertainty
- Do not add “first-line” or “preferred”.
- Show “ICP monitoring必須” prominently for severe TBI L008-2.
- Clearly separate L008-2 procedure reimbursement from device-specific material reimbursement.
- COOL LINE + L008-2 in TBI:
  “神奈川県内を含む算定実績あり。メーカー把握範囲で査定報告なし。厚労省正式見解待ち。”
- Tobu devices: ICY, COOL LINE, Arctic Sun, Medi-Therm.
- Do not show Quattro as available.
- Add `/poster` as a print-friendly portrait page.
- Footer:
  “診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。”
