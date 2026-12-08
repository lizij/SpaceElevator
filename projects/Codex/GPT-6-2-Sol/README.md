# 太空电梯 · UEG 工程档案

一个以《流浪地球 2》为灵感的实时 3D 太空电梯展台。使用 Three.js、WebGL 2 和 Vite；海上基地、运输舱、缆索、海面与天空均在本机实时渲染，不依赖 CDN、第三方 3D 模型或运行时网络请求。轨道段的地球底图内联在构建产物中。

**合集入口**：在仓库根目录运行 `npm run build`、`npm run serve`，打开 [本项目](http://127.0.0.1:4177/projects/Codex/GPT-6-2-Sol/)。合集产物不含下面的离线单文件，从首页进入即用 `index.html`。

## 本地预览

**直接用浏览器打开 `dist/preview.html`**。这是构建生成的单文件版本，不需要开启本地服务器。重新生成请使用 Node.js 22：

```sh
npm ci
npm run build
open dist/preview.html    # macOS；也可双击文件或拖进浏览器
```

有本地端口权限的终端也可运行 `npm run preview`，访问 `http://127.0.0.1:4173/`；开发时运行 `npm run dev` 后打开终端中显示的地址。若要部署到静态托管，上传 `dist/` 即可。

## 发射回放

点首页 **播放发射**：46 秒内镜头跟随同一轿厢，从加蓬发射台、点火和穿云，到地球弧面与同步轨道船坞，最后停在接驳位置。支持暂停、继续、重播、拖进度和全屏，退出返回原先的三维视角。时间进度支持键盘 Home / End。航程与高度为压缩示意。

[图版对照、光照设计和验收截图](docs/FLIGHT.md)。

## 操作

- 桌面：按住鼠标拖动环绕，滚轮缩放；聚焦画布后也可用方向键、`+`、`-`、`0`。
- 触屏：单指拖动环绕，双指捏合缩放。
- 底栏跳转全景、驳接平台和运输舱。右侧有缩放、重置、全屏；右上可切换海雾/夜航和部件标注；进入运输舱视角后可展开冰盾并从舱底观察。
- 需要支持 WebGL 2 的浏览器；若看不到画面，请检查浏览器硬件加速。

## 测试

```sh
npm test                  # 镜头、倍率、桌面/手机视锥
npm run build
npx playwright-core install chromium   # 如本机尚未安装 Chromium
npm run test:browser      # Headless Chromium，直接读取 dist/preview.html
npm run test:flight -- --full   # 播完整 46 秒并检查其他播放操作
npm run frames:flight     # 保存固定时间点的桌面/触屏截图
```

浏览器测试包含鼠标拖动、滚轮、键盘、三组镜头、标注、灯光、档案、全屏、移动布局以及真实触点事件驱动的单指/双指手势。截图生成到 `test-output/`。可通过 `CHROMIUM_BIN=/path/to/chromium` 指定已有浏览器、`TEST_URL` 改测 HTTP 版本。本次 Mac 受限环境中，普通 Chromium 启动的 Mach 服务被拒绝，改用 `CHROMIUM_SINGLE_PROCESS=1 npm run test:browser` 和软件渲染通过了验证。单进程模式仅用于这个本地调试场景，不用于访问第三方站点。

需要重拍视觉验收帧时，运行 `node scripts/review-frames.mjs`，或设定 `TEST_URL=http://127.0.0.1:4180/` 直接采集运行中的 HTTP 页面。可传一个目录参数作为截图位置。

## 效果图

| 整体结构 | 驳接平台 |
| --- | --- |
| ![三塔与环状海上基地](docs/screenshots/overview.png) | ![弹射塔与驳接平台](docs/screenshots/platform.png) |
| **运输舱** | **发射回放** |
| ![四角抱缆轿厢与冰盾](docs/screenshots/cabin.png) | ![46 秒发射跟拍与航程遥测](docs/screenshots/flight.png) |
| **夜航灯光** | |
| ![海雾与夜航切换](docs/screenshots/night.png) | |

## 参考资料

[图版来源与建模对照](docs/README.md)。模型已根据公开发布的制作美术图版重建；`docs/references/` 留存节选与来源清单，并非完整美术集。网页不使用原图纹理，也不包含电影制作模型。
