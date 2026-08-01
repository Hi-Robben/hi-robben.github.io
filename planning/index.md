---
title: 每日规划
permalink: /planning/
---

<div class="planner" id="plannerApp">
  <div class="planner-heading">
    <div>
      <p class="eyebrow">DAILY PLANNER</p>
      <h1>每日规划</h1>
    </div>
    <label class="date-picker">
      <span>规划日期</span>
      <input id="planDate" type="date">
      <small id="weekRange"></small>
    </label>
  </div>

  <div class="planner-notice" role="note">
    <strong>每天填写，每周归档</strong>
    <span>新增或修改后立即保存。导出时会自动汇总所选日期所在周的全部内容。</span>
  </div>

  <section class="planner-section" aria-labelledby="taskTitle">
    <div class="section-heading">
      <div>
        <p class="section-number">01</p>
        <h2 id="taskTitle">今日重点</h2>
      </div>
      <span class="item-count" id="taskCount">0 项</span>
    </div>

    <form class="add-form" id="taskForm">
      <label class="sr-only" for="taskInput">新增重点任务</label>
      <input id="taskInput" type="text" maxlength="100" placeholder="输入一项今天要完成的任务" required>
      <button type="submit">添加任务</button>
    </form>
    <ul class="planner-list task-list" id="taskList"></ul>
    <p class="empty-state" id="taskEmpty">还没有任务，从最重要的一件事开始。</p>
  </section>

  <section class="planner-section" aria-labelledby="scheduleTitle">
    <div class="section-heading">
      <div>
        <p class="section-number">02</p>
        <h2 id="scheduleTitle">时间安排</h2>
      </div>
    </div>

    <form class="add-form schedule-form" id="scheduleForm">
      <label class="sr-only" for="scheduleTime">时间</label>
      <input id="scheduleTime" type="text" maxlength="30" placeholder="如 09:00–11:00" required>
      <label class="sr-only" for="scheduleText">安排</label>
      <input id="scheduleText" type="text" maxlength="100" placeholder="输入安排内容" required>
      <label class="sr-only" for="scheduleStatus">状态</label>
      <select id="scheduleStatus" aria-label="状态">
        <option>待开始</option>
        <option>进行中</option>
        <option>已完成</option>
        <option>已取消</option>
      </select>
      <button type="submit">添加安排</button>
    </form>

    <div class="table-wrap" id="scheduleTableWrap">
      <table class="planner-table">
        <thead><tr><th>时间</th><th>安排</th><th>状态</th><th><span class="sr-only">操作</span></th></tr></thead>
        <tbody id="scheduleList"></tbody>
      </table>
    </div>
    <p class="empty-state" id="scheduleEmpty">暂时没有时间安排。</p>
  </section>

  <section class="planner-section" aria-labelledby="noteTitle">
    <div class="section-heading">
      <div>
        <p class="section-number">03</p>
        <h2 id="noteTitle">随手记录</h2>
      </div>
    </div>

    <form class="add-form note-form" id="noteForm">
      <label class="sr-only" for="noteCategory">记录分类</label>
      <select id="noteCategory" aria-label="记录分类">
        <option>等待处理</option>
        <option>遇到的问题</option>
        <option>明天继续</option>
        <option>想法</option>
      </select>
      <label class="sr-only" for="noteInput">记录内容</label>
      <input id="noteInput" type="text" maxlength="200" placeholder="随手记下一件事" required>
      <button type="submit">添加记录</button>
    </form>
    <ul class="planner-list note-list" id="noteList"></ul>
    <p class="empty-state" id="noteEmpty">这里可以记下问题、等待事项或明天的线索。</p>
  </section>

  <div class="planner-actions">
    <button class="button-secondary" id="exportPlan" type="button">导出本周 Markdown</button>
    <label class="button-secondary file-button" for="importPlan">
      导入 Markdown
      <input id="importPlan" type="file" accept=".md,text/markdown,text/plain">
    </label>
    <a class="button-publish" href="https://github.com/Hi-Robben/hi-robben.github.io/upload/main/_posts" target="_blank" rel="noopener">发布到日志</a>
    <button class="button-danger" id="clearPlan" type="button">清空当天内容</button>
    <p id="importStatus" aria-live="polite">草稿仅保存在当前浏览器。每周导出一次，再点击“发布到日志”上传到 GitHub 即可永久保存。</p>
  </div>

  <section class="planner-section history-section" aria-labelledby="historyTitle">
    <div class="section-heading">
      <div>
        <p class="section-number">ARCHIVE</p>
        <h2 id="historyTitle">历史周报</h2>
      </div>
      <a href="{{ '/daily/' | relative_url }}">查看全部日志</a>
    </div>

    {% assign plan_posts = site.posts | where: "type", "weekly-plan" %}
    {% if plan_posts.size > 0 %}
    <ul class="history-list">
      {% for post in plan_posts limit:10 %}
      <li>
        <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time>
      </li>
      {% endfor %}
    </ul>
    {% else %}
    <p class="empty-state">还没有发布的周报。导出并上传第一周的 Markdown 后，它会显示在这里。</p>
    {% endif %}
  </section>

  <noscript>此页面需要启用 JavaScript 才能在线添加内容。</noscript>
</div>

<script src="{{ '/assets/js/planning.js' | relative_url }}" defer></script>
