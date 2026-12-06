import { DomainError } from '../error/domain-error';

/**
 * 会員ランク
 * 取りうる値は一般・ゴールド・プラチナの3つに限られるため、コンストラクタを `private` にしている。
 */
export class MembershipRank {
  /** 一般 */
  static readonly General = new MembershipRank('一般');

  /** ゴールド */
  static readonly Gold = new MembershipRank('ゴールド');

  /** プラチナ */
  static readonly Platinum = new MembershipRank('プラチナ');

  /** 会員ランクの名称 */
  readonly displayName: string;

  private constructor(displayName: string) {
    this.displayName = displayName;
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
