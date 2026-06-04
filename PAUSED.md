# 项目暂停记录

暂停时间：2026-06-04

当前状态：

- 项目代码保留。
- GitHub Pages 保持在线。
- Windows 定时任务 `Edu Question Bank Service Daily` 已禁用。
- 不再自动生成页面、提交或推送。

恢复方式：

```powershell
Enable-ScheduledTask -TaskName "Edu Question Bank Service Daily"
```

手动维护方式：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\daily-maintenance.ps1
```
