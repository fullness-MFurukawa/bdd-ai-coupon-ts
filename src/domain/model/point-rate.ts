import { DomainError } from '../error/domain-error';
import { Money } from './money';
import { Points } from './points';

/**
 * ポイントの換算率
 * `points` ポイントを `yen` 円として計算する。
 */
export class PointRate {
  /** ポイントの換算率のポイント数 */
  readonly points: number;

  /** ポイントの換算率の金額（円） */
  readonly yen: number;

  /**
   * ポイントの換算率を生成する。
   * @param points ポイントの換算率のポイント数（1 以上）
   * @param yen ポイントの換算率の金額（0 以上）
   * @throws {DomainError} ポイント数が 1 未満、または金額が負の場合
   */
  constructor(points: number, yen: number) {
    if (points < 1) {
      throw new DomainError(`換算率のポイント数は 1 以上で指定してください: ${points}`);
    }
    if (yen < 0) {
      throw new DomainError(`換算率の金額に負の値は指定できません: ${yen}`);
    }
    this.points = points;
    this.yen = yen;
  }

  /**
   * 同じポイントの換算率か
   * @param other 比較するポイントの換算率
   * @returns ポイント数と金額がいずれも等しければ `true`
   */
  equals(other: PointRate): boolean {
    return this.points === other.points && this.yen === other.yen;
  }

  /**
   * ポイントを金額に換算する
   * 1 円未満の端数は切り捨てる。
   * @param points 換算するポイント数
   * @returns 換算した金額
   */
  toMoney(points: Points): Money {
    return new Money(Math.floor((points.value * this.yen) / this.points));
  }
}
