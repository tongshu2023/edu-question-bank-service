# 资料转题库交付服务

面向教培机构、老师、知识付费团队的轻量交付型服务：客户提供 PDF、Word、课件、讲义或真题，我们交付可导入、可练习、可复用的题库包。

## 最小闭环

1. 用 `index.html` 展示服务、样例和报价。
2. 用 `samples/question-bank-sample.csv` 和 `samples/question-bank-sample.json` 展示交付格式。
3. 用 `scripts/generate-sample.ps1` 从样例文本生成可演示题库。
4. 首批客户通过微信/社群私聊获取材料，人工确认需求后交付。

## 首单报价

- 体验版：199 元，10 页以内资料，交付 30 道题。
- 标准版：499 元，50 页以内资料，交付 150 道题、答案解析、知识点标签。
- 机构版：999 元起，批量资料、题库结构定制、网页练习版。

## 本地预览

直接用浏览器打开：

```text
index.html
```

生成样例：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\generate-sample.ps1
```

生成自动入站获客页面：

```powershell
node .\scripts\generate-traffic-pages.mjs
```

安装每日自动维护任务：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install-daily-maintenance-task.ps1
```

手动运行维护：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\daily-maintenance.ps1
```
