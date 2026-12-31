---
name: "Kieran Lien’s Bedroom"
description: "在一间随当地日照变化的微缩卧室里，打开电脑看作品，翻开日记读文章。"
colors:
  primary: "#ffd36e"
  accent-soft: "#fdeedb"
  link: "#a63624"
  ink: "#3b2f2f"
  paper: "#fffaf0"
  paper-line: "#ecdcc4"
  muted: "#68584b"
  backdrop: "#3b2f2f40"
  base: "#f3dcc8"
  night-surface: "#38354c"
  night-line: "#a8a2c2"
  white: "#ffffff"
  paper-bright: "#fffdf8"
  titlebar: "#ffe7c2"
  desktop-ink: "#2b2b2b"
  wallpaper-start: "#8ec5fc"
  wallpaper-end: "#e0c3fc"
  wallpaper-sun: "#ffe3a3"
  window-close: "#ff6b6b"
  window-green: "#81b29a"
  code-bg: "#2d2a32"
  code-text: "#f8f8f2"
  terminal-bg: "#1f1d24"
  terminal-text: "#b8f2a6"
  field-line: "#d5c8b5"
  field-invalid: "#a33b2e"
typography:
  display:
    fontFamily: "\"Kaiti SC\", STKaiti, KaiTi, \"LXGW WenKai\", serif"
    fontSize: "clamp(24px, 4vw, 32px)"
    fontWeight: 700
  headline:
    fontFamily: "\"Kaiti SC\", STKaiti, KaiTi, \"LXGW WenKai\", serif"
    fontSize: "clamp(22px, 4vw, 28px)"
    fontWeight: 700
  title:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  body:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.85
  nav:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  button:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.5
  desktop:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  label:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  caption:
    fontFamily: "\"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  mono:
    fontFamily: "\"JetBrains Mono\", \"Cascadia Code\", Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
  control-icon:
    fontSize: "20px"
  bookmark-icon:
    fontSize: "30px"
  app-icon:
    fontSize: "38px"
  avatar:
    fontSize: "54px"
rounded:
  xs: "4px"
  sm: "8px"
  item: "10px"
  md: "12px"
  lg: "18px"
  pill: "999px"
  full: "9999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  page: "18px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
    typography: "{typography.button}"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
    typography: "{typography.button}"
  button-paper-hover:
    backgroundColor: "{colors.accent-soft}"
  button-sound:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "8px"
    width: "44px"
  room-nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "4px"
    typography: "{typography.nav}"
  room-nav-active:
    backgroundColor: "{colors.primary}"
  clock-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  content-dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0"
  diary-entry:
    textColor: "{colors.ink}"
    rounded: "{rounded.item}"
    padding: "10px 12px"
  diary-entry-active:
    backgroundColor: "{colors.primary}"
  chip:
    backgroundColor: "{colors.accent-soft}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
    typography: "{typography.caption}"
  project-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
  roomos-window:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.desktop-ink}"
    rounded: "{rounded.md}"
    typography: "{typography.desktop}"
  roomos-titlebar:
    backgroundColor: "{colors.titlebar}"
    textColor: "{colors.desktop-ink}"
    padding: "0 12px"
    height: "36px"
  browser-address:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
    typography: "{typography.label}"
  terminal:
    backgroundColor: "{colors.terminal-bg}"
    textColor: "{colors.terminal-text}"
    padding: "12px 14px"
    typography: "{typography.mono}"
  code-block:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-text}"
    rounded: "{rounded.item}"
    padding: "14px 16px"
  hover-tag:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.item}"
    padding: "6px 12px"
    typography: "{typography.label}"
---

# Design System: Kieran Lien’s Bedroom

<!-- impeccable:design-map -->

[完整设计规范](.impeccable/design-full.md) · [组件预览数据](.impeccable/design.json) · [界面样式](src/styles.css)

## Overview

**Creative North Star: "桌上的微缩卧室"**

从斜上方看进去，两面墙和一块木地台围出卧室。白天，窗光顺着地板挪动。入夜后，床头灯照亮枕边，书架下透出一点粉色，猫还睡在地毯上。这些细节让房间显得温暖、安静，像是有人刚离开书桌。

房间里的光影是主角。站名、时钟和导航贴在画面边缘，像几张剪圆了角的手作贴纸。按钮按下去会沉一点，书页上的线条很轻。一点俏皮留给手指碰到的地方。读起文章来，纸面就安静下来。

**Key Characteristics:**

- 卧室有真实的透视，屏幕上的导航和纸页始终正对访客。
- 纸色在昼夜间保持稳定，时钟单独呼应窗外的天色。
- 墨棕描边勾出纸页轮廓，短硬影表示厚度，正文和项目卡片保持平整。
- 电脑里的 RoomOS 随显示器一起转动，阅读窗口则独立于相机。

## Colors

- **蜂蜜黄**（`{colors.primary}`）用于返回动作和当前选择。浅杏色用于悬停、标题带和标签。
- **奶油纸白**（`{colors.paper}`）承载内容。**墨棕**（`{colors.ink}`）用于正文、描边和焦点。夜间时钟换暮紫底、浅紫边与白字。
- **灰褐**（`{colors.muted}`）用于日期和辅助说明，**砖红**（`{colors.link}`）用于正文与浏览器页脚的下划线链接。检查文字对比度时要覆盖横线、悬停和选中背景，最低目标为 4.5∶1。见[颜色实测](.impeccable/design-full.md#colors)。

**The Selected State Rule.** 蜂蜜黄始终标记当前篇目和已选语言。悬停其他条目时用浅杏色。键盘焦点移到目录项时显示轮廓，移到语言选项时还会改变底色。

## Typography

文章题名用楷体（24–32px），窗口标题用楷体（22–28px）。正文用系统无衬线（16px，行高 1.85），导航 16px，按钮和 RoomOS 基础字号 14px，终端用等宽字（13px）。日期、快捷键和时钟估算标记用 12px。语言、书签、应用和头像的图形尺寸单独分级。

**The Title Rule.** 楷体留给内容窗标题、文章题名和欢迎语。文章内的小标题、顶部按钮、导航和 RoomOS 沿用系统无衬线字体。

## Layout

全屏卧室随宽高比调整镜头。顶部控件分居两侧，底部导航三等分。日记本按 1∶2 分栏，宽度不超过 768px 时目录和正文单页切换。宽度不超过 767px 时，顶部按钮字号降为 12px。项目窗占视口宽度的 70%，卡片按可用空间排列。

## Elevation & Depth

短硬影从常态 4px 缩至按下时 2px，RoomOS 窗口为 6px。内容窗有 5px 硬影和一层柔影。

**The Lighting Rule.** 用窗光和灯光表现房间的纵深。纸面控件用描边和短硬影，只有整张内容窗加柔影，内部卡片不重复投影。

## Shapes

墨棕主描边 2px。导航和返回按钮用胶囊形，内容窗圆角 18px，项目卡、气泡与桌面窗口 12px，目录项 10px，桌面外框和工具栏按钮 8px，快捷键 4px。

## Components

- [卧室物件与控件](.impeccable/design-full.md#components)用短标签回应悬停。语言菜单、导航和内容窗各自保留键盘焦点。
- 日记本每隔 32px 画一条横线，项目卡用 3∶2 封面。关于页和项目页与 RoomOS 共用资料，字号跟随容器。
- RoomOS 保持 1024 × 610 的桌面坐标。浏览器使用白色地址栏，终端使用深色底和绿色文字。

## Do's and Don'ts

### Do

- **Do** 同时查看白天和夜晚的房间，让窗光、灯光和家具的遮挡关系都读得清楚。
- **Do** 用蜂蜜黄标识返回动作和当前选择，悬停时用浅杏色，键盘操作保留独立焦点线。
- **Do** 让纸页和内容导航独立于相机，分别检查直接打开文章和从房间进入文章两种情况。
- **Do** 在窄屏分别查看目录和正文，让返回目录、返回房间与语言控件都可操作。

### Don't

- **Don't** 把房间夜色套到整本日记上，或让长文随显示器一起缩放。
- **Don't** 给每个项目卡和技术标签叠加窗口阴影，或把只读标签画成可按下的按钮。
- **Don't** 把楷体扩展到技术正文、RoomOS 工具栏或终端输出。
- **Don't** 把屏幕上看到的灯光颜色直接当作界面色值，也不要把背景光照当作文字对比度保障。

<!-- Full: .impeccable/design-full.md (read a section when you need its detail) -->
