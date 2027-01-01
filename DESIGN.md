---
name: 面试题库
description: 按架位和索书号进出的本地面试题库工具
colors:
  card: '#e7ece8'
  sheet: '#f4f7f5'
  rail: '#dfe6e1'
  ink: '#1b2420'
  muted: '#4d5a53'
  line: 'rgba(27, 36, 32, 0.14)'
  shelf: '#1f6b4a'
  shelf-deep: '#174f37'
  stamp: '#c23b2e'
  brass: '#8a6a28'
  inset: '#eef3ef'
  focus: 'rgba(31, 107, 74, 0.35)'
  selection: '#cfe0d6'
  code-keyword: '#d7c48a'
  code-string: '#b7d7a8'
  code-number: '#e0b48a'
typography:
  display:
    fontFamily: 'Source Sans 3, Noto Sans SC, PingFang SC, sans-serif'
    fontSize: '32px'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  headline:
    fontFamily: 'Source Sans 3, Noto Sans SC, PingFang SC, sans-serif'
    fontSize: '18px'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Source Sans 3, Noto Sans SC, PingFang SC, sans-serif'
    fontSize: '16px'
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: 'Noto Sans SC, Source Sans 3, PingFang SC, sans-serif'
    fontSize: '15px'
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Source Sans 3, Noto Sans SC, PingFang SC, sans-serif'
    fontSize: '12px'
    fontWeight: 700
    letterSpacing: '0.03em'
rounded:
  card: '14px'
  control: '10px'
  inline: '6px'
  chip: '999px'
spacing:
  xs: '8px'
  sm: '12px'
  md: '16px'
  lg: '22px'
  xl: '28px'
components:
  button-primary:
    backgroundColor: '{colors.shelf}'
    textColor: '{colors.sheet}'
    rounded: '{rounded.control}'
    padding: '8px 14px'
    height: '40px'
  button-primary-hover:
    backgroundColor: '{colors.shelf-deep}'
    textColor: '{colors.sheet}'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '8px 14px'
    height: '40px'
  catalog-card:
    backgroundColor: '{colors.sheet}'
    textColor: '{colors.ink}'
    rounded: '{rounded.card}'
    padding: '22px'
  nav-active:
    backgroundColor: '{colors.shelf}'
    textColor: '{colors.sheet}'
    rounded: '{rounded.control}'
    padding: '8px 10px'
  scrollbar-thumb:
    backgroundColor: 'rgba(27, 36, 32, 0.22)'
    rounded: '{rounded.chip}'
    width: '6px'
  input-search:
    backgroundColor: '{colors.inset}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '10px 12px'
    height: '44px'
---

# Design System: 面试题库

## Overview

**Creative North Star: "索书卡片"**

面试题库是一台本地目录柜。打开后先看见今日题卡和查题入口，分类是架子，每道题有可呼叫的索书号。界面用冷灰绿卡纸、墨绿架签和印章红表示还不会或困难，难度同时用标记大小区分。

它拒绝文档站首页、蓝白后台和营销落地页。控件保持工具该有的样子：左栏导航、可搜索的列表、先看题再展开答案。

**Key Characteristics:**

- 冷灰绿目录卡底，浅色圆角题卡，细线分隔
- 每题索书号是签名，不是装饰眉标
- 查题和刷题在首页同时可达
- 难度用 8 / 12 / 16 的圆点尺寸加文字，不只靠颜色

## Colors

冷灰绿中性底，墨绿承担主操作和当前架位，印章红只用于困难、还不会和警示，黄铜点用于简单难度。

### Primary

- **架位绿** (`#1f6b4a`): 主按钮、当前导航、索书号、中等难度点。悬停用更深的架位绿 (`#174f37`)。

### Secondary

- **印章红** (`#c23b2e`): 困难难度点和“还不会”按钮描边与文字。
- **黄铜** (`#8a6a28`): 简单难度点。

### Neutral

- **卡纸底** (`#e7ece8`): 页面地面。
- **题卡纸** (`#f4f7f5`): 卡片、题目列表、工具条。
- **左栏底** (`#dfe6e1`): 导航轨。
- **墨色** (`#1b2420`): 标题与正文。
- **次级墨** (`#4d5a53`): 说明文字。
- **内凹底** (`#eef3ef`): 输入框与行悬停。
- **分隔线** (`rgba(27, 36, 32, 0.14)`): 卡片与列表边框。

**The Call Number Rule.** 索书号用架位绿、加粗、等宽数字，跟在题名左侧，不单独做成标题上方的眉标。

**The Stamp Rule.** 印章红只标记困难和还不会，不铺成大面积装饰。

## Typography

**Display Font:** Source Sans 3，回退 Noto Sans SC、PingFang SC  
**Body Font:** Noto Sans SC，回退 Source Sans 3、PingFang SC

标题用 Source Sans 3 的紧凑无衬线；中文正文走 Noto Sans SC。索书号和统计数字用 tabular-nums。

### Hierarchy

- **Display** (700, 32px, 1.25, -0.02em): 今日题、题库、题目页标题；窄屏 26px。
- **Headline** (700, 18px, 1.25): 查题、架上近题、练法名称。
- **Title** (700, 16px, 1.25): 题目列表行标题。
- **Body** (400, 15px, 1.5): 正文与说明。
- **Label** (700, 12px, 0.03em): 索书号、架位代码。

## Layout

桌面是 232px 左栏加主区。主区内边距 28px 32px 64px。首页上排是 1.2fr / 0.8fr 的今日题与查题，下面是带索书号的题目行。题目详情和练习会话的题卡拉满主区宽度。间距以 8px 为底，组内 8–16px，卡片内边距 22px。

960px 以下左栏改到顶部，主导航四列，架位三列。640px 以下首页两卡改单列，题目行单列，统计仍两列。

## Elevation & Depth

平面分层，不用投影。深度靠卡纸底、题卡纸、左栏底和 1px 分隔线区分。

**The Flat Card Rule.** 目录卡只用底色差和细边框，不加阴影。

## Shapes

目录卡、题目纸、工具条用 14px 圆角。按钮、输入框、导航当前态、品牌方标用 10px。行内代码用 6px。分类标签和进度条用胶囊圆角。难度标记仍是圆点。左栏整块保持贴边，只把里面的条目收圆。

## Components

### Buttons

10px 圆角，最小高度 40px，内边距 8px 14px。主按钮架位绿底、题卡纸字；次按钮透明底加分隔线。按下 scale 0.97。焦点 2px 架位绿外轮廓。

### Inputs

搜索框 10px 圆角，最小高度 44px，内凹底，1px 分隔线。聚焦时底变为题卡纸，边框变架位绿。

### Navigation

左栏四项：首页、题库、刷题、复习。当前项 10px 圆角、架位绿底、题卡纸字。架位行显示代码、分类名和题量；选中时架位代码和题量也改用题卡纸色，避免和绿底撞色。窄屏隐藏题量。题目详情页也要标出当前题目所属架位，题库入口同步保持选中。

### Catalog Card

题卡纸底、1px 分隔线、14px 圆角、22px 内边距。首页今日题与查题并排。

### Question Row

72px 索书号、题名与分类标签、难度标记。高频题在题名旁加黄铜「高频」标记。悬停内凹底。

### Hot Mark

高频题用黄铜字「高频」胶囊标记，出现在列表题名旁和题目页标签行。题库可用「高频」筛选。

### Follow-up

可能追问做成问答对：上句问题用墨色加粗，下句答案用弱化墨色，整组放在内凹底圆角块里。追问必须带答案，不能只列问题。

### Difficulty Mark

简单 8px 黄铜点，中等 12px 架位绿点，困难 16px 印章红点，旁边写中文难度。

### Call Number

如 `VUE-03`。列表、今日题、题目页共用。

### Scrollbar

6px 细滚动条，轨道透明，滑块用墨色低透明胶囊。悬停加深，按下用架位绿。代码块深底上改用浅色滑块。

### Code Block

墨色底代码块，顶部显示语言名，并按 JavaScript、TypeScript、Go、Java、Vue 做语法高亮。

## Do's and Don'ts

### Do:

- **Do** 用索书号呼叫题目，分类当架子。
- **Do** 首页同时给出今日题/刷题和搜索查题。
- **Do** 难度同时使用点的大小和中文标签。
- **Do** 统计数字用 tabular-nums。

### Don't:

- **Don't** 把索书号或英文栏目名做成标题上方的眉标。
- **Don't** 用蓝白后台、文档站或营销落地页结构。
- **Don't** 给目录卡加投影。
- **Don't** 只靠颜色区分简单、中等、困难。
