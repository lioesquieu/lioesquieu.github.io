# lioesquieu.github.io

lioesquieu 的个人站点，展示独立开发者的开源工具与游戏作品。

## 技术栈

- [Astro 5](https://astro.build) — 静态站点，零 JS 默认
- [Tailwind CSS 3](https://tailwindcss.com) — 原子化样式
- Astro Content Collections — `src/content/tools/` 与 `src/content/games/` 以 Markdown 维护
- i18n：`/` 默认中文，`/en/` 英文镜像，文案在 `src/i18n/{zh,en}.json`

## 本地开发

项目根目录的 `Makefile` 封装了常用命令，裸跑 `make` 会列出全部目标。

```bash
make install   # 安装依赖
make dev       # 启动开发服务器 http://localhost:4321
make build     # 产出静态文件到 dist/（默认 = github 目标）
make start     # 预览构建产物（需先 make build）
make lint      # astro check 类型 + 模板检查
make deploy    # 推送 main 触发 GitHub Pages 部署（需确认）
make clean     # 清理 dist、.astro
```

`make dev` 默认监听 **4321**（Astro 默认端口），换端口用 `make dev PORT=4400`。

直接调用 npm scripts 也可以，`package.json` 里的脚本与 Makefile 一一对应：

```bash
npm install
npm run dev      # 启动开发服务器 http://localhost:4321
npm run build    # 产出静态文件到 dist/（默认 = github 目标）
npm run preview  # 预览构建产物
npm run check    # astro check 类型检查
```

## 多目标构建（发布到哪里）

站点的绝对 URL（sitemap / canonical 等）由 `astro.config.mjs` 根据 `DEPLOY_TARGET` 环境变量切换，不同目标**必须用对应命令构建**，不要混用。

| 命令 | 目标 | site |
|---|---|---|
| `npm run build` | GitHub Pages（默认） | `https://lioesquieu.github.io` |
| `npm run build:github` | GitHub Pages | `https://lioesquieu.github.io` |
| `npm run build:cciu` | 自有服务器 | `https://lioe.cciu.top` |
| `npm run build:cciu:me` | 自有服务器 | `https://me.cciu.top` |

临时换域名可直接覆盖环境变量，不用改脚本：

```bash
DEPLOY_TARGET=cciu DEPLOY_SITE=https://xxx.cciu.top npm run build
```

> 每次构建终端会打印一行 `[astro] DEPLOY_TARGET=... site=...`，用来确认当前构建的是哪个目标。

## 内容维护

- 新增开源工具：在 `src/content/tools/` 添加 `<slug>.md`，按 [config.ts](src/content/config.ts) 中的 `tools` schema 填写 frontmatter。
- 新增游戏：在 `src/content/games/` 添加 `<slug>.md`，按 `games` schema 填写；`featured: true` 的游戏会在首页以大卡片呈现，其余折叠到「早期作品」。
- 站点静态文案修改：同步改 `src/i18n/zh.json` 与 `src/i18n/en.json`。

## 部署

### 1. GitHub Pages（自动）

推送到 `main` 分支即触发 [GitHub Actions](.github/workflows/deploy.yml) 自动构建并部署。工作流使用默认的 `npm run build`（= `github` 目标），无需手动介入。

首次启用：在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。之后访问 `https://lioesquieu.github.io/`。

### 2. cciu.top 自有服务器（手动）

```bash
npm run build:cciu        # 或 build:cciu:me
# 把 dist/ 整个目录上传到服务器，例如：
# rsync -avz --delete dist/ user@server:/var/www/lioe/dist/
```

Nginx 参考配置：

```nginx
server {
  listen 80;
  server_name lioe.cciu.top;   # 或 me.cciu.top
  root /var/www/lioe/dist;
  index index.html;
  location / {
    try_files $uri $uri/ $uri/index.html =404;
  }
}
```

DNS：`lioe` / `me` 的 A 记录指向服务器 IP 即可。

