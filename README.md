# App Support

iOSアプリのサポートページとプライバシーポリシーを管理するリポジトリです。

## 構成

各アプリは独立したディレクトリで管理されています。

```
support/
├── _config.yml          # GitHub Pages設定
├── index.md             # トップページ
├── app-ads.txt          # AdMob用 app-ads.txt
└── {app-name}/          # 各アプリのディレクトリ
    ├── index.md         # アプリ紹介
    ├── privacy.md       # プライバシーポリシー
    ├── support.md       # サポートページ
    └── terms.md         # 利用規約（任意）
```

## GitHub Pagesの設定

1. GitHubでこのリポジトリをPublicで作成
2. Settings → Pages → Source を `main` ブランチの `/ (root)` に設定
3. 公開URLは `https://kazuki-oshino.github.io/support/` になります

## URL形式

各アプリのページは以下の形式でアクセスできます：

- アプリ紹介: `https://kazuki-oshino.github.io/support/{app-name}/`
- プライバシーポリシー: `https://kazuki-oshino.github.io/support/{app-name}/privacy`
- サポート: `https://kazuki-oshino.github.io/support/{app-name}/support`
- 利用規約: `https://kazuki-oshino.github.io/support/{app-name}/terms`

### のこりびの言語と料金

のこりびは各ページの言語メニューから、紹介・FAQ・規約・プライバシーの同じページへ切り替えられます。日本語は既存の `nokoribi/`、他の6言語はその下の各言語ディレクトリで管理します。[言語とナビゲーション](./_data/nokoribi/navigation.yml)

各言語の料金表は、明記した国・地域のストアにおける新規購入の標準価格例です。価格改定時はApp Store Connectの有効な月額・年額・買い切りの顧客価格を各ストアの商品ページと照合し、[料金データ](./_data/nokoribi/pricing.yml)の金額と確認日を更新してください。このデータは紹介と規約で共用し、FAQからは紹介の料金表へ案内しています。
