"""将 Blender 原始 PNG 渲染压缩为 WebP（去元数据），输出到 public/renders 与 docs/screenshots。

- 主图：3840×2160（4K，供 Retina/HiDPI 全屏显示），WebP 质量 92
- 备选：1920×1080（<name>-1920.webp，供 srcset 与移动端）

用法（项目根目录，需已安装 Pillow）：
    python3 blender/encode_renders.py [--quality 92]

输入：.runtime/renders/{theme}-{view}.png
"""

from __future__ import annotations

import argparse
import os
import shutil

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(HERE)
RAW_DIR = os.path.join(PROJECT_ROOT, ".runtime", "renders")
PUBLIC_DIR = os.path.join(PROJECT_ROOT, "public", "renders")
DOCS_DIR = os.path.join(PROJECT_ROOT, "docs", "screenshots")

# 原始渲染文件名 -> Web 展示名（与 STILLS 对应）
MAPPING = {
    "dawn-overview.png": "overview.webp",
    "dawn-base.png": "base.webp",
    "dawn-climber.png": "climber.webp",
    "space-station.png": "station.webp",
    "space-weight.png": "weight.webp",
    "night-night.png": "night.webp",
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--quality", type=int, default=92)
    parser.add_argument("--alt-width", type=int, default=1920)
    args = parser.parse_args()

    os.makedirs(PUBLIC_DIR, exist_ok=True)
    os.makedirs(DOCS_DIR, exist_ok=True)

    for src_name, dst_name in MAPPING.items():
        src = os.path.join(RAW_DIR, src_name)
        if not os.path.exists(src):
            print(f"[skip] missing {src}")
            continue
        img = Image.open(src).convert("RGB")
        dst = os.path.join(PUBLIC_DIR, dst_name)
        # 不传入 exif/icc 等参数，Pillow 默认不写入元数据
        img.save(dst, "WEBP", quality=args.quality, method=6)
        shutil.copyfile(dst, os.path.join(DOCS_DIR, dst_name))

        # 1920 备选图（srcset 使用）
        alt_name = dst_name.replace(".webp", f"-{args.alt_width}.webp")
        alt = img if img.width <= args.alt_width else img.resize(
            (args.alt_width, round(img.height * args.alt_width / img.width)), Image.LANCZOS
        )
        alt_dst = os.path.join(PUBLIC_DIR, alt_name)
        alt.save(alt_dst, "WEBP", quality=args.quality - 2, method=6)
        print(
            f"[webp] {dst_name} {img.size[0]}x{img.size[1]} {os.path.getsize(dst) / 1024:.0f} KB"
            f" | {alt_name} {alt.size[0]}x{alt.size[1]} {os.path.getsize(alt_dst) / 1024:.0f} KB"
        )


if __name__ == "__main__":
    main()
