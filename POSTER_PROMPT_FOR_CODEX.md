# Poster implementation prompt

`poster/`に、PowerPointネイティブの1枚ポスターを生成する仕組みを作成してください。

出力:
- `poster/output/TC_Therapy_Poster_A2_v1.pptx`
- `poster/output/TC_Therapy_Poster_A2_v1.pdf`
- `poster/output/TC_Therapy_Poster_preview.png`

仕様:
- A2縦
- 1枚
- 完全編集可能
- python-pptx使用
- 写真なし
- AI生成画像なし
- PowerPoint図形、テキストボックス、線、表のみ
- タイトル: `体温管理療法`
- サブタイトル: `疾患別 保険適応・デバイスガイド`
- `令和8年度診療報酬対応`
- QRコード貼付欄を右下に約5 cm × 5 cm確保
- `2026年8月 大政作成`
- `Created by Kosei Omasa`

主役:
1. 心停止・心拍再開後
2. 重症頭部外傷
3. SAH／頭部外傷の発熱管理
4. 重症熱中症
5. 偶発性低体温症

必須:
- 心停止カードにはCOOL LINEを表示しない
- 重症頭部外傷では `ICP monitoring 必須`
- L008-2はデバイスを問わない処置料であることを明示
- 診療報酬と材料償還を分離
- COOL LINE＋L008-2材料償還は「算定実績あり・厚労省正式見解待ち」
- ICY 81,100円
- COOL LINE 77,400円
- Arctic Sun 個別材料償還なし
- Medi-Therm 個別材料償還なし
- 説明文を短くし、一覧性を優先

まずPPTXを生成し、PDF/PNG変換環境がなければ、その点を明示してPPTXと生成スクリプトを完成させてください。
