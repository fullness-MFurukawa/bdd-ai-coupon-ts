/**
 * 券種コード
 * クーポンを識別する。
 */
export class CouponCode {
  /** 券種コードの値 */
  readonly value: string;

  /**
   * 券種コードを生成する。
   * @param value 券種コードの値
   */
  constructor(value: string) {
    this.value = value;
  }

  /**
   * 同じ券種コードか
   * @param other 比較する券種コード
   * @returns 券種コードの値が等しければ `true`
   */
  equals(other: CouponCode): boolean {
    return this.value === other.value;
  }
}
