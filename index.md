---
layout: page
title: Home
sidebar: true
sidebar_order: 1
---

{% assign notes = site.categories.note %}
{% assign articles = site.categories.article %}
{% assign note_subcats = "" | split: "" %}
{% for post in notes %}
  {% for cat in post.categories %}
    {% if cat != "note" %}
      {% unless note_subcats contains cat %}
        {% assign note_subcats = note_subcats | push: cat %}
      {% endunless %}
    {% endif %}
  {% endfor %}
{% endfor %}
{% assign article_subcats = "" | split: "" %}
{% for post in articles %}
  {% for cat in post.categories %}
    {% if cat != "article" %}
      {% unless article_subcats contains cat %}
        {% assign article_subcats = article_subcats | push: cat %}
      {% endunless %}
    {% endif %}
  {% endfor %}
{% endfor %}

<div class="home-categories">
  <div class="home-category-row">
    <div class="home-category-parent">
      <a href="/categories/note/">Note</a><span class="home-category-total">{{ notes.size | default: 0 }}</span>
    </div>
    <div class="home-category-chips">
      {% if note_subcats.size > 0 %}
        {% for subcat in note_subcats %}
          {% assign subcat_count = 0 %}
          {% for post in notes %}
            {% if post.categories contains subcat %}
              {% assign subcat_count = subcat_count | plus: 1 %}
            {% endif %}
          {% endfor %}
          <a class="category-chip" href="/categories/note/#{{ subcat | slugify }}">{{ subcat }}<span class="category-chip-count">{{ subcat_count }}</span></a>
        {% endfor %}
      {% else %}
        <span class="home-category-empty">—</span>
      {% endif %}
    </div>
  </div>
  <div class="home-category-row">
    <div class="home-category-parent">
      <a href="/categories/article/">Article</a><span class="home-category-total">{{ articles.size | default: 0 }}</span>
    </div>
    <div class="home-category-chips">
      {% if article_subcats.size > 0 %}
        {% for subcat in article_subcats %}
          {% assign subcat_count = 0 %}
          {% for post in articles %}
            {% if post.categories contains subcat %}
              {% assign subcat_count = subcat_count | plus: 1 %}
            {% endif %}
          {% endfor %}
          <a class="category-chip" href="/categories/article/#{{ subcat | slugify }}">{{ subcat }}<span class="category-chip-count">{{ subcat_count }}</span></a>
        {% endfor %}
      {% else %}
        <span class="home-category-empty">—</span>
      {% endif %}
    </div>
  </div>
</div>

---

## About

**ks/ksprsk** · 지병찬 (Chi, Byoungchan)<br>
Born May 24, 2002

글쓰기에 좀 많이 약해서, 어떻게든 늘어놓으려고 시작한 블로그입니다.


### Interests

*For Fun*

- Supporting Arsenal since 2020
- Vocaloid (Jin, iyowa), rhythm game music
- BMS/rhythm games, Project Sekai
- Some manga/anime
- Football Manager, Team Fortress 2, Persona 3/4, FFX, etc.

*Tedious*

- Math
- Bridging abstract concepts and applications
- Cryptography, Cryptanalysis
- Mathematical/Computational Psychology(but not Psychology)
- Late Wittgenstein
- LLMs and other AI(but not agents, prompt engineering, etc.)

*...and things I've forgotten*

---

### Contact

Social: [X](https://x.com/ksprsk_) · [Instagram](https://instagram.com/ks_byoungchan) · Discord (ksprsk)<br>
Work: [GitHub](https://github.com/ksprsk) · bchan052415@gmail.com

[CV](/cv.pdf)


---


> "Die Begründung aber, die Rechtfertigung der Evidenz kommt zu einem Ende; – das Ende aber ist nicht, daß uns gewisse Sätze unmittelbar als wahr einleuchten, also eine Art *Sehen* unsrerseits, sondern unser *Handeln*, welches am Grunde des Sprachspiels liegt."
>
> — Wittgenstein, *On Certainty*, §204
