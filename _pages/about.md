---
permalink: /
title: ""
excerpt: ""
redirect_from: 
  - /about/
  - /about.html
---

<section class="profile" id="about-me">
<img class="portrait" src="{{ site.author.avatar | relative_url }}" alt="Portrait of Xueqian Bai" width="1096" height="1080">
<div>
<h1>Xueqian Bai</h1>
<p class="role">Master student at UC San Diego</p>
<ul class="contact">
<li><a href="mailto:{{ site.author.email }}" aria-label="Email" title="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v.6l-10 6.2L2 6.600V6a1 1 0 0 1 1-1zm-1 4v9a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V9l-10 6.200z"/></svg></a></li>
<li><a href="{{ site.author.googlescholar }}" aria-label="Google Scholar" title="Google Scholar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 0 9.500 12 16l9-4.900V17h2V9.500zM5 14v3.500C5 19.500 8.500 21 12 21s7-1.500 7-3.500V14l-7 3.800z"/></svg></a></li>
<li><a href="https://github.com/{{ site.author.github }}" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg></a></li>
<li><a href="https://x.com/{{ site.author.twitter }}" aria-label="X (Twitter)" title="X (Twitter)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z"/></svg></a></li>
<li><a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.200 7.700v9.100h3V9.700zM6.700 5.200a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM10 9.700v9.100h3v-4.700c0-1.300.5-2.100 1.600-2.100s1.500.8 1.500 2.100v4.700h3v-5.200c0-2.700-1.300-4.100-3.400-4.100-1.300 0-2.200.6-2.700 1.500V9.700z"/></svg></a></li>
<li><a class="text-link" href="{{ '/Misc' | relative_url }}" target="_self">Misc</a></li>
</ul>
</div>
</section>

<div class="bio" markdown="1">

Hi, there! Here's Xueqian. I'm currently a second-year master student at [UC San Diego](https://ucsd.edu/), advised by [Prof. Xiaolong Wang](https://xiaolonw.github.io/). Before coming to UC San Diego, I received my B.E. in Artificial Intelligence from [Beijing University of Chemical Technology](https://en.wikipedia.org/wiki/Beijing_University_of_Chemical_Technology) in 2024.

My research interests include soft robot design, reinforcement learning and machine learning.

</div>

<section id="news">
<h2>News</h2>
<dl class="dated">
{% for n in site.data.news %}<div><dt>{{ n.date }}</dt><dd>{{ n.text | markdownify }}</dd></div>
{% endfor %}</dl>
</section>

<section id="research">
<h2>Research</h2>
<p class="hint">Papers sorted by recency. Representative papers are <mark>highlighted</mark>. <sup>*</sup> denotes equal contribution.</p>
{% for p in site.data.publications %}{% include publication.html paper=p %}{% endfor %}
</section>

<section id="background">
<h2>Education</h2>
<div class="schools">
<article class="school">
<img src="{{ 'images/logo-ucsd.svg' | relative_url }}" alt="" width="80" height="80" loading="lazy">
<div>
<h3><a href="https://ucsd.edu/">University of California, San Diego</a></h3>
<p>M.S. in Computer Science, current GPA: 4.00/4.00</p>
<p class="when">San Diego, United States · Sep 2024 – Now</p>
</div>
</article>
<article class="school">
<img src="{{ 'images/logo-buct.svg' | relative_url }}" alt="" width="80" height="80" loading="lazy">
<div>
<h3><a href="https://en.wikipedia.org/wiki/Beijing_University_of_Chemical_Technology">Beijing University of Chemical Technology</a></h3>
<p>B.E. in Artificial Intelligence</p>
<p class="when">Beijing, China · Sep 2020 – Jun 2024</p>
</div>
</article>
</div>

<h2>Honors and Awards</h2>
<dl class="dated wide">
<div><dt>Oct 2023</dt><dd>National Scholarship (top 1%)</dd></div>
<div><dt>Oct 2022</dt><dd>National Scholarship (top 1%)</dd></div>
<div><dt>Oct 2021</dt><dd>National Scholarship (top 1%)</dd></div>
<div><dt>Oct 2020</dt><dd>School-level Outstanding Student Scholarship (top 1%)</dd></div>
</dl>
</section>
