"""Blender 完整发射动画（Cycles）：基座点火 → 缆索爬升跟踪 → 空间站对接。

四镜头拼接，共 720 帧 @ 60fps（12 秒，1920×1080），高度连续无跳变：
  - base      (帧 1–240)    晨雾：夹臂外旋、四角尾焰、烟雾团、轿厢离台起飞（z 150→520）
  - climb_low (帧 241–390)  晨雾：低空侧向跟拍穿过塔顶（z 520→2300），云团掠过
  - climb_high(帧 391–540)  轨道：高空/太空跟拍（z 2300→8250），地球弧线与云层
  - dock      (帧 541–720)  轨道：空间站接近、穿开放竖井对接口、减速停靠与锁扣闭合（z 8250→9114）
说明：关键帧曲线沿用 24fps 逻辑帧定义，渲染时按 60fps 子帧（subframe）平滑求值。

用法：
    # 预览
    blender -b --factory-startup -P blender/render_launch.py -- \
        --shot base --frames 1,30,70 --res 960x540 --samples 12 --out .runtime/launch_preview
    # 全片（240 帧）
    blender -b --factory-startup -P blender/render_launch.py -- --res 1280x720 --samples 8 --out .runtime/launch
"""

from __future__ import annotations

import argparse
import math
import os
import random
import sys
import time

import bmesh
import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

from build_scene import (  # noqa: E402
    add_obj,
    build_scene,
    cyl_mesh,
    make_principled,
    _to_mesh,
)
from config import SCALE  # noqa: E402
import render_stills as rs  # noqa: E402

PROJECT_ROOT = os.path.dirname(HERE)
RAD = math.pi / 180.0
FPS = 60

SHOTS = [
    ("base", 240, 0, "dawn"),
    ("climb_low", 150, 240, "dawn"),
    ("climb_high", 150, 390, "space"),
    ("dock", 180, 540, "space"),
]
# 关键帧曲线使用的 24fps 逻辑帧总数（60fps 输出时按子帧映射）
OLD_COUNTS = {"base": 96, "climb_low": 60, "climb_high": 60, "dock": 72}
SHOT_INFO = {name: {"count": n, "offset": off, "theme": theme} for name, n, off, theme in SHOTS}
TOTAL_FRAMES = sum(s[1] for s in SHOTS)


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    opts = {
        "shot": "all",
        "frames": None,
        "res": "1280x720",
        "samples": 24,
        "engine": "cycles",
        "detail": "1",
        "denoise": "1",
        "denoise_quality": "HIGH",
        "out": os.path.join(PROJECT_ROOT, ".runtime", "launch"),
    }
    i = 0
    while i < len(argv):
        key = argv[i].lstrip("-")
        if key == "frames":
            opts["frames"] = [int(x) for x in argv[i + 1].split(",") if x.strip()]
            i += 2
        elif key == "samples":
            opts["samples"] = int(argv[i + 1])
            i += 2
        elif key in ("shot", "res", "out", "engine", "detail", "denoise", "denoise-quality"):
            opts[key.replace("-", "_")] = argv[i + 1]
            i += 2
        else:
            i += 1
    return opts


# ----------------------------------------------------------------------------
# 通用特效构件
# ----------------------------------------------------------------------------

def make_puff_mesh(name, seed, subdivisions=3):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdivisions, radius=1.0)
    ph1 = seed * 0.7
    ph2 = seed * 1.3
    for v in bm.verts:
        p = v.co
        n = 1.0 + 0.20 * math.sin(p.x * 3.1 + ph1) * math.sin(p.y * 2.7 + ph2) \
            + 0.12 * math.sin(p.z * 4.3 + ph1 * 0.5) + 0.08 * math.sin((p.x + p.y) * 5.2 + ph2)
        v.co = Vector((p.x * n, p.y * n, p.z * n * 0.86))
    me = _to_mesh(name, bm)
    for p in me.polygons:
        p.use_smooth = True
    return me


def make_flames_and_lights(climber, ignition=None, fade_out=None):
    """创建四角尾焰与喷嘴点光。ignition=(start,end) 渐亮；fade_out=(start,end) 渐灭。"""
    flame_outer = make_principled("M_FlameOuter", (1.0, 0.52, 0.16), 0.0, 0.5,
                                  emission=(1.0, 0.42, 0.10), emission_strength=8.0)
    flame_inner = make_principled("M_FlameInner", (1.0, 0.88, 0.60), 0.0, 0.5,
                                  emission=(1.0, 0.82, 0.48), emission_strength=26.0)
    outer_mesh = cyl_mesh("FlameOuter", 5.6, 92.0, segments=20, radius2=1.2)
    inner_mesh = cyl_mesh("FlameInner", 3.1, 74.0, segments=16, radius2=0.6)
    rng = random.Random(2026)
    flames = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            px, py = sx * 26.0, sy * 18.0
            pz = -24.0 - 44.0
            fo = add_obj(f"FlameOuter_{sx}_{sy}", outer_mesh, loc=(px, py, pz), mat=flame_outer, parent=climber)
            fi = add_obj(f"FlameInner_{sx}_{sy}", inner_mesh, loc=(px, py, pz + 6.0), mat=flame_inner, parent=climber)
            flames.append((fo, fi))
            ld = bpy.data.lights.new(f"NozzleLight_{sx}_{sy}", "POINT")
            ld.color = (1.0, 0.60, 0.28)
            ld.shadow_soft_size = 16.0
            ld.energy = 0.0
            lo = bpy.data.objects.new(f"NozzleLight_{sx}_{sy}", ld)
            lo.location = (px, py, -52.0)
            bpy.data.collections["ENV"].objects.link(lo)
            lo.parent = climber
            if ignition is not None:
                for fr, en in ((1, 0.0), (ignition[0], 0.0), (ignition[1], 22000.0), (200, 25000.0)):
                    ld.energy = en
                    ld.keyframe_insert("energy", frame=fr)
            else:
                ld.energy = 23000.0
                ld.keyframe_insert("energy", frame=1)

    # 发射区暖色补光
    glow_data = bpy.data.lights.new("LaunchGlow", "POINT")
    glow_data.color = (1.0, 0.58, 0.28)
    glow_data.shadow_soft_size = 36.0
    glow_data.energy = 0.0
    glow = bpy.data.objects.new("LaunchGlow", glow_data)
    glow.location = (0, 0, 72)
    bpy.data.collections["ENV"].objects.link(glow)
    if ignition is not None:
        for fr, en in ((1, 0.0), (ignition[0], 0.0), (ignition[1] + 2, 65000.0), (100, 80000.0), (240, 60000.0)):
            glow_data.energy = en
            glow_data.keyframe_insert("energy", frame=fr)
    else:
        glow_data.energy = 55000.0
        glow_data.keyframe_insert("energy", frame=1)

    for fo, fi in flames:
        for obj in (fo, fi):
            if ignition is not None:
                obj.scale = (0.01, 0.01, 0.01)
                obj.keyframe_insert("scale", frame=1)
                obj.keyframe_insert("scale", frame=ignition[0] - 1)
                obj.scale = (1.0, 1.0, 1.0)
                obj.keyframe_insert("scale", frame=ignition[1])
            else:
                obj.scale = (1.0, 1.0, 1.0)
                obj.keyframe_insert("scale", frame=1)
            fr = 21 if ignition is not None else 5
            while fr <= (fade_out[0] if fade_out else 260):
                s_xy = 0.88 + rng.random() * 0.24
                s_z = 0.82 + rng.random() * 0.38
                obj.scale = (s_xy, s_xy, s_z)
                obj.keyframe_insert("scale", frame=fr)
                fr += 4
            if fade_out is not None:
                obj.scale = (0.01, 0.01, 0.01)
                obj.keyframe_insert("scale", frame=fade_out[1])
    return flames


def make_steam(count=72, seed=77):
    steam_mat = make_principled("M_Steam", (0.74, 0.72, 0.68), 0.0, 1.0)
    bsdf = steam_mat.node_tree.nodes.get("Principled BSDF")
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.15
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (0.55, 0.42, 0.30, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 0.06
    meshes = [make_puff_mesh(f"PuffMesh_{i}", 100 + i, subdivisions=2) for i in range(4)]
    rng = random.Random(seed)
    for i in range(count):
        ang = rng.random() * math.tau
        r0 = 22 + rng.random() * 135
        z0 = 8 + rng.random() * 42
        trigger = int(8 + min(20, r0 * 0.14) + rng.random() * 7)
        r1 = r0 + 16 + rng.random() * 62
        z1 = z0 + 38 + rng.random() * 135
        fs = 18 + rng.random() * 34
        obj = add_obj(f"Steam_{i:02d}", meshes[i % 4],
                      loc=(r0 * math.cos(ang), r0 * math.sin(ang), z0),
                      rot=(rng.random() * 3, rng.random() * 3, rng.random() * 3),
                      mat=steam_mat, coll="ENV")
        obj.scale = (0.001, 0.001, 0.001)
        obj.keyframe_insert("scale", frame=1)
        obj.keyframe_insert("scale", frame=trigger)
        obj.scale = (fs, fs, fs * (0.68 + rng.random() * 0.28))
        obj.keyframe_insert("scale", frame=96)
        obj.keyframe_insert("location", frame=trigger)
        obj.location = (r1 * math.cos(ang + 0.15), r1 * math.sin(ang + 0.15), z1)
        obj.keyframe_insert("location", frame=96)


def make_cloud_layer(count=30, seed=31, zmin=520, zmax=3820, rad_min=420, rad_max=1100):
    """高空云团：供爬升跟踪镜头产生速度感与高度感。"""
    cloud_mat = make_principled("M_Cloud", (0.80, 0.81, 0.83), 0.0, 1.0)
    bsdf = cloud_mat.node_tree.nodes.get("Principled BSDF")
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.1
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (0.55, 0.58, 0.64, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 0.15
    meshes = [make_puff_mesh(f"CloudMesh_{i}", 200 + i, subdivisions=2) for i in range(4)]
    rng = random.Random(seed)
    for i in range(count):
        ang = rng.random() * math.tau
        rad = rad_min + rng.random() * (rad_max - rad_min)
        z = zmin + rng.random() * (zmax - zmin)
        s = 55 + rng.random() * 110
        add_obj(f"Cloud_{i:02d}", meshes[i % 4], loc=(rad * math.cos(ang), rad * math.sin(ang), z),
                rot=(rng.random() * 3, rng.random() * 3, rng.random() * 3),
                mat=cloud_mat, coll="ENV", scale=(s, s, s * (0.45 + rng.random() * 0.25)))


def setup_camera_track(scene, cam, keys, lens):
    """keys: [(frame, cam_pos, target), ...]，插入位置关键帧并用 TRACK_TO 约束跟踪目标。"""
    cam.data.lens = lens
    target = bpy.data.objects.new("CamTarget", None)
    bpy.data.collections["CAMERA"].objects.link(target)
    for c in list(cam.constraints):
        cam.constraints.remove(c)
    con = cam.constraints.new("TRACK_TO")
    con.target = target
    con.track_axis = "TRACK_NEGATIVE_Z"
    con.up_axis = "UP_Y"
    for fr, pos, tgt in keys:
        cam.location = pos
        cam.keyframe_insert("location", frame=fr)
        target.location = tgt
        target.keyframe_insert("location", frame=fr)
    scene.frame_set(1)


def set_all_arms_open(angle=0.95):
    for obj in bpy.data.objects:
        if obj.name.startswith("LaunchArmPivot_"):
            base = obj.get("base_rot_z", obj.rotation_euler.z)
            obj.rotation_euler.z = base + angle


# ----------------------------------------------------------------------------
# 镜头 1：基座点火发射
# ----------------------------------------------------------------------------

def build_base_shot(scene, opts):
    cam = scene.camera
    climber = bpy.data.objects["Climber_Main"]
    base_z = climber.location.z
    make_flames_and_lights(climber, ignition=(13, 17))
    make_steam(72)
    for obj in bpy.data.objects:
        if obj.name.startswith("LaunchArmPivot_"):
            base = obj.get("base_rot_z", obj.rotation_euler.z)
            obj.rotation_euler.z = base
            obj.keyframe_insert("rotation_euler", frame=1)
            obj.keyframe_insert("rotation_euler", frame=15)
            obj.rotation_euler.z = base + 0.95
            obj.keyframe_insert("rotation_euler", frame=40)
    climber.keyframe_insert("location", frame=1)
    climber.keyframe_insert("location", frame=24)
    for fr in range(28, 97, 4):
        t = (fr - 24) / 72.0
        climber.location.z = base_z + 370.0 * (t ** 1.7)
        climber.keyframe_insert("location", frame=fr)
    keys = [
        (1, (370 * math.cos(30 * RAD), 370 * math.sin(30 * RAD), 228), (0, 0, 140)),
        (48, (405 * math.cos(29 * RAD), 405 * math.sin(29 * RAD), 262), (0, 0, 210)),
        (96, (440 * math.cos(28 * RAD), 440 * math.sin(28 * RAD), 330), (0, 0, 435)),
    ]
    setup_camera_track(scene, cam, keys, 40.0)
    return 96


# ----------------------------------------------------------------------------
# 镜头 2：低空/高空缆索爬升跟踪（两段，高度连续）
# ----------------------------------------------------------------------------

def _build_track_shot(scene, cam, z0, z1, count, az0, az1, r0, r1, dz, lens, cloud=False):
    climber = bpy.data.objects["Climber_Main"]
    set_all_arms_open(0.95)
    make_flames_and_lights(climber)
    if cloud:
        make_cloud_layer(24, seed=31, zmin=z0 + 180, zmax=min(z0 + 1700, z1), rad_min=420, rad_max=1150)
    keys = []
    for f in range(1, count + 1, 2):
        t = (f - 1) / float(count - 1)
        z = z0 + (z1 - z0) * (t ** 0.95)
        climber.location.z = z
        climber.keyframe_insert("location", frame=f)
        az = (az0 + (az1 - az0) * t) * RAD
        r = r0 + (r1 - r0) * math.sin(math.pi * t)
        keys.append((f, (r * math.cos(az), r * math.sin(az), z + dz + 10 * math.sin(math.pi * 2 * t)),
                     (0, 0, z + 2)))
    setup_camera_track(scene, cam, keys, lens)
    return count


def build_climb_low_shot(scene, opts):
    return _build_track_shot(scene, scene.camera, 520.0, 2300.0, 60, 64.0, 94.0, 200.0, 230.0, 34.0, 40.0, cloud=True)


def build_climb_high_shot(scene, opts):
    return _build_track_shot(scene, scene.camera, 2300.0, 8250.0, 60, 66.0, 118.0, 170.0, 240.0, 28.0, 38.0, cloud=True)


# ----------------------------------------------------------------------------
# 镜头 4：轨道站接近、穿井与对接锁扣
# ----------------------------------------------------------------------------

def build_dock_shot(scene, opts):
    cam = scene.camera
    climber = bpy.data.objects["Climber_Main"]
    set_all_arms_open(0.95)
    make_flames_and_lights(climber, fade_out=(54, 66))
    Z = SCALE["station_z"]
    dock_z = Z + 114.0
    start_z = 8250.0
    keys = []
    for f in range(1, 73, 2):
        t = (f - 1) / 71.0
        z = start_z + (dock_z - start_z) * (1.0 - (1.0 - t) ** 2.0)
        climber.location.z = z
        climber.keyframe_insert("location", frame=f)

    # 对接口锁扣：轿厢停靠后 4 组锁扣径向内合
    clamp_mat = make_principled("M_DockClamp", (0.86, 0.32, 0.06), 0.45, 0.4)
    glow_mat = make_principled("M_DockClampGlow", (0.4, 0.85, 1.0), 0.0, 0.3,
                               emission=(0.4, 0.85, 1.0), emission_strength=16.0)
    for i in range(4):
        ang = (45.0 + i * 90.0) * RAD
        ca, sa = math.cos(ang), math.sin(ang)
        obj = add_obj(f"DockClamp_{i}", cyl_mesh(f"DockClampMesh_{i}", 1.0, 1.0, segments=4),
                      loc=(82 * ca, 82 * sa, Z + 68), rot=(0, 0, ang), mat=clamp_mat, coll="ENV")
        # 用简单方块几何：重新创建为细长锁臂
        bpy.data.objects.remove(obj, do_unlink=True)
        from build_scene import box_mesh
        arm = add_obj(f"DockClamp_{i}", box_mesh(f"DockClampArm_{i}", 13.0, 5.0, 5.0),
                      loc=(84 * ca, 84 * sa, Z + 68), rot=(0, 0, ang), mat=clamp_mat, coll="ENV")
        tip = add_obj(f"DockClampTip_{i}", box_mesh(f"DockClampTipMesh_{i}", 5.0, 2.2, 1.6),
                      loc=(84 * ca, 84 * sa, Z + 71), rot=(0, 0, ang), mat=glow_mat, coll="ENV")
        for o in (arm, tip):
            o.location = (84 * ca, 84 * sa, o.location.z)
            o.keyframe_insert("location", frame=1)
            o.keyframe_insert("location", frame=54)
            o.location = (60 * ca, 60 * sa, o.location.z)
            o.keyframe_insert("location", frame=66)
            o.keyframe_insert("location", frame=72)

    cam_keys = [
        (1, (0, 820, Z - 580), (0, 0, Z - 690)),
        (24, (60, 860, Z - 120), (0, 0, Z - 300)),
        (48, (40, 850, Z + 330), (0, 0, Z - 70)),
        (72, (0, 560, Z + 410), (0, 0, Z + 75)),
    ]
    setup_camera_track(scene, cam, cam_keys, 34.0)
    return 72



def merge_static_structure():
    """将无需动画的静态结构按材质合并为少量网格，显著降低逐帧场景同步开销。"""
    coll = bpy.data.collections["STRUCTURE"]
    climber = bpy.data.objects.get("Climber_Main")
    keep = set()
    if climber:
        keep.add(climber)
        for c in climber.children_recursive:
            keep.add(c)
    for o in list(coll.all_objects):
        if o.name.startswith("LaunchArmPivot_"):
            keep.add(o)
            for c in o.children_recursive:
                keep.add(c)
    # 先把轿厢子树（随 Climber_Main 整体移动）按材质合并到父级空物体下，保留尾焰/灯光
    if climber:
        cli_groups = {}
        for o in list(climber.children_recursive):
            if o.type not in ("MESH", "CURVE", "FONT"):
                continue
            if o.name.startswith("Flame"):
                continue
            mat_name = o.data.materials[0].name if getattr(o.data, "materials", None) else "M_None"
            cli_groups.setdefault(mat_name, []).append(o)
        dg0 = bpy.context.evaluated_depsgraph_get()
        inv_cli = climber.matrix_world.inverted()
        for mat_name, objs in cli_groups.items():
            if len(objs) < 2:
                continue
            verts, faces = [], []
            mat = objs[0].data.materials[0] if getattr(objs[0].data, "materials", None) else None
            for o in objs:
                ev = o.evaluated_get(dg0)
                try:
                    me = ev.to_mesh()
                except Exception:
                    continue
                mw = inv_cli @ o.matrix_world
                off = len(verts)
                for v in me.vertices:
                    w = mw @ v.co
                    verts.append((w.x, w.y, w.z))
                for poly in me.polygons:
                    faces.append(tuple(off + i for i in poly.vertices))
                ev.to_mesh_clear()
            if not faces:
                continue
            new_me = bpy.data.meshes.new(f"ClimberMerged_{mat_name}")
            new_me.from_pydata(verts, [], faces)
            new_me.update()
            if mat:
                new_me.materials.append(mat)
            new_obj = bpy.data.objects.new(f"ClimberMerged_{mat_name}", new_me)
            coll.objects.link(new_obj)
            new_obj.parent = climber
            for o in objs:
                bpy.data.objects.remove(o, do_unlink=True)
        print(f"[merge] merged climber parts into {len(cli_groups)} material groups", flush=True)

    groups = {}
    for o in list(coll.all_objects):
        if o in keep or o.type != "MESH":
            continue
        if climber and o.parent == climber:
            continue
        mat_name = o.data.materials[0].name if o.data.materials else "M_None"
        groups.setdefault(mat_name, []).append(o)

    dg = bpy.context.evaluated_depsgraph_get()
    merged_count = 0
    for mat_name, objs in groups.items():
        if len(objs) < 2:
            continue
        verts, faces = [], []
        mat = objs[0].data.materials[0] if objs[0].data.materials else None
        for o in objs:
            ev = o.evaluated_get(dg)
            try:
                me = ev.to_mesh()
            except Exception:
                continue
            mw = o.matrix_world
            off = len(verts)
            for v in me.vertices:
                w = mw @ v.co
                verts.append((w.x, w.y, w.z))
            for poly in me.polygons:
                faces.append(tuple(off + i for i in poly.vertices))
            ev.to_mesh_clear()
        if not faces:
            continue
        name = f"Merged_{mat_name}"
        new_me = bpy.data.meshes.new(name)
        new_me.from_pydata(verts, [], faces)
        new_me.update()
        if mat:
            new_me.materials.append(mat)
        new_obj = bpy.data.objects.new(name, new_me)
        coll.objects.link(new_obj)
        for o in objs:
            bpy.data.objects.remove(o, do_unlink=True)
        merged_count += len(objs)
    print(f"[merge] merged {merged_count} static objects into {len(groups)} material groups", flush=True)

SHOT_BUILDERS = {
    "base": build_base_shot,
    "climb_low": build_climb_low_shot,
    "climb_high": build_climb_high_shot,
    "dock": build_dock_shot,
}


def main():
    opts = parse_args()
    if opts["shot"] == "all":
        selected = ["base", "climb_low", "climb_high", "dock"]
    else:
        selected = [s.strip() for s in opts["shot"].split(",") if s.strip()]
    if opts["frames"] and len(selected) != 1:
        raise SystemExit("--frames 仅可与单个 --shot 配合使用")

    os.makedirs(opts["out"], exist_ok=True)
    t_all = time.time()
    for shot in selected:
        info = SHOT_INFO[shot]
        scene, theme, cam = build_scene(info["theme"], detailed=(opts.get("detail", "1") == "1"))
        rs.setup_render(scene, theme, {
            "res": opts["res"], "samples": opts["samples"], "engine": opts["engine"],
            "denoise": opts.get("denoise", "1") != "0",
            "denoise_quality": opts.get("denoise_quality", "HIGH").upper(),
            "denoise_prefilter": "FAST" if opts.get("denoise_quality", "HIGH").upper() != "HIGH" else "ACCURATE",
        })
        scene.render.fps = FPS
        old_count = SHOT_BUILDERS[shot](scene, opts)
        merge_static_structure()
        count = info["count"]
        scene.frame_start = 1
        scene.frame_end = old_count
        if opts["frames"]:
            local_frames = opts["frames"]
        else:
            local_frames = list(range(1, count + 1))
        for idx, lf in enumerate(local_frames):
            gf = info["offset"] + lf
            out_path = os.path.join(opts["out"], f"frame_{gf:04d}.png")
            # 60fps 输出帧映射到 24fps 逻辑帧的分数帧并设置子帧
            old_f = 1.0 + (lf - 1) * (old_count - 1) / float(max(1, count - 1))
            fi = int(old_f)
            sub = old_f - fi
            scene.frame_set(fi, subframe=sub)
            scene.render.filepath = out_path
            t0 = time.time()
            bpy.ops.render.render(write_still=True)
            print(f"[launch:{shot}] global {gf} (local {lf}, old_f={old_f:.2f}) -> {out_path} ({time.time() - t0:.1f}s) [{idx + 1}/{len(local_frames)}]", flush=True)
    print(f"[launch] done in {time.time() - t_all:.1f}s")


if __name__ == "__main__":
    main()
