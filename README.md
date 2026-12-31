# HEI Pay 2027 — つながる、という資産。
2007年に同期として出会った友人に贈る架空の年賀状。実際の金融サービスではありません。

## GitHub Pages への配置
1. GitHubで新規リポジトリ `hei-pay-2027` を作成（通常の無料Pagesを使う場合はPublic）。
2. ZIPを解凍し、同じ階層にある全ファイルをリポジトリのルートにアップロード。隠しファイル .nojekyll も含める。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save。
4. Pagesで表示された公開URLに `ippei.html` または `shuhei.html` を付けてLINEで個別に送信。

例（実際の公開先に置換）：https://YOUR-USERNAME.github.io/hei-pay-2027/ippei.html

## 動作と注意
- 受取状態は端末・ブラウザごとのlocalStorage。受取後、ホームのお年玉をリセットから何度でも最初から遊べます。
- HTML上で遊ぶ年賀状です。PWAのインストール・オフライン対応機能はありません。
- QRは意図的に読み取り不能の模擬表示。決済・送金・カメラアクセス・外部APIはありません。
- VIPコンシェルジュは質問ごとにランダムなジョーク回答（同じ質問の連続同一回答を回避）。開き直すと履歴は消えます。ロゴを5回押すと隠しメッセージ。
- 専用ページは認証ではなく、URLを知っている人は閲覧可能。写真・動画は含めない。robots.txt/noindexは検索抑制でありアクセス制御ではない。
- 2027年は出会いから20周年を迎える年として表現。
