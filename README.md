# Reserve Atelier — 咖啡 APP

精品單品咖啡與手沖儀式體驗應用程式（React + TypeScript + Vite + Tailwind CSS v4）。

## 功能特色

- **探索首頁** (`ExploreHomeView`)：季節典藏吧台與門市預約體驗
- **單品豆風味誌** (`BeanJournalView`)：微批次產區資訊、風味輪與杯測指南
- **手沖沖煮儀式** (`PourOverRitualView`)：分段 V60 手沖計時與水粉比引導
- **手沖器具選物** (`GearShopView` / `GearDetailView`)：器具分類瀏覽、規格詳情與收藏
- **購物袋結帳** (`BagCheckoutView`)：數量調整、移除與訂單結帳流程（狀態持久化於 `localStorage`）

## 技術堆疊

- React 19
- TypeScript 7
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React Icons

## 專案結構

```text
coffee-APP/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 自動檢查與部署至 GitHub Pages
├── design/                   # 原始 HTML 設計稿與 prompt
├── src/
│   ├── assets/images/        # 咖啡與器具圖片（透過 ES import 交由 Vite 打包）
│   ├── components/           # 共用元件（AppShell、ModalSheet、BeanOriginArt 等）
│   ├── data/
│   │   └── catalog.ts        # 單品豆、器具、門市與圖片靜態匯入資料
│   ├── views/                # 各主要頁面視圖
│   ├── App.tsx               # 應用狀態與視圖切換
│   ├── index.css             # Tailwind v4 主題設定與全域樣式
│   └── main.tsx              # React 入口點
├── .env.example              # 環境變數範本
├── .gitignore                # Git 忽略規則
├── index.html                # HTML 入口
├── metadata.json             # 應用中繼資料
├── package.json              # 套件相依與執行腳本
├── tsconfig.json             # TypeScript 設定
└── vite.config.ts            # Vite 建置與開發伺服器設定
```

## 本機開發與啟動

### 環境需求

- Node.js `>= 20.0.0`
- npm `>= 10.0.0`

### 1. 安裝套件

```bash
npm install
```

### 2. 啟動開發伺服器

```bash
npm run dev
```

啟動後預設可在 `http://localhost:3000` 瀏覽（已設定 `--host=0.0.0.0`，方便區域網路裝置預覽）。

### 3. 常用指令（`package.json` scripts）

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（port `3000`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run lint` | 同 `typecheck`，執行型別檢查 |
| `npm run build` | 建置正式版靜態檔至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 建置成果（port `4173`） |
| `npm run clean` | 跨平台刪除 `dist/` 建置目錄（相容 Windows / macOS / Linux） |

## 相關調整紀錄

### `package.json` 整理

- 更新專案名稱為 `coffee-app`、版本為 `1.0.0`，並補充 `description` 與 `engines`。
- 移除未使用的 AI Studio 範本後端/額外套件：`@google/genai`、`express`、`@types/express`、`dotenv`、`tsx`、`autoprefixer`、`esbuild`（Tailwind v4 已由 `@tailwindcss/vite` 直接處理，無需 `autoprefixer`），加快安裝與 CI 建置速度。
- 新增 `typecheck` 指令，並將 `clean` 改寫為 Node.js 跨平台寫法，避免 Windows 無法執行 `rm -rf`。

### 靜態圖片與路徑修正（支援 GitHub Pages 子路徑）

- 將 [src/data/catalog.ts](src/data/catalog.ts) 中原本寫死的絕對路徑（`/src/assets/images/...`）改為 ES Module `import`，交由 Vite 自動打包與雜湊處理。
- 於 [vite.config.ts](vite.config.ts) 設定 `base: process.env.VITE_BASE_PATH || './'`，並移除多餘的 `copy-unbundled-src-assets` 複製外掛，避免 `dist/` 重複打包原始圖片，並確保在根網域與 GitHub Pages 子路徑下都能正常載入資源。

## GitHub Actions 自動部署（GitHub Pages）

工作流程設定位於 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)。

### 觸發條件

- **Push 至 `main` 分支**：執行型別檢查、建置並自動部署至 GitHub Pages
- **Pull Request 目標為 `main`**：僅執行型別檢查與建置驗證（不觸發部署）
- **Manual (`workflow_dispatch`)**：可於 GitHub Actions 頁面手動觸發部署

### 首次啟用設定步驟

1. 將本地修改提交並推送至 GitHub 儲存庫的 `main` 分支（含 `package-lock.json`，供 CI 使用 `npm ci`）。
2. 前往 GitHub 儲存庫頁面 → **Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 下拉選單選擇 **GitHub Actions**。
4. 回到 **Actions** 分頁，確認 **Deploy to GitHub Pages** 工作流程執行成功後，即可透過產生的網址瀏覽（預設為 `https://<username>.github.io/<repo-name>/`）。

> 若未來綁定自訂網域（根路徑 `/`），請將 `.github/workflows/deploy.yml` 中的 `VITE_BASE_PATH` 調整為 `/`。

## `.gitignore` 設計說明

[.gitignore](.gitignore) 已針對 React / Vite / TypeScript 專案與跨平台開發環境分類忽略：

- **套件相依**：`node_modules/`、`.pnp*`
- **建置與快取**：`dist/`、`dist-ssr/`、`build/`、`coverage/`、`.vite/`、`.cache/`、`*.tsbuildinfo`
- **紀錄與暫存檔**：`logs/`、`*.log`、`npm-debug.log*`、`*.tmp`、`*.temp`、`*.bak`、`*.swp`
- **環境變數與隱私機密**：`.env`、`.env.*`（保留 `!.env.example` 範本）、`*.local`、`*.pem`、`*.key`、`*.cert`、`*.crt`、`secrets/`
- **編輯器與作業系統**：`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`.DS_Store`、`Thumbs.db`、`Desktop.ini`
- **測試與本地執行產物**：`test-results/`、`playwright-report/`、`blob-report/`、`server.js`

## 環境變數與資安提醒

- 本專案目前為純前端應用，無需設定任何 API Key 即可完整運作。
- 若未來串接後端或第三方 API，請複製 `.env.example` 為 `.env.local` 填入金鑰，切勿將真實金鑰提交至 Git。
