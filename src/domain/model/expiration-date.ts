/**
 * 有効期限
 * 当日まで有効。有効期限は日単位で定められているため、日付を `YYYY-MM-DD` 形式の文字列で保持する。
 */
export class ExpirationDate {
  /** 有効期限の日付（`YYYY-MM-DD` 形式） */
  readonly date: string;

  /**
   * 有効期限を生成する。
   * @param date 有効期限の日付（`YYYY-MM-DD` 形式）
   */
  constructor(date: string) {
    this.date = date;
  }

  /**
   * 同じ有効期限か
   * @param other 比較する有効期限
   * @returns 有効期限の日付が等しければ `true`
   */
  equals(other: ExpirationDate): boolean {
    throw new Error('未実装');
  }
}
