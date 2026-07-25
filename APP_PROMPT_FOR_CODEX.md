# App implementation prompt

`app/`にTC Device Navigatorを作成してください。

技術:
- Next.js
- TypeScript
- Tailwind CSS
- Netlify公開対応
- スマートフォン優先

共通データ:
- `../data/devices.json`
- `../data/scenarios.json`

初回実装範囲:
1. トップ画面
2. 疾患選択
3. 結果表示
4. 算定条件
5. 使用可能デバイス
6. 材料償還
7. 注意事項
8. 免責表示

表示ルール:
- 青: 診療報酬
- 緑: デバイス
- オレンジ: 材料償還
- 赤: 必須条件・不確実性
- 重症頭部外傷では `ICP monitoring 必須` を最も目立たせる
- 診療報酬と材料償還を別ブロックにする
- 「第一選択」「推奨」「望ましい」を追加しない
- `Created by Kosei Omasa` を控えめに表示

まず動く最小構成を完成させ、変更ファイル一覧と起動方法を示してください。
