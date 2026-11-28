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
   */
  static of(displayName: string): MembershipRank {
    throw new Error('未実装');
  }

  /**
   * 同じ会員ランクか
   * @param other 比較する会員ランク
   * @returns 会員ランクの名称が等しければ `true`
   */
  equals(other: MembershipRank): boolean {
    throw new Error('未実装');
  }
}
