# インストールまでの手順

## 1. Rustコンパイラをインストール

```sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### バージョン確認

```sh
rustc --version
```

## 2. Laravel CLI をインストール

```sh
curl -fsSL https://laravel.com/install.sh | sh
```

### バージョン確認

```sh
laravel --version
```

## 3. プロジェクトの作成

```sh
laravel new example-app
```

詳しくは[公式ページ](https://laravel.com/rust/docs/installation)を確認

## 4. データベースの起動

Docker Desktop の Settings → Resources → WSL Integration で、使用するディストリビューションを有効にしておく。

```sh
docker compose up -d
laravel migrate
```

## 5. 開発サーバーの起動

```sh
npm install
laravel dev
```

http://localhost:8000 を開く。