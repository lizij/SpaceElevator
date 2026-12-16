/**
 * 太空电梯实验合集 —— 项目注册表（唯一扩展入口）
 *
 * 未来新增一个「agent + model」实验，只需：
 *   1. 把工程放到 projects/<Agent-Slug>/<Model-Slug>/
 *   2. 在本文件 PROJECTS 数组末尾追加一条元数据
 *   3. 运行 npm run build && npm run thumbs
 *
 * 字段说明：
 *   id            短 id（用于脚本内部标识、缩略图文件名）
 *   agent / model 首页徽章展示名（原始大小写）
 *   dir           相对 projects/ 的两级目录：[agentDir, modelDir]
 *   type          'vite'：npm install + npm run build；'static'：预构建静态包，只做拷贝+patch
 *   date          实验日期（YYYY-MM-DD，展示用）
 *   rounds        迭代轮次描述（展示用）
 *   stack         技术栈简述（展示用）
 *   highlights    首页卡片亮点（2-4 条）
 *   thumbShot     自动缩略图脚本使用的机位提示（扩展自定义时参考）
 *   entry         构建产物入口（相对项目根），默认 index.html
 *   extraEntries  需要一并注入返回按钮的其它 html（如结构 blockout 原型）
 *   exclude       构建汇总时从产物顶层剔除的文件名（如离线单文件 preview.html）
 */

export const PROJECTS = [
  {
    id: 'dsh',
    agent: 'DeepSeek Harness',
    model: 'DeepSeek V4.1 Flash 1017',
    dir: ['DeepSeek-Harness', 'DeepSeek-V4-1-Flash-1017'],
    type: 'vite',
    date: '2026-10-19',
    rounds: '12 轮自我迭代 + 最终评估',
    stack: 'React 18 · React Three Fiber 8 · Three.js 0.169 · Zustand · Vite 5',
    highlights: ['六层视图（全景/基座/轿厢/空间站/配重/内景）', '12 秒发射演示与电影/工程双模式', '216 根缆索、九部轿厢与可步入舱内景'],
    thumbShot: '基座全景默认机位',
    thumbQuery: '?intro=0&view=base',
    extraEntries: ['blockout.html'],
    readmeShots: [
      { file: 'overview', url: '?intro=0&view=orbit', wait: 9000 },
      { file: 'base', url: '?intro=0&view=base', wait: 9000 },
      { file: 'cabin', url: '?intro=0&view=cabin', wait: 9000 },
      { file: 'station', url: '?intro=0&view=station', wait: 9000 },
      { file: 'interior', url: '?intro=0&view=interior', wait: 9000 },
    ],
  },
  {
    id: 'opencode-ark-ds41',
    agent: 'OpenCode',
    model: 'DeepSeek V4.1 Flash 1017',
    dir: ['OpenCode', 'DeepSeek-V4-1-Flash-1017'],
    type: 'vite',
    date: '2026-10-20',
    rounds: '单轮交付 + Playwright 交互/移动端测试',
    stack: 'TypeScript · Three.js 0.186 · Vite 8（无框架）',
    highlights: ['基地 / 轨道双尺度场景', '点火升空追车镜头与晨昏/深夜切换', '程序化环境音、移动端竖屏标尺构图'],
    thumbShot: '基地全景默认机位',
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'base', click: '[data-preset="base"]', wait: 6000 },
      { file: 'car', click: '[data-preset="car"]', wait: 6000 },
      { file: 'orbit', actions: [['click', '[data-action="orbit"]', 3500], ['click', '[data-preset="station"]', 6000]] },
      { file: 'night', actions: [['click', '[data-action="theme"]', 1500], ['click', '[data-preset="base"]', 6000]] },
    ],
  },
  {
    id: 'gpt',
    agent: 'Trae',
    model: 'GPT 6 Astra',
    dir: ['Trae', 'GPT-6-Astra'],
    type: 'vite',
    date: '2026-10-20',
    rounds: 'Revision 04 · 31 轮设定图对照迭代',
    stack: 'TypeScript · Three.js 0.180 · Vite 7（无框架）',
    highlights: ['42 座乘员舱与四个舱内观察位', 'SSAO/SMAA 自研画质管线与黑块回归验证', '按官方图版逐项像素标定的轿厢/方舟/配重'],
    thumbShot: '总览机位 / 42% 航程轿厢',
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'base', click: '[data-view="base"]', wait: 7000 },
      { file: 'climber', click: '[data-view="climber"]', wait: 7000 },
      { file: 'station', click: '[data-view="station"]', wait: 7000 },
    ],
  },
  {
    id: 'evolving',
    agent: 'OpenCode',
    model: 'Seed-Evolving',
    dir: ['OpenCode', 'Seed-Evolving'],
    type: 'vite',
    date: '2026-10-19',
    rounds: '单轮交付',
    stack: 'TypeScript · Three.js 0.170 · Vite 5（无框架）',
    highlights: ['黄昏 god rays 体积光束与电影调色', '门式发射塔与三轿厢同时运行', '发射冲击波/蒸汽全屏演出、全局暂停'],
    thumbShot: '黄昏基地默认机位',
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'base', clickText: '.hotspot', 'text': '海上基地', wait: 7000 },
      { file: 'station', clickText: '.hotspot', 'text': '方舟空间站', wait: 8000 },
      { file: 'follow', click: '#btn-follow', wait: 9000 },
    ],
  },
  {
    id: 'op55',
    agent: 'Claude',
    model: 'Opus 5.5',
    dir: ['Claude', 'Opus-5-5'],
    type: 'static',
    date: '2026-10-21',
    rounds: 'AI 应用平台生成产物的离线归档',
    stack: 'React · Three.js（预构建包，零安装零构建）',
    highlights: ['8 个预设视角 · 地月尺度全景', '轿厢倍速 / 画质切换 / 结构标注', '15 张 PBR 程序化贴图'],
    thumbShot: '基座全景默认机位',
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'base', clickText: 'button', text: '主塔近景', wait: 7000 },
      { file: 'cabin', clickText: 'button', text: '跟随轿厢', wait: 8000 },
      { file: 'station', clickText: 'button', text: '同步轨道空间站', wait: 8000 },
      { file: 'earth-moon', clickText: 'button', text: '地月尺度全景', wait: 9000 },
    ],
  },
  {
    id: 'opencode-gpt61-sol',
    agent: 'OpenCode',
    model: 'GPT-6-1-Sol',
    dir: ['OpenCode', 'GPT-6-1-Sol'],
    type: 'vite',
    date: '2026-10-22',
    rounds: '原始 Prompt 首轮 + 反馈后 3 轮迭代 + 发射/内饰增强',
    stack: 'JavaScript · Three.js 0.180 · Vite 7（无框架）',
    highlights: ['五机位 · 三塔、216 根缆索与九部轿厢', '可控塔侧助推发射 · 乘客/操控/货舱内饰', '独立 PBR 通道与 HDR/4× MSAA · 鼠标/多点触控'],
    thumbShot: '海面全景 / 暂停轿厢',
    thumbQuery: '?view=overview&motion=0',
    readmeShots: [
      { file: 'overview', url: '?view=overview&motion=0', wait: 9000 },
      { file: 'tower', url: '?view=tower&motion=0', wait: 6000 },
      { file: 'launch', url: '?view=launch&motion=0', wait: 6000 },
      { file: 'launch-boost', url: '?view=launch&launch=4.8&motion=0', wait: 6000 },
      { file: 'climber', url: '?view=climber&motion=0', wait: 6000 },
      { file: 'interior-passenger', url: '?view=interior&cabin=passenger&motion=0', wait: 6000 },
      { file: 'interior-control', url: '?view=interior&cabin=control&motion=0', wait: 6000 },
      { file: 'interior-cargo', url: '?view=interior&cabin=cargo&motion=0', wait: 6000 },
      { file: 'night', url: '?view=overview&night=1&motion=0', wait: 6000 },
    ],
  },
  {
    id: 'hy4-flash',
    agent: 'OpenCode',
    model: 'hy4 flash',
    dir: ['OpenCode', 'Hy4-Flash'],
    type: 'vite',
    date: '2026-12-07',
    rounds: '单轮交付 + 纯函数单测 + 本机浏览器冒烟测试',
    stack: 'JavaScript · Three.js 0.180 · Vite 7（无框架）',
    highlights: ['三塔十二弹射塔 · 216 缆索与九部循环轿厢', '塔侧连杆助推发射演示与阶段遥测', '程序化海面/天空 Shader · 昼夜切换与移动端构图'],
    thumbShot: '海面全景默认机位',
    thumbQuery: '?intro=0&motion=0&view=overview',
    readmeShots: [
      { file: 'overview', url: '?intro=0&motion=0&view=overview', wait: 9000 },
      { file: 'base', url: '?intro=0&motion=0&view=base', wait: 7000 },
      { file: 'tower', url: '?intro=0&motion=0&view=tower', wait: 7000 },
      { file: 'climber', url: '?intro=0&motion=0&view=climber', wait: 7000 },
      { file: 'station', url: '?intro=0&motion=0&view=station', wait: 7000 },
      { file: 'launch', url: '?intro=0&motion=0&view=climber&launch=7.5', wait: 6000 },
      { file: 'night', url: '?intro=0&motion=0&night=1&view=overview', wait: 6000 },
    ],
  },
  {
    id: 'opencode-gpt62-sol',
    agent: 'OpenCode',
    model: 'GPT 6.2 Sol',
    dir: ['OpenCode', 'GPT-6-2-Sol'],
    type: 'vite',
    date: '2026-12-07',
    rounds: '首轮交付 + 3 轮本地复核',
    stack: 'JavaScript · Three.js 0.180 · Vite 7（无框架）',
    highlights: ['赤道海港三塔 · 216 根缆索与九部轿厢', '可暂停、拖动的发射推演 · 轿厢近距检查', '程序化晨光与夜航海面 · 双尺度方舟轨道'],
    thumbShot: '赤道海港晨光',
    thumbQuery: '?still=1',
    readmeShots: [
      { file: 'base', url: '?still=1', wait: 3100 },
      { file: 'launch', url: '?view=launch&t=6.2&still=1', wait: 3100 },
      { file: 'cabin', url: '?view=cabin&still=1', wait: 3100 },
      { file: 'orbit', url: '?view=orbit&still=1', wait: 3100 },
    ],
  },
  {
    id: 'opencode-minimax-m4',
    agent: 'OpenCode',
    model: 'MiniMax M4',
    dir: ['OpenCode', 'MiniMax-M4'],
    type: 'vite',
    date: '2026-12-07',
    rounds: '单轮交付 + 纯函数单测 + 本机浏览器冒烟测试',
    stack: 'JavaScript · Three.js 0.187 · Vite 8（无框架）',
    highlights: [
      '三塔十二组发射塔 · 216 根缆索与 9 部实例化轿厢',
      '六步发射时间轴（可拖动）与蒸汽柱 / 尾焰 / 冲击波',
      '晴空 / 黄昏 / 夜航三主题 · 天空预滤波环境反射 · 约 150 次绘制调用',
    ],
    thumbShot: '海面全景默认机位',
    thumbQuery: '?intro=0&motion=0&t=0&view=overview',
    readmeShots: [
      { file: 'overview', url: '?intro=0&motion=0&t=0&view=overview', wait: 9000 },
      { file: 'tower', url: '?intro=0&motion=0&t=0&view=tower', wait: 9000 },
      { file: 'launch', url: '?intro=0&motion=0&t=13&view=tower', wait: 9000 },
      { file: 'station', url: '?intro=0&motion=0&t=0&view=station', wait: 9000 },
      { file: 'dusk', url: '?intro=0&motion=0&t=0&view=overview&theme=dusk', wait: 9000 },
      { file: 'night', url: '?intro=0&motion=0&t=0&view=overview&theme=night', wait: 9000 },
    ],
  },
  {
    id: 'codex-gpt62-sol',
    agent: 'Codex',
    model: 'GPT 6.2 Sol',
    dir: ['Codex', 'GPT-6-2-Sol'],
    type: 'vite',
    date: '2026-12-07',
    rounds: '首轮交付 + 三轮视觉复核与浏览器回归',
    stack: 'JavaScript · Three.js 0.180 · Vite 7（无框架）',
    highlights: ['三塔十二组弹射塔 · 216 根缆索与九部轿厢', '46 秒发射跟拍 · 可暂停、拖动与重播', '海雾/夜航切换 · 运输舱冰盾与舱底视角'],
    thumbShot: '海上基地全景默认机位',
    exclude: ['preview.html'],
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'platform', click: '[data-view="platform"]', wait: 6000 },
      { file: 'cabin', click: '[data-view="cabin"]', wait: 6000 },
      { file: 'flight', click: '#start-flight', wait: 8000 },
      { file: 'night', actions: [['click', '#lighting', 1500], ['click', '[data-view="overview"]', 5000]] },
    ],
  },
  {
    id: 'opencode-gpt62-astra',
    agent: 'OpenCode',
    model: 'GPT 6.2 Astra',
    dir: ['OpenCode', 'GPT-6-2-Astra'],
    type: 'vite',
    date: '2026-12-08',
    rounds: '首轮交付 + 三轮外形/航程/触控复核',
    stack: 'JavaScript · Three.js 0.183 · Vite 7（无框架）',
    highlights: ['三塔基座 · 216 根缆索与九部轿厢', '54 秒发射跟拍：基座 → 同步轨道 → 配重端', '三预设视角 · 自动环绕与结构标注 · HDR 天光'],
    thumbShot: '基座全景默认机位',
    readmeShots: [
      { file: 'overview', wait: 9000 },
      { file: 'platform', click: '[data-view="1"]', wait: 6000 },
      { file: 'cabin', click: '[data-view="2"]', wait: 6000 },
      { file: 'flight', click: '#launch', wait: 8000 },
    ],
  },
  {
    id: 'opencode-ds41-1214',
    agent: 'OpenCode',
    model: 'DeepSeek-V4.1-Flash-1214',
    dir: ['OpenCode', 'DeepSeek-V4.1-Flash-1214'],
    type: 'vite',
    date: '2026-12-14',
    rounds: '首轮交付 + 六轮穿模清零 / 设定对照 / 光影复核',
    stack: 'JavaScript · Three.js 0.183 · Vite 7（无框架）',
    highlights: ['三塔 216 缆索 · 四角导向框轿厢与 8 部塔外升降机', '48 秒六阶段发射演练与三向弹射夹臂', '中空穿缆空间站/配重 · 实时阴影与 PMREM 环境反射'],
    thumbShot: '海上基座全景默认机位',
    thumbQuery: '?intro=0&motion=0&view=overview',
    readmeShots: [
      { file: 'overview', url: '?intro=0&motion=0&view=overview', wait: 9000 },
      { file: 'base', url: '?intro=0&motion=0&view=base', wait: 9000 },
      { file: 'climber', url: '?intro=0&motion=0&view=climber', wait: 9000 },
      { file: 'station', url: '?intro=0&motion=0&view=station', wait: 9000 },
      { file: 'launch', url: '?intro=0&motion=0&launch=9', wait: 9000 },
      { file: 'night', url: '?intro=0&motion=0&theme=night&view=overview', wait: 9000 },
    ],
  },
  {
    id: 'opencode-glm-5-4',
    agent: 'OpenCode',
    model: 'GLM-5.4',
    dir: ['OpenCode', 'GLM-5-4'],
    type: 'vite',
    date: '2026-12-14',
    rounds: '首轮交付 + 五轮设定对照 / 阴影 / 发射动画 / 主题 / 泛光复核',
    stack: 'JavaScript · Three.js 0.183 · Vite 7（无框架）',
    highlights: [
      '三塔 216 缆索 · 四角穿缆吸盘塔轿厢与随行弹射塔',
      '42 秒六阶段发射跟拍：点火 → 弹射助推 → 缆索爬升 → 空间站对接',
      '程序化云层 / 涌浪海面 / 地球着色器 · 泛光与晨雾 / 黄昏 / 夜航三主题',
    ],
    thumbShot: '海上基座全景默认机位',
    thumbQuery: '?intro=0&still=1',
    readmeShots: [
      { file: 'overview', url: '?intro=0&still=1', wait: 3100 },
      { file: 'base', url: '?view=base&intro=0&still=1', wait: 3100 },
      { file: 'cabin', url: '?view=cabin&intro=0&still=1', wait: 3100 },
      { file: 'tower', url: '?view=tower&intro=0&still=1', wait: 3100 },
      { file: 'launch', url: '?launch=11&still=1', wait: 3100 },
      { file: 'station', url: '?view=station&intro=0&still=1', wait: 3100 },
      { file: 'dusk', url: '?theme=dusk&intro=0&still=1', wait: 3100 },
      { file: 'night', url: '?theme=night&intro=0&still=1', wait: 3100 },
    ],
  },
];

/** 项目源目录（projects/<agent>/<model>） */
export function projectPath(p) {
  return ['projects', ...p.dir].join('/');
}

/** 站点内访问路径（相对站点根，以 / 结尾） */
export function sitePath(p) {
  return ['projects', ...p.dir, ''].join('/');
}
