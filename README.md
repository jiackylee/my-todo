# 待办清单 my-todo

一个简洁现代的待办清单网页，纯静态实现，零依赖。

## 功能

- ✏️ 添加任务
- ✅ 勾选完成（划线效果）
- 🗑️ 删除任务
- 💾 localStorage 自动持久化，刷新不丢
- 📱 响应式设计，手机端自适应

## 技术栈

- 原生 HTML + CSS + JavaScript
- 无构建工具、无 npm 依赖
- 数据存储：浏览器 `localStorage`

## 本地预览

直接双击 `index.html` 即可，或在项目目录执行：

```bash
open index.html
```

## 在线访问

> 部署到 Cloudflare Pages 后填入：`https://<your-project>.pages.dev`

## 项目结构

```
my-project/
├── index.html      # 页面结构
├── style.css       # 现代简洁样式
├── app.js          # 交互逻辑 + 持久化
└── README.md
```

## License

MIT
