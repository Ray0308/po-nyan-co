# Po-Nyan.co GOLF

Po-Nyan.co（ポニャンコ）のゴルフブランドサイトです。猫の肉球に着想を得たクラブ、フルセット、アパレル、ティー＆ボールを紹介し、ドライバー詳細、打感シミュレーター、カートまで操作できます。

掲載製品は開発中のコンセプトモデルを含みます。カートに入れても注文や支払いは発生しません。

## 使い方

- トップでドライバー、フルセット、製品一覧を見る
- 検索とカテゴリで製品を絞り込む
- VOID CLAW VX-01 の各パーツからドライバー詳細を開く
- 肉球を押して打感シミュレーターを試す
- カートに入れて参考合計を確認する（発売前のため決済はありません）

## ローカルで動かす

```bash
npm install
npm run dev
```

ブラウザで `http://127.0.0.1:43127` を開きます。ポートは起動時の指定に合わせてください。

本番相当の確認:

```bash
npm run build
npm start
```

## GitHub Pages

`main` に push すると GitHub Actions が静的ファイルを書き出し、GitHub Pages に公開します。公開 URL は `https://ray0308.github.io/po-nyan-co/` です。

ローカルで同じ書き出しを確認する場合:

```bash
npm run build:pages
```

`out` フォルダができます。GitHub Pages では `/po-nyan-co/` 配下で配信されます。
