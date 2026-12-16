# tastylog

Udemy 講座用の学習プロジェクトです。

## 別 PC でのセットアップ手順

1. リポジトリを最新の状態にする
   ```bash
   git pull
   cd connect/tastylog
   ```

2. Node.js のバージョンを揃える（nvm を利用している場合）
   ※ `process.loadEnvFile()` を使用しているため、Node.js v20.12+ / v22+ / v24+ が必要です。
   ```bash
   nvm use
   ```

3. `yarn` が未導入の場合のみ有効化
   ```bash
   corepack enable
   # もしくは: npm install -g yarn
   ```

4. 環境変数ファイルを作成
   ```bash
   cp .env.example .env
   ```
   必要に応じて `.env` の値を編集してください。

5. パッケージをインストール
   ```bash
   yarn install
   ```

## 起動方法

* ターミナルから起動:
  ```bash
  node app.js
  ```
* VS Code でデバッグ起動:
  `connect/tastylog` フォルダを VS Code で開き、デバッグ構成 **Launch Program**（`F5`）を実行してください。

## 運用メモ

* 講座を進めて `.env` に新しいキー（DB の接続情報など）を追加したときは、値（パスワード等）を伏せて `.env.example` にもキーだけ追記して push しておくと、別 PC での設定漏れを防げます。
