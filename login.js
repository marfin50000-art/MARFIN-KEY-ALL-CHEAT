const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { send } = require("../_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  try {
    const { username, password } = req.body || {};
    const validUser = username && username === process.env.ADMIN_USERNAME;
    const validPass = password && process.env.ADMIN_PASSWORD_HASH &&
      await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
    if (!validUser || !validPass) return send(res, 401, { ok: false, error: "Login gagal" });
    if (!process.env.JWT_SECRET) return send(res, 500, { error: "JWT_SECRET belum diatur" });
    const token = jwt.sign({ role: "admin", username }, process.env.JWT_SECRET, { expiresIn: "8h" });
    return send(res, 200, { ok: true, token });
  } catch (e) {
    return send(res, 500, { error: "Server error" });
  }
};