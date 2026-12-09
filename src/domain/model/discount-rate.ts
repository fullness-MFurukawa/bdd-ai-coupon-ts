import { DomainError } from '../error/domain-error';
import { Money } from './money';

/**
 * 割引率
 * 小数の誤差を避けるため、パーセントの整数で保持する。
 */
export class DiscountRate {
  /** 割引率の値（パーセントの整数） */
  readonly percent: number;

  /**
   * 割引率を生成する。
   * @param percent 割引率の値（パーセントの整数）
   * @throws {DomainError} 0〜100 以外の値が渡された場合
   */
  constructor(percent: number) {
    if (percent < 0 || percent > 100) {
      throw new DomainError(`割引率は 0〜100 の範囲で指定してください: ${percent}`);
    }
    this.percent = percent;
  }

  /**
   * 同じ割引率か
   * @param other 比較する割引率
   * @returns 割引率の値が等しければ `true`
   */
  equals(other: DiscountRate): boolean {
    return this.percent === other.percent;
  }

  /**
   * 割引率を適用する
   * 割引額の 1 円未満の端数は切り捨てる。
   * @param amount 割引率を掛ける金額
   * @returns 金額に割引率を掛けて 1 円未満を切り捨てた金額
   */
  applyTo(amount: Money): Money {
    return new Money(Math.floor((amount.amount * this.percent) / 100));
  }
}
