# 🎮 《SQL 冒險日常：數據打工人的生活模擬》
> 像素復古 RPG 風格的互動式 SQL 實戰學習網頁遊戲。免安裝、無後端、純前端 SQLite (WASM) 極速執行！

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Vue3](https://img.shields.io/badge/Vue.js%203-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![SQLite WASM](https://img.shields.io/badge/SQLite-WASM-003B57?style=flat-square&logo=sqlite&logoColor=white)
![NES.css](https://img.shields.io/badge/NES.css-8--bit-209cee?style=flat-square)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-1.5%20Flash-4285F4?style=flat-square&logo=google)

---

## ✨ 遊戲特色

1. **🕹️ 經典紅白機 8-bit 像素風美學**
   - 整合 NES.css、像素字體、街機掃描線（CRT Scanline Overlay）與動態音效，打造沉浸式職場 RPG 冒險。
2. **階梯式難度設計（24 道精選手工關卡）**
   - **⭐ 第一章：新手入職**（SELECT、WHERE、ORDER BY、LIMIT）
   - **⭐⭐ 第二章：部門常規工作**（IN、LIKE、BETWEEN、COUNT、DISTINCT）
   - **⭐⭐⭐ 第三章：專案分析與跨部門數據**（GROUP BY、HAVING、SUM/AVG、INNER JOIN）
   - **⭐⭐⭐⭐ 第四章：資深數據科學家挑戰**（Subqueries 子查詢、LEFT JOIN IS NULL、CASE WHEN）
3. **🤖 AI 智能出題工作室（無限題目）**
   - 串接 **Google Gemini 1.5 Flash**，支援自訂情境（醫院急診、電競戰隊、刑案偵查、機場塔台等）。
   - **雙重沙盒防護（Zero-Hallucination Guard）**：AI 生成的題目在呈現在畫面之前，會由前端 SQLite WASM 先行驗證語法與正確性，100% 杜絕錯誤與無效題目。
4. **⚡ 100% 純前端架構**
   - 透過 WebAssembly 本地即時編譯執行 SQLite，不依賴任何外部後端伺服器，安全、零延遲、保護隱私。

---

## 🚀 線上遊玩（GitHub Pages 啟用教學）

本專案支援一鍵部署到 GitHub Pages：
1. 進入本專案的 GitHub Repository。
2. 點擊頂部的 **「Settings」** 分頁。
3. 在左側選單點擊 **「Pages」**。
4. 在 **Build and deployment > Branch** 選擇 `main` 分支並點擊 **Save**。
5. 等待約 1 分鐘，即可獲得專屬公開網址分享給好友遊玩！

---

## 🛠️ 本地執行

直接以瀏覽器開啟 `index.html` 即可立即開始遊玩：
```bash
# 或者使用簡易本機伺服器
npx serve .
```

---

## 📜 開源許可
MIT License © 2026 miyaixiii
