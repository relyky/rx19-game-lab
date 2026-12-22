# rx19-game-lab

React 19 + TypeScript + Vite。線上網址：<https://relyky.github.io/rx19-game-lab/>

## 開發

需要 Node 24（見 `.nvmrc`）。

```bash
npm install
npm run dev      # 開發伺服器
npm run lint     # oxlint
npm test         # Vitest
npm run build    # 型別檢查 + 建置到 dist/
```

## 部署

push 到 `main` 後，`.github/workflows/ci-cd.yml` 會依序執行 lint、測試與建置，全部通過才部署到 GitHub Pages。對 `main` 的 PR 只跑檢查，不部署。
