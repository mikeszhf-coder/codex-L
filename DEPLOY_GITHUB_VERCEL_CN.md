# GitHub 与 Vercel 上传说明

## 项目类型

本项目是 **React + Vite** 网站，不是 Next.js 项目。

## 上传到 GitHub

1. 在 GitHub 新建仓库，例如 `CODEX-L`。
2. 打开仓库的 **Add file → Upload files**。
3. 将本交付文件夹内的全部文件和文件夹拖入上传区域。
4. 确认根目录能直接看到 `package.json`、`package-lock.json`、`src/`、`public/` 和 `vercel.json`。
5. 提交上传。

不要只上传 ZIP 文件，因为 GitHub 不会自动解压 ZIP 中的项目源码。

## 从 Vercel 部署

1. 在 Vercel 中选择 **Add New → Project**。
2. 导入刚才创建的 GitHub 仓库。
3. Framework Preset 选择 **Vite**。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `dist/client`。
6. 点击 Deploy。

仓库根目录的 `vercel.json` 已包含上述构建设置和前端路由回退规则，通常无需手动修改。

## 联系表单邮件

网站页面和联系表单可以正常显示。若要让线上表单真正发送邮件，需要在部署环境中另外配置：

- `RESEND_API_KEY`
- `INQUIRY_FROM_EMAIL`
- `INQUIRY_TO_EMAIL`（可选）

不要把真实密钥上传到 GitHub。
