const crypto = require("crypto");
const { db, send, requireAdmin } = require("../_lib");

module.exports = async (req, res) => {
  if (!requireAdmin(req, res)) return;
  try {
    const supabase = db();
    if (req.method === "GET") {
      const { data, error } = await supabase.from("license_keys")
        .select("id,license_key,status,expires_at,device_limit,created_at,note")
        .order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return send(res, 200, { ok: true, keys: data });
    }
    if (req.method === "POST") {
      const { days = 30, device_limit = 1, note = "" } = req.body || {};
      const nDays = Number(days);
      const nDevices = Number(device_limit);
      if (![1, 7, 30, 365, 0].includes(nDays) || !Number.isInteger(nDevices) || nDevices < 1 || nDevices > 20) {
        return send(res, 400, { error: "Durasi harus 1, 7, 30, 365, atau 0 (permanen); device 1-20" });
      }
      const license_key = "MARFIN-" + crypto.randomBytes(9).toString("hex").toUpperCase();
      const expires_at = nDays === 0 ? null : new Date(Date.now() + nDays * 86400000).toISOString();
      const { data, error } = await supabase.from("license_keys").insert({
        license_key, expires_at, device_limit: nDevices, note: String(note).slice(0, 120)
      }).select().single();
      if (error) throw error;
      return send(res, 201, { ok: true, key: data });
    }
    if (req.method === "PATCH") {
      const { id, status } = req.body || {};
      if (!id || !["active", "revoked"].includes(status)) return send(res, 400, { error: "Data tidak valid" });
      const { data, error } = await supabase.from("license_keys").update({ status }).eq("id", id)
        .select("id,license_key,status").single();
      if (error) throw error;
      return send(res, 200, { ok: true, key: data });
    }
    return send(res, 405, { error: "Method not allowed" });
  } catch (e) {
    return send(res, 500, { error: "Gagal memproses data" });
  }
};