'use strict';
const $ = (id) => document.getElementById(id),
  on = (id, fn) => $(id).addEventListener('click', fn);
const graphic = {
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
const { papers: P, groups: G, areas, repo } = window.ATLAS;
const baseURL = repo ? 'https://github.com/' + repo : '';
if (baseURL) {
  $('repo').hidden = false;
  $('repo').href = baseURL;
}
const feature = { all: '全领域', rua: 'RUA', loco: 'Locomotion RL' };
const inScope = (p, k) => k === 'all' || p.tags.includes(feature[k]);

let topic = '',
  topics = [],
  fieldName = '';
const qScope = () =>
  Object.keys(feature).includes(new URLSearchParams(location.search).get('view'))
    ? new URLSearchParams(location.search).get('view')
    : 'all';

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
const color = (g) => colors[g] || '#a2b0c4',
  dot = (g) => `<i class="dot" style="--c:${color(g)}"></i>`,
  num = (n) => n.toLocaleString('en-US');
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s·:_.\-–/|｜]+/g, '');
P.forEach((p, i) => {
  p.i = i;
  p.by = [];
  p.key = normalize([p.name, p.title, p.id, p.tags.join(' '), p.note, G[p.group], p.src].join(' '));
  p.c = color(p.group);
  p.ax = p.x;
  p.ay = p.y;
});
P.forEach((p) => p.cites.forEach((j) => P[j].by.push(p.i)));
const bydate = (a, b) => P[b].date.localeCompare(P[a].date) || P[b].by.length - P[a].by.length;
P.forEach((p) => {
  p.cites.sort(bydate);
  p.by.sort(bydate);
  p.radius = 1.65 + Math.min(6.7, Math.sqrt(p.by.length) * 0.82) + Math.min(1.15, p.cites.length * 0.12);
});
const home = P.findIndex((p) => p.id === '2611.18562'),
  mobile = matchMedia('(max-width:760px)');
let fav;
try {
  fav = new Set(JSON.parse(localStorage.getItem('robotics-atlas:favorites') || '[]'));
} catch {
  fav = new Set();
}
let screenMode = 'graph',
  group = -1,
  scope = qScope(),
  selected = home,
  drawer = !mobile.matches,
  rel = 'by',
  mode = 'cites',
  visible = [],
  visibleSet = new Set(),
  edges = [],
  lastList = '',
  popIdx = -1,
  matches = [],
  tm;
const paperFromHash = () => P.findIndex((p) => '#' + p.id === location.hash);
let inbound = paperFromHash();
if (inbound < 0 && scope === 'loco') selected = P.findIndex((p) => p.name === 'RMA');
if (inbound >= 0) {
  selected = inbound;
  drawer = true;
  if (!inScope(P[selected], scope)) scope = 'all';
}
function saveBtn(p) {
  let active = fav.has(p.id),
    a = active ? '取消收藏' : '收藏';
  return `<button class="icon save ${active ? 'saved' : ''}" data-star="${p.i}" aria-pressed="${active}" title="${a}" aria-label="${a}">${icon('bookmark')}</button>`;
}
function entry(p, description = '', cls = '') {
  return `<button class="entry ${cls}" data-go="${p.i}">${dot(p.group)}<span class="body"><strong>${esc(p.name)}</strong><small>${esc(description || p.title)}</small></span><time>${esc(p.date.replaceAll('-', '.'))}</time></button>`;
}
function toast(s) {
  $('toast').textContent = s;
  $('toast').hidden = false;
  clearTimeout(tm);
  tm = setTimeout(() => ($('toast').hidden = true), 2100);
}
function mark(i) {
  const k = P[i].id;
  if (fav.has(k)) fav.delete(k);
  else fav.add(k);
  try {
    localStorage.setItem('robotics-atlas:favorites', JSON.stringify([...fav]));
    toast(fav.has(k) ? '已收藏到当前浏览器' : '已取消收藏');
  } catch {
    toast('浏览器无法保存，收藏仅本次有效');
  }
  if (screenMode === 'star') refresh();
  else {
    $('nFav').textContent = fav.size || '';
    document.querySelectorAll('[data-star="' + i + '"]').forEach((e) => (e.outerHTML = saveBtn(P[i])));
  }
}
function applyTab() {
  const p = P[selected];
  if (!p) return;
  const tabs = { by: '引用它', cites: '参考文献', near: '相似' };
  $('tabs').innerHTML = Object.keys(tabs)
    .map(
      (k) =>
        `<button data-rel="${k}" class="${rel === k ? 'active' : ''}">${tabs[k]}<small>${p[k].length}</small></button>`,
    )
    .join('');
  $('related').innerHTML =
    p[rel]
      .map((i) => {
        const q = P[i],
          url = rel === 'by' ? q.evidence[p.id] : rel === 'cites' ? p.evidence[q.id] : '';
        const basis = rel === 'near' ? p.tags.filter((t) => q.tags.includes(t)).join(' · ') : q.title;
        return (
          '<div class="refrow">' +
          entry(q, basis || q.title) +
          (url
            ? `<a class="proof" title="查看原文的引用位置" aria-label="查看 ${esc(q.name)} 的引用位置" target="_blank" rel="noopener" href="${esc(url)}">${icon('link')}</a>`
            : '') +
          '</div>'
        );
      })
      .join('') || '<p>暂未收录此类关系，可切到「相似」查看相关工作。</p>';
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
      dot(p.group) +
      `<span class="body"><strong>${esc(p.name)}</strong><small>${esc(p.title)}</small></span><small>查看详情</small>`;
  if (!open) return;
  const meta = p.date.replaceAll('-', '.');
  const record = baseURL ? baseURL + '/blob/main/' + p.path : '';
  const refurl = p.id.match(/^\d{4}\.\d+$/) ? 'arXiv ' + p.id : '原始来源';
  $('detail').innerHTML =
    `<div class="row dtop"><div class="type" style="--c:${p.c}">${dot(p.group)}<span>${esc(G[p.group])}</span></div>${saveBtn(p)}<button class="icon" id="share" aria-label="复制当前链接" title="复制当前链接">${icon('link')}</button><button class="icon" id="closeDetail" title="关闭" aria-label="关闭">${icon('x')}</button></div>
 <h2>${esc(p.name)}</h2>${p.title !== p.name ? `<p class="title" lang="en">${esc(p.title)}</p>` : ''}
 <div class="meta">${meta ? '<span>' + esc(meta) + '</span>' : ''}<span>${esc(refurl)}</span><span>${p.note ? '含简述' : '索引'}</span></div>
 <div class="actions"><a target="_blank" rel="noopener" href="${esc(p.src)}">${icon('file')}${p.src.startsWith('https://arxiv.org/') ? '阅读论文' : '原始来源'}</a>${record ? `<a target="_blank" rel="noopener" href="${esc(record)}">${icon('repo')}研究记录</a>` : ''}</div>
 ${p.note ? `<p class="summary">${esc(p.note)}</p>` : ''}
 <div class="tags">${p.tags.map((t) => `<button class="tag ${t === topic ? 'active' : ''}" title="查看同主题研究" data-topic="${esc(t)}">${esc(t)}</button>`).join('')}${p.report ? `<a class="tag" target="_blank" rel="noopener" href="${esc(p.report)}">技术报告</a>` : ''}</div>
 <div class="relation"><div class="row"><h3>关联论文</h3>${screenMode !== 'graph' ? '<button id="locate" style="color:var(--blue)">' + icon('network') + '图谱定位</button>' : ''}</div><div class="tabs" id="tabs"></div><div id="related"></div></div>`;
  $('detail').scrollTop = 0;
  applyTab();
}
function autoRel() {
  let p = P[selected];
  rel =
    !p || p.group < 0 || mode === 'near' ? 'near' : p.by.length ? 'by' : p.cites.length ? 'cites' : 'near';
}
function targetInFrame(i) {
  const p = P[i];
  return p && p.cx > 45 && p.cx < width - 45 && p.cy > 100 && p.cy < height - 90;
}
function permalink() {
  const u = new URL(location.href);
  u.search = '';
  if (scope !== 'all') u.searchParams.set('view', scope);
  if (group >= 0) u.searchParams.set('area', areas[group]);
  if (topic) u.searchParams.set('topic', topic);
  u.hash = P[selected]?.id || '';
  return u;
}
function remember(push = false) {
  const u = permalink();
  try {
    if (location.href !== u.href) history[push ? 'pushState' : 'replaceState'](null, '', u.href);
  } catch {}
}
function go(i, clear = false) {
  const p = P[i];
  if (!p) return;
  if (!visibleSet.has(i)) {
    group = -1;
    topic = '';
    if (!inScope(p, scope)) scope = 'all';
    if (screenMode === 'star' && !fav.has(p.id)) screenMode = 'list';
  }
  selected = i;
  drawer = true;
  autoRel();
  refresh(clear || $('focus').checked || !visibleSet.has(i) || !targetInFrame(i));
  remember(true);
  closeSearch();
}
function navigate(next) {
  screenMode = next;
  $('focus').checked = false;
  drawer = !mobile.matches;
  if (next === 'star') {
    scope = 'all';
    group = -1;
    topic = '';
  }
  if (!P[selected]) selected = home;
  autoRel();
  refresh(true);
  remember();
}
function reset() {
  scope = 'all';
  group = -1;
  topic = '';
  $('focus').checked = false;
  $('labels').checked = true;
  mode = 'cites';
  selected = home;
  autoRel();
  refresh(true);
  remember();
}
function readRoute() {
  let q = new URLSearchParams(location.search);
  group = areas.indexOf(q.get('area'));
  topic = q.get('topic') || '';
  if (topic && !P.some((p) => p.tags.includes(topic))) topic = '';
}
readRoute();
// Separate local layouts by the primary method, while keeping all secondary labels filterable.
function arrange() {
  for (const p of visible) {
    p.x = p.ax;
    p.y = p.ay;
    p.c = color(p.group);
  }
  if (scope === 'all' && group < 0 && !topic) return;
  const n = visible.length;
  if (n < 2) return;
  const queues = new Map();
  for (const p of visible) {
    const key = p.tags.find((t) => t !== feature[scope] && t !== topic) || G[p.group];
    if (!queues.has(key)) queues.set(key, []);
    queues.get(key).push(p);
  }
  const parts = [...queues.entries()].sort((a, b) => b[1].length - a[1].length);
  const order = parts.flatMap(([key, set]) => set.sort((a, b) => b.by.length - a.by.length));
  // Cluster consecutive items into contiguous sectors by annular depth.
  let offset = 0;
  for (const [key, set] of parts) {
    const size = set.length,
      seg = (2 * Math.PI * size) / n,
      start = (2 * Math.PI * offset) / n,
      rank = topics.indexOf(key);
    set.forEach((p, i) => {
      if (rank >= 0) p.c = color(rank % colors.length);
      let r = Math.sqrt((i + 0.8) / (size + 0.35)),
        theta = start + seg * (0.05 + 0.9 * ((i * 0.618034 + 0.36) % 1));
      if (size <= 3) r = 0.75 + 0.08 * i;
      p.x = 0.5 + 0.5 * r * Math.cos(theta);
      p.y = 0.5 + 0.5 * r * Math.sin(theta);
    });
    offset += size;
  }
  if (n <= 15)
    order.forEach((p, i) => {
      let a = (i * 2 * Math.PI) / n;
      p.x = 0.5 + 0.45 * Math.cos(a);
      p.y = 0.5 + 0.45 * Math.sin(a);
    });
}
function filterPanel(show) {
  $('sidebar').classList.toggle('show', show);
  $('shade').hidden = !show;
}
function refresh(fitView = false) {
  const graph = screenMode === 'graph',
    stars = screenMode === 'star';
  const base = P.filter((p) => !stars || fav.has(p.id));
  const filtered = base.filter((p) => inScope(p, scope));
  const within = filtered.filter((p) => group === -1 || p.group === group);
  const facets = new Map();
  for (const p of within)
    for (const k of p.tags) if (k !== feature[scope]) facets.set(k, (facets.get(k) || 0) + 1);
  const priorityTopic = [
    'Harness 编排',
    '模型后训练',
    '直接控制',
    '代码即策略',
    '自我改进',
    '技能库',
    '记忆检索',
    '失败恢复',
    '实时交互',
  ];
  topics = [...facets.keys()].sort((a, b) => facets.get(b) - facets.get(a));
  if (scope === 'loco')
    topics = [
      ...new Set(within.map((p) => p.tags[0])),
      ...topics.filter((t) => !within.some((p) => p.tags[0] === t)),
    ];
  if (scope === 'rua')
    topics = [
      ...priorityTopic.filter((t) => facets.has(t)),
      ...topics.filter((t) => !priorityTopic.includes(t)),
    ];
  const drill = scope !== 'all' || group >= 0 || topic !== '';
  $('scope').innerHTML = [
    ['all', 'stack'],
    ['rua', 'network'],
    ['loco', 'spark'],
  ]
    .map(
      ([s, ic]) =>
        `<button class="${s === scope ? 'on' : ''}" data-scope="${s}">${icon(ic)}${feature[s]}<small>${num(base.filter((p) => inScope(p, s)).length)}</small></button>`,
    )
    .join('');
  $('field').textContent = drill ? '细分主题 · 可交叉' : '研究方向';
  $('groups').innerHTML = drill
    ? `<button data-reset-topic="yes" class="${topic ? '' : 'on'}">${icon('all')}${group >= 0 ? G[group] : '全部专题论文'}<small>${within.length}</small></button>`
    : G.map(
        (g, i) =>
          `<button data-group="${i}">${dot(i)}${g}<small>${filtered.filter((p) => p.group === i).length}</small></button>`,
      ).join('');
  $('topics').innerHTML = drill
    ? topics
        .map(
          (k, i) =>
            `<button class="${topic === k ? 'on' : ''}" data-topic="${esc(k)}">${dot(i % colors.length)}<span>${esc(k)}</span><small>${facets.get(k)}</small></button>`,
        )
        .join('')
    : '';
  visible = within.filter((p) => !topic || p.tags.includes(topic));
  fieldName = topic || G[group] || (scope === 'all' ? '' : feature[scope]);
  arrange();
  if (!visible.some((p) => p.i === selected)) {
    selected =
      (visible.find((p) => p.i === home) || visible.slice().sort((a, b) => b.by.length - a.by.length)[0])
        ?.i ?? -1;
    autoRel();
  }
  if (graph && $('focus').checked && P[selected]) {
    const p = P[selected],
      ns = new Set([selected, ...(mode === 'near' ? p.near : [...p.cites, ...p.by])]);
    visible = visible.filter((p) => ns.has(p.i));
  }
  visibleSet = new Set(visible.map((p) => p.i));
  edges = [];
  if (graph) {
    const seen = new Set();
    for (let p of visible)
      for (let j of p[mode]) {
        if (!visibleSet.has(j)) continue;
        if (mode === 'near') {
          let k = Math.min(j, p.i) * P.length + Math.max(j, p.i);
          if (seen.has(k)) continue;
          seen.add(k);
        }
        edges.push([p.i, j]);
      }
  }
  $('graphNav').classList.toggle('current', graph);
  $('libNav').classList.toggle('current', screenMode === 'list');
  $('starNav').classList.toggle('current', stars);
  $('nFav').textContent = fav.size || '';
  $('cites').classList.toggle('active', mode === 'cites');
  $('near').classList.toggle('active', mode === 'near');
  $('one').setAttribute('aria-pressed', String($('focus').checked));
  $('one').hidden = $('modes').hidden = $('graph').hidden = $('controls').hidden = !graph;
  $('list').hidden = $('sort').hidden = graph;
  $('pageTitle').textContent = graph
    ? $('focus').checked && P[selected]
      ? P[selected].name + ' 的一跳关系'
      : fieldName || '论文关系图谱'
    : stars
      ? '我的收藏'
      : fieldName || '文献库';
  $('stats').textContent = graph
    ? num(visible.length) + ' 篇  ·  ' + num(edges.length) + (mode === 'cites' ? ' 条引用' : ' 对相似工作')
    : num(visible.length) + ' 条记录  ·  ' + (stars ? '当前浏览器' : 'Robotics Atlas');
  $('legendLine').textContent = mode === 'cites' ? '所选论文的引用关系' : '虚线表示相似工作';
  $('legendText').textContent = fieldName
    ? '按主要技术分组 · 大小表示图内被引量'
    : '节点大小表示图内被引量';
  document.querySelector('.legrel b').style.borderTopStyle = mode === 'cites' ? 'solid' : 'dashed';
  $('empty').hidden = !!visible.length;
  if (!visible.length) {
    const none = stars && !fav.size;
    $('empty').querySelector('h2').textContent = none ? '还没有收藏' : '当前条件下没有记录';
    $('empty').querySelector('p').textContent = none
      ? '点击论文旁的书签图标，保存感兴趣的工作。'
      : '试试其他主题或收录范围。';
  }
  if (!graph) renderList();
  detail();
  if (fitView || $('focus').checked) fit();
  else requestDraw();
}
function renderList() {
  const items = visible.slice(),
    sort = $('sort').value;
  items.sort((a, b) =>
    sort === 'date'
      ? bydate(a.i, b.i)
      : sort === 'name'
        ? a.name.localeCompare(b.name)
        : b.by.length - a.by.length || bydate(a.i, b.i),
  );
  const key = [screenMode, scope, group, topic, sort, fav.size].join(':');
  if (key === lastList) {
    $('list').querySelector('.selected')?.classList.remove('selected');
    $('list')
      .querySelector('[data-go="' + selected + '"]')
      ?.parentElement.classList.add('selected');
    return;
  }
  lastList = key;
  $('list').innerHTML = items
    .map(
      (p) =>
        `<div class="row ${p.i === selected ? 'selected' : ''}">${entry(p, p.name === p.title ? p.note : p.title)}<div class="listinfo">图内被引 ${p.by.length}<small>${esc(G[p.group])}</small></div>${saveBtn(p)}</div>`,
    )
    .join('');
  $('list').scrollTop = 0;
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
  keyNames.includes(p.name) ? 1000 - keyNames.indexOf(p.name) : p.by.length + 0.14 * p.cites.length;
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
  if (!visible.length) return;
  const compact = width < 480,
    top = $('center').querySelector('.heading').offsetHeight + 18,
    bottom = $('mini').hidden ? 76 : 154;
  const gw = Math.max(90, width - (compact ? 48 : 80)),
    gh = Math.max(110, height - top - bottom);
  ox = width / 2;
  oy = top + gh / 2;
  let x0 = 1,
    x1 = 0,
    y0 = 1,
    y1 = 0;
  for (const p of visible) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  let mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2,
    sw = gw / Math.max(0.08, x1 - x0),
    sh = gh / Math.max(0.08, y1 - y0);
  const few = visible.length < 65,
    focused = $('focus').checked,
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
  const center = G.map(() => [0, 0, 0]);
  if (focused) {
    const ns = visible
      .filter((p) => p.i !== selected)
      .sort((a, b) => a.group - b.group || priority(b) - priority(a));
    ns.forEach((p, j) => {
      const first = ns.length > 17 ? Math.ceil(ns.length * 0.37) : 0;
      let idx = j < first ? j : j - first,
        n = j < first ? first : ns.length - first;
      const angle = (idx * 2 * Math.PI) / n - Math.PI * 0.5 + (j < first ? 0.2 : 0),
        rad = j < first ? 0.48 : 0.9;
      p.fx = Math.cos(angle) * gw * 0.5 * rad;
      p.fy = Math.sin(angle) * gh * 0.5 * rad;
    });
    P[selected].fx = P[selected].fy = 0;
  }
  for (const p of visible) {
    let dx = focused ? p.fx : (p.x - mx) * sw,
      dy = focused ? p.fy : (p.y - my) * sh;
    p.cx = ox + dx * zoom + panX;
    p.cy = oy + dy * zoom + panY;
    p.sz = (p.radius + (few ? 1.45 : 0)) * base * mag + (p.i === selected ? 2.5 : p.i === hover ? 2 : 0);
    if (p.i === selected) p.sz = Math.max(p.sz, 7);
    if (p.cx > -30 && p.cx < width + 30 && p.cy > -30 && p.cy < height + 30) light.add(p.i);
    const c = center[p.group];
    c[0] += p.cx;
    c[1] += p.cy;
    c[2]++;
  }
  if (!focused && !fieldName)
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
    const same = a.group === b.group;
    ctx.lineWidth = strong ? (focused ? 1.45 : 1.05) : similar ? 0.6 : 0.72;
    ctx.strokeStyle = strong ? (a.i === active ? b.c : a.c) : same ? a.c : '#7394be';
    ctx.globalAlpha = strong
      ? hover >= 0 || focused || few
        ? 0.72
        : 0.45
      : focused
        ? 0.13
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
    if (strong && !similar && (focused || zoom > 1.9 || hover !== -1) && Math.hypot(dx, dy) > 39) {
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
      Math.round(((gw * gh) / (focused ? 12300 : 33800)) * Math.pow(zoom, 0.55)),
      compact ? 5 : 8,
      60,
    );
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
      if (
        !forced &&
        placed.some((b) => x < b[2] + 13 && x + w > b[0] - 13 && y < b[3] + 9 && y + h > b[1] - 9)
      )
        continue;
      if (
        !forced &&
        ranked.some(
          (q) =>
            q !== p &&
            q.sz >= 4.5 &&
            q.cx >= x - 4 &&
            q.cx < x + w + 4 &&
            q.cy >= y - 3 &&
            q.cy < y + h + 3,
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
  if ($('labels').checked)
    for (const p of ranked) {
      if (placed.length >= maxLabels) break;
      if (p.i !== selected) label(p, false);
    }
}
new ResizeObserver(requestDraw).observe(canvas);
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
  if (hover !== i) {
    hover = i;
    canvas.style.cursor = i < 0 ? 'grab' : 'pointer';
    requestDraw();
  }
  let tip = $('tip');
  tip.hidden = i < 0;
  if (i < 0) return;
  const p = P[i];
  tip.innerHTML = `<strong style="color:${p.c}">${esc(p.name)}</strong><small>${esc(fieldName ? p.tags.slice(0, 2).join(' · ') : G[p.group])}</small><small>图内被引 ${p.by.length} · 参考文献 ${p.cites.length}</small>`;
  tip.style.left = clamp(x + 15, 8, width - tip.offsetWidth - 8) + 'px';
  tip.style.top = (y + tip.offsetHeight + 23 > height ? y - tip.offsetHeight - 8 : y + 16) + 'px';
});
function endDrag(e) {
  let canClick = drag && !drag.move && e.type === 'pointerup' && ptr.size === 1;
  ptr.delete(e.pointerId);
  drag = null;
  if (!ptr.size) canvas.classList.remove('drag');
  if (canClick) {
    let i = hit(...point(e));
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
    matches
      .map((p, i) => entry(p, p.title === p.name ? p.note : p.title, i === 0 ? 'highlight' : ''))
      .join('') || '<p>没有找到匹配项，可尝试论文简称或编号。</p>';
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
  if (d.go !== undefined) {
    go(+d.go, !!target.closest('#results'));
    return;
  }
  if (d.group !== undefined || d.scope !== undefined || d.topic !== undefined || d.resetTopic) {
    if (d.group !== undefined) {
      group = +d.group;
      topic = '';
    } else if (d.scope !== undefined) {
      scope = d.scope;
      group = -1;
      topic = '';
      selected = scope === 'loco' ? P.findIndex((p) => p.name === 'RMA') : home;
    } else if (d.resetTopic) {
      if (!topic) group = -1;
      topic = '';
    } else if (['RUA', 'Locomotion RL'].includes(d.topic)) {
      scope = d.topic === 'RUA' ? 'rua' : 'loco';
      topic = '';
      group = -1;
    } else topic = topic === d.topic ? '' : d.topic;
    $('focus').checked = false;
    filterPanel(false);
    if (mobile.matches) drawer = false;
    refresh(true);
    remember();
    $('scroller').scrollTop = 0;
    return;
  }
  if (d.star !== undefined) {
    mark(+d.star);
    return;
  }
  if (d.rel) {
    rel = d.rel;
    applyTab();
    return;
  }

  if (target.id === 'closeDetail') hideDetail();
  if (target.id === 'locate') {
    navigate('graph');
    if (mobile.matches) hideDetail();
  }
  if (target.id === 'share') {
    const u = permalink();
    if (u.protocol === 'file:') {
      toast('离线版仅支持本地定位');
      return;
    }
    try {
      await navigator.clipboard.writeText(u.href);
      toast('已复制论文图谱链接');
    } catch {
      window.prompt('复制此链接', u.href);
    }
  }
});
on('searchBtn', startSearch);
on('graphNav', () => navigate('graph'));
on('libNav', () => navigate('list'));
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
  if (screenMode === 'star') navigate('list');
  else reset();
});
on('aboutBtn', () => {
  $('about').showModal();
  filterPanel(false);
});
on('closeAbout', () => $('about').close());
on('one', () => {
  $('focus').checked = !$('focus').checked;
  refresh(true);
});
on('fit', fit);
on('plus', () => scaleBy(1.35));
on('minus', () => scaleBy(1 / 1.35));
$('sort').addEventListener('change', renderList);
$('focus').addEventListener('change', () => refresh(true));
$('labels').addEventListener('change', requestDraw);
for (let key of ['cites', 'near'])
  on(key, () => {
    mode = key;
    autoRel();
    refresh(true);
  });
window.addEventListener('popstate', () => {
  let i = paperFromHash();
  scope = qScope();
  readRoute();
  selected = i < 0 ? home : i;
  screenMode = 'graph';
  $('focus').checked = false;
  autoRel();
  refresh(true);
  if (i >= 0) {
    drawer = true;
    detail();
    requestDraw();
  }
});
mobile.addEventListener('change', (e) => {
  drawer = !e.matches;
  filterPanel(false);
  closeSearch();
  detail();
  fit();
});
autoRel();
refresh(true);
