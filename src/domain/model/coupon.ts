import { CouponCode } from './coupon-code';
import { ExpirationDate } from './expiration-date';
import { Money } from './money';

/**
 * クーポン
 * 識別子は券種コード。
 */
export class Coupon {
  /** 券種コード */
  readonly couponCode: CouponCode;

  /** 最低購入金額 */
  readonly minimumPurchaseAmount: Money;

  /** 割引上限額 */
  readonly maximumDiscountAmount: Money;

  /** 有効期限 */
  readonly expirationDate: ExpirationDate;

  /**
   * クーポンを生成する。
   * @param couponCode 券種コード
   * @param minimumPurchaseAmount 最低購入金額
   * @param maximumDiscountAmount 割引上限額
   * @param expirationDate 有効期限
   */
  constructor(
    couponCode: CouponCode,
    minimumPurchaseAmount: Money,
    maximumDiscountAmount: Money,
    expirationDate: ExpirationDate,
  ) {
    this.couponCode = couponCode;
    this.minimumPurchaseAmount = minimumPurchaseAmount;
    this.maximumDiscountAmount = maximumDiscountAmount;
    this.expirationDate = expirationDate;
  }

  /**
   * 同一のクーポンか
   * 券種コードが等しければ同一とみなす。
   * @param other 比較するクーポン
   * @returns 同一のクーポンであれば `true`
   */
  equals(other: Coupon): boolean {
    return this.couponCode.equals(other.couponCode);
  }

  /**
   * 最低購入金額を満たすか
   * @param totalAmount 購入金額
   * @returns 購入金額が最低購入金額以上であれば `true`
   */
  isSatisfiedBy(totalAmount: Money): boolean {
    return !totalAmount.isLessThan(this.minimumPurchaseAmount);
  }

  /**
   * クーポンが有効期限内か
   * @param now 現在日時
   * @returns 現在日時が有効期限内であれば `true`
   */
  isValidOn(now: Date): boolean {
    return this.expirationDate.isValidOn(now);
  }
}
