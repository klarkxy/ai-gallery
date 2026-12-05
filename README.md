# ai-gallery

**非官方项目 / Unofficial.** 与下列各图库的作者无任何关联，也不代表其立场；本仓库只按各站公开条款取用图片作生成参考，图片本身的版权与授权归各站作者，详见 [references/terms.md](references/terms.md)。

> Reference-image retrieval for AI image / video generation — pose mannequins, depth maps, costumes and faces, fetched by id for GPT Image, Nano Banana, ComfyUI or H3.

![demo](assets/demo.jpg)

同一角色的四个姿势、四套服装：姿势取自 `pose` 库（P015 / P001 / P061 / P007），服装取自 `costume` 库（WIN-0023 / SPR-0008 / SPR-0199 / PTY-0007），由 GPT Image 生成。

## 支持图库

| 库名 | 内容 | 检索词语言 | 条款摘要 |
| --- | --- | --- | --- |
| `pose` | ギア POSE-DB-01 姿势线稿白模（5 视角） | 日文 | 单张参考可商用，禁止批量下载与再分发 |
| `depth` | ギア POSE-DB-02 同姿势深度图 | 日文 | 同 `pose` |
| `costume` | ギア COSTUME-DB-01 无人物服装图 | 英文 | 同 `pose` |
| `face` | あぎ AI 模型人脸库 | 日文 | CC0，作者请求不再分发原图 |
| `shisei` | wquguru/shisei 姿势线稿库 | 中 / 英 / 日 | 图片 CC0 1.0，可批量入库与随成品分发 |

完整条款摘录见 [references/terms.md](references/terms.md)。

## 快速开始

### 作为 Agent Skill 安装

```bash
npx skills add klarkxy/ai-gallery
```

装好后直接提需求即可，选库、检索与取图规则由 [SKILL.md](SKILL.md) 驱动。

### 直接运行 CLI（零依赖，Node 18+）

```bash
node scripts/ref.mjs cats pose                     # 查看分类原文
node scripts/ref.mjs search pose 座り --angle diag # 检索元数据（本地缓存 24h）
node scripts/ref.mjs get pose P015 --out ./refs    # 按 id 下载参考图
```

## 目录结构

```text
.
├── SKILL.md              # Agent Skill 入口与检索/喂图指引
├── scripts/
│   ├── ref.mjs           # 零依赖图库检索与取图 CLI
│   └── lint.mjs          # 语法、CLI 入口、frontmatter 与本地链接检查
├── references/terms.md   # 各上游图库授权条款摘录
└── assets/demo.jpg       # 效果示例图
```

## 校验

```bash
node scripts/lint.mjs
```

## 授权

代码与文档采用 [SATA 2.1](LICENSE)。各图库图片的授权另见 [references/terms.md](references/terms.md)。
