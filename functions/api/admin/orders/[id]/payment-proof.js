import { hasAdminSession } from "../../../../_lib/auth.js";
import { json } from "../../../../_lib/http.js";

export async function onRequestGet({ request, env, params }) {
  if (!(await hasAdminSession(request, env.SESSION_SECRET))) return json({ error: "Please sign in." }, 401);
  if (!env.DB) return json({ error: "Orders database is not connected." }, 503);

  try {
    const order = await env.DB.prepare(
      "SELECT payment_method, payment_proof_json FROM orders WHERE id = ?"
    ).bind(params.id).first();

    if (!order) return json({ error: "Order not found." }, 404);
    let screenshots = [];
    try { screenshots = JSON.parse(order.payment_proof_json || "[]"); } catch {}
    if (!Array.isArray(screenshots)) screenshots = [];

    return json({
      ok: true,
      paymentMethod: order.payment_method || "Cash on Delivery",
      screenshots: screenshots.map((item) => ({
        name: typeof item?.name === "string" ? item.name : "payment-screenshot.jpg",
        data: typeof item?.data === "string" ? item.data : ""
      })).filter((item) => item.data.startsWith("data:image/jpeg;base64,"))
    });
  } catch {
    return json({ error: "Could not load payment screenshots. Check the latest database migration." }, 500);
  }
}
