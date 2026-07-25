# TC Device Navigator / Poster Handoff

## Goal
Create:
1. A one-page vertical infographic poster.
2. A web app that guides users through:
   disease → reimbursement → devices → material reimbursement → cautions.

## Core rules
- Do not state “first-line” or “preferred”.
- Separate procedure reimbursement from material reimbursement.
- Severe TBI with L008-2 requires ICP monitoring.
- L008-2 is defined by patient/treatment criteria, not by a specific device.
- COOL LINE material reimbursement with L008-2 in TBI has billing experience, but no final MHLW clarification.
- Tobu Hospital has ICY and COOL LINE; no Quattro.
- Arctic Sun and Medi-Therm have no separate material reimbursement.
- Medi-Therm uses reusable blankets at Tobu Hospital.

## Repository structure

```text
.
├── app/                    # Next.js web application (not initialized yet)
├── data/                   # Shared source data for the app and poster
│   ├── devices.json
│   └── scenarios.json
├── docs/                   # Requirements, source copy, prompts, and QA
│   ├── CODEX_PROMPT.md
│   ├── QA_CHECKLIST.md
│   ├── poster_copy_master.md
│   └── requirements.md
├── poster/
│   ├── assets/             # Poster source assets
│   └── output/             # Generated PPTX, PDF, and preview files
├── AGENTS.md
├── README.md
└── TODO.md
```

The files in `data/` are the single shared data source for both outputs. Procedure
reimbursement and material reimbursement must remain separate.

## Planned startup

The app has not been generated yet. After the Next.js project is initialized in
`app/`, the planned local startup flow is:

```bash
cd app
npm install
npm run dev
```

The PowerPoint poster will be generated separately from `poster/`. No app or
PowerPoint artifacts are included in this setup step.
