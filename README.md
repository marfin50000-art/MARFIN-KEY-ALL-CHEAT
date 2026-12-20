# MARFIN KEY ALL CHEAT — Online License Starter

Starter backend lisensi online untuk software yang Anda miliki/berhak kelola. Ini **tidak** mengubah atau mengintegrasikan file cheat, memodifikasi game, atau melewati sistem anti-cheat.

## Isi
- Login admin username + password hash.
- Generate KEY dengan durasi 1, 7, 30, 365 hari atau permanen.
- Daftar KEY dan aktif/nonaktifkan KEY.
- Endpoint validasi publik.
- Supabase sebagai database dan Vercel sebagai hosting.

## 1. Buat database Supabase
1. Buat project di https://supabase.com.
2. Buka SQL Editor, jalankan seluruh isi `sql/schema.sql`.
3. Dari Project Settings > API, salin Project URL dan `service_role` key. **Jangan pernah memasukkan service_role key ke HTML atau membagikannya.**

## 2. Siapkan password admin
Di komputer dengan Node.js:
```bash
npm install
node scripts/hash-password.js 'PASSWORD-ADMIN-PILIHAN-ANDA'
```
Gunakan password panjang dan unik. Salin hasil hash (bukan password asli) ke `ADMIN_PASSWORD_HASH`.

Username admin awal: `marfinadmin`.

## 3. Deploy ke Vercel
1. Upload folder project ini ke repository GitHub milik Anda.
2. Import repository di https://vercel.com.
3. Di Project Settings > Environment Variables, isi:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USERNAME` = `marfinadmin`
   - `ADMIN_PASSWORD_HASH` = hasil hash langkah 2
   - `JWT_SECRET` = string acak panjang (minimal 32 karakter).
4. Deploy ulang setelah menyimpan environment variables.

## 4. Buka panel
Buka domain Vercel Anda. Login memakai username `marfinadmin` dan password yang Anda pilih sendiri.

## 5. Endpoint validasi
POST `/api/validate`
```json
{ "key": "MARFIN-..." }
```
Respons valid:
```json
{ "valid": true, "expires_at": null, "device_limit": 1 }
```

## Catatan keamanan
- Endpoint validasi hanya memeriksa status dan masa aktif. Pembatasan perangkat belum ditegakkan; `device_limit` hanya disimpan sebagai metadata pada starter ini.
- Tambahkan rate limiting/WAF sebelum penggunaan publik.
- Jangan simpan password admin dalam source code.
- Untuk produksi, tambahkan audit log, rotasi JWT secret, dan verifikasi kepemilikan aplikasi klien.
