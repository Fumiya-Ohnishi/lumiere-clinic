# LUMIÈRE CLINIC — Frontend Website

東京・南青山を舞台にした、高級プライベートクリニックのフロントエンドサイトです。  
ラグジュアリーホテル × 先進的プライベートクリニックをコンセプトに設計しました。

---

## 概要

| 項目 | 内容 |
|------|------|
| クリニック名 | LUMIÈRE CLINIC（リュミエールクリニック） |
| ターゲット | 審美性・上質な体験を重視する患者層 |
| 専門領域 | 美容医療・再生医療・アンチエイジング・予防医療 |
| 所在地 | 東京都港区南青山（デモ用） |

---

## ファイル構成

```
clinic/
├── index.html          # メインHTML（全11セクション）
├── css/
│   ├── style.css       # デザイントークン・全コンポーネントスタイル
│   └── animations.css  # キーフレーム・スクロールリビール・モーション
└── js/
    └── main.js         # プリローダー・ヘッダー・FAQ・フォーム等の全機能
```

> 単一ファイル版（CSS・JS インライン）は `clinic_standalone.html` として出力済み。

---

## 収録セクション

1. **Hero** — フルビューポートビジュアル・キャッチコピー・CTA
2. **Concept / Philosophy** — クリニック理念・3つの価値観
3. **Services / Treatments** — 診療メニュー6種（カードUI）
4. **Doctor / Staff** — 医師2名紹介・経歴・メッセージ
5. **Features / Strengths** — 選ばれる理由6項目
6. **Flow** — 診療の流れ（5ステップ）
7. **Testimonials** — 患者の声3件
8. **Pricing / Plans** — 料金プラン3種（カードUI）
9. **FAQ** — よくある質問6件（アコーディオン）
10. **Access / Reservation** — アクセス情報 + 予約フォーム
11. **Footer** — ナビ・住所・SNSリンク

---

## 技術スタック

- **HTML5** — セマンティックマークアップ・ARIA対応
- **CSS3** — カスタムプロパティ（デザイントークン）・CSS Grid・Flexbox・Backdrop Filter
- **Vanilla JS** — Intersection Observer・モジュール分割・ゼロ依存

外部依存は Google Fonts のみ（`Cormorant Garamond` / `Montserrat` / `Noto Sans JP` / `Noto Serif JP`）。

---

## デザインシステム

### カラーパレット

| トークン | 値 | 用途 |
|---|---|---|
| `--c-ivory` | `#F8F6F1` | ベース背景 |
| `--c-cream` | `#F2EFE8` | Alt セクション背景 |
| `--c-navy` | `#1C3557` | アクセント・ボタン |
| `--c-teal` | `#3B7070` | アイコン・リンク |
| `--c-gold` | `#A89070` | ゴールドアクセント |
| `--c-bg-dark` | `#1A1E2C` | ダークセクション背景 |

### タイポグラフィ

| 用途 | フォント |
|---|---|
| 英文見出し | Cormorant Garamond（セリフ体） |
| 日本語見出し | Noto Serif JP |
| 本文 | Noto Sans JP |
| ラベル・数字 | Montserrat |

---

## 実装済み機能

### アニメーション
- プリローダー（ゴールドプログレスバー付きフェード）
- ヒーローテキスト 時差フェードイン（0.2s〜1.1s）
- Intersection Observer によるスクロールリビール（`fade-up` / `fade-in` / `fade-right` / `fade-left`）
- ヒーロー統計数字のカウントアップ（ease-out cubic）
- `prefers-reduced-motion` 完全対応

### UI コンポーネント
- ヘッダー：スクロール連動縮小 + グラスモーフィズム変化
- モバイルメニュー：ESCキー・オーバーレイクリックで閉じる
- FAQアコーディオン：ARIA対応・アニメーション付き
- 予約フォーム：クライアントサイドバリデーション + 完了メッセージ
- 浮動CTAボタン：スクロール400px以降に出現
- アクティブナビゲーション自動ハイライト

### アクセシビリティ (WCAG 2.1 AA)
- スキップリンク
- ARIA ラベル・ロール・`aria-expanded` / `aria-hidden`
- フォームの `aria-required` / `aria-describedby`
- 可視フォーカスリング (`:focus-visible`)
- カラーコントラスト AA 基準準拠

---

## ローカルでの起動

```bash
# フォルダごとブラウザで開く（Live Server 推奨）
open clinic/index.html

# VS Code Live Server の場合
code clinic/
# → index.html を右クリック → "Open with Live Server"
```

> `index.html` を単体でコピーして開くと CSS・JS が読み込まれません。  
> 単体で動かしたい場合は `clinic_standalone.html` をご利用ください。

---

## ライセンス

本プロジェクトはデモ・学習目的で作成されています。  
実際の医療機関への転用の際は、医療広告ガイドラインに従って内容を適宜修正してください。
