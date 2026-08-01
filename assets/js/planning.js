(function () {
  "use strict";

  var STORAGE_KEY = "hi-robben-daily-planner-v1";
  var dateInput = document.getElementById("planDate");
  var taskForm = document.getElementById("taskForm");
  var scheduleForm = document.getElementById("scheduleForm");
  var noteForm = document.getElementById("noteForm");
  var taskList = document.getElementById("taskList");
  var scheduleList = document.getElementById("scheduleList");
  var noteList = document.getElementById("noteList");
  var store = loadStore();

  function localDate() {
    var now = new Date();
    var offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 10);
  }

  function parseDate(value) {
    return new Date(value + "T12:00:00");
  }

  function formatDate(date) {
    var offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  }

  function weekInfo(value) {
    var selected = parseDate(value);
    var weekday = (selected.getDay() + 6) % 7;
    var monday = new Date(selected);
    monday.setDate(selected.getDate() - weekday);
    var sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    var thursday = new Date(monday);
    thursday.setDate(monday.getDate() + 3);
    var weekYear = thursday.getFullYear();
    var januaryFourth = new Date(weekYear, 0, 4, 12);
    var januaryWeekday = (januaryFourth.getDay() + 6) % 7;
    var firstMonday = new Date(januaryFourth);
    firstMonday.setDate(januaryFourth.getDate() - januaryWeekday);
    var weekNumber = 1 + Math.round((monday.getTime() - firstMonday.getTime()) / 604800000);

    return {
      monday: monday,
      sunday: sunday,
      label: weekYear + "-W" + String(weekNumber).padStart(2, "0"),
      title: weekYear + "年第" + weekNumber + "周工作日志"
    };
  }

  function datesInWeek(value) {
    var info = weekInfo(value);
    return Array.from({ length: 7 }, function (_, index) {
      var date = new Date(info.monday);
      date.setDate(info.monday.getDate() + index);
      return formatDate(date);
    });
  }

  function updateWeekRange() {
    var info = weekInfo(dateInput.value);
    document.getElementById("weekRange").textContent = info.label + " · " + formatDate(info.monday) + " 至 " + formatDate(info.sunday);
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  function currentPlan() {
    var date = dateInput.value;
    if (!store[date]) store[date] = { tasks: [], schedule: [], notes: [] };
    return store[date];
  }

  function makeButton(label, className, action) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.setAttribute("aria-label", label);
    button.addEventListener("click", action);
    return button;
  }

  function removeItem(collection, id) {
    var plan = currentPlan();
    plan[collection] = plan[collection].filter(function (item) { return item.id !== id; });
    saveStore();
    render();
  }

  function renderTasks(plan) {
    taskList.textContent = "";
    plan.tasks.forEach(function (task) {
      var item = document.createElement("li");
      if (task.done) item.className = "is-done";

      var label = document.createElement("label");
      var checkbox = document.createElement("input");
      var text = document.createElement("span");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.addEventListener("change", function () {
        task.done = checkbox.checked;
        saveStore();
        render();
      });
      text.textContent = task.text;
      label.appendChild(checkbox);
      label.appendChild(text);
      item.appendChild(label);
      item.appendChild(makeButton("删除任务", "icon-button", function () { removeItem("tasks", task.id); }));
      taskList.appendChild(item);
    });

    document.getElementById("taskEmpty").hidden = plan.tasks.length > 0;
    document.getElementById("taskCount").textContent = plan.tasks.filter(function (task) { return !task.done; }).length + " 项待完成";
  }

  function renderSchedule(plan) {
    scheduleList.textContent = "";
    plan.schedule.forEach(function (entry) {
      var row = document.createElement("tr");
      [entry.time, entry.text].forEach(function (value) {
        var cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      var statusCell = document.createElement("td");
      var status = document.createElement("select");
      ["待开始", "进行中", "已完成", "已取消"].forEach(function (value) {
        var option = document.createElement("option");
        option.textContent = value;
        option.selected = value === entry.status;
        status.appendChild(option);
      });
      status.setAttribute("aria-label", entry.text + "的状态");
      status.addEventListener("change", function () {
        entry.status = status.value;
        saveStore();
      });
      statusCell.appendChild(status);
      row.appendChild(statusCell);

      var actionCell = document.createElement("td");
      actionCell.appendChild(makeButton("删除安排", "icon-button", function () { removeItem("schedule", entry.id); }));
      row.appendChild(actionCell);
      scheduleList.appendChild(row);
    });

    document.getElementById("scheduleTableWrap").hidden = plan.schedule.length === 0;
    document.getElementById("scheduleEmpty").hidden = plan.schedule.length > 0;
  }

  function renderNotes(plan) {
    noteList.textContent = "";
    plan.notes.forEach(function (note) {
      var item = document.createElement("li");
      var content = document.createElement("div");
      var category = document.createElement("span");
      var text = document.createElement("span");
      category.className = "note-category";
      category.textContent = note.category;
      text.textContent = note.text;
      content.appendChild(category);
      content.appendChild(text);
      item.appendChild(content);
      item.appendChild(makeButton("删除记录", "icon-button", function () { removeItem("notes", note.id); }));
      noteList.appendChild(item);
    });

    document.getElementById("noteEmpty").hidden = plan.notes.length > 0;
  }

  function render() {
    var plan = currentPlan();
    updateWeekRange();
    renderTasks(plan);
    renderSchedule(plan);
    renderNotes(plan);
  }

  taskForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.getElementById("taskInput");
    currentPlan().tasks.push({ id: uid(), text: input.value.trim(), done: false });
    input.value = "";
    saveStore();
    render();
    input.focus();
  });

  scheduleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var time = document.getElementById("scheduleTime");
    var text = document.getElementById("scheduleText");
    var status = document.getElementById("scheduleStatus");
    currentPlan().schedule.push({ id: uid(), time: time.value.trim(), text: text.value.trim(), status: status.value });
    time.value = "";
    text.value = "";
    status.value = "待开始";
    saveStore();
    render();
    time.focus();
  });

  noteForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var category = document.getElementById("noteCategory");
    var input = document.getElementById("noteInput");
    currentPlan().notes.push({ id: uid(), category: category.value, text: input.value.trim() });
    input.value = "";
    saveStore();
    render();
    input.focus();
  });

  dateInput.addEventListener("change", render);

  document.getElementById("clearPlan").addEventListener("click", function () {
    if (!window.confirm("确定清空 " + dateInput.value + " 的全部规划吗？")) return;
    delete store[dateInput.value];
    saveStore();
    render();
  });

  document.getElementById("exportPlan").addEventListener("click", function () {
    var info = weekInfo(dateInput.value);
    var weekdays = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];
    var lines = ["---", "title: " + info.title, "date: " + formatDate(info.monday), "type: weekly-plan", "week: " + info.label, "summary: " + formatDate(info.monday) + " 至 " + formatDate(info.sunday) + " 的工作规划与复盘", "---", "", "# " + info.title, ""];

    datesInWeek(dateInput.value).forEach(function (date, index) {
      var plan = store[date] || { tasks: [], schedule: [], notes: [] };
      lines.push("## " + date + " " + weekdays[index], "", "### 今日重点", "");
      if (plan.tasks.length) {
        plan.tasks.forEach(function (task) { lines.push("- [" + (task.done ? "x" : " ") + "] " + task.text); });
      } else lines.push("- 暂无");
      lines.push("", "### 时间安排", "", "| 时间 | 安排 | 状态 |", "| --- | --- | --- |");
      if (plan.schedule.length) {
        plan.schedule.forEach(function (entry) { lines.push("| " + entry.time + " | " + entry.text + " | " + entry.status + " |"); });
      } else lines.push("| — | 暂无 | — |");
      lines.push("", "### 随手记录", "");
      if (plan.notes.length) {
        plan.notes.forEach(function (note) { lines.push("- **" + note.category + "**：" + note.text); });
      } else lines.push("- 暂无");
      lines.push("");
    });

    var blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = formatDate(info.monday) + "-weekly-plan.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  });

  function parsePlanMarkdown(markdown) {
    var plans = {};
    var firstDate = "";
    var currentDate = "";
    var section = "";

    markdown.split(/\r?\n/).forEach(function (line) {
      var heading = line.trim();
      var dayMatch = heading.match(/^##\s+(\d{4}-\d{2}-\d{2})(?:\s+.*)?$/);
      if (dayMatch) {
        currentDate = dayMatch[1];
        if (!firstDate) firstDate = currentDate;
        plans[currentDate] = { tasks: [], schedule: [], notes: [] };
        section = "";
        return;
      }
      if (heading === "### 今日重点") { section = "tasks"; return; }
      if (heading === "### 时间安排") { section = "schedule"; return; }
      if (heading === "### 随手记录") { section = "notes"; return; }
      if (/^#{2,3}\s/.test(heading)) { section = ""; return; }
      if (!currentDate || !plans[currentDate]) return;

      if (section === "tasks") {
        var taskMatch = line.match(/^- \[([ xX])\]\s+(.+)$/);
        if (taskMatch && taskMatch[2] !== "暂无") {
          plans[currentDate].tasks.push({ id: uid(), text: taskMatch[2].trim(), done: taskMatch[1].toLowerCase() === "x" });
        }
      }

      if (section === "schedule") {
        var cells = line.split("|").slice(1, -1).map(function (cell) { return cell.trim(); });
        if (cells.length === 3 && cells[0] !== "时间" && !/^---+$/.test(cells[0]) && cells[1] !== "暂无") {
          plans[currentDate].schedule.push({ id: uid(), time: cells[0], text: cells[1], status: cells[2] });
        }
      }

      if (section === "notes") {
        var noteMatch = line.match(/^- \*\*(.+?)\*\*[：:]\s*(.+)$/);
        if (noteMatch && noteMatch[2] !== "暂无") {
          plans[currentDate].notes.push({ id: uid(), category: noteMatch[1].trim(), text: noteMatch[2].trim() });
        }
      }
    });

    return { date: firstDate, plans: plans };
  }

  document.getElementById("importPlan").addEventListener("change", function (event) {
    var file = event.target.files[0];
    var status = document.getElementById("importStatus");
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      status.textContent = "文件过大，请选择小于 2 MB 的 Markdown 文件。";
      event.target.value = "";
      return;
    }

    var reader = new FileReader();
    reader.onload = function () {
      var imported = parsePlanMarkdown(String(reader.result));
      var importedDates = Object.keys(imported.plans);
      var total = importedDates.reduce(function (sum, date) {
        var plan = imported.plans[date];
        return sum + plan.tasks.length + plan.schedule.length + plan.notes.length;
      }, 0);
      if (!imported.date || total === 0) {
        status.textContent = "未识别出周规划内容，请选择由本页面导出的 Markdown 文件。";
        event.target.value = "";
        return;
      }

      var hasExisting = importedDates.some(function (date) {
        var existing = store[date];
        return existing && (existing.tasks.length + existing.schedule.length + existing.notes.length > 0);
      });
      if (hasExisting && !window.confirm("这一周已有本地内容，是否用导入的周报覆盖？")) {
        event.target.value = "";
        return;
      }

      importedDates.forEach(function (date) { store[date] = imported.plans[date]; });
      dateInput.value = imported.date;
      saveStore();
      render();
      status.textContent = "已导入 " + weekInfo(imported.date).label + "，共 " + total + " 条内容。";
      event.target.value = "";
    };
    reader.onerror = function () {
      status.textContent = "读取文件失败，请重新选择。";
      event.target.value = "";
    };
    reader.readAsText(file, "UTF-8");
  });

  dateInput.value = localDate();
  render();
})();
