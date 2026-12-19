---
layout: ocean
title: Sitemap
permalink: /sitemap/
redirect_from:
  - /markdown/
  - /md/
  - /markdown.html
  - /misc/
---

<ul class="site-list">
  {% for item in site.data.navigation.main %}
    {% if item.children %}
      {% for child in item.children %}
        <li><a href="{{ child.url | relative_url }}">{{ child.title }}</a></li>
      {% endfor %}
    {% else %}
      <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
    {% endif %}
  {% endfor %}
  {% for story in site.highlights %}
    <li><a href="{{ story.url | relative_url }}">{{ story.title }}</a></li>
  {% endfor %}
  <li><a href="{{ '/cv/' | relative_url }}#teaching">Mentoring and teaching</a></li>
  <li><a href="{{ '/files/cv.pdf' | relative_url }}">Full curriculum vitæ (PDF)</a></li>
</ul>
{% include profiles.html %}
