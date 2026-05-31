/**
 * LUMINARY · 全局配置与内容参数文件
 */
const CONFIG = {
  // 基础元数据
  meta: {
    title: "LUMINARY · 卡片墙",
    brandText: "LUMINARY",
    brandMark: "✦",
    tagline: "光影之美，无处不在。",
    copyright: "© 2024 LUMINARY · CSS Grid 响应式卡片墙系统。保留所有权利。"
  },

  // 存储键名
  storageKeys: {
    theme: "luminary-theme",
    likes: "luminary-likes"
  },

  // 导航菜单配置
  navigation: [
    { text: "首页", filter: "all", href: "#", isActive: true },
    { text: "分类", filter: "nature", href: "#" },
    { text: "热门", filter: "featured", href: "#" },
    { text: "关于", href: "#about" },
    { text: "联系方式", href: "#footer" }
  ],

  // 界面交互文本
  uiText: {
    searchPlaceholder: "搜索卡片…",
    searchIcon: "⌕",
    themeToggleLabel: "切换暗色模式",
    themeIcon: "◐",
    scrollHint: "↓ 探索",
    emptyStateIcon: "⊘",
    emptyStateText: "暂无匹配的卡片",
    backToTopIcon: "↑",
    modalCloseIcon: "✕"
  },

  // Hero 区域配置
  hero: {
    eyebrow: "CSS Grid · 响应式卡片墙",
    titleLines: ["捕捉", "光影之美"], // 第二项在页面中会变成斜体
    sub: "精选十二幅视觉叙事，跨越自然、建筑与人文的边界。",
    chips: [
      { text: "全部", filter: "all", isActive: true },
      { text: "自然", filter: "nature" },
      { text: "建筑", filter: "arch" },
      { text: "人文", filter: "portrait" },
      { text: "抽象", filter: "abstract" }
    ]
  },

  // 卡片数据源
  cards: [
    {
      id: "1",
      category: "nature",
      type: "featured", // card--featured
      badge: "精选",
      img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      alt: "云雾笼罩的山峦",
      tag: "自然",
      date: "2024 · 06",
      title: "云海之上",
      desc: "当晨雾慢慢涌上山谷，整个世界仿佛只剩下连绵的山脊与无尽的苍穹，时间在此停止流动。",
      authorInit: "A",
      authorName: "Aria Chen",
      likes: 248,
      views: "1.2k"
    },
    {
      id: "2",
      category: "arch",
      img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
      alt: "现代建筑玻璃幕墙",
      tag: "建筑",
      date: "2024 · 05",
      title: "玻璃镜像",
      desc: "城市建筑以玻璃为语言，折射出天空与人群的双重叙事。",
      authorInit: "B",
      authorName: "Ben Wu",
      likes: 132,
      views: "876"
    },
    {
      id: "3",
      category: "portrait",
      img: "https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80",
      alt: "街头人文摄影",
      tag: "人文",
      date: "2024 · 04",
      title: "街巷呢喃",
      desc: "在烟火气浓郁的小巷里，每一张面孔都是一部无声的史诗。",
      authorInit: "C",
      authorName: "Clara Li",
      likes: 97,
      views: "654"
    },
    {
      id: "4",
      category: "abstract",
      type: "wide", // card--wide
      badge: "热门",
      img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=80",
      alt: "抽象流体艺术",
      tag: "抽象",
      date: "2024 · 03",
      title: "流体宇宙",
      desc: "颜料在水中漫开的瞬间，是混沌与秩序最美的和解，也是宇宙诞生最诗意的隐喻。",
      authorInit: "D",
      authorName: "Dylan Zhang",
      likes: 389,
      views: "2.1k"
    },
    {
      id: "5",
      category: "nature",
      img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
      alt: "森林晨光",
      tag: "自然",
      date: "2024 · 02",
      title: "森林晨曦",
      desc: "第一缕阳光穿透林冠，在苔藓与落叶间洒下金色的碎片。",
      authorInit: "E",
      authorName: "Eva Lin",
      likes: 174,
      views: "943"
    },
    {
      id: "6",
      category: "arch",
      img: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=600&q=80",
      alt: "拱形走廊",
      tag: "建筑",
      date: "2024 · 01",
      title: "拱廊韵律",
      desc: "重复的拱形在透视中收拢，将视线引向走廊尽头那一方光亮。",
      authorInit: "F",
      authorName: "Felix Wang",
      likes: 211,
      views: "1.0k"
    },
    {
      id: "7",
      category: "portrait",
      type: "tall", // card--tall
      badge: "新",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
      alt: "人物肖像特写",
      tag: "人文",
      date: "2023 · 12",
      title: "凝视",
      desc: "眼神是灵魂最真实的出口，无需语言，便能穿透一切伪装，直抵内心深处那片柔软之地。",
      authorInit: "G",
      authorName: "Grace Mao",
      likes: 305,
      views: "1.5k"
    },
    {
      id: "8",
      category: "abstract",
      img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&q=80",
      alt: "几何抽象图案",
      tag: "抽象",
      date: "2023 · 11",
      title: "几何冥想",
      desc: "纯粹的线条与色块构成无声的音乐，在视觉的留白中呼吸。",
      authorInit: "H",
      authorName: "Hugo Sun",
      likes: 88,
      views: "502"
    },
    {
      id: "9",
      category: "nature",
      img: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80",
      alt: "极光夜空",
      tag: "自然",
      date: "2023 · 10",
      title: "极夜之舞",
      desc: "极光在北极的夜空中肆意流淌，像是大地写给宇宙的一封情书。",
      authorInit: "I",
      authorName: "Iris Bei",
      likes: 421,
      views: "2.8k"
    },
    {
      id: "10",
      category: "arch",
      img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80",
      alt: "城市夜景",
      tag: "建筑",
      date: "2023 · 09",
      title: "霓虹之城",
      desc: "夜幕低垂后，城市以另一种语言重新述说自己，光是文字，影是标点。",
      authorInit: "J",
      authorName: "Jake Fang",
      likes: 267,
      views: "1.3k"
    },
    {
      id: "11",
      category: "portrait",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
      alt: "侧颜人像",
      tag: "人文",
      date: "2023 · 08",
      title: "侧影",
      desc: "最美的轮廓往往隐藏在半转身的瞬间，介于凝视与告别之间的那个角度。",
      authorInit: "K",
      authorName: "Kai Luo",
      likes: 193,
      views: "788"
    },
    {
      id: "12",
      category: "abstract",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
      alt: "水面倒影抽象",
      tag: "抽象",
      date: "2023 · 07",
      title: "镜中镜",
      desc: "水面上的倒影比现实更真实，涟漪打破了边界，也打破了我们对真实的执念。",
      authorInit: "L",
      authorName: "Luna He",
      likes: 156,
      views: "691"
    }
  ],

  // 关于区域
  about: {
    eyebrow: "ABOUT",
    title: "关于本项目",
    text: "本页面使用纯原生 HTML5 + CSS3 + JavaScript 构建，以 CSS Grid 为核心布局引擎，实现了响应式卡片墙系统。无任何第三方 UI 框架，所有动画均由 transition 与 @keyframes 实现。",
    pills: [
      "CSS Grid",
      "Flexbox",
      "CSS Variables",
      "Media Queries",
      "@keyframes",
      "localStorage",
      "Intersection Observer"
    ]
  },

  // 页脚配置
  footer: {
    author: "作者：3024244026 张德文",
    email: "hello@luminary.dev",
    emailHref: "mailto:hello@luminary.dev",
    githubText: "github.com/luminary",
    githubHref: "https://github.com/"
  },

  // 动态创建的局部样式/动效
  styles: {
    likeFloatKeyframes: `
      @keyframes likeFloat {
          0%   { transform: translateY(0) scale(1);   opacity: 1; }
          100% { transform: translateY(-50px) scale(1.8); opacity: 0; }
      }
    `,
    likeIconEmpty: "♡ ",
    likeIconFilled: "♥ ",
    likeFloatParticle: "♥"
  }
};