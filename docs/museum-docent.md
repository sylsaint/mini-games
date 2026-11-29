# 小小博物馆讲解员

线上路径 `/games/museum-docent/`，在小游戏大厅上架。沿用 `packages/games`、共享的 Card/Button 与设备内存储。题面与馆方出处在 `packages/games/src/docent/bank.js`，完成戳和跨展柜题仅保存在此浏览器的 `yoyo-museum-docent-v1`，不采集身份或成绩。

十件文物的图像来自用户提供的学习资料截图，仅保留文物图框、重编码成 WebP；不提交原图、屏幕说明、个人资料或图片元数据。图片由独立打包资源提供，打开关卡时加载，不嵌入首屏。馆方资料作为各关查证链接，不复刻展馆展签。相传出土地、确定出土地、窑口和借展地点分开，器类用途和单件确切用途分开。铭文今字标注不是拓本；工序游戏是教学简化。

本地质量检查：`npm run check`。浏览器回归：`npx playwright test tests/browser/museum-docent.spec.js`，覆盖大厅、照片资源、错后重试、工序排序、讲解章持久化、跨展柜收尾。保留既有 PR 检查及 main 部署流水线。
