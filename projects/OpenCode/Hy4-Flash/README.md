# 太空电梯 / 天梯档案（OpenCode × hy4 flash）

同一句 Prompt（见根 `PROMPT.md`）下的一次性交付实验：用 Three.js 从零构建一个可交互的《流浪地球2》太空电梯 Web 3D 场景，支持鼠标/触屏旋转、滚轮/双指缩放、预设机位、轿厢运行、连杆助推发射演示与昼夜切换。

> 非商业同人技术实验。未使用电影原始模型、贴图或截图；片名与美术设定权利归各自权利人所有。

## 启动

```bash
cd projects/OpenCode/Hy4-Flash
npm install
npm run dev       # http://127.0.0.1:5178/
npm run build     # 产物在 dist/
npm run preview   # http://127.0.0.1:4178/
npm test          # 纯函数单元测试（无需浏览器）
```

预览服务需先启动，再执行 `npm run test:browser` 做本机交互/渲染冒烟测试（结果写入 `.runtime/browser-results.json`，截图在 `.runtime/screenshots/`）。

## 视觉与交互

- **观测点**：海面全景、圆形基座、主塔结构、运行轿厢、同步轨道站，机位之间平滑过渡。
- **结构还原**：三根主塔、十二组弹射塔、216 根带渐隐顶点色的缆索、九部循环运行的浅色轿厢、空间站与尾端配重。
- **发射演示**：15 秒压缩时序（蓄压 → 连杆解锁 → 塔侧助推 → 沿缆爬升），含推力尾焰、阶段状态与可拖动进度条。
- **遥测面板**：随轿厢更新的示意高度、速度、阶段与纵向标尺。
- **工具**：运行/暂停、自动环绕、昼夜切换、结构标注、全屏、重置；桌面与移动竖屏均有专门构图。
- **URL 参数**：`?view=tower`、`?intro=0`、`?motion=0`、`?night=1`、`?launch=7.5`、`?test=1`。

## 效果图

![海面全景](docs/screenshots/overview.png)
![圆形基座](docs/screenshots/base.png)
![主塔结构](docs/screenshots/tower.png)
![运行轿厢](docs/screenshots/climber.png)
![同步轨道站](docs/screenshots/station.png)
![发射演示](docs/screenshots/launch.png)
![夜间](docs/screenshots/night.png)

## 研究与取舍

见 [`docs/research.md`](docs/research.md)（公开资料来源与结构清单）与 [`docs/experiment.md`](docs/experiment.md)（实现取舍、测试记录）。

核心取舍：真实 9 万公里与 3 公里基座无法在同一透视相机下辨认，场景采用**纵向压缩、非等比例**表达；界面中所有里程与速度均标注为“示意 / 演示”，不作为工程仿真或电影最终设定。
