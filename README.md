# LUMINARY · 响应式卡片墙系统

> CSS Grid 布局 · 纯原生 HTML5 + CSS3 + JavaScript · 无任何 UI 框架

---

## 项目简介

**LUMINARY** 是一个以「光影摄影」为主题的现代化响应式卡片墙页面。
页面以 **暖金 × 深夜蓝** 为主色调，采用 **Cormorant Garamond** 显示字体搭配 **DM Sans** 正文字体，构建出兼具高级感与可读性的视觉语言。

页面严格遵循以下约束：
- ✅ 纯原生 HTML5 / CSS3 / JavaScript
- ✅ 无 Bootstrap / Tailwind / ElementUI 等 UI 框架
- ✅ CSS Grid 为核心布局引擎
- ✅ 语义化标签结构

---

## 使用技术

| 技术 | 版本 | 用途 |
|------|------|------|
| HTML5 | 语义化标签 | 页面结构 |
| CSS3 | 自定义属性、Grid、Flex | 布局与样式 |
| JavaScript (ES6+) | const/let、模块化函数 | 交互逻辑 |
| CSS Grid | `auto-fit` + `minmax()` | 响应式卡片布局 |
| CSS Variables | `:root` + `[data-theme]` | 主题切换系统 |
| `@keyframes` + `transition` | 全程 CSS 动画 | 入场动画与交互 |
| `IntersectionObserver` | Web API | 卡片懒加载 + 入场动画 |
| `localStorage` | Web Storage | 主题 + 点赞持久化 |
| Google Fonts | CDN | Cormorant Garamond + DM Sans |

---

## 页面功能

### 基础功能
- **固定顶部 Header**：Logo + 导航 + 搜索框 + 主题切换按钮
- **响应式导航**：桌面端横向导航，移动端汉堡菜单折叠
- **Hero 区域**：大标题 + 副标题 + 分类筛选 Chip
- **12 张卡片**：包含图片、标题、描述、标签、作者、时间、统计数据、按钮
- **关于区域**：项目技术介绍
- **Footer**：作者、版权、邮箱、GitHub

### 交互功能
| 功能 | 实现方式 |
|------|------|
| 暗色模式切换 | `data-theme` 属性 + CSS 变量 + `localStorage` |
| 分类筛选 | Chip 点击 + 导航链接 + `classList` 控制显隐 |
| 实时搜索 | `input` 事件 + 防抖 + 文本匹配 |
| 点赞功能 | `localStorage` 持久化 + 浮动爱心粒子动效 |
| 双击打开模态框 | `IntersectionObserver` + 无障碍 focus 管理 |
| 返回顶部 | `IntersectionObserver` 监听滚动量 |
| 卡片入场动画 | `IntersectionObserver` 触发 `.visible` class |
| 图片懒加载 | `loading="lazy"` + `IntersectionObserver` |

---

## 响应式实现方式

### 核心策略：CSS Grid auto-fit + minmax

```css
/* 基础布局：自动响应 */
.card-wall {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
}
```

### Media Query 断点

| 断点 | 列数 | 说明 |
|------|------|------|
| `>= 1200px` | 4 列 | 桌面端，固定 4 列 |
| `768px ~ 1199px` | 2 列 | 平板端 |
| `< 768px` | 1 列 | 手机端，单列铺满 |
| `< 480px` | 1 列 | 超小屏，紧凑间距 |

### 移动端适配要点
- 使用 `clamp()` 实现自适应字体（如 `clamp(2.8rem, 6vw, 5.5rem)`）
- `object-fit: cover` 防止图片拉伸
- 搜索框在 `< 768px` 下隐藏，汉堡菜单显示
- 所有特殊卡片（精选/宽/高）在手机端恢复为单列

---

## Grid 布局实现说明

### 必选特性
| 属性 | 示例 | 说明 |
|------|------|------|
| `grid-template-columns` | `repeat(auto-fit, minmax(280px, 1fr))` | 自动响应式列数 |
| `gap` | `1.5rem` | 卡片间距 |
| `repeat()` | `repeat(4, 1fr)` | 桌面端固定 4 列 |
| `minmax()` | `minmax(280px, 1fr)` | 最小宽度保护 |
| `auto-fit` | 填充剩余空间 | 卡片数量不足时自动拉伸 |

### 高级特性（已实现 4 项）

**① 精选卡片（Featured Card）—— `grid-column: span 2` + `grid-row: span 2`**
```css
.card--featured {
    grid-column: span 2;
    grid-row: span 2;
}
```
精选卡片占据 2×2 的格子空间，形成视觉焦点。

**② 宽卡片（Wide Card）—— `grid-column: span 2`**
```css
.card--wide {
    grid-column: span 2;
}
```
横向跨 2 列，适合横幅式图片展示。

**③ 高卡片（Tall Card）—— `grid-row: span 2`**
```css
.card--tall {
    grid-row: span 2;
}
```
纵向跨 2 行，适合竖版肖像图片。

**④ 不规则布局**
三种特殊卡片混合排布，形成 Masonry 风格的不规则网格效果。

---

## 亮点功能

1. **主题系统**：基于 CSS 自定义属性的双主题（明/暗），无闪烁切换，localStorage 持久化
2. **点赞爱心粒子**：点赞时有浮动爱心动画，视觉反馈强烈
3. **卡片入场动画**：基于 `IntersectionObserver` 的交错淡入（每张卡片 0.05s 延迟）
4. **搜索 + 筛选联动**：分类筛选与关键词搜索同时生效
5. **模态框详情**：双击卡片弹出全屏详情框，ESC 键关闭，无障碍友好
6. **按钮填充动画**：`::before` 伪元素 `scaleX` 变换，实现丝滑的填充效果
7. **图片悬停缩放**：`transform: scale(1.06)` 配合父元素 `overflow: hidden`
8. **自适应字体**：全程使用 `clamp()` 实现流式字体大小

---

## 遇到的问题

### 1. 精选卡片在平板端撑坏布局
**问题**：`grid-column: span 2; grid-row: span 2;` 在两列网格中高度计算混乱。  
**解决**：在平板 Media Query 中重置 `grid-row: span 1` 并调整图片宽高比为 `16/7`。

### 2. 移动端导航遮挡内容
**问题**：折叠导航展开后遮挡卡片。  
**解决**：导航使用 `position: fixed` 固定在 Header 下方，不影响文档流。

### 3. 暗色模式切换闪烁
**问题**：页面刷新时短暂闪白。  
**解决**：在 `init()` 中最先执行 `initTheme()`，在 CSS 中为 `body` 设置 `transition` 使切换平滑。

### 4. 点赞数据在筛选后丢失
**问题**：筛选隐藏卡片后点赞状态重置。  
**解决**：点赞数据存储在 `localStorage`，`hidden` 类仅控制 `display`，DOM 不重建。

---

## 项目结构

```
project2/
├── index.html          # 主页面（语义化 HTML5）
├── css/
│   └── style.css       # 主样式（Grid、响应式、动画、主题）
├── js/
│   └── main.js         # 交互脚本（筛选、搜索、点赞、模态框等）
└── README.md           # 项目说明文档
```

---

## 项目运行方式

### 方法一：直接打开（推荐）
```bash
# 在浏览器中直接打开 index.html
open project2/index.html
```

### 方法二：本地服务器（避免部分浏览器限制）
```bash
# 使用 Python 启动静态服务器
cd project2
python3 -m http.server 8080
# 访问 http://localhost:8080
```

### 方法三：VS Code Live Server
安装 Live Server 插件 → 右键 `index.html` → `Open with Live Server`

---

## 浏览器兼容性

| 浏览器 | 版本 | 状态 |
|--------|------|------|
| Chrome | 90+ | ✅ 完全支持 |
| Edge | 90+ | ✅ 完全支持 |
| Firefox | 88+ | ✅ 完全支持 |
| Safari | 14+ | ✅ 完全支持 |
| Android Chrome | 90+ | ✅ 完全支持 |
| iPhone Safari | 14+ | ✅ 完全支持 |

---

## 评分对应说明

| 模块 | 满分 | 实现内容 |
|------|------|------|
| CSS Grid 使用 | 25 | `auto-fit` + `minmax` + 4 种高级特性 |
| 响应式设计 | 20 | 4个断点、`clamp()`、`object-fit`、移动端导航 |
| UI 美观度 | 15 | 暖金暗蓝配色、衬线显示字体、精细阴影与圆角 |
| 动画交互 | 15 | 入场动画、悬停上浮、图片缩放、按钮填充、点赞粒子 |
| 代码规范 | 10 | 语义化标签、CSS 变量、分类注释、ES6+ 规范 |
| 页面完整性 | 10 | Header/Nav/Main/Footer 完整，12 张卡片内容各异 |
| 创新功能 | 5 | 暗色模式 + 搜索联动 + 模态框 + localStorage 持久化 |

---

*© 2024 LUMINARY · 前端开发实践小组*
