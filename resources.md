---
layout: default
title: Resources
---

{% assign resources = site.data.resources | sort: "title" %}
{% assign categories = resources | map: "category" | uniq | sort %}

<div class="ssms-window">
  <div class="ssms-titlebar" aria-hidden="true">
    <span class="ssms-title">Resources</span>
    <span class="ssms-close">&times;</span>
  </div>
  <div class="ssms-panes">
    <nav class="ssms-explorer" aria-label="Resource categories">
      <ul class="ssms-tree" id="ssms-tree">
        <li class="ssms-tree-item active" data-category="all" tabindex="0" role="button">📁 All Resources</li>
        {% for cat in categories %}
          <li class="ssms-tree-item" data-category="{{ cat | slugify }}" tabindex="0" role="button">📁 {{ cat }}</li>
        {% endfor %}
      </ul>
    </nav>
    <div class="ssms-results">
      <table class="resources-table" id="resources-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {% for resource in resources %}
            <tr data-category="{{ resource.category | slugify }}">
              <td><a href="{{ resource.url }}" target="_blank" rel="noopener noreferrer">{{ resource.title }}</a></td>
              <td><span class="resource-tag">{{ resource.category }}</span></td>
            </tr>
          {% endfor %}
        </tbody>
      </table>
      <p class="db-footer" id="resources-count">({{ resources.size }} rows)</p>
    </div>
  </div>
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var treeItems = document.querySelectorAll(".ssms-tree-item");
    var rows = document.querySelectorAll("#resources-table tbody tr");
    var countEl = document.getElementById("resources-count");

    function selectCategory(item) {
      treeItems.forEach(function (i) { i.classList.remove("active"); });
      item.classList.add("active");
      var cat = item.getAttribute("data-category");
      var visible = 0;
      rows.forEach(function (row) {
        var show = cat === "all" || row.getAttribute("data-category") === cat;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (countEl) countEl.textContent = "(" + visible + " rows)";
    }

    treeItems.forEach(function (item) {
      item.addEventListener("click", function () { selectCategory(item); });
      item.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectCategory(item);
        }
      });
    });
  });
</script>

