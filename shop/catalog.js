/*
 * GPC オンラインショップ — 商品・送料マスタ（単一の正本）
 * ブラウザ（ec.html）とサーバー（functions/api/checkout.js）の両方がこのファイルを読みます。
 * 価格を変えるときはここだけ編集してください。商品価格・西濃運賃とも「税別・円」で持ち、請求時に消費税を加算します。
 *
 * ※ 2026-11 時点の値は【仮】です。正式な価格・送料表をいただき次第差し替えます。
 */

// Squareの決済受付が承認されるまで false（カード決済ボタンを「準備中」表示にする）
export const CHECKOUT_ENABLED = false;
export const CURRENCY = 'JPY';
export const TAX_RATE = 0.10;
export const inc = price => Math.floor(price * (1 + TAX_RATE));
export const findOption = (p, optId) => p.options.find(o => o.id === optId) || (p.options.length === 1 ? p.options[0] : null);
export const lineName = (p, o, lang = 'ja') => {
  const base = lang === 'en' ? p.nameEn : p.nameJa;
  if (!o || !o.ja) return base;
  return lang === 'en' ? `${base} (${o.en})` : base.replace(/）$/, `・${o.ja}）`);
};

// options[].price = 税別単価（GPC卸価格表 2026年12月版の「希望小売価格（GPC直販価格）」）。販売時は税込で請求。weightKg（1枚/1セットの実重量）と sai（才数）は【仮】。
export const PRODUCTS = [
  {
    id: '3rd-1100-single',
    nameJa: '3RDパレット（1100×1100　シングルタイプ）', nameEn: '3RD Pallet — 1100×1100, Single Deck',
    cat: '3RD · 1100×1100 · SINGLE', badge: 'SINGLE', badgeClass: 'badge-new',
    options: [{ id: 'sc', ja: 'シングルカップ', en: 'Single cup', price: 2800 }, { id: 'dc', ja: 'ダブルカップ', en: 'Double cup', price: 3800 }],
    unitJa: '枚', unitEn: 'pc',
    weightKg: 12, sai: 1.0, maxQty: 500, step: 1,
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
    weightKg: 22, sai: 2.0, maxQty: 500, step: 1,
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
    weightKg: 10, sai: 0.8, maxQty: 500, step: 1,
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
    weightKg: 18, sai: 1.6, maxQty: 500, step: 1,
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
    weightKg: 15, sai: 1.5, maxQty: 100, step: 1,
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
    weightKg: 27, sai: 3.0, maxQty: 100, step: 1,
    descJa: '上下2枚の面材の三つ葉型特許パレット。ドラム缶・タイヤ専用設計で、20ftコンテナの積載数を16缶から72缶へ、積み込み時間も80%削減。',
    descEn: 'Sandwich-type patented trefoil pallet for drums and tires — from 16 to 72 drums per 20ft container, with 80% less loading time.',
    specsJa: ['面材2枚（上下）', 'ドラム缶・タイヤ', '積載効率150%UP'], specsEn: ['2 deck boards', 'Drums & tires', '+150% load efficiency'],
    images: ['mitsuba-sand-1', 'mitsuba-sand-2', 'mitsuba-sand-3']
  },
  {
    id: 'mortar-fbm25h', group: 'mortar',
    nameJa: 'FBM-25H（床タイル圧着工法用モルタル　25kg）', nameEn: 'FBM-25H — Pressure Bonding Mortar, 25 kg',
    cat: 'MORTAR · FIX3RDs PRESSURE BONDING', badge: 'MORTAR', badgeClass: 'badge-mortar',
    options: [{ id: 'std', ja: '', en: '', price: 2000 }],
    unitJa: '袋', unitEn: 'bag',
    weightKg: 25, sai: 0.3, maxQty: 200, step: 1,
    descJa: 'フィクサーズボンド。大判セラミックタイルから小型モザイクタイルまで、内外装の床タイルに使える圧着工法用モルタル。軽量設計でクシゴテでも軽く塗り広げられ、安定した接着強度を保ちます。',
    descEn: 'Fix3RDs Pressure Bonding Mortar for interior and exterior floor tiles, from large-format ceramic to small mosaic. Lightweight and easy to spread with a notched trowel, with stable long-term bond strength.',
    specsJa: ['25kg／袋', '内・外床', '塗厚3〜10mm', '施工面積1.5〜2.2㎡／袋'], specsEn: ['25 kg / bag', 'Indoor & outdoor floors', '3–10 mm thick', '1.5–2.2 m² / bag'],
    images: ['mortar-fbm25h-1', 'mortar-fbm25h-2', 'mortar-fbm25h-3']
  },
  {
    id: 'mortar-st35h', group: 'mortar',
    nameJa: 'ST-35H（ストライビング工法専用モルタル　25kg）', nameEn: 'ST-35H — Striving Method Mortar, 25 kg',
    cat: 'MORTAR · STRIVING METHOD', badge: 'MORTAR', badgeClass: 'badge-mortar',
    options: [{ id: 'std', ja: '', en: '', price: 1500 }],
    unitJa: '袋', unitEn: 'bag',
    weightKg: 25, sai: 0.3, maxQty: 200, step: 1,
    descJa: '独自のストライビング工法に対応する床タイル用の改良圧着張りモルタル。専用工具「ストライパー」で均一にならすことで、高精度で効率的な施工と安定した品質を実現します。',
    descEn: 'Improved pressure-bonding floor mortar for the proprietary Striving method. Leveled evenly with the dedicated “Striper” tool for precise, efficient tiling and consistent quality.',
    specsJa: ['25kg／袋', 'ストライビング工法専用', '床タイル用'], specsEn: ['25 kg / bag', 'For the Striving method', 'Floor tiles'],
    images: ['mortar-st35h-1', 'mortar-st35h-2', 'mortar-st35h-3']
  }
];

/* 送料：西濃運輸（一般便）の運賃表で計算します。
 * 1回の注文を1口として、運賃重量 = Σ 数量 × max(実重量kg, 才数 × 才換算kg)。
 * 地帯（発地からの距離区分）× 重量帯 で基本運賃を引き、燃料サーチャージ等を加算、最後に消費税を加えます。
 * ★ 下の weightKg / sai（商品側）と SEINO の数値はすべて【仮】。西濃運輸の契約運賃表・実測値で差し替えてください。 */
export const SEINO = {
  carrierJa: '西濃運輸', carrierEn: 'Seino Transportation',
  serviceJa: '一般便（カンガルー特急便）', serviceEn: 'Kangaroo Express',
  originJa: '東京都',          // 発地（出荷場所）【仮】
  saiKg: 8,                    // 1才 = 8kg 換算（路線便の一般的な換算）
  surchargeRate: 0,            // 燃料サーチャージ等（例 0.1 = 10%）【仮】
  taxRate: 0.10,               // 運賃は税別 → 消費税を加算
  // 重量帯の上限kg と 地帯別の基本運賃（税別・円）【仮】
  bands: [30, 50, 100, 150, 200, 300, 500],
  zones: {
    1: { ja: '1地帯（関東・山梨）',        rates: [1800, 2300, 3300, 4300, 5300, 7000, 10500], per100kg: 1900 },
    2: { ja: '2地帯（南東北・信越・静岡）', rates: [2070, 2650, 3800, 4950, 6100, 8050, 12080], per100kg: 2190 },
    3: { ja: '3地帯（中京・北陸・北東北）', rates: [2340, 2990, 4290, 5590, 6890, 9100, 13650], per100kg: 2470 },
    4: { ja: '4地帯（近畿・青森）',        rates: [2610, 3340, 4790, 6240, 7690, 10150, 15230], per100kg: 2760 },
    5: { ja: '5地帯（中国・四国）',        rates: [2880, 3680, 5280, 6880, 8480, 11200, 16800], per100kg: 3040 },
    6: { ja: '6地帯（九州）',              rates: [3240, 4140, 5940, 7740, 9540, 12600, 18900], per100kg: 3420 },
    7: { ja: '7地帯（北海道）',            rates: [3780, 4830, 6930, 9030, 11130, 14700, 22050], per100kg: 3990 }
  },
  // 都道府県 → 地帯（発地＝東京都の場合）。null = オンライン不可（個別見積り）
  prefZone: {
    '東京都': 1, '神奈川県': 1, '埼玉県': 1, '千葉県': 1, '茨城県': 1, '栃木県': 1, '群馬県': 1, '山梨県': 1,
    '静岡県': 2, '長野県': 2, '新潟県': 2, '福島県': 2, '宮城県': 2, '山形県': 2,
    '愛知県': 3, '岐阜県': 3, '三重県': 3, '富山県': 3, '石川県': 3, '福井県': 3, '岩手県': 3, '秋田県': 3,
    '大阪府': 4, '京都府': 4, '滋賀県': 4, '奈良県': 4, '和歌山県': 4, '兵庫県': 4, '青森県': 4,
    '岡山県': 5, '広島県': 5, '鳥取県': 5, '島根県': 5, '山口県': 5, '徳島県': 5, '香川県': 5, '愛媛県': 5, '高知県': 5,
    '福岡県': 6, '佐賀県': 6, '長崎県': 6, '熊本県': 6, '大分県': 6, '宮崎県': 6, '鹿児島県': 6,
    '北海道': 7, '沖縄県': null
  }
};

/* 西濃運輸の送料（税込）を計算 */
export function seinoFare(weightKg, prefJa) {
  const z = SEINO.prefZone[prefJa];
  if (z == null) return null;
  const zone = SEINO.zones[z];
  const w = Math.max(1, Math.ceil(weightKg));
  let base;
  const i = SEINO.bands.findIndex(max => w <= max);
  if (i >= 0) base = zone.rates[i];
  else {
    const top = SEINO.bands[SEINO.bands.length - 1];
    base = zone.rates[zone.rates.length - 1] + Math.ceil((w - top) / 100) * zone.per100kg;
  }
  const withSur = Math.round(base * (1 + SEINO.surchargeRate));
  return { zone: z, zoneJa: zone.ja, weightKg: w, baseExTax: withSur, fare: Math.floor(withSur * (1 + SEINO.taxRate)) };
}

// 都道府県選択の地方グループ（表示用）
export const SHIPPING_REGIONS = {
  hokkaido: { ja: '北海道', en: 'Hokkaido' }, tohoku: { ja: '東北', en: 'Tohoku' }, kanto: { ja: '関東', en: 'Kanto' },
  chubu: { ja: '中部', en: 'Chubu' }, kinki: { ja: '近畿', en: 'Kinki' }, chugoku: { ja: '中国', en: 'Chugoku' },
  shikoku: { ja: '四国', en: 'Shikoku' }, kyushu: { ja: '九州', en: 'Kyushu' }, okinawa: { ja: '沖縄', en: 'Okinawa' }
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
  const weightKg = lines.reduce((s, l) => s + l.qty * Math.max(l.product.weightKg, l.product.sai * SEINO.saiKg), 0);
  const pref = PREFECTURES.find(p => p.ja === prefJa) || null;
  if (!pref) return { lines, subtotal, weightKg, pref: null, shipping: null, total: null };
  const region = SHIPPING_REGIONS[pref.region];
  const f = seinoFare(weightKg, pref.ja);
  if (!f) return { lines, subtotal, weightKg, pref, region, shipping: null, total: null, quoteOnly: true };
  return { lines, subtotal, weightKg, pref, region, fare: f, shipping: f.fare, total: subtotal + f.fare };
}
