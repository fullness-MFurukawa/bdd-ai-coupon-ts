import { DomainError } from '../error/domain-error';
import { DiscountRate } from './discount-rate';

/**
 * 会員ランク
 * 取りうる値は一般・ゴールド・プラチナの3つに限られるため、コンストラクタを `private` にしている。
 * 割引率はクーポンごとではなく会員ランクが持つ（割引率の異なるクーポンを扱うシナリオが無いため）。
 */
export class MembershipRank {
  /** 一般 */
  static readonly General = new MembershipRank('一般', new DiscountRate(5));

  /** ゴールド */
  static readonly Gold = new MembershipRank('ゴールド', new DiscountRate(10));

  /** プラチナ */
  static readonly Platinum = new MembershipRank('プラチナ', new DiscountRate(15));

  /** 会員ランクの名称 */
  readonly displayName: string;

  /** 割引率 */
  readonly discountRate: DiscountRate;

  private constructor(displayName: string, discountRate: DiscountRate) {
    this.displayName = displayName;
    this.discountRate = discountRate;
  }

  /**
   * 会員ランクの名称から会員ランクを得る。
   * @param displayName 会員ランクの名称（一般・ゴールド・プラチナ）
   * @returns 名称に対応する会員ランク
   * @throws {DomainError} 該当する名称の会員ランクが無い場合
   */
  static of(displayName: string): MembershipRank {
    const found = [MembershipRank.General, MembershipRank.Gold, MembershipRank.Platinum].find(
      (rank) => rank.displayName === displayName,
    );
    if (found === undefined) {
      throw new DomainError(`該当する会員ランクがありません: ${displayName}`);
    }
    return found;
  }

  /**
   * 同じ会員ランクか
   * @param other 比較する会員ランク
   * @returns 会員ランクの名称が等しければ `true`
   */
  equals(other: MembershipRank): boolean {
    return this.displayName === other.displayName;
  }
}
