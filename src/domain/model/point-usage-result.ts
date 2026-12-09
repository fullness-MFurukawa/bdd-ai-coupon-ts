/**
 * ポイントの利用結果
 * クーポンの適用中にポイントを使えないことは業務上の正常な結果であるため、例外ではなくこのクラスで返す。
 */
export class PointUsageResult {
  /** 成否 */
  readonly successful: boolean;

  /** エラーメッセージ（成功時は空文字列） */
  readonly errorMessage: string;

  /**
   * ポイントの利用結果を生成する。
   * @param successful 成否
   * @param errorMessage エラーメッセージ（成功時は空文字列）
   */
  constructor(successful: boolean, errorMessage: string) {
    this.successful = successful;
    this.errorMessage = errorMessage;
  }

  /**
   * 同じポイントの利用結果か
   * @param other 比較するポイントの利用結果
   * @returns 成否とエラーメッセージがいずれも等しければ `true`
   */
  equals(other: PointUsageResult): boolean {
    return this.successful === other.successful && this.errorMessage === other.errorMessage;
  }

  /**
   * ポイントの利用の成功
   * @returns 成否が `true` のポイントの利用結果
   */
  static success(): PointUsageResult {
    return new PointUsageResult(true, '');
  }

  /**
   * ポイントの利用の失敗
   * @param errorMessage エラーメッセージ
   * @returns 成否が `false` のポイントの利用結果
   */
  static failure(errorMessage: string): PointUsageResult {
    return new PointUsageResult(false, errorMessage);
  }
}
