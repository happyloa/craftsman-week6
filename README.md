# CRAFTsMAN 陶藝電商

六角學院切版直播班第六週作業。依 Adobe XD 製作桌機和手機版陶藝電商，使用 Vinext、React、Tailwind CSS 4 和 TypeScript。

[線上展示](https://craftsman-week6.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/b251d34b-5ec0-4978-7793-0fd19c2eaad1-c460/) · [課程素材](https://github.com/hexschool/webLayoutTraining1st/tree/master/week6) · [UI Kit](https://craftsman-week6.piafyoyo06.workers.dev/ui-kit)

## 本機開發

建議使用 `.nvmrc` 指定的 Node.js 24。

```sh
npm ci
npm run dev
```

`npm run verify` 執行 TypeScript 檢查並產出 Workers 建置結果。建置後執行 `npm run preview`，可用 Wrangler 預覽正式建置。

## 頁面與流程

| 路徑                    | 內容                                                       |
| ----------------------- | ---------------------------------------------------------- |
| `/`                     | 首頁、陶藝專題、推薦商品和電子報                           |
| `/products`             | 商品瀑布流、手機雙欄、分類與分頁                           |
| `/products/[slug]`      | 商品詳情、數量調整與加入購物車                             |
| `/cart?demo=1`          | 購物車畫板預覽，含兩款範例商品                             |
| `/menu`                 | 手機選單畫板預覽                                           |
| `/checkout/information` | 聯絡資料、配送欄位及可展開的手機訂單摘要                   |
| `/checkout/payment`     | 可展開的聯絡與運送資料、示範信用卡表單                     |
| `/checkout/complete`    | 訂單完成畫板                                               |
| `/reference`            | 原稿的圖示、字型與圖片來源畫板                             |
| `/ui-kit`               | 色票、字型、共用元件、Reference 規格與 18 張畫板的對照入口 |

購物車保存在目前瀏覽器，結帳及訂閱為前端示範。付款請使用虛構卡號，例如 `4242 4242 4242 4242`，搭配格式正確的日期和安全碼。付款欄位只做瀏覽器驗證，示範流程不會收款、寄信或將資料送到伺服器。

## 設計系統

- Tailwind tokens 位於 `app/globals.css`。品牌綠使用 `#0E8A00`，文字與深色背景使用 `#121212`，淺灰底使用 `#F2F2F2`。
- 正文使用 Roboto，字標使用 Raleway 900 Italic，圖示採 Material Design Icons。內容寬度以 1,110 px 為基準，桌機欄距 30 px，手機邊距 15 px。
- 文字反白採品牌綠底與白字，桌機頁面與購物車使用細捲軸。版型對照 1280 px 桌機及 360 px 手機畫板，手機的訂單摘要與付款明細展開狀態可在 UI Kit 直接開啟。
- 分頁圖示沿用品牌綠與 Raleway 斜體字標。首頁專題、商品列表和推薦區使用 AOS 淡入，每區進入視窗時播放一次，並尊重系統的減少動態效果設定。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。 Workers Builds 使用 GitHub 的 `main` 分支與 repo 根目錄，建置指令為 `npm run verify`，部署指令為 `npm run deploy`。有部署權限時，也可在本機建置後執行部署指令。
