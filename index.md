---
title: 首页
---

# 把工作变成可以回看的积累

<p class="lead">这里集中整理正在推进的项目、当天计划、工作日志和阶段复盘。第一版先保持简单，让记录本身成为最顺手的事情。</p>

<div class="grid">
  <section class="card">
    <h3><a href="{{ '/projects/' | relative_url }}">项目导航</a></h3>
    <p>按项目归档背景、进展、资料、决策与下一步。</p>
  </section>
  <section class="card">
    <h3><a href="{{ '/planning/' | relative_url }}">每日规划</a></h3>
    <p>记录今天最重要的事项、时间安排和完成情况。</p>
  </section>
  <section class="card">
    <h3><a href="{{ '/daily/' | relative_url }}">最近日志</a></h3>
    <p>按日期回看每天做了什么、遇到什么问题、学到什么。</p>
  </section>
  <section class="card">
    <h3>阶段复盘</h3>
    <p>后续可增加周报、月报和年度总结页面。</p>
  </section>
</div>

## 最近更新

{% if site.posts.size > 0 %}
{% for post in site.posts limit:5 %}
- {{ post.date | date: "%Y-%m-%d" }} · [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
{% else %}
还没有日志。可以从创建第一篇 Markdown 日志开始。
{% endif %}

