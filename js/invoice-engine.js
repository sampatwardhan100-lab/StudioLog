/* StudioLog invoice engine — fonts, layout, PDF writer, SVG preview.
   Pure module (no DOM needed except for SVG string output). One layout → both PDF and preview,
   so what you see is exactly what you get. Units: PDF points (1/72 in), origin top-left. */

/* ============================== fonts ============================== */
export const FONT_FILES = {
  serif: { label: 'Serif (Cambria-compatible)', css: 'SLSerif', file: 'SLSerif' },
  sans: { label: 'Sans (Arial-compatible)', css: 'SLSans', file: 'SLSans' },
  calibri: { label: 'Modern sans (Calibri-compatible)', css: 'SLCal', file: 'SLCal' }
};
const STYLE_SUFFIX = (b, i) => (b && i ? 'BoldItalic' : b ? 'Bold' : i ? 'Italic' : 'Regular');
export const fontKey = (family, b, i) => `${family}-${STYLE_SUFFIX(!!b, !!i)}`;

function parseTTF(buf) {
  const dv = new DataView(buf); const n = dv.getUint16(4); const tables = {};
  for (let i = 0; i < n; i++) {
    const o = 12 + i * 16; const tag = String.fromCharCode(dv.getUint8(o), dv.getUint8(o + 1), dv.getUint8(o + 2), dv.getUint8(o + 3));
    tables[tag] = { off: dv.getUint32(o + 8), len: dv.getUint32(o + 12) };
  }
  const head = tables.head.off, hhea = tables.hhea.off;
  const upm = dv.getUint16(head + 18);
  const bbox = [dv.getInt16(head + 36), dv.getInt16(head + 38), dv.getInt16(head + 40), dv.getInt16(head + 42)];
  const asc = dv.getInt16(hhea + 4), desc = dv.getInt16(hhea + 6);
  const numHM = dv.getUint16(hhea + 34);
  const numGlyphs = dv.getUint16(tables.maxp.off + 4);
  const adv = new Uint16Array(numGlyphs);
  for (let g = 0; g < numGlyphs; g++) adv[g] = dv.getUint16(tables.hmtx.off + 4 * Math.min(g, numHM - 1));
  // cmap: prefer (3,10) format 12, else (3,1)/(0,x) format 4
  const cm = tables.cmap.off; const nSub = dv.getUint16(cm + 2); let best = null;
  for (let i = 0; i < nSub; i++) {
    const pid = dv.getUint16(cm + 4 + i * 8), eid = dv.getUint16(cm + 6 + i * 8), off = dv.getUint32(cm + 8 + i * 8);
    const fmt = dv.getUint16(cm + off);
    const score = fmt === 12 ? 3 : fmt === 4 && (pid === 3 || pid === 0) ? 2 : 0;
    if (score && (!best || score > best.score)) best = { off: cm + off, fmt, score };
  }
  const cmap = new Map();
  if (best?.fmt === 4) {
    const o = best.off; const segX2 = dv.getUint16(o + 6); const segs = segX2 / 2;
    const ends = o + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ranges = deltas + segX2;
    for (let s = 0; s < segs; s++) {
      const end = dv.getUint16(ends + s * 2), start = dv.getUint16(starts + s * 2), delta = dv.getInt16(deltas + s * 2), ro = dv.getUint16(ranges + s * 2);
      for (let c = start; c <= end && c !== 0xFFFF; c++) {
        let g;
        if (ro === 0) g = (c + delta) & 0xFFFF;
        else { const gi = ranges + s * 2 + ro + (c - start) * 2; g = dv.getUint16(gi); if (g) g = (g + delta) & 0xFFFF; }
        if (g) cmap.set(c, g);
      }
    }
  } else if (best?.fmt === 12) {
    const o = best.off; const ng = dv.getUint32(o + 12);
    for (let k = 0; k < ng; k++) { const s = dv.getUint32(o + 16 + k * 12), e = dv.getUint32(o + 20 + k * 12), g0 = dv.getUint32(o + 24 + k * 12); for (let c = s; c <= e; c++) cmap.set(c, g0 + (c - s)); }
  }
  let capH = asc * 0.7, italicAngle = 0, weight = 400;
  if (tables['OS/2']) { const o = tables['OS/2'].off; weight = dv.getUint16(o + 4); if (dv.getUint16(o) >= 2 && tables['OS/2'].len >= 90) capH = dv.getInt16(o + 88) || capH; }
  if (tables.post) italicAngle = dv.getInt32(tables.post.off + 4) / 65536;
  return { upm, asc, desc, bbox, adv, cmap, numGlyphs, capH, italicAngle, weight };
}

export async function loadFonts(fetchBytes) {
  const fonts = {};
  await Promise.all(Object.entries(FONT_FILES).flatMap(([fam, f]) => ['Regular', 'Bold', 'Italic', 'BoldItalic'].map(async (st) => {
    const bytes = await fetchBytes(`${f.file}-${st}.ttf`);
    const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    fonts[`${fam}-${st}`] = { key: `${fam}-${st}`, family: fam, css: f.css, bold: st.includes('Bold'), italic: st.includes('Italic'), bytes: new Uint8Array(buf), ...parseTTF(buf) };
  })));
  return fonts;
}

/* ============================== text measuring ============================== */
const glyphOf = (font, ch) => font.cmap.get(ch.codePointAt(0)) || font.cmap.get(0x3F) || 0;
export function textWidth(font, str, size) {
  let w = 0; for (const ch of String(str ?? '')) w += font.adv[glyphOf(font, ch)];
  return (w / font.upm) * size;
}
export function wrapText(font, str, size, maxW) {
  const out = [];
  for (const para of String(str ?? '').split(/\r?\n|\u2028|\u2029/)) {
    const words = para.split(/(\s+)/); let line = '';
    for (const w of words) {
      const test = line + w;
      if (line && textWidth(font, test.trimEnd(), size) > maxW && w.trim()) { out.push(line.trimEnd()); line = w.trimStart(); }
      else line = test;
    }
    out.push(line.trimEnd());
  }
  return out;
}

/* ============================== templates ============================== */
const deep = (o) => JSON.parse(JSON.stringify(o));
export const PAGE_SIZES = { letter: [612, 792], a4: [595.28, 841.89], legal: [612, 1008] };

/* Classic — geometry measured from a Google-Sheets invoice (US Letter). */
export const CLASSIC_TEMPLATE = {
  name: 'Classic SP', page: { size: 'letter', ml: 50.1, mr: 50.1, mt: 0, mb: 30, autoFit: true },
  text: { family: 'sans', size: 8.22, color: '#000000', lineH: 9.5, indent: 2.5 },
  format: { date: 'ordinal', currency: '₹ ', decimals: 2, numberStyle: 'spaced' },
  blocks: [
    { id: 'brand', on: true, gap: 55.46, nameGap: 4.6, dx: 0, dy: 0, align: 'center', nameFamily: 'serif', nameSize: 24.67, nameColor: '#000000', infoFamily: 'serif', infoSize: 7.4, infoLineH: 13.3, showAddress: true, showContact: true, emailColor: '#1155cc', logo: 'none', logoW: 70, band: '', bandPad: 18, infoColor: '' },
    { id: 'rule1', on: true, gap: 14.55, dx: 0, dy: 0, color: '#9fc5e8', width: 1.27, inset: 0 },
    { id: 'title', on: 'auto', gap: 10, dx: 0, dy: 0, align: 'center', family: 'sans', size: 9.5, bold: true, color: '' },
    { id: 'meta', on: true, gap: 14.89, dx: 0, dy: 0, showDue: 'auto', dueLabel: 'Due Date:' },
    { id: 'billTo', on: true, gap: 16.72, dx: 0, dy: 0, showAddressLabel: true, showGstin: true, showPan: true, showState: 'auto', gapBeforeTax: 34.3, minAddrLines: 2 },
    { id: 'rule2', on: true, gap: 15.46, dx: 0, dy: 0, color: '#000000', width: 0.63, inset: 0 },
    { id: 'items', on: true, gap: 25.85, dx: 0, dy: 0, family: 'serif', size: 9.87, headH: 30.4, rowH: 29.7, totalH: 31.7, border: 0.63, borderColor: '#000000', headFill: '', headColor: '', headBold: true, descItalic: true, padX: 2.3, grid: 'full', zebra: '',
      cols: [
        { key: 'sr', on: true, w: 63.9, label: 'Sr. No.', align: 'center' },
        { key: 'desc', on: true, w: 255.6, label: 'Job Description', align: 'left' },
        { key: 'sac', on: false, w: 52, label: 'SAC', align: 'center' },
        { key: 'qty', on: true, w: 63.9, label: 'Duration', align: 'center' },
        { key: 'rate', on: false, w: 64, label: 'Rate', align: 'center' },
        { key: 'amount', on: true, w: 127.8, label: 'Amount INR', align: 'center' }
      ], totalLabel: 'TOTAL', showTotalQty: false, showTaxRows: true },
    { id: 'words', on: true, gap: 15.06, dx: 0, dy: 0, text: '₹ {words} Only', bold: true },
    { id: 'tds', on: 'auto', gap: 4, dx: 0, dy: 0, text: 'TDS @ {rate}% on fees: {tds}  ·  Net payable: {net}' },
    { id: 'project', on: true, gap: 30.71, dx: 0, dy: 0, title: 'Project Details:', labelW: 63.9, showName: true, showFrom: true, showTo: true },
    { id: 'signature', on: true, gap: 4.02, dx: 0, dy: 0, text: '{owner}', position: 'amountCol', bold: true },
    { id: 'bank', on: true, gap: 16.98, dx: 0, dy: 0, family: 'serif', titleSize: 9.87, titleBold: true, lineSize: 8.22, lineH: 13.3, firstGap: 3.6 },
    { id: 'notes', on: 'auto', gap: 12, dx: 0, dy: 0, title: 'Notes / Terms:', size: 7.7 },
    { id: 'rule3', on: true, gap: 28.18, dx: 0, dy: 0, color: '#000000', width: 0.63, inset: 0 },
    { id: 'footer', on: true, gap: 13.87, dx: 0, dy: 0, family: 'serif', size: 9.87, italic: true, align: 'center', text: 'In case of online transactions, please drop a mail to the given id after transfer.' }
  ],
  labels: { invoiceNo: 'Invoice No:', quoteNo: 'Quotation No:', creditNo: 'Credit Note No:', date: 'Date:', to: 'To,', address: 'Address', gst: 'GST No:', pan: 'PAN No:', state: 'State / Place of supply:', name: 'Name:', from: 'Date (from):', toDate: 'Date (To):', taxInvoice: 'TAX INVOICE', invoice: 'INVOICE', quote: 'QUOTATION', credit: 'CREDIT NOTE' }
};
export const MODERN_TEMPLATE = (() => {
  const t = deep(CLASSIC_TEMPLATE); t.name = 'Modern'; t.page = { size: 'a4', ml: 42, mr: 42, mt: 0, mb: 30 };
  t.text = { family: 'calibri', size: 9.5, color: '#16181d', lineH: 12.5, indent: 0 };
  const b = (id) => t.blocks.find((x) => x.id === id);
  Object.assign(b('brand'), { gap: 44, align: 'left', nameFamily: 'calibri', nameSize: 24, infoFamily: 'calibri', infoSize: 8.5, infoLineH: 12 });
  Object.assign(b('rule1'), { color: '#fbbf24', width: 2, gap: 14 });
  Object.assign(b('title'), { on: true, align: 'left', family: 'calibri', size: 11, gap: 14 });
  Object.assign(b('items'), { family: 'calibri', size: 9.5, headH: 24, rowH: 22, totalH: 26, headFill: '#f3f4f6', descItalic: false, border: 0.6, borderColor: '#d1d5db' });
  b('items').cols.find((c) => c.key === 'rate').on = true; b('items').cols.find((c) => c.key === 'sac').on = true;
  const W = 595.28 - 84; const cols = b('items').cols; cols.find((c) => c.key === 'sr').w = 34; cols.find((c) => c.key === 'sac').w = 52; cols.find((c) => c.key === 'qty').w = 52; cols.find((c) => c.key === 'rate').w = 70; cols.find((c) => c.key === 'amount').w = 92; cols.find((c) => c.key === 'desc').w = W - 34 - 52 - 52 - 70 - 92;
  Object.assign(b('bank'), { family: 'calibri', titleSize: 10, lineSize: 8.5, lineH: 12 });
  Object.assign(b('footer'), { family: 'calibri', size: 8.5, italic: false });
  return t;
})();
const variant = (base, name, fn) => { const t = deep(base); t.name = name; const b = (id) => t.blocks.find((x) => x.id === id); fn(t, b); return t; };
const fitCols = (t, b, widths) => { const W = (PAGE_SIZES[t.page.size] || PAGE_SIZES.a4)[0] - t.page.ml - t.page.mr; const cols = b('items').cols; Object.entries(widths).forEach(([k, w]) => { const c = cols.find((x) => x.key === k); c.on = w > 0; if (w > 0) c.w = w; }); const used = cols.filter((c) => c.on && c.key !== 'desc').reduce((a, c) => a + +c.w, 0); cols.find((c) => c.key === 'desc').w = W - used; };
/* Minimal — lots of white space, no table lines except under the header and around the total */
export const MINIMAL_TEMPLATE = variant(MODERN_TEMPLATE, 'Minimal', (t, b) => {
  t.text = { family: 'sans', size: 9, color: '#1f2328', lineH: 12.5, indent: 0 };
  Object.assign(b('brand'), { gap: 48, align: 'left', nameFamily: 'sans', nameSize: 20, infoFamily: 'sans', infoSize: 8, infoLineH: 11.5, emailColor: '#1f2328', infoColor: '#57606a' });
  Object.assign(b('rule1'), { on: false });
  Object.assign(b('title'), { on: true, align: 'right', family: 'sans', size: 18, bold: false, gap: -22, color: '#8c959f' });
  Object.assign(b('rule2'), { color: '#d0d7de', width: 0.5 });
  Object.assign(b('items'), { family: 'sans', size: 9, headH: 22, rowH: 24, totalH: 26, headFill: '', headColor: '#57606a', border: 0.6, borderColor: '#1f2328', grid: 'none', descItalic: false });
  fitCols(t, b, { sr: 0, sac: 0, qty: 60, rate: 72, amount: 96 });
  Object.assign(b('bank'), { family: 'sans', titleSize: 9, lineSize: 8, lineH: 11.5 });
  Object.assign(b('rule3'), { color: '#d0d7de', width: 0.5 });
  Object.assign(b('footer'), { family: 'sans', size: 8, italic: false, align: 'left' });
});
/* Bold — dark header band with your name in white, coloured table header */
export const BOLD_TEMPLATE = variant(MODERN_TEMPLATE, 'Bold', (t, b) => {
  t.text = { family: 'sans', size: 9.2, color: '#111827', lineH: 12.5, indent: 0 };
  Object.assign(b('brand'), { gap: 30, band: '#14284b', bandPad: 22, align: 'left', nameFamily: 'sans', nameSize: 24, nameColor: '#ffffff', infoFamily: 'sans', infoSize: 8.5, infoLineH: 12, infoColor: '#dbe4f3', emailColor: '#ffd27a' });
  Object.assign(b('rule1'), { on: false });
  Object.assign(b('title'), { on: true, align: 'left', family: 'sans', size: 14, gap: 22, color: '#14284b' });
  Object.assign(b('items'), { family: 'sans', size: 9.2, headH: 24, rowH: 23, totalH: 26, headFill: '#14284b', headColor: '#ffffff', border: 0.5, borderColor: '#cbd2dd', grid: 'rows', zebra: '#f4f6fa', descItalic: false });
  Object.assign(b('rule2'), { on: false }); Object.assign(b('rule3'), { color: '#c49a4a', width: 1.5 });
  Object.assign(b('bank'), { family: 'sans' }); Object.assign(b('footer'), { family: 'sans', size: 8.5, italic: false });
});
/* Elegant — serif, centred, thin gold rules */
export const ELEGANT_TEMPLATE = variant(CLASSIC_TEMPLATE, 'Elegant', (t, b) => {
  t.page = { ...t.page, size: 'a4', ml: 56, mr: 56 };
  t.text = { family: 'serif', size: 9, color: '#2b2b2b', lineH: 12.5, indent: 0 };
  Object.assign(b('brand'), { gap: 50, nameFamily: 'serif', nameSize: 26, nameColor: '#2b2b2b', infoFamily: 'serif', infoSize: 8, infoLineH: 12, emailColor: '#8a6d3b' });
  Object.assign(b('rule1'), { color: '#c49a4a', width: 0.8, inset: 120 });
  Object.assign(b('title'), { on: true, family: 'serif', size: 11, color: '#8a6d3b' });
  Object.assign(b('rule2'), { color: '#c49a4a', width: 0.5 });
  Object.assign(b('items'), { family: 'serif', size: 9.5, headH: 24, rowH: 24, totalH: 26, border: 0.5, borderColor: '#c49a4a', grid: 'rows', headColor: '#8a6d3b', descItalic: true });
  fitCols(t, b, { sr: 36, sac: 0, qty: 60, rate: 0, amount: 100 });
  Object.assign(b('rule3'), { color: '#c49a4a', width: 0.5, inset: 120 });
});
/* Compact — fits long invoices on one page */
export const COMPACT_TEMPLATE = variant(MODERN_TEMPLATE, 'Compact', (t, b) => {
  t.page = { ...t.page, ml: 32, mr: 32 }; t.text = { family: 'sans', size: 8, color: '#111111', lineH: 10.5, indent: 0 };
  Object.assign(b('brand'), { gap: 28, nameFamily: 'sans', nameSize: 17, infoFamily: 'sans', infoSize: 7.5, infoLineH: 10 });
  Object.assign(b('rule1'), { color: '#111111', width: 1, gap: 8 });
  Object.assign(b('title'), { family: 'sans', size: 10, gap: 8 });
  ['meta', 'billTo', 'rule2', 'words', 'project', 'bank', 'notes', 'rule3', 'footer'].forEach((id) => { const x = b(id); x.gap = Math.round((+x.gap || 0) * 0.55); });
  Object.assign(b('billTo'), { gapBeforeTax: 18, minAddrLines: 0 });
  Object.assign(b('items'), { family: 'sans', size: 8, headH: 18, rowH: 16, totalH: 19, headFill: '#eeeeee', border: 0.5, borderColor: '#999999', descItalic: false, grid: 'full' });
  fitCols(t, b, { sr: 26, sac: 46, qty: 46, rate: 60, amount: 80 });
  Object.assign(b('bank'), { family: 'sans', titleSize: 8.5, lineSize: 7.5, lineH: 10 }); Object.assign(b('footer'), { family: 'sans', size: 7.5, italic: false });
});
/* GST Tax Invoice — formal, every tax column, state shown */
export const GST_TEMPLATE = variant(MODERN_TEMPLATE, 'GST Tax Invoice', (t, b) => {
  t.text = { family: 'sans', size: 8.8, color: '#000000', lineH: 12, indent: 2 };
  Object.assign(b('brand'), { align: 'center', nameFamily: 'sans', nameSize: 20, infoFamily: 'sans', infoSize: 8, infoLineH: 11.5 });
  Object.assign(b('rule1'), { color: '#000000', width: 1 });
  Object.assign(b('title'), { on: true, align: 'center', family: 'sans', size: 12, bold: true });
  Object.assign(b('billTo'), { showState: true, showGstin: true, showPan: true });
  Object.assign(b('items'), { family: 'sans', size: 8.8, headH: 26, rowH: 22, totalH: 24, headFill: '#e5e7eb', border: 0.7, borderColor: '#000000', grid: 'full', descItalic: false, showTotalQty: true });
  fitCols(t, b, { sr: 30, sac: 54, qty: 52, rate: 64, amount: 90 });
  b('items').cols.find((c) => c.key === 'amount').label = 'Taxable value';
  Object.assign(b('signature'), { text: 'For {business} · Authorised signatory', position: 'right' });
});
CLASSIC_TEMPLATE.desc = 'Bordered table, serif headings — your original layout';
MODERN_TEMPLATE.desc = 'Clean sans, A4, rate & SAC columns';
MINIMAL_TEMPLATE.desc = 'Lots of white space, light lines';
BOLD_TEMPLATE.desc = 'Navy header band, striped rows';
ELEGANT_TEMPLATE.desc = 'Serif, centred, thin gold rules';
COMPACT_TEMPLATE.desc = 'Small and tight — long invoices on one page';
GST_TEMPLATE.desc = 'Formal tax invoice: SAC, rate, state, signatory';
export const PRESETS = { classic: CLASSIC_TEMPLATE, modern: MODERN_TEMPLATE, minimal: MINIMAL_TEMPLATE, bold: BOLD_TEMPLATE, elegant: ELEGANT_TEMPLATE, compact: COMPACT_TEMPLATE, gst: GST_TEMPLATE };
export function normalizeTemplate(t) {
  const base = deep(PRESETS[t?.preset] || CLASSIC_TEMPLATE);
  if (!t) return { ...base, preset: 'classic' };
  const out = { ...base, ...t, page: { ...base.page, ...(t.page || {}) }, text: { ...base.text, ...(t.text || {}) }, format: { ...base.format, ...(t.format || {}) }, labels: { ...base.labels, ...(t.labels || {}) } };
  const byId = Object.fromEntries((t.blocks || []).map((x) => [x.id, x]));
  const order = (t.blocks || []).map((x) => x.id).filter((id) => base.blocks.some((b) => b.id === id));
  base.blocks.forEach((b) => { if (!order.includes(b.id)) order.push(b.id); });
  out.blocks = order.map((id) => {
    const b = base.blocks.find((x) => x.id === id); const u = byId[id] || {};
    const merged = { ...b, ...u };
    if (b.cols) merged.cols = b.cols.map((c) => ({ ...c, ...((u.cols || []).find((x) => x.key === c.key) || {}) }));
    return merged;
  });
  return out;
}

/* ============================== layout ============================== */
/* doc: normalized document (see app). biz: business profile. h: helpers {money, date, words, qty} */
export function layoutInvoice(doc, tpl, biz, fonts, h) {
  tpl = normalizeTemplate(tpl);
  const [PW, PH] = PAGE_SIZES[tpl.page.size] || PAGE_SIZES.letter;
  const ops = []; const boxes = [];
  const ML = +tpl.page.ml, MR = +tpl.page.mr; const CW = PW - ML - MR;
  const T = tpl.text; const ind = +T.indent || 0;
  const F = (fam, b, i) => fonts[fontKey(fam || T.family, b, i)] || fonts[fontKey('sans', b, i)];
  const asc = (f) => f.asc / f.upm, dsc = (f) => -f.desc / f.upm;
  // place text so that its glyph box top ≈ y (matches pdftotext yMin convention: baseline − ascent·size)
  const put = (str, x, yTop, o = {}) => {
    const f = F(o.family, o.bold, o.italic); const size = +o.size || +T.size;
    const s = String(str ?? '').replace(/[\u2028\u2029\r\n\t]/g, ' '); if (!s) return 0;
    const w = textWidth(f, s, size);
    let X = x; if (o.align === 'center') X = x + (o.w - w) / 2; else if (o.align === 'right') X = x + o.w - w;
    ops.push({ t: 'text', x: X, y: yTop + asc(f) * size, size, font: f.key, css: f.css, bold: f.bold, italic: f.italic, color: o.color || T.color, str: s });
    if (o.underline) ops.push({ t: 'line', x1: X, y1: yTop + asc(f) * size + size * 0.055, x2: X + w, y2: yTop + asc(f) * size + size * 0.055, w: Math.max(0.35, size * 0.057), color: o.color || T.color });
    return w;
  };
  const lineOf = (o) => (+o.lineH || +T.lineH);
  const label = (k) => tpl.labels[k] ?? '';
  const titleText = doc.docType === 'quote' ? label('quote') : doc.docType === 'credit' ? label('credit') : (doc.taxMode === 'gst' ? label('taxInvoice') : label('invoice'));
  const noLabel = doc.docType === 'quote' ? label('quoteNo') : doc.docType === 'credit' ? label('creditNo') : label('invoiceNo');

  // letterhead: a full-page picture behind everything; content starts below its header space
  const LH = biz.letterhead?.data && tpl.letterhead?.on !== false ? biz.letterhead : null;
  const lhTop = LH ? +tpl.letterhead?.top || 0 : 0, lhBottom = LH ? +tpl.letterhead?.bottom || 0 : 0;
  if (LH) ops.push({ t: 'image', x: 0, y: 0, w: PW, h: PH, data: LH.data, iw: LH.w, ih: LH.h, bg: true, allPages: tpl.letterhead?.allPages !== false });
  let y = (+tpl.page.mt || 0) + lhTop;
  const items = tpl.blocks.find((b) => b.id === 'items');
  const colsOn = items.cols.filter((c) => c.on);
  const scaleCols = CW / colsOn.reduce((a, c) => a + +c.w, 0);
  const colX = []; { let x = ML; colsOn.forEach((c) => { colX.push({ ...c, x, w: c.w * scaleCols }); x += c.w * scaleCols; }); }
  const amountCol = colX.find((c) => c.key === 'amount') || colX[colX.length - 1];

  const isOn = (b) => b.on === true || (b.on === 'auto' && autoOn(b.id));
  const autoOn = (id) => id === 'title' ? doc.taxMode === 'gst' || doc.docType !== 'invoice' : id === 'tds' ? !!doc.tdsOn && doc.docType === 'invoice' : id === 'notes' ? !!(doc.notes || doc.terms) : true;

  for (const b of tpl.blocks) {
    if (!isOn(b)) continue;
    y += +b.gap || 0;
    const X0 = ML + (+b.dx || 0), Y0 = y + (+b.dy || 0); const tx = X0 + ind; const tw = CW - ind * 2;
    let hgt = 0;
    switch (b.id) {
      case 'brand': {
        let yy = Y0; let logoH = 0; const bandAt = ops.length;
        let AX = X0, AW = CW;   // the text area: beside a left/right logo, never under it
        if (b.logo !== 'none' && biz.logo?.data) {
          const lw = +b.logoW || 70; const lh = lw * (biz.logo.h / biz.logo.w);
          const lx = b.logo === 'right' ? X0 + CW - lw : b.logo === 'center' ? X0 + (CW - lw) / 2 : X0;
          ops.push({ t: 'image', x: lx, y: yy, w: lw, h: lh, data: biz.logo.data, iw: biz.logo.w, ih: biz.logo.h });
          if (b.logo === 'center') yy += lh + 6; else logoH = lh;
          if (b.logo === 'left') { AX = X0 + lw + 12; AW = CW - lw - 12; } else if (b.logo === 'right') AW = CW - lw - 12;
        }
        const nf = F(b.nameFamily, true, false); let ns = +b.nameSize; const nm = biz.owner || biz.name || '';
        while (textWidth(nf, nm, ns) > AW && ns > +b.nameSize * 0.72) ns -= 0.25;   // a long name shrinks a little first…
        const nLines = textWidth(nf, nm, ns) > AW ? wrapText(nf, nm, ns, AW) : [nm];   // …then wraps
        nLines.forEach((t, i) => { put(t, AX, yy, { family: b.nameFamily, bold: true, size: ns, align: b.align, w: AW, color: b.nameColor }); if (i < nLines.length - 1) yy += (asc(nf) + dsc(nf)) * ns * 1.05; });
        yy += (asc(nf) + dsc(nf)) * ns + (+b.nameGap || 0);
        const info = [];
        if (b.showAddress && biz.address) info.push({ s: biz.address.replace(/\n/g, ', ') });
        if (b.showContact) {
          const parts = []; if (biz.email) parts.push({ pre: 'Email: ', s: biz.email, link: true }); if (biz.phone) parts.push({ pre: (biz.email ? '   ·   ' : '') + 'Ph: ', s: biz.phone });
          if (biz.gstin) parts.push({ pre: '   ·   GSTIN: ', s: biz.gstin });
          if (parts.length) info.push({ parts });
        }
        const inf = F(b.infoFamily, false, false); const is = +b.infoSize;
        // long lines wrap inside the text area; a long contact line splits into one item per line
        const rows = [];
        info.forEach((ln) => {
          if (ln.s && !ln.parts) { (textWidth(inf, ln.s, is) > AW ? wrapText(inf, ln.s, is, AW) : [ln.s]).forEach((t) => rows.push({ s: t })); return; }
          const full = ln.parts.map((p) => p.pre + p.s).join('');
          if (textWidth(inf, full, is) <= AW) rows.push({ parts: ln.parts });
          else ln.parts.forEach((p) => rows.push({ parts: [{ ...p, pre: p.pre.replace(/^\s*·\s*/, '') }] }));
        });
        info.length = 0; rows.forEach((r) => info.push(r));
        info.forEach((ln, i) => {
          if (ln.s && !ln.parts) put(ln.s, AX, yy, { family: b.infoFamily, size: is, align: b.align, w: AW, color: b.infoColor || undefined });
          else {
            const full = ln.parts.map((p) => p.pre + p.s).join(''); const fw = textWidth(inf, full, is);
            let x = b.align === 'center' ? AX + (AW - fw) / 2 : b.align === 'right' ? AX + AW - fw : AX;
            ln.parts.forEach((p) => { x += put(p.pre, x, yy, { family: b.infoFamily, size: is, color: b.infoColor || undefined }); x += put(p.s, x, yy, { family: b.infoFamily, size: is, color: p.link ? b.emailColor : (b.infoColor || undefined), underline: p.link }); });
          }
          yy += +b.infoLineH;
        });
        hgt = Math.max(yy - Y0 - (info.length ? +b.infoLineH - (asc(inf) + dsc(inf)) * is : 0), logoH);
        if (b.band) { const pad = +b.bandPad || 0; hgt += pad; ops.splice(bandAt, 0, { t: 'rect', x: 0, y: 0, w: PW, h: Y0 + hgt, fill: b.band }); }
        break;
      }
      case 'rule1': case 'rule2': case 'rule3': {
        const ins = +b.inset || 0; const full = CW - 2 * ins; const len = Math.max(4, full * Math.min(100, Math.max(5, +(b.length ?? 100))) / 100);
        const x1 = b.lineAlign === 'left' ? X0 + ins : b.lineAlign === 'right' ? X0 + CW - ins - len : X0 + ins + (full - len) / 2;
        ops.push({ t: 'line', x1, y1: Y0, x2: x1 + len, y2: Y0, w: +b.width, color: b.color, dash: b.style === 'dashed' ? [4, 3] : b.style === 'dotted' ? [0.8, 2.2] : null });
        if (b.style === 'double') ops.push({ t: 'line', x1, y1: Y0 + +b.width + 1.6, x2: x1 + len, y2: Y0 + +b.width + 1.6, w: +b.width, color: b.color });
        hgt = +b.width * (b.style === 'double' ? 2 : 1) + (b.style === 'double' ? 1.6 : 0); break;
      }
      case 'title': {
        const f = F(b.family, b.bold, false); put(titleText, X0, Y0, { family: b.family, bold: b.bold, size: b.size, align: b.align, w: CW, color: b.color || undefined }); hgt = (asc(f) + dsc(f)) * b.size; break;
      }
      case 'meta': {
        const fB = F(T.family, true, false); let w = put(noLabel + ' ', tx, Y0, { bold: true }); put(h.number(doc.number), tx + w, Y0, {});
        const dateStr = h.date(doc.date, 'invoice');
        const right = (lbl, val, yy) => { const f = F(T.family, false, false); const vw = textWidth(f, val, T.size); const lw = textWidth(fB, lbl + ' ', T.size); put(lbl + ' ', X0 + CW - ind - vw - lw, yy, { bold: true }); put(val, X0 + CW - ind - vw, yy, {}); };
        right(label('date'), dateStr, Y0); let yy = Y0 + lineOf(b);
        const showDue = b.showDue === true || (b.showDue === 'auto' && doc.dueDate && doc.docType === 'invoice');
        if (showDue && doc.dueDate) { right(b.dueLabel || 'Due Date:', h.date(doc.dueDate), yy); yy += lineOf(b); }
        if (doc.docType === 'credit' && doc.refNumber) { put(`Against invoice: ${h.number(doc.refNumber)}`, tx, yy, {}); yy += lineOf(b); }
        if (h.stamp) { const st = h.stamp(doc); if (st) { const f = F(T.family, true, false); const sz = 6.5; const sw = textWidth(f, st.text, sz) + 10; const sx = X0 + CW - ind - sw, sy = yy + 2; ops.push({ t: 'rect', x: sx, y: sy, w: sw, h: 11, stroke: st.color, lw: 1.1, r: 2 }); put(st.text, sx + 5, sy + 2.6, { bold: true, size: sz, color: st.color }); yy += 14; } }
        hgt = yy - Y0 - lineOf(b) + (asc(fB) + dsc(fB)) * T.size; break;
      }
      case 'billTo': {
        const c = doc.client || {}; let yy = Y0; const L = lineOf(b);
        put(label('to'), tx, yy, {}); yy += L + 3.8;
        { const fN = F(T.family, true, false); const nmL = textWidth(fN, c.name || '', T.size) > tw * 0.7 ? wrapText(fN, c.name || '', T.size, tw * 0.7) : [c.name || ''];
          nmL.forEach((t, i) => { put(t, tx, yy, { bold: true }); yy += i < nmL.length - 1 ? L : L + 3.6; }); }
        const addr = String(c.address || '').split(/\r?\n|\u2028|\u2029/).map((s) => s.trim()).filter(Boolean);
        if (addr.length && b.showAddressLabel) { put(label('address'), tx, yy, { bold: true }); yy += L; }
        const fR = F(T.family, false, false);
        addr.forEach((ln) => wrapText(fR, ln, T.size, tw * 0.6).forEach((wl) => { put(wl, tx, yy, {}); yy += L; }));
        yy += Math.max(0, (+b.minAddrLines || 0) - addr.length) * L;
        yy += (+b.gapBeforeTax || 0) - L;
        const kv = (lbl, val) => { const w = put(lbl + ' ', tx, yy, { bold: true }); put(val || '', tx + w, yy, {}); yy += L + 3.8; };
        if (b.showGstin) kv(label('gst'), c.gstin);
        if (b.showPan) kv(label('pan'), c.pan);
        const showState = b.showState === true || (b.showState === 'auto' && doc.taxMode === 'gst');
        if (showState) kv(label('state'), h.stateName ? h.stateName(doc.placeOfSupply || c.state) : (doc.placeOfSupply || ''));
        hgt = yy - Y0 - (L + 3.8) + (asc(fR) + dsc(fR)) * T.size; break;
      }
      case 'items': {
        const f = (bd, it) => F(b.family, bd, it); const S = +b.size; const top = Y0; let yy = top;
        const lw = +b.border; const bc = b.borderColor;
        const rows = h.tableRows(doc); // [{sr, desc, sac, qty, rate, amount, kind}]
        const drawRow = (cells, rh, o = {}) => {
          if (o.fill) ops.push({ t: 'rect', x: X0, y: yy, w: CW, h: rh, fill: o.fill });
          // wrap description if needed
          colX.forEach((c) => {
            const val = cells[c.key] ?? ''; if (val === '') return;
            const bold = o.bold || (o.boldKeys || []).includes(c.key); const ital = c.key === 'desc' && o.italicDesc;
            const ff = f(bold, ital); const maxW = c.w - b.padX * 2;
            const linesTxt = c.key === 'desc' ? wrapText(ff, val, S, maxW) : [String(val)];
            const blockH = (linesTxt.length - 1) * S * 1.15 + (asc(ff) + dsc(ff)) * S;
            let ty = yy + (rh - blockH) / 2;
            linesTxt.forEach((ln) => { put(ln, X0 - ML + c.x + b.padX, ty, { family: b.family, bold, italic: ital, size: S, align: o.alignAll || c.align, w: maxW, color: o.color }); ty += S * 1.15; });
          });
        };
        const rowHeight = (cells, base, o = {}) => { const dc = colX.find((c) => c.key === 'desc'); if (!dc || !cells.desc) return base; const n = wrapText(f(false, o.italicDesc), cells.desc, S, dc.w - b.padX * 2).length; return Math.max(base, (n - 1) * S * 1.15 + S * 1.6 + 8); };
        const hdr = {}; colX.forEach((c) => { hdr[c.key] = c.label; });
        const lines = [];
        const hh = +b.headH; drawRow(hdr, hh, { bold: b.headBold, fill: b.headFill, alignAll: 'center', color: b.headColor || undefined }); lines.push(yy); yy += hh;
        rows.forEach((r, ri) => { const rh = rowHeight(r, +b.rowH, { italicDesc: b.descItalic }); drawRow(r, rh, { italicDesc: b.descItalic && r.kind !== 'tax', fill: b.zebra && ri % 2 === 1 ? b.zebra : '' }); lines.push(yy); yy += rh; });
        const tot = { desc: b.totalLabel, amount: h.money(doc.totals.total) }; if (b.showTotalQty && doc.totals.hours) tot.qty = h.qty(doc.totals.hours);
        drawRow(tot, +b.totalH, { boldKeys: ['desc', 'amount'] }); lines.push(yy); yy += +b.totalH; lines.push(yy);
        // grid
        // grid: full (every line), rows (horizontal only), none (just under the header and around the total)
        const grid = b.grid || 'full';
        if (lw > 0) {
          const hl = grid === 'none' ? [lines[1], lines[lines.length - 2], lines[lines.length - 1]] : lines;
          hl.forEach((ly) => ops.push({ t: 'line', x1: X0, y1: ly, x2: X0 + CW, y2: ly, w: lw, color: bc }));
          if (grid === 'full') { const xs = [X0, ...colX.map((c) => X0 - ML + c.x + c.w)]; xs.forEach((lx) => ops.push({ t: 'line', x1: lx, y1: top, x2: lx, y2: yy, w: lw, color: bc })); }
        }
        hgt = yy - top; break;
      }
      case 'words': {
        const f = F(T.family, b.bold, false);
        const s = String(b.text || '').replace('{words}', h.words(doc.totals.total)).replace('{amount}', h.money(doc.totals.total));
        const lines = wrapText(f, s, T.size, tw); lines.forEach((ln, i) => put(ln, tx, Y0 + i * lineOf(b), { bold: b.bold }));
        hgt = (lines.length - 1) * lineOf(b) + (asc(f) + dsc(f)) * T.size; break;
      }
      case 'tds': {
        const s = String(b.text || '').replace('{rate}', doc.tdsRate).replace('{tds}', '− ' + h.money(doc.totals.tds)).replace('{net}', h.money(doc.totals.net));
        const f = F(T.family, false, false); put(s, tx, Y0, {}); hgt = (asc(f) + dsc(f)) * T.size; break;
      }
      case 'project': {
        const L = lineOf(b); let yy = Y0; const f = F(T.family, true, false);
        put(b.title, tx, yy, { bold: true }); yy += L + 3.8;
        const rowsKV = []; if (b.showName) rowsKV.push([label('name'), doc.projectName]); if (b.showFrom) rowsKV.push([label('from'), h.date(doc.dateFrom)]); if (b.showTo) rowsKV.push([label('toDate'), h.date(doc.dateTo)]);
        rowsKV.forEach(([k, v]) => { put(k, tx, yy, { bold: true }); const vl = wrapText(F(T.family, false, false), v || '', T.size, tw - b.labelW); vl.forEach((ln, i) => put(ln, tx + +b.labelW, yy + i * L, {})); yy += L * Math.max(1, vl.length) + 3.8; });
        hgt = yy - Y0 - (L + 3.8) + (asc(f) + dsc(f)) * T.size; break;
      }
      case 'signature': {
        const s = String(b.text || '').replace('{owner}', biz.owner || '').replace('{business}', biz.name || '');
        const f = F(T.family, b.bold, false);
        let ty = Y0;
        const sig = b.image !== false && biz.signature?.data ? biz.signature : null;
        if (sig) {
          const sw = +b.signW || 96; const sh = Math.min(+b.signMaxH || 42, sw * (sig.h / sig.w)); const sw2 = sh * (sig.w / sig.h);
          const cx = b.position === 'amountCol' ? X0 - ML + amountCol.x + amountCol.w / 2 - sw2 / 2 : b.position === 'left' ? tx : tx + tw - sw2;
          ops.push({ t: 'image', x: cx, y: Y0, w: sw2, h: sh, data: sig.data, iw: sig.w, ih: sig.h });
          ty = Y0 + sh + 3;
        }
        // long names wrap instead of running off the page
        const sLH = (asc(f) + dsc(f)) * T.size * 1.15;
        let sx = tx, sw = tw, sAl = b.position === 'left' ? 'left' : 'right';
        if (b.position === 'amountCol') { const c = X0 - ML + amountCol.x + amountCol.w / 2; sw = Math.max(amountCol.w, 2 * Math.min(tx + tw - c, c - tx)); sx = c - sw / 2; sAl = 'center'; }
        else sw = Math.min(tw, Math.max(tw * 0.55, 160));
        if (b.position !== 'amountCol' && sAl === 'right') sx = tx + tw - sw;
        const sLines = wrapText(f, s, T.size, sw);
        if (sLines.length <= 1) {
          if (b.position === 'amountCol') put(s, X0 - ML + amountCol.x, ty, { bold: b.bold, align: 'center', w: amountCol.w });
          else put(s, tx, ty, { bold: b.bold, align: b.position === 'left' ? 'left' : 'right', w: tw });
          hgt = (ty - Y0) + (asc(f) + dsc(f)) * T.size; break;
        }
        sLines.forEach((ln, i) => put(ln, sx, ty + i * sLH, { bold: b.bold, align: sAl, w: sw }));
        hgt = (ty - Y0) + (sLines.length - 1) * sLH + (asc(f) + dsc(f)) * T.size; break;
      }
      case 'bank': {
        const linesB = String(biz.payment || '').split(/\r?\n|\u2028|\u2029/).filter((s) => s.trim() !== ''); if (!linesB.length) { hgt = 0; break; }
        const ft = F(b.family, b.titleBold, false); const fl = F(b.family, false, false);
        put(linesB[0], tx, Y0, { family: b.family, bold: b.titleBold, size: b.titleSize });
        let yy = Y0 + (asc(ft) + dsc(ft)) * b.titleSize + (+b.firstGap) - (b.lineH - (asc(fl) + dsc(fl)) * b.lineSize) * 0;
        linesB.slice(1).forEach((ln, i) => { put(ln, tx, yy + i * b.lineH, { family: b.family, size: b.lineSize }); });
        hgt = (yy - Y0) + (linesB.length - 2) * b.lineH + (asc(fl) + dsc(fl)) * b.lineSize;
        // optional "scan to pay" QR on the right (UPI), drawn as filled module runs
        const q = h.qr ? h.qr(doc) : null;
        if (q && q.size) {
          const QS = +q.pt || 74, mod = QS / (q.size + 2), qx = X0 + CW - ind - QS, qy = Y0;
          ops.push({ t: 'rect', x: qx, y: qy, w: QS, h: QS, fill: '#ffffff' });
          for (let r = 0; r < q.size; r++) { let c = 0; while (c < q.size) { if (!q.dark(c, r)) { c++; continue; } let e = c; while (e < q.size && q.dark(e, r)) e++; ops.push({ t: 'rect', x: qx + (c + 1) * mod, y: qy + (r + 1) * mod, w: (e - c) * mod + 0.05, h: mod + 0.05, fill: q.color || '#000000' }); c = e; } }
          if (q.frame) ops.push({ t: 'rect', x: qx - 1.5, y: qy - 1.5, w: QS + 3, h: QS + 3, r: 3, stroke: q.color || '#000000', lw: 1 });
          const fs = 6.8; const fq = F(T.family, false, false);
          (q.label || []).forEach((ln, i) => put(ln, qx - 20, qy + QS + 3 + i * fs * 1.25, { size: fs, align: 'center', w: QS + 40, color: '#444444' }));
          hgt = Math.max(hgt, QS + 3 + (q.label || []).length * fs * 1.25 + (asc(fq) + dsc(fq)) * fs * 0.2);
        }
        break;
      }
      case 'notes': {
        const L = lineOf(b); const f = F(T.family, false, false); let yy = Y0;
        put(b.title, tx, yy, { bold: true }); yy += L;
        [doc.notes, doc.terms].filter(Boolean).join('\n').split(/\r?\n|\u2028|\u2029/).forEach((p) => wrapText(f, p, +b.size || T.size, tw).forEach((ln) => { put(ln, tx, yy, { size: b.size }); yy += L; }));
        hgt = yy - Y0; break;
      }
      case 'footer': {
        const f = F(b.family, false, b.italic); const lines = wrapText(f, b.text || '', b.size, tw);
        lines.forEach((ln, i) => put(ln, tx, Y0 + i * b.size * 1.25, { family: b.family, italic: b.italic, size: b.size, align: b.align, w: tw }));
        hgt = (lines.length - 1) * b.size * 1.25 + (asc(f) + dsc(f)) * b.size; break;
      }
    }
    boxes.push({ id: b.id, x: X0, y: Y0 - 2, w: CW, h: hgt + 4 });
    y += hgt;
  }
  // free-floating logo, placed anywhere on the first page
  const LF = tpl.logoFree; let freeLogo = null;
  if (LF?.on && biz.logo?.data) {
    const lw = Math.max(10, +LF.w || 90); const lh = lw * (biz.logo.h / biz.logo.w);
    freeLogo = { t: 'image', x: +LF.x || 0, y: +LF.y || 0, w: lw, h: lh, data: biz.logo.data, iw: biz.logo.w, ih: biz.logo.h, abs: true };
    ops.push(freeLogo); boxes.push({ id: 'logoFree', x: freeLogo.x, y: freeLogo.y, w: lw, h: lh });
  }
  // Auto-fit: if content is up to 20% taller than the page, shrink it (centred) to one page — like "fit to page" in a print dialog.
  const limit = PH - (+tpl.page.mb || 0) - lhBottom; let fit = 1;
  if (tpl.page.autoFit !== false && y > limit && y <= limit * 1.2) {
    fit = limit / y; const cx = PW / 2; const X = (v) => cx + (v - cx) * fit, Y = (v) => v * fit;
    for (const o of ops) {
      if (o.bg || o.abs) continue;
      if (o.t === 'text') { o.x = X(o.x); o.y = Y(o.y); o.size *= fit; }
      else if (o.t === 'line') { o.x1 = X(o.x1); o.x2 = X(o.x2); o.y1 = Y(o.y1); o.y2 = Y(o.y2); o.w *= fit; }
      else { o.x = X(o.x); o.y = Y(o.y); o.w *= fit; o.h *= fit; if (o.lw) o.lw *= fit; }
    }
    for (const b of boxes) { if (b.id === 'logoFree') continue; b.x = X(b.x); b.y = Y(b.y); b.w *= fit; b.h *= fit; }
    y = limit;
  }
  return { w: PW, h: Math.max(PH, y + (+tpl.page.mb || 0) + lhBottom), pageH: PH, ops, boxes, fit, overflow: y > limit, lhTop, lhBottom };
}

/* ============================== SVG preview ============================== */
const xesc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function renderSVG(L, o = {}) {
  const parts = [];
  for (const op of L.ops) {
    if (op.t === 'text') parts.push(`<text x="${op.x.toFixed(2)}" y="${op.y.toFixed(2)}" font-family="${op.css}" font-size="${op.size}" font-weight="${op.bold ? 700 : 400}" font-style="${op.italic ? 'italic' : 'normal'}" fill="${op.color}" xml:space="preserve">${xesc(op.str)}</text>`);
    else if (op.t === 'line') parts.push(`<line x1="${op.x1.toFixed(2)}" y1="${op.y1.toFixed(2)}" x2="${op.x2.toFixed(2)}" y2="${op.y2.toFixed(2)}" stroke="${op.color}" stroke-width="${op.w}" stroke-linecap="${op.dash && op.dash[0] < 1 ? 'round' : 'square'}"${op.dash ? ` stroke-dasharray="${op.dash.join(' ')}"` : ''}/>`);
    else if (op.t === 'rect') parts.push(`<rect x="${op.x}" y="${op.y}" width="${op.w}" height="${op.h}" rx="${op.r || 0}" fill="${op.fill || 'none'}" ${op.stroke ? `stroke="${op.stroke}" stroke-width="${op.lw || 1}"` : ''}/>`);
    else if (op.t === 'image') parts.push(`<image x="${op.x}" y="${op.y}" width="${op.w}" height="${op.h}" href="${op.data}" preserveAspectRatio="none"/>`);
  }
  let grid = '';
  if (o.grid > 0) { const g = o.grid; const v = [], hz = []; for (let x = 0; x <= L.w; x += g) v.push(`M${x.toFixed(1)} 0V${L.h}`); for (let y = 0; y <= L.h; y += g) hz.push(`M0 ${y.toFixed(1)}H${L.w}`);
    grid = `<path d="${v.join('')}${hz.join('')}" stroke="#3b82f6" stroke-opacity=".12" stroke-width=".3" fill="none" pointer-events="none"/>`; }
  const hits = o.hit ? L.boxes.map((b) => `<rect class="hit${o.selected === b.id ? ' sel' : ''}" data-block="${b.id}" x="${b.x - 3}" y="${b.y}" width="${b.w + 6}" height="${Math.max(6, b.h)}" rx="2"/>`).join('') : '';
  const pageBreak = L.h > L.pageH ? `<line x1="0" y1="${L.pageH}" x2="${L.w}" y2="${L.pageH}" stroke="#ef4444" stroke-dasharray="4 3" stroke-width="0.8"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.w} ${L.h}" width="100%" style="display:block;background:#fff;font-kerning:none;font-variant-ligatures:none;text-rendering:geometricPrecision">${grid}${parts.join('')}${pageBreak}${hits}</svg>`;
}

/* ============================== PDF writer ============================== */
const enc = new TextEncoder();
async function deflate(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  const cs = new CompressionStream('deflate');
  const out = await new Response(new Blob([bytes]).stream().pipeThrough(cs)).arrayBuffer();
  return new Uint8Array(out);
}
const hex4 = (n) => n.toString(16).padStart(4, '0').toUpperCase();
const num = (v) => { const r = Math.round(v * 1000) / 1000; return Object.is(r, -0) ? '0' : String(r); };
const rgb = (hex) => { const m = String(hex || '#000').replace('#', ''); const v = m.length === 3 ? m.split('').map((c) => c + c).join('') : m.padEnd(6, '0'); return [0, 2, 4].map((i) => (parseInt(v.slice(i, i + 2), 16) / 255).toFixed(3)).join(' '); };
function jpegSize(b) { let i = 2; while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1]; const len = (b[i + 2] << 8) | b[i + 3]; if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: (b[i + 5] << 8) | b[i + 6], w: (b[i + 7] << 8) | b[i + 8] }; i += 2 + len; } return null; }
const b64ToBytes = (b64) => { const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

export async function renderPDF(pages, fonts, meta = {}) {
  const objs = []; const add = (o) => { objs.push(o); return objs.length; };
  const catalog = add(null), pagesId = add(null);
  const usedFonts = {}; // key -> { id, used: Map(gid->unicode) }
  const images = [];
  const pageIds = [];
  for (const L of pages) {
    const pageFonts = new Set(); const pageImgs = [];
    let cs = '';
    for (const op of L.ops) {
      if (op.t === 'text') {
        const f = fonts[op.font]; const uf = usedFonts[op.font] || (usedFonts[op.font] = { name: `F${Object.keys(usedFonts).length + 1}`, used: new Map() });
        pageFonts.add(op.font);
        let hexs = ''; for (const ch of op.str) { const g = f.cmap.get(ch.codePointAt(0)) || f.cmap.get(0x3F) || 0; uf.used.set(g, ch); hexs += hex4(g); }
        cs += `BT ${rgb(op.color)} rg /${uf.name} ${num(op.size)} Tf 1 0 0 1 ${num(op.x)} ${num(L.pageH - op.y)} Tm <${hexs}> Tj ET\n`;
      } else if (op.t === 'line') {
        if (op.dash) cs += `[${op.dash.map(num).join(' ')}] 0 d ${op.dash[0] < 1 ? 1 : 0} J ${rgb(op.color)} RG ${num(op.w)} w ${num(op.x1)} ${num(L.pageH - op.y1)} m ${num(op.x2)} ${num(L.pageH - op.y2)} l S [] 0 d 0 J\n`;
        else cs += `${rgb(op.color)} RG ${num(op.w)} w 0 J ${num(op.x1)} ${num(L.pageH - op.y1)} m ${num(op.x2)} ${num(L.pageH - op.y2)} l S\n`;
      } else if (op.t === 'rect') {
        if (op.fill) cs += `${rgb(op.fill)} rg ${num(op.x)} ${num(L.pageH - op.y - op.h)} ${num(op.w)} ${num(op.h)} re f\n`;
        if (op.stroke) cs += `${rgb(op.stroke)} RG ${num(op.lw || 1)} w ${num(op.x)} ${num(L.pageH - op.y - op.h)} ${num(op.w)} ${num(op.h)} re S\n`;
      } else if (op.t === 'image') {
        const m = String(op.data).match(/^data:image\/jpe?g;base64,(.*)$/); if (!m) continue;
        const bytes = b64ToBytes(m[1]); const sz = jpegSize(bytes) || { w: op.iw, h: op.ih };
        const img = { name: `Im${images.length + 1}`, bytes, w: sz.w, h: sz.h }; images.push(img); pageImgs.push(img);
        cs += `q ${num(op.w)} 0 0 ${num(op.h)} ${num(op.x)} ${num(L.pageH - op.y - op.h)} cm /${img.name} Do Q\n`;
      }
    }
    pageIds.push({ L, cs, pageFonts, pageImgs });
  }
  // fonts
  for (const [key, uf] of Object.entries(usedFonts)) {
    const f = fonts[key]; const k = 1000 / f.upm;
    const ff = await deflate(f.bytes);
    const fileId = add(ff ? { dict: `<< /Length ${ff.length} /Length1 ${f.bytes.length} /Filter /FlateDecode >>`, stream: ff } : { dict: `<< /Length ${f.bytes.length} /Length1 ${f.bytes.length} >>`, stream: f.bytes });
    const flags = 32 | (f.italic ? 64 : 0) | (f.family === 'serif' ? 2 : 0);
    const psName = `SL${String.fromCharCode(65 + (Object.keys(usedFonts).indexOf(key) % 26))}AAAA+${f.css}-${f.bold ? 'Bold' : ''}${f.italic ? 'Italic' : ''}${!f.bold && !f.italic ? 'Regular' : ''}`;
    const descId = add({ dict: `<< /Type /FontDescriptor /FontName /${psName} /Flags ${flags} /FontBBox [${f.bbox.map((v) => Math.round(v * k)).join(' ')}] /ItalicAngle ${f.italicAngle} /Ascent ${Math.round(f.asc * k)} /Descent ${Math.round(f.desc * k)} /CapHeight ${Math.round(f.capH * k)} /StemV ${f.bold ? 120 : 80} /FontFile2 ${fileId} 0 R >>` });
    const gids = [...uf.used.keys()].sort((a, b) => a - b);
    const W = gids.map((g) => `${g} [${Math.round(f.adv[g] * k)}]`).join(' ');
    const cidId = add({ dict: `<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${psName} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${descId} 0 R /W [${W}] /DW 500 /CIDToGIDMap /Identity >>` });
    const cmapStr = `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${gids.length} beginbfchar\n${gids.map((g) => { const cp = uf.used.get(g).codePointAt(0); return `<${hex4(g)}> <${cp > 0xFFFF ? hex4(0xD800 + ((cp - 0x10000) >> 10)) + hex4(0xDC00 + ((cp - 0x10000) & 0x3FF)) : hex4(cp)}>`; }).join('\n')}\nendbfchar\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`;
    const tu = enc.encode(cmapStr);
    const tuId = add({ dict: `<< /Length ${tu.length} >>`, stream: tu });
    uf.id = add({ dict: `<< /Type /Font /Subtype /Type0 /BaseFont /${psName} /Encoding /Identity-H /DescendantFonts [${cidId} 0 R] /ToUnicode ${tuId} 0 R >>` });
  }
  for (const img of images) img.id = add({ dict: `<< /Type /XObject /Subtype /Image /Width ${img.w} /Height ${img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bytes.length} >>`, stream: img.bytes });
  const kids = [];
  for (const p of pageIds) {
    const raw = enc.encode(p.cs); const z = await deflate(raw);
    const cId = add(z ? { dict: `<< /Length ${z.length} /Filter /FlateDecode >>`, stream: z } : { dict: `<< /Length ${raw.length} >>`, stream: raw });
    const fontRes = [...p.pageFonts].map((k) => `/${usedFonts[k].name} ${usedFonts[k].id} 0 R`).join(' ');
    const imgRes = p.pageImgs.map((im) => `/${im.name} ${im.id} 0 R`).join(' ');
    kids.push(add({ dict: `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${num(p.L.w)} ${num(p.L.pageH)}] /Resources << /Font << ${fontRes} >> ${imgRes ? `/XObject << ${imgRes} >>` : ''} >> /Contents ${cId} 0 R >>` }));
  }
  objs[pagesId - 1] = { dict: `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>` };
  objs[catalog - 1] = { dict: `<< /Type /Catalog /Pages ${pagesId} 0 R >>` };
  const pdfStr = (s) => '(' + String(s).replace(/[\\()]/g, '\\$&').replace(/[^\x20-\x7e]/g, '') + ')';
  const now = new Date(); const pd = `D:${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}00`;
  const infoId = add({ dict: `<< /Title ${pdfStr(meta.title || 'Invoice')} /Author ${pdfStr(meta.author || '')} /Creator (StudioLog) /Producer (StudioLog invoice engine) /CreationDate (${pd}) >>` });
  // serialize
  const chunks = []; let len = 0; const push = (u) => { chunks.push(u); len += u.length; };
  push(enc.encode('%PDF-1.7\n%\xE2\xE3\xCF\xD3\n'));
  const offs = [];
  objs.forEach((o, i) => {
    offs.push(len);
    push(enc.encode(`${i + 1} 0 obj\n${o.dict}\n`));
    if (o.stream) { push(enc.encode('stream\n')); push(o.stream); push(enc.encode('\nendstream\n')); }
    push(enc.encode('endobj\n'));
  });
  const xref = len;
  push(enc.encode(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
  const out = new Uint8Array(len); let p = 0; chunks.forEach((c) => { out.set(c, p); p += c.length; });
  return out;
}

/* Split a tall layout into pages (simple: shift ops below page bottom onto next pages). */
export function paginate(L, tpl) {
  if (L.h <= L.pageH + 0.5) return [L];
  tpl = normalizeTemplate(tpl); const top = 40 + (L.lhTop || 0), bottom = L.pageH - (+tpl.page.mb || 30) - (L.lhBottom || 0);
  const pages = []; const usable = bottom - top;
  const first = { ...L, h: L.pageH, ops: [] }; pages.push(first);
  const bg = L.ops.find((o) => o.bg);
  const newPage = () => ({ ...L, h: L.pageH, ops: bg && bg.allPages ? [bg] : [] });
  for (const op of L.ops) {
    if (op.bg || op.abs) { first.ops.push(op); continue; }
    const y = op.t === 'line' ? Math.min(op.y1, op.y2) : op.y;
    if (y <= bottom) { first.ops.push(op); continue; }
    const pi = Math.floor((y - bottom) / usable) + 1; const shift = bottom + (pi - 1) * usable - top;
    while (pages.length <= pi) pages.push(newPage());
    const o2 = { ...op }; if (op.t === 'line') { o2.y1 -= shift; o2.y2 -= shift; } else o2.y -= shift;
    pages[pi].ops.push(o2);
  }
  return pages;
}
