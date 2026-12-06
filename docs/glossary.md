# 対訳表

ユビキタス言語（日本語）と、TypeScript の実装名の対応を定めます。クラス名・プロパティ名・メソッド名は、
この表に従って記述します。表に無い用語が必要になった場合は、名前を定める前に確認してください。

対象は、`features/coupon.feature` のうち、背景と
「購入金額が最低購入金額に 1 円足りない場合はクーポンを使えない」シナリオに必要な範囲です。
シナリオを追加するたびに、この表も更新します。

| ユビキタス言語 | 分類 | クラス | プロパティ・メソッド | 備考 |
|---|---|---|---|---|
| 金額 | 値オブジェクト | `Money` | `equals(Money)` | 負の値を許さない。コンストラクタの引数の名前は `amount`。`equals` の引数の名前は `other` |
| 会員ランク | 値オブジェクト | `MembershipRank` | `of(string)`、`equals(MembershipRank)` | 一般 `General`・ゴールド `Gold`・プラチナ `Platinum` の3つの静的な読み取り専用インスタンスを持つ。`of` は日本語の名称からインスタンスを得る静的メソッドで、引数の名前は `displayName`。`equals` の引数の名前は `other` |
| 有効期限 | 値オブジェクト | `ExpirationDate` | `equals(ExpirationDate)` | 当日まで有効。コンストラクタの引数の名前は `date`。`equals` の引数の名前は `other` |
| 券種コード | 値オブジェクト | `CouponCode` | `equals(CouponCode)` | クーポンを識別する。コンストラクタの引数の名前は `value`。`equals` の引数の名前は `other` |
| 適用結果 | 値オブジェクト | `CouponApplicationResult` | `equals(CouponApplicationResult)` | 成否・エラーメッセージ・割引額・支払金額。コンストラクタの引数の名前は `successful`、`errorMessage`、`discountAmount`、`paymentAmount` の順。`equals` の引数の名前は `other` |
| クーポン | エンティティ | `Coupon` | `equals(Coupon)` | 識別子は券種コード。コンストラクタの引数の名前は `couponCode`、`minimumPurchaseAmount`、`maximumDiscountAmount`、`expirationDate`。`equals` の引数の名前は `other` |
| 買い物かご | エンティティ | `Cart` | | コンストラクタの引数の名前は `totalAmount`、`membershipRank` |
| 割引計算 | ドメインサービス | `DiscountCalculationService` | | |
| クーポンを適用する | メソッド | `DiscountCalculationService` | `apply(Coupon, Cart, Date)` | 戻り値は `CouponApplicationResult`、引数の名前は `coupon`、`cart`、`now`、ステップ定義はこれを呼び出す。判定は有効期限、最低購入金額の順に行い、両方を満たさない場合は有効期限切れのメッセージを返す。適用できない場合は `CouponApplicationResult.failure` を返す。適用できる場合の割引額の計算は現時点では実装せず、`throw new Error('未実装')` のままとする |
| クーポンが使えるか | メソッド | `DiscountCalculationService` | `canApply(Coupon, Cart, Date)` | 戻り値は `boolean`、引数の名前は `coupon`、`cart`、`now` |
| 業務ルール違反 | エラー | `DomainError` | `constructor(string, { cause?: Error })` | `Error` を継承、値オブジェクトやエンティティの制約に反する値を渡された場合にスローする。引数の名前は `message`、`options`。原因となるエラーを包む場合は `options.cause` に渡す |
| 金額が他の金額より少ないか | メソッド | `Money` | `isLessThan(Money)` | 戻り値は `boolean`、引数の名前は `other` |
| 指定した日が有効期限内か | メソッド | `ExpirationDate` | `isValidOn(Date)` | 当日まで有効。引数の日時の日付（ローカル時刻の年月日）が有効期限の日付以前であれば `true`。引数の名前は `dateTime`。`toISOString` は UTC に変換するため使用しない |
| 最低購入金額を満たすか | メソッド | `Coupon` | `isSatisfiedBy(Money)` | 引数は購入金額で、名前は `totalAmount`。購入金額が最低購入金額以上であれば `true` |
| クーポンが有効期限内か | メソッド | `Coupon` | `isValidOn(Date)` | 引数の名前は `now`。`ExpirationDate.isValidOn` に委譲する |
| 適用の失敗 | メソッド | `CouponApplicationResult` | `static failure(string, Money)` | 静的ファクトリメソッド。引数はエラーメッセージと購入金額で、名前は `errorMessage`、`paymentAmount`。成否は `false`、割引額は 0 円、支払金額は購入金額とする |
| 最低購入金額未満のエラーメッセージ | 文言 | `DiscountCalculationService` | | 「{最低購入金額} 円以上のお買い上げでご利用いただけます」。金額は最低購入金額から生成し、3桁ごとにカンマで区切る（`Intl.NumberFormat('en-US')`） |
| 有効期限切れのエラーメッセージ | 文言 | `DiscountCalculationService` | | 「このクーポンは有効期限が切れています」 |
| 券種コード | プロパティ | `Coupon` | `couponCode` | 型は `CouponCode` |
| 最低購入金額 | プロパティ | `Coupon` | `minimumPurchaseAmount` | 型は `Money` |
| 割引上限額 | プロパティ | `Coupon` | `maximumDiscountAmount` | 型は `Money` |
| 有効期限 | プロパティ | `Coupon` | `expirationDate` | 型は `ExpirationDate` |
| 同一のクーポンか | メソッド | `Coupon` | `equals(Coupon)` | 券種コードが等しければ同一とみなす。戻り値は `boolean`、引数の名前は `other` |
| 購入金額 | プロパティ | `Cart` | `totalAmount` | 型は `Money` |
| 会員ランク | プロパティ | `Cart` | `membershipRank` | 型は `MembershipRank` |
| 会員ランクの名称 | プロパティ | `MembershipRank` | `displayName` | 型は `string`（一般・ゴールド・プラチナ）、`of` はこの値で探索する |
| 成否 | プロパティ | `CouponApplicationResult` | `successful` | 型は `boolean` |
| エラーメッセージ | プロパティ | `CouponApplicationResult` | `errorMessage` | 型は `string`（成功時は空文字列） |
| 割引額 | プロパティ | `CouponApplicationResult` | `discountAmount` | 型は `Money` |
| 支払金額 | プロパティ | `CouponApplicationResult` | `paymentAmount` | 型は `Money` |
| 金額の値 | プロパティ | `Money` | `amount` | 型は `number`（円単位の整数） |
| 券種コードの値 | プロパティ | `CouponCode` | `value` | 型は `string` |
| 有効期限の日付 | プロパティ | `ExpirationDate` | `date` | 型は `string`（`YYYY-MM-DD` 形式） |

プロパティはすべて `readonly` とし、コンストラクタで設定します。

## ステップ定義

ステップ定義は、`features/step_definitions/coupon.steps.ts` に記述し、`@cucumber/cucumber` の
`Given`、`When`、`Then` で登録します。関数は、`Given('…', function couponExists(couponCode: string) { … })` のように
名前付きの関数式とし、関数名と引数は次の表に従います。`{string}` と `{int}` は Cucumber 式のパラメータで、
それぞれ `string` と `number` の引数になります。

| 種別 | ステップ文 | 関数名 | 引数 |
|---|---|---|---|
| 前提 | クーポン {string} が存在する | `couponExists` | `couponCode: string` |
| 前提 | クーポン {string} の最低購入金額は {int} 円である | `couponHasMinimumPurchaseAmount` | `couponCode: string`、`minimumPurchaseAmount: number` |
| 前提 | クーポン {string} の割引上限額は {int} 円である | `couponHasMaximumDiscountAmount` | `couponCode: string`、`maximumDiscountAmount: number` |
| 前提 | クーポン {string} の有効期限は {string} である | `couponExpiresOn` | `couponCode: string`、`expirationDate: string` |
| 前提 | 割引額の端数は切り捨てる | `discountFractionIsTruncated` | なし |
| 前提 | ポイントは {int} ポイントを {int} 円として計算する | `pointRateIs` | `points: number`、`yen: number` |
| 前提 | 現在日時は {string} である | `currentDateTimeIs` | `now: string` |
| 前提 | ポイントを利用しない | `pointsAreNotUsed` | なし |
| 前提 | 会員ランクは {string} である | `membershipRankIs` | `membershipRank: string` |
| 前提 | カートの購入金額は {int} 円である | `cartTotalAmountIs` | `totalAmount: number` |
| もし | クーポン {string} を適用する | `applyCoupon` | `couponCode: string` |
| ならば | クーポンの適用は失敗する | `couponApplicationFails` | なし |
| ならば | エラーメッセージ {string} が表示される | `errorMessageIsShown` | `errorMessage: string` |
| ならば | 割引額は {int} 円である | `discountAmountIs` | `discountAmount: number` |
| ならば | 支払金額は {int} 円である | `paymentAmountIs` | `paymentAmount: number` |

関数名は、前提では状況を表す名前（`couponExists` など）、もしでは動詞から始まる名前（`applyCoupon`）、
ならばでは検証する内容を表す名前（`couponApplicationFails` など）とします。

`.feature` で「かつ」と記述されたステップは、直前のステップと同じ種別（`Given` または `Then`）で
定義します。金額は `{int}` で受け取り、`number` の引数とします。`Money` への変換はステップ定義の中で行います。

### ステップ定義が保持する状態

シナリオの状態は、`features/support/world.ts` の World クラス `CouponWorld` のプロパティに保持し、
`setWorldConstructor` で Cucumber.js に登録します。ステップ定義の関数は `this: CouponWorld` の型注釈を持つ
`function` 式とし、背景の各ステップで受け取った値をプロパティに保持して、「もし」のステップで `Coupon` と `Cart` を
生成します。Cucumber.js はシナリオごとに World を生成するため、プロパティの値が別のシナリオに持ち越されることは
ありません。シナリオの途中で設定されるプロパティは、未設定の状態を表すために `undefined` を許容する型とします。

| 用語 | プロパティ | 型 | 設定するステップ |
|---|---|---|---|
| 券種コード | `couponCode` | `CouponCode` | クーポン {string} が存在する |
| 最低購入金額 | `minimumPurchaseAmount` | `Money` | クーポン {string} の最低購入金額は {int} 円である |
| 割引上限額 | `maximumDiscountAmount` | `Money` | クーポン {string} の割引上限額は {int} 円である |
| 有効期限 | `expirationDate` | `ExpirationDate` | クーポン {string} の有効期限は {string} である |
| ポイントの換算率のポイント数 | `pointRatePoints` | `number` | ポイントは {int} ポイントを {int} 円として計算する |
| ポイントの換算率の金額 | `pointRateYen` | `number` | ポイントは {int} ポイントを {int} 円として計算する |
| 現在日時 | `now` | `Date` | 現在日時は {string} である |
| 会員ランク | `membershipRank` | `MembershipRank` | 会員ランクは {string} である |
| 購入金額 | `totalAmount` | `Money` | カートの購入金額は {int} 円である |
| 適用結果 | `result` | `CouponApplicationResult` | クーポン {string} を適用する |
| 割引計算 | `discountCalculationService` | `DiscountCalculationService` | `CouponWorld` のコンストラクタで生成する |

文字列から `Date` への変換はステップ定義で行います。`.feature` の日時 `"2026-09-20 10:00:00"` は、空白を `T` に
置き換えて `new Date("2026-09-20T10:00:00")` のようにローカル時刻として変換します。有効期限の `"2026-09-30"` は
文字列のまま `ExpirationDate` に渡し、`new Date` には渡しません（UTC として解釈されるため）。

背景の「割引額の端数は切り捨てる」「ポイントは {int} ポイントを {int} 円として計算する」「ポイントを利用しない」は
今回の判定に関わらないため、受け取った値がある場合はプロパティに保持するだけとし、判定には使用しません。

## 補足

**1つの用語が1つのクラスになるとは限りません。**
最低購入金額、購入金額、支払金額、割引額は、概念としてはいずれも金額です。違いは、
どのような役割で用いられているかだけです。したがって、クラスは `Money` のみとし、役割はプロパティ名で表します。
別のクラスに分けるのは、その概念だけが持つ制約がある場合や、取り違えを型で防ぎたい場合に限られます。

**.feature に現れない構成要素もあります。**
「ならば クーポンの適用は失敗する」「かつ エラーメッセージ … が表示される」を検証するには、
適用した結果を受け取る型が必要です。`CouponApplicationResult` がこれにあたります。

**値オブジェクトの内部も、この表で定義します。**
`Money` や `CouponCode` は、クラス名だけでは実装できません。保持する値まで定義して、
はじめてクラスとして記述できます。金額は円単位の整数で扱えるため、`number` に整数だけを格納し、
整数のみの計算にしています。

**値オブジェクトには `equals` メソッドを持たせます。**
TypeScript には、値の内容で等しさを判定する型が無く、クラスのインスタンスを `===` で比較すると
同じ値でも別のオブジェクトとして扱われます。そこで、値オブジェクトには `equals` メソッドを持たせ、
保持する値で比較します。プロパティは `readonly` とし、生成後に値を変更できないようにします。
エンティティの `equals` は、識別子（券種コード）だけを比較します。

**会員ランクは、静的な読み取り専用インスタンスで表現しています。**
取りうる値は一般・ゴールド・プラチナの3つに限られますが、TypeScript の `enum` は数値か文字列に
名前を付けたものであり、日本語の名称と英語の名前の両方を保持するには向きません。そこで、
`General`、`Gold`、`Platinum` の3つを静的な読み取り専用のインスタンスとして持ち、コンストラクタを
`private` にすることで、これ以外の値を生成できないようにします。`.feature` には「一般」と日本語で
記述されていますので、日本語の名称からインスタンスを得る `of(string)` を用意します。この変換を
ステップ定義に記述すると、ステップ定義が業務の知識を持つことになるためです。

**有効期限は日付の文字列で保持します。**
TypeScript の `Date` は日時を表す型で、日付だけを表す型は標準にありません。有効期限は日単位で
定められているため、`ExpirationDate` は `"2026-09-30"` の形式の文字列を保持し、現在日時は `Date` で
受け取ります。文字列と `Date` の変換は、ステップ定義ではなくドメインモデルの中で行います。

**現在日時は `apply` の引数で受け取るようにしています。**
背景には「現在日時は "2026-09-20 10:00:00" である」が記述されています。この日時で有効期限を判定するには、
ドメインサービスが背景で指定された日時を使用する必要があります。ドメインサービスの内部で
`new Date()` のように実際の現在時刻を取得する実装にすると、背景の指定とは無関係に
実行した日の日時で判定されてしまい、シナリオの結果が実行日によって変わります。

**業務上の失敗と、プログラムの誤りを分けます。**
処理が正常に完了しない場合には、業務上の失敗とプログラムの誤りの2種類があり、この2つを区別して扱います。
クーポンを使えないことは業務上の失敗で、`.feature` にも「ならば クーポンの適用は失敗する」と
記述されているとおり、業務としては正常な結果です。したがって例外にはせず、`CouponApplicationResult` の
成否とエラーメッセージで呼び出し側に返します。一方、金額に負の値が渡されることはプログラムの誤りで、
仕様のどこにも記述されていません。この場合は `DomainError` をスローして処理を中断します。
対訳表に「業務ルール違反」として `DomainError` の行があるのは、この例外を表すためです。