# 永恒时刻网站迁移与启动说明

## 压缩包内容

- `src/`：React 网站源码
- `public/`：图片、站点地图等公开资源
- `worker/`：询盘接口与站点服务代码
- `scripts/`、`tests/`：构建脚本和测试
- `dist/`：打包时已生成的生产版本
- `package.json`、`package-lock.json`：依赖与锁定版本
- `.openai/`：当前 Sites 部署配置

`node_modules/` 未放入压缩包。它体积大且可能与另一台电脑的系统不兼容，需在新电脑重新安装。

## 新电脑要求

1. 安装 Node.js 20 或更高版本（建议使用当前 LTS 版本）。
2. 解压整个文件夹，不要只复制 `src/`。
3. 在项目目录打开 PowerShell、命令提示符或终端。

如果使用 Codex 继续修改，请先阅读项目根目录的 `CODEX_START_HERE.md`。Codex 应打开解压后的项目根目录，而不是 ZIP 文件或单独的 `src/` 目录。

## 安装与本地运行

```bash
npm ci
npm run dev
```

终端会显示本地预览地址，通常为 `http://localhost:5173/`。打开该地址即可继续查看和修改网站。

## 构建与验证

```bash
npm run build
npm run test:sites
npm run preview
```

- `npm run build` 生成生产文件。
- `npm run test:sites` 检查站点和询盘接口逻辑。
- `npm run preview` 本地预览生产构建。

## 询盘邮件配置

前端页面可以直接运行，但询盘邮件要真正发送，部署环境还需配置：

- `RESEND_API_KEY`
- `INQUIRY_FROM_EMAIL`
- `INQUIRY_TO_EMAIL`（可选，未配置时使用网站默认收件邮箱）

验证码为可选项；如启用 Cloudflare Turnstile，还需配置对应的站点密钥和服务端密钥。详细说明见 `INQUIRY_SETUP.md`。

不要把真实 API Key 写入源码、聊天记录或再次打包公开传输。

## 当前项目技术信息

- React 19
- Vite 6
- npm / `package-lock.json`
- 开发命令：`npm run dev`
- 生产构建：`npm run build`
