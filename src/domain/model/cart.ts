import { DomainError } from '../error/domain-error';
import { Coupon } from './coupon';
import { MembershipRank } from './membership-rank';
import { Money } from './money';
import { Points } from './points';

/**
 * 買い物かご
 * クーポンの適用とポイントの利用状態を持つ。クーポンとポイントは併用できないため、
 * 状態は `private` のフィールドに保持し、併用にならない操作だけを公開する。
 */
export class Cart {
  /** 購入金額 */
  readonly totalAmount: Money;

  /** 会員ランク */
  readonly membershipRank: MembershipRank;

  private _appliedCoupon: Coupon | undefined = undefined;

  private _discountAmount: Money = new Money(0);

  private _usedPoints: Points = new Points(0);

  private _pointDiscountAmount: Money = new Money(0);

  /**
   * 買い物かごを生成する。
   * 生成した時点では、クーポンを適用しておらず、ポイントを利用していない。
   * @param totalAmount 購入金額
   * @param membershipRank 会員ランク
   */
  constructor(totalAmount: Money, membershipRank: MembershipRank) {
    this.totalAmount = totalAmount;
    this.membershipRank = membershipRank;
  }

  /** 適用中のクーポン */
  get appliedCoupon(): Coupon | undefined {
    return this._appliedCoupon;
  }

  /** 割引額（クーポンを適用していない場合は 0 円） */
  get discountAmount(): Money {
    return this._discountAmount;
  }

  /** 利用ポイント（ポイントを利用していない場合は 0 ポイント） */
  get usedPoints(): Points {
    return this._usedPoints;
  }

  /** ポイントによる値引き額（ポイントを利用していない場合は 0 円） */
  get pointDiscountAmount(): Money {
    return this._pointDiscountAmount;
  }

  /** 支払金額（購入金額から割引額とポイントによる値引き額を差し引いた額） */
  get paymentAmount(): Money {
    return this.totalAmount.subtract(this._discountAmount).subtract(this._pointDiscountAmount);
  }

  /**
   * クーポンを適用中か
   * @returns クーポンを適用していれば `true`
   */
  isCouponApplied(): boolean {
    return this._appliedCoupon !== undefined;
  }

  /**
   * ポイントを利用中か
   * @returns 利用ポイントが 0 より大きければ `true`
   */
  isUsingPoints(): boolean {
    return this._usedPoints.value > 0;
  }

  /**
   * クーポンを適用する
   * クーポンとポイントは併用できないため、ポイントの利用を解除する。適用済みの場合は上書きする。
   * @param coupon 適用するクーポン
   * @param discountAmount 割引額
   */
  applyCoupon(coupon: Coupon, discountAmount: Money): void {
    this._appliedCoupon = coupon;
    this._discountAmount = discountAmount;
    this._usedPoints = new Points(0);
    this._pointDiscountAmount = new Money(0);
  }

  /**
   * クーポンを解除する
   * 複数のクーポンを扱うシナリオが無いため、券種コードは照合せず、適用中のクーポンを解除する。
   * @throws {DomainError} クーポンを適用していない場合
   */
  cancelCoupon(): void {
    if (!this.isCouponApplied()) {
      throw new DomainError('クーポンを適用していない状態で解除しようとしました');
    }
    this._appliedCoupon = undefined;
    this._discountAmount = new Money(0);
  }

  /**
   * ポイントを利用する
   * 利用中の場合は上書きする。
   * @param points 利用するポイント数
   * @param pointDiscountAmount ポイントによる値引き額
   * @throws {DomainError} クーポンを適用中の場合、またはポイントによる値引き額が購入金額を超える場合
   */
  usePoints(points: Points, pointDiscountAmount: Money): void {
    if (this.isCouponApplied()) {
      throw new DomainError('クーポンの適用中にポイントを利用しようとしました');
    }
    // 購入金額を超える値引きは仕様に記述が無いため、プログラムの誤りとして扱う。
    if (this.totalAmount.isLessThan(pointDiscountAmount)) {
      throw new DomainError(
        `ポイントによる値引き額が購入金額を超えています: ${pointDiscountAmount.amount} > ${this.totalAmount.amount}`,
      );
    }
    this._usedPoints = points;
    this._pointDiscountAmount = pointDiscountAmount;
  }
}
