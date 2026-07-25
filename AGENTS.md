# AGENTS.md

## Project purpose
Build two outputs from one shared medical/reimbursement data source:

1. TC Device Navigator web application
2. A one-page A2 portrait PowerPoint poster titled 「体温管理療法」

## Folder responsibilities
- `app/`: Next.js web app only
- `poster/`: PowerPoint generation and poster outputs only
- `data/`: shared JSON data used by both app and poster
- `docs/`: requirements, source copy, and QA documents

## Medical content rules
- Never mix procedure reimbursement with material reimbursement.
- L008-2 evaluates patient/treatment criteria and is not tied to a specific device.
- Severe traumatic brain injury under L008-2 must prominently show `ICP monitoring 必須`.
- COOL LINE material reimbursement together with L008-2 in severe TBI must be described as:
  - billing experience exists, including in Kanagawa;
  - no rejection report known within the vendor's current knowledge;
  - formal MHLW interpretation is still pending.
- Do not invent or add “first-line”, “recommended”, or “preferred”.
- Do not show Quattro as an available device at Saiseikai Yokohamashi Tobu Hospital.
- Heart arrest/post-ROSC poster card must not list COOL LINE.
- Do not use AI-generated medical device images.

## App rules
- Mobile-first
- Large touch targets
- High contrast
- One-handed use
- Blue: procedure reimbursement
- Green: device
- Orange: material reimbursement/cost
- Red: mandatory criteria/caution
- Keep display copy in shared data files whenever practical
- Netlify deployment must be supported

## Poster rules
- A2 portrait, one page
- PowerPoint-native and fully editable
- Use PowerPoint shapes, text boxes, lines, and tables only
- No device photos
- Main focus: five disease cards
- Prioritize scanability over explanatory prose
- Reserve a 5 cm × 5 cm area for the future app QR code
- Include:
  - `2026年8月 大政作成`
  - `Created by Kosei Omasa`
  discreetly

## Change control
- App work must not modify `poster/` unless requested.
- Poster work must not modify `app/` unless requested.
- Before changing `data/`, explain why the shared data must change.
- Do not alter reimbursement values or eligibility criteria without explicit instruction.
