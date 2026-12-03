/*
 * GPC オンラインショップ — 商品・送料マスタ（単一の正本）
 * ブラウザ（ec.html）とサーバー（functions/api/checkout.js）の両方がこのファイルを読みます。
 * 価格を変えるときはここだけ編集してください。商品価格は「税別・円」、送料は「税込・円」。
 *
 * ※ 2026-11 時点の値は【仮】です。正式な価格・送料表をいただき次第差し替えます。
 */

export const CURRENCY = 'JPY';
export const TAX_RATE = 0.10;
export const inc = price => Math.floor(price * (1 + TAX_RATE));
export const findOption = (p, optId) => p.options.find(o => o.id === optId) || (p.options.length === 1 ? p.options[0] : null);
export const lineName = (p, o, lang = 'ja') => {
  const base = lang === 'en' ? p.nameEn : p.nameJa;
  if (!o || !o.ja) return base;
  return lang === 'en' ? `${base} (${o.en})` : base.replace(/）$/, `・${o.ja}）`);
};

// options[].price = 税別単価（GPC卸価格表 2026年12月版の「希望小売価格（GPC直販価格）」）。販売時は税込で請求。送料は【仮】。
export const PRODUCTS = [
  {
    id: '3rd-1100-single',
    nameJa: '3RDパレット（1100×1100　シングルタイプ）', nameEn: '3RD Pallet — 1100×1100, Single Deck',
    cat: '3RD · 1100×1100 · SINGLE', badge: 'SINGLE', badgeClass: 'badge-new',
    options: [{ id: 'sc', ja: 'シングルカップ', en: 'Single cup', price: 2800 }, { id: 'dc', ja: 'ダブルカップ', en: 'Double cup', price: 3800 }],
    unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '面材1枚に脚（カップ）5個を取り付けた、軽く扱いやすいタイプ。取り外し可能なカップ・サドルの特許構造で、燻蒸不要・100%リサイクル対応。',
    descEn: 'One deck board on 5 removable cup legs — light and easy to handle. Patented removable cup & saddle design, no fumigation, 100% recyclable.',
    specsJa: ['1100×1100', '面材1枚', '脚5個', '燻蒸不要'], specsEn: ['1100×1100', '1 deck board', '5 legs', 'No fumigation'],
    images: ['3rd-1100-single-1', '3rd-1100-single-2', '3rd-1100-single-3', '3rd-1100-single-4']
  },
  {
    id: '3rd-1100-sand',
    nameJa: '3RDパレット（1100×1100　サンドタイプ）', nameEn: '3RD Pallet — 1100×1100, Sandwich Type',
    cat: '3RD · 1100×1100 · SANDWICH', badge: 'SANDWICH', badgeClass: 'badge-used',
    options: [{ id: 'std', ja: '', en: '', price: 5200 }],
    unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '上下2枚の面材で脚（カップ）5個を挟んだサンドタイプ。取り外し可能なカップ・サドルの特許構造で、燻蒸不要・100%リサイクル対応。',
    descEn: '5 cup legs sandwiched between top and bottom deck boards. Patented removable cup & saddle design, no fumigation, 100% recyclable.',
    specsJa: ['1100×1100', '面材2枚（上下）', '脚5個', '燻蒸不要'], specsEn: ['1100×1100', '2 deck boards', '5 legs', 'No fumigation'],
    images: ['3rd-1100-sand-1', '3rd-1100-sand-2', '3rd-1100-sand-3']
  },
  {
    id: '3rd-euro-single',
    nameJa: '3RDパレット（ユーロサイズ　シングルタイプ）', nameEn: '3RD Pallet — Euro size, Single Deck',
    cat: '3RD · EURO · SINGLE', badge: 'SINGLE', badgeClass: 'badge-new',
    options: [{ id: 'sc', ja: 'シングルカップ', en: 'Single cup', price: 2700 }, { id: 'dc', ja: 'ダブルカップ', en: 'Double cup', price: 3600 }],
    unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '面材1枚に脚（カップ）6個を取り付けた、軽く扱いやすいタイプ。取り外し可能なカップ・サドルの特許構造で、燻蒸不要・100%リサイクル対応。',
    descEn: 'One deck board on 6 removable cup legs — light and easy to handle. Patented removable cup & saddle design, no fumigation, 100% recyclable.',
    specsJa: ['1200×800', '面材1枚', '脚6個', '燻蒸不要'], specsEn: ['1200×800', '1 deck board', '6 legs', 'No fumigation'],
    images: ['3rd-euro-single-1', '3rd-euro-single-2', '3rd-euro-single-3']
  },
  {
    id: '3rd-euro-sand',
    nameJa: '3RDパレット（ユーロサイズ　サンドタイプ）', nameEn: '3RD Pallet — Euro size, Sandwich Type',
    cat: '3RD · EURO · SANDWICH', badge: 'SANDWICH', badgeClass: 'badge-used',
    options: [{ id: 'std', ja: '', en: '', price: 5000 }],
    unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '上下2枚の面材で脚（カップ）6個を挟んだサンドタイプ。取り外し可能なカップ・サドルの特許構造で、燻蒸不要・100%リサイクル対応。',
    descEn: '6 cup legs sandwiched between top and bottom deck boards. Patented removable cup & saddle design, no fumigation, 100% recyclable.',
    specsJa: ['1200×800', '面材2枚（上下）', '脚6個', '燻蒸不要'], specsEn: ['1200×800', '2 deck boards', '6 legs', 'No fumigation'],
    images: ['3rd-euro-sand-1', '3rd-euro-sand-2', '3rd-euro-sand-3']
  },
  {
    id: 'mitsuba-single',
    nameJa: '三つ葉パレット（シングルタイプ）', nameEn: 'Mitsuba Pallet — Single Deck',
    cat: 'MITSUBA · SINGLE', badge: 'SINGLE', badgeClass: 'badge-new',
    options: [{ id: 'sc', ja: 'シングルカップ', en: 'Single cup', price: 15000 }, { id: 'dc', ja: 'ダブルカップ', en: 'Double cup', price: 16000 }],
    unitJa: 'セット', unitEn: 'set',
    shipUnits: 3, maxQty: 100, step: 1,
    descJa: '面材1枚の三つ葉型特許パレット。ドラム缶・タイヤ専用設計で、20ftコンテナの積載数を16缶から72缶へ、積み込み時間も80%削減。',
    descEn: 'Single-deck patented trefoil pallet for drums and tires — from 16 to 72 drums per 20ft container, with 80% less loading time.',
    specsJa: ['面材1枚', 'ドラム缶・タイヤ', '積載効率150%UP'], specsEn: ['1 deck board', 'Drums & tires', '+150% load efficiency'],
    images: ['mitsuba-single-1', 'mitsuba-single-2', 'mitsuba-single-3']
  },
  {
    id: 'mitsuba-sand',
    nameJa: '三つ葉パレット（サンドタイプ）', nameEn: 'Mitsuba Pallet — Sandwich Type',
    cat: 'MITSUBA · SANDWICH', badge: 'SANDWICH', badgeClass: 'badge-used',
    options: [{ id: 'std', ja: '', en: '', price: 20000 }],
    unitJa: 'セット', unitEn: 'set',
    shipUnits: 3, maxQty: 100, step: 1,
    descJa: '上下2枚の面材の三つ葉型特許パレット。ドラム缶・タイヤ専用設計で、20ftコンテナの積載数を16缶から72缶へ、積み込み時間も80%削減。',
    descEn: 'Sandwich-type patented trefoil pallet for drums and tires — from 16 to 72 drums per 20ft container, with 80% less loading time.',
    specsJa: ['面材2枚（上下）', 'ドラム缶・タイヤ', '積載効率150%UP'], specsEn: ['2 deck boards', 'Drums & tires', '+150% load efficiency'],
    images: ['mitsuba-sand-1', 'mitsuba-sand-2', 'mitsuba-sand-3']
  }
];

/* 送料：1回の注文あたり「基本料金 + 単位数 × 単価」
 * 単位数 = Σ(数量 × 商品の shipUnits)。base が null の地域はオンライン注文不可（個別見積り）。 */
export const SHIPPING_REGIONS = {
  hokkaido: { ja: '北海道', en: 'Hokkaido', base: 8000, perUnit: 300 },
  tohoku:   { ja: '東北',   en: 'Tohoku',   base: 5000, perUnit: 200 },
  kanto:    { ja: '関東',   en: 'Kanto',    base: 3000, perUnit: 100 },
  chubu:    { ja: '中部',   en: 'Chubu',    base: 4000, perUnit: 150 },
  kinki:    { ja: '近畿',   en: 'Kinki',    base: 5000, perUnit: 200 },
  chugoku:  { ja: '中国',   en: 'Chugoku',  base: 6000, perUnit: 250 },
  shikoku:  { ja: '四国',   en: 'Shikoku',  base: 6000, perUnit: 250 },
  kyushu:   { ja: '九州',   en: 'Kyushu',   base: 7000, perUnit: 300 },
  okinawa:  { ja: '沖縄',   en: 'Okinawa',  base: null, perUnit: null }
};

export const PREFECTURES = [
  ['北海道','Hokkaido','hokkaido'],
  ['青森県','Aomori','tohoku'],['岩手県','Iwate','tohoku'],['宮城県','Miyagi','tohoku'],['秋田県','Akita','tohoku'],['山形県','Yamagata','tohoku'],['福島県','Fukushima','tohoku'],
  ['茨城県','Ibaraki','kanto'],['栃木県','Tochigi','kanto'],['群馬県','Gunma','kanto'],['埼玉県','Saitama','kanto'],['千葉県','Chiba','kanto'],['東京都','Tokyo','kanto'],['神奈川県','Kanagawa','kanto'],['山梨県','Yamanashi','kanto'],
  ['新潟県','Niigata','chubu'],['富山県','Toyama','chubu'],['石川県','Ishikawa','chubu'],['福井県','Fukui','chubu'],['長野県','Nagano','chubu'],['岐阜県','Gifu','chubu'],['静岡県','Shizuoka','chubu'],['愛知県','Aichi','chubu'],
  ['三重県','Mie','kinki'],['滋賀県','Shiga','kinki'],['京都府','Kyoto','kinki'],['大阪府','Osaka','kinki'],['兵庫県','Hyogo','kinki'],['奈良県','Nara','kinki'],['和歌山県','Wakayama','kinki'],
  ['鳥取県','Tottori','chugoku'],['島根県','Shimane','chugoku'],['岡山県','Okayama','chugoku'],['広島県','Hiroshima','chugoku'],['山口県','Yamaguchi','chugoku'],
  ['徳島県','Tokushima','shikoku'],['香川県','Kagawa','shikoku'],['愛媛県','Ehime','shikoku'],['高知県','Kochi','shikoku'],
  ['福岡県','Fukuoka','kyushu'],['佐賀県','Saga','kyushu'],['長崎県','Nagasaki','kyushu'],['熊本県','Kumamoto','kyushu'],['大分県','Oita','kyushu'],['宮崎県','Miyazaki','kyushu'],['鹿児島県','Kagoshima','kyushu'],
  ['沖縄県','Okinawa','okinawa']
].map(([ja, en, region]) => ({ ja, en, region }));

/* 見積り計算（ブラウザ・サーバー共通）。不正な入力は error を返す。 */
export function quote(items, prefJa) {
  const lines = [];
  for (const it of Array.isArray(items) ? items : []) {
    const p = PRODUCTS.find(x => x.id === it.id);
    if (!p) return { error: 'unknown_product' };
    const o = findOption(p, it.opt);
    if (!o) return { error: 'unknown_option' };
    const qty = Math.floor(Number(it.qty));
    if (!Number.isFinite(qty) || qty < 1) continue;
    if (qty > p.maxQty) return { error: 'over_max', product: p.id, maxQty: p.maxQty };
    const unit = inc(o.price);
    lines.push({ product: p, option: o, qty, unit, amount: unit * qty, nameJa: lineName(p, o, 'ja'), nameEn: lineName(p, o, 'en') });
  }
  if (!lines.length) return { error: 'empty' };
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const units = lines.reduce((s, l) => s + l.qty * l.product.shipUnits, 0);
  const pref = PREFECTURES.find(p => p.ja === prefJa) || null;
  if (!pref) return { lines, subtotal, units, pref: null, shipping: null, total: null };
  const r = SHIPPING_REGIONS[pref.region];
  if (r.base == null) return { lines, subtotal, units, pref, region: r, shipping: null, total: null, quoteOnly: true };
  const shipping = r.base + r.perUnit * units;
  return { lines, subtotal, units, pref, region: r, shipping, total: subtotal + shipping };
}
