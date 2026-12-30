# Blender 离线工具链

本目录是子项目的 Blender 建模/渲染/导出源脚本，**不参与 Web 构建**；产物（静帧 WebP 与 GLB）提交到 `public/` 供 Vite 打包，因此根目录 `npm run build` / CI 不需要安装 Blender。

## 环境

- Blender **5.3.0**（`brew install --cask blender`，Apple Silicon）
- CLI：`/opt/homebrew/bin/blender`（Homebrew 已链接命令包装器）
- Cycles 设备：Apple M4 Pro（GPU - 20 cores，Metal）
- Python 3 + Pillow（仅用于 `encode_renders.py` 转 WebP）

冒烟验证：

```bash
blender --version
blender -b --factory-startup --python-expr "import bpy; print(bpy.app.version_string)"
```

## 文件

| 文件 | 作用 |
| --- | --- |
| `config.py` | 尺度、机位（`VIEWS`）、主题（`THEMES`）与静帧清单（`STILLS`） |
| `build_scene.py` | 程序化建模总装：基座 / 三塔 / 216 缆索 / 9 轿厢 / 弹射夹臂 / 轨道站 / 配重端 / 海面 / 地球 / 天空 / 灯光 / 相机 |
| `render_stills.py` | 无界面 Cycles 渲染静帧到 `.runtime/renders/` |
| `encode_renders.py` | 将 PNG 压缩为去元数据 WebP（4K 主图 + 1920 备选），写入 `public/renders/` 与 `docs/screenshots/` |
| `render_launch.py` | 发射动画：夹臂外旋、四角尾焰、烟雾团、轿厢爬升与跟拍镜头，输出 `.runtime/launch/frame_####.png` |
| `encode_launch.py` | ffmpeg 编码 `public/video/launch.mp4`（H.264）与 `launch.webm`（VP9），并输出封面 `launch.webp` |
| `export_glb.py` | 仅导出 `STRUCTURE` 集合为 `public/model/space-elevator.glb`（关闭 Draco；导出时使用简化材质） |

## 常用命令（在子项目根目录执行）

```bash
# 1) 渲染全部 6 张静帧（4K 3840×2160，Cycles 64 spp + OIDN 降噪）
blender -b --factory-startup -P blender/render_stills.py -- --res 3840x2160 --samples 64

# 仅重渲某几个机位 / 主题（快速预览可降分辨率与采样）
blender -b --factory-startup -P blender/render_stills.py -- --views overview,base --themes dawn --res 960x540 --samples 24

# 2) 编码为 WebP（写入 public/renders 与 docs/screenshots）
python3 blender/encode_renders.py --quality 85

# 3) 导出实时查看用 GLB（约 5.9 MB）
blender -b --factory-startup -P blender/export_glb.py

# 4) 完整发射动画（四镜头共 720 帧 @ 60fps = 12 秒，1920×1080）
#    镜头：base 基座点火(1-240) / climb_low 低空跟拍(241-390) / climb_high 高空跟拍(391-540) / dock 轨道站对接(541-720)
blender -b --factory-startup -P blender/render_launch.py -- --res 1920x1080 --samples 4 --denoise-quality FAST --out .runtime/launch
# 说明：关键帧曲线以 24fps 逻辑帧定义，渲染 60fps 时按子帧平滑求值；静态结构按材质合并以降低逐帧同步开销
# 单镜头抽帧预览
blender -b --factory-startup -P blender/render_launch.py -- --shot base --frames 25,70,100 --res 960x540 --samples 12 --out .runtime/launch_preview
# 编码 mp4/webm 与封面 webp
python3 blender/encode_launch.py

# 可选：保存 .blend 源文件（体积较大，默认不入库）
blender -b --factory-startup -P blender/build_scene.py
```

## 约定

- 原始渲染输出在 `.runtime/renders/`（已被根 `.gitignore` 忽略，不提交）。
- 导出 GLB **不使用 Draco / Meshopt / KTX2**：公开发布审计禁止 `.wasm` 解码器文件；靠精简几何与共享网格控制体积。
- Web 端由 Three.js 提供海面、地球、星空与灯光，GLB 只包含硬表面结构（基座、三塔、缆索、轿厢、站体、配重）。
- 所有资源使用相对路径与自绘程序化纹理，不使用电影美术原图作为贴图，不依赖外部网络请求。
