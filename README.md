# 英文名花园 · GitHub Pages + Supabase

这个仓库是原测评站的静态前端和 Supabase 后端。前端以 Vite 构建，通过 GitHub Actions 发布到 GitHub Pages；密码次数和结果保存在 Supabase Postgres，由 Edge Function 处理。

## 配置与部署

1. 在 Supabase 创建项目。
2. 将 `supabase/migrations/202611300001_name_garden.sql` 在 SQL Editor 中执行，或使用 Supabase CLI `supabase db push`。
3. 在 Supabase Edge Function Secrets 设置 `ADMIN_PIN` 和 `ALLOWED_ORIGINS`。后者填写 GitHub Pages 的完整来源，例如 `https://owner.github.io`；多个来源用英文逗号分隔。`SUPABASE_URL` 和 `SUPABASE_SERVICE_ROLE_KEY` 由 Supabase 自动提供，不能加入前端配置。
4. 部署函数：`supabase functions deploy garden-api --no-verify-jwt`。
5. 工作流中的 `VITE_SUPABASE_URL` 是公开的项目 URL；如果迁移 Supabase 项目，需要更新它。
6. 在 GitHub 仓库 Settings → Pages，将 Build and deployment 的 Source 设为 **GitHub Actions**。推送 `main` 后工作流自动发布。
7. 初始密码已从旧站迁移。新密码可在 `/#/admin` 管理页生成。不要把密码 CSV 或服务端密钥提交到公开仓库。

本地构建：`npm ci && npm run build`。本地预览：`npm run dev`，并在 `.env.local` 中设置 `VITE_SUPABASE_URL`。

结果链接使用 `/#/result/UUID`，以适应 GitHub Pages 的静态文件托管。旧站点的历史结果链接仍由旧站点提供服务。
