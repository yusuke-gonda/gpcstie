/*
 * GPC オンラインショップ — 商品・送料マスタ（単一の正本）
 * ブラウザ（ec.html）とサーバー（functions/api/checkout.js）の両方がこのファイルを読みます。
 * 価格を変えるときはここだけ編集してください。金額はすべて「税込・円」。
 *
 * ※ 2026-11 時点の値は【仮】です。正式な価格・送料表をいただき次第差し替えます。
 */

export const CURRENCY = 'JPY';

export const PRODUCTS = [
  {
    id: '3rd-new',
    nameJa: '3RDパレット（新品）', nameEn: '3RD Pallet — Brand New',
    cat: 'PRODUCT 01 · NEW', badge: 'NEW', badgeClass: 'badge-new',
    price: 1800, unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '世界初の取り外し可能カップ・サドル特許を採用した組立式パレット。燻蒸不要・最大積載2トン・100%リサイクル対応。',
    descEn: 'Knock-down pallet with the world-first removable cup & saddle patent. No fumigation, 2-ton load, 100% recyclable.',
    specsJa: ['燻蒸不要', '2T積載', '100%リサイクル'], specsEn: ['No fumigation', '2-ton load', '100% recyclable'],
    images: ['3rd-a-1','3rd-a-2','3rd-b-1','3rd-a-3','3rd-a-5']
  },
  {
    id: '3rd-used',
    nameJa: '3RDパレット（中古）', nameEn: '3RD Pallet — Pre-Owned',
    cat: 'PRODUCT 02 · USED', badge: 'USED · POPULAR', badgeClass: 'badge-used',
    price: 700, unitJa: '枚', unitEn: 'pc',
    shipUnits: 1, maxQty: 500, step: 1,
    descJa: '完全循環モデルから戻ってきた検品済みの良品中古。機能・性能はそのままに、新品の半額以下で導入できます。',
    descEn: 'Inspected pallets returned through our circular model — full performance at less than half the new price.',
    specsJa: ['検品済み', '2T積載', '循環再販品'], specsEn: ['Inspected', '2-ton load', 'Circular resale'],
    images: ['3rd-b-1','3rd-b-2','3rd-a-1','3rd-b-3','3rd-b-5']
  },
  {
    id: 'mitsuba-used',
    nameJa: '三つ葉パレット（中古）', nameEn: 'Mitsuba Pallet — Pre-Owned',
    cat: 'PRODUCT 03 · USED', badge: 'SPECIALTY', badgeClass: 'badge-popular',
    price: 5000, unitJa: '式', unitEn: 'set',
    shipUnits: 3, maxQty: 100, step: 1,
    descJa: 'ドラム缶・タイヤ専用の特許パレット。20ftコンテナで16缶→72缶へ、積み込み時間も80%削減。',
    descEn: 'Patented pallet for drums and tires. From 16 to 72 drums per 20ft container, with 80% less loading time.',
    specsJa: ['積載効率150%UP', 'ドラム缶・タイヤ', '2段積み可'], specsEn: ['+150% load efficiency', 'Drums & tires', 'Stackable'],
    images: ['mitsuba-1','mitsuba-2','mitsuba-3','mitsuba-4','mitsuba-5']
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
    const qty = Math.floor(Number(it.qty));
    if (!p) return { error: 'unknown_product' };
    if (!Number.isFinite(qty) || qty < 1) continue;
    if (qty > p.maxQty) return { error: 'over_max', product: p.id, maxQty: p.maxQty };
    lines.push({ product: p, qty, amount: p.price * qty });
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
