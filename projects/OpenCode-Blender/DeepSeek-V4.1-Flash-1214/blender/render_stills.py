"""离线渲染静帧（Cycles）。

用法：
    blender -b --factory-startup -P blender/render_stills.py -- \
        [--views overview,base] [--themes dawn] [--res 1920x1080] [--samples 64] \
        [--out .runtime/renders] [--engine cycles|eevee]
"""

from __future__ import annotations

import os
import sys
import time

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

from config import STILLS, THEMES, VIEWS  # noqa: E402
from build_scene import build_scene, ensure_camera, set_camera  # noqa: E402

PROJECT_ROOT = os.path.dirname(HERE)


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    opts = {
        "views": None,
        "themes": None,
        "res": "1920x1080",
        "samples": 64,
        "out": os.path.join(PROJECT_ROOT, ".runtime", "renders"),
        "engine": "cycles",
    }
    i = 0
    while i < len(argv):
        key = argv[i].lstrip("-")
        if key in ("views", "themes"):
            opts[key] = [s.strip() for s in argv[i + 1].split(",") if s.strip()]
            i += 2
        elif key in ("res", "out", "engine"):
            opts[key] = argv[i + 1]
            i += 2
        elif key == "samples":
            opts[key] = int(argv[i + 1])
            i += 2
        else:
            i += 1
    return opts


def setup_render(scene, theme, opts):
    width, height = (int(v) for v in opts["res"].lower().split("x"))
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = False
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.color_depth = "8"

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = theme["exposure"]

    if opts["engine"] == "eevee":
        scene.render.engine = "BLENDER_EEVEE"
        try:
            scene.eevee.taa_render_samples = int(opts.get("samples", 16))
        except Exception:
            pass
        try:
            scene.eevee.use_raytracing = True
        except Exception:
            pass
        return
    scene.render.engine = "CYCLES"
    scene.cycles.samples = opts["samples"]
    scene.cycles.use_denoising = bool(opts.get("denoise", True))
    try:
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
        scene.cycles.denoising_quality = opts.get("denoise_quality", "HIGH")
        scene.cycles.denoising_prefilter = opts.get("denoise_prefilter", "ACCURATE")
    except Exception:
        pass
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2
    scene.cycles.transmission_bounces = 1
    scene.cycles.volume_bounces = 0
    scene.cycles.transparent_max_bounces = 4
    scene.render.use_persistent_data = True
    if opts.get("adaptive", True):
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.08
        scene.cycles.adaptive_min_samples = 2
    # Metal GPU
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "METAL"
        prefs.refresh_devices()
        gpu_found = False
        for d in prefs.devices:
            d.use = d.type == "METAL"
            if d.use:
                gpu_found = True
        scene.cycles.device = "GPU" if gpu_found else "CPU"
    except Exception as exc:  # noqa: BLE001
        print("device setup fallback to CPU:", exc)
        scene.cycles.device = "CPU"


def set_climber_studio(active):
    """轿厢特写机位：隐藏周边结构、将主角轿厢升至高空，获得类似设定图的干净棚拍效果。"""
    climber = bpy.data.objects.get("Climber_Main")
    if climber is None:
        return
    structure = bpy.data.collections["STRUCTURE"]
    if active:
        keep = {climber}
        for child in climber.children_recursive:
            keep.add(child)
            for sub in child.children_recursive:
                keep.add(sub)
        climber["studio_base_z"] = climber.location.z
        climber.location.z = 620.0
        for obj in list(structure.all_objects):
            obj.hide_render = obj not in keep
    else:
        if "studio_base_z" in climber:
            climber.location.z = climber["studio_base_z"]
        for obj in list(structure.all_objects):
            obj.hide_render = False


def main():
    opts = parse_args()
    os.makedirs(opts["out"], exist_ok=True)

    stills = STILLS
    if opts["views"]:
        stills = [s for s in stills if s[0] in opts["views"]]
    if opts["themes"]:
        stills = [s for s in stills if s[1] in opts["themes"]]
    if not stills:
        print("no matching stills")
        return

    current_theme = None
    scene = cam = None
    for view, theme_name in stills:
        if theme_name != current_theme:
            scene, theme, cam = build_scene(theme_name)
            setup_render(scene, theme, opts)
            current_theme = theme_name
        else:
            theme = THEMES[theme_name]
        view_name = view if view in VIEWS else "overview"
        # 静态巡检视角：景深检查时收起三向夹臂，避免遮挡轿厢主体
        for obj in bpy.data.objects:
            if obj.name.startswith("LaunchArmPivot_"):
                base = obj.get("base_rot_z", obj.rotation_euler.z)
                obj.rotation_euler.z = base + (0.95 if view == "climber" else 0.0)
        set_climber_studio(view == "climber")
        set_camera(cam, view_name, VIEWS)
        out_path = os.path.join(opts["out"], f"{theme_name}-{view}.png")
        scene.render.filepath = out_path
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        print(f"[render] {theme_name}/{view} -> {out_path} ({time.time() - t0:.1f}s)")


if __name__ == "__main__":
    main()
