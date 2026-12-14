# 视觉还原：三轮对照复核

这次以原图与固定视口渲染逐项对比，先找影响识别的剪影和结构，再处理近景和氛围。参考图与 3D 镜头未作标定，因此记录具体差异，不报没有测量依据的相似度百分比。网页未采用参考图作背景或模型贴图。

| 轮次 | 对照原图 | 基线差异与修改 | 实渲染复核 |
| --- | --- | --- | --- |
| 01：基地剪影 | [基座定稿](references/design-06.jpg)、[塔体细化](references/design-08.jpg)、[塔脚与环梁](references/design-11.jpg) | 原版塔身几乎全裸露，塔脚只有两根窄撑，引桥根部无明显上盖。重做成连续浅色塔皮与外露侧桁架、宽斜塔裙和浅色引桥廊道；补上柱头连接缆索的较高环梁。 | [修改前](../test-output/review/round-00/desktop-overview.png) · [本轮全景](../test-output/review/round-01/overview.png) |
| 02：运输舱与冰盾 | [三视造型](references/design-31.jpg)、[夹持单元细化](references/design-34.jpg)、[抱缆渲染](references/design-35.jpg)、[冰盾拆解](references/design-38.jpg)与[动图](references/design-39.gif) | 把棋盘式舱顶、方盒夹具和均布小面板改为连续深色折面顶盖、倒角浅色夹持箱、分组窗带、长侧板、金属连杆与导向轮。舱底新增可操作的格架、支杆与四片冷却翼，展开切到仰视检查。 | [轿厢](../test-output/review/round-02/cabin.png) · [冰盾](../test-output/review/round-02/shield.png) |
| 03：港区、海雾与多视角 | [基地海湾远景](references/design-06.jpg)、[基座主体](references/design-14.jpg)和 [`plate-03`](references/plate-03.png) | 降低规律波纹与硬地平线，加入不对称人工岸线、港池、护舷与作业船；修正环形甲板顶/侧法线、窄面拉伸纹理、斜裙板绕序及码头桩柱。在桌面、手机和舱底视角复核，不依赖一次固定构图。 | [最终全景](../test-output/review/final/overview.png) · [最终平台](../test-output/review/final/platform.png) · [最终舱底](../test-output/review/final/shield.png) · [手机](../test-output/review/final/mobile.png) |

## 修复与回归

- 舱底视角引入负仰角后，拉远可能使镜头进入海面以下；在缩放后根据距离动态约束极角，并以单测和 Chromium 连续缩远回归。
- WebGL 上下文丢失时恢复渲染循环、静态阴影与控件状态；用 `WEBGL_lose_context` 主动触发并等待恢复（扩展可用时）。
- 对方位/倍率读数、五个典型桌面与移动视锥、鼠标拖动、滚轮、键盘、预设、全屏、标注、夜航、冰盾开合、单指和双指操作执行回归。触屏测试发送真实 CDP 触点事件，而非模拟鼠标点击。
- 复现：`npm test`；`npm run build`；`TEST_URL=http://127.0.0.1:4180/ npm run test:browser`；`TEST_URL=http://127.0.0.1:4180/ node scripts/review-frames.mjs test-output/review/final`。

此记录的原始三轮未覆盖轨道站、配重、乘员舱和发射特效；后续新增的轨道站和发射演示见 [发射回放](FLIGHT.md)。当前公开图版不足以确定所有隐藏结构与尺寸；装甲分缝、远岸细节和冰盾机械行程仍是可解释的近似。
