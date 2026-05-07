# lioesquieu.github.io

lioesquieu 的个人站点，展示独立开发者的开源工具与游戏作品。

## 技术栈

- [Astro 5](https://astro.build) — 静态站点，零 JS 默认
- [Tailwind CSS 3](https://tailwindcss.com) — 原子化样式
- Astro Content Collections — `src/content/tools/` 与 `src/content/games/` 以 Markdown 维护
- i18n：`/` 默认中文，`/en/` 英文镜像，文案在 `src/i18n/{zh,en}.json`

## 本地开发

```bash
npm install
npm run dev      # 启动开发服务器 http://localhost:4321
npm run build    # 产出静态文件到 dist/
npm run preview  # 预览构建产物
npm run check    # astro check 类型检查
```

## 内容维护

- 新增开源工具：在 `src/content/tools/` 添加 `<slug>.md`，按 [config.ts](src/content/config.ts) 中的 `tools` schema 填写 frontmatter。
- 新增游戏：在 `src/content/games/` 添加 `<slug>.md`，按 `games` schema 填写；`featured: true` 的游戏会在首页以大卡片呈现，其余折叠到「早期作品」。
- 站点静态文案修改：同步改 `src/i18n/zh.json` 与 `src/i18n/en.json`。

## 部署

推送到 `main` 分支即触发 [GitHub Actions](.github/workflows/deploy.yml) 自动构建并部署到 GitHub Pages。

首次启用：在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。之后访问 `https://lioesquieu.github.io/`。

构建产物 `dist/` 也可以手动部署到 Cloudflare Pages / Vercel / 自有静态托管。
