import { DiscountRate } from './discount-rate';
import { Money } from './money';

/**
 * 適用結果
 * クーポンを使えないことは業務上の正常な結果であるため、例外ではなくこのクラスで返す。
 */
export class CouponApplicationResult {
  /** 成否 */
  readonly successful: boolean;

  /** エラーメッセージ（成功時は空文字列） */
  readonly errorMessage: string;

  /** 割引額 */
  readonly discountAmount: Money;

  /** 支払金額 */
  readonly paymentAmount: Money;

  /** 適用された割引率（失敗時は 0%） */
  readonly appliedDiscountRate: DiscountRate;

  /** 割引上限が適用されたか */
  readonly maximumDiscountApplied: boolean;

  /** ポイントの利用が解除されたか */
  readonly pointUsageCancelled: boolean;

  /**
   * 適用結果を生成する。
   * @param successful 成否
   * @param errorMessage エラーメッセージ（成功時は空文字列）
   * @param discountAmount 割引額
   * @param paymentAmount 支払金額
   * @param appliedDiscountRate 適用された割引率
   * @param maximumDiscountApplied 割引上限が適用されたか
   * @param pointUsageCancelled ポイントの利用が解除されたか
   */
  constructor(
    successful: boolean,
    errorMessage: string,
    discountAmount: Money,
    paymentAmount: Money,
    appliedDiscountRate: DiscountRate,
    maximumDiscountApplied: boolean,
    pointUsageCancelled: boolean,
  ) {
    this.successful = successful;
    this.errorMessage = errorMessage;
    this.discountAmount = discountAmount;
    this.paymentAmount = paymentAmount;
    this.appliedDiscountRate = appliedDiscountRate;
    this.maximumDiscountApplied = maximumDiscountApplied;
    this.pointUsageCancelled = pointUsageCancelled;
  }

  /**
   * 同じ適用結果か
   * @param other 比較する適用結果
   * @returns すべてのプロパティが等しければ `true`
   */
  equals(other: CouponApplicationResult): boolean {
    return (
      this.successful === other.successful &&
      this.errorMessage === other.errorMessage &&
      this.discountAmount.equals(other.discountAmount) &&
      this.paymentAmount.equals(other.paymentAmount) &&
      this.appliedDiscountRate.equals(other.appliedDiscountRate) &&
      this.maximumDiscountApplied === other.maximumDiscountApplied &&
      this.pointUsageCancelled === other.pointUsageCancelled
    );
  }

  /**
   * 適用の失敗
   * クーポンを使えない場合は割引されないため、割引額は 0 円、適用された割引率は 0% となる。
   * 失敗しても買い物かごの状態は変わらないため、支払金額には適用前の買い物かごの支払金額を渡す。
   * @param errorMessage エラーメッセージ
   * @param paymentAmount 適用前の買い物かごの支払金額
   * @returns 成否が `false` の適用結果
   */
  static failure(errorMessage: string, paymentAmount: Money): CouponApplicationResult {
    return new CouponApplicationResult(
      false,
      errorMessage,
      new Money(0),
      paymentAmount,
      new DiscountRate(0),
      false,
      false,
    );
  }

  /**
   * 適用の成功
   * @param discountAmount 割引額
   * @param paymentAmount 支払金額
   * @param appliedDiscountRate 適用された割引率
   * @param maximumDiscountApplied 割引上限が適用されたか
   * @param pointUsageCancelled ポイントの利用が解除されたか
   * @returns 成否が `true` の適用結果
   */
  static success(
    discountAmount: Money,
    paymentAmount: Money,
    appliedDiscountRate: DiscountRate,
    maximumDiscountApplied: boolean,
    pointUsageCancelled: boolean,
  ): CouponApplicationResult {
    return new CouponApplicationResult(
      true,
      '',
      discountAmount,
      paymentAmount,
      appliedDiscountRate,
      maximumDiscountApplied,
      pointUsageCancelled,
    );
  }
}
