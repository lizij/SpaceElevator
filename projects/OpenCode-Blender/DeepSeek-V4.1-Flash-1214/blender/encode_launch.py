"""将完整发射动画 PNG 序列帧编码为 Web 可播放视频与封面图。

输入：.runtime/launch/frame_0001.png ... frame_0720.png（60 fps，四镜头 12 秒，1920×1080）
输出：
  public/video/launch.mp4   H.264
  public/video/launch.webm  VP9
  public/renders/launch.webp 与 docs/screenshots/launch.webp（第 60 帧封面）

用法：
    python3 blender/encode_launch.py [--fps 24] [--poster-frame 60] [--crf 23]
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(HERE)
FRAME_DIR = os.path.join(PROJECT_ROOT, ".runtime", "launch")
VIDEO_DIR = os.path.join(PROJECT_ROOT, "public", "video")
PUBLIC_RENDER_DIR = os.path.join(PROJECT_ROOT, "public", "renders")
DOCS_DIR = os.path.join(PROJECT_ROOT, "docs", "screenshots")


def run(cmd):
    print("$", " ".join(cmd))
    subprocess.run(cmd, check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--fps", type=int, default=60)
    parser.add_argument("--poster-frame", type=int, default=150)
    parser.add_argument("--crf", type=int, default=23)
    args = parser.parse_args()

    pattern = os.path.join(FRAME_DIR, "frame_%04d.png")
    if not os.path.exists(os.path.join(FRAME_DIR, "frame_0001.png")):
        raise SystemExit(f"缺少序列帧：{FRAME_DIR}")

    os.makedirs(VIDEO_DIR, exist_ok=True)
    mp4 = os.path.join(VIDEO_DIR, "launch.mp4")
    webm = os.path.join(VIDEO_DIR, "launch.webm")

    run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-framerate", str(args.fps), "-i", pattern,
        "-c:v", "libx264", "-preset", "medium", "-crf", str(args.crf),
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4,
    ])
    run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-framerate", str(args.fps), "-i", pattern,
        "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1",
        "-deadline", "good", "-cpu-used", "2", "-pix_fmt", "yuv420p", webm,
    ])

    poster_src = os.path.join(FRAME_DIR, f"frame_{args.poster_frame:04d}.png")
    if os.path.exists(poster_src):
        os.makedirs(PUBLIC_RENDER_DIR, exist_ok=True)
        os.makedirs(DOCS_DIR, exist_ok=True)
        img = Image.open(poster_src).convert("RGB")
        dst = os.path.join(PUBLIC_RENDER_DIR, "launch.webp")
        img.save(dst, "WEBP", quality=85, method=6)
        shutil.copyfile(dst, os.path.join(DOCS_DIR, "launch.webp"))
        print(f"[poster] launch.webp {img.size[0]}x{img.size[1]} {os.path.getsize(dst) / 1024:.0f} KB")

    for p in (mp4, webm):
        print(f"[video] {os.path.basename(p)} {os.path.getsize(p) / 1024:.0f} KB")


if __name__ == "__main__":
    main()
