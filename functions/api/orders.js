import { json, readJson, isSameOrigin } from "../_lib/http.js";
import { getCustomerId } from "../_lib/customer-auth.js";

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, maxLength);
}

function validatePaymentScreenshots(value) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 3) {
    throw new Error("Upload 1 to 3 Vodafone Cash payment screenshots.");
  }

  let totalLength = 0;
  const proofs = [];
  for (const item of value) {
    const name = cleanText(item?.name, 100) || "payment-screenshot.jpg";
    const data = typeof item?.data === "string" ? item.data : "";
    const match = data.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match) throw new Error("Payment screenshots must be valid JPEG images.");

    const encoded = match[1];
    totalLength += data.length;
    if (encoded.length > 470_000 || totalLength > 1_350_000) {
      throw new Error("Payment screenshots are too large. Please upload smaller images.");
    }

    let decoded;
    try {
      decoded = atob(encoded);
    } catch {
      throw new Error("A payment screenshot could not be read.");
    }
    if (decoded.length < 4 ||
        decoded.charCodeAt(0) !== 0xff ||
        decoded.charCodeAt(1) !== 0xd8 ||
        decoded.charCodeAt(2) !== 0xff) {
      throw new Error("One of the uploaded files is not a valid JPEG image.");
    }

    proofs.push({ name, data });
  }
  return proofs;
}

export async function onRequestPost({ request, env }) {
  if (!isSameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!env.DB) return json({ error: "Orders database is not connected yet." }, 503);

  const customerId = await getCustomerId(request, env.SESSION_SECRET);
  if (!customerId) return json({ error: "Please create an account or sign in before placing an order." }, 401);

  let body;
  try {
    body = await readJson(request, 1_500_000);
  } catch (error) {
    return json({ error: error.message }, 400);
  }

  const account = await env.DB.prepare(
    "SELECT id, full_name, phone FROM customers WHERE id = ?"
  ).bind(customerId).first();
  if (!account) return json({ error: "Your customer account could not be found. Please sign in again." }, 401);

  const customerName = cleanText(body.customerName, 100);
  const phone = cleanText(body.phone, 25);
  const address = cleanText(body.address, 350);
  const notes = cleanText(body.notes, 1000);
  if (customerName.length < 2) return json({ error: "Please enter your name." }, 400);
  if (!/^01[0125][0-9]{8}$/.test(phone)) return json({ error: "Please enter a valid Egyptian mobile number." }, 400);
  if (address.length < 5) return json({ error: "Please enter your delivery address." }, 400);
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
    return json({ error: "Your order must contain between 1 and 30 items." }, 400);
  }

  const paymentMethod = body.paymentMethod === "Vodafone Cash" ? "Vodafone Cash" : body.paymentMethod === "Cash on Delivery" || !body.paymentMethod ? "Cash on Delivery" : "";
  if (!paymentMethod) return json({ error: "Please choose a valid payment method." }, 400);

  let paymentProofs = [];
  if (paymentMethod === "Vodafone Cash") {
    try {
      paymentProofs = validatePaymentScreenshots(body.paymentScreenshots);
    } catch (error) {
      return json({ error: error.message }, 400);
    }
  } else if (Array.isArray(body.paymentScreenshots) && body.paymentScreenshots.length) {
    return json({ error: "Payment screenshots are only accepted for Vodafone Cash orders." }, 400);
  }

  const items = [];
  for (const item of body.items) {
    const name = cleanText(item?.name, 120);
    const variant = cleanText(item?.variant, 80);
    const quantity = Number(item?.quantity);
    const price = Number(item?.price);
    if (!name || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 ||
        !Number.isFinite(price) || price < 0 || price > 1000000) {
      return json({ error: "One of the order items is invalid." }, 400);
    }
    items.push({ name, variant, quantity, price });
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  try {
    await env.DB.prepare(
      `INSERT INTO orders
       (id, customer_id, created_at, customer_name, phone, address, notes, items_json, status, payment_method, payment_proof_json, payment_proof_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
    ).bind(
      id, customerId, createdAt, customerName, phone, address, notes,
      JSON.stringify(items), paymentMethod, JSON.stringify(paymentProofs), paymentProofs.length
    ).run();
  } catch {
    return json({ error: "We could not save your order. Please check that the latest database migration has been applied, then try again." }, 500);
  }

  return json({ ok: true, orderId: id, message: "Your order has been received." }, 201);
}
