const { db, send } = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  try {
    const { key } = req.body || {};
    if (typeof key !== "string" || key.length < 8 || key.length > 80) {
      return send(res, 400, { valid: false, reason: "invalid_format" });
    }
    const { data, error } = await db().from("license_keys")
      .select("status,expires_at,device_limit").eq("license_key", key.trim()).maybeSingle();
    if (error) throw error;
    if (!data || data.status !== "active") return send(res, 200, { valid: false, reason: "inactive_or_unknown" });
    if (data.expires_at && new Date(data.expires_at).getTime() <= Date.now()) {
      return send(res, 200, { valid: false, reason: "expired" });
    }
    return send(res, 200, { valid: true, expires_at: data.expires_at, device_limit: data.device_limit });
  } catch {
    return send(res, 500, { valid: false, reason: "server_error" });
  }
};