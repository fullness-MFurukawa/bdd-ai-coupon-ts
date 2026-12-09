# 対訳表

ユビキタス言語（日本語）と、TypeScript の実装名の対応を定めます。クラス名・プロパティ名・メソッド名は、
この表に従って記述します。表に無い用語が必要になった場合は、名前を定める前に確認してください。

対象は、`features/coupon.feature` の全シナリオに必要な範囲です。
シナリオを追加するたびに、この表も更新します。

| ユビキタス言語 | 分類 | クラス | プロパティ・メソッド | 備考 |
|---|---|---|---|---|
| 金額 | 値オブジェクト | `Money` | `equals(Money)` | 負の値を許さない。コンストラクタの引数の名前は `amount`。`equals` の引数の名前は `other` |
| 会員ランク | 値オブジェクト | `MembershipRank` | `of(string)`、`equals(MembershipRank)` | 一般 `General`・ゴールド `Gold`・プラチナ `Platinum` の3つの静的な読み取り専用インスタンスを持つ。`of` は日本語の名称からインスタンスを得る静的メソッドで、引数の名前は `displayName`。`equals` の引数の名前は `other`。private のコンストラクタの引数の名前は `displayName`、`discountRate` |
| 割引率 | 値オブジェクト | `DiscountRate` | `equals(DiscountRate)` | パーセントの整数で保持する。0〜100 以外は `DomainError`。コンストラクタの引数の名前は `percent`。`equals` の引数の名前は `other` |
| ポイント数 | 値オブジェクト | `Points` | `equals(Points)` | 負の値は `DomainError`。コンストラクタの引数の名前は `value`。`equals` の引数の名前は `other` |
| ポイントの換算率 | 値オブジェクト | `PointRate` | `equals(PointRate)` | `points` ポイントを `yen` 円として計算する。`points` は 1 以上、`yen` は 0 以上で、それ以外は `DomainError`。コンストラクタの引数の名前は `points`、`yen`。`equals` の引数の名前は `other` |
| 有効期限 | 値オブジェクト | `ExpirationDate` | `equals(ExpirationDate)` | 当日まで有効。コンストラクタの引数の名前は `date`。`equals` の引数の名前は `other` |
| 券種コード | 値オブジェクト | `CouponCode` | `equals(CouponCode)` | クーポンを識別する。コンストラクタの引数の名前は `value`。`equals` の引数の名前は `other` |
| 適用結果 | 値オブジェクト | `CouponApplicationResult` | `equals(CouponApplicationResult)` | 成否・エラーメッセージ・割引額・支払金額・適用された割引率・割引上限が適用されたか・ポイントの利用が解除されたか。コンストラクタの引数の名前は `successful`、`errorMessage`、`discountAmount`、`paymentAmount`、`appliedDiscountRate`、`maximumDiscountApplied`、`pointUsageCancelled` の順。`equals` の引数の名前は `other` |
| ポイントの利用結果 | 値オブジェクト | `PointUsageResult` | `equals(PointUsageResult)` | 成否・エラーメッセージ。コンストラクタの引数の名前は `successful`、`errorMessage` の順。`equals` の引数の名前は `other` |
| クーポン | エンティティ | `Coupon` | `equals(Coupon)` | 識別子は券種コード。コンストラクタの引数の名前は `couponCode`、`minimumPurchaseAmount`、`maximumDiscountAmount`、`expirationDate`。`equals` の引数の名前は `other` |
| 買い物かご | エンティティ | `Cart` | | クーポンの適用とポイントの利用状態を持つ。状態は `private` のフィールドに保持し、getter で公開する。コンストラクタの引数の名前は `totalAmount`、`membershipRank`。生成した時点では、クーポンを適用しておらず、ポイントを利用していない |
| 割引計算 | ドメインサービス | `DiscountCalculationService` | | |
| クーポンを適用する | メソッド | `DiscountCalculationService` | `apply(Coupon, Cart, Date)` | 戻り値は `CouponApplicationResult`、引数の名前は `coupon`、`cart`、`now`、ステップ定義はこれを呼び出す。判定は有効期限、最低購入金額の順に行い、両方を満たさない場合は有効期限切れのメッセージを返す。適用できない場合は `CouponApplicationResult.failure` を返し、買い物かごの状態は変更しない。適用できる場合は `calculateDiscount` で割引額を求めてから `Cart.applyCoupon` を呼び出し、`CouponApplicationResult.success` を返す |
| 割引額を計算する | メソッド | `DiscountCalculationService` | `calculateDiscount(Coupon, Cart)` | 引数の名前は `coupon`、`cart`。会員ランクの割引率を購入金額に適用し、その結果が割引上限額を超える場合は割引上限額とする。戻り値は `{ readonly discountAmount: Money; readonly maximumDiscountApplied: boolean }`（割引額と、割引上限が適用されたか） |
| クーポンを解除する | メソッド | `DiscountCalculationService` | `cancel(Cart)` | 戻り値は `void`、引数の名前は `cart`、ステップ定義はこれを呼び出す。`Cart.cancelCoupon` に委譲する |
| ポイントを利用する | メソッド | `DiscountCalculationService` | `usePoints(Cart, Points, PointRate)` | 戻り値は `PointUsageResult`、引数の名前は `cart`、`points`、`pointRate`、ステップ定義はこれを呼び出す。クーポンの適用中は `PointUsageResult.failure` を返し、買い物かごの状態は変更しない |
| クーポンが使えるか | メソッド | `DiscountCalculationService` | `canApply(Coupon, Cart, Date)` | 戻り値は `boolean`、引数の名前は `coupon`、`cart`、`now` |
| 業務ルール違反 | エラー | `DomainError` | `constructor(string, { cause?: Error })` | `Error` を継承、値オブジェクトやエンティティの制約に反する値を渡された場合にスローする。引数の名前は `message`、`options`。原因となるエラーを包む場合は `options.cause` に渡す |
| 金額が他の金額より少ないか | メソッド | `Money` | `isLessThan(Money)` | 戻り値は `boolean`、引数の名前は `other` |
| 金額を差し引く | メソッド | `Money` | `subtract(Money)` | 戻り値は `Money`、引数の名前は `other`。結果が負になる場合は `DomainError` |
| 割引率を適用する | メソッド | `DiscountRate` | `applyTo(Money)` | 戻り値は `Money`、引数の名前は `amount`。金額に割引率を掛けて 1 円未満を切り捨てる |
| ポイントを金額に換算する | メソッド | `PointRate` | `toMoney(Points)` | 戻り値は `Money`、引数の名前は `points`。1 円未満を切り捨てる |
| 指定した日が有効期限内か | メソッド | `ExpirationDate` | `isValidOn(Date)` | 当日まで有効。引数の日時の日付（ローカル時刻の年月日）が有効期限の日付以前であれば `true`。引数の名前は `dateTime`。`toISOString` は UTC に変換するため使用しない |
| 最低購入金額を満たすか | メソッド | `Coupon` | `isSatisfiedBy(Money)` | 引数は購入金額で、名前は `totalAmount`。購入金額が最低購入金額以上であれば `true` |
| クーポンが有効期限内か | メソッド | `Coupon` | `isValidOn(Date)` | 引数の名前は `now`。`ExpirationDate.isValidOn` に委譲する |
| 適用の失敗 | メソッド | `CouponApplicationResult` | `static failure(string, Money)` | 静的ファクトリメソッド。引数はエラーメッセージと支払金額で、名前は `errorMessage`、`paymentAmount`。成否は `false`、割引額は 0 円、支払金額は適用前の買い物かごの支払金額（`Cart.paymentAmount`。ポイントを利用中の場合はポイントによる値引き額を差し引いた額）、適用された割引率は 0%、割引上限とポイントの利用の解除はいずれも `false` とする |
| 適用の成功 | メソッド | `CouponApplicationResult` | `static success(Money, Money, DiscountRate, boolean, boolean)` | 静的ファクトリメソッド。引数の名前は `discountAmount`、`paymentAmount`、`appliedDiscountRate`、`maximumDiscountApplied`、`pointUsageCancelled`。成否は `true`、エラーメッセージは空文字列とする |
| ポイントの利用の成功 | メソッド | `PointUsageResult` | `static success()` | 静的ファクトリメソッド。成否は `true`、エラーメッセージは空文字列とする |
| ポイントの利用の失敗 | メソッド | `PointUsageResult` | `static failure(string)` | 静的ファクトリメソッド。引数の名前は `errorMessage`。成否は `false` とする |
| クーポンを適用する | メソッド | `Cart` | `applyCoupon(Coupon, Money)` | 戻り値は `void`、引数の名前は `coupon`、`discountAmount`。ポイントの利用を解除する。適用済みの場合は上書きする |
| クーポンを解除する | メソッド | `Cart` | `cancelCoupon()` | 戻り値は `void`。クーポンを適用していない場合は `DomainError` |
| ポイントを利用する | メソッド | `Cart` | `usePoints(Points, Money)` | 戻り値は `void`、引数の名前は `points`、`pointDiscountAmount`。クーポンの適用中、またはポイントによる値引き額が購入金額を超える場合は `DomainError`。利用中の場合は上書きする |
| クーポンを適用中か | メソッド | `Cart` | `isCouponApplied()` | 戻り値は `boolean` |
| ポイントを利用中か | メソッド | `Cart` | `isUsingPoints()` | 戻り値は `boolean`。利用ポイントが 0 より大きければ `true` |
| 併用不可のエラーメッセージ | 文言 | `DiscountCalculationService` | | 「クーポンとポイントは併用できません」 |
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
| 割引率 | プロパティ | `MembershipRank` | `discountRate` | 型は `DiscountRate`（一般 5%・ゴールド 10%・プラチナ 15%） |
| 適用中のクーポン | プロパティ（getter） | `Cart` | `appliedCoupon` | 型は `Coupon \| undefined` |
| 割引額 | プロパティ（getter） | `Cart` | `discountAmount` | 型は `Money`（クーポンを適用していない場合は 0 円） |
| 利用ポイント | プロパティ（getter） | `Cart` | `usedPoints` | 型は `Points`（ポイントを利用していない場合は 0 ポイント） |
| ポイントによる値引き額 | プロパティ（getter） | `Cart` | `pointDiscountAmount` | 型は `Money`（ポイントを利用していない場合は 0 円） |
| 支払金額 | プロパティ（getter） | `Cart` | `paymentAmount` | 型は `Money`。購入金額から割引額とポイントによる値引き額を差し引いた額 |
| 成否 | プロパティ | `CouponApplicationResult` | `successful` | 型は `boolean` |
| エラーメッセージ | プロパティ | `CouponApplicationResult` | `errorMessage` | 型は `string`（成功時は空文字列） |
| 割引額 | プロパティ | `CouponApplicationResult` | `discountAmount` | 型は `Money` |
| 支払金額 | プロパティ | `CouponApplicationResult` | `paymentAmount` | 型は `Money` |
| 適用された割引率 | プロパティ | `CouponApplicationResult` | `appliedDiscountRate` | 型は `DiscountRate`（失敗時は 0%） |
| 割引上限が適用されたか | プロパティ | `CouponApplicationResult` | `maximumDiscountApplied` | 型は `boolean`。切り捨て後の割引額が割引上限額を超えた場合だけ `true` |
| ポイントの利用が解除されたか | プロパティ | `CouponApplicationResult` | `pointUsageCancelled` | 型は `boolean` |
| 成否 | プロパティ | `PointUsageResult` | `successful` | 型は `boolean` |
| エラーメッセージ | プロパティ | `PointUsageResult` | `errorMessage` | 型は `string`（成功時は空文字列） |
| 金額の値 | プロパティ | `Money` | `amount` | 型は `number`（円単位の整数） |
| 券種コードの値 | プロパティ | `CouponCode` | `value` | 型は `string` |
| 有効期限の日付 | プロパティ | `ExpirationDate` | `date` | 型は `string`（`YYYY-MM-DD` 形式） |
| 割引率の値 | プロパティ | `DiscountRate` | `percent` | 型は `number`（パーセントの整数） |
| ポイント数の値 | プロパティ | `Points` | `value` | 型は `number` |
| ポイントの換算率のポイント数 | プロパティ | `PointRate` | `points` | 型は `number` |
| ポイントの換算率の金額 | プロパティ | `PointRate` | `yen` | 型は `number`（円） |

プロパティはすべて `readonly` とし、コンストラクタで設定します。ただし、`Cart` の状態（適用中のクーポン、割引額、
利用ポイント、ポイントによる値引き額）は `private` のフィールドに保持して getter で公開し、`applyCoupon`、
`cancelCoupon`、`usePoints` だけが変更します。getter に対応する `private` のフィールドは、プロパティ名の前に `_` を
付けた名前とします（`_appliedCoupon`、`_discountAmount`、`_usedPoints`、`_pointDiscountAmount`）。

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
| 前提 | クーポン {string} を適用済みである | `couponIsApplied` | `couponCode: string` |
| 前提・もし | ポイントを {int} ポイント利用する | `usePoints` | `points: number` |
| もし | クーポン {string} を適用する | `applyCoupon` | `couponCode: string` |
| もし | クーポン {string} を解除する | `cancelCoupon` | `couponCode: string` |
| ならば | クーポンの適用は成功する | `couponApplicationSucceeds` | なし |
| ならば | クーポンの適用は失敗する | `couponApplicationFails` | なし |
| ならば | エラーメッセージ {string} が表示される | `errorMessageIsShown` | `errorMessage: string` |
| ならば | 適用された割引率は {int} パーセントである | `appliedDiscountRateIs` | `appliedDiscountRate: number` |
| ならば | 割引上限が適用される | `maximumDiscountIsApplied` | なし |
| ならば | 割引額は {int} 円である | `discountAmountIs` | `discountAmount: number` |
| 前提・ならば | 支払金額は {int} 円である | `paymentAmountIs` | `paymentAmount: number` |
| 前提・ならば | ポイントによる値引き額は {int} 円である | `pointDiscountAmountIs` | `pointDiscountAmount: number` |
| ならば | ポイントの利用は解除される | `pointUsageIsCancelled` | なし |
| ならば | 利用ポイントは {int} ポイントである | `usedPointsIs` | `usedPoints: number` |
| ならば | ポイントの利用は成功する | `pointUsageSucceeds` | なし |
| ならば | ポイントの利用は失敗する | `pointUsageFails` | なし |

関数名は、前提では状況を表す名前（`couponExists` など）、もしでは動詞から始まる名前（`applyCoupon`）、
ならばでは検証する内容を表す名前（`couponApplicationFails` など）とします。

`.feature` で「かつ」と記述されたステップは、直前のステップと同じ種別（`Given`、`When` または `Then`）で
定義します。金額とポイント数は `{int}` で受け取り、`number` の引数とします。`Money` と `Points` への変換は
ステップ定義の中で行います。

種別が「前提・もし」「前提・ならば」のステップは、`.feature` の前提の位置にも記述されています。Cucumber.js は
ステップの種別を区別せずにステップ文を照合するため、同じステップ文は1回だけ、操作は `When`、検証は `Then` で
登録し、前提の位置でもその関数がそのまま実行されます。

割引額・支払金額・ポイントによる値引き額・利用ポイントは、適用結果ではなく買い物かご（`Cart`）の状態から
検証します。クーポンの適用より前（前提の位置）や、クーポンの解除の後にも検証するためです。

### ステップ定義が保持する状態

シナリオの状態は、`features/support/world.ts` の World クラス `CouponWorld` のプロパティに保持し、
`setWorldConstructor` で Cucumber.js に登録します。ステップ定義の関数は `this: CouponWorld` の型注釈を持つ
`function` 式とし、背景の各ステップで受け取った値をプロパティに保持して、`Coupon` と `Cart` は最初に必要になった
ステップで生成します。Cucumber.js はシナリオごとに World を生成するため、プロパティの値が別のシナリオに持ち越されることは
ありません。シナリオの途中で設定されるプロパティは、未設定の状態を表すために `undefined` を許容する型とします。

| 用語 | プロパティ | 型 | 設定するステップ |
|---|---|---|---|
| 券種コード | `couponCode` | `CouponCode` | クーポン {string} が存在する |
| 最低購入金額 | `minimumPurchaseAmount` | `Money` | クーポン {string} の最低購入金額は {int} 円である |
| 割引上限額 | `maximumDiscountAmount` | `Money` | クーポン {string} の割引上限額は {int} 円である |
| 有効期限 | `expirationDate` | `ExpirationDate` | クーポン {string} の有効期限は {string} である |
| ポイントの換算率 | `pointRate` | `PointRate` | ポイントは {int} ポイントを {int} 円として計算する |
| 現在日時 | `now` | `Date` | 現在日時は {string} である |
| 会員ランク | `membershipRank` | `MembershipRank` | 会員ランクは {string} である |
| 購入金額 | `totalAmount` | `Money` | カートの購入金額は {int} 円である |
| 適用結果 | `result` | `CouponApplicationResult` | クーポン {string} を適用する、クーポン {string} を適用済みである |
| ポイントの利用結果 | `pointUsageResult` | `PointUsageResult` | ポイントを {int} ポイント利用する |
| 直前の操作のエラーメッセージ | `lastErrorMessage` | `string` | クーポン {string} を適用する、クーポン {string} を適用済みである、ポイントを {int} ポイント利用する |
| 買い物かご | `cart` | `Cart` | `prepareCart()` で生成する |
| 割引計算 | `discountCalculationService` | `DiscountCalculationService` | `CouponWorld` のコンストラクタで生成する |

| 用語 | メソッド | 戻り値 | 備考 |
|---|---|---|---|
| 買い物かごを用意する | `prepareCart()` | `Cart` | 最初に呼ばれたときに会員ランクと購入金額から生成して `cart` に保持し、2回目以降は同じものを返す |
| クーポンを生成する | `createCoupon()` | `Coupon` | 背景で保持した券種コード・最低購入金額・割引上限額・有効期限から生成する |

「エラーメッセージ {string} が表示される」は、クーポンの適用とポイントの利用のうち、直前に行った操作の
エラーメッセージ（`lastErrorMessage`）を検証します。

文字列から `Date` への変換はステップ定義で行います。`.feature` の日時 `"2026-09-20 10:00:00"` は、空白を `T` に
置き換えて `new Date("2026-09-20T10:00:00")` のようにローカル時刻として変換します。有効期限の `"2026-09-30"` は
文字列のまま `ExpirationDate` に渡し、`new Date` には渡しません（UTC として解釈されるため）。

背景の「割引額の端数は切り捨てる」「ポイントを利用しない」は、ステップ定義では何もしません。切り捨ては
`DiscountRate.applyTo` に固定し、ポイントを利用していない状態は買い物かごの初期状態とします
（`docs/decisions.md` の判断 6）。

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