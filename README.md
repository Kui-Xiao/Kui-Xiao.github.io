# 个人主页

基于 Vite + React + Tailwind CSS 的个人主页，渐变玻璃拟态风格，支持深色 / 浅色主题。

## 特性

- **真实数据驱动**：头像、仓库、Star、贡献热力图来自 GitHub API
- **离线兜底**：内置数据快照，GitHub API 不可用或限流时照常显示
- **本地缓存**：GitHub 数据缓存 6 小时，避免重复请求
- **主题切换**：深色 / 浅色，偏好保存在 localStorage
- **响应式**：桌面、平板、手机均已适配
- **零外部 CDN**：字体走系统字体栈，国内访问无阻塞

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 产物在 dist/
npm run preview  # 预览生产构建
```

## 修改内容

**所有内容都在 [`src/data/profile.js`](src/data/profile.js)**，这是唯一需要手动维护的文件：

| 字段 | 说明 |
| --- | --- |
| `name` / `nameZh` | 英文名、中文名（留空则不显示） |
| `role` | 身份头衔，如「博士研究生 · 理论核物理」（留空则不显示） |
| `tagline` | 一句话自我介绍 |
| `location` | 所在城市（留空则不显示） |
| `bio` | 简介段落数组（留空数组则不显示） |
| `email` | 邮箱，会生成一键复制按钮（留空则不显示） |
| `links` | ORCID、Google Scholar、博客等（留空则不显示） |
| `featuredProjects` | 精选项目，支持多个，`primary: true` 的会大卡片展示 |
| `interestClusters` | 兴趣分组，`repos` 里填真实 Star 过的仓库全名 |

留空的字段页面会自动隐藏对应位置，不会出现空白占位。

### 更新数据快照

`src/data/snapshot.json` 是构建时内联的兜底数据。想让它跟上最新状态，重新生成一次即可：

```bash
curl -s "https://api.github.com/users/Kui-Xiao" -o /tmp/user.json
curl -s "https://api.github.com/users/Kui-Xiao/repos?per_page=100&sort=updated" -o /tmp/repos.json
curl -s "https://api.github.com/users/Kui-Xiao/starred?per_page=100" -o /tmp/starred.json
curl -s "https://github-contributions-api.jogruber.de/v4/Kui-Xiao?y=last" -o /tmp/contrib.json
```

然后按 `snapshot.json` 的结构合并写入。不更新也不影响使用——页面会优先用实时数据。

## 部署到 GitHub Pages

1. 在 GitHub 上创建名为 **`Kui-Xiao.github.io`** 的公开仓库（用户名必须完全一致）
2. 把本项目推送到该仓库的 `main` 分支
3. 仓库 Settings → Pages → Source 选择 **GitHub Actions**
4. 推送后 Actions 自动构建并发布到 `https://kui-xiao.github.io`

`.github/workflows/deploy.yml` 已配置好，无需改动。

> 若改为部署到项目页（`Kui-Xiao.github.io/<仓库名>/`），需要把 `vite.config.js` 里的 `base` 改成 `'/<仓库名>/'`。

## 目录结构

```
src/
├── data/
│   ├── profile.js      # ← 改这里
│   └── snapshot.json   # 离线兜底数据
├── lib/
│   ├── github.js       # GitHub API + 缓存 + 降级
│   └── format.js       # 格式化工具
├── hooks/
│   ├── useGitHubData.js
│   └── useTheme.js
└── components/         # 各区块组件
```

## 数据来源

- [GitHub REST API](https://docs.github.com/rest) — 用户、仓库、Star
- [github-contributions-api](https://github.com/grubersjoe/github-contributions-api) — 贡献热力图

未认证的 GitHub API 限制为每小时 60 次请求，页面已做缓存与降级，正常访问不会触发限流。
