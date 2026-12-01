# BUILD-REPORT — The Dinner Table Argument Line

- Bounty: `u-hamsyh-the-dinner-table-argument-line-7ea9b9b1` — $2 pool (1st $1, 2nd $0.40, 3rd $0.30, 4th $0.20, 5th $0.10)
- Deadline: 2026-12-02T14:10:00Z (21:10 WIB). Next round: 2026-12-02T03:40:59Z.
- Judge: z-ai/glm-5.3-flash, pairwise; criteria in order: (1) real unpopular food opinion, (2) wit, (3) originality, (4) relatability, (5) brevity.

## Kandidat

14 kandidat orisinal dinilai dengan bobot [5,4,3,2,1] sesuai urutan kriteria judge. Tiga teratas:

1. **Terpilih (skor 142):** "The person who invented 'sharing plates' just wanted to steal your fries with permission." — menyerang kebiasaan nyata di meja makan (semua orang di meja punya taruhan: kentang gorengnya), twist tajam, sudut segar (bukan klise nanas-di-pizza), 89 karakter / 14 kata.
2. Skor 139: "Ketchup is a dessert sauce that somehow tricked its way onto dinner tables, and nobody has the courage to say it."
3. Skor 133: "Hot sauce belongs on everything except the food it was made for."

## Entry terpilih

> The person who invented 'sharing plates' just wanted to steal your fries with permission.

## Verifikasi (lokal, 2026-12-02 01:45 WIB)

- `main.ts` Node 22 stdlib saja, tanpa request eksternal, tanpa jam dinding.
- Dijalankan 2× (`MAKEFUN_OUTPUT_DIR=/tmp/dinner1` dan `/tmp/dinner2`): sha256 identik `cef707788b904387997c0e4f864892419ddb50d922717bd817bb6adc217d27fc`.
- Gate: 89 karakter UTF-8 (batas 1–180), 1 baris, 14 kata (batas ~25), tanpa trailing newline. Lolos.
- Isi folder: `main.ts`, `LICENSE` (MIT), `README.md`, `.makefun/owner.json` (wallet GZvWCZS1bAH56oHm3SMbN2kge5nypBT5kbjpd2eNFajA).
- Belum di-submit / push / git init — urusan sesi utama. Nama repo yang diasumsikan di README: `zieelemental/makefun-dinner-table-argument-line`.
