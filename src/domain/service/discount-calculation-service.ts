import { Cart } from '../model/cart';
import { Coupon } from '../model/coupon';
import { CouponApplicationResult } from '../model/coupon-application-result';

/**
 * 割引計算
 */
export class DiscountCalculationService {
  /**
   * クーポンを適用する
   * 現在日時を引数で受け取るのは、背景で指定された日時で有効期限を判定するため。
   * @param coupon 適用するクーポン
   * @param cart 買い物かご
   * @param now 現在日時
   * @returns 適用結果
   */
  apply(coupon: Coupon, cart: Cart, now: Date): CouponApplicationResult {
    // 有効期限と最低購入金額の両方を満たさない場合は、有効期限切れのメッセージを優先する。
    if (!coupon.isValidOn(now)) {
      return CouponApplicationResult.failure('このクーポンは有効期限が切れています', cart.totalAmount);
    }
    if (!coupon.isSatisfiedBy(cart.totalAmount)) {
      const minimumPurchaseAmount = new Intl.NumberFormat('en-US').format(coupon.minimumPurchaseAmount.amount);
      return CouponApplicationResult.failure(
        `${minimumPurchaseAmount} 円以上のお買い上げでご利用いただけます`,
        cart.totalAmount,
      );
    }
    throw new Error('未実装');
  }

  /**
   * クーポンが使えるか
   * @param coupon 判定するクーポン
   * @param cart 買い物かご
   * @param now 現在日時
   * @returns クーポンが使えれば `true`
   */
  canApply(coupon: Coupon, cart: Cart, now: Date): boolean {
    return coupon.isValidOn(now) && coupon.isSatisfiedBy(cart.totalAmount);
  }
}
