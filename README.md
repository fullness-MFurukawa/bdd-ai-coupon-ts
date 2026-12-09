# bdd-ai-coupon-ts

note の連載「BDD × AI」のサンプルコードです。Gherkin で記述した仕様（`.feature`）を、
TypeScript と Cucumber.js（`@cucumber/cucumber`）で実行します。

同じ `.feature` を他の言語でも実行します。言語ごとにリポジトリを分けていますが、
`.feature` の記述はすべて同一です。

| 言語 | リポジトリ |
|------|-----------|
| Java | [bdd-ai-coupon-java](https://github.com/fullness-MFurukawa/bdd-ai-coupon-java) |
| C# | [bdd-ai-coupon-cs](https://github.com/fullness-MFurukawa/bdd-ai-coupon-cs) |
| Go | [bdd-ai-coupon-go](https://github.com/fullness-MFurukawa/bdd-ai-coupon-go) |
| TypeScript | bdd-ai-coupon-ts（本リポジトリ） |

---

## 連載記事

| 記事 | タイトル |
|------|---------|
| 第2回 | [仕様がそのまま品質基準になる——AIと作るGherkin（ガーキン）入門](https://note.com/fullness_dev/n/n8afa12c67ee3) |
| TypeScript編-① | [仕様から実装へ（TypeScript編-①）——.feature を実行するコードを AI に生成させる](https://note.com/fullness_dev/n/n1d0a52400c32) |
| TypeScript編-② | [仕様から実装へ（TypeScript編-②）——シナリオを成功させる処理を AI に生成させる](https://note.com/fullness_dev/n/nffdcc7f0d8a0) |
| TypeScript編-③ | [仕様から実装へ（TypeScript編-③）——残りのシナリオをすべて成功させる](https://note.com/fullness_dev/n/n0e68725cae22) |

記事の公開時点のコードは、タグから取得できます。記事の手順に沿って実行する場合は、
対応するタグをチェックアウトしてください。

```bash
git clone https://github.com/fullness-MFurukawa/bdd-ai-coupon-ts.git
cd bdd-ai-coupon-ts
git checkout v3   # TypeScript編-③の公開時点（TypeScript編-①は v1、TypeScript編-②は v2）
npm install
```

| タグ | 状態 |
|------|------|
| `v1` | ドメインモデルのスケルトンとステップ定義のひな型。15ステップが定義済みで、最初のステップが pending で停止する |
| `v2` | シナリオ「購入金額が最低購入金額に 1 円足りない場合はクーポンを使えない」が成功する。有効期限と最低購入金額の判定を実装済みで、割引額の計算は未実装 |
| `v3` | 15件のシナリオがすべて成功する。割引率による割引額の計算、割引上限、端数の切り捨て、ポイントとの併用を実装済み |

---

## 題材

ECサイトのクーポン機能を題材としています。購入金額や会員ランク、有効期限、
ポイントとの併用可否によって、クーポンを使えるかどうかと割引額が決まります。

要件とシナリオの詳細は第2回の記事を参照してください。

---

## 実行環境

| 項目 | バージョン |
|------|-----------|
| Node.js | 26（LTS） |
| TypeScript | 7.0 |
| @cucumber/cucumber | 13.3 |
| tsx | 4.23 |

### VS Code の拡張機能

| 拡張機能 | 発行元 |
|---------|-------|
| Cucumber | Cucumber（CucumberOpen） |

TypeScript の言語サポートは VS Code に組み込まれているため、拡張機能の追加は不要です。
Cucumber の拡張機能は、`.feature` の構文強調と補完を提供します。

---

## 実行方法

```bash
npm install
npm test
```

`npm test` は `cucumber-js` を実行し、`features/` の `.feature` を読み込んで、
`features/step_definitions/` のステップ定義と照合します。ステップ定義は TypeScript で記述しており、
`cucumber.js` の設定（`requireModule: ['tsx/cjs']`）により、変換なしでそのまま読み込まれます。

Cucumber.js は既定で、未定義や未実装のステップを含むシナリオを失敗として扱い、終了コードも 0 以外になります。

型検査は次のコマンドで行います。

```bash
npm run typecheck
```

---

## ディレクトリ構成

```
bdd-ai-coupon-ts/
├── docs/
│   ├── glossary.md                       対訳表（ユビキタス言語と実装名の対応）
│   └── decisions.md                      業務上の判断の記録
├── src/
│   └── domain/
│       ├── model/                        値オブジェクト・エンティティ
│       ├── service/                      ドメインサービス
│       └── error/                        DomainError
├── features/
│   ├── coupon.feature                    .feature
│   ├── step_definitions/                 ステップ定義
│   └── support/                          World（シナリオの状態を保持するクラス）
├── CLAUDE.md                             Claude Code への指示（規約）
├── cucumber.js                           Cucumber.js の設定
├── tsconfig.json                         TypeScript の設定
└── package.json
```

### 設計方針

詳細は [CLAUDE.md](CLAUDE.md) に記述しています。主な方針は次のとおりです。

- 値オブジェクトはクラスで実装し、プロパティは `readonly`、保持する値で比較する `equals` メソッドを持たせます
- エンティティはクラスで実装し、プロパティは `readonly` とし、値はコンストラクタで設定します
- エンティティには、業務上の判断を表すメソッドを持たせます
- 買い物かごは、クーポンの適用とポイントの利用状態を持ちます。状態は `private` のフィールドに保持して
  getter で公開し、状態を変更するメソッドは、`.feature` の操作（クーポンの適用と解除、ポイントの利用）に
  対応するものに限ります
- クーポンを使えないことは業務上の正常な結果として `CouponApplicationResult` で返し、
  業務上の制約に反する値は `DomainError` をスローして報告します
- ドメイン層は Web フレームワークや ORM に依存させません

---

## 対訳表

ユビキタス言語は日本語、TypeScript のクラス名は英語になります。訳し方が一つに決まらないため、
どの用語をどの名前で実装するかを [docs/glossary.md](docs/glossary.md) にまとめています。

他の言語のリポジトリにも同じ表を配置しています。言語ごとに変わるのは実装名の列だけです。

---

## ライセンス

MIT License

本リポジトリのコードは、自由に複製・改変してご利用いただけます。