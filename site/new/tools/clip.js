// Does anything in the room go through anything else? Paste this into the console of ?t=0 (or run it there): it walks through the whole trip and tells you what touches, when, and how deep.
(() => {
  const r = window.room, V = r.camera.position.constructor, solids = {}, seen = {};
  const add = (name, mesh, pane) => { mesh.geometry.computeBoundingBox(); solids[name] = mesh; seen[name] = pane ? () => mesh.visible : () => true; };
  for (const [n, p] of Object.entries(r.panes)) add(n, p.group.children[0], true);
  const biggest = g => { let best = null, size = 0; g.traverse(m => { if (m.isMesh && m.castShadow) { m.geometry.computeBoundingBox(); const s = m.geometry.boundingBox.getSize(new V()), v = s.x * s.y * Math.max(s.z, .01); if (v > size) { size = v; best = m; } } }); return best; };
  add("lid", r.laptop.lid.children[0]); add("base", r.laptop.group.children.find(m => m.isMesh && m.castShadow)); if (r.phone.group.visible) add("phone", r.phone.body.children[0]); add("notebook", biggest(r.papers)); add("cup", biggest(r.cup));
  const box = m => { m.updateWorldMatrix(true, false); const b = m.geometry.boundingBox, h = b.getSize(new V()).multiplyScalar(.5), e = m.matrixWorld.elements; return { c: b.getCenter(new V()).applyMatrix4(m.matrixWorld), h: [h.x, h.y, h.z], a: [0, 4, 8].map(i => new V(e[i], e[i + 1], e[i + 2])) }; };
  // Two boxes are apart if there is a direction from which you can see between them.
  const depth = (A, B) => {
    const d = B.c.clone().sub(A.c), ways = [...A.a, ...B.a]; for (const x of A.a) for (const y of B.a) { const z = new V().crossVectors(x, y); if (z.length() > 1e-3) ways.push(z.normalize()); }
    let least = 9; for (const x of ways) { let far = 0; for (let i = 0; i < 3; i++) far += A.h[i] * Math.abs(A.a[i].dot(x)) + B.h[i] * Math.abs(B.a[i].dot(x)); const over = far - Math.abs(d.dot(x)); if (over <= 0) return 0; least = Math.min(least, over); } return least;
  };
  const names = Object.keys(solids), found = {}; let moments = 0;
  const look = (t, answer) => {
    r.draw(t, .016, r.at(t, answer)); moments++; const all = names.map(k => seen[k]() ? box(solids[k]) : null);
    for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) { if (!all[i] || !all[j] || names[i] + names[j] === "lidbase") continue; const k = depth(all[i], all[j]); if (k > .004) { const f = found[names[i] + " + " + names[j]] ??= { from: +t.toFixed(1), to: 0, deep: 0 }; f.to = +t.toFixed(1); f.deep = Math.max(f.deep, +k.toFixed(3)); } }
  };
  for (let t = 0; t < 24; t += .08) look(t, null); for (let t = 24; t < 29; t += .08) look(t, { yes: true, at: 24 });
  return JSON.stringify({ moments, found });
})()
