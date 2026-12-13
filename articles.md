---
layout: default
title: Articles
---

## Article History

<div class="commit-log">
  <div class="commit-filter" id="commit-filter" role="group" aria-label="Filter by category">
    <button type="button" class="commit-filter-btn active" data-category="all">All</button>
    {% assign categories = site.posts | map: "categories" | join: "," | split: "," | uniq | sort %}
    {% for cat in categories %}
      <button type="button" class="commit-filter-btn" data-category="{{ cat | slugify }}">{{ cat }}</button>
    {% endfor %}
  </div>

  <ul class="commit-list" id="commit-list">
    {% for post in site.posts %}
      {% assign cat_classes = "" %}
      {% for cat in post.categories %}{% assign cat_classes = cat_classes | append: cat | slugify | append: " " %}{% endfor %}
      <li class="commit-row" data-categories="{{ cat_classes | strip }}">
        <span class="commit-node" aria-hidden="true"></span>
        <div class="commit-row-main">
          <a class="commit-message" href="{{ post.url }}">{{ post.title }}</a>
          <div class="commit-row-meta">
            <code class="commit-sha" data-seed="{{ post.title }}{{ post.date }}" title="commit hash">-------</code>
            <span class="commit-author">espenssk</span>
            <span class="commit-dot">·</span>
            <time class="commit-time" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }}</time>
            <span class="commit-dot">·</span>
            <span class="commit-reading-time">{% include reading-time.html content=post.content %}</span>
          </div>
          <div class="commit-row-labels">
            {% for cat in post.categories %}<span class="label-pill label-category">{{ cat }}</span>{% endfor %}
            {% for tag in post.tags %}<span class="label-pill label-tag">#{{ tag }}</span>{% endfor %}
          </div>
        </div>
      </li>
    {% endfor %}
  </ul>
  <p class="commit-log-empty" id="commit-log-empty" hidden>No articles in this category yet.</p>
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("#commit-filter .commit-filter-btn");
    var rows = document.querySelectorAll("#commit-list .commit-row");
    var empty = document.getElementById("commit-log-empty");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var category = btn.getAttribute("data-category");
        var visible = 0;
        rows.forEach(function (row) {
          var cats = (row.getAttribute("data-categories") || "").split(" ");
          var show = category === "all" || cats.indexOf(category) !== -1;
          row.style.display = show ? "" : "none";
          if (show) visible++;
        });
        if (empty) empty.hidden = visible !== 0;
      });
    });
  });
</script>

