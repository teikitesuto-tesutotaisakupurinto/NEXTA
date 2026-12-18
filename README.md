# NEXTA

AIと人が支える個別最適化学習プラットフォーム。中学生向け5教科から開始し、前提単元の理解度に応じた学習ルート、AIによる段階的ヒント、教師向け進捗確認へ拡張します。

## 現在の実装

- NEXTA ID＋パスワードのログイン画面
- Firebase Authenticationによるログイン状態管理
- ログイン後の学習ホームの初期画面
- PC・タブレット・スマートフォン対応

## 技術構成

- Frontend: HTML / CSS / JavaScript ES Modules
- Authentication: Firebase Authentication
- Database: Cloud Firestore（次の実装段階）
- File storage: Firebase Storage（次の実装段階）
- AI: Gemini API（サーバー側連携を予定）
- Hosting: Render Static Site

## Firebase設定

既存のFirebaseプロジェクト `virtual-campus-34a41` を使用します。

Firebase ConsoleでAuthenticationのEmail/Passwordプロバイダを有効化し、Renderの公開ドメインをAuthenticationのAuthorized domainsへ追加してください。

## NEXTA IDの仕組み

画面ではNEXTA IDとパスワードだけを受け付けます。Firebase Authenticationの内部識別子として、IDを小文字化した `<nexta-id>@nexta-id.firebaseapp.com` を使用します。利用者のメールアドレスは収集しません。

初期版には一般ユーザー向け新規登録機能はありません。アカウント発行は管理者専用の安全なサーバー処理として追加する必要があります。初期テストユーザーをFirebase Consoleから作成する場合も、上記の内部識別子をメール欄に使用してください。

## Render Static Site

- Repository: `teikitesuto-tesutotaisakupurinto/NEXTA`
- Branch: `main`
- Build command: なし
- Publish directory: `.`

## セキュリティ

- Firebase Web API keyはWebアプリ識別用の設定値です。Firestore/Storageのアクセス制御はSecurity Rulesで必ず行ってください。
- Firebase Admin SDK鍵、サービスアカウント鍵、Gemini APIキーをブラウザーコードやGitHubへ登録しないでください。
- Firestore/Storageは本人・所属・権限に基づくSecurity Rulesを実装してから利用開始してください。
- NEXTA IDの重複確認とアカウント発行は、信頼できるサーバー側で実装します。

## 次の開発段階

1. 管理者によるNEXTA ID発行・利用者管理
2. Firestoreの学習データ構造とアクセス制御
3. 中学5教科の単元・前提関係データ
4. 診断テストと適応型学習ルート
5. Geminiによる段階的ヒント・解説
6. 教師用COACH画面と学習進捗分析

学習コンテンツ・問題・解説・適応ロジックはNEXTA独自に構築します。既存サービスの非公開コードや教材を複製しません。
