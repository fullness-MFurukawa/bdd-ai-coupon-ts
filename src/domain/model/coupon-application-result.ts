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

  /**
   * 適用結果を生成する。
   * @param successful 成否
   * @param errorMessage エラーメッセージ（成功時は空文字列）
   * @param discountAmount 割引額
   * @param paymentAmount 支払金額
   */
  constructor(successful: boolean, errorMessage: string, discountAmount: Money, paymentAmount: Money) {
    this.successful = successful;
    this.errorMessage = errorMessage;
    this.discountAmount = discountAmount;
    this.paymentAmount = paymentAmount;
  }

  /**
   * 同じ適用結果か
   * @param other 比較する適用結果
   * @returns 成否・エラーメッセージ・割引額・支払金額がすべて等しければ `true`
   */
  equals(other: CouponApplicationResult): boolean {
    return (
      this.successful === other.successful &&
      this.errorMessage === other.errorMessage &&
      this.discountAmount.equals(other.discountAmount) &&
      this.paymentAmount.equals(other.paymentAmount)
    );
  }

  /**
   * 適用の失敗
   * クーポンを使えない場合は割引されないため、割引額は 0 円、支払金額は購入金額となる。
   * @param errorMessage エラーメッセージ
   * @param paymentAmount 購入金額
   * @returns 成否が `false` の適用結果
   */
  static failure(errorMessage: string, paymentAmount: Money): CouponApplicationResult {
    return new CouponApplicationResult(false, errorMessage, new Money(0), paymentAmount);
  }
}
