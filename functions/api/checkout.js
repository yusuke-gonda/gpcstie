/*
 * POST /api/checkout
 * body: { items: [{ id, qty }], pref: "東京都" }
 * 価格・送料はサーバー側で catalog.js から再計算（ブラウザの金額は信用しない）。
 *
 * Cloudflare Pages の環境変数（Settings → Variables and Secrets）:
 *   SQUARE_ACCESS_TOKEN  … Square のアクセストークン（Secret）
 *   SQUARE_LOCATION_ID   … Square の店舗（ロケーション）ID
 *   SQUARE_ENV           … "sandbox"（テスト）または "production"（本番）
 *   SUPPORT_EMAIL        … 決済画面に表示する問い合わせ先（任意）
 * SQUARE_ACCESS_TOKEN が未設定の間は「デモモード」で動作し、実際の決済は行いません。
 */
import { quote, CURRENCY, CHECKOUT_ENABLED } from '../../shop/catalog.js';

const SQUARE_VERSION = '2024-12-18';
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }

  if (!CHECKOUT_ENABLED) return json({ error: 'checkout_closed' }, 503);
  const q = quote(body.items, body.pref);
  if (q.error) return json({ error: q.error, detail: q }, 400);
  if (!q.pref) return json({ error: 'no_prefecture' }, 400);
  if (q.quoteOnly) return json({ error: 'quote_only' }, 400);

  const origin = new URL(request.url).origin;

  if (!env.SQUARE_ACCESS_TOKEN || !env.SQUARE_LOCATION_ID) {
    // 本番で未設定のときはデモに流さずエラーにする（誤って「注文完了」を出さないため）
    if (env.SQUARE_ENV === 'production') return json({ error: 'not_configured' }, 503);
    return json({ mode: 'demo', url: `${origin}/shop/thanks.html?demo=1`, total: q.total });
  }

  const money = amount => ({ amount, currency: CURRENCY });
  const payload = {
    idempotency_key: crypto.randomUUID(),
    description: 'GPC オンラインショップ',
    order: {
      location_id: env.SQUARE_LOCATION_ID,
      line_items: q.lines.map(l => ({
        name: l.nameJa,
        quantity: String(l.qty),
        base_price_money: money(l.unit),
        note: `税込単価 ¥${l.unit.toLocaleString('ja-JP')} / ${l.product.unitJa}（税別 ¥${l.option.price.toLocaleString('ja-JP')}）`
      }))
    },
    checkout_options: {
      redirect_url: `${origin}/shop/thanks.html`,
      ask_for_shipping_address: true,
      allow_tipping: false,
      shipping_fee: { name: `送料：西濃運輸（${q.pref.ja}・${q.fare.zoneJa.split('（')[0]}・運賃重量${q.fare.weightKg}kg）`, charge: money(q.shipping) },
      ...(env.SUPPORT_EMAIL ? { merchant_support_email: env.SUPPORT_EMAIL } : {})
    },
    pre_populated_data: {
      buyer_address: { country: 'JP', administrative_district_level_1: q.pref.ja }
    },
    payment_note: `配送先都道府県: ${q.pref.ja}`
  };

  const base = env.SQUARE_ENV === 'production' ? 'https://connect.squareup.com' : 'https://connect.squareupsandbox.com';
  const res = await fetch(`${base}/v2/online-checkout/payment-links`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.SQUARE_ACCESS_TOKEN}`,
      'Square-Version': SQUARE_VERSION,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.payment_link?.url) {
    console.log('Square error', res.status, JSON.stringify(data.errors || data));
    return json({ error: 'square_failed' }, 502);
  }
  return json({ mode: env.SQUARE_ENV === 'production' ? 'live' : 'sandbox', url: data.payment_link.url, total: q.total });
}

