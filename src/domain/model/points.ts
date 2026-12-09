import { DomainError } from '../error/domain-error';

/**
 * ポイント数
 * 負の値を許さない。
 */
export class Points {
  /** ポイント数の値 */
  readonly value: number;

  /**
   * ポイント数を生成する。
   * @param value ポイント数の値
   * @throws {DomainError} 負の値が渡された場合
   */
  constructor(value: number) {
    if (value < 0) {
      throw new DomainError(`ポイント数に負の値は指定できません: ${value}`);
    }
    this.value = value;
  }

  /**
   * 同じポイント数か
   * @param other 比較するポイント数
   * @returns ポイント数の値が等しければ `true`
   */
  equals(other: Points): boolean {
    return this.value === other.value;
  }
}
