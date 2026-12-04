# 上游模板（Fuwari）更新同步指南

## 背景与目标

本博客仓库（`jasperloong/jasperloong.github.io`）基于开源 Astro 博客模板 [`saicaca/fuwari`](https://github.com/saicaca/fuwari) 搭建，并在本地做了以下定制：

- **站点与内容**：`src/config.ts`、`src/content/posts/`（18 篇文章及本地封面）、`public/images/`、`src/data/image-host.json`
- **三套动态风格切换（`koharu` / `paper` / `cactus`）**：
  - `src/constants/constants.ts`
  - `src/utils/setting-utils.ts`
  - `src/styles/style-presets.css`
  - `src/components/StyleSwitch.svelte`
  - `src/components/Navbar.astro`、`src/components/PostCard.astro`、`src/layouts/Layout.astro`

因为本仓库是从 Hexo 迁移重建的历史（与上游仓库没有共同的 Git 祖先），且已经修改了多个核心文件，后续需要**在保留本地定制的前提下，安全地同步上游的修复或新功能**。

---

## 一、一次性初始化：添加上游仓库地址

只需执行一次，将原作者仓库添加为 `upstream`：

```bash
git remote add upstream https://github.com/saicaca/fuwari.git
git remote -v
```

确认输出中同时包含 `origin`（你自己的仓库）和 `upstream`（`saicaca/fuwari`）。

---

## 二、日常同步步骤（推荐：按需“挑着拿”）

平时建议只同步你确实需要的 bug 修复或新功能，避免整库合并引发大量冲突。

### 1. 拉取上游最新记录

```bash
git fetch upstream
git log upstream/main --oneline -n 20
```

也可以直接在浏览器打开 <https://github.com/saicaca/fuwari/commits/main> 查看更新说明。如果只是无关的文档或你不关心的调整，直接忽略即可。

### 2. 把需要的某一项更新拿过来

看到想要的修复或功能后，根据改动大小二选一：

- **方式 1：只应用某一个独立提交（`cherry-pick`）**
  ```bash
  git cherry-pick <上游commit-id>
  ```
- **方式 2：只同步某个具体文件**
  ```bash
  git checkout upstream/main -- <文件路径>
  git diff
  ```
  如果该文件（如 `Navbar.astro`）有你自己的改动，建议手动对照上游 diff 修改，不要直接整文件覆盖。

### 3. 本地验证

每次同步后，务必运行类型检查和完整构建，确认没有破坏现有功能：

```bash
npm run check
npm run build
```

确认输出 `0 errors` 且 `dist/` 构建成功后，再提交并推送到你自己的仓库：

```bash
git add .
git commit -m "Sync upstream: <简要说明同步内容>"
git push origin main
```

---

## 三、备选：整库合并上游（仅在需要大版本拉齐时使用）

如果未来想一次性合并上游大量更新，务必先开一个新分支测试，不要直接在 `main` 上操作：

```bash
git checkout -b sync-upstream
git fetch upstream
git merge upstream/main --allow-unrelated-histories
```

> 注：因为历史无共同祖先，仅第一次整库合并时需要 `--allow-unrelated-histories`。

解决冲突时，注意**保留本地定制文件**（不要被上游覆盖）：
- `src/config.ts`
- `src/content/`、`public/images/`、`src/data/image-host.json`
- `src/styles/style-presets.css`、`src/components/StyleSwitch.svelte`
- `src/constants/constants.ts`、`src/utils/setting-utils.ts`
- `src/layouts/Layout.astro`、`src/components/Navbar.astro`、`src/components/PostCard.astro`

在 `sync-upstream` 分支跑通 `npm run check && npm run build` 后，再切回 `main` 合并并推送。
