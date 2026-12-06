/**
 * 業務ルール違反
 * 値オブジェクトやエンティティの制約に反する値を渡された場合にスローする。
 */
export class DomainError extends Error {
  /**
   * 業務ルール違反を生成する。
   * @param message 開発側に向けたエラーの内容
   * @param options 原因となるエラーを包む場合は `cause` に渡す
   */
  constructor(message: string, options?: { cause?: Error }) {
    super(message, options);
    this.name = 'DomainError';
  }
}
