import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { CouponApplicationResult } from '../../src/domain/model/coupon-application-result';
import { CouponCode } from '../../src/domain/model/coupon-code';
import { ExpirationDate } from '../../src/domain/model/expiration-date';
import { MembershipRank } from '../../src/domain/model/membership-rank';
import { Money } from '../../src/domain/model/money';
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

  /** ポイントの換算率のポイント数（今回の判定には使用しない） */
  pointRatePoints: number | undefined;

  /** ポイントの換算率の金額（今回の判定には使用しない） */
  pointRateYen: number | undefined;

  /** 現在日時 */
  now: Date | undefined;

  /** 会員ランク */
  membershipRank: MembershipRank | undefined;

  /** 購入金額 */
  totalAmount: Money | undefined;

  /** 適用結果 */
  result: CouponApplicationResult | undefined;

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
}

setWorldConstructor(CouponWorld);
