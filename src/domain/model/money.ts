/**
 * 金額
 * 負の値を許さない。
 */
export class Money {
  /** 金額の値（円単位の整数） */
  readonly amount: number;

  /**
   * 金額を生成する。
   * @param amount 金額の値（円単位の整数）
   */
  constructor(amount: number) {
    this.amount = amount;
  }

  /**
   * 同じ金額か
   * @param other 比較する金額
   * @returns 金額の値が等しければ `true`
   */
  equals(other: Money): boolean {
    throw new Error('未実装');
  }
}
