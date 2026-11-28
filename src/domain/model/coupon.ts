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
    throw new Error('未実装');
  }
}
