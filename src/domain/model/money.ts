import { DomainError } from '../error/domain-error';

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
   * @throws {DomainError} 負の値が渡された場合
   */
  constructor(amount: number) {
    if (amount < 0) {
      throw new DomainError(`金額に負の値は指定できません: ${amount}`);
    }
    this.amount = amount;
  }

  /**
   * 同じ金額か
   * @param other 比較する金額
   * @returns 金額の値が等しければ `true`
   */
  equals(other: Money): boolean {
    return this.amount === other.amount;
  }

  /**
   * 金額が他の金額より少ないか
   * @param other 比較する金額
   * @returns この金額が比較する金額より少なければ `true`
   */
  isLessThan(other: Money): boolean {
    return this.amount < other.amount;
  }

  /**
   * 金額を差し引く
   * @param other 差し引く金額
   * @returns この金額から差し引く金額を引いた金額
   * @throws {DomainError} 結果が負になる場合
   */
  subtract(other: Money): Money {
    return new Money(this.amount - other.amount);
  }
}
