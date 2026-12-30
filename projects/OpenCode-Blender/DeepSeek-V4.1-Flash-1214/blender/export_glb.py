"""导出实时探索用 GLB（仅 STRUCTURE 集合：基座/三塔/缆索/轿厢/站体/配重）。

用法：
    blender -b --factory-startup -P blender/export_glb.py

输出：public/model/space-elevator.glb
注意：关闭 Draco/Meshopt（审计禁止 .wasm 解码器）；环境/天空/地球由 Web 端提供。
"""

from __future__ import annotations

import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

from build_scene import build_scene  # noqa: E402

PROJECT_ROOT = os.path.dirname(HERE)
OUT_PATH = os.path.join(PROJECT_ROOT, "public", "model", "space-elevator.glb")


def convert_curves_to_mesh():
    curves = [o for o in bpy.data.objects if o.type in ("FONT", "CURVE")]
    for obj in curves:
        for o in bpy.context.view_layer.objects:
            o.select_set(False)
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        try:
            bpy.ops.object.convert(target="MESH")
        except Exception as exc:  # noqa: BLE001
            print("convert failed:", obj.name, exc)
    print("converted curves:", [o.name for o in curves])


def main():
    build_scene("dawn", detailed=False)
    convert_curves_to_mesh()

    # 仅选择 STRUCTURE 集合（含空物体父级）参与导出
    structure = bpy.data.collections["STRUCTURE"]
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    for obj in structure.all_objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = structure.all_objects[0]

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_draco_mesh_compression_enable=False,
        export_materials="EXPORT",
        export_texcoords=False,
        export_normals=True,
        export_cameras=False,
        export_lights=False,
        export_extras=False,
    )
    size_kb = os.path.getsize(OUT_PATH) / 1024
    print(f"[glb] {OUT_PATH} {size_kb:.0f} KB")


if __name__ == "__main__":
    main()
