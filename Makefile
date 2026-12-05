# lioesquieu 个人站点（lioe.com）- Astro 静态站点
# 用法：make <target>，无参数时显示帮助
#
# 开发服务器端口 4321（已在 周道/开发/port-registry.json 登记）

.DEFAULT_GOAL := help

# 开发服务器端口，可覆盖：make dev PORT=4400
PORT ?= 4321

# ---------------------------------------------------------------------------
# help
# ---------------------------------------------------------------------------
.PHONY: help
help: ## 显示帮助
	@awk 'BEGIN {FS = ":.*##"; printf "可用命令：\n"} \
		/^[a-zA-Z0-9_-]+:.*?##/ { printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2 }' \
		$(MAKEFILE_LIST)

# ---------------------------------------------------------------------------
# 依赖
# ---------------------------------------------------------------------------
.PHONY: install
install: ## 安装依赖（npm install）
	@echo "安装依赖..."
	npm install

# ---------------------------------------------------------------------------
# 开发
# ---------------------------------------------------------------------------
.PHONY: dev
dev: ## 启动开发服务器（默认 4321，可用 PORT=xxx 覆盖）
	npm run dev -- --port $(PORT)

# ---------------------------------------------------------------------------
# 构建 / 运行
# ---------------------------------------------------------------------------
.PHONY: build build-github build-cciu build-cciu-me start
build: ## 构建生产版本（默认 = github 目标）
	npm run build

build-github: ## 构建 github 目标（https://lioesquieu.github.io）
	npm run build:github

build-cciu: ## 构建 cciu 目标（https://lioe.cciu.top）
	npm run build:cciu

build-cciu-me: ## 构建 cciu-me 目标（https://me.cciu.top）
	npm run build:cciu:me

start: ## 预览生产构建（astro preview，需先 make build）
	npm run preview

# ---------------------------------------------------------------------------
# 代码质量
# ---------------------------------------------------------------------------
.PHONY: lint
lint: ## 代码检查（astro check：类型 + 模板）
	npm run check

# ---------------------------------------------------------------------------
# 部署
# ---------------------------------------------------------------------------
.PHONY: deploy
deploy: ## 部署 GitHub Pages（推送 main 触发 CI）⚠️ 会上线
	@echo "\033[33m⚠️  即将推送 main 到 origin，GitHub Actions 会自动构建并上线\033[0m"
	@read -p "确认执行？[y/N] " ans && [ "$$ans" = "y" ] || (echo "已取消"; exit 1)
	git push origin main

# ---------------------------------------------------------------------------
# 清理
# ---------------------------------------------------------------------------
.PHONY: clean clean-all
clean: ## 清理构建产物（dist、.astro）
	@echo "清理构建产物..."
	rm -rf dist .astro

clean-all: clean ## 清理全部（含 node_modules）⚠️ 不可逆
	@echo "\033[33m⚠️  即将删除 dist、.astro、node_modules，需重新 install\033[0m"
	@read -p "确认执行？[y/N] " ans && [ "$$ans" = "y" ] || (echo "已取消"; exit 1)
	rm -rf node_modules

# ---------------------------------------------------------------------------
# 环境信息
# ---------------------------------------------------------------------------
.PHONY: env-info
env-info: ## 显示开发环境版本
	@echo "Node: $(shell node -v)"
	@echo "npm:  $(shell npm -v)"
	@echo "OS:   $(shell uname -sm)"
