# 太空电梯 · SEV-03（OpenCode × Seed-Evolving 1216）

**OpenCode × Seed-Evolving 1216** 的《流浪地球2》太空电梯实时 3D 同人实验。JavaScript + Three.js + Vite，无前端框架。圆形海上基地、三主塔与十二组发射塔、216 根缆索、四角抱缆 SEV-03 轿厢、48 秒发射跟拍、方舟空间站与末端配重均由程序化几何搭建；地球纹理随项目本地保存，运行时不请求外部资源。

## 本地预览

在仓库根目录：

```bash
npm run build
npm run serve
# http://127.0.0.1:4177/projects/OpenCode/Seed-Evolving-1216/
```

独立开发：

```bash
cd projects/OpenCode/Seed-Evolving-1216
npm install
npm run dev       # http://127.0.0.1:5196/
npm run preview   # 生产构建预览 http://127.0.0.1:4196/
```

## 操作

| 操作 | 功能 |
| --- | --- |
| 拖动 / 单指滑动 | 环绕观察；开始拖动会退出自动运镜 |
| 滚轮 / 双指捏合 | 缩放细节或拉远看基地 |
| 右键拖动 / 双指拖动 | 平移 |
| 底部发射按钮 / `空格` | 播放、暂停或继续 48 秒发射演示 |
| 时间轴 | 直接检查点火、夹臂释放、爬升和对接任意时刻 |
| `1`–`5` | 全景、基地、轿厢、方舟站、配重端 |
| `H` / 右下按钮 | 隐藏界面，进入纯净观景模式 |
| `R` / 重置按钮 | 回到地面待命与全景 |
| 右上主题按钮 | 白昼、黄昏、夜航循环切换 |
| 声音按钮 | 用户手势后开启合成低频轰鸣与喷射噪声 |

移动端使用压缩后的遥测面板与短机位标签，底部任务栏分为发射控制和时间轴两行；支持安全区 inset。

### 固定镜头 URL

便于分享和自动截图：

```text
?view=overview|base|cabin|tower|station|counterweight
?theme=day|dusk|night
?launch=0..48
?still=1                 # 立即应用机位，不等待相机过渡
?intro=0                 # 等同 still=1，兼容合集截图脚本
?motion=0                # 停止其余轿厢的轻微环境运动
?quality=auto|high|balanced
```

例如 `?still=1&launch=6.2` 查看点火助推，`?still=1&view=station` 查看方舟站。

## 实现内容

- **基地**：双层圆形海堤、内港、四条进场桥与远端陆域、集装箱堆场、吊机、货轮、环形交通带和密集舱室。
- **三塔 / 十二发射塔**：收分格构主塔、中央深色井道、橙色检修电梯、环形连接廊道、扇形斜拉索；每组主塔周围四座辅助发射塔。
- **轿厢与缆索**：切角扁舱、长条观察窗、顶部格栅、四个白色抱缆设备舱、金色锁紧环与桁架；九个轿厢，216 根缆索。远距离用线要素避免亚像素圆柱摩尔纹，近景四根导向索保留实体。
- **发射动画**：点火增压、四喷嘴蓝白尾焰、蒸汽粒子、冲击环、火花、夹臂张开、弹射上升、穿云、地球弧线与轨道对接。遥测高度映射至 36,000 km，速度为演示用相对值，并非真实轨道力学。
- **方舟站与配重**：双层工业环、48 组舱段、六条承力辐条、中央穿缆井、外伸船坞、机械臂、天线和散热板；末端为中空配重船坞。
- **环境**：自定义天空与海面 Shader、太阳反光、雾、云层、NASA 地球颜色/法线/高光/云层纹理、大气边缘、PMREM 环境反射、实时阴影、GTAO、SMAA、Bloom 与 ACES 色调映射。
- **性能**：静态构件按材质合批；绘制调用约 150 次（随视锥变化）。自动模式在持续低帧率时关闭 GTAO/阴影并降低像素比；`?quality=balanced` 可直接使用轻量路径。

真实尺度经过压缩：塔高、空间站半径、90,000 km 缆索和地球大小均不能按同一物理比例理解。

## 测试与评估

```bash
npm test                 # 时间轴、关键帧、URL 白名单与边界测试
npm run build            # 生产构建
npm run test:browser     # 14 个固定机位 / 光照 / 发射时刻截图
npm run test:interact    # 10 组真实鼠标、触控、按钮与键盘回归
npm run test:visual
# 输出 .screenshots/visual-report.json，并检查过曝、空白画面与渲染负载
```

浏览器脚本使用仓库根目录的 `playwright-core` 和本机 Chrome；也可通过 `SE_BASE`、`SE_CHROME`、`SE_SHOT_OUT` 指定服务、浏览器和截图目录。

## 复核记录

首轮完整功能后进行了六轮截图对照和一轮真实交互回归，详见 [docs/REVIEW.md](docs/REVIEW.md)。对照的设定重点包括：

1. 圆形海上基地、三主塔、十二组发射塔与栈桥；
2. SEV-03 的白色切角扁舱、四角抱缆设备和顶部深色设备区；
3. 影片发射镜头中的四道白蓝尾焰、蒸汽与硬质助推结构；
4. 方舟站的模块化工业环、密集缆束和中空对接结构；
5. 黄昏海面的金色逆光与夜航的低照度应急灯。

参考图仅用于本地建模和视觉对照，不进入 `dist/`，不公开发布原图；来源与版权说明保留在 [`docs/README.md`](docs/README.md)。

## 效果图

| 海上基地全景 | 三塔与环形发射甲板 |
| --- | --- |
| ![海上基地全景](docs/screenshots/overview.png) | ![基座近景](docs/screenshots/base.png) |
| **SEV-03 轿厢** | **方舟空间站** |
| ![四角抱缆轿厢](docs/screenshots/cabin.png) | ![方舟站与密集缆索](docs/screenshots/station.png) |
| **四焰爬升** | **点火与蒸汽** |
| ![发射爬升](docs/screenshots/launch.png) | ![点火助推](docs/screenshots/ignition.png) |
| **穿越云层** | **轨道对接** |
| ![地球弧线上的轿厢](docs/screenshots/earth.png) | ![轿厢与船坞对接](docs/screenshots/docking.png) |
| **黄昏** | **夜航** |
| ![黄昏基地](docs/screenshots/dusk.png) | ![夜航全景](docs/screenshots/night.png) |

## 资源许可

- Three.js / Vite：MIT，见各自依赖包许可。
- 地球纹理：Three.js 示例资源中的 NASA Blue Marble / 地球贴图组合，来源地址记录于 [`docs/ASSETS.md`](docs/ASSETS.md)。纹理仅作演示用途；如用于其他项目，请按原始来源条款复核。
- 所有几何、界面、图标和动画代码均在本项目中程序化生成。

---

非官方同人作品，与电影出品方无隶属或授权关系；《流浪地球2》片名、美术设定及相关权利归各自权利人所有。本项目仅用于技术学习与 Agent × Model 能力横评。
