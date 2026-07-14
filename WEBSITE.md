# VibeGuard 官方网站（纯静态版）

本项目为纯静态网站实现，无需 Node.js、Vite 或 React 构建。所有网页文件位于项目根目录，可直接双击 `index.html` 打开，也可部署到 GitHub Pages 或任何静态托管服务。

## 文件结构

```
├── index.html          # 完整页面 HTML
├── css/
│   └── style.css       # 全部样式
├── js/
│   └── main.js         # 交互逻辑
├── assets/             # 品牌图标、功能截图、演示视频
│   ├── VibeGuardIcon.svg
│   ├── demonstration/
│   └── vibeguard-demo.mp4
├── README.md           # 项目说明
└── WEBSITE.md          # 本文件
```

> 注：`docs/` 目录已迁移到项目根目录。旧 React/Vite 源码（`src/`、`package.json`、`vite.config.ts` 等）已清理。

## 本地预览

### 方式一：直接打开

双击 `index.html` 即可在浏览器中查看。所有资源使用相对路径 `./`，无需 HTTP 服务器。

### 方式二：本地静态服务器

```bash
cd "c:\Users\UncleC\Desktop\VibeGuard 营销宣传材料"
python -m http.server 8080
```

然后访问：http://localhost:8080

## GitHub Pages 部署

1. 将整个项目根目录下的文件提交到仓库。
2. 进入仓库 **Settings → Pages**。
3. **Source** 选择 **Deploy from a branch**。
4. **Branch** 选择你的默认分支（如 `main`），**Folder** 选择 `/(root)`。
5. 保存后等待 1-2 分钟，访问 `https://<username>.github.io/<repo>/`。

> 示例：仓库为 `Unclecheng-li/VibeGuard`，则地址为 `https://unclecheng-li.github.io/VibeGuard/`

### 通过 GitHub Actions 自动部署（可选）

```yaml
# .github/workflows/pages.yml
name: Deploy static site to Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 自定义内容

- 文案：编辑 `index.html`。
- 样式：编辑 `css/style.css`。
- 交互：编辑 `js/main.js`。
- 图片/视频：替换 `assets/` 下对应文件。

## 已验证

- 页面功能、响应式布局、图片灯箱、视频弹窗、标签切换、复制按钮均已通过浏览器自动化测试验证。
