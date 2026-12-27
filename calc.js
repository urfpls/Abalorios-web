const num = v => Number(String(v ?? "").replace(/[^\d]/g, "")) || 0;
function parseCSV(t) {
  const rows = [[""]]; let q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i], r = rows[rows.length - 1];
    if (q) { if (c === '"') { if (t[i+1] === '"') { r[r.length-1] += '"'; i++; } else q = false; } else r[r.length-1] += c; }
    else if (c === '"') q = true;
    else if (c === ",") r.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") r[r.length-1] += c;
  }
  const [h, ...d] = rows;
  return d.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || "").trim()])));
}
const precioObjeto = (o, a) => num(o.precio) || num(a[`${o.categoria}_${o.tipo}`.toLowerCase()]);
function duracion(desde, hasta) {
  const a = Date.parse(desde), b = Date.parse(hasta);
  if (isNaN(a) || isNaN(b) || b < a) return null;
  const dias = Math.max(1, Math.round((b - a) / 864e5));
  return { dias, semana: Array.from({ length: dias }, (_, i) => new Date(a + i * 864e5).getUTCDay()) };
}
// Solo cuando el alquiler es exactamente vie+sáb, sáb+dom o vie+sáb+dom
function descFinde(d, a) {
  const k = d.semana.join();
  if (k === "5,6,0") return num(a.desc_finde_3);
  return k === "5,6" || k === "6,0" ? num(a.desc_finde_2) : 0;
}
// items: [{precio, cant, envio}] (envio = zonas incluidas, solo combos)
function calcular(items, d, zona, historia, a) {
  const base = items.reduce((s, i) => s + i.precio * i.cant, 0) * d.dias;
  const alcanza = base >= num(a.minimo_descuento);
  const finde = alcanza ? descFinde(d, a) : 0;
  const story = alcanza && historia ? num(a.desc_historia) : 0;
  const ahorro = Math.round(base * (finde + story) / 100);
  const incluido = items.some(i => i.cant && String(i.envio || "").toLowerCase().split(/[ ,;]+/).includes(zona));
  const envio = zona === "lejos" ? null : zona === "retiro" || incluido || !base ? 0 : num(a["envio_" + zona]);
  return { base, finde, story, ahorro, envio, incluido, alcanza, total: base - ahorro + (envio || 0) };
}
if (typeof module !== "undefined") module.exports = { parseCSV, calcular, duracion, precioObjeto };
