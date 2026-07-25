# Codex setup prompt

このリポジトリには、TC Device Navigatorアプリと「体温管理療法」ポスターを並行して作成します。

最初に、リポジトリ内のREADME、AGENTS.md、TODO.md、docs、dataの全ファイルを読んでください。

その後、以下を実施してください。

1. 現在のファイル一覧を表示する
2. 不足フォルダを作成する
3. ファイルを以下の場所へ整理する
   - `devices.json`, `scenarios.json` → `data/`
   - `requirements.md`, `poster_copy_master.md`, `QA_CHECKLIST.md` → `docs/`
   - `CODEX_PROMPT.md` → `docs/`
4. `app/`, `poster/assets/`, `poster/output/` を作成する
5. 移動後のフォルダ構成を表示する
6. README.mdに新しい構成と起動予定を追記する
7. まだアプリやPowerPointは生成しない

重要：
- `data/`はAppとポスターの共通データです
- 診療報酬と材料償還を混同しない
- 重症頭部外傷L008-2では `ICP monitoring 必須`
- 心停止カードにはCOOL LINEを表示しない
- Quattroは東部病院採用デバイスに含めない
- AI生成の医療機器画像を使用しない
