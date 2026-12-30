"""程序化构建《流浪地球2》太空电梯场景（Blender 5.3 / Z 轴向上）。

用法（被 render_stills.py / render_launch.py / export_glb.py 调用，也可单独执行保存 .blend）：
    blender -b --factory-startup -P blender/build_scene.py
"""

from __future__ import annotations

import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

from config import SCALE, THEMES  # noqa: E402

RAD = math.pi / 180.0


# ----------------------------------------------------------------------------
# 场景与集合
# ----------------------------------------------------------------------------

def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    for name in ("STRUCTURE", "ENV", "CAMERA"):
        coll = bpy.data.collections.new(name)
        scene.collection.children.link(coll)
    return scene


def get_collection(name):
    return bpy.data.collections[name]


def link(obj, coll_name):
    get_collection(coll_name).objects.link(obj)
    return obj


# ----------------------------------------------------------------------------
# 材质
# ----------------------------------------------------------------------------

def make_principled(name, color, metallic=0.0, roughness=0.5, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None:
        key = "Emission Color" if "Emission Color" in bsdf.inputs else "Emission"
        bsdf.inputs[key].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_panel_detail(mat, base_color, roughness, kind="metal", metallic=0.0):
    """程序化 PBR 表面细节（Cycles）：AO 缝隙积尘 + 面板接缝 + 竖向污渍 + 边缘磨损 + 微观凹凸。"""
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")
    tc = nodes.new("ShaderNodeTexCoord")
    obj = tc.outputs["Object"]

    def mix_rgb(blend, fac, c1, c2):
        n = nodes.new("ShaderNodeMixRGB")
        n.blend_type = blend
        n.inputs["Fac"].default_value = fac
        if isinstance(c1, tuple):
            n.inputs["Color1"].default_value = (*c1[:3], 1.0)
        else:
            links.new(c1, n.inputs["Color1"])
        if isinstance(c2, tuple):
            n.inputs["Color2"].default_value = (*c2[:3], 1.0)
        else:
            links.new(c2, n.inputs["Color2"])
        return n.outputs["Color"]

    # ---- 1) 大尺度色差/污渍 ----
    n1 = nodes.new("ShaderNodeTexNoise")
    n1.inputs["Scale"].default_value = 0.16
    n1.inputs["Detail"].default_value = 9.0
    n1.inputs["Roughness"].default_value = 0.64
    n1.inputs["Distortion"].default_value = 0.35
    links.new(obj, n1.inputs["Vector"])
    ramp1 = nodes.new("ShaderNodeValToRGB")
    ramp1.color_ramp.elements[0].position = 0.30
    ramp1.color_ramp.elements[0].color = (*[c * 0.82 for c in base_color], 1.0)
    ramp1.color_ramp.elements[1].position = 0.72
    ramp1.color_ramp.elements[1].color = (*[min(1.0, c * 1.04) for c in base_color], 1.0)
    links.new(n1.outputs["Fac"], ramp1.inputs["Fac"])
    color = ramp1.outputs["Color"]

    # ---- 2) 竖向污渍流痕（仅浅色覆板更明显）----
    map_s = nodes.new("ShaderNodeMapping")
    map_s.inputs["Scale"].default_value = (0.85, 0.85, 0.065)
    links.new(obj, map_s.inputs["Vector"])
    n_streak = nodes.new("ShaderNodeTexNoise")
    n_streak.inputs["Scale"].default_value = 1.5
    n_streak.inputs["Detail"].default_value = 6.0
    n_streak.inputs["Roughness"].default_value = 0.58
    links.new(map_s.outputs["Vector"], n_streak.inputs["Vector"])
    streak_ramp = nodes.new("ShaderNodeValToRGB")
    streak_ramp.color_ramp.elements[0].position = 0.48
    streak_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    streak_ramp.color_ramp.elements[1].position = 0.72
    streak_ramp.color_ramp.elements[1].color = (0.34 if kind == "clad" else 0.16, 0, 0, 1)
    links.new(n_streak.outputs["Fac"], streak_ramp.inputs["Fac"])
    streak_mul = nodes.new("ShaderNodeMath")
    streak_mul.operation = "MULTIPLY"
    streak_mul.inputs[1].default_value = 0.55 if kind == "clad" else 0.35
    links.new(streak_ramp.outputs["Color"], streak_mul.inputs[0])
    streak_color = (*[max(0.0, c * 0.52) for c in base_color], 1.0)
    color = mix_rgb("MIX", 0.0, color, streak_color)
    links.new(streak_mul.outputs["Value"], color.node.inputs["Fac"])

    # ---- 3) 三向直纹面板接缝（X/Y/Z 三组锯齿波，形成规整矩形装甲板缝）----
    seam_nodes = []
    for axis in ("X", "Y", "Z"):
        w = nodes.new("ShaderNodeTexWave")
        w.wave_type = "BANDS"
        try:
            w.bands_direction = axis
            w.wave_profile = "SAW"
        except Exception:
            pass
        w.inputs["Scale"].default_value = 0.011 if kind == "clad" else 0.019
        w.inputs["Distortion"].default_value = 0.0
        w.inputs["Detail"].default_value = 0.0
        links.new(obj, w.inputs["Vector"])
        r = nodes.new("ShaderNodeValToRGB")
        r.color_ramp.elements[0].position = 0.93
        r.color_ramp.elements[0].color = (0, 0, 0, 1)
        r.color_ramp.elements[1].position = 0.995
        r.color_ramp.elements[1].color = (1, 1, 1, 1)
        links.new(w.outputs["Fac"], r.inputs["Fac"])
        seam_nodes.append(r)
    seam_max1 = nodes.new("ShaderNodeMath")
    seam_max1.operation = "MAXIMUM"
    links.new(seam_nodes[0].outputs["Color"], seam_max1.inputs[0])
    links.new(seam_nodes[1].outputs["Color"], seam_max1.inputs[1])
    seam_max2 = nodes.new("ShaderNodeMath")
    seam_max2.operation = "MAXIMUM"
    links.new(seam_max1.outputs["Value"], seam_max2.inputs[0])
    links.new(seam_nodes[2].outputs["Color"], seam_max2.inputs[1])
    seam_ramp = nodes.new("ShaderNodeValToRGB")
    seam_ramp.color_ramp.elements[0].position = 0.0
    seam_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    seam_ramp.color_ramp.elements[1].position = 1.0
    seam_ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    links.new(seam_max2.outputs["Value"], seam_ramp.inputs["Fac"])
    seam_fac = nodes.new("ShaderNodeMath")
    seam_fac.operation = "MULTIPLY"
    seam_fac.inputs[1].default_value = 0.36
    links.new(seam_max2.outputs["Value"], seam_fac.inputs[0])
    seam_dark = (*[max(0.0, c * 0.45) for c in base_color], 1.0)
    color = mix_rgb("MIX", 0.0, color, seam_dark)
    links.new(seam_fac.outputs["Value"], color.node.inputs["Fac"])

    # ---- 4) 边缘磨损（Pointiness 凸边露底/掉漆）----
    geo = nodes.new("ShaderNodeNewGeometry")
    edge_ramp = nodes.new("ShaderNodeValToRGB")
    edge_ramp.color_ramp.elements[0].position = 0.53
    edge_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    edge_ramp.color_ramp.elements[1].position = 0.63
    edge_ramp.color_ramp.elements[1].color = (0.42, 0, 0, 1)
    links.new(geo.outputs["Pointiness"], edge_ramp.inputs["Fac"])
    if kind == "clad":
        worn = (0.36, 0.37, 0.39, 1.0)
    else:
        worn = (min(1.0, base_color[0] * 2.4 + 0.08), min(1.0, base_color[1] * 2.4 + 0.08),
                min(1.0, base_color[2] * 2.4 + 0.09), 1.0)
    color = mix_rgb("MIX", 0.0, color, worn)
    links.new(edge_ramp.outputs["Color"], color.node.inputs["Fac"])

    # ---- 5) 接缝/凹槽积尘（以接缝掩码廉价替代 AO 光线，避免 Cycles AO 节点高开销）----
    dirt_color = (0.055, 0.048, 0.040, 1.0)
    dirt_fac = nodes.new("ShaderNodeMath")
    dirt_fac.operation = "MULTIPLY"
    dirt_fac.inputs[1].default_value = 0.42
    links.new(seam_ramp.outputs["Color"], dirt_fac.inputs[0])
    color = mix_rgb("MIX", 0.0, color, dirt_color)
    links.new(dirt_fac.outputs["Value"], color.node.inputs["Fac"])
    links.new(color, bsdf.inputs["Base Color"])

    # ---- 6) 粗糙度变化（噪声 + 接缝更粗糙）----
    mr = nodes.new("ShaderNodeMapRange")
    mr.inputs["To Min"].default_value = max(0.05, roughness - 0.10)
    mr.inputs["To Max"].default_value = min(1.0, roughness + 0.16)
    links.new(n1.outputs["Fac"], mr.inputs["Value"])
    rough_add = nodes.new("ShaderNodeMath")
    rough_add.operation = "ADD"
    rough_add.use_clamp = True
    links.new(mr.outputs["Result"], rough_add.inputs[0])
    rough_seam = nodes.new("ShaderNodeMath")
    rough_seam.operation = "MULTIPLY"
    rough_seam.inputs[1].default_value = 0.22
    links.new(seam_ramp.outputs["Color"], rough_seam.inputs[0])
    links.new(rough_seam.outputs["Value"], rough_add.inputs[1])
    links.new(rough_add.outputs["Value"], bsdf.inputs["Roughness"])

    # ---- 7) 凹凸链：微粒噪声 → Voronoi 接缝凹陷 → 横向条带（覆板）----
    n2 = nodes.new("ShaderNodeTexNoise")
    n2.inputs["Scale"].default_value = 1.8
    n2.inputs["Detail"].default_value = 7.0
    n2.inputs["Roughness"].default_value = 0.62
    links.new(obj, n2.inputs["Vector"])
    b1 = nodes.new("ShaderNodeBump")
    b1.inputs["Strength"].default_value = 0.14 if kind == "clad" else 0.20
    b1.inputs["Distance"].default_value = 0.35
    links.new(n2.outputs["Fac"], b1.inputs["Height"])
    normal_out = b1.outputs["Normal"]

    b_seam = nodes.new("ShaderNodeBump")
    b_seam.inputs["Strength"].default_value = 0.22
    b_seam.inputs["Distance"].default_value = 0.35
    b_seam.invert = True
    links.new(seam_ramp.outputs["Color"], b_seam.inputs["Height"])
    links.new(normal_out, b_seam.inputs["Normal"])
    normal_out = b_seam.outputs["Normal"]

    if kind == "clad":
        wave = nodes.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"
        try:
            wave.bands_direction = "Z"
        except Exception:
            pass
        wave.inputs["Scale"].default_value = 0.032
        wave.inputs["Distortion"].default_value = 0.0
        wave.inputs["Detail"].default_value = 0.0
        links.new(obj, wave.inputs["Vector"])
        b2 = nodes.new("ShaderNodeBump")
        b2.inputs["Strength"].default_value = 0.26
        b2.inputs["Distance"].default_value = 0.55
        links.new(wave.outputs["Fac"], b2.inputs["Height"])
        links.new(normal_out, b2.inputs["Normal"])
        normal_out = b2.outputs["Normal"]

    links.new(normal_out, bsdf.inputs["Normal"])


def make_materials(theme, detailed=True):
    glow = theme["glow"]
    pal = {}

    specs = {
        "clad": ("M_Cladding", (0.80, 0.815, 0.81), 0.14, 0.44),
        "clad_warm": ("M_CladdingGrey", (0.58, 0.60, 0.62), 0.26, 0.48),
        "dark": ("M_DarkMetal", (0.030, 0.036, 0.046), 0.72, 0.40),
        "steel": ("M_Steel", (0.27, 0.29, 0.32), 0.86, 0.30),
        "deck": ("M_Deck", (0.070, 0.080, 0.090), 0.50, 0.56),
        "accent": ("M_Accent", (0.74, 0.24, 0.05), 0.30, 0.44),
        "rust": ("M_Pontoon", (0.36, 0.24, 0.12), 0.30, 0.58),
        "cable": ("M_Cable", (0.075, 0.085, 0.10), 0.70, 0.42),
        "solar": ("M_Solar", (0.014, 0.045, 0.16), 0.04, 0.58),
        "brass": ("M_Brass", (0.55, 0.40, 0.14), 0.88, 0.30),
    }
    for key, (name, color, metal, rough) in specs.items():
        mat = make_principled(name, color, metal, rough)
        if key == "solar":
            bsdf = mat.node_tree.nodes.get("Principled BSDF")
            if "Specular IOR Level" in bsdf.inputs:
                bsdf.inputs["Specular IOR Level"].default_value = 0.12
        if detailed and key in ("clad", "clad_warm", "dark", "steel", "deck", "accent", "rust", "cable", "brass"):
            add_panel_detail(mat, color, rough, kind="clad" if key in ("clad", "clad_warm") else "metal", metallic=metal)
        pal[key] = mat

    pal["glow_warm"] = make_principled(
        "M_GlowWarm", (0.9, 0.62, 0.30), 0.0, 0.4, emission=(1.0, 0.62, 0.26), emission_strength=glow * 0.75
    )
    pal["glow_cool"] = make_principled(
        "M_GlowCool", (0.35, 0.68, 0.95), 0.0, 0.4, emission=(0.35, 0.72, 1.0), emission_strength=glow
    )
    pal["port_blue"] = make_principled(
        "M_PortBlue", (0.10, 0.36, 0.95), 0.1, 0.25, emission=(0.10, 0.38, 1.0), emission_strength=glow * 1.1
    )
    pal["beacon"] = make_principled(
        "M_Beacon", (1.0, 0.12, 0.08), 0.0, 0.4, emission=(1.0, 0.10, 0.06), emission_strength=glow * 1.5
    )
    pal["window_blue"] = make_principled(
        "M_WindowBlue", (0.25, 0.55, 0.85), 0.1, 0.3, emission=(0.30, 0.62, 0.95), emission_strength=glow * 0.4
    )
    return pal


# ----------------------------------------------------------------------------
# 网格与放置工具
# ----------------------------------------------------------------------------

def _to_mesh(name, bm):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    return me


def box_mesh(name, sx, sy, sz):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=bm.verts)
    return _to_mesh(name, bm)


def cyl_mesh(name, radius, depth, segments=16, radius2=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segments,
        radius1=radius,
        radius2=radius if radius2 is None else radius2,
        depth=depth,
    )
    return _to_mesh(name, bm)


def frustum_mesh(name, half_bottom, half_top, height):
    """方台：底边半宽 half_bottom、顶边半宽 half_top，中心在原点。"""
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=4,
        radius1=half_bottom * math.sqrt(2.0),
        radius2=half_top * math.sqrt(2.0),
        depth=height,
    )
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(math.radians(45.0), 3, "Z"), verts=bm.verts)
    return _to_mesh(name, bm)


def chamfer_hull_mesh(name, length, half_w, half_h, top_ch, bot_ch):
    """八边形截面长舱体（沿 X 轴拉伸，YZ 截面带上下倒角），用于轿厢主体。"""
    profile = [
        (-half_w, -half_h + bot_ch),
        (-half_w + bot_ch, -half_h),
        (half_w - bot_ch, -half_h),
        (half_w, -half_h + bot_ch),
        (half_w, half_h - top_ch),
        (half_w - top_ch, half_h),
        (-half_w + top_ch, half_h),
        (-half_w, half_h - top_ch),
    ]
    bm = bmesh.new()
    x0, x1 = -length / 2.0, length / 2.0
    ring0 = [bm.verts.new((x0, y, z)) for y, z in profile]
    ring1 = [bm.verts.new((x1, y, z)) for y, z in profile]
    n = len(profile)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((ring0[i], ring0[j], ring1[j], ring1[i]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _to_mesh(name, bm)


def hollow_ring_mesh(name, r_out, r_in, z0, z1, segments=48):
    bm = bmesh.new()
    out_top, out_bot, in_top, in_bot = [], [], [], []
    for i in range(segments):
        a = 2 * math.pi * i / segments
        c, s = math.cos(a), math.sin(a)
        out_top.append(bm.verts.new((r_out * c, r_out * s, z1)))
        out_bot.append(bm.verts.new((r_out * c, r_out * s, z0)))
        in_top.append(bm.verts.new((r_in * c, r_in * s, z1)))
        in_bot.append(bm.verts.new((r_in * c, r_in * s, z0)))
    for i in range(segments):
        j = (i + 1) % segments
        bm.faces.new((out_bot[i], out_bot[j], out_top[j], out_top[i]))
        bm.faces.new((in_bot[j], in_bot[i], in_top[i], in_top[j]))
        bm.faces.new((out_top[i], out_top[j], in_top[j], in_top[i]))
        bm.faces.new((out_bot[j], out_bot[i], in_bot[i], in_bot[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _to_mesh(name, bm)


def add_obj(name, mesh, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, coll="STRUCTURE", bevel=0.0,
            bevel_segments=1, parent=None, scale=(1, 1, 1)):
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    obj.scale = scale
    if mat is not None and not mesh.materials:
        mesh.materials.append(mat)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = bevel_segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(35.0)
    link(obj, coll)
    if parent is not None:
        obj.parent = parent
    return obj


def add_box(name, size, loc, rot=(0, 0, 0), mat=None, coll="STRUCTURE", bevel=0.0, bevel_segments=1, parent=None):
    me = box_mesh(name, *size)
    return add_obj(name, me, loc=loc, rot=rot, mat=mat, coll=coll, bevel=bevel,
                   bevel_segments=bevel_segments, parent=parent)


def add_cyl(name, radius, depth, loc, rot=(0, 0, 0), mat=None, coll="STRUCTURE", segments=16,
            radius2=None, parent=None):
    me = cyl_mesh(name, radius, depth, segments=segments, radius2=radius2)
    return add_obj(name, me, loc=loc, rot=rot, mat=mat, coll=coll, parent=parent)


def add_ring(name, r_out, r_in, z0, z1, mat, coll="STRUCTURE", segments=56, loc=(0, 0, 0), parent=None):
    me = hollow_ring_mesh(name, r_out, r_in, z0, z1, segments=segments)
    return add_obj(name, me, loc=loc, mat=mat, coll=coll, parent=parent)


def add_strut(name, p0, p1, radius, mat, coll="STRUCTURE", segments=6, parent=None):
    a, b = Vector(p0), Vector(p1)
    d = b - a
    if d.length < 1e-5:
        return None
    obj = add_obj(name, cyl_mesh(name, radius, d.length, segments=segments),
                  loc=(a + b) / 2, mat=mat, coll=coll, parent=parent)
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = d.to_track_quat("Z", "Y")
    return obj


def add_hose(name, points, radius, mat, parent=None, coll="STRUCTURE"):
    """Bezier 曲线软管（导出 GLB 时转网格，动画合并时评估为网格）。"""
    cu = bpy.data.curves.new(name, type="CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 3
    cu.resolution_u = 8
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(len(points) - 1)
    for bp, pt in zip(sp.bezier_points, points):
        bp.co = pt
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"
    cu.materials.append(mat)
    obj = bpy.data.objects.new(name, cu)
    link(obj, coll)
    if parent is not None:
        obj.parent = parent
    return obj


def add_bar(name, p0, p1, width, depth, mat, coll="STRUCTURE", bevel=0.0, parent=None):
    a, b = Vector(p0), Vector(p1)
    d = b - a
    if d.length < 1e-5:
        return None
    obj = add_obj(name, box_mesh(name, width, depth, d.length), loc=(a + b) / 2,
                  mat=mat, coll=coll, bevel=bevel, parent=parent)
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = d.to_track_quat("Z", "Y")
    return obj


# ----------------------------------------------------------------------------
# 环境：天空 / 海面 / 地球 / 大气层
# ----------------------------------------------------------------------------

def build_world(scene, theme):
    scene.world = bpy.data.worlds.new("World")
    scene.world.use_nodes = True
    nt = scene.world.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    bg.inputs["Strength"].default_value = theme["sky_strength"] * 2.2

    texcoord = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(texcoord.outputs["Generated"], sep.inputs["Vector"])

    # 渐变：地平线 -> 天顶
    maprange = nt.nodes.new("ShaderNodeMapRange")
    maprange.inputs["From Min"].default_value = -0.02
    maprange.inputs["From Max"].default_value = 0.55
    maprange.inputs["To Min"].default_value = 0.0
    maprange.inputs["To Max"].default_value = 1.0
    nt.links.new(sep.outputs["Z"], maprange.inputs["Value"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (*theme["sky_horizon"], 1.0)
    ramp.color_ramp.elements[1].position = 1.0
    ramp.color_ramp.elements[1].color = (*theme["sky_top"], 1.0)
    nt.links.new(maprange.outputs["Result"], ramp.inputs["Fac"])
    color_out = ramp.outputs["Color"]

    # 太阳方向与辉光
    az, el = theme["sun_az"] * RAD, theme["sun_el"] * RAD
    sun_dir = Vector((math.cos(el) * math.cos(az), math.cos(el) * math.sin(az), math.sin(el)))
    dot = nt.nodes.new("ShaderNodeVectorMath")
    dot.operation = "DOT_PRODUCT"
    nt.links.new(texcoord.outputs["Generated"], dot.inputs[0])
    dot.inputs[1].default_value = sun_dir

    glow_pow = nt.nodes.new("ShaderNodeMath")
    glow_pow.operation = "POWER"
    glow_pow.inputs[1].default_value = 120.0
    glow_clamp = nt.nodes.new("ShaderNodeMath")
    glow_clamp.operation = "MAXIMUM"
    glow_clamp.inputs[1].default_value = 0.0
    nt.links.new(dot.outputs["Value"], glow_clamp.inputs[0])
    nt.links.new(glow_clamp.outputs["Value"], glow_pow.inputs[0])

    glow_mul = nt.nodes.new("ShaderNodeMixRGB")
    glow_mul.blend_type = "ADD"
    glow_mul.inputs["Fac"].default_value = 1.0
    nt.links.new(color_out, glow_mul.inputs["Color1"])
    glow_scale = nt.nodes.new("ShaderNodeMixRGB")
    glow_scale.blend_type = "MULTIPLY"
    glow_scale.inputs["Fac"].default_value = 1.0
    glow_scale.inputs["Color1"].default_value = (*theme["sun_color"], 1.0)
    nt.links.new(glow_pow.outputs["Value"], glow_scale.inputs["Color2"])
    nt.links.new(glow_scale.outputs["Color"], glow_mul.inputs["Color2"])
    final_color = glow_mul.outputs["Color"]

    # 薄云层（夜间关闭）
    if not theme.get("stars"):
        cloud_noise = nt.nodes.new("ShaderNodeTexNoise")
        cloud_noise.inputs["Scale"].default_value = 3.2
        cloud_noise.inputs["Detail"].default_value = 6.0
        cloud_noise.inputs["Roughness"].default_value = 0.58
        nt.links.new(texcoord.outputs["Generated"], cloud_noise.inputs["Vector"])
        cloud_ramp = nt.nodes.new("ShaderNodeValToRGB")
        cloud_ramp.color_ramp.elements[0].position = 0.50
        cloud_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
        cloud_ramp.color_ramp.elements[1].position = 0.72
        cloud_ramp.color_ramp.elements[1].color = (0.62, 0.62, 0.62, 1)
        nt.links.new(cloud_noise.outputs["Fac"], cloud_ramp.inputs["Fac"])
        cloud_mix = nt.nodes.new("ShaderNodeMixRGB")
        cloud_mix.blend_type = "MIX"
        nt.links.new(cloud_ramp.outputs["Color"], cloud_mix.inputs["Fac"])
        nt.links.new(final_color, cloud_mix.inputs["Color1"])
        cloud_mix.inputs["Color2"].default_value = (
            min(1.0, 0.52 + theme["sun_color"][0] * 0.42),
            min(1.0, 0.52 + theme["sun_color"][1] * 0.42),
            min(1.0, 0.52 + theme["sun_color"][2] * 0.42),
            1.0,
        )
        final_color = cloud_mix.outputs["Color"]

    if theme.get("stars"):
        vor = nt.nodes.new("ShaderNodeTexVoronoi")
        vor.feature = "F1"
        vor.inputs["Scale"].default_value = 160.0
        nt.links.new(texcoord.outputs["Generated"], vor.inputs["Vector"])
        star_ramp = nt.nodes.new("ShaderNodeValToRGB")
        star_ramp.color_ramp.interpolation = "EASE"
        star_ramp.color_ramp.elements[0].position = 0.0
        star_ramp.color_ramp.elements[0].color = (1, 1, 1, 1)
        star_ramp.color_ramp.elements[1].position = 0.085
        star_ramp.color_ramp.elements[1].color = (0, 0, 0, 1)
        nt.links.new(vor.outputs["Distance"], star_ramp.inputs["Fac"])
        star_mix = nt.nodes.new("ShaderNodeMixRGB")
        star_mix.blend_type = "ADD"
        star_mix.inputs["Fac"].default_value = 1.0
        nt.links.new(final_color, star_mix.inputs["Color1"])
        nt.links.new(star_ramp.outputs["Color"], star_mix.inputs["Color2"])
        final_color = star_mix.outputs["Color"]

    nt.links.new(final_color, bg.inputs["Color"])


def build_ocean(theme, detailed=True):
    mat = bpy.data.materials.new("M_Ocean")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = theme["ocean_roughness"]
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Base Color"].default_value = (*theme["ocean_color"], 1.0)

    texcoord = nt.nodes.new("ShaderNodeTexCoord")
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (0.016, 0.036, 0.02)
    nt.links.new(texcoord.outputs["Object"], mapping.inputs["Vector"])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 1.6
    noise.inputs["Detail"].default_value = 5.0
    noise.inputs["Roughness"].default_value = 0.58
    nt.links.new(mapping.outputs["Vector"], noise.inputs["Vector"])

    # 大尺度涌浪
    mapping2 = nt.nodes.new("ShaderNodeMapping")
    mapping2.inputs["Scale"].default_value = (0.004, 0.009, 0.01)
    nt.links.new(texcoord.outputs["Object"], mapping2.inputs["Vector"])
    noise2 = nt.nodes.new("ShaderNodeTexNoise")
    noise2.inputs["Scale"].default_value = 1.4
    noise2.inputs["Detail"].default_value = 3.0
    noise2.inputs["Roughness"].default_value = 0.5
    nt.links.new(mapping2.outputs["Vector"], noise2.inputs["Vector"])

    bump1 = nt.nodes.new("ShaderNodeBump")
    bump1.inputs["Strength"].default_value = 0.30
    bump1.inputs["Distance"].default_value = 1.8
    nt.links.new(noise.outputs["Fac"], bump1.inputs["Height"])
    bump2 = nt.nodes.new("ShaderNodeBump")
    bump2.inputs["Strength"].default_value = 0.42
    bump2.inputs["Distance"].default_value = 4.5
    nt.links.new(noise2.outputs["Fac"], bump2.inputs["Height"])
    nt.links.new(bump1.outputs["Normal"], bump2.inputs["Normal"])
    nt.links.new(bump2.outputs["Normal"], bsdf.inputs["Normal"])

    # 水色深浅变化
    col_ramp = nt.nodes.new("ShaderNodeValToRGB")
    deep = tuple(c * 0.55 for c in theme["ocean_color"])
    shallow = tuple(min(1.0, c * 1.65) for c in theme["ocean_color"])
    col_ramp.color_ramp.elements[0].position = 0.32
    col_ramp.color_ramp.elements[0].color = (*deep, 1.0)
    col_ramp.color_ramp.elements[1].position = 0.78
    col_ramp.color_ramp.elements[1].color = (*shallow, 1.0)
    nt.links.new(noise2.outputs["Fac"], col_ramp.inputs["Fac"])
    nt.links.new(col_ramp.outputs["Color"], bsdf.inputs["Base Color"])

    # 近基座浅水色 + 细碎浪花白沫
    rad_len = nt.nodes.new("ShaderNodeVectorMath")
    rad_len.operation = "LENGTH"
    nt.links.new(texcoord.outputs["Object"], rad_len.inputs[0])
    rad_map = nt.nodes.new("ShaderNodeMapRange")
    rad_map.inputs["From Min"].default_value = 500.0
    rad_map.inputs["From Max"].default_value = 3200.0
    rad_map.inputs["To Min"].default_value = 0.55
    rad_map.inputs["To Max"].default_value = 0.0
    nt.links.new(rad_len.outputs["Value"], rad_map.inputs["Value"])
    shallow_col = tuple(min(1.0, c * 2.0 + 0.02) for c in theme["ocean_color"])
    shallow_mix = nt.nodes.new("ShaderNodeMixRGB")
    shallow_mix.blend_type = "MIX"
    nt.links.new(col_ramp.outputs["Color"], shallow_mix.inputs["Color1"])
    shallow_mix.inputs["Color2"].default_value = (*shallow_col, 1.0)
    nt.links.new(rad_map.outputs["Result"], shallow_mix.inputs["Fac"])
    # 浪尖白沫
    foam_noise = nt.nodes.new("ShaderNodeTexNoise")
    foam_noise.inputs["Scale"].default_value = 6.0
    foam_noise.inputs["Detail"].default_value = 6.0
    foam_noise.inputs["Roughness"].default_value = 0.65
    nt.links.new(mapping.outputs["Vector"], foam_noise.inputs["Vector"])
    foam_ramp = nt.nodes.new("ShaderNodeValToRGB")
    foam_ramp.color_ramp.elements[0].position = 0.66
    foam_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    foam_ramp.color_ramp.elements[1].position = 0.80
    foam_ramp.color_ramp.elements[1].color = (0.34, 0, 0, 1)
    nt.links.new(foam_noise.outputs["Fac"], foam_ramp.inputs["Fac"])
    foam_mix = nt.nodes.new("ShaderNodeMixRGB")
    foam_mix.blend_type = "MIX"
    nt.links.new(shallow_mix.outputs["Color"], foam_mix.inputs["Color1"])
    foam_mix.inputs["Color2"].default_value = (0.72, 0.80, 0.84, 1.0)
    nt.links.new(foam_ramp.outputs["Color"], foam_mix.inputs["Fac"])
    nt.links.new(foam_mix.outputs["Color"], bsdf.inputs["Base Color"])

    # 粗糙度起伏（浪尖高光变化）
    rough_map = nt.nodes.new("ShaderNodeMapRange")
    rough_map.inputs["To Min"].default_value = max(0.03, theme["ocean_roughness"] * 0.55)
    rough_map.inputs["To Max"].default_value = theme["ocean_roughness"] * 1.7
    nt.links.new(noise.outputs["Fac"], rough_map.inputs["Value"])
    nt.links.new(rough_map.outputs["Result"], bsdf.inputs["Roughness"])

    me = _to_mesh("Ocean", (lambda bm: (bmesh.ops.create_circle(bm, cap_ends=True, cap_tris=False, segments=64, radius=14000.0), bm)[1])(bmesh.new()))
    return add_obj("Ocean", me, loc=(0, 0, -9.5), mat=mat, coll="ENV")


def build_earth(detailed=True):
    mat = bpy.data.materials.new("M_Earth")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.72
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.25

    texcoord = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 0.000042
    noise.inputs["Detail"].default_value = 10.0
    noise.inputs["Roughness"].default_value = 0.64
    noise.inputs["Distortion"].default_value = 0.6
    nt.links.new(texcoord.outputs["Object"], noise.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    els = ramp.color_ramp.elements
    els[0].position = 0.43
    els[0].color = (0.004, 0.028, 0.115, 1.0)  # 深海
    els[1].position = 0.545
    els[1].color = (0.135, 0.145, 0.075, 1.0)  # 陆地
    mid = els.new(0.495)
    mid.color = (0.014, 0.075, 0.195, 1.0)  # 浅海
    high = els.new(0.60)
    high.color = (0.25, 0.205, 0.125, 1.0)  # 高原/裸土
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])

    cloud_noise = nt.nodes.new("ShaderNodeTexNoise")
    cloud_noise.inputs["Scale"].default_value = 0.000070
    cloud_noise.inputs["Detail"].default_value = 9.0
    cloud_noise.inputs["Roughness"].default_value = 0.60
    cloud_noise.inputs["Distortion"].default_value = 1.2
    nt.links.new(texcoord.outputs["Object"], cloud_noise.inputs["Vector"])
    cloud_ramp = nt.nodes.new("ShaderNodeValToRGB")
    cloud_ramp.color_ramp.elements[0].position = 0.48
    cloud_ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    cloud_ramp.color_ramp.elements[1].position = 0.60
    cloud_ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    nt.links.new(cloud_noise.outputs["Fac"], cloud_ramp.inputs["Fac"])

    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MIX"
    nt.links.new(cloud_ramp.outputs["Color"], mix.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], mix.inputs["Color1"])
    mix.inputs["Color2"].default_value = (0.90, 0.92, 0.95, 1.0)
    nt.links.new(mix.outputs["Color"], bsdf.inputs["Base Color"])

    key = "Emission Color" if "Emission Color" in bsdf.inputs else "Emission"
    bsdf.inputs[key].default_value = (0.03, 0.10, 0.24, 1.0)
    bsdf.inputs["Emission Strength"].default_value = 0.04

    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=96, v_segments=48, radius=SCALE["earth_radius"])
    me = _to_mesh("Earth", bm)
    add_obj("Earth", me, loc=(0, 0, -SCALE["earth_radius"]), mat=mat, coll="ENV")

    # 大气层边缘辉光（薄壳）
    atm = bpy.data.materials.new("M_Atmosphere")
    atm.use_nodes = True
    ant = atm.node_tree
    ant.nodes.clear()
    out_n = ant.nodes.new("ShaderNodeOutputMaterial")
    mixs = ant.nodes.new("ShaderNodeMixShader")
    transp = ant.nodes.new("ShaderNodeBsdfTransparent")
    emis = ant.nodes.new("ShaderNodeEmission")
    emis.inputs["Color"].default_value = (0.16, 0.42, 0.95, 1.0)
    emis.inputs["Strength"].default_value = 2.2
    lw = ant.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.12
    pw = ant.nodes.new("ShaderNodeMath")
    pw.operation = "POWER"
    pw.inputs[1].default_value = 3.0
    ant.links.new(lw.outputs["Facing"], pw.inputs[0])
    ant.links.new(pw.outputs["Value"], mixs.inputs["Fac"])
    ant.links.new(transp.outputs["BSDF"], mixs.inputs[1])
    ant.links.new(emis.outputs["Emission"], mixs.inputs[2])
    # 背面（从球壳内部看）透明：避免地面/基座机位被蓝色内壁罩住
    geo = ant.nodes.new("ShaderNodeNewGeometry")
    hide_inside = ant.nodes.new("ShaderNodeMixShader")
    ant.links.new(geo.outputs["Backfacing"], hide_inside.inputs["Fac"])
    ant.links.new(mixs.outputs["Shader"], hide_inside.inputs[1])
    ant.links.new(transp.outputs["BSDF"], hide_inside.inputs[2])
    ant.links.new(hide_inside.outputs["Shader"], out_n.inputs["Surface"])
    atm_r = SCALE["earth_radius"] * 1.012
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=32, radius=atm_r)
    me_atm = _to_mesh("Atmosphere", bm)
    add_obj("Atmosphere", me_atm, loc=(0, 0, -SCALE["earth_radius"]), mat=atm, coll="ENV")


# ----------------------------------------------------------------------------
# 海上基座
# ----------------------------------------------------------------------------

def build_base(mats):
    s = SCALE
    R = s["base_radius"]
    deck_t = s["deck_thickness"]

    # 主甲板与分层环台
    add_cyl("Deck_Main", R, deck_t, (0, 0, -deck_t / 2), mat=mats["deck"], segments=72)
    add_cyl("Deck_Inner", 300, 5, (0, 0, 2.5), mat=mats["steel"], segments=56)
    add_cyl("Deck_WorkRing", 112, 14, (0, 0, 7), mat=mats["dark"], segments=48)
    add_cyl("Deck_WorkGlowRing", 88, 2.5, (0, 0, 15), mat=mats["glow_cool"], segments=48)
    add_cyl("Deck_CenterPad", 40, 8, (0, 0, 16), mat=mats["clad_warm"], segments=32)

    # 甲板外缘白色细环饰条（替代放射状白块）与深色下沿
    add_ring("Deck_WhiteTrim", R - 10, R - 17, 4, 7.5, mats["clad_warm"], segments=72)
    add_ring("Deck_EdgeTrim", R + 4, R - 8, -4, 4, mats["dark"], segments=72)
    add_ring("Deck_UnderTruss", R - 4, R - 20, -34, -14, mats["dark"], segments=72)
    # 甲板涂装标线：同心环线与放射通道
    add_ring("DeckPaint_Start", 146, 142, 0.3, 0.8, mats["clad_warm"], segments=72)
    add_ring("DeckPaint_Start2", 264, 261, 0.3, 0.7, mats["clad_warm"], segments=72)
    for i in range(12):
        a = i * 30.0 * RAD
        add_box(f"DeckLane_{i:02d}", (3.0, 120, 0.5), (260 * math.cos(a), 260 * math.sin(a), 0.45),
                rot=(0, 0, a + math.pi / 2), mat=mats["clad_warm"])
    # 外缘检修栏杆（立柱 + 顶栏）
    for i in range(72):
        a = i * 5.0 * RAD
        add_cyl(f"RailPost_{i:02d}", 0.8, 10.0, ((R + 6) * math.cos(a), (R + 6) * math.sin(a), 10.0),
                mat=mats["steel"], segments=6)
    add_ring("RailTopOuter", R + 7.2, R + 5.2, 14.6, 15.4, mats["steel"], segments=72)
    add_ring("RailMidOuter", R + 6.8, R + 5.4, 9.6, 10.2, mats["steel"], segments=72)

    # 甲板下缘棕褐色浮舱（参考图基座外圈暖色模块）
    for i in range(24):
        a = (i * 15.0 + 7.5) * RAD
        r = R - 12
        add_box(f"DeckSkirt_{i:02d}", (34, 46, 18), (r * math.cos(a), r * math.sin(a), -24),
                rot=(0, 0, a + math.pi / 2), mat=mats["rust"] if i % 4 else mats["accent"], bevel=2.0)

    # 24 组环列设施舱
    block_mesh = box_mesh("FacilityBlock", 44, 30, 22)
    for i in range(24):
        a = i * 15.0 * RAD
        r = 350
        x, y = r * math.cos(a), r * math.sin(a)
        rot = (0, 0, a + math.pi / 2)
        add_obj(f"Facility_{i:02d}", block_mesh, loc=(x, y, 11), rot=rot, mat=mats["clad"], bevel=2.5, bevel_segments=2)
        add_box(f"FacilityBase_{i:02d}", (48, 34, 4), (x, y, 2), rot=rot, mat=mats["dark"])
        add_box(f"FacilityWinIn_{i:02d}", (30, 2.4, 4.0), ((r - 16.2) * math.cos(a), (r - 16.2) * math.sin(a), 13),
                rot=rot, mat=mats["glow_warm"])
        add_box(f"FacilityWinOut_{i:02d}", (26, 2.4, 3.4), ((r + 16.2) * math.cos(a), (r + 16.2) * math.sin(a), 13),
                rot=rot, mat=mats["glow_cool"] if i % 3 == 0 else mats["glow_warm"])
        # 模块化屋顶设备：钢盖板 + 两组空调/通风箱 + 格栅 + 检修门 + 管线
        add_box(f"FacilityRoof_{i:02d}", (38, 25, 2.6), (x, y, 22.6), rot=rot, mat=mats["steel"])
        tx, ty = math.cos(a + math.pi / 2), math.sin(a + math.pi / 2)  # 切向
        add_box(f"FacilityHvacA_{i:02d}", (10, 8, 5.5), (x + tx * 9, y + ty * 9, 26.5), rot=rot, mat=mats["clad_warm"])
        add_box(f"FacilityHvacB_{i:02d}", (7, 6, 4.2), (x - tx * 9, y - ty * 9, 25.8), rot=rot, mat=mats["clad"])
        add_box(f"FacilityHvacTop_{i:02d}", (8, 6, 1.2), (x + tx * 9, y + ty * 9, 29.8), rot=rot, mat=mats["dark"])
        for g in range(3):
            add_box(f"FacilityVentSlat_{i:02d}_{g}", (11, 0.8, 0.55),
                    (x + (g - 1) * 2.6 * tx, y + (g - 1) * 2.6 * ty, 20.0),
                    rot=rot, mat=mats["dark"])
        # 朝内检修门与门灯
        add_box(f"FacilityDoor_{i:02d}", (7, 1.6, 12), ((r - 16.4) * math.cos(a), (r - 16.4) * math.sin(a), 8),
                rot=rot, mat=mats["clad_warm"])
        add_box(f"FacilityDoorLamp_{i:02d}", (3.2, 1.2, 1.4), ((r - 16.9) * math.cos(a), (r - 16.9) * math.sin(a), 15.2),
                rot=rot, mat=mats["glow_warm"])
        if i % 4 == 1:
            add_cyl(f"FacilityMast_{i:02d}", 1.2, 24, (x, y, 34), mat=mats["steel"], segments=8)
            add_box(f"FacilityMastBeacon_{i:02d}", (3.2, 3.2, 3.2), (x, y, 47), mat=mats["beacon"])
            add_box(f"FacilityDish_{i:02d}", (9, 2.2, 5), (x + tx * 6, y + ty * 6, 30.5), rot=(0.3, 0, a + 0.9), mat=mats["clad"])

    # 外缘护栏灯带
    light_mesh_warm = box_mesh("RimLightWarm", 16, 3, 2.2)
    light_mesh_cool = box_mesh("RimLightCool", 16, 3, 2.2)
    for i in range(48):
        a = i * 7.5 * RAD
        r = R + 5
        add_obj(f"RimLight_{i:02d}", light_mesh_warm if i % 2 == 0 else light_mesh_cool,
                loc=(r * math.cos(a), r * math.sin(a), 5.5), rot=(0, 0, a + math.pi / 2),
                mat=mats["glow_warm"] if i % 2 == 0 else mats["glow_cool"])

    # 24 座浮墩
    pontoon_mesh = cyl_mesh("Pontoon", 26, 42, segments=14)
    for i in range(24):
        a = (i * 15.0 + 7.5) * RAD
        r = R + 16
        add_obj(f"Pontoon_{i:02d}", pontoon_mesh, loc=(r * math.cos(a), r * math.sin(a), -34), mat=mats["dark"], bevel=2.0)

    # 三座塔承台
    ped_mesh = frustum_mesh("TowerPedestal", 78, 62, 30)
    for k in range(3):
        a = (90 + k * 120) * RAD
        x, y = s["tower_ring"] * math.cos(a), s["tower_ring"] * math.sin(a)
        add_obj(f"TowerPedestal_{k}", ped_mesh, loc=(x, y, 16), mat=mats["clad_warm"], bevel=2.0)

    # 三条长栈桥（白色桥体 + 暗色桁架 + 吊机）
    for k in range(3):
        a = (30 + k * 120) * RAD
        ca, sa = math.cos(a), math.sin(a)
        rot = (0, 0, a - math.pi / 2)
        add_box(f"Pier_{k}", (30, 360, 8), ((R + 190) * ca, (R + 190) * sa, 3), rot=rot, mat=mats["deck"])
        add_box(f"PierTop_{k}", (18, 340, 3), ((R + 190) * ca, (R + 190) * sa, 8.5), rot=rot, mat=mats["clad_warm"])
        for side in (-1, 1):
            # 侧梁与栏杆
            add_box(f"PierSide_{k}_{side}", (3, 350, 10),
                    ((R + 190) * ca - sa * 15 * side, (R + 190) * sa + ca * 15 * side, 6),
                    rot=rot, mat=mats["steel"])
        for j in range(8):
            d = R + 40 + j * 44
            add_box(f"PierRib_{k}_{j}", (34, 4, 12), (d * ca, d * sa, -2), rot=rot, mat=mats["steel"])
            add_strut(f"PierTrussA_{k}_{j}", (d * ca - sa * 15, d * sa + ca * 15, -4),
                      ((d + 44) * ca - sa * 15, (d + 44) * sa + ca * 15, -22), 1.6, mats["dark"])
        # 桥头塔架与吊机
        for side in (-1, 1):
            bx = (R + 120) * ca - sa * 20 * side
            by = (R + 120) * sa + ca * 20 * side
            add_box(f"PierTower_{k}_{side}", (10, 10, 46), (bx, by, 28), rot=rot, mat=mats["steel"], bevel=1.5)
            add_box(f"PierTowerLight_{k}_{side}", (6, 6, 3), (bx, by, 52), mat=mats["glow_warm"])
        add_box(f"PierCrane_{k}", (6, 6, 34), ((R + 250) * ca, (R + 250) * sa, 18), rot=(0, 0, a), mat=mats["accent"])
        add_box(f"PierCraneArm_{k}", (4, 42, 4), ((R + 250) * ca, (R + 250) * sa, 36), rot=(0, 0, a - 0.5), mat=mats["accent"])

    # 甲板下径向桁架
    for i in range(12):
        a = i * 30.0 * RAD
        add_box(f"DeckTruss_{i:02d}", (6, 320, 8), (260 * math.cos(a), 260 * math.sin(a), -46),
                rot=(0, 0, a - math.pi / 2), mat=mats["dark"])


# ----------------------------------------------------------------------------
# 三座主塔
# ----------------------------------------------------------------------------

def build_towers(mats):
    s = SCALE
    H = s["tower_height"]
    hb, ht = s["tower_bottom_half"], s["tower_top_half"]

    def half_at(z):
        return hb + (ht - hb) * ((z - 26.0) / H)

    for k in range(3):
        ang = (90 + k * 120) * RAD
        cx, cy = s["tower_ring"] * math.cos(ang), s["tower_ring"] * math.sin(ang)
        prefix = f"Tower{k}"

        # 四棱台裙楼（白色外扩）
        skirt = frustum_mesh(f"{prefix}_Skirt", hb + 20, hb + 3, 132)
        add_obj(f"{prefix}_Skirt", skirt, loc=(cx, cy, 26 + 66), mat=mats["clad"], bevel=2.0)
        add_box(f"{prefix}_SkirtBand", (2 * (hb + 20) + 2, 2 * (hb + 20) + 2, 10), (cx, cy, 34), mat=mats["dark"])
        # 裙楼竖向白色加强肋
        for sx in (-1, 1):
            for sy in (-1, 1):
                add_box(f"{prefix}_SkirtRib_{sx}_{sy}", (5, 5, 120),
                        (cx + sx * (hb + 13), cy + sy * (hb + 13), 90), mat=mats["steel"])

        # 核心塔身（深色）与浅色覆板
        core = frustum_mesh(f"{prefix}_Core", hb - 4, ht - 4, H)
        add_obj(f"{prefix}_Core", core, loc=(cx, cy, 26 + H / 2), mat=mats["dark"])
        height = H - 60
        z0, z1 = 150.0, 150.0 + height
        shell = frustum_mesh(f"{prefix}_Shell", hb, ht, height)
        add_obj(f"{prefix}_Shell", shell, loc=(cx, cy, z0 + height / 2), mat=mats["clad"], bevel=1.5)

        # 四角倒角角柱（分三段）
        seg_bounds = [z0, z0 + height / 3, z0 + 2 * height / 3, z1]
        for sx in (-1, 1):
            for sy in (-1, 1):
                for seg in range(3):
                    za, zb = seg_bounds[seg], seg_bounds[seg + 1]
                    hf = half_at((za + zb) / 2) + 1.5
                    add_box(f"{prefix}_Corner_{sx}_{sy}_{seg}", (8, 8, zb - za + 1.5),
                            (cx + sx * hf, cy + sy * hf, (za + zb) / 2), mat=mats["steel"], bevel=1.2)

        # 竖向凹槽（四面各 2 条，位于覆板外表面）
        zm = z0 + height / 2
        hm = half_at(zm)
        for axis in (0, 1):
            for sign in (-1, 1):
                for t_off in (-hm * 0.46, hm * 0.46):
                    if axis == 0:
                        lx, ly = cx + sign * (hm + 0.8), cy + t_off
                        size = (3.6, 5.2, height - 14)
                    else:
                        lx, ly = cx + t_off, cy + sign * (hm + 0.8)
                        size = (5.2, 3.6, height - 14)
                    add_box(f"{prefix}_Groove_{axis}_{sign}_{t_off:.1f}", size, (lx, ly, zm), mat=mats["dark"])

        # 外露桁架 X 斜撑（四面，按层带分跨；深色细杆模拟凹槽桁架）
        for face_axis in (0, 1):
            for sign in (-1, 1):
                for zi in range(210, 1040, 95):
                    zlo, zhi = float(zi), float(min(zi + 95, 1115))
                    if zhi - zlo < 30:
                        continue
                    hlo, hhi = half_at(zlo) + 2.0, half_at(zhi) + 2.0
                    if face_axis == 0:
                        x = cx + sign * (hlo + hhi) / 2
                        for d in ("A", "B"):
                            pa = (x, cy - hlo * 0.62 * (1 if d == "A" else -1), zlo)
                            pb = (x, cy + hhi * 0.62 * (1 if d == "A" else -1), zhi)
                            add_strut(f"{prefix}_BraceX_{face_axis}_{sign}_{zi}_{d}", pa, pb, 1.0, mats["dark"], segments=5)
                    else:
                        y = cy + sign * (hlo + hhi) / 2
                        for d in ("A", "B"):
                            pa = (cx - hlo * 0.62 * (1 if d == "A" else -1), y, zlo)
                            pb = (cx + hhi * 0.62 * (1 if d == "A" else -1), y, zhi)
                            add_strut(f"{prefix}_BraceY_{face_axis}_{sign}_{zi}_{d}", pa, pb, 1.0, mats["dark"], segments=5)

        # 层带与检修平台
        for z in range(210, 1040, 95):
            half = half_at(z) + 1.8
            add_box(f"{prefix}_Band_{z}", (2 * half, 2 * half, 5), (cx, cy, z), mat=mats["steel"])
            if (z // 95) % 2 == 0:
                add_box(f"{prefix}_Platform_{z}", (2 * half + 24, 2 * half + 24, 3), (cx, cy, z + 6), mat=mats["dark"])
                # 平台外沿灯带
                add_box(f"{prefix}_PlatformLight_{z}", (2 * half + 25, 2.4, 2.6), (cx, cy - half - 12, z + 8), mat=mats["glow_cool"])
            # 塔身小型窗灯（四面交错，提供尺度感）
            if (z // 95) % 2 == 1:
                hw = half - 1.2
                for face_axis in (0, 1):
                    for sign in (-1, 1):
                        for t_off in (-hw * 0.45, hw * 0.45):
                            if face_axis == 0:
                                wx, wy = cx + sign * (hw + 1.2), cy + t_off
                                wsz = (0.8, 3.0, 2.0)
                            else:
                                wx, wy = cx + t_off, cy + sign * (hw + 1.2)
                                wsz = (3.0, 0.8, 2.0)
                            wm = mats["glow_warm"] if (t_off < 0) else mats["glow_cool"]
                            add_box(f"{prefix}_Win_{face_axis}_{sign}_{z}_{t_off:.1f}", wsz,
                                    (wx, wy, z + 22), mat=wm)

        # 塔冠橙色饰带与分段灯带
        half_c = half_at(1000.0) + 2.1
        add_box(f"{prefix}_AccentBand", (2 * half_c, 2 * half_c, 10), (cx, cy, 1000.0), mat=mats["accent"])
        for idx, zl in enumerate((365.0, 650.0, 935.0)):
            hl = half_at(zl) + 2.3
            lm = mats["glow_cool"] if idx % 2 == 0 else mats["glow_warm"]
            add_box(f"{prefix}_LightX1_{zl}", (2 * hl, 2.0, 2.6), (cx, cy - hl, zl), mat=lm)
            add_box(f"{prefix}_LightX2_{zl}", (2 * hl, 2.0, 2.6), (cx, cy + hl, zl), mat=lm)
            add_box(f"{prefix}_LightY1_{zl}", (2.0, 2 * hl, 2.6), (cx - hl, cy, zl), mat=lm)
            add_box(f"{prefix}_LightY2_{zl}", (2.0, 2 * hl, 2.6), (cx + hl, cy, zl), mat=lm)

        # 塔冠平台 / 桁架环 / 天线阵 / 航标
        top = 26 + H
        add_box(f"{prefix}_Crown", (90, 90, 16), (cx, cy, top + 8), mat=mats["steel"], bevel=2.0)
        add_ring(f"{prefix}_CrownTruss", 54, 42, top + 16, top + 28, mats["dark"], segments=24, loc=(cx, cy, 0))
        add_box(f"{prefix}_CrownRing", (94, 94, 3), (cx, cy, top + 18), mat=mats["glow_cool"])
        for sxx, syy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
            add_box(f"{prefix}_CrownArm_{sxx}_{syy}", (46, 6, 4), (cx + sxx * 62, cy + syy * 30, top + 18),
                    rot=(0, 0, sxx * syy * 0.5), mat=mats["steel"])
        add_cyl(f"{prefix}_Mast", 5.0, 110, (cx, cy, top + 72), mat=mats["steel"], segments=12)
        add_cyl(f"{prefix}_Mast2", 2.8, 58, (cx, cy, top + 122), mat=mats["dark"], segments=8)
        add_box(f"{prefix}_Beacon", (9, 9, 9), (cx, cy, top + 158), mat=mats["beacon"])
        for dx, dy in ((-32, -32), (32, -32), (-32, 32), (32, 32)):
            add_box(f"{prefix}_Antenna_{dx}_{dy}", (4.5, 4.5, 50), (cx + dx, cy + dy, top + 42), mat=mats["steel"])
            add_box(f"{prefix}_AntennaTip_{dx}_{dy}", (5.5, 5.5, 5.5), (cx + dx, cy + dy, top + 70), mat=mats["glow_warm"])
        add_strut(f"{prefix}_DishBoom", (cx + 20, cy, top + 26), (cx + 46, cy + 12, top + 40), 2.2, mats["steel"])
        add_cyl(f"{prefix}_Dish", 16, 5, (cx + 48, cy + 13, top + 42), rot=(0.6, 0.4, 0), mat=mats["clad_warm"],
                segments=18, radius2=3.5)

        # 塔底三向朝外白色斜撑（A 字支撑，参考 07/15；只朝外侧展开，不侵入中央通道）
        ux, uy = math.cos(ang), math.sin(ang)
        tx, ty = -uy, ux
        for idx, rel in enumerate((-0.92, 0.0, 0.92)):
            dx = math.cos(rel) * ux + math.sin(rel) * tx
            dy = math.cos(rel) * uy + math.sin(rel) * ty
            rx0 = half_at(255.0) + 8.0
            rx1 = half_at(255.0) + 118.0
            px, py = cx + dx * rx0, cy + dy * rx0
            ex, ey = cx + dx * rx1, cy + dy * rx1
            add_bar(f"{prefix}_Buttress_{idx}", (px, py, 262), (ex, ey, 14), 22, 10, mats["clad"], bevel=2.0)
            add_bar(f"{prefix}_ButtressStrip_{idx}", (px - dy * 5, py + dx * 5, 240),
                    (ex - dy * 3, ey + dx * 3, 18), 3.5, 13, mats["steel"])
            add_bar(f"{prefix}_ButtressRod_{idx}", (px, py, 168),
                    (cx + dx * (rx1 - 22), cy + dy * (rx1 - 22), 26), 3.2, 3.2, mats["dark"])
            add_box(f"{prefix}_ButtressFoot_{idx}", (24, 24, 8), (ex, ey, 9),
                    rot=(0, 0, math.atan2(dy, dx)), mat=mats["steel"], bevel=1.5)
        if k != 1:
            # 平台雷达/碟形天线与设备箱
            ux2, uy2 = math.cos(ang), math.sin(ang)
            bp = half_at(650.0) + 15.0
            add_box(f"{prefix}_PlatDishBase", (10, 10, 5), (cx + ux2 * bp, cy + uy2 * bp, 656),
                    rot=(0, 0, ang), mat=mats["steel"])
            add_cyl(f"{prefix}_PlatDish", 11, 4.5, (cx + ux2 * bp, cy + uy2 * bp, 664),
                    rot=(0.5, 0, ang), mat=mats["clad_warm"], segments=18, radius2=2.5)
            add_cyl(f"{prefix}_PlatMast", 1.3, 18, (cx - ux2 * 15, cy - uy2 * 15, 640),
                    mat=mats["steel"], segments=8)
            add_box(f"{prefix}_PlatBox", (14, 8, 7), (cx + ux2 * 22, cy + uy2 * 22, 634),
                    rot=(0, 0, ang), mat=mats["clad_warm"], bevel=1.2)

    # 塔间环廊（三角连接）与环形平台（约 z=395）
    for k in range(3):
        a1 = (90 + k * 120) * RAD
        a2 = (90 + ((k + 1) % 3) * 120) * RAD
        x1, y1 = s["tower_ring"] * math.cos(a1), s["tower_ring"] * math.sin(a1)
        x2, y2 = s["tower_ring"] * math.cos(a2), s["tower_ring"] * math.sin(a2)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        length = math.hypot(x2 - x1, y2 - y1)
        rotz = math.atan2(y2 - y1, x2 - x1)
        add_box(f"RingCorridor_{k}", (length, 16, 10), (mx, my, 380), rot=(0, 0, rotz), mat=mats["steel"])
        add_box(f"RingCorridorTop_{k}", (length - 20, 8, 3), (mx, my, 386.5), rot=(0, 0, rotz), mat=mats["clad_warm"])
    add_ring("RingPlatform", 234, 204, 384, 398, mats["steel"], segments=64)
    add_ring("RingPlatformDeck", 230, 208, 398, 403, mats["clad_warm"], segments=64)
    add_ring("RingPlatformEdge", 236, 233, 398, 404, mats["glow_cool"], segments=64)
    add_ring("RingPlatformUnder", 224, 212, 370, 384, mats["dark"], segments=64)
    for k in range(3):
        a = (90 + k * 120) * RAD
        for off in (-0.25, 0.25):
            add_box(f"RingPlatformStrut_{k}_{off}", (4, 46, 16),
                    (204 * math.cos(a + off), 204 * math.sin(a + off), 390),
                    rot=(0, 0, a + off + math.pi / 2), mat=mats["dark"])
    # 环平台上 12 个小型设备/灯柱
    for i in range(12):
        a = i * 30.0 * RAD
        r = 220
        add_box(f"RingPlatformBox_{i}", (12, 8, 6), (r * math.cos(a), r * math.sin(a), 411),
                rot=(0, 0, a + math.pi / 2), mat=mats["clad"] if i % 2 else mats["steel"])


# ----------------------------------------------------------------------------
# 缆索（216 根：塔角 192 + 中心 24）
# ----------------------------------------------------------------------------

def _add_vertical_cables(name, positions, z0, z1, radius, material, segments=5):
    bm = bmesh.new()
    depth = z1 - z0
    mid_z = (z0 + z1) / 2
    for x, y in positions:
        bmesh.ops.create_cone(
            bm, cap_ends=True, cap_tris=False, segments=segments,
            radius1=radius, radius2=radius, depth=depth,
            matrix=Matrix.Translation((x, y, mid_z)),
        )
    me = _to_mesh(name, bm)
    return add_obj(name, me, mat=material)


def build_cables(mats):
    s = SCALE
    top = s["cable_top_z"]
    positions = []
    corner_r = 39.5
    grid = (-3.45, -1.15, 1.15, 3.45)
    for k in range(3):
        ang = (90 + k * 120) * RAD
        cx, cy = s["tower_ring"] * math.cos(ang), s["tower_ring"] * math.sin(ang)
        for sx in (-1, 1):
            for sy in (-1, 1):
                for gx in grid:
                    for gy in grid:
                        positions.append((cx + sx * corner_r + gx, cy + sy * corner_r + gy))
    _add_vertical_cables("Cables_Tower", positions, 0.0, top, 0.95, mats["cable"])

    central = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for i in range(6):
                a = 2 * math.pi * i / 6
                central.append((sx * 29.0 + 4.2 * math.cos(a), sy * 18.0 + 4.2 * math.sin(a)))
    _add_vertical_cables("Cables_Center", central, 0.0, top, 1.15, mats["cable"], segments=6)


# ----------------------------------------------------------------------------
# 运输轿厢（参考 34/35：白色圆角舱体 + 四角导向舱 + 蓝色接口 + 四个喷口）
# ----------------------------------------------------------------------------

def build_climber(mats, detailed=True):
    """白色宽扁长舱体 + 四角大型吸盘/导向舱（参考 33/34/35）。"""
    root = bpy.data.objects.new("ClimberRoot", None)
    link(root, "STRUCTURE")

    # ---- 主机身：八边形截面长舱体（倒角装甲壳） ----
    hull = chamfer_hull_mesh("Climber_Hull", 50.0, 14.0, 10.5, 5.5, 3.0)
    add_obj("Climber_Hull", hull, mat=mats["clad"], bevel=1.8, bevel_segments=2, parent=root)
    add_box("Climber_LowerSkirt", (50.6, 28.6, 3.2), (0, 0, -9.2), mat=mats["dark"], bevel=1.0, parent=root)
    add_box("Climber_Belly", (24, 16, 2.2), (0, 0, -10.6), mat=mats["dark"], bevel=0.8, parent=root)
    add_box("Climber_BellyGlow", (12, 5, 1.0), (0, 0, -11.9), mat=mats["glow_cool"], parent=root)
    for sy in (-1, 1):
        add_box(f"Climber_Skid_{sy}", (36, 2.2, 2.2), (0, sy * 8.6, -12.0), mat=mats["steel"], parent=root)

    # ---- 顶部：深色甲板 / 黑色前罩 / 格栅舱 / 6 个蓝色接口 / 白色导轨 ----
    add_box("Climber_TopDeck", (37, 20.0, 1.2), (-0.5, 0, 10.3), mat=mats["dark"], parent=root)
    add_box("Climber_RoofHood", (15.5, 19.5, 1.8), (12.0, 0, 11.1), rot=(0, 0.10, 0),
            mat=mats["dark"], bevel=1.0, bevel_segments=2, parent=root)
    add_box("Climber_RoofHoodPanel", (9.5, 15.0, 0.5), (11.4, 0, 12.2), rot=(0, 0.10, 0),
            mat=mats["steel"], parent=root)
    add_box("Climber_RoofDeckRecess", (18.0, 17.0, 0.9), (-10.5, 0, 11.0), mat=mats["dark"], parent=root)
    for gx in (-17.5, -14.5, -11.5, -8.5, -5.5):
        add_box(f"Climber_RoofGrille_{gx}", (0.7, 14.0, 0.5), (gx, 0, 11.55), mat=mats["steel"], parent=root)
    for row, py in enumerate((-5.2, 5.2)):
        for col, px in enumerate((-16.5, -13.2, -9.9)):
            add_cyl(f"Climber_Port_{row}_{col}", 1.55, 0.7, (px, py, 11.75), mat=mats["port_blue"],
                    segments=20, parent=root)
            add_ring(f"Climber_PortRing_{row}_{col}", 1.95, 1.55, 11.4, 11.9, mats["steel"],
                     segments=20, loc=(px, py, 0), parent=root)
    for sy in (-1, 1):
        add_box(f"Climber_RoofRail_{sy}", (29, 2.6, 1.8), (-1.0, sy * 10.2, 11.3), mat=mats["clad"],
                bevel=0.7, parent=root)
        add_box(f"Climber_RoofRailCapA_{sy}", (2.4, 3.2, 2.2), (12.6, sy * 10.2, 11.5), mat=mats["dark"], parent=root)
        add_box(f"Climber_RoofRailCapB_{sy}", (2.4, 3.2, 2.2), (-14.6, sy * 10.2, 11.5), mat=mats["dark"], parent=root)
        add_box(f"Climber_RoofHatch_{sy}", (5.5, 5.5, 1.4), (18.0, sy * 5.0, 11.1), mat=mats["clad_warm"],
                bevel=0.5, parent=root)
    add_box("Climber_RearVentRoof", (5.0, 11.0, 0.8), (-21.0, 0, 10.9), mat=mats["dark"], parent=root)

    if detailed:
        # ---- 侧面（±Y）：深色长窗槽、百叶、白色分层装甲板 ----
        for sy in (-1, 1):
            add_box(f"Climber_SideSlot_{sy}", (24.0, 1.3, 2.8), (-3.5, sy * 14.05, 5.2), mat=mats["dark"], parent=root)
            for k in range(4):
                add_box(f"Climber_SideLouver_{sy}_{k}", (0.8, 0.9, 2.4), (-12.5 + k * 3.6, sy * 14.6, 5.2),
                        mat=mats["steel"], parent=root)
            add_box(f"Climber_SideArmorA_{sy}", (15.0, 0.8, 4.6), (10.5, sy * 14.25, -1.0), mat=mats["clad_warm"],
                    bevel=0.5, parent=root)
            add_box(f"Climber_SideArmorB_{sy}", (9.0, 0.8, 3.4), (-12.5, sy * 14.25, -1.6), mat=mats["clad_warm"],
                    bevel=0.5, parent=root)
            add_box(f"Climber_SideTrim_{sy}", (33.0, 0.7, 0.9), (-1.0, sy * 14.1, -6.3), mat=mats["steel"], parent=root)
            for hx in (-14.0, 4.0, 15.5):
                add_box(f"Climber_SideHandle_{sy}_{hx}", (2.2, 1.0, 0.8), (hx, sy * 14.55, -4.2),
                        mat=mats["steel"], parent=root)
            # 顶部扶手栏杆
            add_box(f"Climber_RailTop_{sy}", (24, 0.75, 0.75), (-1.0, sy * 10.4, 13.6), mat=mats["steel"], parent=root)
            add_box(f"Climber_RailMid_{sy}", (24, 0.5, 0.5), (-1.0, sy * 10.4, 12.5), mat=mats["steel"], parent=root)
            for rx in (-12.0, -4.0, 4.0, 12.0):
                add_box(f"Climber_RailPost_{sy}_{rx}", (0.75, 0.75, 2.0), (rx, sy * 10.4, 12.6),
                        mat=mats["steel"], parent=root)
            # 侧面小型检修口/排气格栅
            for gx in (10.5, 14.5):
                add_box(f"Climber_SideVent_{sy}_{gx}", (0.7, 3.6, 2.0), (gx, sy * 14.6, 3.0),
                        mat=mats["dark"], parent=root)
                for lz in (-0.5, 0.2, 0.9):
                    add_box(f"Climber_SideVentBar_{sy}_{gx}_{lz}", (0.75, 3.2, 0.22), (gx + 0.1, sy * 14.65, 3.0 + lz),
                            mat=mats["steel"], parent=root)

        # 顶部天线与航标
        add_cyl("Climber_Antenna", 0.55, 15.0, (-19.5, 4.5, 18.0), mat=mats["steel"], segments=8, parent=root)
        add_box("Climber_AntennaTip", (1.5, 1.5, 1.5), (-19.5, 4.5, 25.8), mat=mats["beacon"], parent=root)
        add_cyl("Climber_Antenna2", 0.4, 9.0, (-19.5, -4.5, 15.0), mat=mats["steel"], segments=8, parent=root)

        # ---- 端面（±X）：观察窗排、舱盖与下部格栅 ----
        for sx in (-1, 1):
            add_box(f"Climber_EndFrame_{sx}", (1.0, 20.0, 5.2), (sx * 25.05, 0, 5.6), mat=mats["clad_warm"],
                    bevel=0.5, parent=root)
            for j in range(6):
                wm = mats["glow_warm"] if (j + (0 if sx > 0 else 2)) % 3 else mats["glow_cool"]
                add_box(f"Climber_EndWindow_{sx}_{j}", (0.8, 1.9, 2.2), (sx * 25.45, -7.5 + j * 3.0, 5.9),
                        mat=wm, parent=root)
            add_box(f"Climber_EndHatch_{sx}", (0.9, 5.0, 4.0), (sx * 25.3, 6.2, -2.6), mat=mats["clad_warm"],
                    bevel=0.4, parent=root)
            add_box(f"Climber_EndVent_{sx}", (0.8, 6.5, 1.6), (sx * 25.3, -5.5, -4.8), mat=mats["dark"], parent=root)
        add_box("Climber_FrontLowerPanel", (1.2, 14.0, 3.6), (25.15, -3.0, -1.2), mat=mats["clad_warm"],
                bevel=0.5, parent=root)

    # ---- 四角导向/吸盘舱（中心 ±22, ±17，中空穿缆） ----
    for sx in (-1, 1):
        for sy in (-1, 1):
            before_pod = {o.name for o in bpy.data.objects}
            px, py = sx * 29.0, sy * 18.0
            ox, oy = 22.0, 19.0
            ix, iy = 12.0, 12.0
            hz = 30.0
            wx = (ox - ix) / 2.0
            wy = (oy - iy) / 2.0
            add_box(f"Climber_PodXw1_{sx}_{sy}", (wx, oy, hz), (px - ox / 2 + wx / 2, py, 0),
                    mat=mats["clad"], bevel=1.6, bevel_segments=2, parent=root)
            add_box(f"Climber_PodXw2_{sx}_{sy}", (wx, oy, hz), (px + ox / 2 - wx / 2, py, 0),
                    mat=mats["clad"], bevel=1.6, bevel_segments=2, parent=root)
            add_box(f"Climber_PodYw1_{sx}_{sy}", (ix, wy, hz), (px, py - oy / 2 + wy / 2, 0),
                    mat=mats["clad"], bevel=1.4, bevel_segments=2, parent=root)
            add_box(f"Climber_PodYw2_{sx}_{sy}", (ix, wy, hz), (px, py + oy / 2 - wy / 2, 0),
                    mat=mats["clad"], bevel=1.4, bevel_segments=2, parent=root)
            if not detailed:
                add_box(f"Climber_PodCap_{sx}_{sy}", (ox + 0.6, oy + 0.6, 2.0), (px, py, 15.6),
                        mat=mats["dark"], parent=root)
                add_box(f"Climber_Flap_{sx}_{sy}", (2.8, 14, 26), (px + sx * 10.5, py, -27),
                        rot=(0, sx * 0.1, 0), mat=mats["clad_warm"], bevel=1.0, parent=root)
                # 简化维护机同样压低导向舱高度
                for o in [o for o in bpy.data.objects if o.name not in before_pod]:
                    o.location.z = o.location.z * 0.85 - 1.8
                    o.scale.z *= 0.85
                continue

            for cx2 in (-1, 1):
                for cy2 in (-1, 1):
                    add_box(f"Climber_PodCorner_{sx}_{sy}_{cx2}_{cy2}", (1.8, 1.8, hz + 0.6),
                            (px + cx2 * (ox / 2 - 0.6), py + cy2 * (oy / 2 - 0.6), 0),
                            mat=mats["steel"], parent=root)
            for cx2 in (-1, 1):
                add_box(f"Climber_PodTopX_{sx}_{sy}_{cx2}", (ox + 0.4, 4.0, 2.4),
                        (px, py + cx2 * (oy / 2 - 2.0), 15.6), mat=mats["clad"], bevel=0.8, parent=root)
            add_box(f"Climber_PodTopY_{sx}_{sy}", (7.0, 7.2, 2.0), (px, py + sy * 6.4, 15.5),
                    mat=mats["clad"], parent=root)
            add_ring(f"Climber_PodDish_{sx}_{sy}", 8.0, 5.85, 15.2, 17.0, mats["dark"],
                     segments=24, loc=(px, py, 0), parent=root)
            add_ring(f"Climber_PodDishInner_{sx}_{sy}", 5.85, 5.35, 15.4, 16.6, mats["steel"],
                     segments=24, loc=(px, py, 0), parent=root)
            for cx2 in (-1, 1):
                for cy2 in (-1, 1):
                    add_box(f"Climber_PodBrass_{sx}_{sy}_{cx2}_{cy2}", (2.4, 2.4, 1.2),
                            (px + cx2 * 7.4, py + cy2 * 7.4, 17.0), mat=mats["brass"], parent=root)
            dx = px - sx * 3.0
            dy = py - sy * 3.2
            add_cyl(f"Climber_PodDrum_{sx}_{sy}", 4.1, 8.5, (dx, dy, 20.6), mat=mats["clad"], segments=18, parent=root)
            add_cyl(f"Climber_PodDrumCap_{sx}_{sy}", 3.3, 1.2, (dx, dy, 25.0), mat=mats["dark"], segments=18, parent=root)
            add_ring(f"Climber_PodDrumBand_{sx}_{sy}", 4.4, 4.05, 18.4, 19.6, mats["steel"],
                     segments=18, loc=(dx, dy, 0), parent=root)
            add_ring(f"Climber_PodDrumBand2_{sx}_{sy}", 4.4, 4.05, 22.4, 23.4, mats["steel"],
                     segments=18, loc=(dx, dy, 0), parent=root)
            add_strut(f"Climber_HoseA_{sx}_{sy}", (dx - sx * 2.5, dy - sy * 1.0, 23.6),
                      (sx * 10.0, sy * 7.0, 11.4), 1.05, mats["dark"], segments=8, parent=root)
            add_strut(f"Climber_HoseB_{sx}_{sy}", (dx - sx * 1.0, dy - sy * 2.0, 19.0),
                      (sx * 12.5, sy * 8.0, 12.0), 0.85, mats["steel"], segments=8, parent=root)
            # 外侧 X 面：白色装甲板 + 竖向椭圆槽 + 机械凹舱（参考 33/34）
            oxf = px + sx * (ox / 2 + 0.35)
            add_box(f"Climber_PodOuterPlate_{sx}_{sy}", (1.1, 18.0, 27.0), (oxf, py, 0),
                    mat=mats["clad"], bevel=0.6, parent=root)
            add_box(f"Climber_PodSlotPanel_{sx}_{sy}", (1.2, 6.5, 15.0),
                    (oxf + sx * 0.55, py + sy * 5.6, 3.0), mat=mats["clad_warm"], bevel=0.5, parent=root)
            add_box(f"Climber_PodSlot_{sx}_{sy}", (1.1, 2.6, 9.5),
                    (oxf + sx * 0.95, py + sy * 5.6, 3.4), mat=mats["dark"], bevel=0.7, parent=root)
            add_box(f"Climber_PodHandle_{sx}_{sy}", (1.2, 1.2, 3.6),
                    (oxf + sx * 0.85, py + sy * 5.6, -5.6), mat=mats["steel"], parent=root)
            add_box(f"Climber_PodBayFrame_{sx}_{sy}", (1.4, 9.2, 17.5),
                    (oxf + sx * 0.5, py - sy * 4.6, 0.6), mat=mats["clad_warm"], bevel=0.5, parent=root)
            add_box(f"Climber_PodBay_{sx}_{sy}", (0.9, 7.6, 15.5),
                    (oxf + sx * 1.0, py - sy * 4.6, 0.6), mat=mats["dark"], parent=root)
            bx = oxf + sx * 1.45
            add_strut(f"Climber_PodBayStrutA_{sx}_{sy}", (bx, py - sy * 4.6 - 3.2, 6.4),
                      (bx, py - sy * 4.6 + 3.2, -5.2), 0.65, mats["steel"], segments=6, parent=root)
            add_strut(f"Climber_PodBayStrutB_{sx}_{sy}", (bx, py - sy * 4.6 + 3.2, 6.4),
                      (bx, py - sy * 4.6 - 3.2, -5.2), 0.65, mats["steel"], segments=6, parent=root)
            add_box(f"Climber_PodBayBox_{sx}_{sy}", (1.0, 3.0, 4.0),
                    (bx + sx * 0.2, py - sy * 4.0, -2.0), mat=mats["steel"], parent=root)
            gy = py + sy * (oy / 2 + 0.35)
            add_box(f"Climber_PodSideSlot_{sx}_{sy}", (3.4, 1.2, 11.0), (px, gy, 2.2), mat=mats["dark"],
                    bevel=0.6, parent=root)
            add_box(f"Climber_PodPlateA_{sx}_{sy}", (7.5, 1.1, 4.2), (px - sx * 4.0, gy, -5.0),
                    mat=mats["clad_warm"], bevel=0.5, parent=root)
            add_box(f"Climber_PodSkirt_{sx}_{sy}", (9.0, 10.0, 7.0), (px - sx * 3.0, py, -18.0),
                    mat=mats["clad_warm"], bevel=1.2, parent=root)
            add_box(f"Climber_PodNozzle_{sx}_{sy}", (6.0, 6.0, 3.0), (px - sx * 3.0, py, -22.3),
                    mat=mats["dark"], bevel=0.8, parent=root)
            add_box(f"Climber_PodFlamePort_{sx}_{sy}", (3.6, 3.6, 1.0), (px - sx * 3.0, py, -24.1),
                    mat=mats["glow_warm"], parent=root)
            fxp = px + sx * (ox / 2 + 1.2)
            add_box(f"Climber_Flap_{sx}_{sy}", (2.8, 15.0, 27.0), (fxp, py, -27.0),
                    rot=(0, sx * 0.10, 0), mat=mats["clad"], bevel=1.2, parent=root)
            add_box(f"Climber_FlapEdge_{sx}_{sy}", (0.5, 15.4, 27.2), (fxp + sx * 1.58, py, -27.0),
                    rot=(0, sx * 0.10, 0), mat=mats["steel"], parent=root)
            add_box(f"Climber_FlapDark_{sx}_{sy}", (0.6, 2.4, 20.0), (fxp + sx * 1.0, py + sy * 4.6, -25.0),
                    rot=(0, sx * 0.10, 0), mat=mats["dark"], parent=root)
            add_strut(f"Climber_FlapStrut_{sx}_{sy}", (px - sx * 1.0, py, -16.5),
                      (fxp - sx * 0.8, py, -37.5), 1.0, mats["steel"], segments=6, parent=root)
            add_box(f"Climber_PodArmTop_{sx}_{sy}", (8.0, 5.0, 3.2), (sx * 17.0, sy * 11.0, 8.5),
                    mat=mats["dark"], parent=root)
            add_box(f"Climber_PodArmMid_{sx}_{sy}", (6.0, 4.6, 5.0), (sx * 16.0, sy * 12.2, 1.5),
                    mat=mats["steel"], parent=root)
            add_box(f"Climber_PodArmLow_{sx}_{sy}", (7.0, 4.2, 4.2), (sx * 16.5, sy * 12.0, -6.0),
                    mat=mats["dark"], parent=root)
            add_strut(f"Climber_PodArmDiag_{sx}_{sy}", (sx * 15.0, sy * 10.5, 9.5),
                      (px - sx * 4.0, py - sy * 3.0, 15.0), 1.0, mats["dark"], segments=6, parent=root)
            # 曲线软管（鼓形接口 → 机身顶甲板）
            add_hose(f"Climber_HoseCurveA_{sx}_{sy}",
                     [(dx - sx * 1.6, dy - sy * 0.8, 24.2),
                      (px - sx * 5.0, py - sy * 1.2, 20.5),
                      (sx * 13.5, sy * 7.6, 12.8)], 0.62, mats["dark"], parent=root)
            add_hose(f"Climber_HoseCurveB_{sx}_{sy}",
                     [(dx - sx * 0.4, dy - sy * 1.8, 21.0),
                      (px - sx * 6.5, py - sy * 3.0, 16.0),
                      (sx * 12.0, sy * 8.2, 12.3)], 0.42, mats["steel"], parent=root)
            # 顶部小型作业灯 / 传感器
            add_box(f"Climber_PodLamp_{sx}_{sy}", (2.2, 1.4, 1.2), (px + sx * 5.0, py + sy * 7.2, 12.5),
                    mat=mats["glow_cool"], parent=root)
            add_cyl(f"Climber_PodSensor_{sx}_{sy}", 1.3, 3.0, (px - sx * 7.0, py + sy * 5.0, 12.8),
                    mat=mats["steel"], segments=10, parent=root)
            # 扰流板铰链与加强筋
            add_cyl(f"Climber_FlapHinge_{sx}_{sy}", 1.1, 15.4, (fxp, py, -14.2),
                    rot=(math.pi / 2, 0, 0), mat=mats["dark"], segments=10, parent=root)
            for rf in (-4.6, 0.0, 4.6):
                add_box(f"Climber_FlapRib_{sx}_{sy}_{rf}", (0.9, 1.0, 22.0),
                        (fxp + sx * 1.5, py + rf, -27.0), rot=(0, sx * 0.10, 0),
                        mat=mats["clad_warm"], parent=root)

            # 压低导向舱整体高度（顶部与舱体顶甲板基本齐平，突出主舱与顶甲板）
            for o in [o for o in bpy.data.objects if o.name not in before_pod]:
                o.location.z = o.location.z * 0.85 - 1.8
                o.scale.z *= 0.85

    if detailed:
        # ---- 四面 SEV-03 编号 ----
        label_specs = [
            ("PX", (25.95, 1.4, -2.6), (math.pi / 2, 0, math.pi / 2), 2.8),
            ("NX", (-25.95, -1.4, -2.6), (math.pi / 2, 0, -math.pi / 2), 2.8),
            ("PY", (0, 14.35, -4.4), (math.pi / 2, 0, math.pi), 2.5),
            ("NY", (0, -14.35, -4.4), (math.pi / 2, 0, 0), 2.5),
        ]
        for tag, loc, rot, sz in label_specs:
            curve = bpy.data.curves.new(f"Climber_Label_{tag}", type="FONT")
            curve.body = "SEV-03"
            curve.size = sz
            curve.extrude = 0.14
            curve.align_x = "CENTER"
            label = bpy.data.objects.new(f"Climber_Label_{tag}", curve)
            label.location = loc
            label.rotation_euler = rot
            curve.materials.append(mats["steel"])
            link(label, "STRUCTURE")
            label.parent = root
        # 小型喷涂编号/警示标
        for tag, body, loc, rot, sz, mat in [
            ("Roof", "SEV-03", (14.8, 0.0, 12.32), (0, 0, math.pi / 2), 2.0, mats["steel"]),
            ("Pod03", "03", (25.95, 14.6, 5.0), (math.pi / 2, 0, math.pi / 2), 2.0, mats["dark"]),
        ]:
            cu = bpy.data.curves.new(f"Climber_Decal_{tag}", type="FONT")
            cu.body = body
            cu.size = sz
            cu.extrude = 0.08
            cu.align_x = "CENTER"
            ob = bpy.data.objects.new(f"Climber_Decal_{tag}", cu)
            ob.location = loc
            ob.rotation_euler = rot
            cu.materials.append(mat)
            link(ob, "STRUCTURE")
            ob.parent = root
    return root


def build_climbers(mats):
    s = SCALE
    proto = build_climber(mats, detailed=True)
    proto.location = (0, 0, 150)
    proto.name = "Climber_Main"

    # 8 部塔外维护升降机：简化模型（共享网格数据，按比例缩小）
    proto_maint = build_climber(mats, detailed=False)
    proto_maint.name = "Climber_MaintProto"
    heights = [240, 380, 520, 680, 300, 460, 600, 780]
    for i, h in enumerate(heights):
        k = i % 3
        ang = (90 + k * 120 + (18 if i % 2 else -18)) * RAD
        r = s["tower_ring"] + s["tower_bottom_half"] + 34
        holder = bpy.data.objects.new(f"Climber_Maint_{i}", None)
        holder.location = (r * math.cos(ang), r * math.sin(ang), h)
        holder.rotation_euler = (0, 0, ang + math.pi / 2)
        link(holder, "STRUCTURE")
        for child in list(proto_maint.children):
            dup = child.copy()
            dup.name = f"Maint{i}_{child.name}"
            dup.data = child.data
            dup.parent = holder
            dup.scale = (child.scale.x * 0.58, child.scale.y * 0.58, child.scale.z * 0.58)
            link(dup, "STRUCTURE")
    for child in list(proto_maint.children):
        bpy.data.objects.remove(child, do_unlink=True)
    bpy.data.objects.remove(proto_maint, do_unlink=True)


# ----------------------------------------------------------------------------
# 发射夹臂（三向大臂，铰接于基座，可外旋释放）
# ----------------------------------------------------------------------------

def build_launch_arms(mats):
    pivots = []
    for k in range(3):
        a = (30 + k * 120) * RAD
        px, py = 142 * math.cos(a), 142 * math.sin(a)
        pivot = bpy.data.objects.new(f"LaunchArmPivot_{k}", None)
        pivot.location = (px, py, 26)
        pivot.rotation_euler = (0, 0, a + math.pi)  # 局部 +X 指向中心
        pivot["base_rot_z"] = a + math.pi
        link(pivot, "STRUCTURE")
        pivots.append(pivot)

        # 主斜撑（从底座铰点到轿厢四角吸盘舱外侧夹持位）
        add_bar(f"LaunchArm_{k}_Main", (0, 0, 6), (86, 0, 120), 10, 10, mats["steel"],
                bevel=1.5, parent=pivot)
        add_bar(f"LaunchArm_{k}_Face", (8, -6.0, 12), (82, -6.0, 116), 5, 4, mats["clad"], parent=pivot)
        add_bar(f"LaunchArm_{k}_Accent", (32, 0, 56), (58, 0, 86), 10.5, 10.5, mats["accent"], parent=pivot)
        # 副支撑与液压杆
        add_bar(f"LaunchArm_{k}_Sub", (0, 6, 4), (82, 6, 30), 5, 6, mats["dark"], parent=pivot)
        add_strut(f"LaunchArm_{k}_Piston", (30, -6, 22), (70, -6, 96), 4.2, mats["clad_warm"],
                  segments=12, parent=pivot)
        add_strut(f"LaunchArm_{k}_PistonRod", (64, -6, 86), (78, -6, 112), 2.4, mats["steel"],
                  segments=10, parent=pivot)
        add_box(f"LaunchArm_{k}_Hinge", (22, 20, 18), (0, 0, 0), mat=mats["dark"], bevel=2.0, parent=pivot)
        # 夹爪端（围绕轿厢吸盘舱外角）
        add_box(f"LaunchArm_{k}_Clamp", (15, 26, 26), (92, 0, 122), mat=mats["dark"], bevel=2.0, parent=pivot)
        add_box(f"LaunchArm_{k}_ClampFace", (3.6, 20, 18), (100.6, 0, 122), mat=mats["clad"], bevel=1.0, parent=pivot)
        add_box(f"LaunchArm_{k}_ClampLight", (2.2, 16, 3), (103.0, 0, 131), mat=mats["glow_warm"], parent=pivot)
        add_box(f"LaunchArm_{k}_Base", (18, 24, 10), (px, py, 28), rot=(0, 0, a), mat=mats["dark"], bevel=1.5)
    return pivots


# ----------------------------------------------------------------------------
# 同步轨道船坞（参考 47：密集环桁架 + 竖向白翼板 + 中央塔 + 太阳翼）
# ----------------------------------------------------------------------------

def build_station(mats):
    s = SCALE
    Z = s["station_z"]

    # 中央开放竖井：8 根方位立柱 + 上下环梁
    for i in range(8):
        a = i * 45.0 * RAD
        add_box(f"Station_ShaftColumn_{i}", (7, 7, 84), (58 * math.cos(a), 58 * math.sin(a), Z),
                rot=(0, 0, a), mat=mats["steel"], bevel=1.0)
    add_ring("Station_ShaftRingTop", 68, 52, Z + 34, Z + 43, mats["steel"])
    add_ring("Station_ShaftRingBase", 68, 52, Z - 43, Z - 34, mats["dark"])
    add_ring("Station_ShaftGlow", 61, 58, Z + 20, Z + 24, mats["glow_cool"])

    # 主环 / 内环 / 上环 / 外环桁架（多层环）
    add_ring("Station_MainRing", 298, 262, Z - 9, Z + 9, mats["steel"], segments=72)
    add_ring("Station_MainRingTop", 294, 270, Z + 9, Z + 15, mats["clad_warm"], segments=72)
    add_ring("Station_InnerRing", 232, 212, Z - 6, Z + 6, mats["clad_warm"], segments=64)
    add_ring("Station_UpperRing", 288, 272, Z + 30, Z + 38, mats["clad"], segments=72)
    add_ring("Station_OuterTruss", 336, 326, Z - 5, Z + 5, mats["dark"], segments=72)
    add_ring("Station_RailOuter", 354, 348, Z + 16, Z + 22, mats["steel"], segments=72)
    add_ring("Station_GlowRing", 262, 258, Z - 3, Z + 3, mats["glow_cool"], segments=72)
    add_ring("Station_OuterGlow", 337, 335, Z + 4, Z + 8, mats["glow_warm"], segments=72)

    # 环间短立柱与斜撑（外环到主环）
    for i in range(24):
        a = i * 15.0 * RAD
        rx, ry = 330 * math.cos(a), 330 * math.sin(a)
        add_box(f"Station_RailPost_{i}", (4, 4, 14), (rx, ry, Z + 12), rot=(0, 0, a), mat=mats["steel"])
        add_strut(f"Station_OuterDiag_{i}", (300 * math.cos(a), 300 * math.sin(a), Z + 8),
                  (330 * math.cos(a + 0.12), 330 * math.sin(a + 0.12), Z + 18), 1.2, mats["dark"], segments=5)

    # 8 根径向主梁（带桁架腹杆）
    for i in range(8):
        a = i * 45.0 * RAD
        r_mid = (66 + 294) / 2
        add_box(f"Station_Beam_{i}", (228, 8, 9), (r_mid * math.cos(a), r_mid * math.sin(a), Z),
                rot=(0, 0, a), mat=mats["dark"])
        add_box(f"Station_BeamTop_{i}", (200, 4, 4), (r_mid * math.cos(a), r_mid * math.sin(a), Z + 10),
                rot=(0, 0, a), mat=mats["clad_warm"])
        for rr in (100, 160, 220, 270):
            add_box(f"Station_BeamNode_{i}_{rr}", (5, 12, 12),
                    (rr * math.cos(a), rr * math.sin(a), Z + 4), rot=(0, 0, a), mat=mats["steel"])
    # 8 根次级径向撑（22.5° 偏移）
    for i in range(8):
        a = (i * 45.0 + 22.5) * RAD
        add_box(f"Station_BeamSecondary_{i}", (150, 4, 5),
                (210 * math.cos(a), 210 * math.sin(a), Z + 20), rot=(0, 0, a), mat=mats["steel"])

    # 12 个环上舱段（白色主舱 + 深色底座 + 顶盖 + 窗灯 + 设备）
    for i in range(12):
        a = (i * 30.0 + 15.0) * RAD
        r = 277
        cx, cy = r * math.cos(a), r * math.sin(a)
        rot = (0, 0, a + math.pi / 2)
        add_box(f"Station_ModuleBase_{i}", (36, 48, 10), (cx, cy, Z - 2), rot=rot, mat=mats["dark"])
        add_box(f"Station_Module_{i}", (32, 44, 26), (cx, cy, Z + 14), rot=rot, mat=mats["clad"],
                bevel=2.5, bevel_segments=2)
        add_box(f"Station_ModuleRoof_{i}", (24, 30, 4), (cx, cy, Z + 29), rot=rot, mat=mats["steel"])
        add_box(f"Station_ModuleWin_{i}", (20, 1.8, 4.2), (r * 0.94 * math.cos(a), r * 0.94 * math.sin(a), Z + 17),
                rot=rot, mat=mats["glow_warm"])
        add_box(f"Station_ModuleWinOut_{i}", (16, 1.8, 3.4),
                ((r + 16.5) * math.cos(a), (r + 16.5) * math.sin(a), Z + 14), rot=rot, mat=mats["glow_cool"])
        add_box(f"Station_ModuleGreeble_{i}", (12, 18, 6),
                (cx + 6 * math.cos(a + math.pi / 2), cy + 6 * math.sin(a + math.pi / 2), Z + 33),
                rot=rot, mat=mats["dark"])

    # 8 个泊位（带对接臂）
    for i in range(8):
        a = (i * 45.0 + 22.5) * RAD
        r = 322
        cx, cy = r * math.cos(a), r * math.sin(a)
        rot = (0, 0, a + math.pi / 2)
        add_box(f"Station_Dock_{i}", (22, 28, 18), (cx, cy, Z), rot=rot, mat=mats["dark"], bevel=1.5)
        add_box(f"Station_DockArm_{i}", (12, 10, 10), ((r + 18) * math.cos(a), (r + 18) * math.sin(a), Z),
                rot=rot, mat=mats["steel"], bevel=1.0)
        add_box(f"Station_DockLight_{i}", (8, 2.0, 3.0),
                ((r + 26) * math.cos(a), (r + 26) * math.sin(a), Z), rot=rot, mat=mats["glow_cool"])

    # 四组太阳翼（更长、带边框与 4 块子板）
    for i in range(4):
        a = (i * 90.0 + 45.0) * RAD
        ca, sa = math.cos(a), math.sin(a)
        r0, r1 = 330, 660
        r_mid = (r0 + r1) / 2
        add_box(f"Station_SolarBoom_{i}", (r1 - r0, 6, 6), (r_mid * ca, r_mid * sa, Z + 18), rot=(0, 0, a), mat=mats["steel"])
        add_box(f"Station_SolarHinge_{i}", (14, 22, 14), (r0 * ca, r0 * sa, Z + 18), rot=(0, 0, a), mat=mats["clad_warm"], bevel=1.5)
        for offset in (-34, 34):
            # 子板主面（深蓝电池板）+ 四周细边框条（不遮挡板面）
            px = r_mid * ca - sa * offset
            py = r_mid * sa + ca * offset
            add_box(f"Station_SolarPanel_{i}_{offset}", (r1 - r0 - 10, 62, 2.4), (px, py, Z + 18),
                    rot=(0, 0, a), mat=mats["solar"])
            for edge in (-33.5, 33.5):
                ex = r_mid * ca - sa * (offset + edge)
                ey = r_mid * sa + ca * (offset + edge)
                add_box(f"Station_SolarRail_{i}_{offset}_{edge}", (r1 - r0 - 4, 3.0, 3.4),
                        (ex, ey, Z + 18), rot=(0, 0, a), mat=mats["clad_warm"])
            for rr_edge in (r0 + 6, r1 - 6):
                ex = rr_edge * ca - sa * offset
                ey = rr_edge * sa + ca * offset
                add_box(f"Station_SolarEnd_{i}_{offset}_{rr_edge}", (3.0, 66, 3.4),
                        (ex, ey, Z + 18), rot=(0, 0, a), mat=mats["clad_warm"])
            for kk in range(4):
                rr = r0 + 45 + kk * 85
                add_box(f"Station_SolarRib_{i}_{offset}_{kk}", (1.4, 61, 2.9),
                        (rr * ca - sa * offset, rr * sa + ca * offset, Z + 19.4), rot=(0, 0, a), mat=mats["steel"])

    # 竖向白翼板（主环上方左右两片 + 下方两片，参考 47）
    for sign in (-1, 1):
        px = sign * 92
        add_box(f"Station_WingUpper_{sign}", (4, 36, 190), (px, 0, Z + 118), mat=mats["clad"], bevel=1.5)
        add_box(f"Station_WingUpperFrame1_{sign}", (6, 40, 5), (px, 0, Z + 212), mat=mats["steel"])
        add_box(f"Station_WingUpperFrame2_{sign}", (6, 40, 5), (px, 0, Z + 26), mat=mats["steel"])
        for zz in range(-80, 90, 34):
            add_box(f"Station_WingRibU_{sign}_{zz}", (5, 38, 2.2), (px, 0, Z + 118 + zz), mat=mats["steel"])
        add_box(f"Station_WingLower_{sign}", (4, 30, 130), (px, 0, Z - 78), mat=mats["clad_warm"], bevel=1.5)
        add_box(f"Station_WingLowerFrame_{sign}", (6, 34, 5), (px, 0, Z - 142), mat=mats["steel"])
        # 连接梁
        add_box(f"Station_WingBraceU_{sign}", (44, 12, 8), (px - sign * 22, 0, Z + 60), mat=mats["dark"])
        add_box(f"Station_WingBraceL_{sign}", (44, 12, 8), (px - sign * 22, 0, Z - 30), mat=mats["steel"])

    # 中央开放竖井：不设实心芯柱，轿厢可沿缆索穿过竖井并停靠顶部对接口上方
    add_ring("Station_ShaftMidRing1", 69, 53, Z - 12, Z - 4, mats["dark"])
    add_ring("Station_ShaftMidRing2", 69, 53, Z + 12, Z + 20, mats["clad_warm"])
    for i in range(4):
        a = (i * 90.0 + 45.0) * RAD
        add_box(f"Station_ShaftRail_{i}", (4.5, 4.5, 180), (58 * math.cos(a), 58 * math.sin(a), Z - 110),
                rot=(0, 0, a), mat=mats["steel"])
    # 顶部对接口改为中空对接口环（内径 52 供轿厢穿过，停靠在其上方）
    add_ring("Station_TopDockCollar", 72, 52, Z + 46, Z + 62, mats["clad"])
    add_ring("Station_TopDockCollarBand", 75, 70, Z + 48, Z + 60, mats["steel"])
    add_ring("Station_TopDockGlow", 64, 58, Z + 62, Z + 66, mats["glow_cool"])
    add_ring("Station_TopDockLip", 76, 66, Z + 62, Z + 68, mats["dark"])
    for i in range(8):
        a = (i * 45.0 + 22.5) * RAD
        add_box(f"Station_DockBeacon_{i}", (6, 6, 6), (74 * math.cos(a), 74 * math.sin(a), Z + 64),
                mat=mats["beacon"])
    # 顶部天线移至外环侧向
    add_cyl("Station_SideMast", 5, 90, (210, 0, Z + 85), mat=mats["steel"], segments=12)
    add_box("Station_SideBeacon", (8, 8, 8), (210, 0, Z + 134), mat=mats["beacon"])
    # 碟形天线
    add_cyl("Station_Dish", 26, 9, (152, 0, Z + 70), rot=(0, 0.5, 0), mat=mats["clad_warm"], segments=22, radius2=4)
    add_cyl("Station_DishMast", 3.2, 52, (152, 0, Z + 48), mat=mats["steel"], segments=10)

    # 外部导轨塔/下部塔架与斜拉索（从环向下延伸）
    add_box("Station_RailTower", (16, 16, 200), (0, -318, Z - 80), mat=mats["dark"], bevel=1.5)
    for dz in range(-160, 40, 38):
        add_box(f"Station_RailTowerBand_{dz}", (20, 20, 5), (0, -318, Z + dz), mat=mats["steel"])
    add_box("Station_RailTowerLight", (7, 7, 5), (0, -318, Z + 28), mat=mats["glow_cool"])
    # 从主环向下四根斜拉索到中央塔下部
    for i in range(4):
        a = (i * 90.0 + 45.0) * RAD
        add_strut(f"Station_Stay_{i}", (286 * math.cos(a), 286 * math.sin(a), Z - 8),
                  (60 * math.cos(a), 60 * math.sin(a), Z - 190), 1.6, mats["cable"], segments=6)
        add_strut(f"Station_StayUp_{i}", (278 * math.cos(a), 278 * math.sin(a), Z + 30),
                  (64 * math.cos(a), 64 * math.sin(a), Z + 66), 1.2, mats["cable"], segments=6)

    # 四组外伸长臂/传感器
    for i in range(4):
        a = (i * 90.0 + 20.0) * RAD
        add_strut(f"Station_Outrigger_{i}", (300 * math.cos(a), 300 * math.sin(a), Z + 4),
                  (420 * math.cos(a), 420 * math.sin(a), Z + 10), 3.0, mats["steel"], segments=8)
        add_box(f"Station_OutriggerTip_{i}", (10, 10, 10), (425 * math.cos(a), 425 * math.sin(a), Z + 10),
                mat=mats["beacon"])


# ----------------------------------------------------------------------------
# 配重端
# ----------------------------------------------------------------------------

def build_weight(mats):
    s = SCALE
    Z = s["weight_z"]

    # 中空锥台壳体（外径上小下大更接近锥台）
    add_ring("Weight_Shell", 292, 246, Z - 66, Z + 66, mats["clad"], segments=64)
    add_ring("Weight_InnerDark", 246, 238, Z - 70, Z + 70, mats["dark"], segments=64)
    # 外壳环带
    for dz, ro, ri in ((60, 300, 290), (-60, 300, 290), (0, 298, 290)):
        add_ring(f"Weight_Band_{dz}", ro, ri, Z + dz - 4, Z + dz + 4, mats["steel"], segments=64)
    # 白色分段外覆板（8 块，留出深色缝）
    for i in range(8):
        a = (i * 45.0 + 22.5) * RAD
        add_box(f"Weight_Panel_{i}", (82, 5, 92), (289 * math.cos(a), 289 * math.sin(a), Z),
                rot=(0, 0, a + math.pi / 2), mat=mats["clad"], bevel=1.5)
    # 竖向肋（暗色）
    for i in range(16):
        a = i * 22.5 * RAD
        add_box(f"Weight_Rib_{i}", (5, 12, 140), (294 * math.cos(a), 294 * math.sin(a), Z),
                rot=(0, 0, a + math.pi / 2), mat=mats["steel"], bevel=1.0)
    # 窗灯环带（上下两圈）
    for i in range(36):
        a = i * 10.0 * RAD
        for zi in (30.0, -30.0):
            add_box(f"Weight_Window_{i}_{zi}", (10, 3.2, 4.6),
                    (296.5 * math.cos(a), 296.5 * math.sin(a), Z + zi),
                    rot=(0, 0, a + math.pi / 2), mat=mats["glow_warm"] if i % 3 else mats["glow_cool"])

    # 顶部环形平台 + 辐条 + 中央枢纽
    add_ring("Weight_Platform", 350, 308, Z + 68, Z + 78, mats["dark"], segments=72)
    add_ring("Weight_PlatformDeck", 342, 310, Z + 78, Z + 82, mats["clad_warm"], segments=72)
    add_ring("Weight_PlatformEdge", 353, 348, Z + 76, Z + 82, mats["glow_cool"], segments=72)
    for i in range(6):
        a = (i * 60.0 + 30.0) * RAD
        add_box(f"Weight_TopSpoke_{i}", (240, 9, 8), (212 * math.cos(a), 212 * math.sin(a), Z + 72),
                rot=(0, 0, a), mat=mats["steel"])
        add_box(f"Weight_TopSpokeTruss_{i}", (225, 3, 3), (212 * math.cos(a), 212 * math.sin(a), Z + 86),
                rot=(0, 0, a), mat=mats["clad_warm"])
    add_cyl("Weight_TopHub", 74, 36, (0, 0, Z + 84), mat=mats["dark"], segments=32)
    add_ring("Weight_TopHubRing", 80, 70, Z + 101, Z + 107, mats["glow_cool"])
    add_cyl("Weight_TopMast", 13, 130, (0, 0, Z + 164), mat=mats["steel"], segments=18)
    add_ring("Weight_TopMastRing1", 24, 13, Z + 196, Z + 205, mats["clad_warm"])
    add_ring("Weight_TopMastRing2", 20, 13, Z + 236, Z + 244, mats["dark"])
    add_box("Weight_TopBeacon", (10, 10, 10), (0, 0, Z + 234), mat=mats["beacon"])
    for i in range(4):
        a = (i * 90.0 + 20.0) * RAD
        add_cyl(f"Weight_AntennaMast_{i}", 4, 82, (256 * math.cos(a), 256 * math.sin(a), Z + 118),
                mat=mats["steel"], segments=10)
        add_box(f"Weight_AntennaBeacon_{i}", (8, 8, 8), (256 * math.cos(a), 256 * math.sin(a), Z + 164), mat=mats["beacon"])

    # 三向支撑梁
    for i in range(3):
        a = (90 + i * 120) * RAD
        add_box(f"Weight_Beam_{i}", (68, 14, 14), (154 * math.cos(a), 154 * math.sin(a), Z - 82),
                rot=(0, 0, a), mat=mats["steel"])
        add_box(f"Weight_BeamAccent_{i}", (20, 15, 15), (120 * math.cos(a), 120 * math.sin(a), Z - 82),
                rot=(0, 0, a), mat=mats["accent"])

    # 中央对接盘与下部蜂窝结构
    add_cyl("Weight_DockDisc", 76, 16, (0, 0, Z - 88), mat=mats["dark"], segments=36)
    add_cyl("Weight_DockGlow", 46, 3, (0, 0, Z - 97), mat=mats["glow_cool"], segments=32)
    add_ring("Weight_DockRing", 60, 48, Z - 104, Z - 96, mats["clad_warm"], segments=36)
    add_ring("Weight_UnderRing", 200, 190, Z - 112, Z - 104, mats["steel"], segments=48)

    # 四组外侧接收架与航标
    for i in range(4):
        a = (i * 90.0 + 45.0) * RAD
        r = 374
        cx, cy = r * math.cos(a), r * math.sin(a)
        rot = (0, 0, a + math.pi / 2)
        add_box(f"Weight_Receiver_{i}", (30, 22, 58), (cx, cy, Z + 14), rot=rot, mat=mats["accent"], bevel=2.0)
        add_box(f"Weight_ReceiverFrame_{i}", (34, 8, 62), (cx, cy, Z + 14), rot=rot, mat=mats["dark"])
        add_box(f"Weight_ReceiverLight_{i}", (6, 23, 32), ((r + 16) * math.cos(a), (r + 16) * math.sin(a), Z + 14),
                rot=rot, mat=mats["glow_cool"])
        add_cyl(f"Weight_ReceiverMast_{i}", 4.5, 34, (cx, cy, Z + 58), mat=mats["steel"], segments=10)
        add_box(f"Weight_Beacon_{i}", (9, 9, 9), (cx, cy, Z + 78), mat=mats["beacon"])


# ----------------------------------------------------------------------------
# 灯光与相机
# ----------------------------------------------------------------------------

def build_lights(theme):
    az, el = theme["sun_az"] * RAD, theme["sun_el"] * RAD
    sun_data = bpy.data.lights.new("Sun", "SUN")
    sun_data.energy = theme["sun_energy"]
    sun_data.color = theme["sun_color"]
    sun_data.angle = 0.045
    sun = bpy.data.objects.new("Sun", sun_data)
    sun.rotation_euler = (math.pi / 2 - el, 0.0, math.pi / 2 - az)
    link(sun, "ENV")

    fill_data = bpy.data.lights.new("Fill", "SUN")
    fill_data.energy = theme["fill_energy"]
    fill_data.color = theme["fill_color"]
    fill_data.angle = 0.7
    fill = bpy.data.objects.new("Fill", fill_data)
    fill.rotation_euler = (math.pi / 3, 0.0, math.pi / 2 - az + math.pi * 0.85)
    link(fill, "ENV")

    # 夜间基座暖色点光
    if theme.get("stars"):
        for i, pos in enumerate([(180, -180, 60), (-200, 160, 70), (0, -260, 90), (120, 220, 50)]):
            ld = bpy.data.lights.new(f"BaseLight_{i}", "POINT")
            ld.energy = 32000.0 if theme.get("stars") and theme.get("sky_strength", 0.2) > 0.1 else 12000.0
            ld.color = (1.0, 0.66, 0.36)
            ld.shadow_soft_size = 12.0
            lo = bpy.data.objects.new(f"BaseLight_{i}", ld)
            lo.location = pos
            link(lo, "ENV")


def ensure_camera():
    cam_data = bpy.data.cameras.new("Camera")
    cam_data.clip_start = 1.0
    cam_data.clip_end = 2_000_000.0
    cam = bpy.data.objects.new("Camera", cam_data)
    link(cam, "CAMERA")
    bpy.context.scene.camera = cam
    return cam


def set_camera(cam, view_name, views):
    loc, target, lens = views[view_name]
    cam.location = Vector(loc)
    direction = Vector(target) - Vector(loc)
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens


# ----------------------------------------------------------------------------
# 总装
# ----------------------------------------------------------------------------

def build_scene(theme_name="dawn", detailed=True):
    theme = THEMES[theme_name]
    scene = reset_scene()
    build_world(scene, theme)
    mats = make_materials(theme, detailed=detailed)
    build_ocean(theme, detailed=detailed)
    build_earth(detailed=detailed)
    build_base(mats)
    build_towers(mats)
    build_cables(mats)
    build_climbers(mats)
    build_launch_arms(mats)
    build_station(mats)
    build_weight(mats)
    build_lights(theme)
    cam = ensure_camera()
    return scene, theme, cam


if __name__ == "__main__":
    scene, theme, cam = build_scene("dawn")
    out = os.path.join(HERE, "space_elevator.blend")
    bpy.ops.wm.save_as_mainfile(filepath=out)
    print("saved", out, "objects:", len(bpy.data.objects))
