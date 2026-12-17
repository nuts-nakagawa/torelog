トレログ 1.0 Google Drive同期 試験版
Google Cloud Consoleでプロジェクトを作成、Drive APIを有効化、OAuth同意画面を設定し、ウェブアプリ用OAuthクライアントIDを作成してください。承認済みJavaScript生成元に実際のHTTPS公開URL（開発時は http://localhost:8080）を登録。テスト中は利用者をテストユーザーに追加。設定画面にクライアントIDを入力し接続します。クライアントシークレット不要。
同期は本人のDriveのトレログ/trelog.jsonに写真を含む全データを保存。端末はIndexedDB。旧localStorageから初回移行。旧データは移行後も残します。Google Sheetsへの自動出力、写真個別ファイル、Health Connect、全種目イラストは未実装。別端末の同時編集は避け、切替時に同期してから接続し復元してください。アクセストークン期限後は再接続。実際のOAuth通信・実機テスト未実施。公開前にテストしてください。

Ver.1.0.4-preview: 初回Google連携案内、スキップ、認証失敗時の再試行。既存保存領域は維持。実通信未検証。
