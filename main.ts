// Entry untuk bounty "Apakah semua air sama?" di make.fun.
// Program kecil ini hanya melakukan satu hal: menulis jawaban
// satu baris ke berkas keluaran yang ditentukan oleh harness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Isi jawaban disimpan sebagai konstanta supaya mudah diaudit:
// teksnya harus tetap satu baris dan tidak berubah antar-run.
const ANSWER =
  "Sama-sama H2O, tapi air mata tidak pernah dijual di minimarket. Kimia sama, cerita beda.";

// Direktori tujuan bisa dioverride lewat MAKEFUN_OUTPUT_DIR;
// bila variabel itu tidak ada, fallback standarnya adalah /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Pastikan folder tujuan sudah ada sebelum menulis, lalu tulis
// teks apa adanya dalam UTF-8 tanpa menambahkan newline di akhir.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ANSWER, "utf8");
