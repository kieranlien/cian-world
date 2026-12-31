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

白天看浅木、灰绿织物和蓝天，夜里看冷天光里的几处暖灯。界面沿用同一套纸色，项目封面保留各自的配色。

### Primary

**蜂蜜黄**（`{colors.primary}`）标出「返回房间」、当前篇目、已选语言和按下的导航项。日记欢迎页的最新文章、引用左边线和 RoomOS 的离开按钮也使用它。

### Secondary

**浅杏色**（`{colors.accent-soft}`）铺在内容窗的标题带、技术标签、清晨和黄昏的时钟上。行内代码、导航与目录的悬停背景也用浅杏色。**砖红**（`{colors.link}`）标识文章和浏览器页脚中的链接，保留文字下划线。

**The Selected State Rule.** 蜂蜜黄始终标记当前篇目和已选语言。悬停其他条目时用浅杏色。键盘焦点移到目录项时显示轮廓，移到语言选项时还会改变底色。

### Tertiary

**暮紫和浅薰衣草紫**（`{colors.night-surface}`、`{colors.night-line}`）构成夜间时钟的底色和边线，数字换为白色。RoomOS 壁纸从晴空蓝过渡到淡丁香紫，右上方的淡黄圆日用 `{colors.wallpaper-sun}`。窗口标题栏从左到右依次为珊瑚红（`{colors.window-close}`）、蜂蜜黄和鼠尾草绿（`{colors.window-green}`）。终端在炭黑底上显示嫩叶绿文字，文章代码块另用深灰紫底和冷白字。

### Neutral

- **奶油纸白**（`{colors.paper}`）用于阅读页、项目卡、语言选择和导航。站名略偏暖白（`#fffaf2`），RoomOS 窗口更亮（`{colors.paper-bright}`）。
- **墨棕**（`{colors.ink}`）贯穿正文、边线、操作反馈和键盘焦点。灰褐（`{colors.muted}`）标出日期、文章标签与简介中的次要信息。浅麦色（`{colors.paper-line}`）画纸页横线和目录分隔虚线。
- **杏桃底色**（`{colors.base}`）在直接打开内容链接时承接遮罩。此时房间可能尚未载入。从房间进入内容时，半透明墨棕遮罩下仍看得到场景。

**文字对比度。** 普通文字至少达到 4.5∶1。纸页横线会随滚动经过文字下方，检查时要把横线和纸底分别计算。以下数值根据浏览器实际使用的前景色和背景色计算，保留两位小数。

| 文字 | 纸白 | 横线 | 其他背景 |
| --- | --- | --- | --- |
| 墨棕正文 | 12.36∶1 | 9.55∶1 | 蜂蜜黄按钮 9.06∶1 |
| 灰褐日期和辅助说明 | 6.54∶1 | 5.06∶1 | 浅杏标签与悬停项 5.97∶1，蜂蜜黄选中项 4.79∶1 |
| 砖红正文链接 | 6.36∶1 | 4.91∶1 | 引用块 6.02∶1，行内代码 5.81∶1 |

关于页的 GitHub 链接继承简介的灰褐色，保留下划线。浏览器地址错误提示用铁锈红（`{colors.field-invalid}`）配浅杏底，对比度为 5.72∶1。更改纸色或强调色后，重新检查默认、悬停和选中状态。

### 卧室光线

模型使用日间环境、夜景和独立台灯三层光照。直射光随太阳高度和朝向穿过窗洞，云、星和地平线由天空场景绘制。床头光（`#ffcb91`）、灯带（`#ffbce2`）和台灯（`#ffc683`）是灯光输入值。它们经过材质和曝光处理，不能当作屏幕取色值使用。细节见[光照分层](../src/scene/HybridTrialLayers.tsx) 和[天空](../src/scene/RoomSky.tsx)。

## Typography

楷体像日记上亲手写下的篇名。进入正文就换成无衬线字体，让中英文、技术名词与数字排在一起时依然清楚。

| 用途 | 实际排版 | 使用位置 |
| --- | --- | --- |
| 文章题名 | 楷体，700，`clamp(24px, 4vw, 32px)` | 文章正文上方，长标题可换行 |
| 窗口标题 | 楷体，700，`clamp(22px, 4vw, 28px)` | 日记本、项目、关于 |
| 页内标题 | 无衬线，700，26px | 正文二级标题、关于页姓名。日记欢迎标题使用同尺寸楷体 |
| 正文 | 无衬线，400，16px | 文章行高 1.85，关于页段落 1.65，项目说明 1.55 |
| 导航与操作 | 无衬线，600 | 底部导航和目录篇名 16px，返回与语言按钮 14px、行高 1.5 |
| 辅助信息 | 无衬线，400 | 地址栏、提示、文章元信息 13px，目录日期、标签、快捷键、时钟估算标记和浏览器页脚 12px |
| RoomOS | 无衬线，400，14px | 桌面内部的基础字号，图标文字和任务按钮 13px |
| 系统表情 | 按图形用途分级 | 语言按钮 20px、书签 30px、桌面应用与浏览器主图形 38px、头像 54px。这组尺寸只用于图形 |
| 代码 | 等宽，400 | 终端 13px。文章代码用浏览器等宽字族（0.9em），代码块行高 1.5 |

**The Title Rule.** 楷体留给内容窗标题、文章题名和欢迎语。文章内的小标题、顶部按钮、导航和 RoomOS 沿用系统无衬线字体。

字族按本机可用字体回退。楷体从 Kaiti SC、STKaiti、KaiTi 到 LXGW WenKai，最后用 serif。正文字族从 PingFang SC、Microsoft YaHei、Noto Sans SC 到 system-ui、sans-serif。终端从 JetBrains Mono、Cascadia Code、Consolas 回退至 monospace。时钟使用等宽数字。字号按用途分配，当前没有统一倍率。

## Layout

### 房间与屏幕边缘

全屏画布固定在视口内。总览采用斜俯视，视场角 35°，竖屏时相机后退以容纳整个地台。靠近窗户时视场角过渡至 68°。进入电脑后按宽高约束对准显示器，限制较紧的一边约占视野的 88%。相机平滑参数为 0.55 秒，实际移动时间随距离变化。

- 顶部距上边 18px，左右各留 20px。左侧是站名，右侧控件相隔 12px。进入电脑或窗边后，「返回房间」替换时钟。
- 底部内容入口横向各留 12px，距底边至少 22px，兼顾安全区。三列等宽导航上限 288px，内边距与列间距均为 4px。操作提示在它下方 10px。
- 打开内容窗后，外部控件隐去。窗口标题和操作区留在顶部，横线随内容滚动。全页不滚动，长内容在各自区域内滚动。

### 内容窗

| 内容 | 宽度 | 内部布局 |
| --- | --- | --- |
| 关于 | `min(680px, 100% - 24px)` | 头像、姓名、简介居中，技能标签自动换行 |
| 项目 | `70dvw`，回退到 `70vw` | 按容器自动排栏，每列下限取 220px 和可用宽度中较小者，间距 14px |
| 日记本 | `min(1100px, 100% - 32px)` | 目录与正文分配 1∶2，两栏独立滚动，中间用 2px 虚线分隔 |

三种窗口限高 `min(740px, 100dvh - 32px)`。日记本内部高度取 590px 与 73dvh 中较小者。桌面纸页上下留 28px、左右留 32px，项目和关于也使用这组内边距。标题带上、左右、下分别为 14px、18px、18px，允许操作区换行。

### 窄屏与触控

- **宽度 ≤768px** 时，顶部左右留 12px，按钮组间距缩至 8px，提示换成点按说明。内容窗内的语言按钮收起文字，最小宽度 48px，标题带左右内边距为 14px。
- 同一断点下，纸页四边均留 18px。日记本改用视口宽度减 24px，目录和正文一次显示一页。正文上方保留「返回目录」。项目窗继续使用 70dvw，在 390px 视口中实测宽 273px、单列，在 1280px 视口中宽 896px、三列。
- **宽度 ≤767px** 时，房间顶部按钮降至 12px，按钮组可换行。弹窗里的按钮仍为 14px。RoomOS 保持 1024 × 610 的内部坐标，随显示器一起缩放。

## Elevation & Depth

房间里的纵深来自家具遮挡、窗光、接触阴影与灯光覆盖的范围。纸面控件只需交代轮廓、厚度和焦点。按钮和菜单下方有一条短硬影。打开内容窗时，整张纸下方多一层柔影，纸上的项目卡和标签仍然平整。

| 层次 | 阴影 | 反馈 |
| --- | --- | --- |
| 站名、语言菜单、导航和常态控件 | `0 4px 0 #3b2f2f` | 夜间时钟换成浅薰衣草紫底边 |
| 返回、语言与声音按钮的按压态 | `0 2px 0 #3b2f2f` | 悬停或按下时向下移动 2px。语言按钮展开时保持 |
| RoomOS 窗口 | `0 6px 0 rgba(59,47,47,0.85)` | 多窗口以遮挡次序区分前后 |
| 内容窗 | `0 5px 0 #3b2f2f, 0 24px 60px #3b2f2f40` | 配合同色半透明遮罩，清楚分开书页和背景 |

**The Lighting Rule.** 用窗光和灯光表现房间的纵深。纸面控件用描边和短硬影，只有整张内容窗加柔影，内部卡片不重复投影。

## Shapes

- **胶囊与圆。** 站名、三段导航、时钟、标签、地址栏使用 999px 圆角，语言、声音与返回按钮使用 9999px。声音按钮宽 44px、最小高度 44px。
- **纸页与窗口。** 内容窗和场景错误提示用 18px。项目卡、语言菜单、猫的气泡、RoomOS 窗口及书签用 12px。卡片裁切封面，让外轮廓连续。
- **小块内容。** 目录条目、悬停标签和代码块用 10px，正文图片、桌面外框、任务按钮和浏览器工具栏按钮用 8px，快捷键和行内代码用 4px。
- **线条。** 大轮廓为 2px 墨棕实线。桌面任务和窗口圆点使用 1.5px，地址栏和工具栏用 1px。纸页每隔 32px 画 1px 横线，随纸面一起滚动。

## Components

### 卧室物件

鼠标靠近日记本、电脑、台灯或猫时，物件放大至 1.08 倍、升高 0.035 个场景单位。标签用墨棕底、暖白字（13px），内边距 6px 12px。窗户的命中区域透明，只显示「看看窗外」。按下到松开移动超过 4px，视为拖动。

台灯的光照层在 250ms 内完成整段明暗过渡。猫跳起再落下用 600ms，白色气泡用 16px 字，停留约 1.4 秒。标签和 RoomOS 窗口从 0.6 倍放大并淡入（180ms），气泡稍慢（200ms）。这些回应由物件触发。

### 顶部控件与语言菜单

返回按钮是蜂蜜黄，语言和声音按钮是奶油纸白。返回和语言按钮的内边距 8px 16px，常态最小高度 44px。悬停和按下过渡 120ms，键盘焦点线宽 2px、向外偏移 2px。声音按钮内边距 8px、焦点偏移 3px，静音时更换图标。

- 语言按钮常态最小宽度 148px。展开后箭头朝上，菜单靠按钮右侧对齐，距视口边缘至少 12px，宽度上限 184px。选项最小高度 44px，已选项同时显示勾号。菜单从上方 4px 淡入，耗时 180ms。
- 方向键移动焦点，Enter 或空格确认。菜单展开时先按 Esc 只收起菜单，再按 Esc 才离开内容窗。
- 时钟显示当地时间和时段，位置缺失时加估算标记。白天、晨昏、夜间只换表面颜色。时钟是读数，没有按钮的按压反馈。

### 内容导航与弹窗

导航由「文章」「项目」「关于」三个链接组成。每个链接的最小高度为 44px，内边距 6px 8px。指针悬停变浅杏色，按下立即变黄，文字下移 1px。键盘焦点沿胶囊内侧描边，偏移 −4px。每段共享导航外壳的阴影。

内容用原生模态窗口。打开时焦点进入窗口标题或文章题名，缺页时进入提示。关闭按钮、点击遮罩或 Esc 可回房间。保留链接和按钮的可见焦点。场景无法加载时仍有内容导航，居中的纸色提示提供重试按钮。

### 日记本

目录日期在篇名上方，间隔 2px，每项内边距 10px 12px，背景切换 150ms。选中项同时带有当前页语义。宽屏未选文章时，右页显示欢迎语和最新文章链接。英文界面的目录提示文章为中文，正文与篇名保留原文。

文章标签继承元信息的灰褐字。引用块用 4px 蜂蜜黄左线和浅色底。行内代码留 1px 6px 内边距，整段代码留 14px 16px，可横向滚动。图片不超过内容宽度，长串文本可在行内折断。

### 项目卡、标签与关于页

项目卡整张链接到对应仓库。3∶2 封面紧贴上边，2px 分隔线下依次放贡献者标记（如适用）、用途和技术标签。说明区四边 12px，内部间距 8px。键盘焦点线外移 2px。卡片本身没有悬停抬升效果。

项目和技能标签用浅杏底、12px 字、2px 10px 内边距，标签之间留 6px。它们用于说明内容，不参与筛选。关于页的头像为 54px，姓名在内容页为 26px，在 RoomOS 窗口中为 21px。项目说明继承所在区域的字号。

### RoomOS

显示器承载可操作的桌面。进入电脑视图后才能操作桌面。壁纸上有一轮淡黄圆日，左侧竖排图标宽 92px，图形使用 38px 的系统表情。图形下方有一层半透明墨棕阴影，图标名称用墨棕字，不加文字阴影。指针停留时背景变为半透明白色。

- **窗口。** 标题栏高 36px，左右内边距 12px，拖动时光标从张手变为抓取。红色圆点关闭窗口，黄色与绿色圆点仅作标记。点窗口或任务栏按钮可置顶。任务栏高 44px。
- **浏览器。** 工具栏内边距 9px 10px，禁用按钮以 30% 不透明度呈现。白色地址栏最小高度 32px，内边距 5px 12px，占位文字用不透明的灰褐色。焦点用 2px 外框。工具栏分隔线和地址栏共用浅棕描边（`{colors.field-line}`）。输入无效时描边和下方说明文字一起转为铁锈红。书签首页四列，悬停时书签上移 3px。网页在窗口内打开，底部提供新标签页入口。
- **终端。** 深色区域占满窗口正文，内边距 12px 14px。命令行与输出共用等宽字体，输入区没有单独的白色输入框，长行可折行。

### 减少动态效果

系统要求减少动态效果时，语言菜单直接出现，语言、返回和声音按钮关闭过渡，底部导航不移动文字。当前样式仍保留目录变色过渡，场景镜头、猫和 RoomOS 窗口也有各自的动画。检查时分别验证这两组行为。

### 实现依据

[全局样式](../src/styles.css) 定义颜色、排版、层次与断点。[房间入口](../src/App.tsx)、[相机](../src/scene/CameraRig.tsx) 和 [物件交互](../src/scene/Interactive.tsx) 决定画面与反馈。[内容窗](../src/ui/ContentDialog.tsx)、[日记本](../src/ui/DiaryOverlay.tsx)、[项目与关于](../src/ui/SiteContent.tsx)、[RoomOS](../src/ui/Desktop.tsx) 和 [浏览器](../src/ui/BrowserApp.tsx) 定义可见状态。预览中的语言和声音图标使用内联 SVG，站点使用系统表情。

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
