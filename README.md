# 今日は定時で！ - 教員お助けサイト

教職員の皆さまの働き方改革を支援するWebサイトです。

## 特徴

- 📱 **レスポンシブデザイン**: PC、タブレット、スマートフォンに対応
- 🔄 **Google Sheets連携**: コンテンツの管理が簡単
- 🚀 **高速表示**: モダンな技術で軽量化
- 🎯 **SEO最適化**: 検索エンジンに見つけやすい構造
- ♿ **アクセシビリティ**: すべてのユーザーが利用しやすい設計

## 技術スタック

- HTML5
- CSS3 (Flexbox, Grid, カスタムプロパティ)
- Vanilla JavaScript
- Google Sheets API
- GitHub Pages

## セットアップ

### 1. リポジトリのクローン

\`\`\`bash
git clone https://github.com/[your-username]/20250831kyouhateizideWeb.git
cd 20250831kyouhateizideWeb
\`\`\`

### 2. Google Sheets APIの設定

1. [Google Cloud Console](https://console.cloud.google.com/)でプロジェクトを作成
2. Google Sheets APIを有効化
3. APIキーを取得
4. \`js/script.js\`の\`API_KEY\`を更新

### 3. GitHub Pagesでデプロイ

1. GitHubリポジトリの設定画面を開く
2. "Pages"セクションに移動
3. Source: "Deploy from a branch"
4. Branch: "main" / "master"
5. Folder: "/ (root)"

## Google Sheetsの設定

提供されたスプレッドシート: https://docs.google.com/spreadsheets/d/12Ds4QH2wQjtyJX_j3QXjlKK2-BDtdMQSWtXq6A1VNvE/edit

### Newsシート (働き方改革ニュース)
- A列: 日付 (YYYY-MM-DD)
- B列: タイトル
- C列: 説明
- D列: リンクURL

### Appsシート (Webアプリケーション)
- A列: アプリ名
- B列: 説明
- C列: リンクURL
- D列: アイコン（絵文字）

## カスタマイズ

### デザインの変更
\`css/style.css\`を編集してスタイルをカスタマイズできます。

### 機能の追加
\`js/script.js\`を編集して新しい機能を追加できます。

## ブラウザサポート

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## パフォーマンス

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## ライセンス

MIT License

## 貢献

Issues、Pull Requestsを歓迎します。

## お問い合わせ

サイトに関するご質問やご要望がございましたら、GitHubのIssuesにてお知らせください。