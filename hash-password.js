const bcrypt = require("bcryptjs");
const password = process.argv[2];
if (!password || password.length < 12) {
  console.error("Gunakan: node scripts/hash-password.js 'password-minimal-12-karakter'");
  process.exit(1);
}
bcrypt.hash(password, 12).then(hash => console.log(hash));