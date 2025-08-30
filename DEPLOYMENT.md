# デプロイメント手順

## GitHub Pagesでのデプロイ

### 1. GitHubリポジトリの作成

1. GitHub（https://github.com）にログイン
2. 新しいリポジトリを作成
   - Repository name: `20250831kyouhateizideWeb` （または任意の名前）
   - Public に設定（GitHub Pages を無料で使用するため）
   - README.md を追加しない（既に作成済みのため）

### 2. ローカルファイルをGitHubにアップロード（ブラウザで簡単操作）

**方法1: GitHubブラウザで直接アップロード（推奨・簡単）**

1. **新しいリポジトリを作成**
   - GitHub（https://github.com）にログイン
   - 右上の「+」→「New repository」
   - Repository name: `kyouhateizideWeb`
   - 「Public」を選択
   - 「Create repository」をクリック

2. **ファイルをアップロード**
   - 作成されたリポジトリページで「uploading an existing file」をクリック
   - フォルダ `/mnt/c/Users/dekot/Myprojects/20250831kyouhateizideWeb` からすべてのファイル・フォルダを選択してドラッグ&ドロップ
   - または「choose your files」でファイルを選択
   - Commit message: "教員お助けサイト「今日は定時で！」を追加"
   - 「Commit changes」をクリック

**方法2: GitHub Desktop使用（アプリダウンロードが必要）**

1. [GitHub Desktop](https://desktop.github.com/)をダウンロード・インストール
2. GitHubアカウントでログイン
3. 「Clone a repository from the Internet」→「Create a new repository on your hard drive」
4. Local path に `/mnt/c/Users/dekot/Myprojects/20250831kyouhateizideWeb` を設定
5. 「Create repository」
6. 作成したファイルが自動で検出されるので「Commit to main」
7. 「Publish repository」でGitHubにアップロード

### 3. GitHub Pagesの有効化

1. GitHubのリポジトリページにアクセス
2. 「Settings」タブをクリック
3. 左サイドバーの「Pages」をクリック
4. Source で「Deploy from a branch」を選択
5. Branch で「main」を選択
6. Folder で「/ (root)」を選択
7. 「Save」をクリック

### 4. デプロイの確認

- 数分後、サイトが以下のURLでアクセス可能になります：
  `https://[username].github.io/20250831kyouhateizideWeb/`

### 5. Google Sheets API の設定

#### APIキーの取得
1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 新しいプロジェクトを作成または既存のプロジェクトを選択
3. 「APIs & Services」→「Library」
4. 「Google Sheets API」を検索して有効化
5. 「APIs & Services」→「Credentials」
6. 「Create Credentials」→「API key」
7. 作成されたAPIキーをコピー

#### APIキーの設定
1. `js/script.js` ファイルを編集
2. `const API_KEY = 'YOUR_API_KEY_HERE';` の部分を実際のAPIキーに置換
3. 変更をコミット・プッシュ

```bash
git add js/script.js
git commit -m "Add Google Sheets API key"
git push
```

#### スプレッドシートの公開設定
1. 提供されたGoogle Sheetsを開く
2. 右上の「共有」ボタンをクリック
3. 「リンクを知っている全員」に設定
4. 権限を「閲覧者」に設定

### 6. URLの更新

以下のファイルで `[your-username]` と `[username]` を実際のGitHubユーザー名に置換：

- `index.html` (metaタグのog:url)
- `sitemap.xml` (全てのURL)
- `robots.txt` (Sitemap URL)

## サイト運用のコツ

### コンテンツの更新
- Google Sheetsでニュースやアプリ情報を更新するだけで、サイトに反映されます
- スプレッドシートの「News」「Apps」シートを編集してください

### パフォーマンス監視
- [PageSpeed Insights](https://pagespeed.web.dev/) でサイトの速度を定期チェック
- [Google Search Console](https://search.google.com/search-console) でSEOパフォーマンスを監視

### セキュリティ
- APIキーは定期的に再生成することを推奨
- 不要なアクセスを防ぐため、API使用量を監視

### バックアップ
- Google Sheetsは自動でバージョン履歴が保存されます
- GitHubにコードの履歴が保存されるため、いつでも以前のバージョンに戻せます

## トラブルシューティング

### サイトが表示されない場合
1. GitHub Pagesの設定を再確認
2. ブラウザのキャッシュをクリア
3. 数分待ってから再度アクセス

### Google Sheetsからデータが読み込まれない場合
1. APIキーが正しく設定されているか確認
2. スプレッドシートの共有設定を確認
3. ブラウザの開発者ツールでエラーメッセージを確認

### モバイル表示が崩れる場合
1. ブラウザの開発者ツールでレスポンシブ表示をテスト
2. 必要に応じてCSSを調整

## カスタマイズ例

### 色の変更
`css/style.css` の以下の部分を編集：
```css
.header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### フォントの変更
Google Fontsから別のフォントを選択し、HTMLのlinkタグとCSSのfont-familyを更新

### セクションの追加
1. `index.html` に新しいsectionを追加
2. 必要に応じてCSSとJavaScriptを更新