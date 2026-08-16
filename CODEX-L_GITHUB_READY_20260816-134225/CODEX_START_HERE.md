# 在另一台电脑用 Codex 继续修改与预览

## 重要说明

不要直接在 ZIP 压缩包中打开或编辑文件。先完整解压，然后让 Codex 打开解压后的项目文件夹。

正确的项目根目录中应能直接看到：

- `AGENTS.md`
- `package.json`
- `package-lock.json`
- `src/`
- `public/`
- `worker/`

## 第一次打开

1. 在另一台电脑安装 Node.js 20 或更高版本。
2. 安装并登录 Codex。
3. 将 ZIP 完整解压到一个普通文件夹，例如 `D:\ForeverTime-Website`。
4. 在 Codex 中打开这个解压后的项目文件夹，而不是打开 ZIP，也不要只打开 `src` 子目录。
5. 在新任务中把下面这段话发给 Codex：

> 请先阅读项目根目录的 AGENTS.md 和 TRANSFER_GUIDE_CN.md。然后检查 Node/npm 环境，运行 npm ci、npm run build 和 npm run test:sites。测试通过后运行 npm run dev，并打开本地预览。请保留现有设计和项目结构，在此基础上继续修改。

Codex 可以在项目目录中执行这些命令，并继续读取、编辑和预览网站。

## 日常预览

首次安装依赖后，以后通常只需要让 Codex运行：

```bash
npm run dev
```

终端会显示本地地址。Vite 默认通常使用 `http://localhost:5173/`；如果端口被占用，会自动选择其他端口，以终端实际显示为准。

## 更换电脑后仍需单独提供的内容

为了避免泄露密钥，压缩包不包含任何 `.env` 文件或真实 API Key。询盘邮件上线时，需要在部署环境重新配置：

- `RESEND_API_KEY`
- `INQUIRY_FROM_EMAIL`
- `INQUIRY_TO_EMAIL`（可选）

具体说明见 `INQUIRY_SETUP.md`。

## Codex 项目上下文

`AGENTS.md` 已保存在项目根目录，包含当前首页设计方向、多语言页面、Quartz 独立产品页以及不能随意改动的项目约束。另一台电脑上的 Codex 打开项目后应先阅读它，才能延续当前工作方式。

