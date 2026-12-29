'use strict';
const $ = (id) => document.getElementById(id),
  on = (id, fn) => $(id).addEventListener('click', fn);
const graphic = {
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
  network:
    '<path d="m7 7 9 2m-9 0 2 7m3 1 5-5"/><circle cx="5.5" cy="6" r="3"/><circle cx="18" cy="10" r="3"/><circle cx="10" cy="19" r="3"/>',
  library: '<path d="M3 4h4v16H3zm7 0v16m4-15 4-1 4 15-4 1z"/>',
  bookmark: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
  search: '<circle cx="10.7" cy="10.7" r="7"/><path d="m16 16 5 5"/>',
  repo: '<path d="M8 20c-5 1-4-2-6-3m12 5v-3.5a3 3 0 0 0-.9-2.4c3.1-.35 6.3-1.5 6.3-7a5.5 5.5 0 0 0-1.4-3.8 5.2 5.2 0 0 0-.15-4S16.8 1 14 2.8a13.6 13.6 0 0 0-7 0C4.5 1 3.3 1.3 3.3 1.3a5.2 5.2 0 0 0-.1 4A5.6 5.6 0 0 0 2 9c0 5.45 3.2 6.7 6.3 7A3.2 3.2 0 0 0 7.5 18.5V22"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  rotate: '<path d="M3 4v6h6m-6 0a9 9 0 1 1 1 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path stroke-width="2" d="M12 11v5m0-9v.2"/>',
  filter:
    '<path d="M3 7h5m4 0h9M3 17h9m4 0h5"/><circle cx="10" cy="7" r="2.2"/><circle cx="14" cy="17" r="2.2"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  fit: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  all: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  file: '<path d="M6 3h8l5 5v13H5V3zM14 3v6h5m-10 4h6m-6 4h4"/>',
  stack: '<path d="m3 8 9-5 9 5-9 5zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
  link: '<path d="M10.5 13.5a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 1 0-6.4-6.4l-2 2m2 4.4a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 1 0 6.4 6.4l2-2"/>',
  check: '<path d="m4 13 5 5L20 6"/>',
  spark: '<path d="M11 3c1 7 2 8 9 9-7 1-8 2-9 9-1-7-2-8-9-9 7-1 8-2 9-9zM19 2v5m-2.5-2.5h5"/>',
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${graphic[k]}</svg>`;
document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const {
  papers: P,
  groups: G,
  areas,
  tracks,
  clusters,
  simulationClusters,
  facets,
  translations,
  repo,
  credit,
} = window.ATLAS;
const baseURL = repo ? 'https://github.com/' + repo : '';
if (baseURL) {
  $('repo').hidden = false;
  $('repo').href = baseURL;
}
const colors = [
  '#43dfc0',
  '#ffae67',
  '#b092ff',
  '#fb87ba',
  '#67b4ff',
  '#9edb7c',
  '#f0da75',
  '#75dfed',
  '#f08170',
  '#70c2a2',
];
const color = (g) => colors[g % colors.length] || '#a2b0c4';
const dot = (g) => `<i class="dot" style="--c:${color(g)}"></i>`;
const num = (n) => n.toLocaleString('en-US');
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s·:_.\-–/|｜]+/g, '');
const lookup = new Map(P.map((p, i) => [p.id, i]));
const collections = { rua: clusters, simulation: simulationClusters };
const home = lookup.get('2611.18562');
const mobile = matchMedia('(max-width:760px)');
const gradeOrder = ['S', 'A', 'B', 'C'];
const bydate = (a, b) => P[b].date.localeCompare(P[a].date) || P[b].by.length - P[a].by.length;
const pairs = [];
P.forEach((p, i) => {
  p.i = i;
  p.by = [];
  p.pairs = [];
  p.ax = p.x;
  p.ay = p.y;
  const keywords = [
    p.id,
    p.name,
    p.title,
    G[p.group],
    p.src,
    ...Object.values(p.idea),
    ...p.tags,
    ...p.tags.map((t) => translations[t]),
    ...tracks[p.area][p.track],
    clusters[p.rua]?.name,
    simulationClusters[p.simulation]?.name,
    simulationClusters[p.simulation]?.zh,
    ...Object.values(p.simContribution || {}),
    p.secondary && G[areas.indexOf(p.secondary)],
    ...Object.values(facets).flatMap((opts) =>
      Object.values(opts)
        .filter(([, , tags]) => tags.some((t) => p.tags.includes(t)))
        .flatMap(([en, zh]) => [en, zh]),
    ),
  ];
  p.key = normalize(keywords.join(' '));
});
P.forEach((p) => {
  p.cites.forEach((j) => P[j].by.push(p.i));
  for (const item of p.comparisons || []) {
    const q = P[lookup.get(item.id)];
    const pair = { a: p.i, b: q.i, en: item.en, zh: item.zh };
    pairs.push(pair);
    p.pairs.push(pair);
    q.pairs.push(pair);
  }
});
P.forEach((p) => {
  p.cites.sort(bydate);
  p.by.sort(bydate);
  p.radius = 2.15 + Math.min(6.5, Math.sqrt(p.by.length) * 0.8) + Math.min(1, p.cites.length * 0.09);
});
let fav = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('robotics-atlas:favorites') || '[]');
  fav = new Set(ids.filter((id) => lookup.has(id)));
} catch {}
let lang = 'en',
  screenMode = 'graph',
  group = -1,
  scope = 'all',
  grade = 'SA',
  role = '',
  extra = {},
  secondary = false,
  studies = false,
  fullRelations = false,
  topic = '',
  track = '',
  cluster = '',
  mode = 'cites',
  selected = home,
  drawer = !mobile.matches,
  rel = 'by',
  visible = [],
  visibleSet = new Set(),
  edges = [],
  lastList = '',
  popIdx = -1,
  matches = [],
  fieldName = '',
  tm;
const t = (en, zh) => (lang === 'zh' ? zh : en);
const local = (pair) => t(...pair);
const tag = (tg) => t(translations[tg], tg);
const collectionTitle = (k) =>
  k === 'rua' ? t('RUA collection', 'RUA 专题') : t('Simulation collection', 'Simulation 仿真专题');
const activeGroups = () => collections[scope];
const clusterName = (c) => t(c.name, c.zh || c.name);
const inCollection = (p, s) =>
  s === 'all' || (!!p[s] && (s !== 'simulation' || studies || !p.simStudy));
const simFocus = (p) =>
  scope === 'simulation' && p.simContribution ? p.simContribution[lang] : p.idea[lang];
const guide = (k) =>
  external(
    baseURL + '/blob/main/guides/' + k + t('', '-zh') + '.md',
    (k === 'rua' ? 'RUA' : 'Simulation') + t(' reading guide ↗', ' 阅读指南 ↗'),
  );
const isCore = (p) => p.tags.includes('RUA') || p.tags.includes('RDA');
function collectionGrade() {
  if (scope === 'simulation') return 'all';
  return scope === 'rua' && !role && !isCompare() && screenMode !== 'star' ? 'core' : 'SA';
}
const gradeLabel = (g) =>
  g === 'all' ? t('All', '全部') : g === 'SA' ? 'S + A' : g === 'core' ? t('Core', '核心') : g;
const viewHome = () => (scope === 'simulation' ? lookup.get('2610.28585') : home);
const facetLabels = {
  task: ['Task', '任务'],
  body: ['Embodiment', '本体'],
  method: ['Method', '方法'],
  transfer: ['Transfer', '迁移'],
  validation: ['Validation', '验证条件'],
  focus: ['Focus', '关注问题'],
};
const validationNames = {
  sim: ['Simulation trials', '仿真试验'],
  hardware: ['Hardware trials', '实机试验'],
  both: ['Both settings', '仿真与实机'],
};
const gradeText = () => ({
  S: t('Direction-setting', '值得改变研究路线'),
  A: t('Read first', '优先阅读'),
  B: t('Specialist reference', '专项参考'),
  C: t('Background', '背景资料'),
});
const badge = (p) => `<span class="grade grade-${p.grade}" title="${gradeText()[p.grade]}">${p.grade}</span>`;
const external = (url, txt) => `<a href="${esc(url)}" target="_blank" rel="noopener">${txt}</a>`;
const paperFromHash = () => lookup.get(location.hash.slice(1)) ?? -1;
const meetsPriority = (p, g) =>
  g === 'core' ? isCore(p) && 'SA'.includes(p.grade) : g === 'all' || g.includes(p.grade);
const inGrade = (p) => meetsPriority(p, grade);
const inRole = (p) =>
  !role ||
  (role === 'core'
    ? isCore(p)
    : role === 'both'
      ? p.tags.includes('RUA') && p.tags.includes('RDA')
      : role === 'context'
        ? !p.tags.includes('RUA') && !p.tags.includes('RDA')
        : p.tags.includes(role));
const inScope = (p) => inCollection(p, scope);
const inArea = (p, i) => i < 0 || p.group === i || (secondary && p.secondary === areas[i]);
const matchesFacet = (p, k, v) => {
  if (k === 'validation') return v === 'both' ? p.validation?.length === 2 : p.validation?.includes(v);
  return facets[k][v][2].some((tag) => p.tags.includes(tag));
};
const refined = (p) =>
  (!topic || p.tags.includes(topic)) && Object.entries(extra).every(([k, v]) => matchesFacet(p, k, v));
const inSection = (p) =>
  inScope(p) &&
  inRole(p) &&
  refined(p) &&
  inArea(p, group) &&
  (!cluster || p[scope] === cluster) &&
  (!track || (p.group === group && p.track === track));
const shown = (p) => inSection(p) && inGrade(p) && (screenMode !== 'star' || fav.has(p.id));
const isCompare = () => screenMode === 'compare';
function translate() {
  document.documentElement.lang = t('en', 'zh-CN');
  document.title = t('Robotics Atlas · Research map', 'Robotics Atlas · 机器人研究图谱');
  for (const e of document.querySelectorAll('[data-zh]')) {
    e.dataset.en ??= e.textContent;
    e.textContent = t(e.dataset.en, e.dataset.zh);
  }
  for (const e of document.querySelectorAll('[data-label]')) {
    e.dataset.original ??= e.getAttribute('aria-label');
    e.setAttribute('aria-label', t(e.dataset.original, e.dataset.label));
    if (e.tagName === 'BUTTON') e.title = e.getAttribute('aria-label');
  }
  $('language').textContent = t('中文', 'EN');
  $('language').lang = t('zh-CN', 'en');
  $('language').title = t('切换到中文', 'Switch to English');
  $('search').placeholder = t('Search papers, ideas or IDs', '搜索论文、方法或编号');
  $('aboutText').innerHTML =
    `<p>${t('The full map opens with S + A. Priorities help decide what to read and do not measure citation impact or experimental reliability.', '全库默认显示 S + A。分级用于安排阅读顺序，不能代替被引量或实验可信度。')}</p>
 <div class="scale">${gradeOrder.map((g) => `<span>${badge({ grade: g })} ${gradeText()[g]}</span>`).join('')}</div>
 <p>${t('Core shows S + A entries tagged RUA or RDA. The RUA collection includes runtime robot use (RUA), skill and tool development (RDA), and supporting research. One paper can have both roles. Each paper has a single primary cluster.', '「核心」展示带 RUA 或 RDA 标签的 S/A 级工作。RUA 专题覆盖运行时操控机器人（RUA）、开发技能与工具（RDA）和相关基础研究。一项工作可以同时承担两种角色，在专题内只归入一个主类。')}</p>
 <p>${t('Simulation opens at all priorities. It covers work that builds, calibrates or tests a simulator. The optional switch includes papers with a separately evaluated simulation component. For policies trained or tested in simulation, use Validation in All research.', '仿真专题默认显示所有级别的仿真构建、标定与检验工作。可另选含独立仿真研究的应用论文，详情会标出证据位置。查找使用仿真训练或测试的工作，可在全领域按验证条件筛选。')}</p>
 <p>${t('One primary area per work. Enable secondary areas to include another contribution. Filters intersect. Locomotion and manipulation are tasks. Safety and transfer can span several areas.', '每项工作只在一个主方向计数，交叉筛选可包含副方向。筛选条件取交集。行走、操作是任务，安全和迁移可以跨多个研究方向。')}</p>
 <p>${t('Solid links trace citations. Dashed links reflect tags, title words and shared references. Node size reflects citations within this catalog. Rings mark S papers. Saved items stay in this browser.', '实线表示引用，虚线根据标签、标题词和共同参考文献计算相似性。节点大小反映库内被引数，外环标记 S 级。收藏仅保存在当前浏览器。')}</p>
 <p>${external(credit, 'Robot-Agent-Atlas')} ${t('provides the reference index, initial priorities and evidence pointers for matched entries (29 Dec 2026). Its review depth describes checks by the source reviewers. The bilingual ideas and comparisons here are editorial summaries.', '提供匹配条目的书目、初始分级和证据定位（2026 年 12 月 29 日）。复核深度指原项目的核查范围。本站另行撰写了中英文要点和方法对照。')}</p>
 ${baseURL ? `<p>${external(baseURL + '/blob/main/SOURCES.md', t('Sources and methods', '来源与方法'))} · ${guide('rua')} · ${guide('simulation')}</p>` : ''}`;
}
function saveBtn(p) {
  const active = fav.has(p.id),
    a = active ? t('Remove bookmark', '取消收藏') : t('Save paper', '收藏');
  return `<button class="icon save ${active ? 'saved' : ''}" data-star="${p.i}" aria-pressed="${active}" title="${a}" aria-label="${a}">${icon('bookmark')}</button>`;
}
function entry(p, description = '', cls = '') {
  return `<button class="entry ${cls}" data-go="${p.i}" title="${esc(p.title)}">${badge(p)}<span class="body"><strong>${esc(p.name)}</strong><small>${esc(description || p.idea[lang])}</small></span><time>${esc(p.date.replaceAll('-', '.'))}</time></button>`;
}
function toast(s) {
  $('toast').textContent = s;
  $('toast').hidden = false;
  clearTimeout(tm);
  tm = setTimeout(() => ($('toast').hidden = true), 2300);
}
function mark(i) {
  const k = P[i].id;
  if (screenMode !== 'list') lastList = '';
  if (fav.has(k)) fav.delete(k);
  else fav.add(k);
  try {
    localStorage.setItem('robotics-atlas:favorites', JSON.stringify([...fav]));
    toast(
      fav.has(k) ? t('Saved in this browser', '已收藏到当前浏览器') : t('Bookmark removed', '已取消收藏'),
    );
  } catch {
    toast(t('Saved for this session only', '收藏仅本次有效'));
  }
  if (screenMode === 'star') {
    refresh();
    remember();
  } else {
    $('nFav').textContent = fav.size || '';
    document.querySelectorAll('[data-star="' + i + '"]').forEach((e) => (e.outerHTML = saveBtn(P[i])));
  }
}
const scopedRelations = () => scope === 'simulation' && !fullRelations;
const neighbors = (p, k) => (scopedRelations() ? p[k].filter((i) => inScope(P[i])) : p[k]);
function applyTab() {
  const p = P[selected];
  if (!p || !$('tabs')) return;
  const outside = $('outside');
  if (outside) {
    outside.textContent = fullRelations
      ? t('Show collection only', '只看专题内关联')
      : t('Include links to the full catalog', '显示专题外关联');
    outside.setAttribute('aria-pressed', String(fullRelations));
  }
  const tabs = {
    by: t('Cited by', '引用它'),
    cites: t('References', '参考文献'),
    near: t('Similar', '相似'),
  };
  $('tabs').innerHTML = Object.keys(tabs)
    .map(
      (k) =>
        `<button data-rel="${k}" class="${rel === k ? 'active' : ''}">${tabs[k]}<small>${neighbors(p, k).length}</small></button>`,
    )
    .join('');
  $('related').innerHTML =
    neighbors(p, rel)
      .map((i) => {
        const q = P[i],
          url = rel === 'by' ? q.evidence[p.id] : rel === 'cites' ? p.evidence[q.id] : '';
        const title = t('Citation in original source', '查看原文的引用位置');
        return `<div class="refrow">${entry(q)}${url ? external(url, `<span class="proof" title="${title}" aria-label="${title}">${icon('link')}</span>`) : ''}</div>`;
      })
      .join('') ||
    `<p>${t('No links of this type yet. Try Similar.', '暂未收录此类关系，可切到「相似」查看相关工作。')}</p>`;
}
const paperLink = (i) => `<button class="paperLink" data-go="${i}">${esc(P[i].name)}</button>`;
function context(p) {
  const trace = p.trace;
  const peer = trace ? lookup.get(trace.peer) : undefined;
  const comparisons = scope === 'simulation'
    ? p.pairs.filter(({ a, b }) => inScope(P[a]) && inScope(P[b]))
    : p.pairs;
  const note = comparisons
    .map((pair) => {
      const j = pair.a === p.i ? pair.b : pair.a;
      return `<div class="comparison">${paperLink(j)}<p>${esc(pair[lang])}</p></div>`;
    })
    .join('');
  const depths = {
    L0: t('Index', '索引'),
    L1: t('Abstract', '摘要'),
    L2: t('Paper & setup', '论文与实验条件'),
    L3: t('Code or data', '代码或数据'),
    L4: t('Independent check', '独立复核'),
  };
  const links = trace
    ? `<div class="evidence">${external(trace.url, t('Source passage ↗', '原文定位 ↗'))}
 ${external('https://lylechan42.github.io/Robot-Agent-Atlas/' + t('', 'research-graph-zh.html') + '?section=library&paper=' + encodeURIComponent(trace.node), t('Upstream review', '上游评析') + ' · ' + trace.depth + ' ↗')}
 <small>${t('Source review depth', '上游复核深度')} · ${depths[trace.depth]}</small></div>`
    : '';
  const peerLine =
    peer !== undefined && (scope !== 'simulation' || inScope(P[peer])) && !p.pairs.some((x) => x.a === peer || x.b === peer)
      ? `<div class="peer">${t('Compare with', '可对照')} ${paperLink(peer)}</div>`
      : '';
  return `${links}${note ? `<details class="compareBox" ${isCompare() ? 'open' : ''}><summary>${t('Method comparisons', '方法对照')} · ${comparisons.length}</summary>${note}</details>` : ''}${peerLine}`;
}
function detail() {
  const p = P[selected],
    open = !!p && drawer;
  $('detail').hidden = !open;
  $('mini').hidden = !p || open || !mobile.matches;
  $('center').classList.toggle('hasmini', !$('mini').hidden);
  if (!p) return;
  if (!$('mini').hidden)
    $('mini').innerHTML =
      badge(p) +
      `<span class="body"><strong>${esc(p.name)}</strong><small>${esc(simFocus(p))}</small></span><small>${t('Details', '查看详情')}</small>`;
  if (!open) return;
  const meta = p.date.replaceAll('-', '.');
  const record = baseURL ? baseURL + '/blob/main/' + p.path : '';
  const isArxiv = /^\d{4}\.\d+$/.test(p.id);
  const share = t('Copy link', '复制链接'),
    close = t('Close', '关闭');
  const hint = activeGroups()?.[p[scope]];
  const family = hint ? clusterName(hint) : G[p.group];
  const simulationNote = scope === 'simulation' && p.simContribution
    ? '<div class="simEvidence" style="--accent:' + p.c + '"><h3>' +
      (p.simStudy ? t('Separate simulation study', '独立验证的仿真模块') : t('Simulation contribution', '仿真贡献')) +
      (p.simStudy ? external(p.simStudy, t('Evidence ↗', '原文定位 ↗')) : '') +
      '</h3>' + esc(p.simContribution[lang]) + '</div>'
    : '';
  const others = Object.keys(collections).filter((k) => p[k] && k !== scope);
  const relatedCollections = others.length
    ? '<div class="collectionLinks">' +
      others
        .map((k) => '<button data-collection="' + k + '">' + collectionTitle(k) + ' ↗</button>')
        .join('') +
      '</div>'
    : '';
  $('detail').innerHTML =
    `<div class="row dtop"><div class="type" style="--c:${p.c}">${dot(p.tint)}<span title="${esc(family)}">${esc(family)}</span></div>${saveBtn(p)}<button class="icon" id="share" aria-label="${share}" title="${share}">${icon('link')}</button><button class="icon" id="closeDetail" title="${close}" aria-label="${close}">${icon('x')}</button></div>
 <h2>${esc(p.name)}</h2>${p.name === p.title ? '' : `<p class="title" lang="en">${esc(p.title)}</p>`}
 <div class="meta">${badge(p)}${meta ? `<span>${esc(meta)}</span>` : ''}${isArxiv ? `<span>arXiv ${p.id}</span>` : ''}</div>
 <h3 class="kicker">${t('Core idea', '核心思路')}</h3><p class="summary">${esc(p.idea[lang])}</p>
 ${simulationNote}
 <div class="actions">${external(p.src, icon('file') + (isArxiv ? t('Read paper', '阅读论文') : t('Source', '原始来源')))}${record ? external(record, icon('repo') + t('Record', '研究记录')) : ''}</div>
 ${relatedCollections}
 ${p.validation ? '<p class="study">' + t('Validation', '验证条件') + ' · ' + p.validation.map((v) => local(validationNames[v])).join(' + ') + '</p>' : ''}
 ${hint ? '<details class="guidance" ' + (cluster ? 'open' : '') + '><summary>' + esc(local(hint.question)) + '</summary><p>' + esc(local(hint.hint)) + '</p></details>' : ''}
 ${context(p)}
 <div class="tags"><button class="tag route" data-route="${p.i}">${esc(local(tracks[p.area][p.track]))}</button>${p.secondary ? '<button class="tag minor" data-extraarea="' + esc(p.secondary) + '">' + t('Also', '副方向') + ' · ' + esc(G[areas.indexOf(p.secondary)]) + '</button>' : ''}${p.tags
   .map(
     (k) =>
       `<button class="tag ${topic === k ? 'active' : ''}" data-topic="${esc(k)}">${esc(tag(k))}</button>`,
   )
   .join('')}${p.report ? external(p.report, t('Report', '技术报告')) : ''}</div>

 <div class="relation"><div class="row"><h3>${t('Related work', '关联论文')}</h3>${screenMode !== 'graph' ? `<button id="locate">${icon('network')}${t('Map', '图谱定位')}</button>` : ''}</div>${scope === 'simulation' ? '<button class="outside" id="outside"></button>' : ''}<div class="tabs" id="tabs"></div><div id="related"></div></div>`;
  $('detail').scrollTop = 0;
  applyTab();
}
function autoRel() {
  const p = P[selected];
  fullRelations = false;
  rel = !p || mode === 'near' ? 'near' : neighbors(p, 'by').length ? 'by' : neighbors(p, 'cites').length ? 'cites' : 'near';
}
function targetInFrame(i) {
  const p = P[i];
  return p && p.cx > 45 && p.cx < width - 45 && p.cy > 100 && p.cy < height - 90;
}
function permalink() {
  const u = new URL(location.href);
  u.search = '';
  for (const [k, v] of Object.entries({
    lang: lang === 'zh' ? lang : '',
    view: scope !== 'all' ? scope : '',
    section: screenMode !== 'graph' ? screenMode : '',
    priority: grade !== 'SA' || scope !== 'all' || screenMode === 'star' || isCompare() ? grade : '',
    area: areas[group],
    track,
    cluster,
    role,
    topic,
    studies: scope === 'simulation' && studies ? '1' : '',
    secondary: secondary ? '1' : '',
    ...extra,
    mode: mode !== 'cites' ? mode : '',
    sort: $('sort').value !== 'grade' ? $('sort').value : '',
  }))
    if (v) u.searchParams.set(k, v);
  u.hash = P[selected]?.id || '';
  return u;
}
function remember(push = false) {
  const u = permalink();
  try {
    if (location.href !== u.href) history[push ? 'pushState' : 'replaceState'](null, '', u.href);
  } catch {}
}
function clearSection() {
  group = -1;
  topic = track = cluster = role = '';
  extra = {};
  secondary = false;
  studies = false;
  scope = 'all';
  $('cross').open = false;
  if (grade === 'core') grade = 'SA';
}
function reveal(p) {
  if (scope === 'simulation' && p.simStudy) studies = true;
  if (!inScope(p)) clearSection();
  if (!inRole(p)) role = '';
  if (!inArea(p, group)) group = -1;
  if (cluster && cluster !== p[scope]) cluster = '';
  if (track && (p.group !== group || p.track !== track)) track = '';
  if (topic && !p.tags.includes(topic)) topic = '';
  for (const [k, v] of Object.entries(extra)) if (!matchesFacet(p, k, v)) delete extra[k];
  if (!inGrade(p)) grade = 'SA'.includes(p.grade) ? 'SA' : 'all';
  if (screenMode === 'star' && !fav.has(p.id)) screenMode = 'list';
  if (isCompare() && !hasPairIn(p, scope)) screenMode = 'list';
}
function readRoute() {
  const q = new URLSearchParams(location.search);
  clearSection();
  lang = q.get('lang') === 'zh' ? 'zh' : 'en';
  scope = Object.hasOwn(collections, q.get('view'))
    ? q.get('view')
    : q.get('view') === 'sim'
      ? 'simulation'
      : 'all';
  screenMode = ['list', 'star', 'compare'].includes(q.get('section')) ? q.get('section') : 'graph';
  grade = ['SA', ...gradeOrder, 'all'].includes(q.get('priority'))
    ? q.get('priority')
    : scope === 'simulation' || screenMode === 'star' || isCompare()
      ? 'all'
      : 'SA';
  studies = scope === 'simulation' && q.get('studies') === '1';
  mode = q.get('mode') === 'near' ? 'near' : 'cites';
  if (activeGroups() && Object.hasOwn(activeGroups(), q.get('cluster'))) cluster = q.get('cluster');
  if (scope === 'rua') {
    if (['core', 'RUA', 'RDA', 'both', 'context'].includes(q.get('role'))) role = q.get('role');
    if (q.get('priority') === 'core' || (!q.has('priority') && grade === 'SA' && !q.has('role')))
      grade = collectionGrade();
  }
  group = areas.indexOf(q.get('area'));
  if (scope === 'all' && group >= 0 && Object.hasOwn(tracks[areas[group]], q.get('track')))
    track = q.get('track');
  secondary = q.get('secondary') === '1';
  for (const k of Object.keys(facetLabels))
    if (Object.hasOwn(k === 'validation' ? validationNames : facets[k], q.get(k))) extra[k] = q.get(k);
  // Historical area URLs now select the equivalent cross-area task.
  if (
    scope === 'all' &&
    (q.get('view') === 'loco' || ['locomotion', 'manipulation', 'navigation'].includes(q.get('area')))
  ) {
    group = -1;
    track = '';
    extra.task = q.get('view') === 'loco' ? 'locomotion' : q.get('area');
    if (!q.has('priority')) grade = 'all';
  }
  if (Object.hasOwn(translations, q.get('topic'))) topic = q.get('topic');
  if (track) secondary = false;
  $('sort').value = ['refs', 'name', 'date'].includes(q.get('sort')) ? q.get('sort') : 'grade';
  const i = paperFromHash();
  selected = i >= 0 ? i : viewHome();
  drawer = i >= 0 || !mobile.matches;
  if (i >= 0) reveal(P[i]);
  $('cross').open = secondary || Object.keys(extra).length > 0 || !!(activeGroups() && group >= 0);
  translate();
  autoRel();
}
function go(i, clear = false) {
  const p = P[i];
  if (!p) return;
  const changedGrade = !inGrade(p);
  const fitView = clear || !visibleSet.has(i) || !targetInFrame(i);
  reveal(p);
  selected = i;
  drawer = true;
  autoRel();
  refresh(fitView);
  remember(true);
  if (changedGrade) toast(t('Expanded reading priorities to open this paper', '已调整阅读范围以显示该论文'));
  closeSearch();
}
function navigate(next) {
  if (
    next === 'compare' &&
    !isCompare() &&
    !P.some((p) => p.pairs.length && inSection(p) && hasPairIn(p, scope))
  ) {
    const current = scope, includeStudies = studies;
    clearSection();
    scope = current;
    studies = includeStudies;
    toast(t('Showing all comparisons in this collection', '已显示当前范围内的全部方法对照'));
  }
  if (next === 'star') {
    clearSection();
    grade = 'all';
  }
  if (next === 'compare') grade = 'all';
  screenMode = next;
  drawer = !mobile.matches;
  if (!P[selected]) selected = home;
  autoRel();
  refresh(true);
  remember(true);
}
function reset(full = false) {
  clearSection();
  grade = full || isCompare() || screenMode === 'star' ? 'all' : 'SA';
  mode = 'cites';
  $('labels').checked = true;
  $('sort').value = 'grade';
  selected = home;
  autoRel();
  refresh(true);
  remember();
}
function tint(p) {
  if (activeGroups()) return Object.keys(activeGroups()).indexOf(p[scope]);
  if (group >= 0 && p.group !== group) return Object.keys(tracks[areas[group]]).length;
  if (group >= 0) return Object.keys(tracks[areas[group]]).indexOf(p.track);
  return p.group;
}
function arrange() {
  const buckets = new Map();
  for (const p of visible) {
    p.tint = tint(p);
    p.c = color(p.tint);
    p.x = p.ax;
    p.y = p.ay;
    if (!buckets.has(p.tint)) buckets.set(p.tint, []);
    buckets.get(p.tint).push(p);
  }
  if (scope === 'all' && group < 0 && !topic && !Object.keys(extra).length && screenMode !== 'star') return;
  // Give each primary class a single, stable region. Technical tags never split a region.
  const parts = [...buckets].sort(([x], [y]) => x - y);
  const cols = Math.ceil(Math.sqrt(parts.length));
  const largest = Math.max(...parts.map(([, ps]) => ps.length));
  parts.forEach(([, ps], i) => {
    const row = Math.floor(i / cols),
      n = ps.length;
    const x = (i % cols) + (cols - Math.min(cols, parts.length - row * cols)) * 0.5;
    const y = row + (scope !== 'simulation' && i % 2 === 1 ? 0.075 : 0);
    ps.sort((a, b) => priority(b) - priority(a));
    ps.forEach((p, j) => {
      const a = j * 2.39996 + i * 1.9,
        r = n === 1 ? 0 : (0.19 + 0.27 * Math.sqrt(n / largest)) * Math.sqrt((j + 0.07) / n);
      p.x = x + r * Math.cos(a);
      p.y = y + r * Math.sin(a) * (scope === 'simulation' && parts.length > 1 ? 0.78 : 1);
    });
  });
}
function filterPanel(show) {
  $('sidebar').classList.toggle('show', show);
  $('shade').hidden = !show;
}
function filters(base, unscoped) {
  const rua = scope === 'rua',
    collection = activeGroups();
  const all = base.filter(inScope);
  const candidates = all.filter(inRole);
  $('scope').innerHTML = [
    ['all', 'stack', t('All research', '全领域')],
    ['rua', 'network', collectionTitle('rua')],
    ['simulation', 'cube', collectionTitle('simulation')],
  ]
    .map(
      ([s, ic, label]) =>
        `<button class="${s === scope ? 'on' : ''}" data-scope="${s}">${icon(ic)}${label}<small>${num(s === 'all' ? unscoped.length : unscoped.filter((p) => inCollection(p, s) && (!isCompare() || hasPairIn(p, s))).length)}</small></button>`,
    )
    .join('');
  $('simScope').hidden = scope !== 'simulation';
  if (scope === 'simulation') {
    $('scopeNote').innerHTML = t('Building, calibrating and testing simulators.', '聚焦仿真构建、标定与检验。') +
      (baseURL ? ' ' + external(baseURL + '/blob/main/guides/simulation' + t('', '-zh') + '.md', t('Guide ↗', '收录标准 ↗')) : '');
    $('studyLabel').textContent = t('Include component studies', '纳入独立验证的仿真模块') +
      ' (' + P.filter((p) => p.simStudy).length + ')';
    $('simStudies').checked = studies;
  }
  $('role').hidden = !rua;
  $('role').value = role;
  const filtered = candidates.filter((p) => inGrade(p) && refined(p) && (!collection || inArea(p, group)));
  const section = candidates.filter(inSection);
  const options = [...(rua && !role ? ['core'] : []), 'SA', 'all', 'S', 'A', 'B', 'C'];
  $('grades').classList.toggle('hasCore', rua && !role);
  const counts = Object.fromEntries(
    options.map((g) => [g, section.filter((p) => meetsPriority(p, g)).length]),
  );
  $('grades').innerHTML = options
    .map(
      (g) =>
        `<button class="${g === grade ? 'on' : ''}" data-grade="${g}" aria-pressed="${g === grade}" title="${gradeText()[g] || t('Reading priority', '阅读优先级')}">${gradeLabel(g)}<small>${num(counts[g])}</small></button>`,
    )
    .join('');
  const button = (kind, k, label, n, index, active) =>
    `<button data-${kind}="${k}" class="${active ? 'on' : ''}" title="${esc(label)}">${index < 0 ? icon('all') : dot(index)}<span>${esc(label)}</span><small>${num(n)}</small></button>`;
  $('field').textContent = collection
    ? t('Research clusters', '研究方向')
    : group < 0
      ? t('Research areas', '研究方向')
      : G[group];
  $('groups').innerHTML = collection
    ? Object.entries(collection)
        .map(([k, c], i) =>
          button('cluster', k, clusterName(c), filtered.filter((p) => p[scope] === k).length, i, k === cluster),
        )
        .join('')
    : group < 0
      ? G.map(
          (g, i) =>
            (i === 0 || i === 4
              ? '<div class="family">' +
                (i === 0
                  ? t('Robot intelligence', '感知、决策与行动')
                  : t('Robot development', '开发与验证')) +
                '</div>'
              : '') + button('group', i, g, filtered.filter((p) => inArea(p, i)).length, i, false),
        ).join('')
      : button('group', -1, t('All areas', '返回全部方向'), filtered.length, -1, false) +
        Object.entries(tracks[areas[group]])
          .map(([k, labels], i) =>
            button(
              'track',
              k,
              local(labels),
              filtered.filter((p) => p.group === group && p.track === k).length,
              i,
              k === track,
            ),
          )
          .join('');
  $('topics').innerHTML = topic
    ? `<button class="on" data-topic="${esc(topic)}">${icon('x')} ${esc(tag(topic))}</button>`
    : '';
  if (!collection && group >= 0 && secondary) {
    const additional = filtered.filter((p) => p.secondary === areas[group]).length;
    if (additional)
      $('topics').innerHTML +=
        '<small class="alsoCount">' +
        t('Also contributing', '归入副方向') +
        ' · ' +
        num(additional) +
        '</small>';
  }
  if (rua && baseURL)
    $('topics').innerHTML += '<div class="collectionGuide">' + guide(scope) + '</div>';
  facetsPanel();
}
function facetsPanel() {
  const focused = document.activeElement?.dataset?.refine;
  const opts = (id, label, vals, selectedKey) => {
    const select = document.createElement('select');
    select.id = 'filter-' + id;
    select.dataset.refine = id;
    select.add(new Option(t('Any', '不限'), ''));
    for (const [k, n] of vals) select.add(new Option(n, k));
    select.value = selectedKey || '';
    const element = document.createElement('label');
    element.append(label, select);
    $('facetInputs').append(element);
  };
  $('facetInputs').replaceChildren();
  const labels = [];
  if (activeGroups()) {
    opts(
      'area',
      t('Research area', '研究方向'),
      areas.map((k, i) => [k, G[i]]),
      areas[group],
    );
    if (group >= 0) labels.push(G[group]);
  }
  for (const [id, title] of Object.entries(facetLabels)) {
    const entries = id === 'validation' ? validationNames : facets[id];
    const choices = Object.entries(entries).map(([k, v]) => [k, local(v)]);
    opts(id, local(title), choices, extra[id]);
    if (extra[id]) labels.push(local(entries[extra[id]]));
  }
  if (focused) $('filter-' + focused)?.focus({ preventScroll: true });
  $('secondary').checked = secondary;
  if (secondary) labels.push(t('Secondary areas', '含副方向'));
  $('refineCount').textContent = labels.length ? '· ' + labels.length : '';
  $('applied').hidden = !labels.length;
  $('applied').textContent = labels.join(' × ') + '  ×';
  $('applied').title = t('Clear refinements', '清除交叉筛选') + ' · ' + labels.join(' × ');
}
const hasPairIn = (p, s) => p.pairs.some((pair) => inCollection(P[pair.a === p.i ? pair.b : pair.a], s));
const available = (p) => (screenMode !== 'star' || fav.has(p.id)) && (!isCompare() || hasPairIn(p, scope));
function refresh(fitView = false) {
  const graph = screenMode === 'graph',
    stars = screenMode === 'star',
    compare = isCompare();
  const base = P.filter(available);
  filters(base, compare ? P.filter((p) => p.pairs.length) : base);
  visible = base.filter(shown);
  fieldName = topic
    ? tag(topic)
    : cluster
      ? clusterName(activeGroups()[cluster])
      : track
        ? local(tracks[areas[group]][track])
        : activeGroups()
          ? collectionTitle(scope)
          : G[group] || (extra.task ? facets.task[extra.task][0] : '');
  arrange();
  visibleSet = new Set(visible.map((p) => p.i));
  if (!visibleSet.has(selected)) {
    selected = visibleSet.has(viewHome())
      ? viewHome()
      : (visible.slice().sort((a, b) => priority(b) - priority(a))[0]?.i ?? -1);
    autoRel();
  }
  edges = [];
  if (graph) {
    const seen = new Set();
    for (const p of visible)
      for (const j of p[mode]) {
        if (!visibleSet.has(j)) continue;
        if (mode === 'near') {
          const k = Math.min(j, p.i) * P.length + Math.max(j, p.i);
          if (seen.has(k)) continue;
          seen.add(k);
        }
        edges.push([p.i, j]);
      }
  }
  for (const [id, active] of Object.entries({
    graphNav: graph,
    libNav: screenMode === 'list',
    starNav: stars,
    compareNav: compare,
  }))
    $(id).classList.toggle('current', active);
  $('nFav').textContent = fav.size || '';
  for (const k of ['cites', 'near']) $(k).classList.toggle('active', mode === k);
  $('modes').hidden = $('graph').hidden = $('controls').hidden = !graph;
  $('list').hidden = graph;
  $('sort').hidden = graph || compare;
  $('pageTitle').textContent =
    fieldName ||
    (graph
      ? t('Research map', '研究图谱')
      : stars
        ? t('Saved papers', '我的收藏')
        : compare
          ? t('Method comparisons', '方法对照')
          : t('Paper library', '文献库'));
  const level = gradeLabel(grade);
  const total = num(visible.length) + t(' papers', ' 项');
  $('stats').textContent =
    level +
    '  ·  ' +
    total +
    (graph
      ? '  ·  ' +
        num(edges.length) +
        (mode === 'cites' ? t(' citations', ' 条引用') : t(' similarities', ' 对相似工作'))
      : '');
  $('legendLine').textContent =
    mode === 'cites' ? t('Citation links', '引用关系') : t('Similar work', '相似工作');
  $('legendText').textContent = t('Size by citations · Ring for S', '大小反映图内被引量 · 外环标记 S');
  document.querySelector('.legrel b').style.borderTopStyle = mode === 'cites' ? 'solid' : 'dashed';
  $('empty').hidden = !!visible.length;
  if (!visible.length) {
    const none = stars && !fav.size;
    $('empty').querySelector('h2').textContent = none
      ? t('No saved papers yet', '还没有收藏')
      : t('No matching papers', '当前条件下没有记录');
    $('empty').querySelector('p').textContent = none
      ? t('Select the bookmark on a paper to save it here.', '点击论文旁的书签图标，保存感兴趣的工作。')
      : t('Try including all reading priorities.', '可尝试显示所有阅读优先级。');
    const canExpand = P.some((p) => available(p) && inSection(p));
    if (!none && !canExpand)
      $('empty').querySelector('p').textContent = t(
        'Try clearing a filter or changing the collection.',
        '可清除部分筛选条件或切换收录范围。',
      );
    $('clearAll').textContent =
      !none && !canExpand
        ? t('Clear filters', '清除筛选')
        : none
          ? t('Browse library', '浏览文献库')
          : t('Show all priorities', '显示全部级别');
  }
  if (!graph) renderList();
  detail();
  if (fitView) fit();
  else requestDraw();
}
function renderList() {
  const sort = $('sort').value;
  const key = [
    lang,
    screenMode,
    scope,
    group,
    topic,
    track,
    cluster,
    role,
    grade,
    sort,
    fav.size,
    secondary,
    studies,
    JSON.stringify(extra),
  ].join(':');
  const list = $('list');
  if (isCompare()) {
    const active = pairs.filter(
      (x) => inScope(P[x.a]) && inScope(P[x.b]) && (visibleSet.has(x.a) || visibleSet.has(x.b)),
    );
    $('stats').textContent =
      num(active.length) +
      t(' comparisons · ', ' 组对照 · ') +
      num(visible.length) +
      t(' matching papers', ' 项匹配工作');
    if (lastList !== key) {
      list.innerHTML = active
        .map(
          (x) =>
            `<article class="pair" data-a="${x.a}" data-b="${x.b}"><div>${paperLink(x.a)} <span>×</span> ${paperLink(x.b)}</div><p>${esc(x[lang])}</p></article>`,
        )
        .join('');
      list.scrollTop = 0;
    }
    list
      .querySelectorAll('article')
      .forEach((el) =>
        el.classList.toggle('selected', +el.dataset.a === selected || +el.dataset.b === selected),
      );
  } else if (key !== lastList) {
    const items = visible.slice();
    items.sort((a, b) =>
      sort === 'date'
        ? bydate(a.i, b.i)
        : sort === 'name'
          ? a.name.localeCompare(b.name)
          : sort === 'refs'
            ? b.by.length - a.by.length || bydate(a.i, b.i)
            : gradeOrder.indexOf(a.grade) - gradeOrder.indexOf(b.grade) || bydate(a.i, b.i),
    );
    list.innerHTML = items
      .map(
        (p) =>
          `<div class="row ${p.i === selected ? 'selected' : ''}">${entry(p, simFocus(p))}<div class="listinfo">${t('Cited by ', '图内被引 ')}${p.by.length}<small>${scope === 'simulation' ? (p.simStudy ? t('Component study', '独立仿真模块') : esc(clusterName(simulationClusters[p.simulation]))) : esc(G[p.group])}</small></div>${saveBtn(p)}</div>`,
      )
      .join('');
    list.scrollTop = 0;
  } else {
    list.querySelector('.selected')?.classList.remove('selected');
    list.querySelector('[data-go="' + selected + '"]')?.parentElement.classList.add('selected');
  }
  lastList = key;
}
// The positions and topology are separate. Only explicit network links are rendered as citations.
const canvas = document.querySelector('canvas'),
  ctx = canvas.getContext('2d');
let width = 1,
  height = 1,
  zoom = 1,
  panX = 0,
  panY = 0,
  ox = 0,
  oy = 0,
  frame = 0,
  clusterHits = [],
  hover = -1,
  drag = null;
const ptr = new Map();
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const keyNames = [
  'PEAR',
  'RMA',
  'BeyondMimic',
  'Extreme Parkour',
  'HOVER',
  'AMP',
  'ASAP',
  'OpenRUA',
  'Agentic Real2Sim',
  'RoboDojo',
  'CoGrow',
  'USDCraft v2',
  'Cléo',
  'Hi Robot',
  'DemInf',
  'SuperNav',
  'CaP-X',
  'EmbodiedEvo',
  'RoboClaw',
  'RAX',
  'Realtime-Bench',
  'RoboDive v3',
];

const priority = (p) =>
  (4 - gradeOrder.indexOf(p.grade)) * 1300 +
  (keyNames.includes(p.name) ? 500 - keyNames.indexOf(p.name) : 0) +
  p.by.length +
  0.14 * p.cites.length;
function requestDraw() {
  if (!frame) frame = requestAnimationFrame(paint);
}
function fit() {
  zoom = 1;
  panX = panY = 0;
  hover = -1;
  $('tip').hidden = true;
  requestDraw();
}
function scaleBy(f, x = ox, y = oy) {
  const z = clamp(zoom * f, 0.5, 8);
  panX = x - ox - ((x - ox - panX) * z) / zoom;
  panY = y - oy - ((y - oy - panY) * z) / zoom;
  zoom = z;
  $('tip').hidden = true;
  requestDraw();
}
function disk(x, y, r, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function haze(x, y, r, col) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, col);
  gradient.addColorStop(1, col.slice(0, 7) + '00');
  disk(x, y, r, gradient);
}
function paint() {
  frame = 0;
  if (screenMode !== 'graph') return;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width || !height) return;
  const dpr = clamp(devicePixelRatio || 1, 1, 2.5);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  $('zoom').textContent = Math.round(zoom * 100) + '%';
  clusterHits = [];
  if (!visible.length) return;
  const compact = width < 480,
    top = $('center').querySelector('.heading').offsetHeight + 18,
    bottom = $('mini').hidden ? 76 : 154;
  const gw = Math.max(90, width - (compact ? 48 : 80)),
    gh = Math.max(110, height - top - bottom);
  ox = width / 2;
  oy = top + gh / 2;
  let x0 = Infinity,
    x1 = -Infinity,
    y0 = Infinity,
    y1 = -Infinity;
  for (const p of visible) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  // Leave a common strip above each row for the nine simulation group names.
  const simGrid = scope === 'simulation' && !cluster && width >= 545 && height >= 535 &&
    new Set(visible.map((p) => p.tint)).size === 9;
  if (simGrid) {
    x0 = -0.46;
    x1 = 2.46;
    y0 = -0.52;
    y1 = 2.4;
  }
  let mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2,
    sw = gw / Math.max(0.08, x1 - x0),
    sh = gh / Math.max(0.08, y1 - y0);
  const few = visible.length <= 110 || scope === 'simulation',
    base = clamp(Math.sqrt((gw * gh) / 470000), 0.76, 1.37),
    mag = clamp(Math.sqrt(zoom), 0.65, 1.9);
  const active = visibleSet.has(hover) ? hover : selected;
  const ring = new Set(),
    light = new Set();
  for (const [i, j] of edges)
    if (i === active || j === active) {
      ring.add(i);
      ring.add(j);
    }
  ring.add(active);
  const center = Array.from({ length: colors.length }, () => [0, 0, 0]);
  for (const p of visible) {
    let dx = (p.x - mx) * sw,
      dy = (p.y - my) * sh;
    p.cx = ox + dx * zoom + panX;
    p.cy = oy + dy * zoom + panY;
    p.sz = (p.radius + (few ? 1.45 : 0)) * base * mag + (p.i === selected ? 2.5 : p.i === hover ? 2 : 0);
    if (p.i === selected) p.sz = Math.max(p.sz, 7);
    if (p.cx > -30 && p.cx < width + 30 && p.cy > -30 && p.cy < height + 30) light.add(p.i);
    const c = center[p.tint];
    c[0] += p.cx;
    c[1] += p.cy;
    c[2]++;
  }
  if (!track && !cluster)
    center.forEach(([x, y, n], g) => {
      if (!n) return;
      let r = clamp(Math.sqrt(n) * 13 * base * zoom, 65, 380);
      haze(x / n, y / n, r, color(g) + '12');
    });
  const similar = mode === 'near';
  function line(a, b, strong) {
    const x = a.cx,
      y = a.cy,
      u = b.cx,
      v = b.cy;
    if ((x < 0 && u < 0) || (x > width && u > width) || (y < 0 && v < 0) || (y > height && v > height))
      return;
    const same = a.tint === b.tint;
    ctx.lineWidth = strong ? 1.35 : similar ? 0.6 : 0.72;
    ctx.strokeStyle = strong ? (a.i === active ? b.c : a.c) : same ? a.c : '#7394be';
    ctx.globalAlpha = strong
      ? hover >= 0 || few
        ? 0.72
        : 0.45
      : similar
        ? same
          ? 0.13
          : 0.046
        : same
          ? 0.235
          : 0.112;
    let dx = u - x,
      dy = v - y,
      bend = strong ? 0.052 : 0.022;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo((x + u) / 2 - dy * bend, (y + v) / 2 + dx * bend, u, v);
    ctx.stroke();
    if (strong && !similar && (few || zoom > 1.9 || hover !== -1) && Math.hypot(dx, dy) > 39) {
      let a1 = Math.atan2(dy, dx) - 0.095;
      let tx = u - (b.sz + 3) * Math.cos(a1),
        ty = v - (b.sz + 3) * Math.sin(a1);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - 6 * Math.cos(a1 - 0.48), ty - 6 * Math.sin(a1 - 0.48));
      ctx.lineTo(tx - 6 * Math.cos(a1 + 0.48), ty - 6 * Math.sin(a1 + 0.48));
      ctx.fill();
    }
  }
  if (similar) ctx.setLineDash([3, 4]);
  for (const [i, j] of edges) if (i !== active && j !== active) line(P[i], P[j], false);
  for (const [i, j] of edges) if (i === active || j === active) line(P[i], P[j], true);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  const ranked = visible.filter((p) => light.has(p.i)).sort((a, b) => priority(b) - priority(a));
  function node(p) {
    const x = p.cx,
      y = p.cy,
      r = p.sz,
      c = p.c,
      k = p.i;
    if (p.grade === 'S') {
      ctx.strokeStyle = c;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.arc(x, y, r + 3, 0, 2 * Math.PI);
      ctx.stroke();
    }
    if (k === selected || k === hover) {
      haze(x, y, r + 30, c + '72');
      disk(x, y, r + 6, '#0b1423');
      ctx.strokeStyle = k === selected ? '#ddecff' : c;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
      disk(x, y, r, c);
      disk(x, y, r * 0.42, '#ecf7ff');
      return;
    }
    if (r > 3.2 || ring.has(k)) haze(x, y, r * 3.2, c + '42');
    if (r > 3.5) disk(x, y, r + 1, '#121d2f');
    ctx.globalAlpha = ring.has(k) ? 1 : clamp(0.66 + r * 0.064 + (k % 5) * 0.024, 0.64, 1);
    disk(x, y, r, c);
    if (r >= 4.6) disk(x - r * 0.14, y - r * 0.15, r * 0.45, '#ffffff45');
    ctx.globalAlpha = 1;
  }
  for (let i = ranked.length - 1; i >= 0; i--) {
    const p = ranked[i];
    if (p.i !== selected && p.i !== hover) node(p);
  }
  if (light.has(selected)) node(P[selected]);
  if (hover !== selected && light.has(hover)) node(P[hover]);
  const placed = [],
    maxLabels = clamp(
      Math.round(((gw * gh) / (few ? 15800 : 29500)) * Math.pow(zoom, 0.55)),
      compact ? 5 : 8,
      60,
    );
  // The full names remain selectable in the sidebar. Compact map labels
  // anchor each topical group even when the sidebar is a mobile drawer.
  if (
    activeGroups() &&
    !cluster &&
    zoom <= 1.45 &&
    $('labels').checked &&
    width >= 545 &&
    height >= 535 &&
    center.filter((c) => c[2]).length > 1
  ) {
    const labels =
      scope === 'simulation'
        ? Object.fromEntries(Object.entries(simulationClusters).map(([k, c]) => [k, local(c.label)]))
        : {
            control: 'RUA',
            harness: 'Harnesses',
            skills: 'Skills',
            long: 'Long horizon',
            sim: 'Transfer',
            runtime: 'Runtime',
            data: 'Demos',
            nav: 'Navigation',
            audit: 'Audits',
          };
    ctx.font = '600 11px -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif';
    center.forEach(([sx, sy, n], i) => {
      if (!n) return;
      const name = labels[Object.keys(activeGroups())[i]];
      const txt = simGrid ? name + '  ·  ' + n : name;
      if (!txt) return;
      const w = ctx.measureText(txt).width + 16;
      const cx = simGrid ? ox + (i % 3 - mx) * sw * zoom + panX : sx / n;
      const x = clamp(cx - w / 2, 7, width - w - 7);
      const points = ranked.filter((p) => p.tint === i);
      if (!points.length || points.some((p) => p.i === selected && points.length === 1)) return;
      let y = Math.min(...points.map((p) => p.cy - p.sz)) - 29;
      if (simGrid) y = oy + (Math.floor(i / 3) - 0.52 - my) * sh * zoom + panY - 8;
      if (y < top - 15) y = Math.max(...points.map((p) => p.cy + p.sz)) + 12;
      if (
        y + 19 > height - bottom + 22 ||
        y < top - 15 ||
        ranked.some((p) => p.cx >= x - 7 && p.cx <= x + w + 7 && p.cy >= y - 10 && p.cy <= y + 26)
      )
        return;
      placed.push([x, y, x + w, y + 18]);
      clusterHits.push({ x, y, w, id: Object.keys(activeGroups())[i] });
      ctx.fillStyle = color(i) + '18';
      ctx.beginPath();
      ctx.roundRect(x, y, w, 18, 5);
      ctx.fill();
      ctx.fillStyle = color(i);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, x + w / 2, y + 9);
    });
  }
  function label(p, forced) {
    const chosen = p.i === selected,
      txt = p.name.length > 24 ? p.name.slice(0, 22) + '…' : p.name;
    const h = chosen ? 25 : 20;
    ctx.font =
      (chosen ? '650 14px' : compact ? '500 12px' : '550 13px') +
      ' -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif';
    let w = ctx.measureText(txt).width + (chosen ? 19 : 9),
      dx = p.sz + (chosen ? 10 : 5),
      dy = dx + 1;
    const opts = [
      [p.cx + dx, p.cy - h * 0.5],
      [p.cx - w * 0.5, p.cy + dy],
      [p.cx - dx - w, p.cy - h * 0.5],
      [p.cx - w * 0.5, p.cy - dy - h],
    ];
    for (let [x, y] of opts) {
      if (x < 5 || x + w > width - 5 || y < top - 22 || y + h > height - bottom + 17) continue;
      if (placed.some((b) => x < b[2] + 13 && x + w > b[0] - 13 && y < b[3] + 9 && y + h > b[1] - 9))
        continue;
      if (
        !forced &&
        ranked.some(
          (q) =>
            q !== p && (simGrid || q.sz >= 4.5) && q.cx >= x - 4 && q.cx < x + w + 4 && q.cy >= y - 3 && q.cy < y + h + 3,
        )
      )
        continue;
      placed.push([x, y, x + w, y + h]);
      p.hit = [x, y, x + w, y + h];
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, chosen ? 7 : 5);
      ctx.fillStyle = chosen ? '#b9dcff' : '#09121fe3';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = chosen ? '#0d2445' : '#e5edf8';
      ctx.fillText(txt, x + w * 0.5, y + h * 0.52);
      break;
    }
  }
  visible.forEach((p) => (p.hit = null));
  if (light.has(selected)) label(P[selected], true);
  if ($('labels').checked) {
    // Keep at least one candidate per visible simulation group ahead of repeat labels.
    const overview = scope === 'simulation' && !cluster;
    const limit = maxLabels + (overview ? clusterHits.length : 0);
    const labeled = new Set([P[selected]?.tint]);
    if (overview)
      for (const p of ranked) {
        if (placed.length >= limit) break;
        if (labeled.has(p.tint)) continue;
        label(p, false);
        if (p.hit) labeled.add(p.tint);
      }
    for (const p of ranked) {
      if (placed.length >= limit) break;
      if (p.i !== selected && !p.hit) label(p, false);
    }
  }
}
new ResizeObserver(requestDraw).observe(canvas);
const clusterAt = (x, y) => clusterHits.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + 18);
function hit(x, y) {
  let id = -1,
    best = Infinity;
  for (let p of visible) {
    const b = p.hit;
    if (b && x > b[0] && x < b[2] && y > b[1] && y < b[3]) return p.i;
    let dist = Math.hypot(p.cx - x, p.cy - y);
    if (dist < Math.max(7, p.sz + 3) && dist < best) {
      best = dist;
      id = p.i;
    }
  }
  return id;
}
function point(e) {
  const b = canvas.getBoundingClientRect();
  return [e.clientX - b.left, e.clientY - b.top];
}
const distance = () => {
  let [a, b] = ptr.values();
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
};
function clearHover() {
  hover = -1;
  $('tip').hidden = true;
  canvas.style.cursor = 'grab';
  requestDraw();
}
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  canvas.setPointerCapture(e.pointerId);
  clearHover();
  const [x, y] = point(e);
  ptr.set(e.pointerId, [x, y]);
  drag = { x, y, u: panX, v: panY, move: ptr.size > 1 };
  canvas.classList.add('drag');
});
canvas.addEventListener('pointermove', (e) => {
  let [x, y] = point(e);
  if (ptr.has(e.pointerId)) {
    const n = ptr.size,
      d = n > 1 ? distance() : 0;
    ptr.set(e.pointerId, [x, y]);
    if (n > 1) {
      const [a, b] = ptr.values();
      scaleBy(distance() / Math.max(1, d), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      return;
    }
    if (!drag) return;
    if (Math.hypot(x - drag.x, y - drag.y) > 4) drag.move = true;
    if (drag.move) {
      panX = drag.u + x - drag.x;
      panY = drag.v + y - drag.y;
      requestDraw();
    }
    return;
  }
  if (e.pointerType === 'touch') return;
  const i = hit(x, y);
  if (i < 0 && clusterAt(x, y)) {
    clearHover();
    canvas.style.cursor = 'pointer';
    return;
  }
  if (i < 0) canvas.style.cursor = 'grab';
  if (hover !== i) {
    hover = i;
    canvas.style.cursor = i < 0 ? 'grab' : 'pointer';
    requestDraw();
  }
  let tip = $('tip');
  tip.hidden = i < 0;
  if (i < 0) return;
  const p = P[i];
  tip.innerHTML = `<strong style="color:${p.c}">${esc(p.name)} · ${p.grade}</strong><small>${esc(p.idea[lang])}</small><small>${t('Cited by ', '图内被引 ')}${p.by.length} · ${t('References ', '参考文献 ')}${p.cites.length}</small>`;
  tip.style.left = clamp(x + 15, 8, width - tip.offsetWidth - 8) + 'px';
  tip.style.top = (y + tip.offsetHeight + 23 > height ? y - tip.offsetHeight - 8 : y + 16) + 'px';
});
function endDrag(e) {
  let canClick = drag && !drag.move && e.type === 'pointerup' && ptr.size === 1;
  ptr.delete(e.pointerId);
  drag = null;
  if (!ptr.size) canvas.classList.remove('drag');
  if (canClick) {
    const pt = point(e),
      item = clusterAt(...pt);
    if (item) {
      document.querySelector('[data-cluster="' + item.id + '"]')?.click();
      return;
    }
    const i = hit(...pt);
    if (i >= 0) go(i);
  }
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', clearHover);
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    scaleBy(Math.exp(-clamp(e.deltaY * (e.deltaMode === 1 ? 22 : 1), -240, 240) * 0.0018), ...point(e));
  },
  { passive: false },
);

function closeSearch() {
  $('results').hidden = true;
  $('search').value = '';
  $('search').blur();
  $('finder').classList.remove('open');
  matches = [];
  popIdx = -1;
}
function startSearch() {
  $('finder').classList.add('open');
  $('search').focus();
  searchResults();
}
function searchResults() {
  const q = normalize($('search').value),
    terms = $('search').value.trim().split(/\s+/).map(normalize).filter(Boolean);
  matches = P.filter((p) =>
    terms.length ? terms.every((s) => p.key.includes(s)) : keyNames.slice(0, 8).includes(p.name),
  );
  if (terms.length) {
    const score = (p) =>
      normalize(p.name) === q || normalize(p.id) === q
        ? 0
        : normalize(p.name).startsWith(q)
          ? 1
          : normalize(p.name).includes(q)
            ? 2
            : normalize(p.title).includes(q)
              ? 3
              : 4;
    matches.sort((a, b) => score(a) - score(b) || priority(b) - priority(a));
  }
  matches = matches.slice(0, 32);
  popIdx = matches.length ? 0 : -1;
  $('results').hidden = false;
  $('results').innerHTML =
    matches.map((p, i) => entry(p, p.idea[lang], i === 0 ? 'highlight' : '')).join('') ||
    '<p>' + t('No results. Try a paper name or arXiv ID.', '没有找到匹配项，可尝试论文简称或编号。') + '</p>';
  $('results').scrollTop = 0;
}
$('search').addEventListener('input', searchResults);
$('search').addEventListener('focus', searchResults);
$('search').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && matches[popIdx]) {
    e.preventDefault();
    go(matches[popIdx].i, true);
  }
  if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && matches.length) {
    e.preventDefault();
    popIdx = (popIdx + (e.key === 'ArrowUp' ? -1 : 1) + matches.length) % matches.length;
    Array.from($('results').children).forEach((x, i) => {
      x.classList.toggle('highlight', i === popIdx);
      if (i === popIdx) x.scrollIntoView({ block: 'nearest' });
    });
  }
});
function hideDetail() {
  drawer = false;
  detail();
  requestDraw();
}
document.addEventListener('keydown', (e) => {
  if (
    (e.key === '/' && e.target.tagName !== 'INPUT') ||
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')
  ) {
    e.preventDefault();
    startSearch();
    return;
  }
  if (e.key === 'Escape' && !$('about').open) {
    if (!$('results').hidden || $('finder').classList.contains('open')) closeSearch();
    else if (!$('shade').hidden) filterPanel(false);
    else hideDetail();
  }
});
document.addEventListener('click', async (e) => {
  const target = e.target.closest('button');
  if (!e.target.closest('#finder,#searchBtn') && !$('results').hidden) closeSearch();
  if (!target) return;
  const d = target.dataset;
  if (target.id === 'outside') {
    fullRelations = !fullRelations;
    applyTab();
    return;
  }
  if (d.go !== undefined) {
    go(+d.go, !!target.closest('#results'));
    return;
  }
  if (
    ['group', 'scope', 'topic', 'grade', 'cluster', 'track', 'route', 'collection', 'extraarea'].some(
      (key) => key in d,
    )
  ) {
    if ('scope' in d) {
      clearSection();
      scope = d.scope;
      if (grade === 'SA') grade = collectionGrade();
      selected = viewHome();
    } else if ('collection' in d) {
      const p = P[selected];
      clearSection();
      scope = d.collection;
      if (scope === 'simulation') {
        studies = !!p.simStudy;
        grade = 'all';
      }
      cluster = p[scope];
    } else if ('extraarea' in d) {
      clearSection();
      group = areas.indexOf(d.extraarea);
      secondary = true;
    } else if ('group' in d) {
      group = +d.group;
      topic = track = '';
    } else if ('route' in d) {
      const p = P[+d.route];
      clearSection();
      group = p.group;
      track = p.track;
    } else if ('grade' in d) {
      grade = d.grade;
    } else if ('cluster' in d) {
      cluster = cluster === d.cluster ? '' : d.cluster;
      topic = '';
    } else if ('track' in d) {
      track = track === d.track ? '' : d.track;
      if (track) secondary = false;
      topic = '';
    } else if (['RUA', 'RDA'].includes(d.topic)) {
      const current = role;
      clearSection();
      scope = 'rua';
      role = current === d.topic ? '' : d.topic;
    } else {
      const current = topic;
      clearSection();
      topic = current === d.topic ? '' : d.topic;
    }
    if (
      !('grade' in d) &&
      grade !== 'all' &&
      !P.some((p) => shown(p) && available(p)) &&
      P.some((p) => available(p) && inSection(p))
    ) {
      grade = 'all';
      toast(t('No matches at that priority. Showing all levels.', '当前级别无匹配，已展开全部级别'));
    }
    filterPanel(false);
    if (mobile.matches) drawer = false;
    autoRel();
    refresh(true);
    remember(true);
    $('scroller').scrollTop = 0;
    return;
  }
  if ('star' in d) {
    mark(+d.star);
    return;
  }
  if (d.rel) {
    rel = d.rel;
    applyTab();
    return;
  }
  if (target.id === 'closeDetail') hideDetail();
  if (target.id === 'locate') navigate('graph');
  if (target.id === 'share') {
    const u = permalink();
    if (u.protocol === 'file:') {
      toast(t('Local links only in offline mode', '离线版仅支持本地定位'));
      return;
    }
    try {
      await navigator.clipboard.writeText(u.href);
      toast(t('Link copied', '已复制论文图谱链接'));
    } catch {
      window.prompt(t('Copy link', '复制此链接'), u.href);
    }
  }
});
on('language', () => {
  const y = $('list').scrollTop,
    dy = $('detail').scrollTop;
  const expanded = [...$('detail').querySelectorAll('details')].map((el) => el.open);
  lang = t('zh', 'en');
  translate();
  clearHover();
  refresh();
  remember();
  $('detail')
    .querySelectorAll('details')
    .forEach((el, i) => (el.open = expanded[i]));
  $('list').scrollTop = y;
  $('detail').scrollTop = dy;
});
on('searchBtn', startSearch);
on('graphNav', () => navigate('graph'));
on('libNav', () => navigate('list'));
on('compareNav', () => navigate('compare'));
on('starNav', () => navigate('star'));
on('mini', () => {
  drawer = true;
  detail();
  requestDraw();
});
on('filterBtn', () => filterPanel(true));
on('shade', () => filterPanel(false));
on('closeFilter', () => filterPanel(false));
on('reset', () => {
  reset();
  filterPanel(false);
});
on('clearAll', () => {
  if (screenMode === 'star' && !fav.size) {
    reset();
    navigate('list');
    return;
  }
  grade = 'all';
  if (!P.some((p) => shown(p) && available(p))) {
    const prev = scope;
    clearSection();
    scope = prev;
    if (!P.some((p) => available(p) && inSection(p))) scope = 'all';
    refresh(true);
    remember();
  } else {
    refresh(true);
    remember();
  }
});
for (const id of ['aboutBtn', 'ratingHelp'])
  on(id, () => {
    $('about').showModal();
    filterPanel(false);
  });
on('closeAbout', () => $('about').close());
on('fit', fit);
on('plus', () => scaleBy(1.35));
on('minus', () => scaleBy(1 / 1.35));
$('sort').addEventListener('change', () => {
  renderList();
  remember();
});
$('role').addEventListener('change', () => {
  role = $('role').value;
  if (grade === 'core') grade = 'SA';
  topic = '';
  if (!P.some((p) => shown(p) && available(p))) cluster = '';
  if (mobile.matches) drawer = false;
  refresh(true);
  remember(true);
  filterPanel(false);
});
function applyRefinements() {
  if (mobile.matches) drawer = false;
  if (
    grade !== 'all' &&
    !P.some((p) => shown(p) && available(p)) &&
    P.some((p) => inSection(p) && available(p))
  ) {
    grade = 'all';
    toast(t('No matches at that priority. Showing all levels.', '当前级别无匹配，已展开全部级别'));
  }
  refresh(true);
  remember(true);
}
$('facetInputs').addEventListener('change', (e) => {
  const id = e.target.dataset.refine;
  if (id === 'area') group = areas.indexOf(e.target.value);
  else if (e.target.value) extra[id] = e.target.value;
  else delete extra[id];
  applyRefinements();
});
$('simStudies').addEventListener('change', () => {
  studies = $('simStudies').checked;
  autoRel();
  applyRefinements();
  filterPanel(false);
});
$('secondary').addEventListener('change', () => {
  secondary = $('secondary').checked;
  if (secondary) track = '';
  applyRefinements();
});
for (const id of ['applied', 'clearFacets'])
  on(id, () => {
    extra = {};
    secondary = false;
    if (activeGroups()) group = -1;
    applyRefinements();
  });
$('labels').addEventListener('change', requestDraw);
for (const key of ['cites', 'near'])
  on(key, () => {
    mode = key;
    autoRel();
    refresh();
    remember();
  });
window.addEventListener('popstate', () => {
  readRoute();
  refresh(true);
});
mobile.addEventListener('change', (e) => {
  drawer = !e.matches;
  filterPanel(false);
  closeSearch();
  detail();
  fit();
});
readRoute();
refresh(true);
