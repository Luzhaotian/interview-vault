# 面试题库 Interview Vault

本地面试题库，支持查题看答案和刷题练习。

## 启动

```bash
npm install
npm run dev
```

开发地址：http://127.0.0.1:5188/

线上地址：https://luzhaotian.github.io/interview-vault/

## 功能

- 按分类、难度、关键词查题
- 题目详情默认展开答案，追问也带参考答案
- 顺序练习、随机练习、每日一题、错题和收藏
- 进度保存在浏览器本地

## 题目位置

题目是 `content/questions/` 下的 Markdown 文件。新增题目时保持现有 frontmatter 字段即可；`followUps` 需要同时写 `question` 和 `answer`。追问答案可以写成多行，解析时会拼成一段完整参考答案。

## 开发校验

```bash
npm run format
npm run lint
npm run typecheck
npm test
```

提交前会自动格式化并检查暂存文件，提交说明需使用 Conventional Commits，例如 `feat: 增加题库`、`fix: 修复搜索结果`。
