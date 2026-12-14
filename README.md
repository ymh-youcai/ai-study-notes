# AI 应用学习笔记 📒

《人工智能应用》课程实践作品：一个记录 AI 工具学习与上手过程的静态笔记网站。

**在线访问**：<https://ymh-youcai.github.io/ai-study-notes/>

## 内容板块

- 课程概览与学习闭环（考核方式、工具箱）
- AI 工具注册指南（ChatGPT / Gemini / Kimi / DeepSeek / Codex / Obsidian）
- 把 DeepSeek 配置到 Codex（API Key、config.toml、一键脚本、踩坑）
- 用 AI 创建第一个项目（Codex 交互式 / exec 模式）
- 提交作业到 D2RS 作业提交站（完整流程与易错点）
- 部署到 GitHub Pages（网页操作 + git 命令行）
- 扩展专题：Deep Research 实战、Prompt 写作、Markdown 速查、Git 速查、FAQ
- AI4S 与智能体技能：按“先部署 Skill，再学习 MCP / Agent / RAG”的课堂顺序，记录余弦相似度、嘉立创 EDA 案例，以及油菜施肥智能体 Skill 的设计、验证与发布

## 技术说明

- 纯 HTML / CSS / JS，无构建工具，GitHub Pages 直接托管
- 单页结构：左侧目录（滚动高亮）+ 右侧正文
- 深色 / 浅色主题切换（localStorage 记忆）
- 代码块一键复制

## 本地预览

```bash
python -m http.server 8000
# 或
npx serve .
```

然后浏览器打开 <http://localhost:8000>。

## 更新网站

```bash
git add .
git commit -m "update: 说明文字"
git push
```

push 后 GitHub Actions 会自动重新部署，1–3 分钟内生效。

## 如何修改网站信息

- 仓库地址 / 页脚链接：编辑 `assets/main.js` 顶部的 `REPO_URL`
- 页面内容：全部在 `index.html`，按 `<section id="...">` 分节
- 配色与字体：编辑 `assets/style.css` 顶部 `:root` 变量

## 许可证

内容仅供课程学习交流使用。
