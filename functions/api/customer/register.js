import { createCustomerCookie, hashCustomerPassword } from "../../_lib/customer-auth.js";
import { json, readJson, isSameOrigin } from "../../_lib/http.js";

function normalizePhone(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.startsWith("20") && digits.length === 12) digits = "0" + digits.slice(2);
  return digits;
}
function cleanText(value, max) {
  return typeof value === "string" ? value.trim().replace(/[\u0000-\u001F\u007F]/g, "").slice(0,max) : "";
}

export async function onRequestPost({request,env}) {
  if (!isSameOrigin(request)) return json({error:"Invalid request origin."},403);
  if (!env.DB || !env.SESSION_SECRET) {
    return json({error:"Customer accounts are not configured. Check the D1 binding and SESSION_SECRET in this Pages environment."},503);
  }

  let body;
  try {
    body = await readJson(request,4000);
  } catch(error) {
    return json({error:error.message},400);
  }

  const name = cleanText(body.name,100);
  const phone = normalizePhone(body.phone);
  const password = typeof body.password === "string" ? body.password : "";
  if (name.length < 2) return json({error:"Please enter your full name."},400);
  if (!/^01[0125][0-9]{8}$/.test(phone)) return json({error:"Enter a valid Egyptian mobile number."},400);
  if (password.length < 10 || password.length > 128) return json({error:"Password must be at least 10 characters."},400);

  // Verify that the Pages Function can see the same customer table.
  try {
    const existing = await env.DB.prepare(
      "SELECT id FROM customers WHERE phone = ? LIMIT 1"
    ).bind(phone).first();
    if (existing) return json({error:"An account with this phone number already exists. Please sign in instead."},409);
  } catch(error) {
    console.error("FUSION customer lookup failed:", error);
    return json({error:"The Pages Function cannot read the customers table. Check its D1 binding and Function logs."},500);
  }

  // Keep the stages separate so Function logs and the customer-facing message
  // identify whether hashing, session signing, or the D1 insert is failing.
  let credentials;
  try {
    credentials = await hashCustomerPassword(password);
  } catch(error) {
    console.error("FUSION password hashing failed:", error);
    return json({error:"Password security setup failed before the account was saved. Check the Pages Function logs for 'password hashing failed'."},500);
  }

  const id = crypto.randomUUID();
  let cookie;
  try {
    cookie = await createCustomerCookie(env.SESSION_SECRET,id);
  } catch(error) {
    console.error("FUSION session signing failed:", error);
    return json({error:"Account session setup failed. Check the SESSION_SECRET setting in Cloudflare Pages."},500);
  }

  try {
    await env.DB.prepare(
      "INSERT INTO customers (id, full_name, phone, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(id,name,phone,credentials.salt,credentials.hash,new Date().toISOString()).run();
  } catch(error) {
    console.error("FUSION customer INSERT failed:", error);
    const detail = String(error?.message || "");
    if (/unique|constraint/i.test(detail)) {
      return json({error:"An account with this phone number already exists. Please sign in instead."},409);
    }
    if (/no such table/i.test(detail)) {
      return json({error:"The customers table is missing from the D1 database connected to this Pages Function."},503);
    }
    if (/no such column/i.test(detail)) {
      return json({error:"The customers table columns do not match the registration code. Check the D1 schema."},500);
    }
    return json({error:"D1 could not save the new customer row. Check the 'FUSION customer INSERT failed' entry in Pages Function logs."},500);
  }

  return json({ok:true,user:{id,name,phone}},201,{"set-cookie":cookie});
}
