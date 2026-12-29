const fs = require('fs'),
  data = JSON.parse(fs.readFileSync(0, 'utf8')),
  papers = data.papers,
  p = papers;
// Key regions by stable area IDs so reordering the sidebar preserves the map.
const locations = {
  agent: [438, 402, 222],
  simulation: [185, 744, 140],
  policy: [645, 822, 171],
  control: [830, 205, 110],
  data: [108, 395, 104],
  perception: [126, 112, 88],
  evaluation: [852, 518, 210],
  systems: [457, 75, 108],
};
const hubs = data.areas.map((id) => locations[id]);
let seed = 94;
const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
let deg = p.map((x) => x.cites.length);
p.forEach((x) => x.cites.forEach((j) => deg[j]++));
let pos = Array(p.length),
  links = [];
hubs.forEach(([x, y, r], g) => {
  const mem = p
    .map((_, i) => i)
    .filter((i) => p[i].group === g)
    .sort((a, b) => deg[b] - deg[a]);
  mem.forEach((i, j) => {
    let a = j * 2.39996 + random() * 0.45,
      rad = Math.sqrt((j + 0.3) / mem.length) * r,
      dx = rad * Math.cos(a),
      dy = rad * Math.sin(a);
    pos[i] = { x: x + dx, y: y + dy, u: x, v: y, fx: 0, fy: 0, r, g };
    p[i].cites.forEach((k) => links.push([i, k, p[k].group === g ? 0.019 : 0.0018]));
    p[i].near.slice(0, 3).forEach((k) => {
      if (p[k].group === g) links.push([i, k, 0.011]);
    });
  });
});
for (let step = 0; step < 320; step++) {
  for (const [i, j, s] of links) {
    let a = pos[i],
      b = pos[j],
      x = a.x - b.x,
      y = a.y - b.y;
    let t = s * (1 - 23 / Math.hypot(x, y));
    a.fx -= t * x;
    a.fy -= t * y;
    b.fx += t * x;
    b.fy += t * y;
  }
  for (let i = 0; i < p.length; i++) {
    let a = pos[i];
    for (let j = i + 1; j < p.length; j++) {
      let b = pos[j],
        x = a.x - b.x,
        y = a.y - b.y,
        ds = x * x + y * y;
      if (ds > 37000) continue;
      let f = (a.g == b.g ? 12 : 4) / (ds + 0.1);
      if (ds < 500) f += Math.max(0, 15 + Math.min(7, (deg[i] + deg[j]) / 10) - Math.sqrt(ds)) * 0.065;
      a.fx += x * f;
      b.fx -= x * f;
      a.fy += y * f;
      b.fy -= y * f;
    }
  }
  for (let i = 0; i < p.length; i++) {
    let a = pos[i],
      dx = a.u - a.x,
      dy = a.v - a.y,
      rad = Math.hypot(dx, dy) / a.r;
    let f = (data.areas[a.g] === 'agent' ? 0.033 : 0.023) + Math.max(0, rad - 0.83) * 0.16;
    let k = 1.25 * (1 - step / 340);
    a.x += k * Math.max(-4, Math.min(4, a.fx + dx * f));
    a.y += k * Math.max(-4, Math.min(4, a.fy + dy * f));
    a.fx = a.fy = 0;
  }
}
let coords = pos.map((a, i) => [a.x, a.y]);
for (let dim of [0, 1]) {
  let lo = Math.min(...coords.map((x) => x[dim])),
    hi = Math.max(...coords.map((x) => x[dim]));
  coords.forEach((v, i) => {
    let u = (v[dim] - lo) / (hi - lo);
    p[i][dim ? 'y' : 'x'] = Math.round(u * 10000) / 10000;
  });
}
fs.writeFileSync('docs/data.js', 'window.ATLAS=' + JSON.stringify(data).replaceAll('<', '\\u003c') + ';\n');
