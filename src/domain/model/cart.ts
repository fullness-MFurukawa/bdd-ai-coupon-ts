import { MembershipRank } from './membership-rank';
import { Money } from './money';

/**
 * 買い物かご
 */
export class Cart {
  /** 購入金額 */
  readonly totalAmount: Money;

  /** 会員ランク */
  readonly membershipRank: MembershipRank;

  /**
   * 買い物かごを生成する。
   * @param totalAmount 購入金額
   * @param membershipRank 会員ランク
   */
  constructor(totalAmount: Money, membershipRank: MembershipRank) {
    this.totalAmount = totalAmount;
    this.membershipRank = membershipRank;
  }
}
