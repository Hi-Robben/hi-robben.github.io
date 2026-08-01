# 我的工作台

一个用 GitHub Pages + Jekyll 搭建的个人工作记录网站。日常内容主要使用 Markdown，无需手写 HTML。

## 内容放在哪里

- `planning/index.md`：当天规划，可每天直接覆盖更新。
- `_posts/`：每日工作日志，文件名使用 `YYYY-MM-DD-英文或拼音标题.md`。
- `projects/项目名/index.md`：每个项目的长期页面。
- `_data/navigation.yml`：顶部导航。
- `assets/css/style.scss`：网站样式。

## 新建一篇日志

在 `_posts` 中复制现有文件，按当天日期重命名。例如：

```text
_posts/2026-08-03-daily-review.md
```

文件开头保留：

```yaml
---
title: 今日工作回顾
summary: 一句话摘要
---
```

其余内容直接使用 Markdown 编写。

## 发布每周规划

1. 每天在网站的“每日规划”页面填写内容。
2. 一周结束后点击“导出本周 Markdown”，得到以当周周一日期命名的 `YYYY-MM-DD-weekly-plan.md`。
3. 点击页面上的“发布到日志”，把该文件上传到仓库的 `_posts` 目录并提交。
4. GitHub Pages 构建完成后，该周记录会出现在“历史周报”和“日志归档”中。

网站也支持重新导入由规划页面导出的周报 Markdown，以便在浏览器中继续编辑其中每天的记录。未上传的草稿只保存在当前浏览器。

## 发布到 GitHub Pages

1. 在 GitHub 创建一个空仓库，不勾选自动创建 README。
2. 将本地仓库推送到 GitHub。
3. 打开仓库 `Settings → Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. 分支选择 `main`，目录选择 `/ (root)` 并保存。

如果仓库名是 `用户名.github.io`，网站地址为 `https://用户名.github.io/`。如果是普通仓库名，还需将 `_config.yml` 的 `baseurl` 改成 `/仓库名`。

## 在网页端更新

进入 GitHub 仓库后，可以点击文件右上角的铅笔编辑，也可以在目标目录选择 `Add file → Create new file`。提交后 GitHub Pages 会自动重新生成网站。
