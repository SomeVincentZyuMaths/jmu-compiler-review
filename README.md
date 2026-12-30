# 编译原理期末复习站 (`jmu-compiler-review`)

集美大学《编译原理》期末互动复习网页项目（React + TypeScript + Vite + Tailwind CSS v4）。

- **在线预览（GitHub Pages）**：https://somevincentzyumaths.github.io/jmu-compiler-review/
- **本地开发端口**：`http://127.0.0.1:61231/`

## 目录结构

```text
.
├── compiler-review-web/       # 互动复习网页源码（默认端口 61231）
│   ├── src/
│   │   ├── components/labs/   # LL(1)/SLR(1)、正则、RPN、CFG、80x86 等交互实验室
│   │   ├── data/              # 8 章考点、术语表与随堂自测题库
│   │   ├── hooks/             # 主题、学习模式、进度与刷题 localStorage 持久化
│   │   └── pages/             # 总览页、9 道官方样题专页、章节学习页
│   ├── package.json
│   └── vite.config.ts
├── scripts/                   # 课程资料归档、离线索引生成与完整性校验脚本
├── .github/workflows/         # GitHub Pages 自动构建部署工作流
├── .gitignore                 # 忽略 download/、node_modules/、dist/ 等大文件与产物
├── .gitattributes             # 行尾换行与二进制文件属性配置
└── download/                  # 本地课程课件/作业原文件（已 gitignore，不入库）
```

## 本地启动

```powershell
cd compiler-review-web
npm install
npm run dev
```

打开浏览器访问 `http://127.0.0.1:61231/`。

类型检查与生产构建：

```powershell
cd compiler-review-web
npm run lint
npm run build
```

## GitHub Pages 部署

推送到 `main` 分支后，GitHub Actions（[deploy-pages.yml](.github/workflows/deploy-pages.yml)）会自动执行类型检查、构建 `compiler-review-web/dist` 并发布到 GitHub Pages。
