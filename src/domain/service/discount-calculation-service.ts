import { Cart } from '../model/cart';
import { Coupon } from '../model/coupon';
import { CouponApplicationResult } from '../model/coupon-application-result';
import { Money } from '../model/money';
import { PointRate } from '../model/point-rate';
import { PointUsageResult } from '../model/point-usage-result';
import { Points } from '../model/points';

/**
 * 割引計算
 */
export class DiscountCalculationService {
  /**
   * クーポンを適用する
   * 現在日時を引数で受け取るのは、背景で指定された日時で有効期限を判定するため。
   * 適用できない場合は、買い物かごの状態（ポイントの利用を含む）を変更しない。
   * @param coupon 適用するクーポン
   * @param cart 買い物かご
   * @param now 現在日時
   * @returns 適用結果
   */
  apply(coupon: Coupon, cart: Cart, now: Date): CouponApplicationResult {
    // 有効期限と最低購入金額の両方を満たさない場合は、有効期限切れのメッセージを優先する。
    if (!coupon.isValidOn(now)) {
      return CouponApplicationResult.failure('このクーポンは有効期限が切れています', cart.paymentAmount);
    }
    if (!coupon.isSatisfiedBy(cart.totalAmount)) {
      const minimumPurchaseAmount = new Intl.NumberFormat('en-US').format(coupon.minimumPurchaseAmount.amount);
      return CouponApplicationResult.failure(
        `${minimumPurchaseAmount} 円以上のお買い上げでご利用いただけます`,
        cart.paymentAmount,
      );
    }
    const pointUsageCancelled = cart.isUsingPoints();
    const { discountAmount, maximumDiscountApplied } = this.calculateDiscount(coupon, cart);
    cart.applyCoupon(coupon, discountAmount);
    return CouponApplicationResult.success(
      discountAmount,
      cart.paymentAmount,
      cart.membershipRank.discountRate,
      maximumDiscountApplied,
      pointUsageCancelled,
    );
  }

  /**
   * 割引額を計算する
   * 1 円未満を切り捨ててから割引上限額と比較するため、切り捨て後の額が上限と等しい場合は上限の適用としない。
   * @param coupon 適用するクーポン
   * @param cart 買い物かご
   * @returns 割引額と、割引上限が適用されたか
   */
  calculateDiscount(
    coupon: Coupon,
    cart: Cart,
  ): { readonly discountAmount: Money; readonly maximumDiscountApplied: boolean } {
    const discountAmount = cart.membershipRank.discountRate.applyTo(cart.totalAmount);
    if (coupon.maximumDiscountAmount.isLessThan(discountAmount)) {
      return { discountAmount: coupon.maximumDiscountAmount, maximumDiscountApplied: true };
    }
    return { discountAmount, maximumDiscountApplied: false };
  }

  /**
   * クーポンを解除する
   * @param cart 買い物かご
   */
  cancel(cart: Cart): void {
    cart.cancelCoupon();
  }

  /**
   * ポイントを利用する
   * クーポンとポイントは併用できないため、クーポンの適用中は失敗を返し、買い物かごの状態を変更しない。
   * @param cart 買い物かご
   * @param points 利用するポイント数
   * @param pointRate ポイントの換算率
   * @returns ポイントの利用結果
   */
  usePoints(cart: Cart, points: Points, pointRate: PointRate): PointUsageResult {
    if (cart.isCouponApplied()) {
      return PointUsageResult.failure('クーポンとポイントは併用できません');
    }
    cart.usePoints(points, pointRate.toMoney(points));
    return PointUsageResult.success();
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
