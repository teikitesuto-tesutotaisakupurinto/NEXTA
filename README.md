# NEXTA

NEXTAは、生徒の学習と先生の指導を一つにつなぐ学習プラットフォームです。

## サービス構成

- **NEXTA HOME**：生徒のホーム。教材、学習、演習、結果、学習履歴を利用します。
- **NEXTA**：HOMEから利用する生徒向け学習体験。講義・演習・理解度確認・復習をNEXTA独自の仕組みで提供します。
- **NEXTA COACH**：先生専用画面。生徒・クラス・教材・学習状況を管理します。

AI機能、AI質問アプリ、独立したAIサービスは実装しません。

## 技術構成

- Frontend: HTML / CSS / JavaScript ES Modules
- Authentication: Firebase Authentication
- Database: Cloud Firestore
- Hosting: Render Static Site

## Firebase

既存のFirebaseプロジェクト `virtual-campus-34a41` を使用します。

NEXTA IDはFirebase Authentication内部で `<nexta-id>@nexta-id.firebaseapp.com` に変換します。画面ではIDとパスワードのみを使用します。

先生IDは半角数字6桁です。先生アカウントは管理者が発行し、Firestore `users/{uid}` に `role: "teacher"`（string）と `enabled: true`（boolean）を設定します。生徒は `role: "student"` と `enabled: true` を使用します。

## Render

- Repository: `teikitesuto-tesutotaisakupurinto/NEXTA`
- Branch: `main`
- Publish directory: `.`

## セキュリティ

- Firebase Admin SDK鍵やサービスアカウント鍵をブラウザーコードやGitHubへ登録しません。
- Firestore/Storageのアクセス制御はSecurity Rulesで行います。
- 利用者の権限は信頼できる管理者処理で付与し、クライアントから自己昇格できない設計にします。
- 学習コンテンツ、問題、解説、画面デザインはNEXTA独自に構築します。
