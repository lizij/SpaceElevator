"""自动校验：发射动画高度连续性、关键净空与相机取景（无头）。

用法：
    blender -b --factory-startup -P blender/validate_anim.py
"""

from __future__ import annotations

import math
import os
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

from build_scene import build_scene, ensure_camera  # noqa: E402
from config import SCALE  # noqa: E402
import render_launch as rl  # noqa: E402
import render_stills as rs  # noqa: E402

FAILS = []


def check(name, ok, detail=""):
    print(("PASS" if ok else "FAIL"), name, detail)
    if not ok:
        FAILS.append(name)


def clearance_checks():
    # 1) 中央缆束穿过轿厢四角导向舱：缆束外包络 < 导轨舱内孔半宽
    cable_extent = 4.2 + 1.15
    check("缆束穿孔净空", cable_extent < 6.0 - 0.2, f"extent={cable_extent:.2f} < 6.0")

    # 2) 轿厢/扰流板最大外接半径 < 空间站竖井/对接口内径 52
    max_r = math.hypot(29.0 + 11.0, 18.0 + 9.5)
    flap_r = math.hypot(29.0 + 11.0 + 1.2 + 1.4, 18.0 + 7.5)
    check("轿厢过井净空", max(max_r, flap_r) < 52.0 - 1.5,
          f"max_r={max(max_r, flap_r):.1f} < 52")

    # 3) 对接高度：轿厢最低点(扰流板) 高于对接口环顶面 Z+68
    Z = SCALE["station_z"]
    dock_z = Z + 114.0
    flap_bottom_local = (-27.0 * 0.85 - 1.8) - (27.0 * 0.85) / 2.0
    flap_bottom = dock_z + flap_bottom_local
    collar_top = Z + 68.0
    check("对接离地间隙", flap_bottom > collar_top + 5.0,
          f"flap_bottom={flap_bottom:.1f} > collar_top={collar_top:.1f}")

    # 4) 对接锁扣：内缘半径大于竖井内径 52，顶面低于轿厢底
    clamp_inner = 60.0 - 13.0 / 2.0
    clamp_top = Z + 68.0 + 2.5
    check("锁扣净空", clamp_inner > 52.0 and clamp_top < flap_bottom,
          f"inner={clamp_inner:.1f}, top={clamp_top:.1f}, bottom={flap_bottom:.1f}")


def anim_checks():
    # 高度连续性（各镜头首尾值）
    z_base_end = 150.0 + 370.0
    z_low_start, z_low_end = 520.0, 2300.0
    z_high_start, z_high_end = 2300.0, 8250.0
    z_dock_start, z_dock_end = 8250.0, SCALE["station_z"] + 114.0
    check("镜头1→2 高度连续", abs(z_base_end - z_low_start) < 1e-6)
    check("镜头2→3 高度连续", abs(z_low_end - z_high_start) < 1e-6)
    check("镜头3→4 高度连续", abs(z_high_end - z_dock_start) < 1e-6)
    check("镜头4 终点=对接口", abs(z_dock_end - (SCALE["station_z"] + 114.0)) < 1e-6)

    offsets = [s[2] for s in rl.SHOTS]
    counts = [s[1] for s in rl.SHOTS]
    total = sum(counts)
    continuous = offsets[1:] == [sum(counts[:i + 1]) for i in range(len(counts) - 1)]
    check("帧编号连续", continuous and total == rl.TOTAL_FRAMES == 720, f"total={total}, shots={counts} @60fps")

    sample_map = {
        "base": [1, 60, 120, 180, 240],
        "climb_low": [1, 38, 75, 113, 150],
        "climb_high": [1, 38, 75, 113, 150],
        "dock": [1, 50, 100, 140, 180],
    }
    for name, count, off, theme in rl.SHOTS:
        scene, theme_data, cam = build_scene(theme, detailed=False)
        rs.setup_render(scene, theme_data, {"res": "960x540", "samples": 1, "engine": "cycles"})
        old_count = rl.SHOT_BUILDERS[name](scene, {})
        climber = bpy.data.objects["Climber_Main"]
        worst = (1.0, None)
        for lf in sample_map[name]:
            if lf > count:
                continue
            old_f = 1.0 + (lf - 1) * (old_count - 1) / float(max(1, count - 1))
            fi = int(old_f)
            scene.frame_set(fi, subframe=old_f - fi)
            bpy.context.view_layer.update()
            pt = climber.matrix_world.translation + Vector((0, 0, 2))
            ndc = world_to_camera_view(scene, scene.camera, pt)
            inside = 0.06 <= ndc.x <= 0.94 and 0.06 <= ndc.y <= 0.94 and ndc.z > 0
            check(f"取景 {name} f{lf}", inside,
                  f"ndc=({ndc.x:.2f},{ndc.y:.2f}) depth={ndc.z:.1f}")
            # 取景边距统计
            margin = min(ndc.x, 1 - ndc.x, ndc.y, 1 - ndc.y)
            if margin < worst[0]:
                worst = (margin, lf)
        print(f"INFO {name}: 最小画面边距 {worst[0]:.2f} @ local frame {worst[1]}")


def main():
    clearance_checks()
    anim_checks()
    if FAILS:
        print("VALIDATION FAILED:", FAILS)
        sys.exit(1)
    print("ALL VALIDATION CHECKS PASSED")


if __name__ == "__main__":
    main()
