# 发射回放：美术对照、照明与验证

从加蓬基座到同步轨道接驳，用 46 秒连续的实时 3D 镜头演示。是压缩后的视觉演示，不是飞行物理模拟；界面上的高度明确标为航程示意。环境与同一个可交互的轿厢模型一起渲染，不播放影片片段。

| 对照图版 | 本轮修改 | 验收图 |
| --- | --- | --- |
| [`plate-03`](references/plate-03.png) 发射氛围、弹射台与 [`design-22`](references/design-22.jpg)、[`design-23`](references/design-23.jpg) 发射装置 | 发射井补上对置双缸导向夹、塔身轨道和状态灯，点火时夹具收回，原轿厢沿四组缆索起升。按概念图的冷背景、暖尾焰做四束核心高亮、甲板蒸汽和动态暖光。火焰、烟雾、热光只出现于对应时间，拖回未点火阶段不会残留。 | [发射前](../test-output/flight/01-pad.png) · [点火](../test-output/flight/02-ignition.png) · [穿塔而出](../test-output/flight/03-tower.png) |
| [`design-06`](references/design-06.jpg)、[`design-11`](references/design-11.jpg) 与 [`design-35`](references/design-35.jpg) | 海面主光移至斜上方，保留偏冷轮廓与低强度补光；预过滤环境反射参与金属材质，塔皮和轿厢有能随视角变化的反光，而不只是提高曝光。大气层前后切换为新的散射、云层、日照和地球反光。 | [新光照全景](../test-output/review/flight-release/overview.png) · [云层](../test-output/flight/04-clouds.png) · [地球弧面](../test-output/flight/05-earth.png) |
| [`plate-05`](references/plate-05.png) 轨道船坞（唐旭、黄忠杰）与 [`design-43`](references/design-43.jpg) | 新建双层环形桁架、辐射式作业平台、外伸阵列、三根沿纵轴的装甲结构与下部接驳架。远镜头同时保住轿厢位置与船坞轮廓，终点停在船坞捕获环内。没有原始机设视图，环梁直径、结构间隙和连接细节仍为近似。 | [接近](../test-output/flight/06-station.png) · [入坞](../test-output/flight/08-end.png) · [手机](../test-output/flight/mobile-end.png) |

轨道背景地表底图源自 [Three.js 示例资源 `earth_atmos_2048.jpg`](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg)，本项目只缩小并转换成 WebP；云、地球边缘散射和星空为着色器生成。底图随离线构建内联，无运行时联网请求；不属于《流浪地球 2》素材。`docs/references/` 的片方美术节选依旧只供本机研究，不进入网页产物。

## 验证方法

- `npm test`：分段时间、起终点、上升高度单调性、全程逐帧镜头约束、倒拖取样。
- `TEST_URL=http://127.0.0.1:4180/ npm run test:flight -- --full`：真实 Chromium 完整播放，观察 6 个阶段最终抵达 36,000 km；暂停、前后拖动、键盘 Home/End、重播、退出恢复原视角和触屏控制。
- `npm run test:browser`：基础镜头、桌面滚轮、触屏、冰盾、全屏、档案、WebGL 上下文恢复。
- `npm run frames:flight`：按固定时间拍摄全程的桌面和移动端帧，回看了初稿中船坞出画、地球程序纹理拉伸、尾焰不明显等问题。

完整航程指从地面发射到轨道站接驳；设定中更远的末端配重并不是载客行程终点，本次未建模。也没有实现舱内乘员、真实比例与影片原始渲染。
