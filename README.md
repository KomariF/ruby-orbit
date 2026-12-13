# 绯晶星轨 · Ruby Orbit

一个面向 PPT、前端、游戏 UI 和 PDF 的 Codex 设计技能。以白场、冰晶、石榴红切面、细线断环和双语排版组织内容。主晶体的上下尖端、红宝石与小金饰共用垂直中轴，两侧保留不对称切面。

![绯晶星轨主界面](preview.png)

## 来源与致谢

视觉参考来自 **夕风寒** 在哔哩哔哩发布的 [《Gemini！猫神降临！氖猫设计的UI审美实在是太强大了》](https://www.bilibili.com/video/BV14qyGzrEmP/)。视频标题将 UI 设计归于 **氖猫**。感谢原设计者和视频发布者。

本项目由 KomariF 使用 Codex 辅助制作，依据录屏观察布局、配色和动效，独立绘制 SVG 并实现交互。仓库未收录原视频、截图、音频或游戏工程。下方样稿均为本项目的实现。色值、字体与动效时长为近似值，详见[取样记录](references/frames.md)。本项目与原作者无官方关联。

## 安装

将仓库克隆到 Codex 的个人技能目录。以下命令用于首次安装。

**Windows PowerShell**

```powershell
git clone https://github.com/KomariF/ruby-orbit.git "$HOME/.codex/skills/ruby-orbit"
```

**macOS / Linux**

```sh
git clone https://github.com/KomariF/ruby-orbit.git ~/.codex/skills/ruby-orbit
```

也可以下载 ZIP，解压后把包含 [SKILL.md](SKILL.md) 的目录命名为 `ruby-orbit`，放入个人技能目录。若自定义了 `CODEX_HOME`，使用其下的 `skills` 目录。打开新会话，输入 `$ruby-orbit` 和你的设计需求。

## 试用

下载后在浏览器中打开 [assets/index.html](assets/index.html)，保留同目录资源。可离线使用，方向键切换选项，Enter 确认，Esc 返回。

| 场景 | 示例指令 | 资源 |
| --- | --- | --- |
| PPT | `$ruby-orbit 制作一套三页展览提案，保留可编辑表格。` | [演示样稿](assets/ruby-orbit.pptx) |
| 前端 | `$ruby-orbit 设计响应式作品集首页，主操作为预约。` | [网页指南](references/web.md) |
| 游戏 UI | `$ruby-orbit 设计章节选择页，支持手柄焦点和空档位。` | [交互指南](references/game.md) |
| PDF | `$ruby-orbit 将这份文字排成 A4 展览手册。` | [样张](assets/ruby-orbit-v2.pdf) · [打印模板](assets/print.html) |

## 许可

本仓库自行编写的代码、设计规范、重绘矢量图和示例模板采用 [MIT 许可](LICENSE)。[Cinzel 字体](https://github.com/google/fonts/tree/main/ofl/cinzel) 由 The Cinzel Project Authors 创作，沿用 [SIL Open Font License 1.1](assets/fonts/OFL.txt)。原视频及其中展示的第三方作品归各自权利人所有，不在本项目的 MIT 授权范围内。
