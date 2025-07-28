import { v4 as uuidv4 } from "uuid";
import { licenses } from "./license_table";
import { users } from "./user_table";

export const talks = [
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[0].userId,
    time: "2025-07-22T16:45:30+09:00",
    content: "AWS第1章の問題を教えてください!"
  },  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[1].userId,
    time: "2025-07-22T16:50:30+09:00",
    content: "私も知りたいです！"
  },    {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[2].userId,
    time: "2025-07-22T16:55:30+09:00",
    content: "教えてあげましょう。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T17:00:30+09:00",
    content: "クラウドプラクティショナーの勉強方法、おすすめありますか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T17:05:30+09:00",
    content: "公式の模擬問題集が役立ちますよ！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T17:10:30+09:00",
    content: "ありがとうございます！試してみます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T17:15:30+09:00",
    content: "あと、毎日少しずつでも継続することが大事です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T17:20:30+09:00",
    content: "たしかに、継続は力なりですね！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T17:25:30+09:00",
    content: "皆さん、試験の申し込みってどこからやるんですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T17:30:30+09:00",
    content: "AWS認定の公式サイトからできますよ!"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T17:35:30+09:00",
    content: "ピアソンVUEかPSIを選べます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T17:40:30+09:00",
    content: "自宅で受験できるのは便利ですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T17:45:30+09:00",
    content: "そうなんですね！ありがとうございます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T17:50:30+09:00",
    content: "SAAの難易度ってどれくらいですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T17:55:30+09:00",
    content: "クラプラよりはかなり上がりますね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T18:00:30+09:00",
    content: "サービスをしっかり理解する必要があると思います。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T18:05:30+09:00",
    content: "おすすめの参考書はありますか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T18:10:30+09:00",
    content: "Ping-tのWeb問題集は非常に役立ちました！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T18:15:30+09:00",
    content: "私もPing-tおすすめします。解説も丁寧なので。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T18:20:30+09:00",
    content: "Udemyの講座も分かりやすいですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T18:25:30+09:00",
    content: "Udemyもチェックしてみます!"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T18:30:30+09:00",
    content: "AWSの無料枠、活用していますか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T18:35:30+09:00",
    content: "もちろん！実際に手を動かすのが一番の勉強になります。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T18:40:30+09:00",
    content: "EC2やS3を触ってみると理解が深まりますよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T18:45:30+09:00",
    content: "なるほど、実践ですね！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T18:50:30+09:00",
    content: "最近、新しいサービスが追加されましたね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T18:55:30+09:00",
    content: "常にアップデートを追いかけるのが大変です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T19:00:30+09:00",
    content: "ブログや公式ドキュメントで情報を集めています。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T19:05:30+09:00",
    content: "皆さんの情報収集方法、参考にさせていただきます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[1].userId,
    time: "2025-07-22T19:10:30+09:00",
    content: "セキュリティグループの設定って複雑じゃないですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T19:15:30+09:00",
    content: "最初は戸惑いますよね。IN/OUTの概念を理解するのが重要です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T19:20:30+09:00",
    content: "最小権限の原則で設定するのが基本ですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId,
    userId: users[0].userId,
    time: "2025-07-22T19:25:30+09:00",
    content: "ありがとうございます、意識してみます！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T19:30:30+09:00", content: "S3のバケットポリシーって難しいですよね？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T19:35:30+09:00", content: "IAMポリシーとの違いを理解するのがポイントです。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T19:40:30+09:00", content: "リソースベースのポリシーなので、S3バケットに直接適用されます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T19:45:30+09:00", content: "なるほど、勉強になります！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T19:50:30+09:00", content: "Lambdaのコールドスタートって気になりますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T19:55:30+09:00", content: "本番環境では影響出る場合もありますね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T20:00:30+09:00", content: "プロビジョンドコンカレンシーで対応できますよ。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T20:05:30+09:00", content: "そんな機能があるんですね！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T20:10:30+09:00", content: "Auroraのレプリカってどう使い分けますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T20:15:30+09:00", content: "リードレプリカは読み込み分散、クローンは開発用とかですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T20:20:30+09:00", content: "障害対策としても重要です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T20:25:30+09:00", content: "奥が深いですね..."
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T20:30:30+09:00", content: "VPCの設定、いつも迷います。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T20:35:30+09:00", content: "CIDRの範囲とルーティングテーブルが肝です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T20:40:30+09:00", content: "ネットワークの基礎知識も必要になります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T20:45:30+09:00", content: "ネットワークは苦手分野です..."
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T20:50:30+09:00", content: "CloudFrontのキャッシュ戦略ってどうしてますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T20:55:30+09:00", content: "静的コンテンツは長く、動的コンテンツは短くですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T21:00:30+09:00", content: "オリジンへの負荷軽減にもなります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T21:05:30+09:00", content: "パフォーマンス向上にも役立つんですね！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T21:10:30+09:00", content: "ELBの種類ってたくさんあって迷います。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T21:15:30+09:00", content: "ALBはHTTP/HTTPS、NLBはTCP/UDP、CLBはレガシーですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T21:20:30+09:00", content: "アプリケーション層かネットワーク層かで使い分けます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T21:25:30+09:00", content: "なるほど、そういうことですか！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T21:30:30+09:00", content: "コスト最適化ってどうしてますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T21:35:30+09:00", content: "使わないリソースは停止、予約インスタンスやSavings Plansの活用です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T21:40:30+09:00", content: "AWS Cost Explorerで分析するのもおすすめです。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T21:45:30+09:00", content: "コスト、意外と高くなりますもんね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T21:50:30+09:00", content: "CloudWatchでログ監視してますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T21:55:30+09:00", content: "エラーログをトリガーに通知を送る設定してます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T22:00:30+09:00", content: "メトリクスとアラームを適切に設定するのが重要です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T22:05:30+09:00", content: "監視も大事な要素ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T22:10:30+09:00", content: "デプロイって皆さんどうしてますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T22:15:30+09:00", content: "CodeDeployやCodePipelineを使っています。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T22:20:30+09:00", content: "CI/CDパイプラインを構築すると楽ですよ。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T22:25:30+09:00", content: "自動化、魅力的ですね！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T22:30:30+09:00", content: "DynamoDBとRDSの使い分けって難しいですよね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T22:35:30+09:00", content: "リレーショナルか、NoSQLかですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-22T22:40:30+09:00", content: "スケール性やデータ構造で選びます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-22T22:45:30+09:00", content: "使いどころを見極めるのが大事ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-22T22:50:30+09:00", content: "ECSとEKS、どちらを使っていますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-22T22:55:30+09:00", content: "ECSは手軽、EKSはKubernetesを深く使うならですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T00:00:30+09:00", content: "Fargateを使えばサーバー管理の手間が減ります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T00:05:30+09:00", content: "コンテナはまだ触ったことないです。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T00:10:30+09:00", content: "Systems Manager、便利ですよね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T00:15:30+09:00", content: "パッチ適用やリモート実行など、運用に欠かせません。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T00:20:30+09:00", content: "監査やインベントリ管理にも使えます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T00:25:30+09:00", content: "活用してみたいです！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T00:30:30+09:00", content: "AWSのCLI、使ってますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T00:35:30+09:00", content: "自動化スクリプトで必須ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T00:40:30+09:00", content: "GUIより素早く操作できるのが魅力です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T00:45:30+09:00", content: "コマンドラインも勉強しないとですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T00:50:30+09:00", content: "Glacierのアーカイブ、使ったことありますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T00:55:30+09:00", content: "めったにアクセスしないデータを長期保存するのに最適です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T01:00:30+09:00", content: "取り出しに時間がかかるので注意が必要です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T01:05:30+09:00", content: "安価に保存できるのは魅力ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T01:10:30+09:00", content: "AWS Certified Solution Architect - Professional、目指してます！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T01:15:30+09:00", content: "それはすごい！かなりの難易度ですよ。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T01:20:30+09:00", content: "サービス間の連携を深く理解する必要があります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T01:25:30+09:00", content: "応援しています！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T01:30:30+09:00", content: "ECS Fargateで開発環境作ってます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T01:35:30+09:00", content: "サーバーレスで手軽に構築できるのが良いですよね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T01:40:30+09:00", content: "コストも抑えられますし。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T01:45:30+09:00", content: "試してみたいです！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T01:50:30+09:00", content: "CloudFormationでインフラ管理してますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T01:55:30+09:00", content: "IaC（Infrastructure as Code）で管理すると、再現性が高まります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T02:00:30+09:00", content: "Terraformも人気ですよね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T02:05:30+09:00", content: "まだ手動でやってます..."
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T02:10:30+09:00", content: "GuardDutyの検知アラート、結構ありますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T02:15:30+09:00", content: "不審なアクティビティを自動で検知してくれるので助かります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T02:20:30+09:00", content: "セキュリティ対策は必須ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T02:25:30+09:00", content: "セキュリティは常に気になります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T02:30:30+09:00", content: "AWS Step Functions、使ったことありますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T02:35:30+09:00", content: "複雑なワークフローを視覚的に管理できます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T02:40:30+09:00", content: "Lambdaと組み合わせて使っています。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T02:45:30+09:00", content: "ワークフローの自動化、便利そうですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T02:50:30+09:00", content: "Cognitoでユーザー認証って簡単ですか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T02:55:30+09:00", content: "非常に簡単に実装できますよ。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T03:00:30+09:00", content: "ソーシャルログインもサポートしています。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T03:05:30+09:00", content: "認証基盤の構築、難しそうに感じてました。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T03:10:30+09:00", content: "Glueのデータ変換、使っていますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T03:15:30+09:00", content: "ETL処理に重宝しています。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T03:20:30+09:00", content: "サーバーレスで大規模データ処理ができるのが良いですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T03:25:30+09:00", content: "データ処理もAWSでできるんですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T03:30:30+09:00", content: "Kinesisでリアルタイムデータ処理してます？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T03:35:30+09:00", content: "ストリーミングデータ分析に使えますよ。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T03:40:30+09:00", content: "IoTデータ収集にも活用できます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T03:45:30+09:00", content: "リアルタイム処理、難しそうです。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T03:50:30+09:00", content: "SageMakerで機械学習モデル作ってます？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T03:55:30+09:00", content: "モデルの学習からデプロイまで一貫して行えます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T04:00:30+09:00", content: "幅広いフレームワークをサポートしています。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T04:05:30+09:00", content: "機械学習、興味あります！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T04:10:30+09:00", content: "Route 53のルーティングポリシー、どう使い分けますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T04:15:30+09:00", content: "シンプル、フェイルオーバー、レイテンシーベースなど様々です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T04:20:30+09:00", content: "ユースケースに合わせて選択します。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T04:25:30+09:00", content: "DNSも奥が深いですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T04:30:30+09:00", content: "AWS Well-Architected Frameworkって知ってます？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T04:35:30+09:00", content: "AWS環境を最適化するためのベストプラクティス集です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T04:40:30+09:00", content: "信頼性、セキュリティ、パフォーマンスなど多角的に評価できます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T04:45:30+09:00", content: "品質向上に役立ちそうですね！"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T04:50:30+09:00", content: "AWS Configで設定変更監視してますか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T04:55:30+09:00", content: "リソースの設定履歴を記録できるので、監査にも役立ちます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T05:00:30+09:00", content: "予期せぬ変更を検知できます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T05:05:30+09:00", content: "変更履歴は大事ですよね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T05:10:30+09:00", content: "AWS Organizationsで複数アカウント管理してます？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T05:15:30+09:00", content: "一元管理できるので、ガバナンスが効きやすくなります。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T05:20:30+09:00", content: "サービスコントロールポリシーで制限もかけられます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T05:25:30+09:00", content: "大規模な組織だと必須ですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T05:30:30+09:00", content: "AWS WAFの設定って難しいですか？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T05:35:30+09:00", content: "SQLインジェクションやクロスサイトスクリプティング対策に有効です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T05:40:30+09:00", content: "マネージドルールを使うと簡単です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T05:45:30+09:00", content: "Webアプリケーションの保護に役立ちますね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T05:50:30+09:00", content: "AWS Batchでバッチ処理してます？"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T05:55:30+09:00", content: "大規模な並列処理に最適です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T06:00:30+09:00", content: "Dockerコンテナで実行できるので、環境構築も楽です。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, time: "2025-07-23T06:05:30+09:00", content: "バッチ処理の高速化に貢献しそうですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[1].userId, time: "2025-07-23T06:10:30+09:00", content: "EFSとFSx、使い分けがよく分からないです。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[2].userId, time: "2025-07-23T06:15:30+09:00", content: "EFSはNFS、FSxはWindowsファイルサーバーやLustreですね。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[3].userId, time: "2025-07-23T06:20:30+09:00", content: "ファイルシステムの互換性で選びます。"
  },
  {
talkId: uuidv4(), licenseId: licenses[0].licenseId, userId: users[0].userId, "time": "2025-07-23T06:25:30+09:00", "content": "用途によって違うんですね！"
  },



// ここからCCNAについて



  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:10:15+09:00",
    content: "CCNAの勉強を始めようと思うんですけど、何から手をつけるのがおすすめですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:11:30+09:00",
    content: "お、いいですね！私も最近始めました。とりあえず黒本（公式ガイド）を買ってみましたよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:12:05+09:00",
    content: "私はUdemyの講座から入りました。動画だとイメージしやすくて良いです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:12:55+09:00",
    content: "経験者からすると、まずPacket Tracerをダウンロードして、実際にネットワークを組んでみるのが一番早いかも。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:14:10+09:00",
    content: "皆さんありがとうございます！Packet Tracer、無料なんですね。早速使ってみます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:15:20+09:00",
    content: "Packet Tracer、最初はコマンドとか全然分からなかったです（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:16:00+09:00",
    content: "show run とか show ip interface brief とか、基本的なコマンドをまず覚えると楽になりますよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:18:30+09:00",
    content: "なるほど...。やっぱりサブネット計算が最初の壁ですかね？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:19:00+09:00",
    content: "サブネットは誰もが通る道ですね。でも一度理解すれば、パズルみたいで楽しくなります。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:20:15+09:00",
    content: "私はまだ全然楽しくないです...。毎日計算問題やってます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:22:45+09:00",
    content: "2進数に慣れるのがポイントですね。128, 64, 32, 16, 8, 4, 2, 1 の数字の並びを呪文のように唱えてました。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:23:50+09:00",
    content: "参考になります！問題集はPing-tが良いって聞きましたけど、どうですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:25:00+09:00",
    content: "Ping-tは必須レベルだと思います。特にコマ問（コマンド入力問題）は実践的で力がつきます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:26:30+09:00",
    content: "私もPing-tで金を目指して頑張ってます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:28:00+09:00",
    content: "OSPFとEIGRPの違いとか、最初は混乱しますよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:30:10+09:00",
    content: "まだそこまで辿り着いてないです...。覚えること多そうですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:31:05+09:00",
    content: "一つ一つ着実にやっていくしかないですね。STP（スパニングツリープロトコル）あたりも結構ハマりやすいポイントです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:33:00+09:00",
    content: "あ、STP、まさに今やってるところです。ルートブリッジの選出とか...。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:34:20+09:00",
    content: "これもPacket Tracerで実際にスイッチを繋いで、ポートの役割が変わるのを見ると面白いですよ。なんでループしちゃいけないのか、とか。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:36:00+09:00",
    content: "なるほどー。やっぱり手を動かすのが大事なんですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:38:15+09:00",
    content: "皆さん、1日どれくらい勉強時間とってますか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:39:00+09:00",
    content: "受験前は平日2時間、休日4-5時間くらいやってましたね。短期集中型で。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:40:30+09:00",
    content: "私もそれくらいでした。通勤中にUdemyの動画を見たり、スキマ時間を活用して。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:41:50+09:00",
    content: "すごい...。まずは毎日1時間続けるところから始めてみます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:42:30+09:00",
    content: "継続が一番大事ですよね。頑張りましょう！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:45:00+09:00",
    content: "試験のシミュレーション問題って、最近はどんな感じなんですかね？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:46:10+09:00",
    content: "私が受けたときは、トラブルシューティング系が多かったですね。設定を見て、どこが間違ってるか特定する、みたいな。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:47:00+09:00",
    content: "うわー、実践的だ...。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:48:20+09:00",
    content: "だからやっぱりPing-tのコマ問とかPacket Tracerが効いてくるんですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:50:00+09:00",
    content: "ですね。あと、時間配分も大事です。シミュレーションで時間使いすぎないように。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:52:30+09:00",
    content: "分からなかったら一旦フラグ立てて飛ばす勇気も必要です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T15:53:45+09:00",
    content: "試験のテクニックもあるんですね。勉強になります。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:55:00+09:00",
    content: "ACL（アクセス制御リスト）も苦手です。standardとextendedの違いとか、inとoutの向きとか。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T15:56:15+09:00",
    content: "ACLは「送信元に近く、具体的に」が基本ですね。これも図を書いて、トラフィックの流れをイメージするのが一番です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T15:57:30+09:00",
    content: "最後に暗黙のdeny anyがあるのを忘れないように（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T15:58:00+09:00",
    content: "それで何度も間違えました（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T16:00:00+09:00",
    content: "皆さんのおかげで、勉強の進め方が具体的にイメージできました！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T16:01:10+09:00",
    content: "私もモチベーション上がりました！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T16:02:00+09:00",
    content: "CCNA取ると、ネットワークの基本が体系的に理解できるので、仕事にも絶対役立ちますよ。頑張ってください。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T16:03:15+09:00",
    content: "インフラエンジニアとしての信頼度が変わりますよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T16:05:00+09:00",
    content: "3ヶ月後の試験を目標に頑張ってみます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T16:06:00+09:00",
    content: "お、いい目標ですね！私もそれくらいを目指そうかな。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T16:08:20+09:00",
    content: "途中で分からないことがあったら、ここで質問し合うのも良いですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T16:09:00+09:00",
    content: "いつでもどうぞ。答えられる範囲で協力しますよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T16:10:00+09:00",
    content: "心強いです！ありがとうございます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T16:11:30+09:00",
    content: "IPv6の範囲って、皆さんどう対策してますか？結構広いですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T16:13:00+09:00",
    content: "IPv6は深追いしすぎず、基本的なアドレスの種類（グローバルユニキャスト、リンクローカルとか）と、省略表記のルールをまず押さえるのがいいと思います。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[2].userId,
    time: "2025-07-28T16:14:15+09:00",
    content: "そうですね。あとはEUC-64の計算方法くらいですかね。試験で問われやすいのはそのあたりです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T16:15:30+09:00",
    content: "なるほど、的を絞って勉強するのが大事ですね。ありがとうございます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[1].licenseId,
    userId: users[0].userId,
    time: "2025-07-28T16:17:00+09:00",
    content: "みんなで合格目指して頑張りましょう！"
  },


  //　ここからCCNPについて

  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-03T10:00:00+09:00",
    content: "皆さん、今日からCCNPの勉強会、よろしくお願いします！まずはENCORからですよね？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-03T10:05:15+09:00",
    content: "よろしくお願いします！まずは公式ガイドを読み進めるのがセオリーですかね？結構分厚いですが…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-03T10:12:30+09:00",
    content: "ですね。僕は動画教材と並行して進めようと思ってます。Udemyの講座が評判良いみたいですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-03T11:30:00+09:00",
    content: "皆さんよろしくお願いします！実機触りながらじゃないと頭に入らないタイプなので、CMLを準備しました。一緒に頑張りましょう！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-05T18:00:45+09:00",
    content: "最初のアーキテクチャの章、覚えること多くないですか？w"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-05T19:21:50+09:00",
    content: "わかります。SD-AccessとかSD-WANとか、新しい技術の概要を掴むのが大変ですね…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-06T22:15:00+09:00",
    content: "とりあえず暗記系は後回しにして、仮想化の章から進めてます。こっちはまだイメージしやすいかも。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-08T08:30:10+09:00",
    content: "L2のSTP周り、やっぱり奥が深いですね。CCNAの知識だけだと全然足りないのを実感してます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-08T09:00:55+09:00",
    content: "ですね。特にRapid PVST+とかMSTとか、細かい設定が多くて混乱します。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-10T21:45:00+09:00",
    content: "EIGRPの設定、CMLで試してみました。ネイバーがなかなか上がってこなくて30分くらいハマりました…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-10T22:00:30+09:00",
    content: "お疲れ様です！K値の不一致とか、AS番号の間違いとか、初歩的なミスが多いですよね（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-11T12:05:00+09:00",
    content: "EIGRPのパス計算、FS（Feasible Successor）の条件がややこしい…。図を書いて整理しないとダメですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-14T08:15:20+09:00",
    content: "今週からOSPFに入ります！エリアの概念が重要ですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-14T18:30:00+09:00",
    content: "OSPFのLSAタイプ、多すぎません？全部覚えるの無理ゲーな気が…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-14T18:42:15+09:00",
    content: "主要なLSA（Type1, 2, 3, 5, 7）の役割と、どのルータが生成するかを抑えるのが大事らしいですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-15T23:00:00+09:00",
    content: "スタブエリアとかNSSAとか、特殊エリアの動作確認をラボでやってみると理解が深まりました！おすすめです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-17T20:10:50+09:00",
    content: "皆さん、進捗どうですか？僕は今、再配送で詰まってます…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-17T20:18:00+09:00",
    content: "わかります。ルートマップ使ったフィルタリングとか、メトリックの調整とか考え始めると頭がパンクします。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-18T10:00:00+09:00",
    content: "再配送はトラブルの元になりやすいから、試験でも問われやすいポイントらしいですね。重点的にやらないと。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-20T15:30:00+09:00",
    content: "いよいよBGPの章に突入。ここが一番の山場な気がする。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-20T16:00:45+09:00",
    content: "BGP、パスアトリビュートの種類と優先順位を覚えるのが大変…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-21T22:50:00+09:00",
    content: "iBGPとeBGPの違い、スプリットホライズンのルール、ちゃんと理解できてないとコマンド打っても動かないですね…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-22T08:10:00+09:00",
    content: "ルートリフレクタとかコンフェデレーションとか、大規模構成の技術も出てきて範囲が広大ですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-23T23:30:00+09:00",
    content: "BGPのラボ組んでみましたが、show ip bgp summaryとにらめっこする時間が長いです（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-25T19:00:15+09:00",
    content: "公式ガイド、一通り読み終わりました！でも、知識が定着している自信は全くないです（笑）"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-25T19:05:30+09:00",
    content: "早いですね！お疲れ様です。ここから問題演習ですか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-07-25T19:10:00+09:00",
    content: "はい、BosonのExSimをやってみようと思ってます。評判いいみたいなので。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-07-27T11:25:40+09:00",
    content: "Boson、僕も使いましたけど、本番さながらの難易度で良いですよ。解説も丁寧ですし。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T21:00:00+09:00",
    content: "そろそろ試験日程を決めないと、ダラダラしちゃいそうですね。8月末あたりを目標にしようかな。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-07-28T21:08:15+09:00",
    content: "いいですね！目標があるとモチベーション上がりますよね。僕も追随します！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-08-01T20:30:00+09:00",
    content: "Bosonやってみたら、正答率50%くらいでした…。ワイヤレスと自動化の分野が壊滅的です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-08-01T20:33:45+09:00",
    content: "最初はそんなもんですよ！そこからがスタートです。間違えた問題を徹底的に復習するのが大事です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-08-02T14:10:00+09:00",
    content: "自動化、範囲が広いですよね。JSONのデータ構造とか、AnsibleのPlaybookの書き方とか、Pythonスクリプトの基礎とか。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-08-03T18:55:20+09:00",
    content: "QoSの分野も苦手です。マーキング、キューイング、ポリシングとか、用語が似てて混同しちゃいます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-08-03T19:02:00+09:00",
    content: "QoSは設定の順番と、それぞれの技術がどの段階で機能するのかを図で覚えるとスッキリしますよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-08-05T22:40:00+09:00",
    content: "セキュリティの章も意外とボリュームありますね。AAAとか。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-08-08T08:00:50+09:00",
    content: "8月末の試験、予約しました！もう後には引けない…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-08-08T08:15:00+09:00",
    content: "おお！すごい！僕も今日中に予約します！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-08-10T13:20:30+09:00",
    content: "皆さん追い込みモードですね！体調管理だけは気をつけてくださいね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-08-12T23:10:00+09:00",
    content: "僕も予約しました！いよいよって感じですね。Bosonの2周目に入ります。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-08-15T21:00:00+09:00",
    content: "コマンドの細かいオプションとか、showコマンドで何が見れるかとか、暗記が追い付かないです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-08-15T21:05:15+09:00",
    content: "シミュレーション問題対策として、主要なshowコマンドは指が覚えるくらい叩いておいた方が良さそうですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-08-18T19:40:00+09:00",
    content: "試験まであと10日ほどですね。新しいことには手を出さず、今までやったことの復習に集中するのが吉です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-08-20T22:00:55+09:00",
    content: "Bosonの正答率がやっと8割超えてきました！少し自信ついてきたかも。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-08-22T23:00:00+09:00",
    content: "IPv6のOSPFv3とかEIGRP for IPv6とか、IPv4との違いをちゃんと整理しておかないと混乱しますね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-08-25T08:30:00+09:00",
    content: "いよいよ今週ですね…。緊張してきました。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[2].userId,
    time: "2025-08-25T09:15:20+09:00",
    content: "今までやってきたことを信じて、落ち着いて問題文をよく読めば大丈夫です！応援してます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[0].userId,
    time: "2025-08-28T18:00:00+09:00",
    content: "終わりました…。結果は…合格でした！皆さんのおかげです！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[1].userId,
    time: "2025-08-28T18:05:30+09:00",
    content: "おめでとうございます！！すごい！僕も明後日頑張ります！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[2].licenseId,
    userId: users[3].userId,
    time: "2025-08-29T17:45:00+09:00",
    content: "やりました！私も合格しました！BGPのシミュレーション問題が出て焦りました…。"
  },


  // ここから、TOEICについて


  
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-07-10T21:00:00+09:00",
    content: "今日からTOEIC勉強会、よろしくお願いします！まずは目標スコアの共有からしませんか？僕は860点を目指してます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-07-10T21:05:30+09:00",
    content: "よろしくお願いします！私はまずは730点を超えたいです。やっぱり公式問題集から始めるのがいいんですかね？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-07-10T21:12:00+09:00",
    content: "ですね！公式問題集は必須だと思います。あと単語は『金のフレーズ』が鉄板みたいですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-07-11T08:30:15+09:00",
    content: "皆さんよろしくお願いします！目標は900点です！リスニング対策でシャドーイングを始めました。一緒に頑張りましょう！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-07-13T22:45:00+09:00",
    content: "早速、公式問題集を解いてみましたが、Part7が全然終わりませんでした…。時間配分が課題です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-07-14T12:30:50+09:00",
    content: "わかります。私もPart5の文法問題で考え込んじゃって、リーディングの時間が足りなくなりました。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-07-15T23:00:00+09:00",
    content: "Part5は1問30秒以内で解くのが理想らしいですね。『文法特急』っていう本が解説分かりやすくておすすめですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-07-17T20:15:00+09:00",
    content: "Part2の間接的な応答、難しくないですか？Yes/Noで答えられない質問が増えてる気がします。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-07-17T20:21:30+09:00",
    content: "本当にそう思います。消去法で解かないと正解できない問題が多いですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-07-20T18:30:00+09:00",
    content: "金のフレーズ、毎日やってるんですが、なかなか覚えられなくて…。皆さんはどうやって単語覚えてますか？"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-07-20T18:35:45+09:00",
    content: "僕はabceedっていうアプリを使ってます。音声も聞けるし、クイズ形式で復習できるので記憶に定着しやすいですよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-07-22T22:50:00+09:00",
    content: "Part3, 4の先読みの練習してます。設問と選択肢を先に読んでおくだけで、聞き取るべきポイントが絞れて楽になりますね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-07-24T21:20:10+09:00",
    content: "公式問題集の2周目に入りました。1回目よりは解けるようになってるけど、まだまだ間違える問題が多いです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-07-26T15:00:00+09:00",
    content: "そろそろ試験日を決めないとですね。8月の公開テストに申し込もうかと思ってます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-07-26T15:08:20+09:00",
    content: "いいですね！目標があるとモチベーション上がりますよね。私も申し込みます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-07-28T09:00:00+09:00",
    content: "8月の試験、申し込みました！ここから追い込みですね！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-07-30T23:15:00+09:00",
    content: "僕も申し込みました！リーディングの時間配分、Part5を10分、Part6を10分、Part7を55分で練習してます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-08-01T20:45:30+09:00",
    content: "最近、通勤中にリスニングの倍速再生を聞いてるんですが、耳が慣れてきて通常速度がゆっくり聞こえるようになってきました！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-08-03T17:50:00+09:00",
    content: "それ、いい方法ですね！私も試してみます。Part7のNOT問題が苦手です…。本文のどこに根拠があるか探すのに時間がかかります。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-08-05T22:30:00+09:00",
    content: "わかります。NOT問題は選択肢から見ていって、本文に記述があるものを消していく方が早い場合もありますよ。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-08-08T21:00:15+09:00",
    content: "模試の復習で、間違えた問題の理由を分析するようにしました。「語彙力不足」なのか「文法知識不足」なのか「集中力切れ」なのか、とか。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-08-10T11:40:00+09:00",
    content: "分析、大事ですよね。私はいつもPart7の最後の方で集中力が切れて、正答率がガクッと下がります…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-08-12T23:05:50+09:00",
    content: "2時間ぶっ通しの集中力、本当にきついですよね。本番と同じ時間帯に模試を解く練習も効果的らしいです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-08-15T08:10:00+09:00",
    content: "試験まであと10日くらいですね。新しい教材には手を出さず、今までやった問題集の復習に集中しようと思います。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-08-18T22:20:00+09:00",
    content: "ですね。特に間違えた問題と、勘で当たった問題を完璧にするのが大事ですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-08-20T21:30:45+09:00",
    content: "当日の持ち物リスト作りました。受験票、証明写真、HBの鉛筆、消しゴム、腕時計…。忘れ物しないようにしないと。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[2].userId,
    time: "2025-08-22T20:55:00+09:00",
    content: "いよいよ今週末ですね！前日はしっかり睡眠とって、万全の体調で臨みましょう！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[3].userId,
    time: "2025-08-23T12:00:00+09:00",
    content: "直前で緊張してきました…。でも、ここまで頑張ってきた自分を信じて、実力を出し切ってきます！"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[0].userId,
    time: "2025-08-24T18:00:00+09:00",
    content: "試験、終わりましたー！皆さんお疲れ様でした！個人的にはリスニングがいつもより難しく感じました…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[3].licenseId,
    userId: users[1].userId,
    time: "2025-08-24T18:05:10+09:00",
    content: "お疲れ様でした！わかります！Part1の写真問題でちょっと迷うのがありました。あとは結果を待つのみですね！"
  },


  // ここから英検1級

  
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[0].userId,
    time: "2025-08-15T20:00:00+09:00",
    content: "今日から英検の勉強を始めたいと思います！皆さん、何級を目指していますか？私は1級に挑戦します。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[1].userId,
    time: "2025-08-15T20:05:45+09:00",
    content: "よろしくお願いします！私は準1級を目指しています。とにかく単語が難しいですね…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[2].userId,
    time: "2025-08-15T22:10:00+09:00",
    content: "私も準1級です！『パス単』をひたすら回してます。1級は語彙のレベルが異次元だと聞きますが…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[3].userId,
    time: "2025-08-16T09:30:00+09:00",
    content: "皆さん頑張りましょう！私も1級目標です。ライティングが鬼門なので、トピック別にエッセイを書き溜めていこうと思ってます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[0].userId,
    time: "2025-08-18T21:50:20+09:00",
    content: "1級の単語、本当に壁ですよね。見たこともない単語ばかりで心が折れそうです。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[1].userId,
    time: "2025-08-20T22:00:00+09:00",
    content: "準1級の過去問を解いてみましたが、長文読解で時間が足りなくなります。内容一致問題が苦手です。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[2].userId,
    time: "2025-08-22T19:30:15+09:00",
    content: "ライティングは、構成（序論→本論2つ→結論）をしっかり決めて書く練習が大事ですよね。使える表現のストックを増やしてます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[3].userId,
    time: "2025-08-25T23:00:00+09:00",
    content: "リスニングのPart2、リアルライフ形式のナレーション問題、集中力が続かないです…。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[0].userId,
    time: "2025-08-27T08:45:00+09:00",
    content: "The Japan Times Alphaとかを読んで、アカデミックな文章に慣れるようにしています。これが結構効くかも。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[1].userId,
    time: "2025-08-29T21:10:50+09:00",
    content: "二次試験の面接対策も兼ねて、シャドーイングを始めました。発音改善にもなって一石二鳥な気がします。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[2].userId,
    time: "2025-09-01T22:30:00+09:00",
    content: "準1級の面接、4コマのナレーションが瞬時にストーリーを組み立てるのが難しいですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[3].userId,
    time: "2025-09-03T20:55:00+09:00",
    content: "面接対策は、オンライン英会話で模擬練習するのが一番効果的だと思います。場慣れが大事ですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[0].userId,
    time: "2025-09-05T19:00:30+09:00",
    content: "10月の試験、申し込みました！これで追い込むしかないですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[1].userId,
    time: "2025-09-05T20:15:00+09:00",
    content: "私も申し込みました！いよいよですね。過去問で間違えた箇所の復習に力を入れます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[2].userId,
    time: "2025-09-08T22:40:00+09:00",
    content: "ライティングは、環境問題、教育、テクノロジーとか頻出トピックの賛成・反対意見をいくつか用意しておくと楽ですよね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[3].userId,
    time: "2025-09-10T23:10:45+09:00",
    content: "1級の面接のスピーチトピック、社会性が高くて難しい…。日頃からニュースを見て自分の意見を英語で考える癖をつけてます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[0].userId,
    time: "2025-09-13T14:25:00+09:00",
    content: "時間をきっちり測って過去問を解くようにしたら、焦りがすごいです。時間配分、本当に重要ですね。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[1].userId,
    time: "2025-09-16T21:55:20+09:00",
    content: "ラストスパートですね！パス単をもう1周、総復習します。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[2].userId,
    time: "2025-09-18T22:00:00+09:00",
    content: "皆さん、頑張りましょう！エッセイの型を最後にもう一度確認しておきます。"
  },
  {
    talkId: uuidv4(),
    licenseId: licenses[4].licenseId,
    userId: users[3].userId,
    time: "2025-09-20T10:18:00+09:00",
    content: "いよいよ一次試験が来週ですね。前日はしっかり休んで、万全の状態で臨みましょう！健闘を祈ります！"
  },
];