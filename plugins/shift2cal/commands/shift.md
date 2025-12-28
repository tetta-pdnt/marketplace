---
description: シフト画像を読み取りGoogleカレンダーに追加
argument-hint: <画像パス>
allowed-tools: Read, Write, Bash
---

# シフト画像からGoogleカレンダーに追加

画像パス: $ARGUMENTS

## 手順

1. Readツールで指定された画像を読み取り、シフト情報を抽出

2. シフトパターン:
   - 通し（通①など）: 09:30〜21:30
   - それ以外: 開始時刻から+9時間
   - 公、希: 休み（カレンダーに追加しない）

3. 抽出結果を表形式でユーザーに表示して確認を取る

4. 確認OKなら:
   - Writeツールで `/tmp/shifts_YYYY_MM.json` に保存（例: `/tmp/shifts_2025_12.json`）
   - Bashツールで `cd /Users/tetta/dev/marketplace/plugins/shift2cal && source .env && bun run start import /tmp/shifts_YYYY_MM.json -y -c $CALENDAR_ID` を実行

## JSON形式
```json
{
  "year": 2025,
  "month": 11,
  "shifts": [
    {"day": 1, "type": "通①", "time": "09:30"},
    {"day": 2, "type": "早②", "time": "10:00"}
  ]
}
```

## 注意
- 前月・翌月の日付は除外
- 画像が指定されていない場合はパスを聞く
