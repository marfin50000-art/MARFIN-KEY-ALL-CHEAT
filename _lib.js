const { createClient } = require("@supabase/supabase-js");
const jwt = require("jsonwebtoken");

function db() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase environment variables are missing");
  }
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false }
  });
}

function send(res, status, body) {
  return res.status(status).json(body);
}

function requireAdmin(req, res) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== "admin") throw new Error("Invalid role");
    return true;
  } catch {
    send(res, 401, { ok: false, error: "Unauthorized" });
    return false;
  }
}

module.exports = { db, send, requireAdmin };