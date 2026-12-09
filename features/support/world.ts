import assert from 'node:assert/strict';
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { Cart } from '../../src/domain/model/cart';
import { Coupon } from '../../src/domain/model/coupon';
import { CouponApplicationResult } from '../../src/domain/model/coupon-application-result';
import { CouponCode } from '../../src/domain/model/coupon-code';
import { ExpirationDate } from '../../src/domain/model/expiration-date';
import { MembershipRank } from '../../src/domain/model/membership-rank';
import { Money } from '../../src/domain/model/money';
import { PointRate } from '../../src/domain/model/point-rate';
import { PointUsageResult } from '../../src/domain/model/point-usage-result';
import { DiscountCalculationService } from '../../src/domain/service/discount-calculation-service';

/**
 * シナリオの状態
 * Cucumber.js はシナリオごとに生成するため、値が別のシナリオに持ち越されることはない。
 */
export class CouponWorld extends World {
  /** 券種コード */
  couponCode: CouponCode | undefined;

  /** 最低購入金額 */
  minimumPurchaseAmount: Money | undefined;

  /** 割引上限額 */
  maximumDiscountAmount: Money | undefined;

  /** 有効期限 */
  expirationDate: ExpirationDate | undefined;

  /** ポイントの換算率 */
  pointRate: PointRate | undefined;

  /** 現在日時 */
  now: Date | undefined;

  /** 会員ランク */
  membershipRank: MembershipRank | undefined;

  /** 購入金額 */
  totalAmount: Money | undefined;

  /** 買い物かご */
  cart: Cart | undefined;

  /** 適用結果 */
  result: CouponApplicationResult | undefined;

  /** ポイントの利用結果 */
  pointUsageResult: PointUsageResult | undefined;

  /** 直前の操作のエラーメッセージ */
  lastErrorMessage: string | undefined;

  /** 割引計算 */
  readonly discountCalculationService: DiscountCalculationService;

  /**
   * シナリオの状態を生成する。
   * @param options Cucumber.js から渡される World の生成オプション
   */
  constructor(options: IWorldOptions) {
    super(options);
    this.discountCalculationService = new DiscountCalculationService();
  }

  /**
   * 買い物かごを用意する
   * 前提の位置でポイントの利用やクーポンの適用が行われるため、「もし」を待たずに最初に必要になったときに生成する。
   * @returns シナリオで使用する買い物かご（2回目以降は同じもの）
   */
  prepareCart(): Cart {
    if (this.cart === undefined) {
      assert.ok(this.membershipRank, '会員ランクが設定されていません');
      assert.ok(this.totalAmount, '購入金額が設定されていません');
      this.cart = new Cart(this.totalAmount, this.membershipRank);
    }
    return this.cart;
  }

  /**
   * クーポンを生成する
   * @returns 背景で保持した値から生成したクーポン
   */
  createCoupon(): Coupon {
    assert.ok(this.couponCode, '券種コードが設定されていません');
    assert.ok(this.minimumPurchaseAmount, '最低購入金額が設定されていません');
    assert.ok(this.maximumDiscountAmount, '割引上限額が設定されていません');
    assert.ok(this.expirationDate, '有効期限が設定されていません');
    return new Coupon(this.couponCode, this.minimumPurchaseAmount, this.maximumDiscountAmount, this.expirationDate);
  }
}

setWorldConstructor(CouponWorld);
