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