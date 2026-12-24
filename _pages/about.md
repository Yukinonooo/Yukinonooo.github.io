---
layout: home
permalink: /
excerpt: "Guotao Liang · Beihang University. Large language models, editable vector graphics, animation and reinforcement learning."
redirect_from:
  - /about/
  - /about.html
---

<section class="intro" id="about-me" aria-labelledby="profile-name">
  <div class="bio">
    <div class="identity">
      <img class="portrait" src="{{ site.author.avatar | relative_url }}" alt="{{ site.author.name }}" width="100" height="100">
      <div>
        <h1 id="profile-name">{{ site.author.name }} <span lang="zh-CN">梁国涛</span></h1>
        <div class="affiliation">
          <span class="en">{{ site.author.bio }}</span><span class="zh">北京航空航天大学</span>
          <span class="location"><svg aria-hidden="true"><use href="#pin"/></svg><span class="en">{{ site.author.location }}</span><span class="zh">中国，北京</span></span>
        </div>
      </div>
    </div>
    <p class="en">I’m a master’s student in Software Engineering at Beihang University, advised by <a href="https://yuqian1023.github.io/">Prof. Qian Yu</a>. I study how large language models can write SVG code to create <strong>editable illustrations and animations</strong>.</p>
    <p class="zh">我在北京航空航天大学攻读软件工程硕士，导师是<a href="https://yuqian1023.github.io/">于茜老师</a>。我研究如何让大语言模型编写 SVG 代码，生成<strong>可编辑的矢量插图和动画</strong>。</p>
    <p class="en">I’m currently an ACE intern at Xiaohongshu (rednote), working on <strong>reinforcement learning</strong> for the <a href="https://studio.dots.ai/dots/dots3-zh.html">dots</a> foundation models.</p>
    <p class="zh">目前我通过 ACE 顶尖人才计划在小红书实习，参与 <a href="https://studio.dots.ai/dots/dots3-zh.html">dots</a> 基础模型的<strong>强化学习后训练</strong>。</p>
    <div class="contacts">
      <span class="mail"><a href="mailto:{{ site.author.email }}"><svg aria-hidden="true"><use href="#mail"/></svg>{{ site.author.email }}</a>
        <button type="button" class="copy js-only" data-email="{{ site.author.email }}"><svg aria-hidden="true"><use href="#copy"/></svg><span class="sr-only"><span class="en">Copy email</span><span class="zh">复制邮箱</span></span></button>
        <span class="copy-status" role="status"></span>
      </span>
      <a href="{{ site.author.googlescholar }}"><svg aria-hidden="true"><use href="#scholar"/></svg><span class="en">Google Scholar</span><span class="zh">谷歌学术</span></a>
      <a href="https://github.com/{{ site.author.github }}"><svg aria-hidden="true"><use href="#github"/></svg>GitHub</a>
    </div>
  </div>
  {% include wing.html %}
</section>

<div class="demos">
  <a class="demo" href="https://xvision-lab.com/" target="_blank" rel="noopener">
    <img src="{{ '/images/xvision-pelican.svg' | relative_url }}" width="76" height="76" alt="">
    <span class="demo-copy">
      <strong>XVision-Lab</strong>
      <span class="en">Turn text or images into editable SVGs.</span>
      <span class="zh">用文字或图片生成可编辑的 SVG。</span>
      <span class="demo-action"><span class="en">Open the studio</span><span class="zh">在线创作</span><svg aria-hidden="true"><use href="#ext"/></svg></span>
    </span>
  </a>
  <a class="demo" href="https://xvision-lab.com/#svgfaith" target="_blank" rel="noopener">
    <img src="{{ '/images/svgfaith/crescent.png' | relative_url }}" width="76" height="76" alt="">
    <span class="demo-copy">
      <strong>SVGFaith-Score</strong>
      <span class="en">Which SVG follows the prompt more closely?</span>
      <span class="zh">两张图，哪张更符合提示词？</span>
      <span class="demo-action"><span class="en">Try 8 pairs</span><span class="zh">挑战 8 组对比题</span><svg aria-hidden="true"><use href="#ext"/></svg></span>
    </span>
  </a>
</div>

<section id="research" class="section research" aria-labelledby="research-title">
  <div class="section-heading">
    <h2 id="research-title"><span class="en">Research</span><span class="zh">研究成果</span></h2>
    <div class="filters js-only" role="group" aria-labelledby="research-title">
      {% for type in site.data.research.types %}
      <button type="button" data-filter="{{ type.id }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}">
        <span class="en">{{ type.en }}</span><span class="zh">{{ type.zh }}</span>
      </button>
      {% endfor %}
    </div>
  </div>
  <div class="works">
    {% for work in site.data.research.works %}
    <article class="work" data-type="{{ work.type }}" id="{{ work.id }}" aria-labelledby="title-{{ work.id }}">
      {% if work.anchor %}<span id="{{ work.anchor }}" class="old-anchor"></span>{% endif %}
      <div class="teaser">
        <a class="zoom" href="{{ work.image | relative_url }}" aria-label="{{ work.title | escape }} · Figure">
          {% if work.videos %}
          <span class="animations">
            {% for n in work.videos %}
            {% assign clip = '/images/vanim/' | append: n %}
            <video src="{{ clip | append: '.mp4' | relative_url }}" poster="{{ clip | append: '.webp' | relative_url }}" width="500" height="500" muted loop playsinline preload="metadata" aria-hidden="true"></video>
            {% endfor %}
          </span>
          <noscript><img src="{{ work.image | relative_url }}" alt="VAnim"></noscript>
          {% elsif work.id == 'render-in-the-loop' %}
          <span class="render-gallery" role="img" aria-label="Examples of SVGs generated by Render-in-the-Loop"></span>
          {% else %}
          <img src="{{ work.image | relative_url }}" loading="lazy" alt="{{ work.title | escape }}">
          {% endif %}
          <span class="expand js-only"><svg aria-hidden="true"><use href="#expand"/></svg></span>
        </a>
        {% if work.videos %}
        <button type="button" class="pause js-only" aria-pressed="false"><svg aria-hidden="true"><use href="#pause"/></svg><span class="sr-only"><span class="en">Pause animations</span><span class="zh">暂停动画</span></span></button>
        {% endif %}
      </div>
      <div class="details">
        <div class="venue">{{ work.venue }}</div>
        <h3 id="title-{{ work.id }}"><a href="{{ work.links.first.url | relative_url }}" target="_blank" rel="noopener">{{ work.title }}</a></h3>
        <div class="authors">
          {{ work.authors | replace: 'Guotao Liang', '<strong>Guotao Liang</strong>' | replace: '†', '<sup title="Corresponding author">†</sup>' }}
        </div>
        <p class="en">{{ work.en }}</p>
        <p class="zh">{{ work.zh }}</p>
        <div class="resources">
          {% for link in work.links %}
          <a href="{{ link.url | relative_url }}" target="_blank" rel="noopener"><span class="en">{{ link.name }}</span><span class="zh">{{ link.zh | default: link.name }}</span><svg aria-hidden="true"><use href="#ext"/></svg></a>
          {% endfor %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
  <p class="credit"><sup>†</sup> <span class="en">Corresponding author</span><span class="zh">通讯作者</span></p>
</section>

<section id="-news" class="section" aria-labelledby="news-title">
  <div class="section-heading">
    <h2 id="news-title"><span class="en">News</span><span class="zh">近期动态</span></h2>
    <button class="older js-only" type="button" aria-controls="news-items" aria-expanded="false">
      <span class="more-text"><span class="en">Show all news</span><span class="zh">全部动态</span></span>
      <span class="less-text"><span class="en">Show less</span><span class="zh">收起</span></span>
      <span class="sign" aria-hidden="true"></span>
    </button>
  </div>
  <ul class="updates" id="news-items">
    {% for item in site.data.updates %}
    <li><time datetime="{{ item.date | replace: '.', '-' }}">{{ item.date }}</time><span class="en">{{ item.en }}</span><span class="zh">{{ item.zh }}</span></li>
    {% endfor %}
  </ul>
</section>

<section id="-internships" class="section" aria-labelledby="experience-title">
  <div class="section-heading">
    <h2 id="experience-title"><span class="en">Experience</span><span class="zh">实习经历</span></h2>
    <span class="place"><svg aria-hidden="true"><use href="#pin"/></svg><span class="en">{{ site.author.location }}</span><span class="zh">中国，北京</span></span>
  </div>
  <ol class="experience">
    {% for item in site.data.experience %}
    <li>
      <div class="dates">{{ item.begin }} – {% if item.end %}{{ item.end }}{% else %}<span class="en">Present</span><span class="zh">至今</span>{% endif %}</div>
      <div>
        <h3><a href="{{ item.link }}"><span class="en">{{ item.company }}</span><span class="zh">{{ item.zh }}</span></a>
          {% if item.team %}<span class="team"><span class="en">{{ item.team }}</span><span class="zh">{{ item.team_zh | default: item.team }}</span></span>{% endif %}
        </h3>
        <p class="role"><span class="en">{{ item.role }}</span><span class="zh">{{ item.role_zh }}</span></p>
        <p class="en">{{ item.en }}</p><p class="zh">{{ item.description_zh }}</p>
      </div>
    </li>
    {% endfor %}
  </ol>
</section>

<div class="section last-sections">
  <section id="-honors--awards" aria-labelledby="honors-title">
    <h2 id="honors-title"><span class="en">Honors &amp; awards</span><span class="zh">荣誉与奖励</span></h2>
    <ul class="updates">
      <li><time datetime="2026-11">2026.11</time>
        <span class="en"><strong>Shen Yuan Medal</strong><small>Beihang’s highest student honor, awarded to 10 students.</small></span>
        <span class="zh"><strong>沈元奖章</strong><small>北京航空航天大学学生最高荣誉，全校 10 人获奖。</small></span>
      </li>
      <li><time datetime="2026-11">2026.11</time><span class="en">Beijing Merit Student</span><span class="zh">北京市三好学生</span></li>
      <li><time datetime="2026-10">2026.10</time><span class="en">National Scholarship</span><span class="zh">国家奖学金</span></li>
    </ul>
  </section>
  <section id="-educations" aria-labelledby="education-title">
    <h2 id="education-title"><span class="en">Education</span><span class="zh">教育经历</span></h2>
    <div class="education">
      <div class="dates">2024.09 – <span class="en">Present</span><span class="zh">至今</span></div>
      <h3><span class="en">Beihang University</span><span class="zh">北京航空航天大学</span></h3>
      <p class="en">M.S. in Software Engineering<br>School of Software</p>
      <p class="zh">软件学院 · 软件工程硕士</p>
    </div>
  </section>
</div>

<dialog id="figure-viewer" aria-labelledby="figure-name">
  <div><h3 id="figure-name"></h3><button class="icon-button" type="button"><svg aria-hidden="true"><use href="#close"/></svg><span class="sr-only"><span class="en">Close</span><span class="zh">关闭</span></span></button></div>
  <img alt="">
</dialog>
