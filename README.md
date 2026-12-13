# Re:Body LP 要件メモ

## 目的・ターゲット
- 目的：無料カウンセリング付きの「体験トレーニング」の申し込みを増やすこと
- ターゲット：運動初心者の30〜40代女性
「ジムは続かなかった」「何から始めればいいか分からない」という人
- 雰囲気：あたたかくて親しみやすいサイトにしたいです。高級感よりも、初心者に寄り添う雰囲気

## セクション構成
1. ヘッダー（屋号ロゴ ＋各セクションボタン＋「体験を申し込む」ボタン）
- 左上に屋号ロゴ
- 各セクションボタン
  - Re:Bodyが選ばれる理由
  - 料金プラン
  - 体験当日の流れ
  - よくあるご質問

2. ファーストビュー（キャッチコピー ＋ 体験申し込みボタン）
- 無理せず自分の心地よいペースで自分磨きしませんか（仮）
- 体験申し込みボタン押下したらセクション7へスクロールする

3. Re:Bodyが選ばれる理由（強み4つ）
- 完全マンツーマン指導（グループレッスンではない）
- 完全予約制で、他の人の目が気にならない
- シャワー・着替え完備で手ぶらでOK
- トレーニングだけでなく、無理のない食事のアドバイスも付く

4. 料金プラン（3プラン ＋ 入会金の注記）
- 体験トレーニング（カウンセリング＋60分）    3,300円
- 月4回プラン    24,200円/月
- 月8回プラン    44,000円/月
※入会金22,000円。体験当日に入会すると入会金は無料。

5. 体験当日の流れ（3〜4ステップ）
- 来店・お着替え
- カウンセリング
- トレーニング
- ご案内

6. よくあるご質問（Q&A 4つ）
- 当日の来店時間、所要時間を教えてください。
- 体験レッスンの持ち物を教えてください。
- 運動経験がまったくなくても大丈夫ですか。
- 食事制限は厳しいですか。

7. 体験申し込みへの案内（大きめのボタン）
- 申し込みを後押しする一言（例：体験当日の入会で入会金0円）
- LINEで予約するボタン → LINEを開く
- 電話で予約するボタン → スマホでは電話がかかる

8. アクセス・営業時間
- 最寄り駅：みなと丘駅から徒歩5分
- 住所（仮）
- 営業時間：平日 10:00〜22:00 ／ 土日 9:00〜18:00
- 定休日：不定休
- 電話・LINE（仮の番号・ID）
- 地図（仮画像）

9. フッター
- LINEアイコン（その他SNS）
- 屋号
## 申し込みボタンの位置
- ヘッダー
- ファーストビュー
- 料金プラン
- 体験申し込みへの案内
- 右側にスクロールしてもついてくる小さな予約ボタン
ボタン押下したらセクション7へスクロールする

## デザインの方向性
- 色：ベース #FBF7F3／ベージュ #F2E8DF／くすみピンク #E3B8B0／
  申し込みボタンのみローズ #B9665C／文字 #5A4641／LINEボタン #06C755
- フォント：見出しは Zen Maru Gothic、本文は Noto Sans JP（16px・行間1.8）
- 形：角丸のカード、ピル型のボタン、うっすらした影、たっぷりの余白
- トーン：「がんばりすぎなくて大丈夫」と語りかける、です・ます調
- レイアウト：スマホ幅の縦並びを基本にする。PCでは一部を横並びにする
- ロゴ：テキストロゴ「Re:Body」
- 写真：仮画像

## 仮・未確定
- キャッチコピー
- 住所（仮）
- 電話・LINE（仮の番号・ID）
- 地図（仮画像）

## 検収と修正の記録
- スマホ幅で確認 → 申し込みボタンが小さかった → 大きくした
- 追従ボタンが本文に重なった → スマホのみ縦型に変更
- ファーストビューで追従ボタンが申し込みボタンに重なった → ファーストビューが見えている間は隠すように変更

## URL
- 本番：https://rebody-site.vercel.app
- GitHub：https://github.com/YabeTakae/rebody-site

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
