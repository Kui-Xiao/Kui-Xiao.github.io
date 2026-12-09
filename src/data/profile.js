/**
 * 个人信息与站点内容配置
 * ─────────────────────────────────────────────────────────────
 * 这是全站唯一需要你手动维护的文件。
 * 标记为「待填写」的字段留空时，页面对应位置会自动隐藏，不会显示空白。
 */

// ── 基础身份 ────────────────────────────────────────────────
export const profile = {
  /** GitHub 用户名（用于拉取实时数据） */
  github: 'Kui-Xiao',

  /** 英文名 / 显示名 */
  name: 'Kui Xiao',

  /** 待填写：中文名。填了会显示在英文名旁边 */
  nameZh: '',

  /** 待填写：身份头衔，例如「博士研究生 · 理论核物理」。留空则不显示 */
  role: '',

  /**
   * 待填写：一句话自我介绍。
   * 下面这句是根据你 GitHub 上 Star 与关注的仓库归纳出的兴趣方向，可直接改成自己的话。
   */
  tagline: '关注核物理、贝叶斯推断与科学计算，也喜欢把重复的科研流程做成趁手的工具。',

  /** 待填写：所在城市。留空则不显示 */
  location: '',

  /**
   * 待填写：个人简介段落（数组，每个元素是一段）。留空数组则不显示。
   * 下面是依据你的仓库与 Star 归纳出的默认文案，建议替换成你自己的话。
   */
  bio: [
    '这个站点汇总了我在 GitHub 上的开源项目与关注方向。',
    '最近在维护「学术文献工作台」——一个把 DOI 查询、BibTeX 获取与期刊缩写规范化串起来的文献工具，纯粹为了少点几次鼠标。平时也留意核物理、贝叶斯推断与科学计算方向的开源进展。',
  ],

  /** 待填写：联系邮箱。留空则不显示邮箱按钮 */
  email: '',

  /** 待填写：个人网站 / 博客 / ORCID 等，按需补充 */
  links: {
    github: 'https://github.com/Kui-Xiao',
    orcid: '',
    scholar: '',
    blog: '',
    twitter: '',
  },
}

// ── 精选项目 ────────────────────────────────────────────────
/**
 * 精选项目会从 GitHub API 实时读取 star / 语言 / 更新时间，
 * 下面这些字段是 API 拿不到的补充说明。
 */
export const featuredProjects = [
  {
    repo: 'Kui-Xiao/academic-paper-finder',
    /** 展示用的中文标题 */
    title: '学术文献工作台',
    /** 一句话说明 */
    summary:
      '面向桌面端文献整理流程的在线工作台：一站式完成 DOI 查询、BibTeX 获取、期刊缩写规范化与全文入口查找。',
    /** 亮点列表 */
    highlights: [
      '期刊缩写优先采用 INSPIRE 写法，内置 102 条本地映射表兜底',
      'APS 全文多级回退，读取文件签名确认是真实 PDF 后才打开',
      '批量 DOI 并发处理 + 浏览器本地引用库，支持 .bib 导入导出合并',
      '引用预览支持 APS / Elsevier / 纯文本三种格式，MathML 标题转 LaTeX',
    ],
    /** 技术标签 */
    stack: ['HTML', 'JavaScript', 'Python', 'Three.js', 'InspireHEP API', 'localStorage'],
    /** 在线地址 */
    demo: 'https://kui-xiao.github.io/academic-paper-finder/',
    /** 是否作为主推（页面上更大更突出） */
    primary: true,
  },
]

// ── 兴趣图谱 ────────────────────────────────────────────────
/**
 * 兴趣图谱由你 GitHub 上 Star 的仓库归纳而来。
 * 每个分组里的 repos 是真实 Star 过的仓库，页面会自动关联实时数据（star 数、链接）。
 * 想调整分组，直接改这里的归类即可。
 */
export const interestClusters = [
  {
    id: 'nuclear',
    title: '核物理与重离子碰撞',
    blurb: '原子核结构、相对论重离子碰撞的参数估计与模型检验。',
    accent: 'cyan',
    repos: ['cea-phynu/hfb3', 'jbernhard/hic-param-est'],
  },
  {
    id: 'bayesian',
    title: '贝叶斯推断与概率编程',
    blurb: '从先验到后验：概率建模、模型与数据的偏差量化、随机矩阵理论。',
    accent: 'indigo',
    repos: [
      'pymc-devs/pymc',
      'bayesian-optimization/BayesianOptimization',
      'sjaiswal-tifr/ModelDiscrepancy',
      'brucejunlee/RMT_Theory_Applications',
    ],
  },
  {
    id: 'scientific',
    title: '科学计算与数值方法',
    blurb: '线性代数、最小能量路径、偏微分方程反问题与交互式物理仿真。',
    accent: 'violet',
    repos: [
      'Reference-LAPACK/lapack',
      'cselab/odil',
      'gideonsimpson/StringMethod.jl',
      'apallath/stringmethod',
      'myphysicslab/myphysicslab',
    ],
  },
  {
    id: 'ai',
    title: '机器学习与 AI 工具',
    blurb: '物理先验神经网络、具身智能仿真，以及日常在用的 LLM 客户端。',
    accent: 'fuchsia',
    repos: [
      'Blealtan/efficient-kan',
      'rbSparky/KolmogorovArnoldNetworks.jl',
      'MilesCranmer/lagrangian_nns',
      'Genesis-Embodied-AI/genesis-world',
      'OpenBMB/XAgent',
      'farion1231/cc-switch',
      'lencx/ChatGPT',
    ],
  },
  {
    id: 'academic',
    title: '学术工具链',
    blurb: '让写论文、做海报这件事更省力的小工具与模板。',
    accent: 'teal',
    repos: ['zituitui/academic-poster-template-pptx', 'FvNCCR228/SCU-Beamer-Theme'],
  },
  {
    id: 'tooling',
    title: '桌面与效率工具',
    blurb: '翻译、输入法、桌面宠物与图像处理——把日常摩擦降到最低。',
    accent: 'sky',
    repos: [
      'yuhldr/ldr-translate',
      'ldrfy/lfy',
      'Mintimate/oh-my-rime',
      'witt-bit/fcitx5-theme-mint',
      'studyzy/imewlconverter',
      'PC2005-cloud/dsh-pet',
      'storytold/photocraft',
    ],
  },
  {
    id: 'life',
    title: '生活与好奇心',
    blurb: '做饭指南、易经六十四卦动画——代码之外同样值得琢磨的东西。',
    accent: 'amber',
    repos: ['Anduin2017/HowToCook', 'Gar-b-age/CookLikeHOC', 'jianxinss/iching-64-motion'],
  },
]

// ── 导航 ────────────────────────────────────────────────────
export const navItems = [
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '兴趣', href: '#interests' },
  { label: '贡献', href: '#contributions' },
  { label: '联系', href: '#contact' },
]

// ── 主题配色（用于语言标签等） ───────────────────────────────
export const languageColors = {
  HTML: '#e34c26',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  C: '#555555',
  'C++': '#f34b7d',
  Cuda: '#76B900',
  Julia: '#a270ba',
  Fortran: '#4d41b1',
  Rust: '#dea584',
  Shell: '#89e051',
  Lua: '#000080',
  TeX: '#3D6117',
  'Jupyter Notebook': '#DA5B0B',
  'C#': '#178600',
  Go: '#00ADD8',
  Java: '#b07219',
  CSS: '#563d7c',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  MDX: '#fcb32c',
}
