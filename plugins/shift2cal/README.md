# shift2cal

シフト表の画像からGoogleカレンダーに予定を追加するClaude Codeプラグイン。

## コマンド

| コマンド | 説明 |
|---------|------|
| `/shift <画像パス>` | シフト画像を読み取りカレンダーに追加 |

## インストール

### 1. プラグインを追加

このディレクトリを任意の場所にクローン：

```bash
git clone https://github.com/your-username/shift2cal.git
cd shift2cal
bun install
```

### 2. Google Calendar APIの設定

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクト作成
2. 「Google Calendar API」を有効化
3. 「認証情報」→「OAuthクライアントID」（デスクトップアプリ）を作成
4. JSONをダウンロードして `credentials.json` として保存

### 3. Google認証

```bash
bun run start auth
```

## 使い方

Claude Codeでこのディレクトリを開き：

```
/shift ./shift.png
```

1. Claudeが画像を読み取りシフト情報を抽出
2. 確認を表示
3. OKならGoogleカレンダーに追加

## 対応シフトパターン

| パターン | 時間 |
|---------|------|
| 遅 | 12:30-21:30 |
| 早② | 10:00-19:00 |
| 早③ | 10:30-19:30 |
| 通① | 09:30-21:30 |
| 公/希 | 休み |

## 構造

```
shift2cal/
├── .claude-plugin/
│   └── plugin.json      # プラグインメタデータ
├── commands/
│   └── shift.md         # /shift コマンド
├── src/
│   ├── cli.ts           # CLIツール
│   └── lib/
│       ├── calendar.ts  # Google Calendar API
│       ├── parser.ts    # パーサー
│       └── types.ts     # 型定義
└── package.json
```

## 新しいコマンドを追加

1. `commands/` に `コマンド名.md` を作成
2. フロントマターを追加：

```markdown
---
description: コマンドの説明
argument-hint: <引数>
allowed-tools: Read, Write, Bash
---

# コマンドの内容
```

## ライセンス

MIT
