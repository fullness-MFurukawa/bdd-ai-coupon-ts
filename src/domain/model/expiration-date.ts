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
    return this.date === other.date;
  }

  /**
   * 指定した日が有効期限内か
   * 当日まで有効。`toISOString` は UTC に変換して日付がずれるため、ローカル時刻の年月日で比較する。
   * @param dateTime 判定する日時
   * @returns 日時の日付（ローカル時刻の年月日）が有効期限の日付以前であれば `true`
   */
  isValidOn(dateTime: Date): boolean {
    const year = String(dateTime.getFullYear()).padStart(4, '0');
    const month = String(dateTime.getMonth() + 1).padStart(2, '0');
    const day = String(dateTime.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}` <= this.date;
  }
}
